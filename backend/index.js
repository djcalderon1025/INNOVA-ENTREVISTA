const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

// Almacenamiento en memoria
let accounts = new Map();
let transactions = new Map();

// Reglas de negocio
const violations = {
  ACCOUNT_NOT_INITIALIZED: 'cuenta-no-inicializada',
  CARD_NOT_ACTIVE: 'tarjeta-no-activa',
  INSUFFICIENT_LIMIT: 'limite-insuficiente',
  HIGH_FREQUENCY_SMALL_INTERVAL: 'alta-frecuencia-pequeño-intervalo',
  ACCOUNT_ALREADY_INITIALIZED: 'cuenta-ya-inicializada'
};

// Crear cuenta
app.post('/account', (req, res) => {
  const accountData = req.body.account;
  
  if (!accountData || !accountData.id) {
    return res.status(400).json({ error: 'Datos de cuenta inválidos' });
  }
  
  // Verificar si la cuenta ya existe
  if (accounts.has(accountData.id)) {
    return res.json({
      account: accounts.get(accountData.id),
      violations: [violations.ACCOUNT_ALREADY_INITIALIZED]
    });
  }
  
  // Crear nueva cuenta
  accounts.set(accountData.id, {
    id: accountData.id,
    card_active: accountData.card_active || false,
    available_limit: accountData.available_limit || 0
  });
  
  // Inicializar lista de transacciones para esta cuenta
  transactions.set(accountData.id, []);
  
  res.json({
    account: accounts.get(accountData.id),
    violations: []
  });
});

// Autorizar transacción
app.post('/transaction', (req, res) => {
  const transactionData = req.body.transaction;
  
  if (!transactionData || !transactionData.id || !transactionData.merchant || 
      !transactionData.amount || !transactionData.time) {
    return res.status(400).json({ error: 'Datos de transacción inválidos' });
  }
  
  const accountId = transactionData.id;
  const violationsList = [];
  
  // Verificar si la cuenta existe
  if (!accounts.has(accountId)) {
    violationsList.push(violations.ACCOUNT_NOT_INITIALIZED);
    return res.json({
      account: null,
      violations: violationsList
    });
  }
  
  const account = accounts.get(accountId);
  const accountTransactions = transactions.get(accountId) || [];
  
  // Verificar si la tarjeta está activa
  if (!account.card_active) {
    violationsList.push(violations.CARD_NOT_ACTIVE);
  }
  
  // Verificar límite disponible
  if (transactionData.amount > account.available_limit) {
    violationsList.push(violations.INSUFFICIENT_LIMIT);
  }
  
  // Verificar alta frecuencia en intervalo pequeño
  const transactionTime = new Date(transactionData.time);
  const twoMinutesAgo = new Date(transactionTime.getTime() - 2 * 60 * 1000);
  
  const recentTransactions = accountTransactions.filter(t => {
    const tTime = new Date(t.time);
    return tTime >= twoMinutesAgo && tTime <= transactionTime;
  });
  
  if (recentTransactions.length >= 3) {
    violationsList.push(violations.HIGH_FREQUENCY_SMALL_INTERVAL);
  }
  
  // Si no hay violaciones, procesar la transacción
  if (violationsList.length === 0) {
    account.available_limit -= transactionData.amount;
    accounts.set(accountId, account);
    
    accountTransactions.push(transactionData);
    transactions.set(accountId, accountTransactions);
  }
  
  res.json({
    account: account,
    violations: violationsList
  });
});

// Obtener estado actual de una cuenta
app.get('/account/:id', (req, res) => {
  const accountId = parseInt(req.params.id);
  
  if (!accounts.has(accountId)) {
    return res.status(404).json({ error: 'Cuenta no encontrada' });
  }
  
  res.json({
    account: accounts.get(accountId),
    transactions: transactions.get(accountId) || []
  });
});

app.listen(port, () => {
  console.log(`Servidor ejecutándose en http://localhost:${port}`);
});
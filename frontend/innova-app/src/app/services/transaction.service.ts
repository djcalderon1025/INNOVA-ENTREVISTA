import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Account {
  id: number;
  card_active: boolean;
  available_limit: number;
}

export interface Transaction {
  id: number;
  merchant: string;
  amount: number;
  time: string;
}

export interface AccountResponse {
  account: Account;
  violations: string[];
}

export interface TransactionResponse {
  account: Account;
  violations: string[];
}

@Injectable({
  providedIn: 'root' // Esto es importante para que el servicio esté disponible
})
export class TransactionService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) { }

  createAccount(account: Account): Observable<AccountResponse> {
    return this.http.post<AccountResponse>(`${this.apiUrl}/account`, { account });
  }

  authorizeTransaction(transaction: Transaction): Observable<TransactionResponse> {
    return this.http.post<TransactionResponse>(`${this.apiUrl}/transaction`, { transaction });
  }

  getAccount(id: number): Observable<{account: Account, transactions: Transaction[]}> {
    return this.http.get<{account: Account, transactions: Transaction[]}>(`${this.apiUrl}/account/${id}`);
  }
}
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TransactionService, Transaction } from '../../services/transaction.service';

@Component({
  selector: 'app-transaction-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './transaction-form.component.html',
  styleUrls: ['./transaction-form.component.css']
})
export class TransactionFormComponent {
  transactionForm: FormGroup;
  response: any = null;

  constructor(
    private fb: FormBuilder,
    private transactionService: TransactionService
  ) {
    this.transactionForm = this.fb.group({
      id: ['', [Validators.required, Validators.min(1)]],
      merchant: ['', [Validators.required]],
      amount: ['', [Validators.required, Validators.min(1)]],
      time: [new Date().toISOString().slice(0, 16)]
    });
  }

  onSubmit() {
    if (this.transactionForm.valid) {
      const transaction: Transaction = this.transactionForm.value;
      transaction.time = new Date(transaction.time).toISOString();
      
      this.transactionService.authorizeTransaction(transaction).subscribe(
        response => {
          this.response = response;
        },
        error => {
          console.error('Error authorizing transaction:', error);
        }
      );
    }
  }
}
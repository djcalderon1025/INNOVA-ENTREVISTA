import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TransactionService, Account, Transaction } from '../../services/transaction.service';

@Component({
  selector: 'app-account-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './account-view.component.html',
  styleUrls: ['./account-view.component.css']
})
export class AccountViewComponent {
  accountId: number = 1;
  account: Account | null = null;
  transactions: Transaction[] = [];

  constructor(private transactionService: TransactionService) { }

  loadAccount() {
    this.transactionService.getAccount(this.accountId).subscribe(
      response => {
        this.account = response.account;
        this.transactions = response.transactions;
      },
      error => {
        console.error('Error loading account:', error);
      }
    );
  }
}
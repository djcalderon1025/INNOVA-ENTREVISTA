import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TransactionService, Account } from '../../services/transaction.service';

@Component({
  selector: 'app-account-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './account-form.component.html',
  styleUrls: ['./account-form.component.css']
})
export class AccountFormComponent {
  accountForm: FormGroup;
  response: any = null;

  constructor(
    private fb: FormBuilder,
    private transactionService: TransactionService
  ) {
    this.accountForm = this.fb.group({
      id: [null, [Validators.required, Validators.min(1)]],
      card_active: [false],
      available_limit: [null, [Validators.required, Validators.min(0)]]
    });
  }

  onSubmit() {
    console.log("hola")
    if (this.accountForm.valid) {
      const account: Account = this.accountForm.value;
      this.transactionService.createAccount(account).subscribe(
        response => {
          this.response = response;
        },
        error => {
          console.error('Error creating account:', error);
        }
      );
    }
  }
}
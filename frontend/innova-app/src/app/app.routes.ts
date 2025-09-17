import { Routes } from '@angular/router';
import { AccountFormComponent } from './components/account-form/account-form.component';
import { TransactionFormComponent } from './components/transaction-form/transaction-form.component';
import { AccountViewComponent } from './components/account-view/account-view.component';

export const routes: Routes = [
  { path: '', redirectTo: '/account', pathMatch: 'full' },
  { path: 'account', component: AccountFormComponent },
  { path: 'transaction', component: TransactionFormComponent },
  { path: 'view', component: AccountViewComponent }
];
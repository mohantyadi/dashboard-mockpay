import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: '', 
    redirectTo: '/dashboard', 
    pathMatch: 'full' 
  },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./components/dashboard/dashboard.component')
      .then(m => m.DashboardComponent)
  },
  { 
    path: 'transactions', 
    loadComponent: () => import('./components/transactions/transactions.component')
      .then(m => m.TransactionsComponent)
  },
  { 
    path: 'customers', 
    loadComponent: () => import('./components/customers/customers.component')
      .then(m => m.CustomersComponent)
  },
  {
    path: 'analytics',
    loadComponent: () => import('./components/analytics/analytics.component')
      .then(m => m.AnalyticsComponent)
  },

  { 
    path: '**', 
    redirectTo: '/dashboard' 
  }
];

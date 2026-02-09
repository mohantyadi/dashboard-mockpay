import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PaymentService } from '../../services/payment.service';
import { Transaction } from '../../models/transaction.model';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './transactions.component.html',
  styleUrl: './transactions.component.css'
})
export class TransactionsComponent implements OnInit {
  transactions: Transaction[] = [];
  filteredTransactions: Transaction[] = [];
  searchQuery: string = '';
  filterStatus: string = 'all';
  showCreateModal: boolean = false;
  transactionForm!: FormGroup;
  isSubmitting: boolean = false;

  constructor(
    private paymentService: PaymentService,
    private fb: FormBuilder
  ) { }

  ngOnInit() {
    this.initForm();
    this.loadTransactions();
    console.log(this.transactions);
  }

  initForm() {
    this.transactionForm = this.fb.group({
      customerName: ['', [Validators.required, Validators.minLength(2)]],
      customerEmail: ['', [Validators.required, Validators.email]],
      amount: ['', [Validators.required, Validators.min(0.01)]],
      status: ['completed', Validators.required],
      paymentType: ['visa', Validators.required],
      lastFour: ['', [Validators.required, Validators.pattern(/^\d{4}$/)]],
      description: ['']
    });
  }

  loadTransactions() {
    this.paymentService.getTransactions().subscribe({
      next: (data) => {
        this.transactions = data;
        this.applyFilters();
      }
    });
  }

  applyFilters() {
    let filtered = [...this.transactions];

    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();

      filtered = filtered.filter(txn => {
        const id = (txn.id ?? '').toString().toLowerCase();
        if (id.includes(query)) return true;

        const customer = txn.customer;
        if (typeof customer === 'string') {
          return (customer as string).toLowerCase().includes(query);
        } else if (customer && typeof customer === 'object') {
          const name = (customer as any).name ?? '';
          const email = (customer as any).email ?? '';
          return name.toLowerCase().includes(query) || email.toLowerCase().includes(query);
        }

        return false;
      });
    }

    if (this.filterStatus !== 'all') {
      filtered = filtered.filter(txn => txn.status === this.filterStatus);
    }

    this.filteredTransactions = filtered;
  }

  openCreateModal() {
    this.showCreateModal = true;
  }

  closeCreateModal() {
    this.showCreateModal = false;
    this.transactionForm.reset();
  }

  onSubmit() {
    if (this.transactionForm.invalid) {
      Object.keys(this.transactionForm.controls).forEach(key =>
        this.transactionForm.get(key)?.markAsTouched()
      );
      return;
    }

    this.isSubmitting = true;

    const f = this.transactionForm.value;

    const payload = {
      customer: {
        name: f.customerName,
        email: f.customerEmail
      },
      amount: Number(f.amount),
      status: f.status,
      paymentMethod: {
        type: f.paymentType,
        lastFour: f.lastFour
      },
      description: f.description || ''
      
    };
    console.log("Final Payload Sent to Backend:", payload);





    this.paymentService.createTransaction(payload).subscribe({
      next: () => {
        this.loadTransactions();
        this.closeCreateModal();
        this.isSubmitting = false;
      },
      error: () => {
        this.isSubmitting = false;
      }
    });
  }

  deleteTransaction(id: string) {
    if (confirm('Delete this transaction?')) {
      this.paymentService.deleteTransaction(id).subscribe(() => {
        this.loadTransactions();
      });
    }
  }

  get f() {
    return this.transactionForm.controls;
  }

  getStatusClass(status: string): string {
    return `status-${status}`;
  }

  getStatusIcon(status: string): string {
    const icons: any = {
      completed: 'fa-check-circle',
      pending: 'fa-clock',
      failed: 'fa-times-circle'
    };
    return icons[status];
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleString();
  }
}

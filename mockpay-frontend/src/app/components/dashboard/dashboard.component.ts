import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaymentService } from '../../services/payment.service';
import { StatCardComponent } from '../stat-card/stat-card.component';
import { ChartComponent } from '../chart/chart.component';
import { Stats, Transaction, ChartData } from '../../models/transaction.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, StatCardComponent, ChartComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  
  stats: Stats | null = null;
  transactions: Transaction[] = [];
  filteredTransactions: Transaction[] = [];
  chartData: ChartData[] = [];

  searchQuery: string = '';
  timeRange: string = '7d';

  constructor(private paymentService: PaymentService) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard() {
    this.loadStats();
    this.loadTransactions();
    this.loadChartData();
  }

  // Load Stats Data
  loadStats() {
    this.paymentService.getStats().subscribe({
      next: (data) => {
        this.stats = data;
        console.log('Dashboard Stats Loaded:', data);
      },
      error: (err) => console.error('Stats Load Error:', err)
    });
  }

  // Load Transactions
  loadTransactions() {
    this.paymentService.getTransactions().subscribe({
      next: (data) => {
        this.transactions = data;
        this.filteredTransactions = data;
      },
      error: (err) => console.error('Transaction Load Error:', err)
    });
  }

  // Load Chart Data
  loadChartData() {
    this.paymentService.getChartData().subscribe({
      next: (data) => {
        this.chartData = data;
      },
      error: (err) => console.error('Chart Load Error:', err)
    });
  }

  // Search Functionality
  onSearchChange() {
  const query = this.searchQuery.toLowerCase();

  this.filteredTransactions = this.transactions.filter(txn => {
    const id = txn.id.toLowerCase();
    const name = txn.customer?.name?.toLowerCase() ?? '';
    const email = txn.customer?.email?.toLowerCase() ?? '';

    return (
      id.includes(query) ||
      name.includes(query) ||
      email.includes(query)
    );
  });
}


  changeTimeRange(range: string) {
    this.timeRange = range;
    console.log('Time Range Changed To:', range);
  }

  getStatusClass(status: string) {
    return `status-${status}`;
  }

  getStatusIcon(status: string) {
    const icons: any = {
      completed: 'fa-check-circle',
      pending: 'fa-clock',
      failed: 'fa-times-circle'
    };
    return icons[status] || 'fa-question-circle';
  }

  formatDate(date: string | Date) {
    return new Date(date).toLocaleString();
  }
}

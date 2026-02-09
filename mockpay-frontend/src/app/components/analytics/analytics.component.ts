import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaymentService } from '../../services/payment.service';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './analytics.component.html',
  styleUrl: './analytics.component.css'
})
export class AnalyticsComponent implements OnInit {

  successRate = 0;
  failedRate = 0;
  topCustomers: any[] = [];
  paymentMethods: any[] = [];
  revenueTrend: any[] = [];
  peakHours: any[] = [];

  constructor(private paymentService: PaymentService) {}

  ngOnInit(): void {
    this.loadAnalytics();
  }

  loadAnalytics() {
    this.paymentService.getTransactions().subscribe(transactions => {
      this.processData(transactions);
    });
  }

  processData(transactions: any[]) {
    const total = transactions.length;

    const success = transactions.filter(t => t.status === 'completed').length;
    const failed = transactions.filter(t => t.status === 'failed').length;

    this.successRate = Math.round((success / total) * 100);
    this.failedRate = Math.round((failed / total) * 100);

    // Top 5 Customers
    const customerMap: Record<string, number> = {};
    transactions.forEach(t => {
      const name = t.customer.name;
      customerMap[name] = (customerMap[name] || 0) + t.amount;
    });
    this.topCustomers = Object.entries(customerMap)
      .map(([name, amount]) => ({ name, amount }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);

    // Payment Methods Usage
    const methods: any = {};
    transactions.forEach(t => {
      const type = t.method.split(' ')[0];
      methods[type] = (methods[type] || 0) + 1;
    });
    this.paymentMethods = Object.entries(methods)
      .map(([type, count]) => ({ type, count }));

    // Revenue by Month
    const monthly: any = {};
    transactions.forEach(t => {
      const month = new Date(t.date).toLocaleString('default', { month: 'short' });
      monthly[month] = (monthly[month] || 0) + t.amount;
    });
    this.revenueTrend = Object.entries(monthly)
      .map(([month, revenue]) => ({ month, revenue }));

    // Peak Time (Hourly)
    const hourly: any = {};
    transactions.forEach(t => {
      const hour = new Date(t.date).getHours();
      hourly[hour] = (hourly[hour] || 0) + 1;
    });
    this.peakHours = Object.entries(hourly)
      .map(([hour, count]) => ({ hour: `${hour}:00`, count }));
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaymentService } from '../../services/payment.service';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './customers.component.html',
  styleUrls: ['./customers.component.css']
})
export class CustomersComponent implements OnInit {

  customers: any[] = [];
  totalRevenue = 0;
  avgValue = 0;
  activeCustomers = 0;

  constructor(private paymentService: PaymentService) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers() {
    this.paymentService.getTransactions().subscribe({
      next: (txns) => {
        const map: any = {};

        txns.forEach((txn: any) => {
          const email = txn.customer.email;

          if (!map[email]) {
            map[email] = {
              id: `CUST-${Object.keys(map).length + 1}`,
              name: txn.customer.name,
              email: email,
              totalSpent: 0,
              transactions: 0,
              status: 'active',
              joinedDate: txn.date
            };
          }

          map[email].totalSpent += txn.amount;
          map[email].transactions++;

          if (new Date(txn.date) < new Date(map[email].joinedDate)) {
            map[email].joinedDate = txn.date;
          }
        });

        this.customers = Object.values(map);
        this.calculateStats();
      },
      error: err => console.error("❌ Error loading customers:", err)
    });
  }

  calculateStats() {
    this.totalRevenue = this.customers.reduce((sum, c) => sum + c.totalSpent, 0);
    this.activeCustomers = this.customers.filter(c => c.status === 'active').length;
    this.avgValue = this.customers.length ? this.totalRevenue / this.customers.length : 0;
  }

  getStatusClass(status: string) {
    return status === 'active' ? 'status-completed' : 'status-pending';
  }

  formatDate(date: string) {
    return new Date(date).toLocaleDateString('en-US');
  }
  reload() {
  this.loadCustomers();
}
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Transaction, Stats, ChartData } from '../models/transaction.model';
import { environment } from '../../environments/environment';
import { map } from 'rxjs/operators';
@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private apiUrl = environment.apiUrl;

  // Mock data for development (remove when backend is ready)
  private mockStats: Stats = {
    totalRevenue: 84280.45,
    revenueChange: 12.5,
    transactions: 1248,
    transactionsChange: 8.2,
    activeUsers: 892,
    usersChange: -3.5,
    successRate: 98.5,
    successChange: 0.8
  };

  private mockTransactions: any[] = [
  {
    id: 'TXN001',
    customer: { name: 'Aditya', email: 'Aditya@email.com' },
    amount: 129.99,
    status: 'completed',
    date: new Date('2024-11-21 10:30').toString(),
    paymentMethod: { type: 'visa', lastFour: '4242' }
  },
  {
    id: 'TXN002',
    customer: { name: 'Sarah Smith', email: 'sarah@email.com' },
    amount: 89.50,
    status: 'completed',
    date: new Date('2024-11-21 09:15').toString(),
    paymentMethod: { type: 'mastercard', lastFour: '8888' }
  },
  {
    id: 'TXN003',
    customer: { name: 'Mike Johnson', email: 'mike@email.com' },
    amount: 249.00,
    status: 'pending',
    date: new Date('2024-11-21 08:45').toString(),
    paymentMethod: { type: 'visa', lastFour: '1234' }
  },
  {
    id: 'TXN004',
    customer: { name: 'Emily Brown', email: 'emily@email.com' },
    amount: 67.25,
    status: 'failed',
    date: new Date('2024-11-21 08:20').toString(),
    paymentMethod: { type: 'amex', lastFour: '9999' }
  },
  {
    id: 'TXN005',
    customer: { name: 'David Wilson', email: 'david@email.com' },
    amount: 399.99,
    status: 'completed',
    date: new Date('2024-11-20 18:30').toString(),
    paymentMethod: { type: 'visa', lastFour: '5555' }
  }
];


  private mockChartData: ChartData[] = [
    { day: 'Mon', amount: 4200 },
    { day: 'Tue', amount: 5800 },
    { day: 'Wed', amount: 4900 },
    { day: 'Thu', amount: 7200 },
    { day: 'Fri', amount: 8900 },
    { day: 'Sat', amount: 6400 },
    { day: 'Sun', amount: 5200 }
  ];

  constructor(private http: HttpClient) { }

 getStats(): Observable<Stats> {
  return this.http.get<any>(`${this.apiUrl}/stats`).pipe(
    map(res => res.data)  // ← FIX
  );
}
getTransactions() {
  return this.http.get<any>(`${this.apiUrl}/transactions`).pipe(
    map(res => res.data ?? res)
  );
}


// CREATE TRANSACTION
createTransaction(payload: any): Observable<any> {
  return this.http.post<any>(`${this.apiUrl}/transactions`, payload);
}
// DELETE TRANSACTION
deleteTransaction(id: string): Observable<any> {
  return this.http.delete<any>(`${this.apiUrl}/transactions/${id}`);
}

getChartData(): Observable<ChartData[]> {
  // Remove mock data, use real API
  return this.http.get<any>(`${this.apiUrl}/stats/chart-data`).pipe(
    map(response => response.data)
  );
}
}
export interface Transaction {
  id: string;
  customer: {
    name: string;
    email: string;
  };
  email: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  date: string;
  method: string;
}

export interface Stats {
  totalRevenue: number;
  revenueChange: number;
  transactions: number;
  transactionsChange: number;
  activeUsers: number;
  usersChange: number;
  successRate: number;
  successChange: number;
}

export interface ChartData {
  day: string;
  amount: number;
}
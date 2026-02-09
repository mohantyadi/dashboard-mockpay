const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Transaction = require('../models/Transaction');

dotenv.config();

const sampleTransactions = [
  {
    transactionId: 'TXN001',
    customer: { name: 'John Doe', email: 'john@email.com' },
    amount: 129.99,
    status: 'completed',
    paymentMethod: { type: 'visa', lastFour: '4242' }
  },
  {
    transactionId: 'TXN002',
    customer: { name: 'Sarah Smith', email: 'sarah@email.com' },
    amount: 89.50,
    status: 'completed',
    paymentMethod: { type: 'mastercard', lastFour: '8888' }
  },
  {
    transactionId: 'TXN003',
    customer: { name: 'Mike Johnson', email: 'mike@email.com' },
    amount: 249.00,
    status: 'pending',
    paymentMethod: { type: 'visa', lastFour: '1234' }
  },
  {
    transactionId: 'TXN004',
    customer: { name: 'Emily Brown', email: 'emily@email.com' },
    amount: 67.25,
    status: 'failed',
    paymentMethod: { type: 'amex', lastFour: '9999' }
  },
  {
    transactionId: 'TXN005',
    customer: { name: 'David Wilson', email: 'david@email.com' },
    amount: 399.99,
    status: 'completed',
    paymentMethod: { type: 'visa', lastFour: '5555' }
  },
  {
    transactionId: 'TXN006',
    customer: { name: 'Lisa Anderson', email: 'lisa@email.com' },
    amount: 156.80,
    status: 'completed',
    paymentMethod: { type: 'mastercard', lastFour: '7777' }
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');

    // Clear existing transactions
    await Transaction.deleteMany();
    console.log('🗑️  Cleared existing transactions');

    // Insert sample transactions
    await Transaction.insertMany(sampleTransactions);
    console.log('✅ Sample transactions created');

    console.log('🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
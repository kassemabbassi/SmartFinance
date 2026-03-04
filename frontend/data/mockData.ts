// MockData.ts

export const fraud_detection = [
// Normal transactions (mix of locations and devices)
{
    transaction_id: 1001,
    device: 'pos',
    location: 'New York',
    timestamp: '2024-01-15 10:30:00',
    transaction_type: 'payment',
    amount: 45.99,
    is_fraud: 0
},
{
    transaction_id: 1002,
    device: 'mobile',
    location: 'London',
    timestamp: '2024-01-15 11:45:00',
    transaction_type: 'transfer',
    amount: 250.00,
    is_fraud: 0
},
{
    transaction_id: 1003,
    device: 'atm',
    location: 'Singapore',
    timestamp: '2024-01-15 14:20:00',
    transaction_type: 'withdrawal',
    amount: 200.00,
    is_fraud: 0
},
{
    transaction_id: 1004,
    device: 'web',
    location: 'Berlin',
    timestamp: '2024-01-16 09:15:00',
    transaction_type: 'deposit',
    amount: 1500.00,
    is_fraud: 0
},
{
    transaction_id: 1005,
    device: 'pos',
    location: 'Toronto',
    timestamp: '2024-01-16 12:30:00',
    transaction_type: 'payment',
    amount: 89.50,
    is_fraud: 0
},

// Suspicious transactions (potential fraud)
{
    transaction_id: 1006,
    device: 'mobile',
    location: 'Dubai',
    timestamp: '2024-01-16 03:45:00',
    transaction_type: 'transfer',
    amount: 5000.00,
    is_fraud: 1
},
{
    transaction_id: 1007,
    device: 'web',
    location: 'Sydney',
    timestamp: '2024-01-16 04:00:00',
    transaction_type: 'transfer',
    amount: 7500.00,
    is_fraud: 1
},
{
    transaction_id: 1008,
    device: 'atm',
    location: 'Tokyo',
    timestamp: '2024-01-17 02:30:00',
    transaction_type: 'withdrawal',
    amount: 1000.00,
    is_fraud: 1
},

// More normal transactions
{
    transaction_id: 1009,
    device: 'pos',
    location: 'New York',
    timestamp: '2024-01-17 13:20:00',
    transaction_type: 'payment',
    amount: 120.75,
    is_fraud: 0
},
{
    transaction_id: 1010,
    device: 'web',
    location: 'London',
    timestamp: '2024-01-17 15:40:00',
    transaction_type: 'deposit',
    amount: 3000.00,
    is_fraud: 0
},
{
    transaction_id: 1011,
    device: 'mobile',
    location: 'Singapore',
    timestamp: '2024-01-18 08:50:00',
    transaction_type: 'transfer',
    amount: 150.00,
    is_fraud: 0
},

// Fraudulent pattern: multiple quick transactions from different locations
{
    transaction_id: 1012,
    device: 'web',
    location: 'Berlin',
    timestamp: '2024-01-18 22:15:00',
    transaction_type: 'transfer',
    amount: 2000.00,
    is_fraud: 1
},
{
    transaction_id: 1013,
    device: 'mobile',
    location: 'Dubai',
    timestamp: '2024-01-18 22:45:00',
    transaction_type: 'transfer',
    amount: 2500.00,
    is_fraud: 1
},
{
    transaction_id: 1014,
    device: 'web',
    location: 'Sydney',
    timestamp: '2024-01-18 23:30:00',
    transaction_type: 'payment',
    amount: 1800.00,
    is_fraud: 1
}
];

export const expense_income = [
// Income entries
{
    id: 1,
    type: 'income',
    amount: 5000.00,
    description: 'Monthly salary',
    timestamp: '2024-01-01 09:00:00',
    balance_after: 5000.00,
    category: 'Salary'
},
{
    id: 2,
    type: 'income',
    amount: 250.00,
    description: 'Freelance project',
    timestamp: '2024-01-05 14:30:00',
    balance_after: 5250.00,
    category: 'Partnerships'
},
{
    id: 3,
    type: 'income',
    amount: 1000.00,
    description: 'Investment dividend',
    timestamp: '2024-01-10 10:15:00',
    balance_after: 6250.00,
    category: 'Investment'
},

// Expense entries
{
    id: 4,
    type: 'expense',
    amount: 120.50,
    description: 'Grocery shopping',
    timestamp: '2024-01-02 18:20:00',
    balance_after: 4879.50,
    category: 'Food & Drink'
},
{
    id: 5,
    type: 'expense',
    amount: 1500.00,
    description: 'Monthly rent',
    timestamp: '2024-01-03 10:00:00',
    balance_after: 3379.50,
    category: 'Rent'
},
{
    id: 6,
    type: 'expense',
    amount: 85.00,
    description: 'Electricity bill',
    timestamp: '2024-01-04 09:30:00',
    balance_after: 3294.50,
    category: 'Utilities'
},
{
    id: 7,
    type: 'expense',
    amount: 200.00,
    description: 'Gym membership',
    timestamp: '2024-01-06 08:00:00',
    balance_after: 5050.00,
    category: 'Health & Fitness'
},
{
    id: 8,
    type: 'expense',
    amount: 75.50,
    description: 'Netflix & Spotify',
    timestamp: '2024-01-07 12:00:00',
    balance_after: 4974.50,
    category: 'Entertainment'
},
{
    id: 9,
    type: 'expense',
    amount: 45.00,
    description: 'Internet bill',
    timestamp: '2024-01-08 11:15:00',
    balance_after: 4929.50,
    category: 'Utilities'
},
{
    id: 10,
    type: 'expense',
    amount: 350.00,
    description: 'Car maintenance',
    timestamp: '2024-01-09 15:45:00',
    balance_after: 5900.00,
    category: 'Maintenance'
},
{
    id: 11,
    type: 'expense',
    amount: 450.00,
    description: 'Weekend trip',
    timestamp: '2024-01-12 09:00:00',
    balance_after: 5800.00,
    category: 'Travel'
},
{
    id: 12,
    type: 'expense',
    amount: 65.00,
    description: 'Restaurant dinner',
    timestamp: '2024-01-13 20:30:00',
    balance_after: 5735.00,
    category: 'Food & Drink'
},
{
    id: 13,
    type: 'income',
    amount: 500.00,
    description: 'Bonus',
    timestamp: '2024-01-15 10:00:00',
    balance_after: 6235.00,
    category: 'Salary'
},
{
    id: 14,
    type: 'expense',
    amount: 89.99,
    description: 'New headphones',
    timestamp: '2024-01-16 14:20:00',
    balance_after: 6145.01,
    category: 'Entertainment'
},
{
    id: 15,
    type: 'expense',
    amount: 120.00,
    description: 'Gas',
    timestamp: '2024-01-17 16:30:00',
    balance_after: 6025.01,
    category: 'Utilities'
},
{
    id: 16,
    type: 'expense',
    amount: 55.00,
    description: 'Pharmacy',
    timestamp: '2024-01-18 11:45:00',
    balance_after: 5970.01,
    category: 'Health & Fitness'
},
{
    id: 17,
    type: 'income',
    amount: 200.00,
    description: 'Consulting work',
    timestamp: '2024-01-20 13:00:00',
    balance_after: 6170.01,
    category: 'Partnerships'
},
{
    id: 18,
    type: 'expense',
    amount: 35.50,
    description: 'Coffee shop',
    timestamp: '2024-01-21 09:15:00',
    balance_after: 6134.51,
    category: 'Food & Drink'
},
{
    id: 19,
    type: 'expense',
    amount: 500.00,
    description: 'Emergency fund investment',
    timestamp: '2024-01-22 10:30:00',
    balance_after: 5634.51,
    category: 'Investment'
},
{
    id: 20,
    type: 'expense',
    amount: 80.00,
    description: 'Water bill',
    timestamp: '2024-01-25 10:00:00',
    balance_after: 5554.51,
    category: 'Utilities'
}
];

// Export both datasets
export default {
fraud_detection,
expense_income
};
// Row types matching mockData shape (no import to avoid coupling)

export interface ExpenseIncomeRow {
    id: number;
    type: string;
    amount: number;
    description: string;
    timestamp: string;
    balance_after: number;
    category: string;
  }
  
  export interface FraudRow {
    transaction_id: number;
    device: string;
    location: string;
    timestamp: string;
    transaction_type: string;
    amount: number;
    is_fraud: number;
  }
  
  // --- Expense & Income ---
  
  export interface BalancePoint {
    date: string;
    balance: number;
    displayDate: string;
  }
  
  export function getBalanceOverTime(rows: ExpenseIncomeRow[]): BalancePoint[] {
    const sorted = [...rows].sort(
      (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    );
    return sorted.map((r) => ({
      date: r.timestamp,
      balance: r.balance_after,
      displayDate: new Date(r.timestamp).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
    }));
  }
  
  export interface CategoryAmount {
    category: string;
    income: number;
    expense: number;
    total: number;
  }
  
  export function getIncomeExpenseByCategory(
    rows: ExpenseIncomeRow[]
  ): CategoryAmount[] {
    const byCategory = new Map<string, { income: number; expense: number }>();
    for (const r of rows) {
      const cur = byCategory.get(r.category) ?? { income: 0, expense: 0 };
      if (String(r.type).toLowerCase() === "income") cur.income += r.amount;
      else cur.expense += r.amount;
      byCategory.set(r.category, cur);
    }
    return Array.from(byCategory.entries()).map(
      ([category, { income, expense }]) => ({
        category,
        income,
        expense,
        total: income + expense,
      })
    );
  }
  
  export interface CategorySlice {
    name: string;
    value: number;
    fill?: string;
  }
  
  export function getExpenseByCategoryPie(
    rows: ExpenseIncomeRow[]
  ): CategorySlice[] {
    const byCategory = new Map<string, number>();
    for (const r of rows) {
      if (String(r.type).toLowerCase() === "expense") {
        byCategory.set(
          r.category,
          (byCategory.get(r.category) ?? 0) + r.amount
        );
      }
    }
    return Array.from(byCategory.entries()).map(([name, value]) => ({
      name,
      value,
    }));
  }
  
  export function getIncomeByCategoryPie(
    rows: ExpenseIncomeRow[]
  ): CategorySlice[] {
    const byCategory = new Map<string, number>();
    for (const r of rows) {
      if (String(r.type).toLowerCase() === "income") {
        byCategory.set(
          r.category,
          (byCategory.get(r.category) ?? 0) + r.amount
        );
      }
    }
    return Array.from(byCategory.entries()).map(([name, value]) => ({
      name,
      value,
    }));
  }
  
  export function getIncomeExpenseTotals(rows: ExpenseIncomeRow[]) {
    let totalIncome = 0;
    let totalExpense = 0;
    for (const r of rows) {
      if (String(r.type).toLowerCase() === "income") totalIncome += r.amount;
      else totalExpense += r.amount;
    }
    return { totalIncome, totalExpense, net: totalIncome - totalExpense };
  }
  
  // --- Fraud Detection ---
  
  export interface FraudVsLegit {
    name: string;
    count: number;
    amount: number;
    fill?: string;
  }
  
  export function getFraudVsLegitimate(rows: FraudRow[]): FraudVsLegit[] {
    const legit = rows.filter((r) => Number(r.is_fraud) === 0);
    const fraud = rows.filter((r) => Number(r.is_fraud) === 1);
    return [
      {
        name: "Legitimate",
        count: legit.length,
        amount: legit.reduce((s, r) => s + r.amount, 0),
      },
      {
        name: "Fraud",
        count: fraud.length,
        amount: fraud.reduce((s, r) => s + r.amount, 0),
      },
    ];
  }
  
  export interface DeviceStats {
    device: string;
    totalAmount: number;
    count: number;
    fraudCount: number;
  }
  
  export function getAmountByDevice(rows: FraudRow[]): DeviceStats[] {
    const byDevice = new Map<
      string,
      { total: number; count: number; fraud: number }
    >();
    for (const r of rows) {
      const cur = byDevice.get(r.device) ?? {
        total: 0,
        count: 0,
        fraud: 0,
      };
      cur.total += r.amount;
      cur.count += 1;
      if (Number(r.is_fraud) === 1) cur.fraud += 1;
      byDevice.set(r.device, cur);
    }
    return Array.from(byDevice.entries()).map(([device, d]) => ({
      device,
      totalAmount: d.total,
      count: d.count,
      fraudCount: d.fraud,
    }));
  }
  
  export interface TypeStats {
    type: string;
    totalAmount: number;
    count: number;
    fraudCount: number;
  }
  
  export function getAmountByTransactionType(rows: FraudRow[]): TypeStats[] {
    const byType = new Map<
      string,
      { total: number; count: number; fraud: number }
    >();
    for (const r of rows) {
      const cur = byType.get(r.transaction_type) ?? {
        total: 0,
        count: 0,
        fraud: 0,
      };
      cur.total += r.amount;
      cur.count += 1;
      if (Number(r.is_fraud) === 1) cur.fraud += 1;
      byType.set(r.transaction_type, cur);
    }
    return Array.from(byType.entries()).map(([type, d]) => ({
      type,
      totalAmount: d.total,
      count: d.count,
      fraudCount: d.fraud,
    }));
  }
  
  export interface TransactionTimePoint {
    date: string;
    amount: number;
    fraud: number;
    legitimate: number;
    displayDate: string;
  }
  
  export function getAmountOverTime(
    rows: FraudRow[]
  ): TransactionTimePoint[] {
    const byDate = new Map<
      string,
      { amount: number; fraud: number; legitimate: number }
    >();
    for (const r of rows) {
      const dateKey = r.timestamp.slice(0, 10);
      const cur = byDate.get(dateKey) ?? { amount: 0, fraud: 0, legitimate: 0 };
      cur.amount += r.amount;
      if (Number(r.is_fraud) === 1) cur.fraud += r.amount;
      else cur.legitimate += r.amount;
      byDate.set(dateKey, cur);
    }
    return Array.from(byDate.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([date, d]) => ({
        date,
        amount: d.amount,
        fraud: d.fraud,
        legitimate: d.legitimate,
        displayDate: new Date(date).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
      }));
  }
  
  export interface LocationStats {
    location: string;
    count: number;
    fraudCount: number;
    totalAmount: number;
  }
  
  export function getByLocation(rows: FraudRow[]): LocationStats[] {
    const byLoc = new Map<
      string,
      { count: number; fraud: number; total: number }
    >();
    for (const r of rows) {
      const cur = byLoc.get(r.location) ?? { count: 0, fraud: 0, total: 0 };
      cur.count += 1;
      cur.total += r.amount;
      if (Number(r.is_fraud) === 1) cur.fraud += 1;
      byLoc.set(r.location, cur);
    }
    return Array.from(byLoc.entries()).map(([location, d]) => ({
      location,
      count: d.count,
      fraudCount: d.fraud,
      totalAmount: d.total,
    }));
  }
  
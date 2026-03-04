"use client";

import { useMemo } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";
import { expense_income } from "@/data/mockData";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Container from "@/components/global/container";
import {
  type ExpenseIncomeRow,
  getBalanceOverTime,
  getExpenseByCategoryPie,
  getIncomeExpenseByCategory,
  getIncomeExpenseTotals,
} from "@/lib/chart-data";


const balanceConfig = {
  balance: {
    label: "Balance",
    color: "var(--chart-1)",
  },
  displayDate: {
    label: "Date",
  },
} satisfies ChartConfig;

const categoryBarConfig = {
  income: {
    label: "Income",
    color: "var(--chart-2)",
  },
  expense: {
    label: "Expense",
    color: "var(--chart-3)",
  },
  category: {
    label: "Category",
  },
} satisfies ChartConfig;

const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

const data = expense_income as ExpenseIncomeRow[];

export default function Page() {
  const balanceData = useMemo(() => getBalanceOverTime(data), []);
  const categoryBarData = useMemo(() => getIncomeExpenseByCategory(data), []);
  const expensePieData = useMemo(() => getExpenseByCategoryPie(data), []);
  const { totalIncome, totalExpense, net } = useMemo(
    () => getIncomeExpenseTotals(data),
    []
  );

  return (
    <Container
      animation="fadeIn"
      delay={0.3}
      className="flex flex-1 flex-col"
    >
      <div className="@container/main flex flex-1 flex-col gap-4 md:gap-6">
        <div>
          <h1 className="text-lg font-semibold">Expenses & Income</h1>
          <p className="text-sm text-muted-foreground">
            Overview of your cash flow, balance over time, and spending by category.
          </p>
        </div>

        {/* Summary cards */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Income
              </CardTitle>
            </CardHeader>
            <CardContent>
              <span className="text-2xl font-semibold text-chart-2">
                ${totalIncome.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </span>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Expenses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <span className="text-2xl font-semibold text-chart-3">
                ${totalExpense.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </span>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Net
              </CardTitle>
            </CardHeader>
            <CardContent>
              <span
                className={`text-2xl font-semibold ${net >= 0 ? "text-chart-2" : "text-destructive"}`}
              >
                ${net.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </span>
            </CardContent>
          </Card>
        </div>

        {/* Balance over time - Area chart */}
        <Card>
          <CardHeader>
            <CardTitle>Balance Over Time</CardTitle>
            <CardDescription>
              Running balance after each transaction
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={balanceConfig} className="min-h-[280px] w-full">
              <AreaChart data={balanceData} margin={{ left: 12, right: 12 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="displayDate"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(v) => `$${v.toLocaleString()}`}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  type="monotone"
                  dataKey="balance"
                  stroke="var(--chart-1)"
                  fill="var(--chart-1)"
                  fillOpacity={0.4}
                  strokeWidth={2}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Income vs Expense by category - Bar chart */}
          <Card>
            <CardHeader>
              <CardTitle>Income vs Expense by Category</CardTitle>
              <CardDescription>
                Total income and expense per category
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={categoryBarConfig}
                className="min-h-[280px] w-full"
              >
                <BarChart
                  data={categoryBarData}
                  layout="vertical"
                  margin={{ left: 12, right: 12 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" tickFormatter={(v) => `$${v}`} />
                  <YAxis
                    type="category"
                    dataKey="category"
                    width={100}
                    tickLine={false}
                    axisLine={false}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="income" fill="var(--chart-2)" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="expense" fill="var(--chart-3)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Expense breakdown - Pie chart */}
          <Card>
            <CardHeader>
              <CardTitle>Expense by Category</CardTitle>
              <CardDescription>
                Share of total expenses per category
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  value: { label: "Amount" },
                  ...Object.fromEntries(
                    expensePieData.map((d: { name: string }, i: number) => [
                      d.name,
                      { label: d.name, color: CHART_COLORS[i % CHART_COLORS.length] },
                    ])
                  ),
                }}
                className="min-h-[280px] w-full"
              >
                <PieChart>
                  <ChartTooltip
                    content={
                      <ChartTooltipContent
                        formatter={(value) =>
                          `$${Number(value).toLocaleString("en-US", { minimumFractionDigits: 2 })}`
                        }
                      />
                    }
                  />
                  <Pie
                    data={expensePieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                  >
                    {expensePieData.map((_: any, index: number) => (
                      <Cell
                        key={index}
                        fill={CHART_COLORS[index % CHART_COLORS.length]}
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </Container>
  );
}

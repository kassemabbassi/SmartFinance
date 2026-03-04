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
import { fraud_detection } from "@/data/mockData";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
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
  type FraudRow,
  getFraudVsLegitimate,
  getAmountByDevice,
  getAmountByTransactionType,
  getAmountOverTime,
  getByLocation,
} from "@/lib/chart-data";

const fraudPieConfig = {
  Legitimate: {
    label: "Legitimate",
    color: "var(--chart-2)",
  },
  Fraud: {
    label: "Fraud",
    color: "var(--destructive)",
  },
  count: { label: "Transactions" },
} satisfies ChartConfig;

const deviceBarConfig = {
  totalAmount: {
    label: "Total Amount",
    color: "var(--chart-1)",
  },
  fraudCount: {
    label: "Fraud Count",
    color: "var(--destructive)",
  },
  device: { label: "Device" },
} satisfies ChartConfig;

const typeBarConfig = {
  totalAmount: {
    label: "Total Amount",
    color: "var(--chart-3)",
  },
  fraudCount: {
    label: "Fraud Count",
    color: "var(--destructive)",
  },
  type: { label: "Transaction Type" },
} satisfies ChartConfig;

const timeAreaConfig = {
  legitimate: {
    label: "Legitimate",
    color: "var(--chart-2)",
  },
  fraud: {
    label: "Fraud",
    color: "var(--destructive)",
  },
  amount: { label: "Total Amount" },
  displayDate: { label: "Date" },
} satisfies ChartConfig;

const locationConfig = {
  count: {
    label: "Transactions",
    color: "var(--chart-4)",
  },
  fraudCount: {
    label: "Fraud",
    color: "var(--destructive)",
  },
  location: { label: "Location" },
} satisfies ChartConfig;

const FRAUD_PIE_COLORS = ["var(--chart-2)", "var(--destructive)"];

const fraudData = fraud_detection as FraudRow[];

export default function FraudDetectionPage() {
  const fraudPieData = useMemo(() => getFraudVsLegitimate(fraudData), []);
  const deviceData = useMemo(() => getAmountByDevice(fraudData), []);
  const typeData = useMemo(() => getAmountByTransactionType(fraudData), []);
  const timeData = useMemo(() => getAmountOverTime(fraudData), []);
  const locationData = useMemo(() => getByLocation(fraudData), []);

  const totalFraud = useMemo(
    () => fraudData.filter((r) => Number(r.is_fraud) === 1).length,
    []
  );
  const totalLegit = useMemo(
    () => fraudData.filter((r) => Number(r.is_fraud) === 0).length,
    []
  );

  return (
    <Container animation="fadeIn" delay={0.3} className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold">Fraud Detection</h1>
        <p className="text-sm text-muted-foreground">
          Transaction patterns, fraud vs legitimate breakdown, and risk by device, type, and location.
        </p>
      </div>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Legitimate Transactions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold text-chart-2">
              {totalLegit}
            </span>
            <p className="text-xs text-muted-foreground mt-1">
              {totalLegit + totalFraud > 0
                ? `${((totalLegit / (totalLegit + totalFraud)) * 100).toFixed(0)}% of total`
                : ""}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Flagged Fraud
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-semibold text-destructive">
              {totalFraud}
            </span>
            <p className="text-xs text-muted-foreground mt-1">
              {totalLegit + totalFraud > 0
                ? `${((totalFraud / (totalLegit + totalFraud)) * 100).toFixed(0)}% of total`
                : ""}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Fraud vs Legitimate - Pie */}
      <Card>
        <CardHeader>
          <CardTitle>Fraud vs Legitimate</CardTitle>
          <CardDescription>
            Transaction count and total amount by status
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-2">
              By count
            </p>
            <ChartContainer
              config={fraudPieConfig}
              className="min-h-[220px] w-full"
            >
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent />} />
                <Pie
                  data={fraudPieData}
                  dataKey="count"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {fraudPieData.map((_, index) => (
                    <Cell key={index} fill={FRAUD_PIE_COLORS[index]} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-2">
              By amount ($)
            </p>
            <ChartContainer
              config={fraudPieConfig}
              className="min-h-[220px] w-full"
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
                  data={fraudPieData}
                  dataKey="amount"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {fraudPieData.map((_, index) => (
                    <Cell key={index} fill={FRAUD_PIE_COLORS[index]} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
          </div>
        </CardContent>
      </Card>

      {/* Amount over time - Area (stacked: legitimate vs fraud) */}
      <Card>
        <CardHeader>
          <CardTitle>Amount Over Time</CardTitle>
          <CardDescription>
            Legitimate vs fraudulent transaction amount by date
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={timeAreaConfig} className="min-h-[280px] w-full">
            <AreaChart data={timeData} margin={{ left: 12, right: 12 }}>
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
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    formatter={(value) =>
                      `$${Number(value).toLocaleString("en-US", { minimumFractionDigits: 2 })}`
                    }
                  />
                }
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Area
                type="monotone"
                dataKey="legitimate"
                stackId="1"
                stroke="var(--chart-2)"
                fill="var(--chart-2)"
                fillOpacity={0.6}
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="fraud"
                stackId="1"
                stroke="var(--destructive)"
                fill="var(--destructive)"
                fillOpacity={0.6}
                strokeWidth={2}
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {/* By device - Bar */}
        <Card>
          <CardHeader>
            <CardTitle>By Device</CardTitle>
            <CardDescription>
              Total amount and fraud count per device
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={deviceBarConfig}
              className="min-h-[280px] w-full"
            >
              <BarChart data={deviceData} margin={{ left: 12, right: 12 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="device"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(v) => `$${v}`}
                />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      formatter={(value) =>
                        typeof value === "number" && value > 100
                          ? `$${value.toLocaleString()}`
                          : value
                      }
                    />
                  }
                />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar
                  dataKey="totalAmount"
                  fill="var(--chart-1)"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="fraudCount"
                  fill="var(--destructive)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* By transaction type - Bar */}
        <Card>
          <CardHeader>
            <CardTitle>By Transaction Type</CardTitle>
            <CardDescription>
              Total amount and fraud count per type
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={typeBarConfig}
              className="min-h-[280px] w-full"
            >
              <BarChart data={typeData} margin={{ left: 12, right: 12 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="type"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(v) => `$${v}`}
                />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      formatter={(value) =>
                        typeof value === "number" && value > 100
                          ? `$${value.toLocaleString()}`
                          : value
                      }
                    />
                  }
                />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar
                  dataKey="totalAmount"
                  fill="var(--chart-3)"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="fraudCount"
                  fill="var(--destructive)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* By location - Bar */}
      <Card>
        <CardHeader>
          <CardTitle>By Location</CardTitle>
          <CardDescription>
            Transaction count and fraud count per location
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={locationConfig}
            className="min-h-[280px] w-full"
          >
            <BarChart
              data={locationData}
              margin={{ left: 12, right: 12 }}
              layout="vertical"
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" />
              <YAxis
                type="category"
                dataKey="location"
                width={80}
                tickLine={false}
                axisLine={false}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar
                dataKey="count"
                fill="var(--chart-4)"
                radius={[0, 4, 4, 0]}
              />
              <Bar
                dataKey="fraudCount"
                fill="var(--destructive)"
                radius={[0, 4, 4, 0]}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </Container>
  );
}

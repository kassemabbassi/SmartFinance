"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { classifyTransaction } from "@/services/api";
import type { TransactionRequest } from "@/types/transaction";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type FormValues = {
  description: string;
  amount: string;
  type: "income" | "expense";
};

export default function TransactionForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const form = useForm<FormValues>({
    defaultValues: {
      description: "",
      amount: "",
      type: "expense",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setError(null);
    setSuccessMessage(null);

    const amountNum = values.amount === "" ? undefined : parseFloat(values.amount);
    if (amountNum !== undefined && (isNaN(amountNum) || amountNum < 0)) {
      setError("Amount must be a valid non-negative number.");
      return;
    }

    setLoading(true);
    try {
      const payload: TransactionRequest = {
        description: values.description.trim(),
        amount: amountNum,
        type: values.type,
      };
      const response = await classifyTransaction(payload);
      setSuccessMessage(
        `Predicted category: ${response.category} (Confidence: ${(response.confidence * 100).toFixed(2)}%)`
      );
      form.reset();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred.";
      if (message.includes("Failed to fetch")) {
        setError("Network error: Unable to reach the API.");
      } else {
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="description"
          rules={{
            required: "Description is required.",
          }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Transaction Description</FormLabel>
              <FormControl>
                <Input
                  placeholder="E.g., Office rent payment"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Amount</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  step="any"
                  placeholder="E.g., 1500"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Transaction Type</FormLabel>
              <Select
                onValueChange={field.onChange}
                value={field.value}
              >
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="expense">Expense</SelectItem>
                  <SelectItem value="income">Income</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button variant="outline" onClick={() => form.reset()}>
          Clear
        </Button>

        <Button
          type="submit"
          disabled={loading}
          className="w-full"
        >
          {loading ? "Processing..." : "Classify Transaction"}
        </Button>

        {error && (
          <div
            className={cn(
              "rounded-md border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-destructive"
            )}
          >
            {error}
          </div>
        )}

        {successMessage && (
          <div
            className={cn(
              "rounded-md border border-(--chart-2)/50 bg-(--chart-2)/10 px-3 py-2 text-sm text-chart-2"
            )}
          >
            {successMessage}
          </div>
        )}


      </form>
    </Form>
  );
}

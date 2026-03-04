"use client";

import Container from "@/components/global/container";
import TransactionForm from "@/components/forms/TransactionForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function TransactionsPage() {
  return (
    <Container
      animation="fadeIn"
      delay={0.3}
      className="flex flex-1 flex-col"
    >
      <div className="@container/main flex flex-1 flex-col gap-4 md:gap-6">
        <div>
          <h1 className="text-lg font-semibold">Categorization</h1>
          <p className="text-sm text-muted-foreground">
            Classify a transaction by description and amount to get a predicted category.
          </p>
        </div>

        <Card className="w-full">
          <CardHeader>
            <CardTitle>Add Transaction</CardTitle>
            <CardDescription>
              Enter the transaction details to classify it.
            </CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <TransactionForm />
          </CardContent>
        </Card>
      </div>
    </Container>
  );
}

import { TransactionRequest, TransactionResponse } from "@/types/transaction"

const API_URL = process.env.NEXT_PUBLIC_API_URL

if (!API_URL) {
  throw new Error("API URL is not defined in environment variables")
}

export const classifyTransaction = async (
  data: TransactionRequest
): Promise<TransactionResponse> => {
  try {
    const response = await fetch(`${API_URL}/classify`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.detail || "Erreur API")
    }

    return await response.json()
  } catch (error: any) {
    console.error("API Error:", error.message)
    throw error
  }
}
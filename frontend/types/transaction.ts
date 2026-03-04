export interface TransactionRequest {
    description: string
    amount?: number
    type: "income" | "expense"
  }
  
  export interface TransactionResponse {
    success: boolean
    category: string
    category_id: number
    confidence: number
    description_processed: string
    timestamp: string
    alternatives?: {
      category: string
      confidence: number
    }[]
  }
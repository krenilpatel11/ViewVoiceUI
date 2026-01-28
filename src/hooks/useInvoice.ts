import { useState, useEffect } from "react"
import type { InvoiceData } from "@/types/api"

export function useInvoice() {
  const [data, setData] = useState<InvoiceData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchInvoice = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/documents/amazon")
        if (!response.ok) {
          throw new Error("Failed to fetch invoice data")
        }
        const jsonData = await response.json()
        setData(jsonData)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error")
        // Fallback mock data for demonstration if API fails (common in dev/demo)
        // In a real app, we might handle this differently.
        console.warn("Using mock data due to API failure:", err)
        setData({
          vendorName: "amazon.in",
          vendorAddress: "Building No. 5, BGR Warehousing Complex...",
          invoiceNumber: ":BOM7-69964",
          invoiceDate: "2023-08-10",
          invoiceTotal: 251,
          totalTax: 38.29,
          currency: "INR",
          billingRecipientName: "kamleshbhai manchha patel",
          billingAddress: "PLOT NO/29/B, Parna Vatika Duplex...",
          shippingRecipientName: "kamleshbhai manchha patel",
          shippingAddress: "...",
          customerName: "kamleshbhai manchha patel",
          items: [
            {
              itemDescription: "Storite 6 Slot RFID Metal Credit Card Holder...",
              quantity: 1,
              unitPrice: 212.71,
              taxRate: "18% IGST"
            }
          ]
        })
      } finally {
        setLoading(false)
      }
    }

    fetchInvoice()
  }, [])

  return { data, loading, error }
}

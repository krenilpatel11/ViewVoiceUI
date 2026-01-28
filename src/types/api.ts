export interface InvoiceItem {
  itemDescription: string
  quantity: number
  unitPrice: number
  taxRate: string
}

export interface InvoiceData {
  vendorName: string
  vendorAddress: string
  invoiceNumber: string
  invoiceDate: string
  invoiceTotal: number
  totalTax: number
  currency: string
  billingRecipientName: string
  billingAddress: string
  shippingRecipientName: string
  shippingAddress: string
  customerName: string
  items: InvoiceItem[]
}

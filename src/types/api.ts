export interface InvoiceItem {
  itemDescription?: string
  quantity?: number
  unitPrice?: number
  taxRate?: string
  taxType?: string
  taxAmount?: number
  netAmount?: number
  lineTotal?: number
}

export interface InvoiceData {
  vendorName?: string
  vendorAddress?: string
  vendorTaxId?: string
  orderNumber?: string
  invoiceNumber?: string
  invoiceDate?: string
  invoiceTotal?: number
  totalTax?: number
  currency?: string
  billingRecipientName?: string
  billingAddress?: string
  shippingRecipientName?: string
  shippingAddress?: string
  customerName?: string
  items: InvoiceItem[]
}

export interface ParsedInvoice {
  id: string
  filename: string
  parsedAt: string
  data: InvoiceData
}

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  type ReactNode,
} from "react"
import type { ParsedInvoice } from "@/types/api"

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000"
const STORAGE_KEY = "viewvoice_invoices"
const CURRENCY_KEY = "viewvoice_display_currency"

// ──────────────────────────────────────────────
// Currency constants & helpers
// ──────────────────────────────────────────────

export const SUPPORTED_CURRENCIES = [
  { code: "USD", name: "US Dollar",        symbol: "$"  },
  { code: "EUR", name: "Euro",             symbol: "€"  },
  { code: "GBP", name: "British Pound",    symbol: "£"  },
  { code: "INR", name: "Indian Rupee",     symbol: "₹"  },
  { code: "JPY", name: "Japanese Yen",     symbol: "¥"  },
  { code: "AUD", name: "Australian Dollar", symbol: "A$" },
  { code: "CAD", name: "Canadian Dollar",  symbol: "C$" },
]

// Approximate rates relative to 1 USD (updated 2025)
export const EXCHANGE_RATES_TO_USD: Record<string, number> = {
  USD: 1,
  EUR: 1.08,
  GBP: 1.27,
  INR: 0.012,
  JPY: 0.0067,
  AUD: 0.65,
  CAD: 0.74,
}

function getCurrencySymbol(code: string): string {
  return SUPPORTED_CURRENCIES.find(c => c.code === code)?.symbol ?? code
}

export function convertToDisplay(
  amount: number,
  fromCurrency: string | undefined,
  displayCurrency: string
): number {
  const from = fromCurrency ?? "USD"
  if (from === displayCurrency) return amount
  const toUsd = EXCHANGE_RATES_TO_USD[from] ?? 1
  const fromUsd = EXCHANGE_RATES_TO_USD[displayCurrency] ?? 1
  return amount * (toUsd / fromUsd)
}

// ──────────────────────────────────────────────
// Derived-data helpers
// ──────────────────────────────────────────────

export function computeKPIs(invoices: ParsedInvoice[], displayCurrency = "USD") {
  const totalSpend = invoices.reduce((s, inv) =>
    s + convertToDisplay(inv.data.invoiceTotal ?? 0, inv.data.currency, displayCurrency), 0)
  const totalTax   = invoices.reduce((s, inv) =>
    s + convertToDisplay(inv.data.totalTax ?? 0, inv.data.currency, displayCurrency), 0)
  const count      = invoices.length
  const avgValue   = count > 0 ? totalSpend / count : 0
  return { totalSpend, totalTax, count, avgValue }
}

export function computeMonthlySpend(invoices: ParsedInvoice[], displayCurrency = "USD") {
  const map: Record<string, number> = {}
  invoices.forEach(inv => {
    const raw = inv.data.invoiceDate ?? inv.parsedAt
    const d   = new Date(raw)
    if (isNaN(d.getTime())) return
    const key = d.toLocaleString("en-US", { month: "short", year: "2-digit" })
    map[key] = (map[key] ?? 0) + convertToDisplay(inv.data.invoiceTotal ?? 0, inv.data.currency, displayCurrency)
  })
  return Object.entries(map)
    .map(([month, amount]) => ({ month, amount }))
    .sort((a, b) => {
      const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
      return months.indexOf(a.month.slice(0, 3)) - months.indexOf(b.month.slice(0, 3))
    })
}

export function computeTopVendors(invoices: ParsedInvoice[], displayCurrency = "USD") {
  const map: Record<string, number> = {}
  invoices.forEach(inv => {
    const v = inv.data.vendorName ?? "Unknown"
    map[v] = (map[v] ?? 0) + convertToDisplay(inv.data.invoiceTotal ?? 0, inv.data.currency, displayCurrency)
  })
  return Object.entries(map)
    .map(([vendor, amount]) => ({ vendor, amount }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 7)
}

// ──────────────────────────────────────────────
// Context definition
// ──────────────────────────────────────────────

interface InvoiceContextType {
  invoices: ParsedInvoice[]
  addInvoice: (inv: ParsedInvoice) => void
  removeInvoice: (id: string) => void
  clearInvoices: () => void

  // Filters
  selectedVendor: string
  setSelectedVendor: (v: string) => void
  selectedDate: Date | undefined
  setSelectedDate: (d: Date | undefined) => void

  // Currency
  displayCurrency: string
  setDisplayCurrency: (c: string) => void
  detectedCurrencies: string[]
  formatAmount: (amount: number, sourceCurrency?: string) => string

  // Filtered + computed
  filteredInvoices: ParsedInvoice[]
  kpis: ReturnType<typeof computeKPIs>
  monthlySpend: ReturnType<typeof computeMonthlySpend>
  topVendors: ReturnType<typeof computeTopVendors>
  allVendors: string[]

  apiUrl: string
  isSyncing: boolean
}

const InvoiceContext = createContext<InvoiceContextType | null>(null)

// ──────────────────────────────────────────────
// Provider
// ──────────────────────────────────────────────

export function InvoiceProvider({ children }: { children: ReactNode }) {
  const [invoices, setInvoices] = useState<ParsedInvoice[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [selectedVendor, setSelectedVendor] = useState("all")
  const [selectedDate,   setSelectedDate]   = useState<Date | undefined>(undefined)
  const [isSyncing, setIsSyncing] = useState(false)
  const [displayCurrency, setDisplayCurrencyState] = useState<string>(() => {
    return localStorage.getItem(CURRENCY_KEY) ?? "USD"
  })

  const setDisplayCurrency = useCallback((c: string) => {
    setDisplayCurrencyState(c)
    localStorage.setItem(CURRENCY_KEY, c)
  }, [])

  // Persist to localStorage whenever invoices change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(invoices))
    } catch {
      // ignore quota errors
    }
  }, [invoices])

  // Optionally sync from API on mount (merges server-side cache)
  useEffect(() => {
    const sync = async () => {
      setIsSyncing(true)
      try {
        const res = await fetch(`${API_URL}/api/documents`)
        if (!res.ok) return
        const json = await res.json() as { invoices: ParsedInvoice[] }
        if (!json.invoices?.length) return

        setInvoices(prev => {
          const existingIds = new Set(prev.map(i => i.id))
          const newOnes = json.invoices.filter(i => !existingIds.has(i.id))
          return newOnes.length ? [...newOnes, ...prev] : prev
        })
      } catch {
        // API might not be running — that's fine, use localStorage
      } finally {
        setIsSyncing(false)
      }
    }
    sync()
  }, [])

  const addInvoice = useCallback((inv: ParsedInvoice) => {
    setInvoices(prev => [inv, ...prev])
  }, [])

  const removeInvoice = useCallback(async (id: string) => {
    setInvoices(prev => prev.filter(i => i.id !== id))
    try {
      await fetch(`${API_URL}/api/documents/${id}`, { method: "DELETE" })
    } catch {
      // best-effort
    }
  }, [])

  const clearInvoices = useCallback(() => {
    setInvoices([])
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  const filteredInvoices = useMemo(() => {
    let result = invoices
    if (selectedVendor !== "all") {
      result = result.filter(i =>
        (i.data.vendorName ?? "").toLowerCase().includes(selectedVendor.toLowerCase())
      )
    }
    if (selectedDate) {
      const day = selectedDate.toDateString()
      result = result.filter(i => {
        const d = new Date(i.data.invoiceDate ?? i.parsedAt)
        return d.toDateString() === day
      })
    }
    return result
  }, [invoices, selectedVendor, selectedDate])

  const kpis         = useMemo(() => computeKPIs(filteredInvoices, displayCurrency),         [filteredInvoices, displayCurrency])
  const monthlySpend = useMemo(() => computeMonthlySpend(filteredInvoices, displayCurrency), [filteredInvoices, displayCurrency])
  const topVendors   = useMemo(() => computeTopVendors(filteredInvoices, displayCurrency),   [filteredInvoices, displayCurrency])
  const allVendors   = useMemo(() => [...new Set(invoices.map(i => i.data.vendorName ?? "Unknown"))], [invoices])

  const detectedCurrencies = useMemo(() => {
    const codes = invoices.map(i => i.data.currency).filter(Boolean) as string[]
    return [...new Set(codes)]
  }, [invoices])

  // Auto-set display currency to first detected currency on first load (no stored preference)
  useEffect(() => {
    const stored = localStorage.getItem(CURRENCY_KEY)
    if (!stored && detectedCurrencies.length > 0) {
      setDisplayCurrency(detectedCurrencies[0])
    }
  }, [detectedCurrencies, setDisplayCurrency])

  const formatAmount = useCallback((amount: number, sourceCurrency?: string): string => {
    const converted = convertToDisplay(amount, sourceCurrency, displayCurrency)
    // Only prefix ~ when we know the source currency and it's different from display
    const isConverted = sourceCurrency !== undefined && sourceCurrency !== displayCurrency
    const sym = getCurrencySymbol(displayCurrency)
    const formatted = `${sym}${converted.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    return isConverted ? `~${formatted}` : formatted
  }, [displayCurrency])

  return (
    <InvoiceContext.Provider
      value={{
        invoices,
        addInvoice,
        removeInvoice,
        clearInvoices,
        selectedVendor,
        setSelectedVendor,
        selectedDate,
        setSelectedDate,
        displayCurrency,
        setDisplayCurrency,
        detectedCurrencies,
        formatAmount,
        filteredInvoices,
        kpis,
        monthlySpend,
        topVendors,
        allVendors,
        apiUrl: API_URL,
        isSyncing,
      }}
    >
      {children}
    </InvoiceContext.Provider>
  )
}

// ──────────────────────────────────────────────
// Hook
// ──────────────────────────────────────────────

export function useInvoices() {
  const ctx = useContext(InvoiceContext)
  if (!ctx) throw new Error("useInvoices must be used inside <InvoiceProvider>")
  return ctx
}

// Legacy plain helper — use formatAmount from context for display-currency-aware formatting
export function formatCurrency(amount: number, currency?: string): string {
  const sym = getCurrencySymbol(currency ?? "USD")
  return `${sym}${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

// Helper to determine if we have real invoices or should show demo data
export function useInvoiceData() {
  const ctx = useInvoices()
  const hasRealData = ctx.filteredInvoices.length > 0

  // Demo / fallback data for when no invoices have been uploaded yet
  const demoMonthlySpend = [
    { month: "Jan", amount: 1200 },
    { month: "Feb", amount: 2100 },
    { month: "Mar", amount: 800 },
    { month: "Apr", amount: 1600 },
    { month: "May", amount: 2400 },
    { month: "Jun", amount: 3200 },
    { month: "Jul", amount: 2800 },
  ]
  const demoTopVendors = [
    { vendor: "AWS", amount: 4500 },
    { vendor: "Google", amount: 3200 },
    { vendor: "Uber", amount: 1200 },
    { vendor: "WeWork", amount: 5500 },
    { vendor: "Slack", amount: 800 },
  ]
  const demoKpis = { totalSpend: 45231.89, totalTax: 2350, count: 7, avgValue: 573 }

  return {
    ...ctx,
    hasRealData,
    displayKpis:        hasRealData ? ctx.kpis         : demoKpis,
    displayMonthlySpend: hasRealData ? ctx.monthlySpend : demoMonthlySpend,
    displayTopVendors:  hasRealData ? ctx.topVendors   : demoTopVendors,
  }
}

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Calendar as CalendarIcon, Filter, X } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import { useInvoices, SUPPORTED_CURRENCIES } from "@/context/InvoiceContext"

export function DashboardFilters() {
  const {
    selectedVendor, setSelectedVendor,
    selectedDate,   setSelectedDate,
    allVendors,
    displayCurrency, setDisplayCurrency,
    detectedCurrencies,
  } = useInvoices()

  const hasFilter = selectedVendor !== "all" || selectedDate != null

  const detectedOptions  = SUPPORTED_CURRENCIES.filter(c => detectedCurrencies.includes(c.code))
  const remainingOptions = SUPPORTED_CURRENCIES.filter(c => !detectedCurrencies.includes(c.code))

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
      <div className="flex items-center gap-2">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>

      <div className="flex flex-wrap gap-2 w-full sm:w-auto">
        {/* Currency picker */}
        <Select value={displayCurrency} onValueChange={setDisplayCurrency}>
          <SelectTrigger className="w-full sm:w-[140px]" title="Display currency">
            <SelectValue placeholder="Currency" />
          </SelectTrigger>
          <SelectContent>
            {detectedOptions.length > 0 && (
              <SelectGroup>
                <SelectLabel className="text-xs text-primary">From your invoices</SelectLabel>
                {detectedOptions.map(c => (
                  <SelectItem key={c.code} value={c.code}>
                    {c.symbol} {c.code} — {c.name}
                  </SelectItem>
                ))}
              </SelectGroup>
            )}
            {remainingOptions.length > 0 && (
              <SelectGroup>
                <SelectLabel className="text-xs text-muted-foreground">Other currencies</SelectLabel>
                {remainingOptions.map(c => (
                  <SelectItem key={c.code} value={c.code}>
                    {c.symbol} {c.code} — {c.name}
                  </SelectItem>
                ))}
              </SelectGroup>
            )}
          </SelectContent>
        </Select>

        <Select value={selectedVendor} onValueChange={setSelectedVendor}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="All Vendors" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Vendors</SelectItem>
            {allVendors.map(v => (
              <SelectItem key={v} value={v}>{v}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-full sm:w-[220px] justify-start text-left font-normal",
                !selectedDate && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {selectedDate ? format(selectedDate, "PPP") : "Filter by date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="end">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              initialFocus
            />
          </PopoverContent>
        </Popover>

        {hasFilter && (
          <Button
            variant="ghost"
            size="icon"
            title="Clear filters"
            onClick={() => { setSelectedVendor("all"); setSelectedDate(undefined) }}
          >
            <X className="h-4 w-4 text-muted-foreground" />
          </Button>
        )}

        <Button variant="outline" size="icon" title="Filters active" className={cn(hasFilter && "border-primary text-primary")}>
          <Filter className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

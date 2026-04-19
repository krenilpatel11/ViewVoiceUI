import { KPIGrid } from "@/components/dashboard/analytics/KPIGrid"
import { SpendChart } from "@/components/dashboard/analytics/SpendChart"
import { VendorChart } from "@/components/dashboard/analytics/VendorChart"
import { TaxChart } from "@/components/dashboard/analytics/TaxChart"
import { RecentInvoices } from "@/components/dashboard/analytics/RecentInvoices"
import { DashboardFilters } from "@/components/dashboard/analytics/DashboardFilters"
import { AnalyticsView } from "@/components/dashboard/views/AnalyticsView"
import { ReportsView } from "@/components/dashboard/views/ReportsView"
import { WelcomeBanner } from "@/components/dashboard/WelcomeBanner"
import { InvoiceStatusWidget } from "@/components/dashboard/InvoiceStatusWidget"
import { CurrencyBreakdownCard } from "@/components/dashboard/CurrencyBreakdownCard"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function Dashboard() {
  return (
    <div className="flex-1 space-y-5 p-4 md:p-8 pt-6">

      {/* Welcome / CTA banner */}
      <WelcomeBanner />

      {/* Filters */}
      <DashboardFilters />

      <Tabs defaultValue="overview" className="space-y-5">
        <TabsList className="bg-secondary/60 border border-border">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        {/* ── Overview tab ─────────────────────────────────────── */}
        <TabsContent value="overview" className="space-y-5">
          <KPIGrid />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-7">
            {/* Spend chart spans 4 cols */}
            <div className="col-span-full lg:col-span-4">
              <SpendChart />
            </div>
            {/* Vendor chart spans 3 cols */}
            <div className="col-span-full lg:col-span-3">
              <VendorChart />
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-7">
            {/* Recent invoices spans 4 cols */}
            <div className="col-span-full lg:col-span-4">
              <RecentInvoices />
            </div>
            {/* Right column: Tax chart + Status widget + Currency breakdown */}
            <div className="col-span-full lg:col-span-3 space-y-5">
              <TaxChart />
              <InvoiceStatusWidget />
              <CurrencyBreakdownCard />
            </div>
          </div>
        </TabsContent>

        {/* ── Analytics tab ────────────────────────────────────── */}
        <TabsContent value="analytics" className="space-y-5">
          <AnalyticsView />
        </TabsContent>

        {/* ── Reports tab ──────────────────────────────────────── */}
        <TabsContent value="reports" className="space-y-5">
          <ReportsView />
        </TabsContent>
      </Tabs>
    </div>
  )
}

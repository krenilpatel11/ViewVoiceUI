import { KPIGrid } from "@/components/dashboard/analytics/KPIGrid"
import { SpendChart } from "@/components/dashboard/analytics/SpendChart"
import { VendorChart } from "@/components/dashboard/analytics/VendorChart"
import { TaxChart } from "@/components/dashboard/analytics/TaxChart"
import { RecentInvoices } from "@/components/dashboard/analytics/RecentInvoices"
import { DashboardFilters } from "@/components/dashboard/analytics/DashboardFilters"
import { AnalyticsView } from "@/components/dashboard/views/AnalyticsView"
import { ReportsView } from "@/components/dashboard/views/ReportsView"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function Dashboard() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <DashboardFilters />

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="space-y-4">
          <KPIGrid />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <SpendChart />
            <VendorChart />
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <div className="col-span-4">
              <RecentInvoices />
            </div>
            <div className="col-span-3">
              <TaxChart />
            </div>
          </div>
        </TabsContent>
        <TabsContent value="analytics" className="space-y-4">
          <AnalyticsView />
        </TabsContent>
        <TabsContent value="reports" className="space-y-4">
          <ReportsView />
        </TabsContent>
      </Tabs>
    </div>
  )
}

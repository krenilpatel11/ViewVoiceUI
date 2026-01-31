import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { FileText, Download, Share2 } from "lucide-react"
import { toast } from "sonner"

const reports = [
  { id: "REP-001", name: "Q4 2023 Financial Summary", date: "2024-01-15", type: "PDF", size: "2.5 MB" },
  { id: "REP-002", name: "Annual Tax Report 2023", date: "2024-01-10", type: "PDF", size: "4.1 MB" },
  { id: "REP-003", name: "Vendor Spend Analysis - Dec 2023", date: "2024-01-05", type: "CSV", size: "1.2 MB" },
  { id: "REP-004", name: "Operational Expenses Review", date: "2023-12-28", type: "PDF", size: "1.8 MB" },
  { id: "REP-005", name: "Q3 2023 Financial Summary", date: "2023-10-15", type: "PDF", size: "2.4 MB" },
]

export function ReportsView() {
  const handleDownload = (reportName: string) => {
    toast.success(`Downloading ${reportName}...`, {
      description: "Your download will start shortly."
    })
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Generated Reports</CardTitle>
          <CardDescription>Access and manage your financial reports.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report Name</TableHead>
                <TableHead>Date Generated</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Size</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell className="font-medium flex items-center gap-2">
                    <FileText className="h-4 w-4 text-primary" />
                    {report.name}
                  </TableCell>
                  <TableCell>{report.date}</TableCell>
                  <TableCell>{report.type}</TableCell>
                  <TableCell>{report.size}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => handleDownload(report.name)}>
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

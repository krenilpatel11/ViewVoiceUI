import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

const invoices = [
  {
    invoice: "INV001",
    status: "Paid",
    total: "$250.00",
    date: "2023-12-19",
    vendor: "Google Cloud",
  },
  {
    invoice: "INV002",
    status: "Pending",
    total: "$150.00",
    date: "2023-12-18",
    vendor: "Uber",
  },
  {
    invoice: "INV003",
    status: "Unpaid",
    total: "$350.00",
    date: "2023-12-17",
    vendor: "WeWork",
  },
  {
    invoice: "INV004",
    status: "Paid",
    total: "$450.00",
    date: "2023-12-16",
    vendor: "Slack",
  },
  {
    invoice: "INV005",
    status: "Paid",
    total: "$550.00",
    date: "2023-12-15",
    vendor: "AWS",
  },
]

export function RecentInvoices() {
  return (
    <Card className="col-span-12">
      <CardHeader className="px-7">
        <CardTitle>Recent Invoices</CardTitle>
        <CardDescription>
          Recent invoices from your vendors.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Vendor</TableHead>
              <TableHead className="hidden sm:table-cell">Status</TableHead>
              <TableHead className="hidden md:table-cell">Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow key={invoice.invoice}>
                <TableCell className="font-medium">{invoice.invoice}</TableCell>
                <TableCell>{invoice.vendor}</TableCell>
                <TableCell className="hidden sm:table-cell">
                  <Badge variant={invoice.status === "Paid" ? "secondary" : "outline"}>
                    {invoice.status}
                  </Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {invoice.date}
                </TableCell>
                <TableCell className="text-right">{invoice.total}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem>Download PDF</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

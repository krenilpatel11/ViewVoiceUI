import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { motion, AnimatePresence } from "framer-motion"
import { UploadCloud, FileText, CheckCircle, AlertCircle, X } from "lucide-react"
import { toast } from "sonner"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { InvoiceData } from "@/types/api"

// Mock parsing result
const MOCK_PARSED_INVOICE: InvoiceData = {
  vendorName: "Uber Receipts",
  vendorAddress: "1455 Market St, San Francisco, CA 94103",
  invoiceNumber: "UBER-12345",
  invoiceDate: "2023-12-05",
  invoiceTotal: 45.20,
  totalTax: 3.50,
  currency: "USD",
  billingRecipientName: "Dwayne Tatum",
  billingAddress: "...",
  shippingRecipientName: "...",
  shippingAddress: "...",
  customerName: "Dwayne Tatum",
  items: [
    { itemDescription: "Ride to Airport", quantity: 1, unitPrice: 41.70, taxRate: "8%" },
  ]
}

export function UploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [parsedData, setParsedData] = useState<InvoiceData | null>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const selectedFile = acceptedFiles[0]
    if (!selectedFile) return

    setFile(selectedFile)
    setParsedData(null)
    simulateUpload(selectedFile)
  }, [])

  const simulateUpload = (_file: File) => {
    setUploading(true)
    setProgress(0)

    // Simulate progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 10
      })
    }, 200)

    // Simulate completion
    setTimeout(() => {
      clearInterval(interval)
      setUploading(false)
      setProgress(100)
      setParsedData(MOCK_PARSED_INVOICE)
      toast.success("Invoice uploaded and parsed successfully!")
    }, 2500)
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    maxFiles: 1,
    multiple: false
  })

  const removeFile = () => {
    setFile(null)
    setParsedData(null)
    setProgress(0)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
      {/* Left: Upload Zone */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col gap-6"
      >
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">Upload Invoice</h2>
          <p className="text-muted-foreground">Drag and drop your invoice here to extract data automatically.</p>
        </div>

        <div
          {...getRootProps()}
          className={`
                border-2 border-dashed rounded-3xl p-12 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300
                ${isDragActive ? 'border-primary bg-primary/5 scale-[1.02]' : 'border-gray-200 hover:border-primary/50 hover:bg-gray-50'}
                ${file ? 'bg-gray-50 border-solid' : ''}
            `}
        >
          <input {...getInputProps()} />

          {!file ? (
            <>
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                <UploadCloud className="h-8 w-8 text-orange-600" />
              </div>
              <p className="text-lg font-medium">Click to upload or drag and drop</p>
              <p className="text-sm text-muted-foreground mt-2">PDF, PNG or JPG (max 10MB)</p>
            </>
          ) : (
            <div className="w-full">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-white rounded-lg border flex items-center justify-center shadow-sm">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-sm truncate">{file.name}</p>
                  <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                {!uploading && (
                  <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); removeFile(); }}>
                    <X className="h-5 w-5 text-gray-400" />
                  </Button>
                )}
              </div>

              {uploading || progress > 0 ? (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span>{uploading ? 'Uploading...' : 'Completed'}</span>
                    <span>{progress}%</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* Validation Info */}
        <Card className="bg-blue-50/50 border-blue-100 shadow-none">
          <CardContent className="flex gap-4 p-4 items-start">
            <AlertCircle className="h-5 w-5 text-blue-500 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-blue-700">AI Parsing Enabled</p>
              <p className="text-xs text-blue-600">Our system automatically detects vendor details, dates, and line items. Review the extracted data on the right.</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Right: Parsed Result */}
      <AnimatePresence>
        {parsedData && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="bg-white rounded-[30px] border shadow-sm p-6 overflow-hidden relative"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg">Parsed Details</h3>
              <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold flex items-center gap-1">
                <CheckCircle className="h-3 w-3" /> Confirmed
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground">Vendor</label>
                  <p className="font-semibold">{parsedData.vendorName}</p>
                  <p className="text-xs text-gray-500">{parsedData.vendorAddress}</p>
                </div>
                <div className="text-right">
                  <label className="text-xs text-muted-foreground">Total Amount</label>
                  <p className="text-2xl font-bold text-primary">{parsedData.currency} {parsedData.invoiceTotal?.toFixed(2)}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground">Invoice Date</label>
                  <p className="font-medium">{parsedData.invoiceDate}</p>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Invoice #</label>
                  <p className="font-medium">{parsedData.invoiceNumber}</p>
                </div>
              </div>

              <div>
                <label className="text-xs text-muted-foreground mb-2 block">Line Items</label>
                <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                  {parsedData.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-start text-sm">
                      <div>
                        <p className="font-medium">{item.itemDescription}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-semibold">{item.unitPrice.toFixed(2)}</p>
                    </div>
                  ))}
                  <div className="border-t pt-2 flex justify-between text-xs text-gray-500">
                    <span>Tax</span>
                    <span>{parsedData.totalTax.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <Button className="flex-1 rounded-full">Approve & Pay</Button>
                <Button variant="outline" className="flex-1 rounded-full">Edit</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

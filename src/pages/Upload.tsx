import { useState, useCallback, useRef } from "react"
import { useDropzone } from "react-dropzone"
import { motion, AnimatePresence } from "framer-motion"
import {
  UploadCloud, FileText, CheckCircle, AlertCircle, X,
  Loader2, Download, Eye, Trash2, Info, ArrowRight,
} from "lucide-react"
import { toast } from "sonner"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { ParsedInvoice } from "@/types/api"
import { useInvoices, formatCurrency } from "@/context/InvoiceContext"
import { Link } from "react-router-dom"

// ──────────────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────────────

type JobStatus = "queued" | "uploading" | "parsing" | "done" | "error"

interface FileJob {
  id:       string
  file:     File
  status:   JobStatus
  progress: number
  result:   ParsedInvoice | null
  errMsg:   string
}

function newJob(file: File): FileJob {
  return {
    id:       `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    file,
    status:   "queued",
    progress: 0,
    result:   null,
    errMsg:   "",
  }
}

// ──────────────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────────────

function downloadJSON(data: object, filename: string) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
  const url  = URL.createObjectURL(blob)
  const a    = document.createElement("a")
  a.href     = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

function fileSizeFmt(bytes: number) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`
}

const statusLabel: Record<JobStatus, string> = {
  queued:    "Queued",
  uploading: "Uploading…",
  parsing:   "AI parsing…",
  done:      "Complete",
  error:     "Failed",
}

const statusColor: Record<JobStatus, string> = {
  queued:    "text-muted-foreground",
  uploading: "text-primary",
  parsing:   "text-blue-600",
  done:      "text-emerald-600",
  error:     "text-destructive",
}

// ──────────────────────────────────────────────────────
// Invoice detail modal
// ──────────────────────────────────────────────────────

function InvoiceModal({ inv, onClose }: { inv: ParsedInvoice; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-background rounded-2xl border border-border shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6"
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-lg">{inv.data.vendorName ?? "Invoice"}</h3>
          <Button variant="ghost" size="icon" onClick={onClose}><X className="h-4 w-4" /></Button>
        </div>
        <div className="space-y-3 text-sm">
          <Row label="Invoice #"       value={inv.data.invoiceNumber} />
          <Row label="Date"            value={inv.data.invoiceDate} />
          <Row label="Customer"        value={inv.data.customerName} />
          <Row label="Total"           value={inv.data.invoiceTotal != null ? formatCurrency(inv.data.invoiceTotal, inv.data.currency) : undefined} />
          <Row label="Tax"             value={inv.data.totalTax     != null ? formatCurrency(inv.data.totalTax,     inv.data.currency) : undefined} />
          <Row label="Vendor Address"  value={inv.data.vendorAddress} />
          {inv.data.items?.length > 0 && (
            <div>
              <p className="font-medium text-muted-foreground mb-2">Line Items</p>
              <div className="space-y-2">
                {inv.data.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between bg-secondary/50 rounded-lg px-3 py-2">
                    <div>
                      <p className="font-medium">{item.itemDescription ?? `Item ${idx + 1}`}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity ?? 1}</p>
                    </div>
                    <p className="font-semibold">
                      {(item.lineTotal ?? item.unitPrice) != null
                        ? formatCurrency((item.lineTotal ?? item.unitPrice)!, inv.data.currency)
                        : "—"}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="flex gap-3 mt-6">
          <Button className="flex-1 gap-2 bg-gradient-brand text-white border-0" onClick={() => downloadJSON(inv, `invoice-${inv.id}.json`)}>
            <Download className="h-4 w-4" /> Download JSON
          </Button>
          <Button variant="outline" className="flex-1" onClick={onClose}>Close</Button>
        </div>
      </motion.div>
    </div>
  )
}

// ──────────────────────────────────────────────────────
// Main page
// ──────────────────────────────────────────────────────

export function UploadPage() {
  const { addInvoice, invoices, removeInvoice, apiUrl } = useInvoices()

  const [jobs,    setJobs]    = useState<FileJob[]>([])
  const [viewInv, setViewInv] = useState<ParsedInvoice | null>(null)

  // Keep a mutable ref so XHR callbacks always see the latest jobs array
  const jobsRef = useRef<FileJob[]>([])
  const syncJobs = (updater: (prev: FileJob[]) => FileJob[]) => {
    setJobs((prev) => {
      const next = updater(prev)
      jobsRef.current = next
      return next
    })
  }

  // ── Upload a single job ────────────────────────────────────────────
  const uploadJob = useCallback((job: FileJob) => {
    const formData = new FormData()
    formData.append("file", job.file)

    const xhr = new XMLHttpRequest()

    const patch = (partial: Partial<FileJob>) => {
      syncJobs((prev) =>
        prev.map((j) => (j.id === job.id ? { ...j, ...partial } : j))
      )
    }

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        patch({ progress: Math.round((e.loaded / e.total) * 75), status: "uploading" })
      }
    }

    xhr.onload = () => {
      if (xhr.status === 201) {
        patch({ status: "parsing", progress: 85 })
        try {
          const parsed: ParsedInvoice = JSON.parse(xhr.responseText)
          patch({ status: "done", progress: 100, result: parsed })
          addInvoice(parsed)
          toast.success(`Parsed: ${parsed.data.vendorName ?? job.file.name}`, {
            description: parsed.data.invoiceTotal != null
              ? `Total: ${formatCurrency(parsed.data.invoiceTotal, parsed.data.currency)}`
              : undefined,
          })
        } catch {
          patch({ status: "error", errMsg: "Unexpected response from server." })
          toast.error(`Parse failed: ${job.file.name}`)
        }
      } else {
        let errMsg = `HTTP ${xhr.status}`
        try { errMsg = JSON.parse(xhr.responseText).error ?? errMsg } catch { /* noop */ }
        patch({ status: "error", errMsg })
        toast.error(`Upload failed: ${job.file.name}`, { description: errMsg })
      }
    }

    xhr.onerror = () => {
      patch({ status: "error", errMsg: "Network error — is the API server running?" })
      toast.error("Network error", { description: "Could not reach the API." })
    }

    xhr.open("POST", `${apiUrl}/api/documents/amazon`)
    xhr.send(formData)
  }, [addInvoice, apiUrl])

  // ── onDrop: enqueue all files and start uploading concurrently ─────
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (!acceptedFiles.length) return

    const newJobs = acceptedFiles.map(newJob)

    syncJobs((prev) => {
      const next = [...prev, ...newJobs]
      jobsRef.current = next
      return next
    })

    // Fire all uploads immediately (concurrent)
    newJobs.forEach((j) => uploadJob(j))
  }, [uploadJob])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
    },
    multiple: true,
  })

  const removeJob = (id: string) => syncJobs((prev) => prev.filter((j) => j.id !== id))
  const clearDone = () => syncJobs((prev) => prev.filter((j) => j.status !== "done" && j.status !== "error"))

  const activeCount = jobs.filter((j) => j.status === "uploading" || j.status === "parsing" || j.status === "queued").length
  const doneCount   = jobs.filter((j) => j.status === "done").length
  const errorCount  = jobs.filter((j) => j.status === "error").length

  return (
    <>
      {viewInv && <InvoiceModal inv={viewInv} onClose={() => setViewInv(null)} />}

      <div className="space-y-8">
        <div className="space-y-1">
          <h2 className="text-2xl font-extrabold tracking-tight">Upload Invoices</h2>
          <p className="text-muted-foreground text-sm">
            Drop one or many files — AI extracts every field automatically. Uploads run in parallel.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* ── Left: dropzone ──────────────────────────────────── */}
          <div className="flex flex-col gap-5">
            {/* Dropzone */}
            <div
              {...getRootProps()}
              className={[
                "border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center",
                "text-center cursor-pointer transition-all duration-200 min-h-[220px] select-none",
                isDragActive
                  ? "border-primary bg-indigo-50/60 dark:bg-indigo-900/20 scale-[1.01]"
                  : "border-border hover:border-indigo-300 hover:bg-secondary/40",
              ].join(" ")}
            >
              <input {...getInputProps()} />
              <div className="h-14 w-14 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center mb-4">
                <UploadCloud className={`h-7 w-7 ${isDragActive ? "text-primary animate-bounce" : "text-indigo-500"}`} />
              </div>
              {isDragActive ? (
                <p className="text-base font-semibold text-primary">Drop to upload</p>
              ) : (
                <>
                  <p className="text-base font-semibold">Click to upload or drag & drop</p>
                  <p className="text-sm text-muted-foreground mt-1.5">
                    PDF, PNG, or JPG · Max 10 MB each · <span className="text-primary font-medium">Multiple files supported</span>
                  </p>
                </>
              )}
            </div>

            {/* Info card */}
            <Card className="bg-indigo-50/50 dark:bg-indigo-950/20 border-indigo-100 dark:border-indigo-900 shadow-none">
              <CardContent className="flex gap-3 p-4 items-start">
                <Info className="h-4 w-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-400">Parallel AI processing</p>
                  <p className="text-xs text-indigo-600/80 dark:text-indigo-500">
                    All files are uploaded and parsed concurrently. Azure Document Intelligence extracts vendor,
                    date, line items, and tax from each invoice simultaneously.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Batch summary + clear button */}
            {jobs.length > 0 && (
              <div className="flex items-center justify-between text-sm">
                <div className="flex gap-4 text-muted-foreground">
                  {activeCount > 0 && <span className="text-primary font-medium">{activeCount} processing</span>}
                  {doneCount   > 0 && <span className="text-emerald-600 font-medium">{doneCount} done</span>}
                  {errorCount  > 0 && <span className="text-destructive font-medium">{errorCount} failed</span>}
                </div>
                {(doneCount > 0 || errorCount > 0) && (
                  <Button variant="ghost" size="sm" className="text-xs h-7 px-3" onClick={clearDone}>
                    Clear finished
                  </Button>
                )}
              </div>
            )}

            {/* Job queue list */}
            <AnimatePresence initial={false}>
              {jobs.map((job) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border border-border rounded-xl p-3.5 bg-white dark:bg-card shadow-card"
                >
                  <div className="flex items-center gap-3">
                    {/* Icon */}
                    <div className="h-9 w-9 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                      {job.status === "uploading" || job.status === "parsing" ? (
                        <Loader2 className="h-4 w-4 text-primary animate-spin" />
                      ) : job.status === "done" ? (
                        <CheckCircle className="h-4 w-4 text-emerald-500" />
                      ) : job.status === "error" ? (
                        <AlertCircle className="h-4 w-4 text-destructive" />
                      ) : (
                        <FileText className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>

                    {/* Name + status */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{job.file.name}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className={`text-xs font-medium ${statusColor[job.status]}`}>
                          {statusLabel[job.status]}
                        </span>
                        <span className="text-xs text-muted-foreground">{fileSizeFmt(job.file.size)}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 flex-shrink-0">
                      {job.result && (
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setViewInv(job.result!)}>
                          <Eye className="h-3.5 w-3.5" />
                        </Button>
                      )}
                      {job.result && (
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => downloadJSON(job.result!, `invoice-${job.result!.id}.json`)}>
                          <Download className="h-3.5 w-3.5" />
                        </Button>
                      )}
                      {job.status !== "uploading" && job.status !== "parsing" && (
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive" onClick={() => removeJob(job.id)}>
                          <X className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Progress bar */}
                  {(job.status === "uploading" || job.status === "parsing" || job.status === "done") && (
                    <div className="mt-2.5 space-y-1">
                      <Progress
                        value={job.progress}
                        className="h-1.5"
                      />
                      {job.status !== "done" && (
                        <div className="flex justify-between text-[10px] text-muted-foreground">
                          <span>{statusLabel[job.status]}</span>
                          <span>{job.progress}%</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Error message */}
                  {job.status === "error" && (
                    <p className="mt-2 text-xs text-destructive">{job.errMsg}</p>
                  )}

                  {/* Quick result summary */}
                  {job.result && (
                    <div className="mt-2.5 flex items-center justify-between bg-emerald-50 dark:bg-emerald-900/20 rounded-lg px-3 py-2">
                      <div className="text-xs">
                        <span className="font-semibold text-foreground">{job.result.data.vendorName ?? "Unknown"}</span>
                        {job.result.data.invoiceDate && (
                          <span className="text-muted-foreground ml-2">{job.result.data.invoiceDate}</span>
                        )}
                      </div>
                      {job.result.data.invoiceTotal != null && (
                        <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                          {formatCurrency(job.result.data.invoiceTotal, job.result.data.currency)}
                        </span>
                      )}
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* ── Right: parsed results grid ──────────────────────── */}
          <div>
            {doneCount === 0 ? (
              <div className="rounded-2xl border border-dashed flex flex-col items-center justify-center p-12 text-center min-h-[280px]">
                <FileText className="h-10 w-10 text-muted-foreground/30 mb-3" />
                <p className="font-medium text-muted-foreground">Parsed results appear here</p>
                <p className="text-sm text-muted-foreground/60 mt-1">Upload one or more invoices to get started</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                    Parsed this session ({doneCount})
                  </h3>
                  <Link to="/dashboard">
                    <Button variant="outline" size="sm" className="h-7 px-3 text-xs gap-1">
                      Dashboard <ArrowRight className="h-3 w-3" />
                    </Button>
                  </Link>
                </div>
                <div className="space-y-3">
                  <AnimatePresence initial={false}>
                    {jobs.filter((j) => j.status === "done" && j.result).map((job) => (
                      <motion.div
                        key={job.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="border border-border rounded-xl p-4 bg-white dark:bg-card shadow-card"
                      >
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="h-10 w-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center flex-shrink-0">
                              <FileText className="h-5 w-5 text-indigo-500" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-semibold text-sm truncate">{job.result!.data.vendorName ?? "Unknown Vendor"}</p>
                              <p className="text-xs text-muted-foreground truncate">{job.file.name}</p>
                            </div>
                          </div>
                          <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 shrink-0 gap-1 text-[10px]">
                            <CheckCircle className="h-3 w-3" /> Parsed
                          </Badge>
                        </div>

                        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm mb-3">
                          <div>
                            <span className="text-xs text-muted-foreground">Total</span>
                            <p className="font-bold text-primary">
                              {job.result!.data.invoiceTotal != null
                                ? formatCurrency(job.result!.data.invoiceTotal, job.result!.data.currency)
                                : "—"}
                            </p>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">Date</span>
                            <p className="font-medium text-sm">{job.result!.data.invoiceDate ?? "—"}</p>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">Invoice #</span>
                            <p className="font-medium text-sm truncate">{job.result!.data.invoiceNumber ?? "—"}</p>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">Tax</span>
                            <p className="font-medium text-sm">
                              {job.result!.data.totalTax != null
                                ? formatCurrency(job.result!.data.totalTax, job.result!.data.currency)
                                : "—"}
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="flex-1 h-7 text-xs gap-1" onClick={() => setViewInv(job.result!)}>
                            <Eye className="h-3 w-3" /> Details
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1 h-7 text-xs gap-1" onClick={() => downloadJSON(job.result!, `invoice-${job.result!.id}.json`)}>
                            <Download className="h-3 w-3" /> JSON
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Upload history ─────────────────────────────────────── */}
        {invoices.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">
                All Invoices
                <span className="ml-2 text-muted-foreground font-normal text-sm">({invoices.length})</span>
              </h3>
              <Link to="/dashboard">
                <Button variant="outline" size="sm" className="h-8 px-3 text-xs gap-1">
                  View Dashboard <ArrowRight className="h-3 w-3" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {invoices.map((inv) => (
                <Card key={inv.id} className="p-4 shadow-card card-lift">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center flex-shrink-0">
                        <FileText className="h-4 w-4 text-indigo-500" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-sm truncate">{inv.data.vendorName ?? "Unknown"}</p>
                        <p className="text-xs text-muted-foreground truncate">{inv.filename}</p>
                      </div>
                    </div>
                    <div className="flex gap-1 flex-shrink-0">
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setViewInv(inv)}>
                        <Eye className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-muted-foreground hover:text-destructive"
                        onClick={() => removeInvoice(inv.id)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                  <div className="mt-3 flex justify-between items-center">
                    <p className="text-base font-bold text-primary">
                      {inv.data.invoiceTotal != null
                        ? formatCurrency(inv.data.invoiceTotal, inv.data.currency)
                        : "—"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(inv.parsedAt).toLocaleDateString()}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </>
  )
}

// ──────────────────────────────────────────────
function Row({ label, value }: { label: string; value?: string | number }) {
  if (value == null || value === "") return null
  return (
    <div className="flex justify-between gap-4">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-right">{String(value)}</span>
    </div>
  )
}

import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { AppLayout } from "@/components/layout/AppLayout"
import { ThemeProvider } from "@/providers/theme-provider"
import { InvoiceProvider } from "@/context/InvoiceContext"
import { Toaster } from "@/components/ui/sonner"
import { Dashboard } from "@/pages/Dashboard"
import { UploadPage } from "@/pages/Upload"
import { LandingPage } from "@/pages/LandingPage"
import { HowItWorks } from "@/pages/HowItWorks"
import { AboutPage } from "@/pages/About"
import { ContactPage } from "@/pages/Contact"
import { ComingSoonPage } from "@/pages/ComingSoon"

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="viewvoice-ui-theme">
      <InvoiceProvider>
        <Router>
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              {/* Stub pages for footer links */}
              <Route path="/features"  element={<ComingSoonPage title="Features" />} />
              <Route path="/pricing"   element={<ComingSoonPage title="Pricing" />} />
              <Route path="/security"  element={<ComingSoonPage title="Security" />} />
              <Route path="/careers"   element={<ComingSoonPage title="Careers" />} />
              <Route path="/blog"      element={<ComingSoonPage title="Blog" />} />
              <Route path="/privacy"   element={<ComingSoonPage title="Privacy Policy" />} />
              <Route path="/terms"     element={<ComingSoonPage title="Terms of Service" />} />
              <Route path="/cookies"   element={<ComingSoonPage title="Cookie Policy" />} />
              <Route
                path="/dashboard"
                element={<DashboardLayout><Dashboard /></DashboardLayout>}
              />
              <Route
                path="/upload"
                element={<DashboardLayout><UploadPage /></DashboardLayout>}
              />
              {/* 404 fallback */}
              <Route path="*" element={<ComingSoonPage title="Page Not Found" />} />
            </Route>
          </Routes>
        </Router>
        <Toaster position="top-right" richColors />
      </InvoiceProvider>
    </ThemeProvider>
  )
}

export default App

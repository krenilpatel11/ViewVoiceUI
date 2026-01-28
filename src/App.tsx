import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { AppLayout } from "@/components/layout/AppLayout"
import { ThemeProvider } from "@/providers/theme-provider"
import { Dashboard } from "@/pages/Dashboard"
import { UploadPage } from "@/pages/Upload"
import { LandingPage } from "@/pages/LandingPage"
import { HowItWorks } from "@/pages/HowItWorks"
import { AboutPage } from "@/pages/About"
import { ContactPage } from "@/pages/Contact"

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="viewvoice-ui-theme">
      <Router>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/dashboard" element={<DashboardLayout><Dashboard /></DashboardLayout>} />
            <Route path="/upload" element={<DashboardLayout><UploadPage /></DashboardLayout>} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  )
}

export default App

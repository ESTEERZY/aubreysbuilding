import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Analytics } from '@vercel/analytics/react'
import Home from './components/Home'
import CaseStudyTemplate from './components/CaseStudyTemplate'
import PrivacyPolicy from './components/PrivacyPolicy'
import TermsOfService from './components/TermsOfService'
import Sitemap from './components/Sitemap'

// A premium helper component to restore scroll state to the top of the page on route transition
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Analytics />
      <div className="min-h-screen bg-charcoal text-white font-sans selection:bg-gold selection:text-charcoal">
        <Routes>
          {/* Main Portfolio Index */}
          <Route path="/" element={<Home />} />
          
          {/* Legal / Policy Routes */}
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/privacy-policy.html" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/terms-of-service.html" element={<TermsOfService />} />
          <Route path="/sitemap" element={<Sitemap />} />
          <Route path="/sitemap.html" element={<Sitemap />} />

          {/* Reusable, Premium Case Study Layout Template Route */}
          <Route path="/case-study/:id" element={<CaseStudyTemplate />} />
          <Route path="/:id.html" element={<CaseStudyTemplate />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

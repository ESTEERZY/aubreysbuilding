import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from './Header'
import Hero from './Hero'
import About from './About'
import DesignSignatures from './DesignSignatures'
import Projects from './Projects'
import FAQ from './FAQ'
import Contact from './Contact'
import Footer from './Footer'
import { SEOHead } from './SEOHead'

const Home = () => {
  const location = useLocation()

  useEffect(() => {
    const state = location.state as { scrollToContact?: boolean; scrollToSection?: string } | null
    const targetId = state?.scrollToContact ? 'contact' : state?.scrollToSection

    if (targetId) {
      const targetElement = document.getElementById(targetId)
      if (targetElement) {
        setTimeout(() => {
          targetElement.scrollIntoView({ behavior: 'smooth' })
        }, 150)
      }
    }
  }, [location])

  return (
    <>
      <SEOHead pageKey="home" />
      <Header />
      <main>
        <Hero />
        <Projects />
        <About />
        <DesignSignatures />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default Home

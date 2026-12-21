import { useState } from 'react'
import Header from './components/Header.jsx'
import HeroSection from './components/HeroSection.jsx'
import PortfolioSection from './components/PortfolioSection.jsx'
import ContactSection from './components/ContactSection.jsx'
import {
  AboutSection,
  Differentiators,
  FAQSection,
  FloatingWhatsApp,
  Footer,
  ProcessSection,
  ServicesSection,
  TechnologySection,
  TestimonialsSection,
} from './components/ContentSections.jsx'

export default function App() {
  const [category, setCategory] = useState('')

  const chooseCategory = (value) => {
    setCategory(value)
    window.setTimeout(() => {
      document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.setTimeout(() => document.getElementById('service-category')?.focus({ preventScroll: true }), 360)
    }, 40)
  }

  return <>
    <Header />
    <main>
      <HeroSection />
      <Differentiators />
      <ServicesSection />
      <PortfolioSection onChooseCategory={chooseCategory} />
      <TechnologySection />
      <ProcessSection />
      <AboutSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection category={category} setCategory={setCategory} />
    </main>
    <Footer />
    <FloatingWhatsApp />
  </>
}

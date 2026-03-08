import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutSection from './components/AboutSection'
import ResearchSection from './components/ResearchSection'
import PublicationsSection from './components/PublicationsSection'
import OutreachSection from './components/OutreachSection'
import HonorsSection from './components/HonorsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#f8f6f0] text-[#1f2933]">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <ResearchSection />
        <PublicationsSection />
        <OutreachSection />
        <HonorsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

import Header from '../components/Header'
import Hero from '../components/Hero'
import BentoAccordion from '../components/BentoAccordion'
import Pricing from '../components/Pricing'
import SocialProof from '../components/SocialProof'
import FAQ from '../components/FAQ'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BentoAccordion />
        <SocialProof />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}

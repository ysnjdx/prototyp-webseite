import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Showcase from './components/Showcase'
import CTA from './components/CTA'
import Footer from './components/Footer'
import Builder from './components/Builder'

export default function App() {
  const [prompt, setPrompt] = useState<string | null>(null)

  if (prompt !== null) {
    return <Builder initialPrompt={prompt} onBack={() => setPrompt(null)} />
  }

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero onSubmit={setPrompt} />
        <Features />
        <Showcase />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

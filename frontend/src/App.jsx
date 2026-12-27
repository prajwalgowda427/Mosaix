import TopBar from './components/TopBar.jsx'
import Hero from './components/Hero.jsx'
import BeforeAfter from './components/BeforeAfter.jsx'
import Steps from './components/Steps.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-paper font-sans text-pine">
      <div aria-hidden="true" className="page-glow pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="dot-layer pointer-events-none absolute inset-0" />

      <TopBar />

      <main className="relative z-10 flex-1">
        <Hero />
        <BeforeAfter />
        <Steps />
      </main>

      <Footer />
    </div>
  )
}

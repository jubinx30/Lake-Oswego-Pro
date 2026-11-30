import { useRef, useState } from 'react'
import BottomNav from './components/BottomNav'
import CalculatorView from './components/CalculatorView'
import ContactView from './components/ContactView'
import Header from './components/Header'
import PackagesView from './components/PackagesView'
import ServiceDetailsModal from './components/ServiceDetailsModal'
import ServicesView from './components/ServicesView'

export function App() {
  const [activeTab, setActiveTab] = useState('services')
  const [selectedService, setSelectedService] = useState(null)
  const mainRef = useRef(null)

  const handleNavigate = (tab) => {
    setActiveTab(tab)
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-200 via-sky-50 to-slate-200 sm:py-6 sm:px-4 flex flex-col items-center">
      {/* Desktop Mobile Device Frame (440x956 at 100% zoom; edge-to-edge on mobile) */}
      <div className="w-full h-[100dvh] sm:w-[440px] sm:h-[956px] sm:my-auto bg-slate-50 relative flex flex-col overflow-hidden sm:rounded-[2.75rem] sm:border-[8px] sm:border-slate-900 sm:shadow-[0_24px_60px_-12px_rgba(15,23,42,0.35)]">
        {/* Subtle top speaker notch on desktop preview */}
        <div className="hidden sm:flex items-center justify-center pt-2 pb-1 bg-white flex-shrink-0">
          <div className="w-24 h-5 rounded-full bg-slate-900 flex items-center justify-end px-2">
            <span className="w-2 h-2 rounded-full bg-slate-700" />
          </div>
        </div>

        <Header activeTab={activeTab} onNavigate={handleNavigate} />

        <main ref={mainRef} className="flex-1 overflow-y-auto no-scrollbar">
          {activeTab === 'services' && (
            <ServicesView
              onNavigate={handleNavigate}
              onViewDetails={(service) => setSelectedService(service)}
            />
          )}
          {activeTab === 'calculator' && <CalculatorView onNavigate={handleNavigate} />}
          {activeTab === 'packages' && <PackagesView onNavigate={handleNavigate} />}
          {activeTab === 'contact' && <ContactView />}
        </main>

        <BottomNav activeTab={activeTab} onTabChange={handleNavigate} />

        {/* Subtle bottom home indicator on desktop preview */}
        <div className="hidden sm:flex items-center justify-center py-1.5 bg-white/95 flex-shrink-0">
          <div className="w-28 h-1 rounded-full bg-slate-300" />
        </div>

        <ServiceDetailsModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onNavigate={handleNavigate}
        />
      </div>
    </div>
  )
}

export default App

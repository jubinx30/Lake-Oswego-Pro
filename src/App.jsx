import { useEffect, useRef, useState } from 'react'
import BottomNav from './components/BottomNav'
import CalculatorView from './components/CalculatorView'
import ContactView from './components/ContactView'
import Header from './components/Header'
import HomeProfileModal from './components/HomeProfileModal'
import PackagesView from './components/PackagesView'
import ServiceDetailsModal from './components/ServiceDetailsModal'
import ServicesView from './components/ServicesView'
import StainGuideModal from './components/StainGuideModal'
import { SERVICE_AREAS } from './data/servicesData'

const BOOKINGS_STORAGE_KEY = 'lake_oswego_pro_bookings_v1'
const HOME_PROFILE_STORAGE_KEY = 'lake_oswego_pro_home_profile_v1'

const DEFAULT_HOME_PROFILE = {
  name: '',
  phone: '',
  area: SERVICE_AREAS[0],
  address: '',
  rooms: 3,
  hasPets: false,
}

export function App() {
  const [activeTab, setActiveTab] = useState('services')
  const [selectedService, setSelectedService] = useState(null)
  const [stainGuideOpen, setStainGuideOpen] = useState(false)
  const [homeProfileOpen, setHomeProfileOpen] = useState(false)
  const [calcPreset, setCalcPreset] = useState(null)
  const [quoteDraft, setQuoteDraft] = useState(null)

  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem(BOOKINGS_STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [homeProfile, setHomeProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(HOME_PROFILE_STORAGE_KEY)
      return saved ? { ...DEFAULT_HOME_PROFILE, ...JSON.parse(saved) } : DEFAULT_HOME_PROFILE
    } catch {
      return DEFAULT_HOME_PROFILE
    }
  })

  const mainRef = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings))
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings])

  useEffect(() => {
    try {
      localStorage.setItem(HOME_PROFILE_STORAGE_KEY, JSON.stringify(homeProfile))
    } catch {
      // Ignore storage quota errors
    }
  }, [homeProfile])

  const handleNavigate = (tab) => {
    setActiveTab(tab)
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleSelectQuote = (quote) => {
    setQuoteDraft(quote)
    handleNavigate('contact')
  }

  const handleBookSpotTreatment = (stainLabel) => {
    setQuoteDraft({
      title: `Targeted Spot Treatment: ${stainLabel}`,
      total: 169,
      duration: '1–2 hrs',
      details: 'Includes deep steam extraction & specialized stain pre-treatment',
    })
    handleNavigate('contact')
  }

  const handleEstimateForHome = (profile) => {
    setCalcPreset({ rooms: profile.rooms, hasPets: profile.hasPets, key: Date.now() })
    handleNavigate('calculator')
  }

  const hasSavedHome = Boolean(homeProfile.name || homeProfile.phone || bookings.length > 0)

  return (
    <div className="fixed inset-0 sm:static sm:min-h-screen w-full bg-white sm:py-6 sm:px-4 flex flex-col items-center overflow-hidden sm:overflow-visible">
      {/* Desktop Mobile Device Frame (440x956 at 100% zoom; edge-to-edge on mobile) */}
      <div className="w-full flex-1 min-h-0 sm:flex-none sm:w-[440px] sm:h-[956px] sm:my-auto bg-slate-50 relative flex flex-col overflow-hidden sm:rounded-[2.75rem] sm:border-[8px] sm:border-slate-800 sm:ring-1 sm:ring-slate-900/10 sm:shadow-[0_25px_60px_-15px_rgba(15,23,42,0.28)]">
        {/* Seamless gradient top bar (notch + header) */}
        <div className="flex-shrink-0 z-30 bg-gradient-to-r from-sky-600 via-brand to-blue-700 shadow-md pt-[env(safe-area-inset-top)] sm:pt-0">
          <div className="hidden sm:flex items-center justify-center pt-2 pb-1">
            <div className="w-24 h-5 rounded-full bg-slate-950 flex items-center justify-end px-2">
              <span className="w-2 h-2 rounded-full bg-slate-700" />
            </div>
          </div>

          <Header
            activeTab={activeTab}
            onNavigate={handleNavigate}
            onOpenHomeProfile={() => setHomeProfileOpen(true)}
            hasSavedHome={hasSavedHome}
          />
        </div>

        <main ref={mainRef} className="flex-1 overflow-y-auto no-scrollbar">
          {activeTab === 'services' && (
            <ServicesView
              onNavigate={handleNavigate}
              onViewDetails={(service) => setSelectedService(service)}
              onOpenStainGuide={() => setStainGuideOpen(true)}
            />
          )}
          {activeTab === 'calculator' && (
            <CalculatorView
              key={calcPreset?.key || 'calc'}
              onSelectQuote={handleSelectQuote}
              homeProfile={homeProfile}
              initialPreset={calcPreset}
            />
          )}
          {activeTab === 'packages' && (
            <PackagesView onNavigate={handleNavigate} onSelectQuote={handleSelectQuote} />
          )}
          {activeTab === 'contact' && (
            <ContactView
              quoteDraft={quoteDraft}
              onClearQuote={() => setQuoteDraft(null)}
              bookings={bookings}
              onAddBooking={(b) => setBookings((prev) => [b, ...prev])}
              onDeleteBooking={(id) =>
                setBookings((prev) => prev.filter((item) => item.id !== id))
              }
              homeProfile={homeProfile}
            />
          )}
        </main>

        <BottomNav
          activeTab={activeTab}
          onTabChange={handleNavigate}
          hasQuoteDraft={Boolean(quoteDraft)}
        />

        {/* Subtle bottom home indicator on desktop preview */}
        <div className="hidden sm:flex items-center justify-center py-1.5 bg-white/95 flex-shrink-0">
          <div className="w-28 h-1 rounded-full bg-slate-300" />
        </div>

        <ServiceDetailsModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onNavigate={handleNavigate}
        />

        <StainGuideModal
          isOpen={stainGuideOpen}
          onClose={() => setStainGuideOpen(false)}
          onBookSpotTreatment={handleBookSpotTreatment}
        />

        <HomeProfileModal
          key={homeProfileOpen ? 'open' : 'closed'}
          isOpen={homeProfileOpen}
          onClose={() => setHomeProfileOpen(false)}
          homeProfile={homeProfile}
          onSaveProfile={setHomeProfile}
          bookings={bookings}
          onDeleteBooking={(id) =>
            setBookings((prev) => prev.filter((item) => item.id !== id))
          }
          onEstimateForHome={handleEstimateForHome}
        />
      </div>
    </div>
  )
}

export default App

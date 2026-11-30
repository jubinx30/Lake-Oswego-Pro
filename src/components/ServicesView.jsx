import { useState } from 'react'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { FILTER_CATEGORIES, SERVICES_DATA } from '../data/servicesData'
import ServiceCard from './ServiceCard'
import TrustSection from './TrustSection'

export default function ServicesView({ onNavigate, onViewDetails }) {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredServices = SERVICES_DATA.filter((service) =>
    service.categories.includes(activeFilter)
  )

  return (
    <div className="flex flex-col px-4 pt-4 pb-6">
      {/* Hero & Introduction */}
      <section className="flex flex-col">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-tint text-brand w-fit mb-2.5 shadow-sm">
          <ShieldCheck className="w-4 h-4" />
          <span className="text-[11px] font-bold uppercase tracking-wider">Our Services</span>
        </div>

        <h1 className="text-[26px] font-bold text-slate-900 tracking-tight leading-tight mb-1.5">
          Complete Cleaning Solutions
        </h1>

        <p className="text-sm text-slate-600 leading-relaxed">
          Discover our comprehensive range of professional cleaning services designed to keep your
          home fresh, healthy, and beautiful.
        </p>

        {/* Cost Estimator Promo Card */}
        <div className="mt-4 bg-gradient-to-r from-sky-600 to-sky-700 text-white p-4 rounded-2xl shadow-md flex items-center justify-between gap-3 relative overflow-hidden">
          <div className="flex flex-col z-10 max-w-[66%]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-100 mb-0.5">
              Need a fast price?
            </span>
            <span className="text-lg font-bold text-white leading-snug">
              Instant Cost Estimator
            </span>
            <p className="text-xs text-sky-100/95 mt-0.5">
              Calculate square footage in 30 seconds
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className="z-10 min-h-[44px] px-4 rounded-full bg-white text-brand hover:bg-sky-50 active:scale-95 font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Start</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="absolute -right-4 -bottom-6 w-24 h-24 rounded-full bg-white/10 pointer-events-none" />
        </div>

        {/* Horizontal Filter Chips */}
        <div
          role="tablist"
          aria-label="Filter cleaning services"
          className="flex items-center gap-2 overflow-x-auto py-3 -mx-4 px-4 mt-2 no-scrollbar"
        >
          {FILTER_CATEGORIES.map((category) => {
            const isActive = activeFilter === category.id
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(category.id)}
                className={`min-h-[44px] px-4 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                  isActive
                    ? 'bg-brand text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-brand-tint hover:text-brand'
                }`}
              >
                {category.label}
              </button>
            )
          })}
        </div>
      </section>

      {/* Service Cards */}
      <section className="flex flex-col gap-5 mt-2">
        {filteredServices.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onNavigate={onNavigate}
            onViewDetails={onViewDetails}
          />
        ))}
      </section>

      {/* Heritage & Trust Card */}
      <TrustSection />
    </div>
  )
}

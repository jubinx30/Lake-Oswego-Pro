import { useState } from 'react'
import { AlertTriangle, ArrowRight, Leaf, ShieldCheck, Star, Zap } from 'lucide-react'
import { FILTER_CATEGORIES, SERVICES_DATA } from '../data/servicesData'
import ServiceCard from './ServiceCard'
import TrustSection from './TrustSection'

export default function ServicesView({ onNavigate, onViewDetails, onOpenStainGuide }) {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredServices = SERVICES_DATA.filter((service) =>
    service.categories.includes(activeFilter)
  )

  return (
    <div className="flex flex-col px-4 pt-4 pb-6 bg-gradient-to-b from-sky-100 via-slate-200/75 to-sky-100/80 relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-sky-300/20 blur-2xl pointer-events-none" />
      <div className="absolute top-64 -left-16 w-40 h-40 rounded-full bg-blue-300/15 blur-2xl pointer-events-none" />
      {/* Vibrant Hero Banner */}
      <section className="flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 border border-sky-200 text-brand">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span className="text-[11px] font-extrabold uppercase tracking-wider">Our Services</span>
          </div>

          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 border border-amber-300/70 text-amber-800 text-[11px] font-extrabold">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
            <span>4.9 • Est. 1985</span>
          </div>
        </div>

        <h1 className="text-[28px] font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-2">
          Complete Cleaning{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-700">
            Solutions
          </span>
        </h1>

        <p className="text-sm text-slate-600 leading-relaxed">
          Deep steam extraction and eco-safe care designed to keep your Lake Oswego home fresh,
          healthy, and spotless.
        </p>

        {/* Quick Trust Strip */}
        <div className="grid grid-cols-3 gap-2 mt-3.5">
          <div className="bg-white rounded-2xl py-2.5 px-2 border border-sky-100 shadow-sm text-center">
            <p className="text-xs font-extrabold text-slate-900">40+ Yrs</p>
            <p className="text-[10px] font-semibold text-slate-500">Local Trust</p>
          </div>
          <div className="bg-emerald-50/80 rounded-2xl py-2.5 px-2 border border-emerald-200/70 shadow-sm text-center">
            <p className="text-xs font-extrabold text-eco flex items-center justify-center gap-1">
              <Leaf className="w-3 h-3" /> Eco-Safe
            </p>
            <p className="text-[10px] font-semibold text-emerald-800/70">Kid &amp; Pet Safe</p>
          </div>
          <div className="bg-sky-50/90 rounded-2xl py-2.5 px-2 border border-sky-200/70 shadow-sm text-center">
            <p className="text-xs font-extrabold text-brand">100%</p>
            <p className="text-[10px] font-semibold text-sky-900/70">Guaranteed</p>
          </div>
        </div>

        {/* High-Contrast Dark Navy Estimator Promo Card */}
        <div className="mt-4 bg-gradient-to-br from-slate-900 via-slate-800 to-sky-950 text-white p-4 rounded-2xl shadow-xl shadow-slate-900/20 flex items-center justify-between gap-3 relative overflow-hidden">
          <div className="flex flex-col z-10 max-w-[66%]">
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-widest text-sky-300 mb-0.5">
              <Zap className="w-3 h-3 fill-sky-300" />
              Need a fast price?
            </span>
            <span className="text-lg font-extrabold text-white leading-snug">
              Instant Cost Estimator
            </span>
            <p className="text-xs text-slate-300 mt-0.5">
              Calculate sq. footage &amp; dry time in 30s
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className="z-10 min-h-[44px] px-4 rounded-full bg-gradient-to-r from-sky-400 to-brand text-white hover:from-sky-300 hover:to-sky-500 active:scale-95 font-extrabold text-xs flex items-center gap-1.5 shadow-lg shadow-sky-500/30 transition-all flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Start</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="absolute -right-6 -bottom-8 w-28 h-28 rounded-full bg-sky-500/20 pointer-events-none" />
          <div className="absolute right-10 -top-6 w-16 h-16 rounded-full bg-blue-400/10 pointer-events-none" />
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
                className={`min-h-[40px] px-4 rounded-full text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                  isActive
                    ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/25'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-brand/40 hover:text-brand'
                }`}
              >
                {category.label}
              </button>
            )
          })}
        </div>
      </section>

      {/* Service Cards */}
      <section className="flex flex-col gap-5 mt-1">
        {filteredServices.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onNavigate={onNavigate}
            onViewDetails={onViewDetails}
          />
        ))}
      </section>

      {/* Mobile-Only Utility: Spill Emergency Stain First-Aid */}
      <button
        type="button"
        onClick={onOpenStainGuide}
        className="mt-5 w-full text-left bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-2xl p-4 flex items-center justify-between gap-3 shadow-lg shadow-amber-500/25 active:scale-[0.99] transition-all"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-xl bg-white/20 backdrop-blur-sm text-white flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-100">
              Spill Emergency?
            </p>
            <p className="text-sm font-extrabold text-white truncate">
              Interactive Stain First-Aid Guide
            </p>
            <p className="text-xs text-amber-50/90 truncate">
              Tap for instant Do&apos;s &amp; Don&apos;ts
            </p>
          </div>
        </div>
        <span className="w-8 h-8 rounded-full bg-white text-orange-600 flex items-center justify-center flex-shrink-0 shadow-sm">
          <ArrowRight className="w-4 h-4" />
        </span>
      </button>

      {/* Heritage & Trust Card */}
      <TrustSection />
    </div>
  )
}

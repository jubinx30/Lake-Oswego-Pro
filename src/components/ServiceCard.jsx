import { useState } from 'react'
import {
  Calculator,
  Check,
  Clock,
  DollarSign,
  Eye,
  Leaf,
  Package,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

const BENEFIT_ICONS = {
  shield: ShieldCheck,
  sparkles: Sparkles,
  leaf: Leaf,
  check: Check,
}

const CTA_ICONS = {
  calculator: Calculator,
  package: Package,
}

export default function ServiceCard({ service, onNavigate, onViewDetails }) {
  const [imgError, setImgError] = useState(false)
  const PrimaryIcon = CTA_ICONS[service.primaryCta.icon] || Calculator

  return (
    <article className="bg-white rounded-3xl p-4 border border-slate-200/90 ring-1 ring-slate-900/5 shadow-[0_12px_30px_-6px_rgba(15,23,42,0.12)] hover:shadow-[0_16px_38px_-6px_rgba(15,23,42,0.16)] transition-all flex flex-col">
      {/* Media Header with Gradient Overlay & Badge */}
      <div className="relative w-full h-52 rounded-2xl overflow-hidden mb-4 bg-gradient-to-br from-sky-100 to-sky-50">
        {!imgError ? (
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-brand gap-2">
            <Sparkles className="w-10 h-10 opacity-75" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              {service.title}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-transparent to-transparent pointer-events-none" />

        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${service.badgeDotColor} animate-pulse`} />
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-900">
            {service.badge}
          </span>
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
          <span className="text-xs font-bold bg-slate-900/60 backdrop-blur-sm px-2.5 py-1 rounded-full">
            Eco-Friendly Steam
          </span>
          <span className="text-xs font-extrabold bg-brand px-2.5 py-1 rounded-full shadow-sm">
            From {service.startingPrice}
          </span>
        </div>
      </div>

      {/* Stat Pill Row: Starting Price & Duration */}
      <div className="grid grid-cols-2 gap-2.5 mb-4">
        <div className="bg-gradient-to-br from-sky-50 to-white border border-sky-100 rounded-2xl p-2.5 flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
            <DollarSign className="w-[18px] h-[18px]" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Starting at
            </span>
            <span className="text-lg font-extrabold text-slate-900 leading-tight">
              {service.startingPrice}
            </span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-sky-50 to-white border border-sky-100 rounded-2xl p-2.5 flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-slate-800 to-slate-900 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
            <Clock className="w-[18px] h-[18px]" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Duration
            </span>
            <span className="text-lg font-extrabold text-slate-900 leading-tight">
              {service.duration}
            </span>
          </div>
        </div>
      </div>

      {/* Title & Description */}
      <h2 className="text-xl font-extrabold text-slate-900 mb-1.5">{service.title}</h2>
      <p className="text-sm text-slate-600 leading-relaxed mb-4">{service.description}</p>

      {/* What's Included Checklist (2-column) */}
      <div className="bg-slate-100/80 rounded-2xl p-3.5 mb-4 border border-slate-200/80">
        <div className="flex items-center gap-1.5 mb-2.5">
          <span className="w-5 h-5 rounded-full bg-eco-soft text-eco flex items-center justify-center">
            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
          </span>
          <h3 className="text-sm font-bold text-slate-900">What&apos;s Included</h3>
        </div>

        <div className="grid grid-cols-2 gap-y-2 gap-x-2">
          {service.included.map((item) => (
            <div key={item} className="flex items-center gap-1.5 min-w-0">
              <Check className="w-4 h-4 text-eco flex-shrink-0" />
              <span className="text-xs font-medium text-slate-700 truncate">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Key Benefits 2x2 Grid */}
      <div className="mb-5">
        <div className="flex items-center gap-1.5 mb-2">
          <ShieldCheck className="w-4 h-4 text-brand" />
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-900">
            Key Benefits
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {service.benefits.map((benefit) => {
            const BenefitIcon = BENEFIT_ICONS[benefit.icon] || Check
            return (
              <div
                key={benefit.label}
                className="px-2.5 py-2 rounded-xl bg-sky-50/70 border border-sky-100/80 flex items-center gap-2"
              >
                <span className="w-6 h-6 rounded-full bg-white text-brand shadow-xs flex items-center justify-center flex-shrink-0">
                  <BenefitIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-[11px] font-bold text-slate-900 leading-tight">
                  {benefit.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* CTAs */}
      <div className="flex flex-col gap-2.5 mt-auto">
        <button
          type="button"
          onClick={() => onNavigate(service.primaryCta.targetTab)}
          className="min-h-[48px] w-full rounded-full bg-gradient-to-r from-sky-500 via-brand to-blue-600 hover:from-brand hover:to-blue-700 active:scale-[0.98] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-sky-500/25 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          <PrimaryIcon className="w-[18px] h-[18px]" />
          <span>{service.primaryCta.label}</span>
        </button>

        <button
          type="button"
          onClick={() => onViewDetails(service)}
          className="min-h-[44px] w-full rounded-full bg-slate-100 hover:bg-sky-50 hover:text-brand text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <Eye className="w-4 h-4" />
          <span>View Details</span>
        </button>
      </div>
    </article>
  )
}

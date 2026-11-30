import { useState } from 'react'
import { Calculator, Check, DollarSign, Phone, ShieldCheck, Sparkles } from 'lucide-react'
import { COMPANY_INFO } from '../data/servicesData'

export default function CalculatorView({ onNavigate }) {
  const [mode, setMode] = useState('sqft') // 'sqft' | 'rooms'
  const [sqFt, setSqFt] = useState(500)
  const [rooms, setRooms] = useState(3)
  const [includeHall, setIncludeHall] = useState(true)
  const [petOdorTreatment, setPetOdorTreatment] = useState(false)
  const [protector, setProtector] = useState(false)

  // Pricing logic based on Lake Oswego Carpet Cleaning Pros rates:
  // ~$0.40/sq ft (minimum $150) or Room tiers ($150 for 1-2 + hall, +$25 per room up to 10)
  const baseCarpetPrice =
    mode === 'sqft'
      ? Math.max(150, Math.round(sqFt * 0.4))
      : rooms <= 2
      ? 150
      : 150 + (rooms - 2) * 25 + (includeHall ? 0 : 0)

  const addOnCost = (petOdorTreatment ? 45 : 0) + (protector ? 55 : 0)
  const totalEstimate = baseCarpetPrice + addOnCost

  return (
    <div className="flex flex-col px-4 pt-4 pb-6 gap-4">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-tint text-brand w-fit mb-2">
          <Calculator className="w-4 h-4" />
          <span className="text-[11px] font-bold uppercase tracking-wider">
            Instant Cost Estimator
          </span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Calculate Your Clean</h1>
        <p className="text-sm text-slate-600 mt-1">
          Estimate by square footage ($0.40/sq ft) or by room count with transparent pricing.
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="grid grid-cols-2 gap-2 p-1 bg-slate-200/70 rounded-xl">
        <button
          type="button"
          onClick={() => setMode('sqft')}
          className={`min-h-[44px] rounded-lg text-xs font-semibold transition-all ${
            mode === 'sqft'
              ? 'bg-white text-brand shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          By Square Footage
        </button>
        <button
          type="button"
          onClick={() => setMode('rooms')}
          className={`min-h-[44px] rounded-lg text-xs font-semibold transition-all ${
            mode === 'rooms'
              ? 'bg-white text-brand shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          By Room Count
        </button>
      </div>

      {/* Interactive Controls Card */}
      <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-card flex flex-col gap-4">
        {mode === 'sqft' ? (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="sqft-range" className="text-sm font-semibold text-slate-900">
                Carpeted Area
              </label>
              <span className="text-base font-extrabold text-brand">{sqFt} sq ft</span>
            </div>
            <input
              id="sqft-range"
              type="range"
              min={200}
              max={2500}
              step={50}
              value={sqFt}
              onChange={(e) => setSqFt(Number(e.target.value))}
              className="w-full accent-brand h-2 bg-slate-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-500 mt-1.5">
              <span>200 sq ft</span>
              <span>1,350 sq ft</span>
              <span>2,500 sq ft</span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-900">Number of Rooms / Areas</span>
              <span className="text-base font-extrabold text-brand">
                {rooms} {rooms === 1 ? 'Area' : 'Areas'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRooms((r) => Math.max(1, r - 1))}
                className="min-w-[44px] min-h-[44px] rounded-xl bg-slate-100 hover:bg-brand-tint text-slate-900 font-bold text-lg"
              >
                -
              </button>
              <div className="flex-1 text-center font-bold text-slate-900 bg-slate-50 py-2.5 rounded-xl border border-slate-200">
                {rooms} {rooms === 1 ? 'Room' : 'Rooms'} {includeHall ? '+ Hallway' : ''}
              </div>
              <button
                type="button"
                onClick={() => setRooms((r) => Math.min(10, r + 1))}
                className="min-w-[44px] min-h-[44px] rounded-xl bg-slate-100 hover:bg-brand-tint text-slate-900 font-bold text-lg"
              >
                +
              </button>
            </div>
            <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700 cursor-pointer min-h-[44px]">
              <input
                type="checkbox"
                checked={includeHall}
                onChange={(e) => setIncludeHall(e.target.checked)}
                className="w-4 h-4 accent-brand rounded"
              />
              <span>Include complimentary standard hallway</span>
            </label>
          </div>
        )}

        {/* Optional Treatments */}
        <div className="border-t border-slate-100 pt-3 flex flex-col gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Optional Treatments
          </span>

          <button
            type="button"
            onClick={() => setPetOdorTreatment((v) => !v)}
            className={`min-h-[48px] px-3 py-2.5 rounded-xl border text-left flex items-center justify-between transition-all ${
              petOdorTreatment
                ? 'border-brand bg-brand-light text-slate-900'
                : 'border-slate-200 bg-slate-50 text-slate-700'
            }`}
          >
            <div>
              <p className="text-xs font-semibold">Pet Odor &amp; Enzyme Treatment</p>
              <p className="text-[11px] text-slate-500">Deep sub-surface odor neutralization</p>
            </div>
            <span className="text-xs font-bold text-brand">+$45</span>
          </button>

          <button
            type="button"
            onClick={() => setProtector((v) => !v)}
            className={`min-h-[48px] px-3 py-2.5 rounded-xl border text-left flex items-center justify-between transition-all ${
              protector
                ? 'border-brand bg-brand-light text-slate-900'
                : 'border-slate-200 bg-slate-50 text-slate-700'
            }`}
          >
            <div>
              <p className="text-xs font-semibold">Eco Fiber Protector</p>
              <p className="text-[11px] text-slate-500">Helps repel future spills &amp; stains</p>
            </div>
            <span className="text-xs font-bold text-brand">+$55</span>
          </button>
        </div>
      </div>

      {/* Estimate Summary Card */}
      <div className="bg-gradient-to-br from-sky-600 to-sky-700 text-white rounded-2xl p-5 shadow-md flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-sky-200" />
            <span className="text-xs font-bold uppercase tracking-wider text-sky-100">
              Estimated Total
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-white/15 px-2.5 py-1 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5" />
            100% Guarantee
          </span>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-extrabold">${totalEstimate}</span>
          <span className="text-xs text-sky-100">estimated</span>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-sky-100">
          <Check className="w-4 h-4 text-emerald-300 flex-shrink-0" />
          <span>Includes eco-friendly pre-treatment &amp; deep steam extraction</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <a
            href={COMPANY_INFO.phoneHref}
            className="min-h-[44px] rounded-full bg-white text-brand hover:bg-sky-50 font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Book by Phone</span>
          </a>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="min-h-[44px] rounded-full bg-sky-800/70 hover:bg-sky-800 text-white border border-white/25 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            <span>Request Quote</span>
          </button>
        </div>
      </div>
    </div>
  )
}

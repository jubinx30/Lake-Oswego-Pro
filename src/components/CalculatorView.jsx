import { useState } from 'react'
import { Calculator, Check, Clock, DollarSign, Home, Phone, ShieldCheck, Sparkles, Wind } from 'lucide-react'
import { COMPANY_INFO } from '../data/servicesData'

export default function CalculatorView({ onSelectQuote, homeProfile, initialPreset }) {
  const [mode, setMode] = useState(initialPreset ? 'rooms' : 'sqft') // 'sqft' | 'rooms'
  const [sqFt, setSqFt] = useState(500)
  const [rooms, setRooms] = useState(initialPreset?.rooms || homeProfile?.rooms || 3)
  const [includeHall, setIncludeHall] = useState(true)
  const [petOdorTreatment, setPetOdorTreatment] = useState(Boolean(initialPreset?.hasPets))
  const [protector, setProtector] = useState(false)

  const baseCarpetPrice =
    mode === 'sqft'
      ? Math.max(150, Math.round(sqFt * 0.4))
      : rooms <= 2
      ? 150
      : 150 + (rooms - 2) * 25

  const addOnCost = (petOdorTreatment ? 45 : 0) + (protector ? 55 : 0)
  const totalEstimate = baseCarpetPrice + addOnCost

  const estimatedHours =
    mode === 'sqft'
      ? sqFt <= 600
        ? '1.5–2 hrs'
        : sqFt <= 1400
        ? '2–3 hrs'
        : '3–4 hrs'
      : rooms <= 3
      ? '1.5–2 hrs'
      : rooms <= 6
      ? '2–3 hrs'
      : '3–4 hrs'

  const estimatedDryTime = protector ? '4–5 hrs' : '3–4 hrs'

  const handleSaveAndBook = () => {
    const scope =
      mode === 'sqft'
        ? `${sqFt} sq ft Carpet Cleaning`
        : `${rooms} ${rooms === 1 ? 'Area' : 'Areas'}${includeHall ? ' + Hallway' : ''}`

    const addons = [
      petOdorTreatment ? 'Pet Odor & Enzyme Treatment' : null,
      protector ? 'Eco Fiber Protector' : null,
    ].filter(Boolean)

    onSelectQuote({
      title: scope,
      total: totalEstimate,
      duration: estimatedHours,
      details: addons.length > 0 ? `Includes: ${addons.join(', ')}` : 'Standard deep steam + eco pre-spray',
    })
  }

  return (
    <div className="flex flex-col px-4 pt-4 pb-6 gap-4 bg-gradient-to-b from-sky-100 via-slate-200/75 to-sky-100/80 min-h-full">
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-sky-100 to-blue-100 border border-sky-200 text-brand w-fit mb-2">
          <Calculator className="w-4 h-4" />
          <span className="text-[11px] font-extrabold uppercase tracking-wider">
            Instant Cost Estimator
          </span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900">Calculate Your Clean</h1>
        <p className="text-sm text-slate-600 mt-1">
          Estimate price, job duration, and dry time before booking.
        </p>
        {homeProfile && (
          <button
            type="button"
            onClick={() => {
              setMode('rooms')
              setRooms(homeProfile.rooms || 3)
              setPetOdorTreatment(Boolean(homeProfile.hasPets))
            }}
            className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-sky-200 text-brand text-xs font-bold shadow-xs hover:bg-sky-50 transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>
              Autofill My Home ({homeProfile.rooms} rooms{homeProfile.hasPets ? ' + Pets' : ''})
            </span>
          </button>
        )}
      </div>

      {/* Mode Switcher */}
      <div className="grid grid-cols-2 gap-2 p-1.5 bg-white/90 border border-sky-100 rounded-2xl shadow-xs">
        <button
          type="button"
          onClick={() => setMode('sqft')}
          className={`min-h-[42px] rounded-xl text-xs font-bold transition-all ${
            mode === 'sqft'
              ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/25'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          By Square Footage
        </button>
        <button
          type="button"
          onClick={() => setMode('rooms')}
          className={`min-h-[42px] rounded-xl text-xs font-bold transition-all ${
            mode === 'rooms'
              ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/25'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          By Room Count
        </button>
      </div>

      {/* Interactive Controls Card */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200/90 ring-1 ring-slate-900/5 shadow-[0_12px_30px_-6px_rgba(15,23,42,0.12)] flex flex-col gap-4">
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

        {/* Live Time & Dry Planner */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
          <div className="bg-slate-50 rounded-xl p-2.5 flex items-center gap-2">
            <Clock className="w-4 h-4 text-brand flex-shrink-0" />
            <div>
              <p className="text-[10px] font-semibold uppercase text-slate-500">On-Site Time</p>
              <p className="text-xs font-bold text-slate-900">{estimatedHours}</p>
            </div>
          </div>
          <div className="bg-slate-50 rounded-xl p-2.5 flex items-center gap-2">
            <Wind className="w-4 h-4 text-eco flex-shrink-0" />
            <div>
              <p className="text-[10px] font-semibold uppercase text-slate-500">Dry Time</p>
              <p className="text-xs font-bold text-slate-900">{estimatedDryTime}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Estimate Summary Card */}
      <div className="bg-gradient-to-br from-slate-900 via-sky-900 to-blue-800 text-white rounded-3xl p-5 shadow-xl shadow-sky-900/25 flex flex-col gap-3 relative overflow-hidden">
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
            onClick={handleSaveAndBook}
            className="min-h-[44px] rounded-full bg-sky-800/70 hover:bg-sky-800 text-white border border-white/25 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            <span>Book This Quote</span>
          </button>
        </div>
      </div>
    </div>
  )
}

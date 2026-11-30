import { useState } from 'react'
import { AlertTriangle, Check, ShieldAlert, Sparkles, X } from 'lucide-react'
import { STAIN_FIRST_AID } from '../data/servicesData'

export default function StainGuideModal({ isOpen, onClose, onBookSpotTreatment }) {
  const [selectedStainId, setSelectedStainId] = useState(STAIN_FIRST_AID[0].id)

  if (!isOpen) return null

  const currentStain =
    STAIN_FIRST_AID.find((item) => item.id === selectedStainId) || STAIN_FIRST_AID[0]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="stain-guide-title"
      className="absolute inset-0 z-50 flex items-end justify-center bg-slate-900/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full bg-white rounded-t-3xl p-5 shadow-2xl max-h-[85%] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-amber-600">
              <AlertTriangle className="w-3.5 h-3.5" />
              Spill First-Aid
            </span>
            <h2 id="stain-guide-title" className="text-xl font-bold text-slate-900">
              Stain Emergency Guide
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close stain guide"
            className="min-w-[44px] min-h-[44px] rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stain Type Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar mb-3">
          {STAIN_FIRST_AID.map((stain) => {
            const active = stain.id === selectedStainId
            return (
              <button
                key={stain.id}
                type="button"
                onClick={() => setSelectedStainId(stain.id)}
                className={`min-h-[40px] px-3.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex-shrink-0 ${
                  active
                    ? 'bg-brand text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-brand-tint hover:text-brand'
                }`}
              >
                {stain.label}
              </button>
            )
          })}
        </div>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-[11px] font-bold mb-3">
          <span>Timing: {currentStain.urgency}</span>
        </div>

        {/* Do's */}
        <div className="bg-eco-soft rounded-xl p-3.5 mb-3 border border-emerald-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-eco mb-2">
            What To Do Now
          </h3>
          <ul className="flex flex-col gap-2">
            {currentStain.dos.map((tip) => (
              <li key={tip} className="flex items-start gap-2 text-xs text-slate-800">
                <Check className="w-4 h-4 text-eco flex-shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Don'ts */}
        <div className="bg-rose-50 rounded-xl p-3.5 mb-4 border border-rose-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-rose-700 mb-2 flex items-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5" />
            Avoid Doing This
          </h3>
          <ul className="flex flex-col gap-2">
            {currentStain.donts.map((tip) => (
              <li key={tip} className="flex items-start gap-2 text-xs text-slate-800">
                <X className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => {
            onClose()
            onBookSpotTreatment(currentStain.label)
          }}
          className="min-h-[48px] w-full rounded-full bg-brand hover:bg-brand-hover text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
        >
          <Sparkles className="w-4 h-4" />
          <span>Add Spot Treatment to Quote</span>
        </button>
      </div>
    </div>
  )
}

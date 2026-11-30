import { Check, Clock, DollarSign, ShieldCheck, X } from 'lucide-react'

export default function ServiceDetailsModal({ service, onClose, onNavigate }) {
  if (!service) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-service-title"
      className="absolute inset-0 z-50 flex items-end justify-center bg-slate-900/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full bg-white rounded-t-3xl p-5 shadow-2xl max-h-[85%] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand">
              {service.badge}
            </span>
            <h2 id="modal-service-title" className="text-xl font-bold text-slate-900">
              {service.title} Details
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="min-w-[44px] min-h-[44px] rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-tint text-brand text-xs font-bold">
            <DollarSign className="w-3.5 h-3.5" />
            <span>From {service.startingPrice}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
            <Clock className="w-3.5 h-3.5" />
            <span>{service.duration}</span>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed mb-4">{service.description}</p>

        <div className="bg-slate-50 rounded-xl p-3.5 mb-4 border border-slate-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
            Our 4-Step Process
          </h3>
          <ul className="flex flex-col gap-2">
            {service.details.process.map((step) => (
              <li key={step} className="flex items-start gap-2 text-xs text-slate-700">
                <Check className="w-4 h-4 text-eco-bright flex-shrink-0 mt-0.5" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-start gap-2 p-3 rounded-xl bg-eco-soft text-slate-800 text-xs mb-5">
          <ShieldCheck className="w-4 h-4 text-eco flex-shrink-0 mt-0.5" />
          <span>{service.details.note}</span>
        </div>

        <button
          type="button"
          onClick={() => {
            onClose()
            onNavigate(service.primaryCta.targetTab)
          }}
          className="min-h-[48px] w-full rounded-full bg-brand hover:bg-brand-hover text-white font-semibold text-sm transition-colors"
        >
          {service.primaryCta.label}
        </button>
      </div>
    </div>
  )
}

import { Check, Package, Phone, Sparkles } from 'lucide-react'
import { CARPET_PACKAGES, COMPANY_INFO, UPHOLSTERY_PACKAGES } from '../data/servicesData'

export default function PackagesView({ onNavigate }) {
  return (
    <div className="flex flex-col px-4 pt-4 pb-6 gap-5">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-tint text-brand w-fit mb-2">
          <Package className="w-4 h-4" />
          <span className="text-[11px] font-bold uppercase tracking-wider">Transparent Rates</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Cleaning Packages</h1>
        <p className="text-sm text-slate-600 mt-1">
          Fair, upfront package pricing for Lake Oswego homes — no hidden fees.
        </p>
      </div>

      {/* Carpet Cleaning Packages */}
      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
          Carpet Cleaning Tiers
        </h2>

        {CARPET_PACKAGES.map((pkg) => (
          <div
            key={pkg.id}
            className={`bg-white rounded-2xl p-4 border shadow-card flex flex-col gap-3 ${
              pkg.popular ? 'border-brand ring-1 ring-brand/20' : 'border-slate-100'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                {pkg.popular && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand text-white text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </span>
                )}
                <h3 className="text-lg font-bold text-slate-900">{pkg.name}</h3>
                <p className="text-xs text-slate-600 mt-0.5">{pkg.description}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="text-2xl font-extrabold text-brand">${pkg.price}</span>
                {pkg.priceSuffix && (
                  <span className="text-sm font-bold text-brand">{pkg.priceSuffix}</span>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 pt-1 border-t border-slate-100">
              {pkg.features.map((feat) => (
                <div key={feat} className="flex items-center gap-2 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-eco-bright flex-shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href={COMPANY_INFO.phoneHref}
                className="min-h-[44px] rounded-full bg-brand hover:bg-brand-hover text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Book Now</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('calculator')}
                className="min-h-[44px] rounded-full bg-slate-100 hover:bg-brand-tint text-brand font-semibold text-xs flex items-center justify-center transition-colors"
              >
                Customize
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Upholstery Packages */}
      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
          Upholstery Care
        </h2>

        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-card divide-y divide-slate-100">
          {UPHOLSTERY_PACKAGES.map((item) => (
            <div key={item.name} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-slate-900">{item.name}</p>
                <p className="text-xs text-slate-500">Est. time: {item.duration}</p>
              </div>
              <span className="text-base font-extrabold text-brand">{item.price}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

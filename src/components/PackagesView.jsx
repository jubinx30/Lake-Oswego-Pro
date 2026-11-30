import { Check, Package, Sparkles } from 'lucide-react'
import { CARPET_PACKAGES, UPHOLSTERY_PACKAGES } from '../data/servicesData'

export default function PackagesView({ onNavigate, onSelectQuote }) {
  return (
    <div className="flex flex-col px-4 pt-4 pb-6 gap-5 bg-gradient-to-b from-sky-100 via-slate-200/75 to-sky-100/80 min-h-full">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-sky-100 to-blue-100 border border-sky-200 text-brand w-fit mb-2">
          <Package className="w-4 h-4" />
          <span className="text-[11px] font-extrabold uppercase tracking-wider">Transparent Rates</span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900">Cleaning Packages</h1>
        <p className="text-sm text-slate-600 mt-1">
          Tap any package to attach it directly to your booking request.
        </p>
      </div>

      {/* Carpet Cleaning Packages */}
      <section className="flex flex-col gap-3">
        <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
          Carpet Cleaning Tiers
        </h2>

        {CARPET_PACKAGES.map((pkg) => (
          <div
            key={pkg.id}
            className={`rounded-3xl p-4 border flex flex-col gap-3 transition-shadow ${
              pkg.popular
                ? 'bg-gradient-to-br from-sky-50 via-white to-blue-50 border-brand ring-1 ring-brand/25 shadow-[0_14px_34px_-6px_rgba(2,132,199,0.22)]'
                : 'bg-white border-slate-200/90 ring-1 ring-slate-900/5 shadow-[0_10px_28px_-6px_rgba(15,23,42,0.11)]'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                {pkg.popular && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-white text-[10px] font-extrabold uppercase tracking-wider mb-1.5 shadow-xs">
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
              <button
                type="button"
                onClick={() =>
                  onSelectQuote({
                    title: `${pkg.name} Package`,
                    total: pkg.price,
                    duration: '2–3 hrs',
                    details: pkg.features.join(' • '),
                  })
                }
                className="min-h-[44px] rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-brand hover:to-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-sky-500/20 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Select Package</span>
              </button>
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
            <div key={item.name} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-2">
              <div>
                <p className="text-sm font-bold text-slate-900">{item.name}</p>
                <p className="text-xs text-slate-500">Est. time: {item.duration}</p>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-base font-extrabold text-brand">{item.price}</span>
                <button
                  type="button"
                  onClick={() =>
                    onSelectQuote({
                      title: `Upholstery: ${item.name}`,
                      total: Number(item.price.replace(/[^0-9]/g, '')),
                      duration: item.duration,
                      details: 'Advanced steam, odor neutralization & quick-dry',
                    })
                  }
                  className="min-h-[36px] px-3 rounded-full bg-brand-tint hover:bg-brand text-brand hover:text-white text-xs font-semibold transition-colors"
                >
                  Select
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

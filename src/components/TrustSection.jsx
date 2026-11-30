import { Leaf, Mail, MapPin, MessageSquare, Phone, ShieldCheck } from 'lucide-react'
import { COMPANY_INFO } from '../data/servicesData'

export default function TrustSection() {
  return (
    <section className="mt-6 bg-white rounded-3xl p-5 border border-slate-200/90 ring-1 ring-slate-900/5 shadow-[0_12px_30px_-6px_rgba(15,23,42,0.12)] flex flex-col gap-4">
      {/* Heritage Badge & Title */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-sky-500/20">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand">
            {COMPANY_INFO.heritageBadge}
          </span>
          <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
            {COMPANY_INFO.heritageTitle}
          </h3>
        </div>
      </div>

      {/* Heritage Story */}
      <p className="text-sm text-slate-600 leading-relaxed">
        {COMPANY_INFO.heritageStory}
      </p>

      {/* Trust Pills */}
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-eco-soft border border-emerald-200/70 p-2.5 rounded-xl flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-eco flex-shrink-0" />
          <span className="text-[11px] font-bold text-slate-900 leading-tight">
            100% Satisfaction Guarantee
          </span>
        </div>
        <div className="bg-sky-50 border border-sky-200/70 p-2.5 rounded-xl flex items-center gap-2">
          <Leaf className="w-5 h-5 text-eco flex-shrink-0" />
          <span className="text-[11px] font-bold text-slate-900 leading-tight">
            Eco-Friendly Solutions
          </span>
        </div>
      </div>

      {/* Quick Contact List */}
      <div className="flex flex-col gap-2 pt-1">
        <a
          href={COMPANY_INFO.phoneHref}
          className="min-h-[48px] flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200/70 hover:border-brand/40 hover:bg-sky-50/40 transition-all"
        >
          <div className="w-9 h-9 rounded-full bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
            <Phone className="w-4 h-4" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Direct Phone
            </span>
            <span className="text-sm font-bold text-slate-900 truncate">
              {COMPANY_INFO.phoneDisplay}
            </span>
          </div>
        </a>

        <a
          href={`mailto:${COMPANY_INFO.email}`}
          className="min-h-[48px] flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200/70 hover:border-brand/40 hover:bg-sky-50/40 transition-all"
        >
          <div className="w-9 h-9 rounded-full bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
            <Mail className="w-4 h-4" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Owner Support
            </span>
            <span className="text-sm font-bold text-slate-900 truncate">
              {COMPANY_INFO.email}
            </span>
          </div>
        </a>

        <div className="min-h-[48px] flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200/70">
          <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center flex-shrink-0">
            <MapPin className="w-4 h-4" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Headquarters
            </span>
            <span className="text-xs font-semibold text-slate-900 truncate">
              {COMPANY_INFO.address}
            </span>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-200/70">
        <a
          href={COMPANY_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] inline-flex items-center gap-1.5 text-brand font-bold text-xs hover:underline"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Chat on WhatsApp</span>
        </a>
        <span className="text-xs font-medium text-slate-500">© 2025 {COMPANY_INFO.shortName}</span>
      </div>
    </section>
  )
}

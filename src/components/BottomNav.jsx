import { Calculator, MessageSquare, Package, Sparkles } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'services', label: 'Services', icon: Sparkles },
  { id: 'calculator', label: 'Calculator', icon: Calculator },
  { id: 'packages', label: 'Packages', icon: Package },
  { id: 'contact', label: 'Contact', icon: MessageSquare },
]

export default function BottomNav({ activeTab, onTabChange, hasQuoteDraft }) {
  return (
    <nav
      aria-label="Primary Navigation"
      className="flex-shrink-0 z-30 bg-white border-t border-slate-200 shadow-[0_-8px_24px_rgba(15,23,42,0.08)]"
    >
      <div className="grid grid-cols-4 h-16 px-2 gap-1.5 items-center">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          const showBadge = item.id === 'contact' && hasQuoteDraft

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center min-h-[46px] rounded-2xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                isActive
                  ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold shadow-md shadow-sky-500/30'
                  : 'text-slate-500 hover:text-brand hover:bg-sky-50 font-medium'
              }`}
            >
              <span className="relative">
                <Icon
                  className={`w-5 h-5 mb-0.5 transition-transform duration-150 ${
                    isActive ? 'scale-105' : ''
                  }`}
                />
                {showBadge && (
                  <span className="absolute -top-1 -right-1.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-white" />
                )}
              </span>
              <span className="text-[11px] leading-tight">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

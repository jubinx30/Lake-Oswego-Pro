import { Calculator, MessageSquare, Package, Sparkles } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'services', label: 'Services', icon: Sparkles },
  { id: 'calculator', label: 'Calculator', icon: Calculator },
  { id: 'packages', label: 'Packages', icon: Package },
  { id: 'contact', label: 'Contact', icon: MessageSquare },
]

export default function BottomNav({ activeTab, onTabChange, hasQuoteDraft }) {
  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === activeTab)
  )

  return (
    <nav
      aria-label="Primary Navigation"
      className="flex-shrink-0 z-30 bg-white border-t border-slate-200 shadow-[0_-8px_24px_rgba(15,23,42,0.08)] pb-[env(safe-area-inset-bottom)] sm:pb-0"
    >
      <div className="relative grid grid-cols-4 h-[52px] sm:h-16 mx-2 items-center">
        {/* Smoothly sliding active pill indicator */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1/4 py-1.5 sm:py-[9px] px-[3px] pointer-events-none transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        >
          <div className="w-full h-full rounded-xl sm:rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 shadow-md shadow-sky-500/30" />
        </div>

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
              className={`relative z-10 flex flex-col items-center justify-center min-h-[40px] sm:min-h-[46px] mx-[3px] rounded-xl sm:rounded-2xl transition-colors duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                isActive
                  ? 'text-white font-bold'
                  : 'text-slate-500 hover:text-brand hover:bg-sky-50/70 font-medium'
              }`}
            >
              <span className="relative">
                <Icon
                  className={`w-[18px] h-[18px] sm:w-5 sm:h-5 mb-0.5 transition-transform duration-300 ease-out ${
                    isActive ? 'scale-105' : 'scale-100'
                  }`}
                />
                {showBadge && (
                  <span className="absolute -top-1 -right-1.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-white" />
                )}
              </span>
              <span className="text-[10px] sm:text-[11px] leading-tight">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

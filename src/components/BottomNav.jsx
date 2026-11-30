import { Calculator, MessageSquare, Package, Sparkles } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'services', label: 'Services', icon: Sparkles },
  { id: 'calculator', label: 'Calculator', icon: Calculator },
  { id: 'packages', label: 'Packages', icon: Package },
  { id: 'contact', label: 'Contact', icon: MessageSquare },
]

export default function BottomNav({ activeTab, onTabChange }) {
  return (
    <nav
      aria-label="Primary Navigation"
      className="flex-shrink-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-nav"
    >
      <div className="grid grid-cols-4 h-16 px-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center min-h-[44px] min-w-[44px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand ${isActive
                ? 'text-brand font-bold'
                : 'text-slate-500 hover:text-brand font-medium'
                }`}
            >
              <Icon className="w-5 h-5 mb-0.5 transition-transform duration-150" />
              <span className="text-[11px] leading-tight">{item.label}</span>
              {isActive && (
                <span className="absolute bottom-1.5 w-1.5 h-1.5 rounded-full bg-brand transition-all" />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}


import {
  LayoutDashboard,
  Users,
  BriefcaseBusiness,
  CalendarDays,
  UsersRound,
  ChartColumn,
  Settings,
  Building2,
  ChevronLeft,
  X,
} from 'lucide-react'

interface SidebarProps {
  isOpen: boolean
  isCollapsed: boolean
  activeItem: string
  onClose: () => void
  onToggleCollapse: () => void
  onNavigate: (item: string) => void
}

const navigation = [
  {
    title: 'WORKSPACE',
    items: [
      { name: 'Overview', icon: LayoutDashboard },
      { name: 'Customers', icon: Users },
      { name: 'Services', icon: BriefcaseBusiness },
      { name: 'Bookings', icon: CalendarDays },
      { name: 'Team', icon: UsersRound },
      { name: 'Reports', icon: ChartColumn },
    ],
  },
  {
    title: 'MANAGEMENT',
    items: [
      { name: 'Settings', icon: Settings },
    ],
  },
]

export default function Sidebar({
  isOpen,
  isCollapsed,
  activeItem,
  onClose,
  onToggleCollapse,
  onNavigate,
}: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex flex-col
          bg-sidebar text-text-inverse
          transition-all duration-300
          lg:static lg:z-auto lg:translate-x-0
          ${isCollapsed ? 'lg:w-20' : 'lg:w-64'}
          w-64
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Brand */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-5">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary">
              <Building2 size={21} />
            </div>

            {!isCollapsed && (
              <span className="whitespace-nowrap text-lg font-bold">
                ServiceHub
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-1 hover:bg-white/10 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-7 overflow-y-auto px-3 py-6">
          {navigation.map((group) => (
            <div key={group.title}>
              {!isCollapsed && (
                <p className="mb-3 px-3 text-[11px] font-semibold tracking-wider text-slate-400">
                  {group.title}
                </p>
              )}

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon
                  const isActive = activeItem === item.name

                  return (
                    <button
                      key={item.name}
                      onClick={() => onNavigate(item.name)}
                      title={isCollapsed ? item.name : undefined}
                      className={`
                        flex w-full items-center gap-3 rounded-lg
                        px-3 py-2.5 text-sm font-medium
                        transition-colors
                        ${isActive
                          ? 'bg-primary text-white shadow-sm'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                        }
                      `}
                    >
                      <Icon size={19} className="shrink-0" />

                      {!isCollapsed && (
                        <span>{item.name}</span>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Collapse button - desktop */}
        <div className="hidden border-t border-white/10 p-3 lg:block">
          <button
            onClick={onToggleCollapse}
            className="flex w-full items-center justify-center gap-2 rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white"
            aria-label="Toggle sidebar"
          >
            <ChevronLeft
              size={19}
              className={`transition-transform ${
                isCollapsed ? 'rotate-180' : ''
              }`}
            />

            {!isCollapsed && (
              <span className="text-sm">Collapse sidebar</span>
            )}
          </button>
        </div>
      </aside>
    </>
  )
}

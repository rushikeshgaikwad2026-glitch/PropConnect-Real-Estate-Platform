import {
  BadgeCheck,
  BarChart3,
  Briefcase,
  Building2,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  Handshake,
  History,
  Inbox,
  LayoutDashboard,
  PhoneCall,
  SearchCheck,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { NAV_GROUPS, NAVIGATION_ITEMS, type NavItemConfig } from '../../config/navigation';
import { useAuth } from '../../context/useAuth';

const ICON_MAP: Record<NavItemConfig['iconName'], typeof LayoutDashboard> = {
  LayoutDashboard,
  Building2,
  UserCheck,
  Users,
  Inbox,
  Target,
  Briefcase,
  BadgeCheck,
  PhoneCall,
  SearchCheck,
  CalendarClock,
  Handshake,
  FileCheck2,
  BarChart3,
  ShieldCheck,
  SlidersHorizontal,
  History,
};

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const { hasPermission } = useAuth();

  const renderNavContent = (isCompact: boolean) => (
    <div className="flex h-full flex-col bg-[#142B4A] text-white">
      <div
        className={`flex h-16 shrink-0 items-center border-b border-white/10 ${
          isCompact ? 'justify-center px-2' : 'justify-between px-4'
        }`}
      >
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#245B91] text-sm font-bold text-white">
            PC
          </div>
          {!isCompact ? (
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold tracking-tight text-white">
                PropConnect
              </div>
              <div className="truncate text-[11px] text-[#B8C7DC]">Vaishnavi Realty</div>
            </div>
          ) : null}
        </div>
        {mobileOpen ? (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="rounded p-1.5 text-[#B8C7DC] hover:bg-[#1E3A5F] hover:text-white lg:hidden"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden rounded p-1.5 text-[#B8C7DC] hover:bg-[#1E3A5F] hover:text-white focus-visible:outline-2 focus-visible:outline-white lg:inline-flex"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      <nav
        aria-label="Primary navigation"
        className="flex-1 overflow-y-auto px-2.5 py-3 space-y-4"
      >
        {NAV_GROUPS.map((groupName) => {
          const items = NAVIGATION_ITEMS.filter(
            (item) => item.group === groupName && hasPermission(item.requiredPermission),
          );
          if (items.length === 0) return null;

          return (
            <div key={groupName}>
              {!isCompact ? (
                <div className="mb-1.5 px-2.5 text-[11px] font-medium text-[#95ABC7]">
                  {groupName}
                </div>
              ) : (
                <div className="my-2 border-t border-white/10" aria-hidden="true" />
              )}
              <ul className="space-y-0.5">
                {items.map((item) => {
                  const Icon = ICON_MAP[item.iconName];
                  return (
                    <li key={item.id}>
                      <NavLink
                        to={item.path}
                        onClick={onCloseMobile}
                        title={isCompact ? item.label : undefined}
                        className={({ isActive }) =>
                          `flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-white ${
                            isCompact ? 'justify-center' : ''
                          } ${
                            isActive
                              ? 'bg-[#245B91] text-white'
                              : 'text-[#D7E2F0] hover:bg-[#1E3A5F] hover:text-white'
                          }`
                        }
                      >
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {!isCompact ? (
                          <span className="truncate whitespace-nowrap">{item.label}</span>
                        ) : null}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      {!isCompact ? (
        <div className="shrink-0 border-t border-white/10 px-4 py-3 text-[11px] text-[#95ABC7]">
          <div>Kharadi, Pune Operations</div>
          <div>Internal Consultancy Portal</div>
        </div>
      ) : null}
    </div>
  );

  return (
    <>
      <aside
        className={`hidden shrink-0 transition-all duration-150 lg:block ${
          collapsed ? 'w-[72px]' : 'w-[252px]'
        }`}
      >
        <div className="sticky top-0 h-screen">{renderNavContent(collapsed)}</div>
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-40 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-[#17202A]/50"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-50 h-full w-[264px]">{renderNavContent(false)}</div>
        </div>
      ) : null}
    </>
  );
}

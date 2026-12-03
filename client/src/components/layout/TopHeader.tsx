import { useEffect, useRef, useState } from 'react';
import {
  Bell,
  ChevronDown,
  LogOut,
  Menu,
  Search,
  Shield,
  User as UserIcon,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { apiRequest } from '../../services/apiClient';
import type { RoleCode } from '../../types/auth';
import type {
  DashboardNotification,
  GlobalSearchResultItem,
} from '../../types/dashboard';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { StatusBadge } from '../ui/StatusBadge';

interface TopHeaderProps {
  onOpenMobileMenu: () => void;
}

const PREVIEW_ROLES: Array<{ code: RoleCode; label: string }> = [
  { code: 'ADMINISTRATOR', label: 'Administrator' },
  { code: 'SALES_MANAGER', label: 'Sales Manager' },
  { code: 'REAL_ESTATE_AGENT', label: 'Real Estate Agent' },
  { code: 'OPERATIONS_COORDINATOR', label: 'Operations Coordinator' },
];

export function TopHeader({ onOpenMobileMenu }: TopHeaderProps) {
  const { user, token, logout, loginWithPreviewRole, previewMode } = useAuth();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<GlobalSearchResultItem[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<DashboardNotification[]>([]);
  const [profileOpen, setProfileOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setSearchOpen(false);
        setNotifOpen(false);
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    apiRequest<{ notifications: DashboardNotification[] }>('/api/notifications', { token })
      .then((res) => {
        if (!cancelled) setNotifications(res.notifications);
      })
      .catch(() => {
        if (!cancelled) setNotifications([]);
      });
    return () => {
      cancelled = true;
    };
  }, [token, user?.roleCode]);

  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!token || trimmed.length < 2) {
      return;
    }

    const timer = window.setTimeout(() => {
      setSearchLoading(true);
      apiRequest<{ results: GlobalSearchResultItem[] }>(
        `/api/search?q=${encodeURIComponent(trimmed)}`,
        { token },
      )
        .then((res) => setSearchResults(res.results))
        .catch(() => setSearchResults([]))
        .finally(() => setSearchLoading(false));
    }, 180);

    return () => window.clearTimeout(timer);
  }, [searchQuery, token]);

  const unreadCount = notifications.filter((n) => n.unread).length;
  const initials = (user?.displayName ?? 'PC')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleSelectSearch = (targetRoute: string) => {
    setSearchOpen(false);
    setSearchQuery('');
    navigate(targetRoute);
  };

  const handleSwitchPreviewRole = async (roleCode: RoleCode) => {
    setProfileOpen(false);
    await loginWithPreviewRole(roleCode);
    navigate('/dashboard');
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-[#D7DDE5] bg-white px-4 lg:px-6"
    >
      <div className="flex flex-1 items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="rounded-md p-2 text-[#465466] hover:bg-[#F3F5F8] hover:text-[#17202A] focus-visible:outline-2 focus-visible:outline-[#245B91] lg:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="relative w-full max-w-md">
          <label htmlFor="pc-global-search" className="sr-only">
            Global search across authorized records
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#778394]"
            aria-hidden="true"
          />
          <input
            id="pc-global-search"
            type="search"
            value={searchQuery}
            onFocus={() => setSearchOpen(true)}
            onChange={(e) => {
              const next = e.target.value;
              setSearchQuery(next);
              if (next.trim().length < 2) {
                setSearchResults([]);
              }
              setSearchOpen(true);
            }}
            placeholder="Search property code, customer, enquiry, or deal ref..."
            className="h-9 w-full rounded-md border border-[#D7DDE5] bg-[#FAFBFC] pl-9 pr-3 text-sm text-[#17202A] placeholder:text-[#778394] focus:border-[#245B91] focus:bg-white focus:outline-none"
          />

          {searchOpen && searchQuery.trim().length >= 2 ? (
            <div className="absolute left-0 right-0 top-11 z-40 rounded-lg border border-[#D7DDE5] bg-white shadow-sm">
              <div className="border-b border-[#E5E9F0] px-3 py-2 text-[11px] font-medium text-[#778394]">
                {searchLoading
                  ? 'Searching authorized preview records...'
                  : `${searchResults.length} matching record(s) for "${searchQuery.trim()}"`}
              </div>
              {!searchLoading && searchResults.length === 0 ? (
                <div className="px-3 py-4 text-xs text-[#465466]">
                  No matching records found within your role permissions.
                </div>
              ) : (
                <ul className="max-h-72 divide-y divide-[#E5E9F0] overflow-y-auto">
                  {searchResults.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectSearch(item.targetRoute)}
                        className="flex w-full items-start justify-between gap-3 px-3 py-2.5 text-left hover:bg-[#FAFBFC]"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-xs text-[#778394]">
                            <span className="font-medium text-[#245B91]">{item.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-tabular">{item.code}</span>
                          </div>
                          <div className="truncate text-sm font-medium text-[#17202A]">
                            {item.title}
                          </div>
                          <div className="truncate text-xs text-[#778394]">{item.subtitle}</div>
                        </div>
                        <StatusBadge label={item.status} tone="neutral" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((prev) => !prev);
              setProfileOpen(false);
            }}
            aria-label={`Notifications (${unreadCount} unread)`}
            aria-expanded={notifOpen}
            className="relative flex h-9 items-center gap-1.5 rounded-md border border-[#D7DDE5] bg-white px-2.5 text-xs font-medium text-[#465466] hover:bg-[#FAFBFC] hover:text-[#17202A] focus-visible:outline-2 focus-visible:outline-[#245B91]"
          >
            <Bell className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">{unreadCount}</span>
          </button>

          {notifOpen ? (
            <div className="absolute right-0 top-11 z-40 w-80 rounded-lg border border-[#D7DDE5] bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-[#E5E9F0] px-4 py-2.5">
                <span className="text-xs font-semibold text-[#17202A]">
                  Notifications (Preview)
                </span>
                <span className="text-[11px] text-[#778394] tabular-nums">
                  {notifications.length} items
                </span>
              </div>
              <ul className="max-h-80 divide-y divide-[#E5E9F0] overflow-y-auto">
                {notifications.map((n) => (
                  <li key={n.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        navigate(n.targetRoute);
                      }}
                      className="w-full px-4 py-3 text-left hover:bg-[#FAFBFC]"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] text-[#778394]">
                        <span className="font-medium text-[#245B91]">{n.category}</span>
                        <span>{n.timestamp}</span>
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-[#17202A]">{n.title}</div>
                      <div className="mt-0.5 text-xs text-[#465466]">{n.detail}</div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((prev) => !prev);
              setNotifOpen(false);
            }}
            aria-expanded={profileOpen}
            className="flex h-9 items-center gap-2.5 rounded-md border border-[#D7DDE5] bg-white px-2.5 text-left hover:bg-[#FAFBFC] focus-visible:outline-2 focus-visible:outline-[#245B91]"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#142B4A] text-[11px] font-semibold text-white">
              {initials}
            </span>
            <span className="hidden sm:block leading-tight">
              <span className="block text-xs font-medium text-[#17202A] whitespace-nowrap">
                {user?.displayName}
              </span>
              <span className="block text-[11px] text-[#778394] whitespace-nowrap">
                {user?.roleName}
              </span>
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-[#778394]" aria-hidden="true" />
          </button>

          {profileOpen ? (
            <div className="absolute right-0 top-11 z-40 w-64 rounded-lg border border-[#D7DDE5] bg-white shadow-sm">
              <div className="border-b border-[#E5E9F0] px-4 py-3">
                <div className="text-xs font-semibold text-[#17202A]">{user?.displayName}</div>
                <div className="text-xs text-[#778394] truncate">{user?.email}</div>
                <div className="mt-1 text-[11px] text-[#465466]">
                  Role: {user?.roleName}
                  {user?.agentCode ? ` · Agent ${user.agentCode}` : ' · Non-Agent User'}
                </div>
              </div>

              <div className="py-1">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    setProfileModalOpen(true);
                  }}
                  className="flex w-full items-center gap-2 px-4 py-2 text-xs text-[#17202A] hover:bg-[#FAFBFC]"
                >
                  <UserIcon className="h-3.5 w-3.5 text-[#465466]" aria-hidden="true" />
                  <span>My Profile & Account Info</span>
                </button>
              </div>

              {previewMode ? (
                <div className="border-t border-[#E5E9F0] px-4 py-2.5">
                  <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-[#778394]">
                    <Shield className="h-3 w-3" aria-hidden="true" />
                    <span>Switch Stage 1 Preview Role</span>
                  </div>
                  <div className="space-y-1">
                    {PREVIEW_ROLES.map((r) => (
                      <button
                        key={r.code}
                        type="button"
                        onClick={() => handleSwitchPreviewRole(r.code)}
                        className={`flex w-full items-center justify-between rounded px-2 py-1.5 text-xs ${
                          user?.roleCode === r.code
                            ? 'bg-[#E8F1FA] font-medium text-[#245B91]'
                            : 'text-[#465466] hover:bg-[#FAFBFC] hover:text-[#17202A]'
                        }`}
                      >
                        <span>{r.label}</span>
                        {user?.roleCode === r.code ? <span>Active</span> : null}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="border-t border-[#E5E9F0] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    logout().then(() => navigate('/login'));
                  }}
                  className="flex w-full items-center gap-2 rounded px-3 py-2 text-xs font-medium text-[#C0393B] hover:bg-[#FCEBEC]"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <Modal
        open={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        title="Account & Role Information"
        subtitle="Internal staff identity separated from Agent Profile per PropConnect architecture"
        footer={
          <Button variant="secondary" size="sm" onClick={() => setProfileModalOpen(false)}>
            Close
          </Button>
        }
      >
        <dl className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
          <div>
            <dt className="text-[#778394]">Display Name</dt>
            <dd className="mt-0.5 font-medium text-[#17202A]">{user?.displayName}</dd>
          </div>
          <div>
            <dt className="text-[#778394]">Username</dt>
            <dd className="mt-0.5 font-mono-tabular text-[#17202A]">{user?.username}</dd>
          </div>
          <div>
            <dt className="text-[#778394]">Email</dt>
            <dd className="mt-0.5 text-[#17202A]">{user?.email}</dd>
          </div>
          <div>
            <dt className="text-[#778394]">Assigned Role</dt>
            <dd className="mt-0.5 font-medium text-[#245B91]">{user?.roleName}</dd>
          </div>
          <div>
            <dt className="text-[#778394]">User Account ID</dt>
            <dd className="mt-0.5 font-mono-tabular text-[#17202A]">{user?.userId}</dd>
          </div>
          <div>
            <dt className="text-[#778394]">Linked Agent Profile</dt>
            <dd className="mt-0.5 font-mono-tabular text-[#17202A]">
              {user?.agentProfileId
                ? `${user.agentCode} (${user.agentProfileId})`
                : 'None (Non-Agent Account)'}
            </dd>
          </div>
          <div>
            <dt className="text-[#778394]">Department</dt>
            <dd className="mt-0.5 text-[#17202A]">{user?.department}</dd>
          </div>
          <div>
            <dt className="text-[#778394]">Office Location</dt>
            <dd className="mt-0.5 text-[#17202A]">{user?.location}</dd>
          </div>
        </dl>
      </Modal>
    </header>
  );
}

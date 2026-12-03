import { useCallback, useEffect, useState } from 'react';
import {
  Building2,
  CalendarPlus,
  FilterX,
  Inbox,
  PhoneOutgoing,
  Plus,
  RefreshCw,
  UserPlus,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Button } from '../components/ui/Button';
import { DataTable, type DataTableColumn } from '../components/ui/DataTable';
import { StateNotice } from '../components/ui/StateNotice';
import { StatusBadge, type StatusTone } from '../components/ui/StatusBadge';
import { SummaryCard } from '../components/ui/SummaryCard';
import { useAuth } from '../context/useAuth';
import { ApiError, apiRequest } from '../services/apiClient';
import type { PermissionCode } from '../types/auth';
import type {
  DashboardPreviewResponse,
  UpcomingVisitPreview,
} from '../types/dashboard';

interface QuickActionItem {
  id: string;
  label: string;
  targetRoute: string;
  permission: PermissionCode;
  icon: typeof Plus;
}

const QUICK_ACTIONS: QuickActionItem[] = [
  {
    id: 'qa-property',
    label: 'Add Property',
    targetRoute: '/properties',
    permission: 'property.create',
    icon: Building2,
  },
  {
    id: 'qa-customer',
    label: 'Add Customer',
    targetRoute: '/customers',
    permission: 'customer.create',
    icon: UserPlus,
  },
  {
    id: 'qa-enquiry',
    label: 'Create Enquiry',
    targetRoute: '/enquiries',
    permission: 'enquiry.create',
    icon: Inbox,
  },
  {
    id: 'qa-followup',
    label: 'Schedule Follow-up',
    targetRoute: '/follow-ups',
    permission: 'followup.create',
    icon: PhoneOutgoing,
  },
  {
    id: 'qa-visit',
    label: 'Schedule Site Visit',
    targetRoute: '/site-visits',
    permission: 'sitevisit.schedule',
    icon: CalendarPlus,
  },
  {
    id: 'qa-opportunity',
    label: 'Create Opportunity',
    targetRoute: '/opportunities',
    permission: 'opportunity.create',
    icon: Plus,
  },
];

const VISIT_STATUS_TONE: Record<UpcomingVisitPreview['status'], StatusTone> = {
  Confirmed: 'success',
  Scheduled: 'info',
  Rescheduled: 'warning',
};

export function DashboardPage() {
  const { token, user, hasPermission } = useAuth();
  const navigate = useNavigate();

  const [period, setPeriod] = useState('30d');
  const [locationFilter, setLocationFilter] = useState('ALL');
  const [listingType, setListingType] = useState('ALL');

  const [data, setData] = useState<DashboardPreviewResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardData = useCallback(async () => {
    if (!token) return;
    const params = new URLSearchParams({
      period,
      location: locationFilter,
      listingType,
    });
    return apiRequest<DashboardPreviewResponse>(
      `/api/dashboard?${params.toString()}`,
      { token },
    );
  }, [token, period, locationFilter, listingType]);

  const loadDashboard = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetchDashboardData();
      if (res) setData(res);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Unable to load dashboard preview data.');
      }
    } finally {
      setLoading(false);
    }
  }, [token, fetchDashboardData]);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    fetchDashboardData()
      .then((res) => {
        if (!cancelled && res) {
          setData(res);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err instanceof ApiError
              ? err.message
              : 'Unable to load dashboard preview data.',
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [token, fetchDashboardData]);

  const hasActiveFilters =
    period !== '30d' || locationFilter !== 'ALL' || listingType !== 'ALL';

  const resetFilters = () => {
    setPeriod('30d');
    setLocationFilter('ALL');
    setListingType('ALL');
  };

  const visitColumns: Array<DataTableColumn<UpcomingVisitPreview>> = [
    {
      key: 'visitRef',
      header: 'Visit Ref',
      render: (row) => (
        <div>
          <div className="font-mono-tabular text-xs font-medium text-[#245B91]">
            {row.visitRef}
          </div>
          <div className="text-xs text-[#778394]">{row.scheduledAt}</div>
        </div>
      ),
    },
    {
      key: 'property',
      header: 'Property',
      render: (row) => (
        <div>
          <div className="text-xs font-medium text-[#17202A]">{row.propertyTitle}</div>
          <div className="text-xs text-[#778394]">
            <span className="font-mono-tabular">{row.propertyCode}</span> · {row.locality}
          </div>
        </div>
      ),
    },
    {
      key: 'customerName',
      header: 'Customer',
      render: (row) => <span className="text-xs text-[#17202A]">{row.customerName}</span>,
    },
    {
      key: 'assignedAgent',
      header: 'Agent',
      render: (row) => <span className="text-xs text-[#465466]">{row.assignedAgent}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <StatusBadge label={row.status} tone={VISIT_STATUS_TONE[row.status]} />
      ),
    },
  ];

  const permittedQuickActions = QUICK_ACTIONS.filter((qa) =>
    hasPermission(qa.permission),
  );

  return (
    <div className="space-y-6">
      <StateNotice
        tone="info"
        title="Stage 1 Preview — Illustrative Demonstration Data"
        description="PostgreSQL (Google Cloud SQL) is not yet connected. All metrics, pipeline figures, and operational records below are clearly labelled simulated data for Vaishnavi Realty (Kharadi, Pune) UI/RBAC validation only."
      />

      <div className="flex flex-col gap-4 rounded-lg border border-[#D7DDE5] bg-white p-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="text-xs font-medium text-[#245B91]">
            {data?.roleScopeLabel ?? `${user?.roleName} Workspace`}
          </div>
          <h1 className="mt-1 text-2xl font-semibold text-[#17202A]">
            Operational Dashboard
          </h1>
          <p className="mt-1 text-xs text-[#778394]">
            Welcome, {user?.displayName} · Vaishnavi Realty, Kharadi, Pune · Role:{' '}
            {user?.roleName}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div>
            <label htmlFor="pc-filter-period" className="sr-only">
              Reporting Period
            </label>
            <select
              id="pc-filter-period"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="h-9 rounded-md border border-[#D7DDE5] bg-white px-3 text-xs font-medium text-[#17202A] focus:border-[#245B91] focus:outline-none"
            >
              <option value="7d">Last 7 Days (Illustrative)</option>
              <option value="30d">Last 30 Days (Illustrative)</option>
              <option value="90d">Last 90 Days (Illustrative)</option>
            </select>
          </div>

          <div>
            <label htmlFor="pc-filter-location" className="sr-only">
              Locality
            </label>
            <select
              id="pc-filter-location"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="h-9 rounded-md border border-[#D7DDE5] bg-white px-3 text-xs font-medium text-[#17202A] focus:border-[#245B91] focus:outline-none"
            >
              <option value="ALL">All Pune East Localities</option>
              <option value="Kharadi">Kharadi</option>
              <option value="Viman Nagar">Viman Nagar</option>
              <option value="Wagholi">Wagholi</option>
              <option value="Magarpatta">Magarpatta</option>
            </select>
          </div>

          <div>
            <label htmlFor="pc-filter-listing" className="sr-only">
              Listing Type
            </label>
            <select
              id="pc-filter-listing"
              value={listingType}
              onChange={(e) => setListingType(e.target.value)}
              className="h-9 rounded-md border border-[#D7DDE5] bg-white px-3 text-xs font-medium text-[#17202A] focus:border-[#245B91] focus:outline-none"
            >
              <option value="ALL">All Listing Types</option>
              <option value="Sale">Residential Sale</option>
              <option value="Rent">Residential Lease / Rent</option>
            </select>
          </div>

          {hasActiveFilters ? (
            <Button
              variant="secondary"
              size="sm"
              icon={<FilterX className="h-3.5 w-3.5" aria-hidden="true" />}
              onClick={resetFilters}
            >
              Reset
            </Button>
          ) : null}

          <Button
            variant="secondary"
            size="sm"
            loading={loading}
            icon={<RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />}
            onClick={loadDashboard}
          >
            Refresh
          </Button>
        </div>
      </div>

      {error ? (
        <StateNotice
          tone="error"
          title="Unable to Load Dashboard"
          description={error}
          actionLabel="Retry"
          onAction={loadDashboard}
        />
      ) : null}

      {permittedQuickActions.length > 0 ? (
        <section
          aria-label="Quick operational actions"
          className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#D7DDE5] bg-white px-4 py-3"
        >
          <span className="text-xs font-semibold text-[#465466]">Quick Actions</span>
          <div className="flex flex-wrap items-center gap-2">
            {permittedQuickActions.map((qa) => {
              const Icon = qa.icon;
              return (
                <Button
                  key={qa.id}
                  variant="secondary"
                  size="sm"
                  icon={<Icon className="h-3.5 w-3.5 text-[#245B91]" aria-hidden="true" />}
                  onClick={() => navigate(qa.targetRoute)}
                >
                  {qa.label}
                </Button>
              );
            })}
          </div>
        </section>
      ) : null}

      <section aria-label="Operational summary metrics">
        {loading && !data ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {Array.from({ length: 10 }).map((_, idx) => (
              <div
                key={idx}
                className="h-28 animate-pulse rounded-lg border border-[#D7DDE5] bg-white p-4"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {(data?.kpis ?? []).map((kpi) => (
              <SummaryCard
                key={kpi.id}
                label={kpi.label}
                value={kpi.value}
                sublabel={kpi.sublabel}
                cardCode={kpi.cardCode}
                tone={kpi.tone}
                onClick={() => navigate(kpi.targetRoute)}
              />
            ))}
          </div>
        )}
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-lg border border-[#D7DDE5] bg-white p-5 lg:col-span-7">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-[#17202A]">
                Enquiry &amp; Qualification Trends
              </h2>
              <p className="mt-0.5 text-xs text-[#778394]">
                Monthly incoming enquiries vs. qualified leads and closed/lost outcomes (Illustrative)
              </p>
            </div>
          </div>

          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data?.enquiryTrends ?? []}
                margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E9F0" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: '#465466', fontSize: 12 }}
                  axisLine={{ stroke: '#D7DDE5' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#465466', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '6px',
                    borderColor: '#D7DDE5',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar
                  dataKey="newEnquiries"
                  name="New Enquiries"
                  fill="#245B91"
                  radius={[3, 3, 0, 0]}
                />
                <Bar
                  dataKey="qualifiedLeads"
                  name="Qualified Leads"
                  fill="#218653"
                  radius={[3, 3, 0, 0]}
                />
                <Bar
                  dataKey="closedLost"
                  name="Closed / Lost"
                  fill="#94A3B8"
                  radius={[3, 3, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg border border-[#D7DDE5] bg-white p-5 lg:col-span-5">
          <h2 className="text-base font-semibold text-[#17202A]">Lead &amp; Deal Pipeline</h2>
          <p className="mt-0.5 text-xs text-[#778394]">
            Stage progression including non-converting outcomes (Illustrative)
          </p>

          <div className="mt-4 space-y-3">
            {(data?.leadPipeline ?? []).map((item) => (
              <div key={item.stage} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#17202A]">{item.stage}</span>
                  <span className="font-mono-tabular text-[#465466]">
                    {item.count} ({item.sharePercent}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#F3F5F8]">
                  <div
                    className="h-full rounded-full bg-[#245B91]"
                    style={{ width: `${Math.max(4, item.sharePercent)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-lg border border-[#D7DDE5] bg-white p-5 lg:col-span-5">
          <h2 className="text-base font-semibold text-[#17202A]">
            Property Status Distribution
          </h2>
          <p className="mt-0.5 text-xs text-[#778394]">
            Current inventory lifecycle breakdown (Illustrative)
          </p>

          <div className="mt-4 grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data?.propertyStatusDistribution ?? []}
                    dataKey="count"
                    nameKey="status"
                    innerRadius={44}
                    outerRadius={72}
                    paddingAngle={2}
                  >
                    {(data?.propertyStatusDistribution ?? []).map((entry) => (
                      <Cell key={entry.status} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: '6px',
                      borderColor: '#D7DDE5',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <ul className="space-y-2">
              {(data?.propertyStatusDistribution ?? []).map((item) => (
                <li
                  key={item.status}
                  className="flex items-center justify-between text-xs"
                >
                  <span className="flex items-center gap-2 text-[#465466]">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-sm"
                      style={{ backgroundColor: item.color }}
                      aria-hidden="true"
                    />
                    <span>{item.status}</span>
                  </span>
                  <span className="font-mono-tabular font-semibold text-[#17202A]">
                    {item.count}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-lg border border-[#D7DDE5] bg-white p-5 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-[#17202A]">
                Tasks Requiring Attention
              </h2>
              <p className="mt-0.5 text-xs text-[#778394]">
                Prioritized operational exceptions within your role scope (Illustrative)
              </p>
            </div>
          </div>

          <div className="mt-4 divide-y divide-[#E5E9F0] border-t border-[#E5E9F0]">
            {(data?.tasksRequiringAttention ?? []).length === 0 ? (
              <div className="py-6 text-center text-xs text-[#778394]">
                No pending attention tasks for the selected scope.
              </div>
            ) : (
              (data?.tasksRequiringAttention ?? []).map((task) => (
                <div
                  key={task.taskId}
                  className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#778394]">
                      <span className="font-medium text-[#245B91]">{task.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{task.recordRef}</span>
                      <span aria-hidden="true">·</span>
                      <span>{task.dueLabel}</span>
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-[#17202A]">
                      {task.title}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <StatusBadge
                      label={task.priority}
                      tone={task.priority === 'High' ? 'danger' : 'warning'}
                    />
                    <Button
                      variant="tertiary"
                      size="sm"
                      onClick={() => navigate(task.targetRoute)}
                    >
                      Open
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="overflow-hidden rounded-lg border border-[#D7DDE5] bg-white lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#D7DDE5] px-5 py-4">
            <div>
              <h2 className="text-base font-semibold text-[#17202A]">
                Upcoming Site Visits
              </h2>
              <p className="mt-0.5 text-xs text-[#778394]">
                Scheduled customer inspections across Pune East (Illustrative)
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate('/site-visits')}
            >
              View Module
            </Button>
          </div>
          <DataTable
            columns={visitColumns}
            rows={data?.upcomingSiteVisits ?? []}
            rowKey={(r) => r.visitId}
            loading={loading}
            emptyTitle="No upcoming visits match the current filter"
            emptyDescription="Clear locality or listing filters to view all scheduled visits."
          />
        </div>

        <div className="rounded-lg border border-[#D7DDE5] bg-white p-5 lg:col-span-5">
          <h2 className="text-base font-semibold text-[#17202A]">
            Recent Business Activity
          </h2>
          <p className="mt-0.5 text-xs text-[#778394]">
            Audit-style chronological feed of operational updates (Illustrative)
          </p>

          <ol className="mt-4 space-y-4 border-t border-[#E5E9F0] pt-4">
            {(data?.recentActivity ?? []).map((act) => (
              <li key={act.activityId} className="flex flex-col gap-0.5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#778394]">
                  <span className="font-medium text-[#17202A]">
                    {act.actorName} · {act.actorRole}
                  </span>
                  <span className="shrink-0">{act.timestamp}</span>
                </div>
                <p className="text-xs leading-relaxed text-[#465466]">{act.actionSummary}</p>
                <div className="text-[11px] text-[#778394]">
                  {act.module} · <span className="font-mono-tabular">{act.recordRef}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}

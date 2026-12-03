import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  FilterX,
  Lock,
  Pencil,
  Plus,
  Search,
  UserCheck,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { DataTable, type DataTableColumn } from '../../components/ui/DataTable';
import { StateNotice } from '../../components/ui/StateNotice';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useAuth } from '../../context/useAuth';
import { ApiError } from '../../services/apiClient';
import { listOwners, type OwnerFilterParams } from '../../services/ownerService';
import {
  getOwnerStatusTone,
  OWNER_STATUSES,
  OWNER_TYPES,
  type OwnerListItem,
  type OwnerListResponse,
} from '../../types/owner';

const INITIAL_FILTERS: OwnerFilterParams = {
  search: '',
  status: 'ALL',
  ownerType: 'ALL',
  location: 'ALL',
  propertyAssociation: 'ALL',
  page: 1,
  pageSize: 8,
};

function formatShortDate(iso: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function OwnerListPage() {
  const { token, hasPermission } = useAuth();
  const navigate = useNavigate();

  const [filters, setFilters] = useState<OwnerFilterParams>(INITIAL_FILTERS);
  const [searchDraft, setSearchDraft] = useState<string>('');
  const [data, setData] = useState<OwnerListResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const canCreate = hasPermission('owner.create');

  const fetchOwners = useCallback(
    async (nextFilters: OwnerFilterParams) => {
      if (!token) return;
      setLoading(true);
      setErrorMsg(null);
      try {
        const res = await listOwners(token, nextFilters);
        setData(res);
      } catch (err) {
        setErrorMsg(
          err instanceof ApiError
            ? err.message
            : 'Unable to load owner directory. Please retry.',
        );
      } finally {
        setLoading(false);
      }
    },
    [token],
  );

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    listOwners(token, INITIAL_FILTERS)
      .then((res) => {
        if (!cancelled) {
          setData(res);
          setErrorMsg(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setErrorMsg(
            err instanceof ApiError
              ? err.message
              : 'Unable to load owner directory. Please retry.',
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  const applyFilters = (patch: Partial<OwnerFilterParams>) => {
    const next: OwnerFilterParams = {
      ...filters,
      ...patch,
      page: patch.page ?? 1,
    };
    setFilters(next);
    void fetchOwners(next);
  };

  const handleClearFilters = () => {
    setSearchDraft('');
    setFilters(INITIAL_FILTERS);
    void fetchOwners(INITIAL_FILTERS);
  };

  const hasActiveFilters =
    Boolean(filters.search) ||
    filters.status !== 'ALL' ||
    filters.ownerType !== 'ALL' ||
    filters.location !== 'ALL' ||
    filters.propertyAssociation !== 'ALL';

  const columns: Array<DataTableColumn<OwnerListItem>> = [
    {
      key: 'reference',
      header: 'Owner Ref',
      render: (row) => (
        <Link
          to={`/owners/${row.ownerId}`}
          className="font-mono text-xs font-semibold text-[#245B91] hover:underline tabular-nums"
        >
          {row.ownerReference}
        </Link>
      ),
    },
    {
      key: 'name',
      header: 'Owner Name',
      render: (row) => (
        <div className="max-w-[230px]">
          <Link
            to={`/owners/${row.ownerId}`}
            className="block truncate font-medium text-[#17202A] hover:text-[#245B91]"
            title={row.displayName}
          >
            {row.displayName}
          </Link>
          <span className="block truncate text-xs text-[#778394]">
            {row.contactPersonName
              ? `Contact: ${row.contactPersonName}`
              : row.locality || row.city
                ? [row.locality, row.city].filter(Boolean).join(', ')
                : 'Shared Party Record'}
          </span>
        </div>
      ),
    },
    {
      key: 'type',
      header: 'Owner Type',
      render: (row) => (
        <div>
          <span className="block text-xs font-medium text-[#17202A]">{row.ownerType}</span>
          <span className="text-[11px] text-[#778394]">{row.partyType} Party</span>
        </div>
      ),
    },
    {
      key: 'phone',
      header: 'Contact Number',
      render: (row) => (
        <span className="inline-flex items-center gap-1 text-xs text-[#17202A] tabular-nums">
          {row.contactMasked ? (
            <Lock className="h-3 w-3 shrink-0 text-[#778394]" aria-hidden="true" />
          ) : null}
          <span>{row.primaryPhone ?? '—'}</span>
        </span>
      ),
    },
    {
      key: 'email',
      header: 'Email',
      render: (row) => (
        <span className="block max-w-[190px] truncate text-xs text-[#465466]" title={row.primaryEmail ?? ''}>
          {row.primaryEmail ?? '—'}
        </span>
      ),
    },
    {
      key: 'properties',
      header: 'Associated Properties',
      align: 'right',
      render: (row) => (
        <div className="tabular-nums">
          <span className="block text-xs font-semibold text-[#17202A]">
            {row.activePropertyCount} active
          </span>
          <span className="text-[11px] text-[#778394]">
            {row.totalAssociationCount} total
          </span>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <StatusBadge label={row.ownerStatus} tone={getOwnerStatusTone(row.ownerStatus)} />
      ),
    },
    {
      key: 'updated',
      header: 'Updated Date',
      render: (row) => (
        <span className="text-xs text-[#465466] tabular-nums">
          {formatShortDate(row.updatedAt ?? row.createdAt)}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div className="flex items-center justify-end gap-1.5">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate(`/owners/${row.ownerId}`)}
            aria-label={`View ${row.ownerReference}`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View</span>
          </Button>
          {row.canEdit ? (
            <Button
              variant="tertiary"
              size="sm"
              onClick={() => navigate(`/owners/${row.ownerId}/edit`)}
              aria-label={`Edit ${row.ownerReference}`}
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Edit</span>
            </Button>
          ) : null}
        </div>
      ),
    },
  ];

  const pagination = data?.pagination;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col gap-3 rounded-lg border border-[#D7DDE5] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <UserCheck className="h-5 w-5 text-[#142B4A]" aria-hidden="true" />
            <h1 className="text-xl font-bold tracking-tight text-[#17202A]">
              Owners &amp; Sellers (SCR-016)
            </h1>
          </div>
          <p className="mt-1 text-xs text-[#465466]">
            Shared Party identity directory and Seller/Owner business roles for Vaishnavi Realty.
            Operational records only — does not certify legal title.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {canCreate ? (
            <Button variant="primary" size="md" onClick={() => navigate('/owners/new')}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Owner</span>
            </Button>
          ) : null}
        </div>
      </div>

      {data?.meta ? (
        <StateNotice
          tone={data.meta.databaseConnected ? 'info' : 'warning'}
          title={
            data.meta.databaseConnected
              ? 'PostgreSQL Persistence Active (Local Database)'
              : 'Stage 3 Application Preview (Non-Persistent)'
          }
          description={data.meta.notice}
        />
      ) : null}

      {data?.accessNotice ? (
        <StateNotice
          tone="info"
          title="Administrative Oversight View — Contact Masking Active (SOD-001)"
          description={data.accessNotice}
        />
      ) : null}

      {/* Search & Filters */}
      <div className="rounded-lg border border-[#D7DDE5] bg-white p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            applyFilters({ search: searchDraft });
          }}
          className="flex flex-col gap-3 lg:flex-row lg:items-center"
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#778394]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchDraft}
              onChange={(e) => setSearchDraft(e.target.value)}
              placeholder="Search by Owner Ref (OWN-DEMO-001), name, phone, email, or property code..."
              aria-label="Search owners"
              className="h-9 w-full rounded-md border border-[#D7DDE5] bg-white pr-3 pl-9 text-sm text-[#17202A] placeholder:text-[#778394] focus:border-[#245B91] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <Button type="submit" variant="primary" size="sm">
              Search
            </Button>
            {hasActiveFilters ? (
              <Button type="button" variant="tertiary" size="sm" onClick={handleClearFilters}>
                <FilterX className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear Filters</span>
              </Button>
            ) : null}
          </div>
        </form>

        <div className="mt-3 grid gap-3 border-t border-[#E5E9F0] pt-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="owner-filter-status" className="block text-[11px] font-medium text-[#465466]">
              Owner Status
            </label>
            <select
              id="owner-filter-status"
              value={filters.status ?? 'ALL'}
              onChange={(e) => applyFilters({ status: e.target.value })}
              className="mt-1 h-8 w-full rounded-md border border-[#D7DDE5] bg-white px-2.5 text-xs text-[#17202A] focus:border-[#245B91] focus:outline-none"
            >
              <option value="ALL">All Statuses</option>
              {OWNER_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="owner-filter-type" className="block text-[11px] font-medium text-[#465466]">
              Owner Type
            </label>
            <select
              id="owner-filter-type"
              value={filters.ownerType ?? 'ALL'}
              onChange={(e) => applyFilters({ ownerType: e.target.value })}
              className="mt-1 h-8 w-full rounded-md border border-[#D7DDE5] bg-white px-2.5 text-xs text-[#17202A] focus:border-[#245B91] focus:outline-none"
            >
              <option value="ALL">All Owner Types</option>
              {OWNER_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="owner-filter-location" className="block text-[11px] font-medium text-[#465466]">
              City / Locality
            </label>
            <select
              id="owner-filter-location"
              value={filters.location ?? 'ALL'}
              onChange={(e) => applyFilters({ location: e.target.value })}
              className="mt-1 h-8 w-full rounded-md border border-[#D7DDE5] bg-white px-2.5 text-xs text-[#17202A] focus:border-[#245B91] focus:outline-none"
            >
              <option value="ALL">All Locations</option>
              {(data?.availableLocations ?? []).map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="owner-filter-assoc" className="block text-[11px] font-medium text-[#465466]">
              Property Association
            </label>
            <select
              id="owner-filter-assoc"
              value={filters.propertyAssociation ?? 'ALL'}
              onChange={(e) => applyFilters({ propertyAssociation: e.target.value })}
              className="mt-1 h-8 w-full rounded-md border border-[#D7DDE5] bg-white px-2.5 text-xs text-[#17202A] focus:border-[#245B91] focus:outline-none"
            >
              <option value="ALL">All Owners</option>
              <option value="WITH_ACTIVE">With Active Properties</option>
              <option value="WITHOUT_ACTIVE">Without Active Properties</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Table */}
      {errorMsg ? (
        <StateNotice
          tone="error"
          title="Unable to retrieve owners"
          description={errorMsg}
          actionLabel="Retry"
          onAction={() => void fetchOwners(filters)}
        />
      ) : null}

      <div className="overflow-hidden rounded-lg border border-[#D7DDE5] bg-white">
        <DataTable
          columns={columns}
          rows={data?.items ?? []}
          rowKey={(row) => row.ownerId}
          loading={loading}
          emptyTitle={
            hasActiveFilters ? 'No owners match your active filters' : 'No owners registered yet'
          }
          emptyDescription={
            hasActiveFilters
              ? 'Adjust or clear your search criteria to see all registered owner profiles.'
              : 'Register a property owner or seller profile to link properties.'
          }
        />

        {pagination && pagination.totalItems > 0 ? (
          <div className="flex flex-col gap-2 border-t border-[#D7DDE5] bg-[#FAFBFC] px-4 py-3 text-xs text-[#465466] sm:flex-row sm:items-center sm:justify-between">
            <span className="tabular-nums">
              Showing page <strong>{pagination.page}</strong> of{' '}
              <strong>{pagination.totalPages}</strong> ({pagination.totalItems} total owner
              {pagination.totalItems === 1 ? '' : 's'})
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                disabled={pagination.page <= 1 || loading}
                onClick={() => applyFilters({ page: pagination.page - 1 })}
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous</span>
              </Button>
              <Button
                variant="secondary"
                size="sm"
                disabled={pagination.page >= pagination.totalPages || loading}
                onClick={() => applyFilters({ page: pagination.page + 1 })}
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

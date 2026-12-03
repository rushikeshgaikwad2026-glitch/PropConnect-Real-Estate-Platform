import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building2, ChevronLeft, ChevronRight, Eye, FilterX, Image as ImageIcon, Pencil, Plus, Search } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { DataTable, type DataTableColumn } from '../../components/ui/DataTable';
import { StateNotice } from '../../components/ui/StateNotice';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useAuth } from '../../context/useAuth';
import { ApiError } from '../../services/apiClient';
import { listProperties, type PropertyFilterParams } from '../../services/propertyService';
import {
  formatInrAmount,
  getPropertyStatusTone,
  LISTING_TYPES,
  PROPERTY_STATUSES,
  PROPERTY_TYPES,
  type PropertyListItem,
  type PropertyListResponse,
} from '../../types/property';

const INITIAL_FILTERS: PropertyFilterParams = {
  search: '',
  status: 'ALL',
  propertyType: 'ALL',
  listingType: 'ALL',
  locality: 'ALL',
  minPrice: '',
  maxPrice: '',
  page: 1,
  pageSize: 8,
};

export function PropertyListPage() {
  const { token, hasPermission } = useAuth();
  const navigate = useNavigate();

  const [filters, setFilters] = useState<PropertyFilterParams>(INITIAL_FILTERS);
  const [searchDraft, setSearchDraft] = useState<string>('');
  const [data, setData] = useState<PropertyListResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const canCreate = hasPermission('property.create');
  const canEdit = hasPermission('property.update');

  const fetchProperties = useCallback(
    async (nextFilters: PropertyFilterParams) => {
      if (!token) return;
      setLoading(true);
      setErrorMsg(null);
      try {
        const res = await listProperties(token, nextFilters);
        setData(res);
      } catch (err) {
        setErrorMsg(
          err instanceof ApiError
            ? err.message
            : 'Unable to load property inventory. Please retry.',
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
    listProperties(token, INITIAL_FILTERS)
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
              : 'Unable to load property inventory. Please retry.',
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  const applyFilters = (patch: Partial<PropertyFilterParams>) => {
    const next: PropertyFilterParams = {
      ...filters,
      ...patch,
      page: patch.page ?? 1,
    };
    setFilters(next);
    void fetchProperties(next);
  };

  const handleClearFilters = () => {
    setSearchDraft('');
    setFilters(INITIAL_FILTERS);
    void fetchProperties(INITIAL_FILTERS);
  };

  const hasActiveFilters =
    Boolean(filters.search) ||
    filters.status !== 'ALL' ||
    filters.propertyType !== 'ALL' ||
    filters.listingType !== 'ALL' ||
    filters.locality !== 'ALL' ||
    Boolean(filters.minPrice) ||
    Boolean(filters.maxPrice);

  const columns: Array<DataTableColumn<PropertyListItem>> = [
    {
      key: 'reference',
      header: 'Property Code',
      render: (row) => (
        <Link
          to={`/properties/${row.propertyId}`}
          className="font-mono text-xs font-semibold text-[#245B91] hover:underline tabular-nums"
        >
          {row.propertyReference}
        </Link>
      ),
    },
    {
      key: 'title',
      header: 'Property Title',
      render: (row) => (
        <div className="max-w-[260px]">
          <Link
            to={`/properties/${row.propertyId}`}
            className="block truncate font-medium text-[#17202A] hover:text-[#245B91]"
            title={row.propertyTitle}
          >
            {row.propertyTitle}
          </Link>
          <span className="text-xs text-[#778394]">
            {row.imageCount > 0 ? `${row.imageCount} image${row.imageCount > 1 ? 's' : ''}` : 'No images'}
          </span>
        </div>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      render: (row) => <span className="text-xs text-[#465466]">{row.propertyType}</span>,
    },
    {
      key: 'listing',
      header: 'Listing',
      render: (row) => (
        <span className="inline-block rounded border border-[#D7DDE5] bg-[#FAFBFC] px-2 py-0.5 text-xs font-medium text-[#17202A]">
          {row.listingType}
        </span>
      ),
    },
    {
      key: 'location',
      header: 'Locality / City',
      render: (row) => (
        <div>
          <span className="block text-sm text-[#17202A]">{row.locality}</span>
          <span className="text-xs text-[#778394]">{row.city}</span>
        </div>
      ),
    },
    {
      key: 'specs',
      header: 'Configuration',
      render: (row) => {
        const beds = row.bedroomCount !== null ? `${row.bedroomCount} BHK` : '—';
        const area =
          row.builtUpArea !== null
            ? `${row.builtUpArea.toLocaleString('en-IN')} ${row.areaUnit ?? 'sq.ft'}`
            : row.carpetArea !== null
              ? `${row.carpetArea.toLocaleString('en-IN')} ${row.areaUnit ?? 'sq.ft'}`
              : 'Area N/A';
        return (
          <div className="tabular-nums">
            <span className="block text-xs font-medium text-[#17202A]">{beds}</span>
            <span className="text-xs text-[#778394]">{area}</span>
          </div>
        );
      },
    },
    {
      key: 'pricing',
      header: 'Asking / Rent',
      align: 'right',
      render: (row) =>
        row.listingType === 'Sale' ? (
          <div className="tabular-nums">
            <span className="font-semibold text-[#17202A]">
              {formatInrAmount(row.salePrice, row.currencyCode)}
            </span>
            <span className="block text-[11px] text-[#778394]">Sale</span>
          </div>
        ) : (
          <div className="tabular-nums">
            <span className="font-semibold text-[#17202A]">
              {formatInrAmount(row.monthlyRent, row.currencyCode)}/mo
            </span>
            <span className="block text-[11px] text-[#778394]">Monthly Rent</span>
          </div>
        ),
    },
    {
      key: 'owner',
      header: 'Owner',
      render: (row) => (
        <span className="block max-w-[160px] truncate text-xs text-[#465466]" title={row.primaryOwnerName ?? ''}>
          {row.primaryOwnerName ?? 'Unassigned'}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <StatusBadge
          label={row.propertyStatus}
          tone={getPropertyStatusTone(row.propertyStatus)}
        />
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
            onClick={() => navigate(`/properties/${row.propertyId}`)}
            aria-label={`View ${row.propertyReference}`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View</span>
          </Button>
          {canEdit && row.propertyStatus !== 'Sold' ? (
            <Button
              variant="tertiary"
              size="sm"
              onClick={() => navigate(`/properties/${row.propertyId}/edit`)}
              aria-label={`Edit ${row.propertyReference}`}
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Edit</span>
            </Button>
          ) : null}
          {canEdit ? (
            <Button
              variant="tertiary"
              size="sm"
              onClick={() => navigate(`/properties/${row.propertyId}/images`)}
              aria-label={`Manage images for ${row.propertyReference}`}
              title="Manage Images"
            >
              <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          ) : null}
        </div>
      ),
    },
  ];

  const pagination = data?.pagination;

  return (
    <div className="space-y-4">

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-[#142B4A]" aria-hidden="true" />
            <h1 className="text-xl font-bold tracking-tight text-[#17202A]">
              Property Inventory
            </h1>
          </div>
          <p className="mt-0.5 text-xs text-[#465466]">
            SCR-011 · Centralized residential sale &amp; rental inventory for Vaishnavi Realty
          </p>
        </div>

        {canCreate ? (
          <Button
            variant="primary"
            size="md"
            onClick={() => navigate('/properties/new')}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Property</span>
          </Button>
        ) : null}
      </div>

      <StateNotice
        tone={data?.meta.databaseConnected ? 'info' : 'warning'}
        title={
          data?.meta.databaseConnected
            ? 'PostgreSQL Persistence Active (Local Database)'
            : 'Stage 2 Non-Persistent Application Preview (PostgreSQL Pending Provisioning)'
        }
        description={
          data?.meta.notice ??
          'PostgreSQL credentials are not configured yet. Operations below execute against an isolated preview store to verify Stage 2 business rules and UI workflows and are not saved to a permanent database.'
        }
      />

      {/* Search & Filter Bar */}
      <div className="rounded-lg border border-[#D7DDE5] bg-white p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            applyFilters({ search: searchDraft });
          }}
          className="grid gap-3 md:grid-cols-2 lg:grid-cols-6"
        >
          <div className="lg:col-span-2">
            <label htmlFor="prop-search" className="block text-xs font-medium text-[#465466]">
              Search Code, Title, or Locality
            </label>
            <div className="mt-1 flex gap-2">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 text-[#778394]"
                  aria-hidden="true"
                />
                <input
                  id="prop-search"
                  type="text"
                  value={searchDraft}
                  onChange={(e) => setSearchDraft(e.target.value)}
                  placeholder="e.g., PRP-2027-0084 or Kharadi"
                  className="h-9 w-full rounded-md border border-[#D7DDE5] bg-white pr-3 pl-8 text-xs text-[#17202A] placeholder:text-[#778394] focus:border-[#245B91] focus:outline-none"
                />
              </div>
              <Button type="submit" variant="secondary" size="md">
                Search
              </Button>
            </div>
          </div>

          <div>
            <label htmlFor="prop-status-filter" className="block text-xs font-medium text-[#465466]">
              Status
            </label>
            <select
              id="prop-status-filter"
              value={filters.status}
              onChange={(e) => applyFilters({ status: e.target.value })}
              className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-2.5 text-xs text-[#17202A] focus:border-[#245B91] focus:outline-none"
            >
              <option value="ALL">All Statuses</option>
              {PROPERTY_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="prop-type-filter" className="block text-xs font-medium text-[#465466]">
              Property Type
            </label>
            <select
              id="prop-type-filter"
              value={filters.propertyType}
              onChange={(e) => applyFilters({ propertyType: e.target.value })}
              className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-2.5 text-xs text-[#17202A] focus:border-[#245B91] focus:outline-none"
            >
              <option value="ALL">All Types</option>
              {PROPERTY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="prop-listing-filter" className="block text-xs font-medium text-[#465466]">
              Listing Type
            </label>
            <select
              id="prop-listing-filter"
              value={filters.listingType}
              onChange={(e) => applyFilters({ listingType: e.target.value })}
              className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-2.5 text-xs text-[#17202A] focus:border-[#245B91] focus:outline-none"
            >
              <option value="ALL">Sale &amp; Rent</option>
              {LISTING_TYPES.map((lt) => (
                <option key={lt} value={lt}>
                  {lt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="prop-locality-filter" className="block text-xs font-medium text-[#465466]">
              Locality
            </label>
            <select
              id="prop-locality-filter"
              value={filters.locality}
              onChange={(e) => applyFilters({ locality: e.target.value })}
              className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-2.5 text-xs text-[#17202A] focus:border-[#245B91] focus:outline-none"
            >
              <option value="ALL">All Localities</option>
              {(data?.availableLocalities ?? []).map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
        </form>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-3 border-t border-[#E5E9F0] pt-3">
          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label htmlFor="prop-min-price" className="block text-xs font-medium text-[#465466]">
                Min Amount (INR)
              </label>
              <input
                id="prop-min-price"
                type="number"
                min={0}
                value={filters.minPrice}
                onChange={(e) => applyFilters({ minPrice: e.target.value })}
                placeholder="e.g., 25000"
                className="mt-1 h-8 w-36 rounded-md border border-[#D7DDE5] bg-white px-2.5 text-xs text-[#17202A] tabular-nums focus:border-[#245B91] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="prop-max-price" className="block text-xs font-medium text-[#465466]">
                Max Amount (INR)
              </label>
              <input
                id="prop-max-price"
                type="number"
                min={0}
                value={filters.maxPrice}
                onChange={(e) => applyFilters({ maxPrice: e.target.value })}
                placeholder="e.g., 20000000"
                className="mt-1 h-8 w-36 rounded-md border border-[#D7DDE5] bg-white px-2.5 text-xs text-[#17202A] tabular-nums focus:border-[#245B91] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            {hasActiveFilters ? (
              <Button variant="tertiary" size="sm" onClick={handleClearFilters}>
                <FilterX className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear Filters</span>
              </Button>
            ) : null}
          </div>
        </div>
      </div>

      {errorMsg ? (
        <StateNotice
          tone="error"
          title="Unable to load properties"
          description={errorMsg}
          actionLabel="Retry"
          onAction={() => {
            void fetchProperties(filters);
          }}
        />
      ) : null}

      <div className="overflow-hidden rounded-lg border border-[#D7DDE5] bg-white">
        <DataTable
          columns={columns}
          rows={data?.items ?? []}
          rowKey={(row) => row.propertyId}
          loading={loading}
          emptyTitle={
            hasActiveFilters ? 'No properties match your active filters' : 'No property records found'
          }
          emptyDescription={
            hasActiveFilters
              ? 'Adjust or clear your search criteria to view available property records.'
              : 'Use Add Property to register the first residential property record.'
          }
        />

        {pagination && pagination.totalItems > 0 ? (
          <div className="flex flex-col gap-2 border-t border-[#D7DDE5] bg-[#FAFBFC] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[#465466] tabular-nums">
              Showing{' '}
              <span className="font-semibold text-[#17202A]">
                {(pagination.page - 1) * pagination.pageSize + 1}
              </span>
              –
              <span className="font-semibold text-[#17202A]">
                {Math.min(pagination.page * pagination.pageSize, pagination.totalItems)}
              </span>{' '}
              of <span className="font-semibold text-[#17202A]">{pagination.totalItems}</span>{' '}
              properties
            </p>

            <div className="flex items-center gap-1.5">
              <Button
                variant="secondary"
                size="sm"
                disabled={pagination.page <= 1 || loading}
                onClick={() => applyFilters({ page: pagination.page - 1 })}
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous</span>
              </Button>
              <span className="px-2 text-xs font-medium text-[#465466] tabular-nums">
                Page {pagination.page} of {pagination.totalPages}
              </span>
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

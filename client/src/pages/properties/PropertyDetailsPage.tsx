import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Building2,
  Clock,
  ExternalLink,
  History,
  Image as ImageIcon,
  Link2,
  MapPin,
  Pencil,
  RefreshCw,
  ShieldAlert,
  Unlink,
  UserCheck,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { StateNotice } from '../../components/ui/StateNotice';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useAuth } from '../../context/useAuth';
import { ApiError } from '../../services/apiClient';
import {
  createPropertyOwnerAssociation,
  updatePropertyOwnerAssociation,
} from '../../services/ownerService';
import {
  changePropertyStatus,
  getPropertyDetails,
  lookupOwners,
} from '../../services/propertyService';
import {
  formatFullCurrency,
  getPropertyStatusTone,
  OWNER_ASSOCIATION_TYPES,
  type OwnerAssociationType,
  type OwnerSummaryRecord,
  type PropertyDetailResponse,
  type PropertyStatus,
} from '../../types/property';

function formatTimestamp(iso: string | null): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export function PropertyDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { token, hasPermission } = useAuth();

  const [detail, setDetail] = useState<PropertyDetailResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Change Status Modal state
  const [statusModalOpen, setStatusModalOpen] = useState<boolean>(false);
  const [targetStatus, setTargetStatus] = useState<PropertyStatus | ''>('');
  const [statusReason, setStatusReason] = useState<string>('');
  const [statusError, setStatusError] = useState<string | null>(null);
  const [changingStatus, setChangingStatus] = useState<boolean>(false);

  // View Owner Modal state & Associate/Reassign Owner Modal state (Stage 3 integration)
  const [ownerModalOpen, setOwnerModalOpen] = useState<boolean>(false);
  const [assocModalOpen, setAssocModalOpen] = useState<boolean>(false);
  const [availableOwners, setAvailableOwners] = useState<OwnerSummaryRecord[]>([]);
  const [assocOwnerId, setAssocOwnerId] = useState<string>('');
  const [assocType, setAssocType] = useState<OwnerAssociationType>('Primary Owner');
  const [assocEffectiveFrom, setAssocEffectiveFrom] = useState<string>(
    new Date().toISOString().slice(0, 10),
  );
  const [assocShare, setAssocShare] = useState<string>('100');
  const [assocPrimaryContact, setAssocPrimaryContact] = useState<boolean>(true);
  const [replacePrimaryOwner, setReplacePrimaryOwner] = useState<boolean>(false);
  const [assocNotes, setAssocNotes] = useState<string>('');
  const [assocError, setAssocError] = useState<string | null>(null);
  const [savingAssoc, setSavingAssoc] = useState<boolean>(false);

  const canEdit = hasPermission('property.update');
  const canManageImages = hasPermission('property.image.manage');
  const canChangeStatus = hasPermission('property.status.change');
  const canManageOwnerAssociations = hasPermission('owner.association.manage');

  useEffect(() => {
    if (!token || !id) return;
    let cancelled = false;
    getPropertyDetails(token, id)
      .then((res) => {
        if (!cancelled) {
          setDetail(res);
          setErrorMsg(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setErrorMsg(
            err instanceof ApiError ? err.message : 'Unable to load property details.',
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [token, id]);

  const reloadDetails = async () => {
    if (!token || !id) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await getPropertyDetails(token, id);
      setDetail(res);
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError ? err.message : 'Unable to reload property details.',
      );
    } finally {
      setLoading(false);
    }
  };

  const openStatusModal = () => {
    if (!detail) return;
    const firstPermitted = detail.allowedNextStatuses.find((s) => s.permittedForCurrentRole);
    setTargetStatus(firstPermitted?.status ?? detail.allowedNextStatuses[0]?.status ?? '');
    setStatusReason('');
    setStatusError(null);
    setStatusModalOpen(true);
  };

  const handleConfirmStatusChange = async () => {
    if (!token || !detail || !targetStatus) return;
    setChangingStatus(true);
    setStatusError(null);
    try {
      const updated = await changePropertyStatus(token, detail.property.propertyId, {
        newStatus: targetStatus,
        reason: statusReason.trim() || null,
        version: detail.property.version,
      });
      setDetail(updated);
      setStatusModalOpen(false);
    } catch (err) {
      setStatusError(
        err instanceof ApiError ? err.message : 'Status update failed. Please try again.',
      );
    } finally {
      setChangingStatus(false);
    }
  };

  const selectedTransitionRule = detail?.allowedNextStatuses.find(
    (item) => item.status === targetStatus,
  );

  const openAssociateOwnerModal = async () => {
    if (!token || !detail) return;
    setAssocError(null);
    setAssocType(detail.currentOwner ? 'Co-Owner' : 'Primary Owner');
    setAssocPrimaryContact(!detail.currentOwner);
    setReplacePrimaryOwner(false);
    setAssocEffectiveFrom(new Date().toISOString().slice(0, 10));
    setAssocShare('');
    setAssocNotes('');
    setAssocModalOpen(true);
    try {
      const res = await lookupOwners(token);
      setAvailableOwners(res.owners);
      const candidate = res.owners.find(
        (o) =>
          !detail.ownerHistory.some(
            (h) => h.associationStatus === 'Active' && h.ownerId === o.ownerId,
          ),
      );
      setAssocOwnerId(candidate?.ownerId ?? res.owners[0]?.ownerId ?? '');
    } catch (err) {
      setAssocError(
        err instanceof ApiError ? err.message : 'Unable to load active owners list.',
      );
    }
  };

  const handleSavePropertyOwnerAssociation = async () => {
    if (!token || !detail || !assocOwnerId) return;
    setSavingAssoc(true);
    setAssocError(null);
    try {
      const parsedShare = assocShare.trim() ? Number(assocShare.trim()) : null;
      await createPropertyOwnerAssociation(token, detail.property.propertyId, {
        ownerId: assocOwnerId,
        associationType: assocType,
        effectiveFrom: assocEffectiveFrom,
        ownershipShare:
          parsedShare !== null && Number.isFinite(parsedShare) ? parsedShare : null,
        isPrimaryContact: assocPrimaryContact,
        replaceCurrentPrimary: replacePrimaryOwner,
        associationNotes: assocNotes.trim() || null,
      });
      setAssocModalOpen(false);
      await reloadDetails();
    } catch (err) {
      setAssocError(
        err instanceof ApiError ? err.message : 'Unable to save owner association.',
      );
    } finally {
      setSavingAssoc(false);
    }
  };

  const handleEndOwnerAssociation = async (associationId: string) => {
    if (!token || !detail) return;
    try {
      await updatePropertyOwnerAssociation(
        token,
        detail.property.propertyId,
        associationId,
        {
          action: 'end',
          effectiveTo: new Date().toISOString().slice(0, 10),
        },
      );
      await reloadDetails();
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError ? err.message : 'Unable to end ownership association.',
      );
    }
  };

  return (
    <div className="space-y-4">

      {loading ? (
        <div className="space-y-4 rounded-lg border border-[#D7DDE5] bg-white p-6">
          {[1, 2, 3].map((idx) => (
            <div key={idx} className="h-16 animate-pulse rounded bg-[#F3F5F8]" />
          ))}
        </div>
      ) : errorMsg || !detail ? (
        <StateNotice
          tone="error"
          title="Property record unavailable"
          description={errorMsg ?? 'Could not retrieve this property record.'}
          actionLabel="Back to List"
          onAction={() => navigate('/properties')}
        />
      ) : (
        <>
          {/* Header Card */}
          <div className="rounded-lg border border-[#D7DDE5] bg-white p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded border border-[#D7DDE5] bg-[#FAFBFC] px-2 py-0.5 font-mono text-xs font-semibold text-[#142B4A] tabular-nums">
                    {detail.property.propertyReference}
                  </span>
                  <StatusBadge
                    label={detail.property.propertyStatus}
                    tone={getPropertyStatusTone(detail.property.propertyStatus)}
                  />
                  <span className="rounded border border-[#D7DDE5] bg-white px-2 py-0.5 text-xs font-medium text-[#465466]">
                    {detail.property.listingType} · {detail.property.propertyType}
                  </span>
                  <span className="text-xs text-[#778394] tabular-nums">
                    Record v{detail.property.version}
                  </span>
                </div>

                <h1 className="text-xl font-bold tracking-tight text-[#17202A]">
                  {detail.property.propertyTitle}
                </h1>

                <p className="flex items-center gap-1.5 text-xs text-[#465466]">
                  <MapPin className="h-3.5 w-3.5 text-[#778394]" aria-hidden="true" />
                  <span>
                    {detail.property.addressLine1}, {detail.property.locality},{' '}
                    {detail.property.city}, {detail.property.state} {detail.property.postalCode}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {canEdit && detail.property.propertyStatus !== 'Sold' ? (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => navigate(`/properties/${detail.property.propertyId}/edit`)}
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit Property</span>
                  </Button>
                ) : null}

                {canManageImages ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => navigate(`/properties/${detail.property.propertyId}/images`)}
                  >
                    <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Manage Images ({detail.images.length})</span>
                  </Button>
                ) : null}

                {canChangeStatus && detail.allowedNextStatuses.length > 0 ? (
                  <Button variant="secondary" size="sm" onClick={openStatusModal}>
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Change Status</span>
                  </Button>
                ) : null}

                <Button variant="tertiary" size="sm" onClick={() => navigate('/properties')}>
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to List</span>
                </Button>
              </div>
            </div>
          </div>

          <StateNotice
            tone={detail.meta.databaseConnected ? 'info' : 'warning'}
            title={
              detail.meta.databaseConnected
                ? 'PostgreSQL Persistence Active (Metadata-Only Image Storage)'
                : 'Stage 2 Application Preview (PostgreSQL Pending)'
            }
            description={detail.meta.notice}
          />

          <div className="grid gap-4 lg:grid-cols-3">
            {/* Left 2 Columns: Specs, Location, Images, Owner History */}
            <div className="space-y-4 lg:col-span-2">
              {/* Pricing & Overview Strip */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-[#D7DDE5] bg-white p-4">
                  <p className="text-xs font-medium text-[#778394]">
                    {detail.property.listingType === 'Sale'
                      ? 'Asking Sale Price'
                      : 'Monthly Rent'}
                  </p>
                  <p className="mt-1 text-lg font-bold text-[#142B4A] tabular-nums">
                    {detail.property.listingType === 'Sale'
                      ? formatFullCurrency(detail.property.salePrice, detail.property.currencyCode)
                      : `${formatFullCurrency(detail.property.monthlyRent, detail.property.currencyCode)} / mo`}
                  </p>
                  <p className="mt-0.5 text-xs text-[#778394]">
                    {detail.property.isPriceNegotiable ? 'Negotiable' : 'Fixed / Standard'}
                  </p>
                </div>

                <div className="rounded-lg border border-[#D7DDE5] bg-white p-4">
                  <p className="text-xs font-medium text-[#778394]">
                    {detail.property.listingType === 'Rent'
                      ? 'Security Deposit'
                      : 'Built-Up / Carpet Area'}
                  </p>
                  <p className="mt-1 text-lg font-bold text-[#17202A] tabular-nums">
                    {detail.property.listingType === 'Rent'
                      ? formatFullCurrency(
                          detail.property.securityDeposit,
                          detail.property.currencyCode,
                        )
                      : detail.property.builtUpArea !== null
                        ? `${detail.property.builtUpArea.toLocaleString('en-IN')} ${detail.property.areaUnit ?? 'sq.ft'}`
                        : '—'}
                  </p>
                  <p className="mt-0.5 text-xs text-[#778394] tabular-nums">
                    {detail.property.carpetArea !== null
                      ? `Carpet: ${detail.property.carpetArea.toLocaleString('en-IN')} ${detail.property.areaUnit ?? 'sq.ft'}`
                      : 'Area details recorded'}
                  </p>
                </div>

                <div className="rounded-lg border border-[#D7DDE5] bg-white p-4">
                  <p className="text-xs font-medium text-[#778394]">Configuration</p>
                  <p className="mt-1 text-lg font-bold text-[#17202A] tabular-nums">
                    {detail.property.bedroomCount !== null
                      ? `${detail.property.bedroomCount} BHK`
                      : detail.property.propertyType}
                  </p>
                  <p className="mt-0.5 text-xs text-[#778394]">
                    {detail.property.furnishingStatus ?? 'Furnishing N/A'}
                  </p>
                </div>
              </div>

              {/* Property Images Preview */}
              <div className="rounded-lg border border-[#D7DDE5] bg-white p-5">
                <div className="flex items-center justify-between border-b border-[#E5E9F0] pb-3">
                  <h2 className="text-sm font-semibold text-[#17202A]">
                    Property Images (SCR-015)
                  </h2>
                  {canManageImages ? (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => navigate(`/properties/${detail.property.propertyId}/images`)}
                    >
                      Manage Images
                    </Button>
                  ) : null}
                </div>

                {detail.images.length === 0 ? (
                  <p className="mt-3 text-xs text-[#778394]">
                    No images attached to this property yet.
                  </p>
                ) : (
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {detail.images.map((img) => (
                      <div
                        key={img.propertyImageId}
                        className="overflow-hidden rounded-md border border-[#D7DDE5] bg-[#FAFBFC]"
                      >
                        <div className="h-28 bg-[#F3F5F8]">
                          {img.previewDataUrl ? (
                            <img
                              src={img.previewDataUrl}
                              alt={img.fileName}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-[11px] text-[#778394]">
                              Metadata only
                            </div>
                          )}
                        </div>
                        <div className="p-2">
                          <p className="truncate text-xs font-medium text-[#17202A]">
                            {img.fileName}
                          </p>
                          <p className="text-[11px] text-[#778394]">
                            {img.isPrimary ? 'Primary Image' : `Order #${img.displayOrder}`}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Basic Info & Specifications */}
              <div className="rounded-lg border border-[#D7DDE5] bg-white p-5">
                <h2 className="border-b border-[#E5E9F0] pb-3 text-sm font-semibold text-[#17202A]">
                  Specifications &amp; Location Details
                </h2>

                {detail.property.description ? (
                  <p className="mt-3 text-sm leading-relaxed text-[#465466]">
                    {detail.property.description}
                  </p>
                ) : null}

                <dl className="mt-4 grid gap-x-6 gap-y-3 text-xs sm:grid-cols-2 md:grid-cols-3">
                  <div>
                    <dt className="text-[#778394]">Property Type</dt>
                    <dd className="mt-0.5 font-medium text-[#17202A]">
                      {detail.property.propertyType}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#778394]">Bedrooms / Bathrooms / Balconies</dt>
                    <dd className="mt-0.5 font-medium text-[#17202A] tabular-nums">
                      {detail.property.bedroomCount ?? '—'} / {detail.property.bathroomCount ?? '—'} /{' '}
                      {detail.property.balconyCount ?? '—'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#778394]">Floor / Total Floors</dt>
                    <dd className="mt-0.5 font-medium text-[#17202A] tabular-nums">
                      {detail.property.floorNumber !== null
                        ? detail.property.floorNumber === 0
                          ? 'Ground'
                          : detail.property.floorNumber
                        : '—'}{' '}
                      of {detail.property.totalFloors ?? '—'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#778394]">Possession Status</dt>
                    <dd className="mt-0.5 font-medium text-[#17202A]">
                      {detail.property.possessionStatus ?? '—'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#778394]">Facing &amp; Age</dt>
                    <dd className="mt-0.5 font-medium text-[#17202A]">
                      {detail.property.facing ?? '—'} · {detail.property.ageOfProperty ?? '—'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#778394]">Parking</dt>
                    <dd className="mt-0.5 font-medium text-[#17202A]">
                      {detail.property.parkingDetails ?? '—'}
                    </dd>
                  </div>
                  <div className="sm:col-span-2 md:col-span-3">
                    <dt className="text-[#778394]">Full Address</dt>
                    <dd className="mt-0.5 font-medium text-[#17202A]">
                      {[
                        detail.property.addressLine1,
                        detail.property.addressLine2,
                        detail.property.landmark,
                        detail.property.locality,
                        detail.property.city,
                        detail.property.state,
                        detail.property.postalCode,
                        detail.property.country,
                      ]
                        .filter(Boolean)
                        .join(', ')}
                    </dd>
                  </div>
                </dl>

                {detail.property.amenities.length > 0 ? (
                  <div className="mt-4 border-t border-[#E5E9F0] pt-3">
                    <p className="text-xs font-medium text-[#778394]">Amenities</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {detail.property.amenities.map((amenity) => (
                        <span
                          key={amenity}
                          className="rounded border border-[#D7DDE5] bg-[#FAFBFC] px-2 py-0.5 text-xs text-[#17202A]"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}

                {detail.property.sourceNotes ? (
                  <div className="mt-4 border-t border-[#E5E9F0] pt-3">
                    <p className="text-xs font-medium text-[#778394]">Source / Intake Notes</p>
                    <p className="mt-1 text-xs text-[#465466]">{detail.property.sourceNotes}</p>
                  </div>
                ) : null}
              </div>

              {/* Owner Association & Ownership History (DBCR-004 / DMD-007) */}
              <div className="rounded-lg border border-[#D7DDE5] bg-white p-5">
                <div className="flex flex-col gap-2 border-b border-[#E5E9F0] pb-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <UserCheck className="h-4 w-4 text-[#142B4A]" aria-hidden="true" />
                      <h2 className="text-sm font-semibold text-[#17202A]">
                        Associated Owner &amp; Ownership History
                      </h2>
                    </div>
                    <p className="text-xs text-[#778394]">
                      Operational record only — PropConnect does not certify legal title.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {canManageOwnerAssociations && detail.property.propertyStatus !== 'Sold' ? (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => void openAssociateOwnerModal()}
                      >
                        <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Associate / Reassign Owner</span>
                      </Button>
                    ) : null}
                    {detail.currentOwner ? (
                      <Button
                        variant="tertiary"
                        size="sm"
                        onClick={() => setOwnerModalOpen(true)}
                      >
                        Quick Summary
                      </Button>
                    ) : null}
                  </div>
                </div>

                {detail.ownerHistory.length === 0 ? (
                  <p className="mt-3 text-xs text-[#778394]">
                    No owner association recorded on this property.
                  </p>
                ) : (
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#D7DDE5] bg-[#FAFBFC] text-[#465466]">
                          <th className="px-3 py-2 font-semibold">Owner Ref</th>
                          <th className="px-3 py-2 font-semibold">Name</th>
                          <th className="px-3 py-2 font-semibold">Role</th>
                          <th className="px-3 py-2 font-semibold">Period</th>
                          <th className="px-3 py-2 font-semibold">Status</th>
                          {canManageOwnerAssociations ? (
                            <th className="px-3 py-2 text-right font-semibold">Action</th>
                          ) : null}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E9F0]">
                        {detail.ownerHistory.map((assoc) => (
                          <tr key={assoc.ownerPropertyId}>
                            <td className="px-3 py-2 font-mono">
                              <Link
                                to={`/owners/${assoc.ownerId}`}
                                className="font-semibold text-[#245B91] hover:underline"
                              >
                                {assoc.ownerReference}
                              </Link>
                            </td>
                            <td className="px-3 py-2 font-medium text-[#17202A]">
                              <Link
                                to={`/owners/${assoc.ownerId}`}
                                className="hover:text-[#245B91] hover:underline"
                              >
                                {assoc.ownerDisplayName}
                              </Link>
                            </td>
                            <td className="px-3 py-2 text-[#465466]">
                              <span>{assoc.associationType}</span>
                              {assoc.isPrimaryContact ? (
                                <span className="ml-1.5 text-[11px] font-medium text-[#218653]">
                                  (Primary Contact)
                                </span>
                              ) : null}
                            </td>
                            <td className="px-3 py-2 text-[#465466] tabular-nums">
                              {assoc.effectiveFrom} → {assoc.effectiveTo ?? 'Present'}
                            </td>
                            <td className="px-3 py-2">
                              <StatusBadge
                                label={assoc.associationStatus}
                                tone={assoc.associationStatus === 'Active' ? 'success' : 'neutral'}
                              />
                            </td>
                            {canManageOwnerAssociations ? (
                              <td className="px-3 py-2 text-right">
                                {assoc.associationStatus === 'Active' ? (
                                  <Button
                                    variant="tertiary"
                                    size="sm"
                                    onClick={() =>
                                      void handleEndOwnerAssociation(assoc.ownerPropertyId)
                                    }
                                    aria-label={`End association for ${assoc.ownerReference}`}
                                  >
                                    <Unlink className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>End</span>
                                  </Button>
                                ) : (
                                  <span className="text-[11px] text-[#778394]">Archived</span>
                                )}
                              </td>
                            ) : null}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Audit Metadata, Related Modules (Empty States), Activity History */}
            <div className="space-y-4">
              <div className="rounded-lg border border-[#D7DDE5] bg-white p-4">
                <div className="flex items-center gap-2 border-b border-[#E5E9F0] pb-2.5">
                  <Clock className="h-4 w-4 text-[#142B4A]" aria-hidden="true" />
                  <h2 className="text-sm font-semibold text-[#17202A]">Audit Metadata</h2>
                </div>
                <dl className="mt-3 space-y-2.5 text-xs">
                  <div>
                    <dt className="text-[#778394]">Created</dt>
                    <dd className="font-medium text-[#17202A]">
                      {formatTimestamp(detail.property.createdAt)} · {detail.property.createdByName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#778394]">Last Modified</dt>
                    <dd className="font-medium text-[#17202A]">
                      {detail.property.updatedAt
                        ? `${formatTimestamp(detail.property.updatedAt)} · ${detail.property.updatedByName ?? 'Staff'}`
                        : 'Not yet modified'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#778394]">System UUID</dt>
                    <dd className="truncate font-mono text-[11px] text-[#465466]">
                      {detail.property.propertyId}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Related Modules Empty States (No Fabricated Data) */}
              <div className="rounded-lg border border-[#D7DDE5] bg-white p-4">
                <div className="flex items-center gap-2 border-b border-[#E5E9F0] pb-2.5">
                  <Building2 className="h-4 w-4 text-[#142B4A]" aria-hidden="true" />
                  <h2 className="text-sm font-semibold text-[#17202A]">
                    Related Commercial Activity
                  </h2>
                </div>
                <div className="mt-3 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between rounded border border-[#E5E9F0] bg-[#FAFBFC] px-3 py-2">
                    <span className="text-[#465466]">Enquiries</span>
                    <span className="font-semibold text-[#17202A] tabular-nums">
                      {detail.relatedModules.enquiriesCount}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded border border-[#E5E9F0] bg-[#FAFBFC] px-3 py-2">
                    <span className="text-[#465466]">Negotiations</span>
                    <span className="font-semibold text-[#17202A] tabular-nums">
                      {detail.relatedModules.negotiationsCount}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded border border-[#E5E9F0] bg-[#FAFBFC] px-3 py-2">
                    <span className="text-[#465466]">Transactions</span>
                    <span className="font-semibold text-[#17202A] tabular-nums">
                      {detail.relatedModules.transactionsCount}
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-[#778394]">
                    {detail.relatedModules.statusNote}
                  </p>
                </div>
              </div>

              {/* Activity & Status History */}
              <div className="rounded-lg border border-[#D7DDE5] bg-white p-4">
                <div className="flex items-center gap-2 border-b border-[#E5E9F0] pb-2.5">
                  <History className="h-4 w-4 text-[#142B4A]" aria-hidden="true" />
                  <h2 className="text-sm font-semibold text-[#17202A]">
                    Status &amp; Activity History
                  </h2>
                </div>

                {detail.activityHistory.length === 0 ? (
                  <p className="mt-3 text-xs text-[#778394]">No activity recorded yet.</p>
                ) : (
                  <ul className="mt-3 space-y-3">
                    {detail.activityHistory.map((entry) => (
                      <li
                        key={entry.id}
                        className="border-l-2 border-[#D7DDE5] pl-3 text-xs"
                      >
                        <p className="font-medium text-[#17202A]">{entry.summary}</p>
                        {entry.reason ? (
                          <p className="mt-0.5 text-[#465466]">Reason: {entry.reason}</p>
                        ) : null}
                        <p className="mt-0.5 text-[11px] text-[#778394]">
                          {entry.actorName} ({entry.actorRole}) · {formatTimestamp(entry.timestamp)}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="rounded-lg border border-[#D7DDE5] bg-[#FAFBFC] p-3 text-[11px] text-[#465466]">
                <div className="flex items-start gap-2">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#245B91]" aria-hidden="true" />
                  <span>
                    Property listing details and owner associations are consultancy operational records only and do not constitute legal title verification or RERA certification.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Change Status Modal */}
          <Modal
            open={statusModalOpen}
            title={`Change Property Status — ${detail.property.propertyReference}`}
            subtitle={`Current status: ${detail.property.propertyStatus}`}
            onClose={() => setStatusModalOpen(false)}
            footer={
              <>
                <Button variant="secondary" size="sm" onClick={() => setStatusModalOpen(false)}>
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  loading={changingStatus}
                  disabled={!targetStatus || !selectedTransitionRule?.permittedForCurrentRole}
                  onClick={() => {
                    void handleConfirmStatusChange();
                  }}
                >
                  Apply Status Change
                </Button>
              </>
            }
          >
            <div className="space-y-3">
              {statusError ? (
                <StateNotice
                  tone="error"
                  title="Status transition rejected"
                  description={statusError}
                  actionLabel={statusError.includes('Concurrency') ? 'Reload Record' : undefined}
                  onAction={
                    statusError.includes('Concurrency')
                      ? () => {
                          setStatusModalOpen(false);
                          void reloadDetails();
                        }
                      : undefined
                  }
                />
              ) : null}

              <div>
                <label htmlFor="targetStatus" className="block text-xs font-medium text-[#465466]">
                  Target Lifecycle Status
                </label>
                <select
                  id="targetStatus"
                  value={targetStatus}
                  onChange={(e) => setTargetStatus(e.target.value as PropertyStatus)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                >
                  {detail.allowedNextStatuses.map((opt) => (
                    <option
                      key={opt.status}
                      value={opt.status}
                      disabled={!opt.permittedForCurrentRole}
                    >
                      {opt.status}
                      {!opt.permittedForCurrentRole ? ' (Sales Manager Only)' : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="statusReason" className="block text-xs font-medium text-[#465466]">
                  Reason / Operational Note{' '}
                  {selectedTransitionRule?.requiresReason ? (
                    <span className="text-[#C0393B]">*</span>
                  ) : null}
                </label>
                <textarea
                  id="statusReason"
                  rows={3}
                  value={statusReason}
                  onChange={(e) => setStatusReason(e.target.value)}
                  placeholder="Provide business context for audit & status history..."
                  className="mt-1 w-full rounded-md border border-[#D7DDE5] bg-white px-3 py-2 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
              </div>
            </div>
          </Modal>

          {/* View Owner Quick Summary Modal (links directly to SCR-018 Owner Details) */}
          <Modal
            open={ownerModalOpen}
            title="Associated Owner Summary"
            subtitle={detail.currentOwner?.ownerReference ?? 'Owner Association'}
            onClose={() => setOwnerModalOpen(false)}
            footer={
              <>
                <Button variant="secondary" size="sm" onClick={() => setOwnerModalOpen(false)}>
                  Close
                </Button>
                {detail.currentOwner ? (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setOwnerModalOpen(false);
                      navigate(`/owners/${detail.currentOwner!.ownerId}`);
                    }}
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Full Owner Profile</span>
                  </Button>
                ) : null}
              </>
            }
          >
            {detail.currentOwner ? (
              <div className="space-y-3 text-xs">
                <dl className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <dt className="text-[#778394]">Owner Name</dt>
                    <dd className="mt-0.5 font-semibold text-[#17202A]">
                      {detail.currentOwner.ownerDisplayName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#778394]">Association Role</dt>
                    <dd className="mt-0.5 font-medium text-[#17202A]">
                      {detail.currentOwner.associationType}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#778394]">Phone</dt>
                    <dd className="mt-0.5 font-medium text-[#17202A] tabular-nums">
                      {detail.currentOwner.ownerPhone ?? 'Not recorded'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#778394]">Email</dt>
                    <dd className="mt-0.5 font-medium text-[#17202A]">
                      {detail.currentOwner.ownerEmail ?? 'Not recorded'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#778394]">Effective From</dt>
                    <dd className="mt-0.5 font-medium text-[#17202A] tabular-nums">
                      {detail.currentOwner.effectiveFrom}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#778394]">Recorded Ownership Share</dt>
                    <dd className="mt-0.5 font-medium text-[#17202A] tabular-nums">
                      {detail.currentOwner.ownershipShare !== null
                        ? `${detail.currentOwner.ownershipShare}%`
                        : 'Not specified'}
                    </dd>
                  </div>
                </dl>
                <StateNotice
                  tone="info"
                  title="Consultancy Operational Record Only"
                  description="Manage full shared Party identity, communication preferences, and property ownership history from the Owner Details screen (SCR-018)."
                />
              </div>
            ) : null}
          </Modal>

          {/* Associate / Reassign Owner Modal */}
          <Modal
            open={assocModalOpen}
            title={`Associate / Reassign Owner — ${detail.property.propertyReference}`}
            subtitle="Adds a Co-Owner / Representative or reassigns Primary Owner while preserving ownership history."
            onClose={() => setAssocModalOpen(false)}
            footer={
              <>
                <Button variant="secondary" size="sm" onClick={() => setAssocModalOpen(false)}>
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  loading={savingAssoc}
                  disabled={!assocOwnerId}
                  onClick={() => void handleSavePropertyOwnerAssociation()}
                >
                  Save Association
                </Button>
              </>
            }
          >
            <div className="space-y-3 text-xs">
              {assocError ? (
                <StateNotice tone="error" title="Association rejected" description={assocError} />
              ) : null}

              <div>
                <label htmlFor="prop-assoc-owner" className="block font-medium text-[#465466]">
                  Active Owner <span className="text-[#C0393B]">*</span>
                </label>
                <select
                  id="prop-assoc-owner"
                  value={assocOwnerId}
                  onChange={(e) => setAssocOwnerId(e.target.value)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                >
                  {availableOwners.map((o) => (
                    <option key={o.ownerId} value={o.ownerId}>
                      {o.ownerReference} — {o.displayName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="prop-assoc-type" className="block font-medium text-[#465466]">
                    Association Role
                  </label>
                  <select
                    id="prop-assoc-type"
                    value={assocType}
                    onChange={(e) => {
                      const next = e.target.value as OwnerAssociationType;
                      setAssocType(next);
                      if (next === 'Primary Owner') {
                        setAssocPrimaryContact(true);
                      }
                    }}
                    className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                  >
                    {OWNER_ASSOCIATION_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="prop-assoc-from" className="block font-medium text-[#465466]">
                    Effective From
                  </label>
                  <input
                    id="prop-assoc-from"
                    type="date"
                    value={assocEffectiveFrom}
                    onChange={(e) => setAssocEffectiveFrom(e.target.value)}
                    className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="prop-assoc-share" className="block font-medium text-[#465466]">
                    Ownership Share % (optional)
                  </label>
                  <input
                    id="prop-assoc-share"
                    type="number"
                    min={1}
                    max={100}
                    value={assocShare}
                    onChange={(e) => setAssocShare(e.target.value)}
                    className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col justify-end gap-1.5 pb-1">
                  <label className="inline-flex items-center gap-2 text-[#17202A]">
                    <input
                      type="checkbox"
                      checked={assocPrimaryContact}
                      onChange={(e) => setAssocPrimaryContact(e.target.checked)}
                    />
                    <span>Primary Contact</span>
                  </label>
                  {assocType === 'Primary Owner' && detail.currentOwner ? (
                    <label className="inline-flex items-center gap-2 text-[#17202A]">
                      <input
                        type="checkbox"
                        checked={replacePrimaryOwner}
                        onChange={(e) => setReplacePrimaryOwner(e.target.checked)}
                      />
                      <span>Reassign (close prior Primary Owner as Historical)</span>
                    </label>
                  ) : null}
                </div>
              </div>

              <div>
                <label htmlFor="prop-assoc-notes" className="block font-medium text-[#465466]">
                  Association Notes
                </label>
                <textarea
                  id="prop-assoc-notes"
                  rows={2}
                  value={assocNotes}
                  onChange={(e) => setAssocNotes(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#D7DDE5] bg-white px-3 py-2 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
              </div>
            </div>
          </Modal>
        </>
      )}
    </div>
  );
}

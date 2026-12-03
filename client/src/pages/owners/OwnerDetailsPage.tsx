import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Building2,
  Clock,
  History,
  Link2,
  Lock,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Plus,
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
  changeOwnerStatus,
  createPropertyOwnerAssociation,
  getOwnerDetails,
  lookupPropertiesForAssociation,
  updatePropertyOwnerAssociation,
} from '../../services/ownerService';
import {
  getOwnerStatusTone,
  type OwnerDetailResponse,
  type OwnerPropertySummary,
  type OwnerStatus,
  type PropertyLookupOption,
} from '../../types/owner';
import {
  OWNER_ASSOCIATION_TYPES,
  type OwnerAssociationType,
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

export function OwnerDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { token } = useAuth();

  const [detail, setDetail] = useState<OwnerDetailResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Status Change Modal
  const [statusModalOpen, setStatusModalOpen] = useState<boolean>(false);
  const [targetStatus, setTargetStatus] = useState<OwnerStatus>('Inactive');
  const [statusReason, setStatusReason] = useState<string>('');
  const [statusError, setStatusError] = useState<string | null>(null);
  const [savingStatus, setSavingStatus] = useState<boolean>(false);

  // Associate Property Modal
  const [assocModalOpen, setAssocModalOpen] = useState<boolean>(false);
  const [propertyOptions, setPropertyOptions] = useState<PropertyLookupOption[]>([]);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('');
  const [associationType, setAssociationType] =
    useState<OwnerAssociationType>('Primary Owner');
  const [effectiveFrom, setEffectiveFrom] = useState<string>(
    new Date().toISOString().slice(0, 10),
  );
  const [ownershipShare, setOwnershipShare] = useState<string>('100');
  const [isPrimaryContact, setIsPrimaryContact] = useState<boolean>(true);
  const [replaceCurrentPrimary, setReplaceCurrentPrimary] = useState<boolean>(false);
  const [associationNotes, setAssociationNotes] = useState<string>('');
  const [assocError, setAssocError] = useState<string | null>(null);
  const [savingAssoc, setSavingAssoc] = useState<boolean>(false);

  // End Association Modal
  const [endingRow, setEndingRow] = useState<OwnerPropertySummary | null>(null);
  const [endDate, setEndDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [endNotes, setEndNotes] = useState<string>('');
  const [endError, setEndError] = useState<string | null>(null);
  const [endingBusy, setEndingBusy] = useState<boolean>(false);

  const reloadOwner = useCallback(async () => {
    if (!token || !id) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await getOwnerDetails(token, id);
      setDetail(res);
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError ? err.message : 'Unable to load owner details.',
      );
    } finally {
      setLoading(false);
    }
  }, [token, id]);

  useEffect(() => {
    if (!token || !id) return;
    let cancelled = false;
    getOwnerDetails(token, id)
      .then((res) => {
        if (!cancelled) {
          setDetail(res);
          setErrorMsg(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setErrorMsg(
            err instanceof ApiError ? err.message : 'Unable to load owner details.',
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

  const openStatusModal = () => {
    if (!detail) return;
    setTargetStatus(detail.owner.ownerStatus === 'Active' ? 'Inactive' : 'Active');
    setStatusReason('');
    setStatusError(null);
    setStatusModalOpen(true);
  };

  const handleConfirmStatusChange = async () => {
    if (!token || !detail) return;
    setSavingStatus(true);
    setStatusError(null);
    try {
      const updated = await changeOwnerStatus(token, detail.owner.ownerId, {
        newStatus: targetStatus,
        reason: statusReason.trim() || null,
        version: detail.owner.version,
      });
      setDetail(updated);
      setStatusModalOpen(false);
    } catch (err) {
      setStatusError(
        err instanceof ApiError ? err.message : 'Unable to change owner status.',
      );
    } finally {
      setSavingStatus(false);
    }
  };

  const openAssociatePropertyModal = async () => {
    if (!token || !detail) return;
    setAssocError(null);
    setAssociationType('Co-Owner');
    setIsPrimaryContact(false);
    setReplaceCurrentPrimary(false);
    setEffectiveFrom(new Date().toISOString().slice(0, 10));
    setOwnershipShare('');
    setAssociationNotes('');
    setAssocModalOpen(true);
    try {
      const res = await lookupPropertiesForAssociation(token);
      setPropertyOptions(res.properties);
      const firstUnlinked = res.properties.find(
        (p) => !detail.currentProperties.some((cp) => cp.propertyId === p.propertyId),
      );
      setSelectedPropertyId(firstUnlinked?.propertyId ?? res.properties[0]?.propertyId ?? '');
    } catch (err) {
      setAssocError(
        err instanceof ApiError ? err.message : 'Unable to load properties for association.',
      );
    }
  };

  const handleConfirmAssociateProperty = async () => {
    if (!token || !detail || !selectedPropertyId) return;
    setSavingAssoc(true);
    setAssocError(null);
    try {
      const shareNum = ownershipShare.trim() ? Number(ownershipShare.trim()) : null;
      await createPropertyOwnerAssociation(token, selectedPropertyId, {
        ownerId: detail.owner.ownerId,
        associationType,
        effectiveFrom,
        ownershipShare: shareNum !== null && Number.isFinite(shareNum) ? shareNum : null,
        isPrimaryContact,
        replaceCurrentPrimary,
        associationNotes: associationNotes.trim() || null,
      });
      setAssocModalOpen(false);
      await reloadOwner();
    } catch (err) {
      setAssocError(
        err instanceof ApiError ? err.message : 'Unable to create ownership association.',
      );
    } finally {
      setSavingAssoc(false);
    }
  };

  const handleSetPrimaryContact = async (row: OwnerPropertySummary) => {
    if (!token) return;
    try {
      await updatePropertyOwnerAssociation(token, row.propertyId, row.ownerPropertyId, {
        action: 'update',
        isPrimaryContact: true,
      });
      await reloadOwner();
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError ? err.message : 'Unable to update primary contact flag.',
      );
    }
  };

  const handleConfirmEndAssociation = async () => {
    if (!token || !endingRow) return;
    setEndingBusy(true);
    setEndError(null);
    try {
      await updatePropertyOwnerAssociation(
        token,
        endingRow.propertyId,
        endingRow.ownerPropertyId,
        {
          action: 'end',
          effectiveTo: endDate,
          associationNotes: endNotes.trim() || null,
        },
      );
      setEndingRow(null);
      await reloadOwner();
    } catch (err) {
      setEndError(
        err instanceof ApiError ? err.message : 'Unable to end ownership association.',
      );
    } finally {
      setEndingBusy(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4 rounded-lg border border-[#D7DDE5] bg-white p-6">
        {[1, 2, 3].map((idx) => (
          <div key={idx} className="h-16 animate-pulse rounded bg-[#F3F5F8]" />
        ))}
      </div>
    );
  }

  if (errorMsg || !detail) {
    return (
      <StateNotice
        tone="error"
        title="Owner record unavailable"
        description={errorMsg ?? 'Could not retrieve this owner profile.'}
        actionLabel="Back to Owners"
        onAction={() => navigate('/owners')}
      />
    );
  }

  const { owner, party } = detail;
  const selectedPropertyMeta = propertyOptions.find(
    (p) => p.propertyId === selectedPropertyId,
  );

  return (
    <div className="space-y-4">
      {/* Header Card */}
      <div className="rounded-lg border border-[#D7DDE5] bg-white p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded border border-[#D7DDE5] bg-[#FAFBFC] px-2 py-0.5 font-mono text-xs font-semibold text-[#142B4A] tabular-nums">
                {owner.ownerReference}
              </span>
              <StatusBadge label={owner.ownerStatus} tone={getOwnerStatusTone(owner.ownerStatus)} />
              <span className="rounded border border-[#D7DDE5] bg-white px-2 py-0.5 text-xs font-medium text-[#465466]">
                {owner.ownerType} · {party.partyType} Party
              </span>
              <span className="text-xs text-[#778394] tabular-nums">
                Record v{owner.version}
              </span>
            </div>

            <h1 className="text-xl font-bold tracking-tight text-[#17202A]">
              {party.displayName}
            </h1>

            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#465466]">
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#778394]" aria-hidden="true" />
                <span className="tabular-nums">{party.primaryPhone ?? 'Not recorded'}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-[#778394]" aria-hidden="true" />
                <span>{party.primaryEmail ?? 'Not recorded'}</span>
              </span>
              {party.locality || party.city ? (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#778394]" aria-hidden="true" />
                  <span>{[party.locality, party.city, party.state].filter(Boolean).join(', ')}</span>
                </span>
              ) : null}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {detail.canEdit ? (
              <Button
                variant="primary"
                size="sm"
                onClick={() => navigate(`/owners/${owner.ownerId}/edit`)}
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Edit Owner</span>
              </Button>
            ) : null}

            {detail.canManageAssociations && owner.ownerStatus === 'Active' ? (
              <Button variant="secondary" size="sm" onClick={() => void openAssociatePropertyModal()}>
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Associate Property</span>
              </Button>
            ) : null}

            {detail.canChangeStatus ? (
              <Button variant="secondary" size="sm" onClick={openStatusModal}>
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{owner.ownerStatus === 'Active' ? 'Deactivate' : 'Reactivate'}</span>
              </Button>
            ) : null}

            <Button variant="tertiary" size="sm" onClick={() => navigate('/owners')}>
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
            ? 'PostgreSQL Persistence Active (Shared Party & Ownership History)'
            : 'Stage 3 Application Preview (Non-Persistent)'
        }
        description={detail.meta.notice}
      />

      {detail.contactMasked ? (
        <StateNotice
          tone="info"
          title="Contact Masking Enforced for Administrative Oversight (SOD-001)"
          description="Personal phone numbers and email addresses are masked for System Administrators. Operational staff (Sales Manager, Operations Coordinator, Agent) manage owner contact details."
        />
      ) : null}

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Left 2 Columns: Party Profile + Current Properties + Ownership History */}
        <div className="space-y-4 lg:col-span-2">
          {/* Shared Party Identity & Contact Card */}
          <div className="rounded-lg border border-[#D7DDE5] bg-white p-5">
            <div className="flex items-center justify-between border-b border-[#E5E9F0] pb-3">
              <div className="flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-[#142B4A]" aria-hidden="true" />
                <h2 className="text-sm font-semibold text-[#17202A]">
                  Shared Party Identity &amp; Owner Role Details
                </h2>
              </div>
              <span className="font-mono text-[11px] text-[#778394]">
                Party: {party.partyId.slice(0, 13)}…
              </span>
            </div>

            <dl className="mt-4 grid gap-x-6 gap-y-3 text-xs sm:grid-cols-2 md:grid-cols-3">
              {party.partyType === 'Individual' ? (
                <>
                  <div>
                    <dt className="text-[#778394]">First / Middle / Last Name</dt>
                    <dd className="mt-0.5 font-medium text-[#17202A]">
                      {[party.firstName, party.middleName, party.lastName]
                        .filter(Boolean)
                        .join(' ') || '—'}
                    </dd>
                  </div>
                </>
              ) : (
                <div>
                  <dt className="text-[#778394]">Organization / Legal Name</dt>
                  <dd className="mt-0.5 font-medium text-[#17202A]">
                    {party.organizationName ?? party.displayName}
                  </dd>
                </div>
              )}

              <div>
                <dt className="text-[#778394]">Authorized Contact Person</dt>
                <dd className="mt-0.5 font-medium text-[#17202A]">
                  {owner.contactPersonName ?? '—'}
                </dd>
              </div>

              <div>
                <dt className="text-[#778394]">Acquisition Source / Owner Since</dt>
                <dd className="mt-0.5 font-medium text-[#17202A] tabular-nums">
                  {owner.source ?? '—'} · {owner.ownerSince ?? '—'}
                </dd>
              </div>

              <div>
                <dt className="text-[#778394]">Primary Phone</dt>
                <dd className="mt-0.5 inline-flex items-center gap-1 font-medium text-[#17202A] tabular-nums">
                  {detail.contactMasked ? (
                    <Lock className="h-3 w-3 text-[#778394]" aria-hidden="true" />
                  ) : null}
                  <span>{party.primaryPhone ?? '—'}</span>
                </dd>
              </div>

              <div>
                <dt className="text-[#778394]">Alternate Phone</dt>
                <dd className="mt-0.5 font-medium text-[#17202A] tabular-nums">
                  {party.alternatePhone ?? '—'}
                </dd>
              </div>

              <div>
                <dt className="text-[#778394]">Primary &amp; Alternate Email</dt>
                <dd className="mt-0.5 font-medium text-[#17202A]">
                  {party.primaryEmail ?? '—'}
                  {party.alternateEmail ? ` · ${party.alternateEmail}` : ''}
                </dd>
              </div>

              <div>
                <dt className="text-[#778394]">Preferred Contact</dt>
                <dd className="mt-0.5 font-medium text-[#17202A]">
                  {owner.preferredContactMethod ?? 'Any'}
                  {owner.preferredContactTime ? ` · ${owner.preferredContactTime}` : ''}
                </dd>
              </div>

              <div className="sm:col-span-2">
                <dt className="text-[#778394]">Correspondence Address</dt>
                <dd className="mt-0.5 font-medium text-[#17202A]">
                  {[
                    party.addressLine1,
                    party.addressLine2,
                    party.locality,
                    party.city,
                    party.state,
                    party.postalCode,
                    party.country,
                  ]
                    .filter(Boolean)
                    .join(', ') || 'Not recorded'}
                </dd>
              </div>
            </dl>

            {owner.communicationNotes || owner.notes ? (
              <div className="mt-4 grid gap-3 border-t border-[#E5E9F0] pt-3 text-xs sm:grid-cols-2">
                <div>
                  <p className="font-medium text-[#778394]">Communication Notes</p>
                  <p className="mt-0.5 text-[#465466]">{owner.communicationNotes ?? '—'}</p>
                </div>
                <div>
                  <p className="font-medium text-[#778394]">Internal Owner Notes</p>
                  <p className="mt-0.5 text-[#465466]">{owner.notes ?? '—'}</p>
                </div>
              </div>
            ) : null}
          </div>

          {/* Current Associated Properties */}
          <div className="rounded-lg border border-[#D7DDE5] bg-white p-5">
            <div className="flex flex-col gap-2 border-b border-[#E5E9F0] pb-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-[#142B4A]" aria-hidden="true" />
                  <h2 className="text-sm font-semibold text-[#17202A]">
                    Current Associated Properties ({detail.currentProperties.length})
                  </h2>
                </div>
                <p className="text-xs text-[#778394]">
                  Active OwnerProperty links. Ending an association preserves full history.
                </p>
              </div>

              {detail.canManageAssociations && owner.ownerStatus === 'Active' ? (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => void openAssociatePropertyModal()}
                >
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Associate Property</span>
                </Button>
              ) : null}
            </div>

            {detail.currentProperties.length === 0 ? (
              <p className="mt-3 text-xs text-[#778394]">
                No active property associations are currently linked to this owner.
              </p>
            ) : (
              <div className="mt-3 overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#D7DDE5] bg-[#FAFBFC] text-[#465466]">
                      <th className="px-3 py-2 font-semibold">Property Ref</th>
                      <th className="px-3 py-2 font-semibold">Property</th>
                      <th className="px-3 py-2 font-semibold">Role</th>
                      <th className="px-3 py-2 font-semibold">Effective From</th>
                      <th className="px-3 py-2 font-semibold">Property Status</th>
                      {detail.canManageAssociations ? (
                        <th className="px-3 py-2 text-right font-semibold">Actions</th>
                      ) : null}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E9F0]">
                    {detail.currentProperties.map((row) => (
                      <tr key={row.ownerPropertyId}>
                        <td className="px-3 py-2 font-mono">
                          <Link
                            to={`/properties/${row.propertyId}`}
                            className="font-semibold text-[#245B91] hover:underline"
                          >
                            {row.propertyReference}
                          </Link>
                        </td>
                        <td className="px-3 py-2">
                          <Link
                            to={`/properties/${row.propertyId}`}
                            className="block font-medium text-[#17202A] hover:text-[#245B91]"
                          >
                            {row.propertyTitle}
                          </Link>
                          <span className="text-[11px] text-[#778394]">
                            {row.locality}, {row.city} · {row.listingType}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-[#465466]">
                          <span className="block font-medium text-[#17202A]">
                            {row.associationType}
                          </span>
                          <span className="text-[11px] text-[#778394]">
                            {row.isPrimaryContact ? 'Primary Contact' : 'Secondary'}
                            {row.ownershipShare !== null ? ` · ${row.ownershipShare}%` : ''}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-[#465466] tabular-nums">
                          {row.effectiveFrom}
                        </td>
                        <td className="px-3 py-2">
                          <StatusBadge label={row.propertyStatus} tone="info" />
                        </td>
                        {detail.canManageAssociations ? (
                          <td className="px-3 py-2 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              {!row.isPrimaryContact ? (
                                <Button
                                  variant="tertiary"
                                  size="sm"
                                  onClick={() => void handleSetPrimaryContact(row)}
                                >
                                  <span>Set Primary</span>
                                </Button>
                              ) : null}
                              <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => {
                                  setEndingRow(row);
                                  setEndDate(new Date().toISOString().slice(0, 10));
                                  setEndNotes('');
                                  setEndError(null);
                                }}
                              >
                                <Unlink className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>End</span>
                              </Button>
                            </div>
                          </td>
                        ) : null}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Historical & Full Ownership Association Timeline */}
          <div className="rounded-lg border border-[#D7DDE5] bg-white p-5">
            <div className="flex items-center gap-2 border-b border-[#E5E9F0] pb-3">
              <History className="h-4 w-4 text-[#142B4A]" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-[#17202A]">
                Ownership Association History ({detail.ownershipHistory.length})
              </h2>
            </div>

            {detail.ownershipHistory.length === 0 ? (
              <p className="mt-3 text-xs text-[#778394]">
                No historical or active ownership associations recorded yet.
              </p>
            ) : (
              <div className="mt-3 overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#D7DDE5] bg-[#FAFBFC] text-[#465466]">
                      <th className="px-3 py-2 font-semibold">Property Ref</th>
                      <th className="px-3 py-2 font-semibold">Property Title</th>
                      <th className="px-3 py-2 font-semibold">Association</th>
                      <th className="px-3 py-2 font-semibold">Period</th>
                      <th className="px-3 py-2 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E9F0]">
                    {detail.ownershipHistory.map((item) => (
                      <tr key={item.ownerPropertyId}>
                        <td className="px-3 py-2 font-mono">
                          <Link
                            to={`/properties/${item.propertyId}`}
                            className="text-[#245B91] hover:underline"
                          >
                            {item.propertyReference}
                          </Link>
                        </td>
                        <td className="px-3 py-2">
                          <span className="block font-medium text-[#17202A]">
                            {item.propertyTitle}
                          </span>
                          {item.associationNotes ? (
                            <span className="text-[11px] text-[#778394]">
                              {item.associationNotes}
                            </span>
                          ) : null}
                        </td>
                        <td className="px-3 py-2 text-[#465466]">{item.associationType}</td>
                        <td className="px-3 py-2 text-[#465466] tabular-nums">
                          {item.effectiveFrom} → {item.effectiveTo ?? 'Present'}
                        </td>
                        <td className="px-3 py-2">
                          <StatusBadge
                            label={item.associationStatus}
                            tone={item.associationStatus === 'Active' ? 'success' : 'neutral'}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Audit Metadata, Related Modules, Activity Log, Disclaimer */}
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
                  {formatTimestamp(owner.createdAt)} · {owner.createdByName}
                </dd>
              </div>
              <div>
                <dt className="text-[#778394]">Last Modified</dt>
                <dd className="font-medium text-[#17202A]">
                  {owner.updatedAt
                    ? `${formatTimestamp(owner.updatedAt)} · ${owner.updatedByName ?? 'Staff'}`
                    : 'Not yet modified'}
                </dd>
              </div>
              <div>
                <dt className="text-[#778394]">Owner UUID</dt>
                <dd className="truncate font-mono text-[11px] text-[#465466]">{owner.ownerId}</dd>
              </div>
              <div>
                <dt className="text-[#778394]">Shared Party UUID</dt>
                <dd className="truncate font-mono text-[11px] text-[#465466]">{party.partyId}</dd>
              </div>
            </dl>
          </div>

          {/* Related Modules (Empty States — Scheduled in Later Stages) */}
          <div className="rounded-lg border border-[#D7DDE5] bg-white p-4">
            <div className="flex items-center gap-2 border-b border-[#E5E9F0] pb-2.5">
              <Building2 className="h-4 w-4 text-[#142B4A]" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-[#17202A]">
                Related Commercial Activity
              </h2>
            </div>
            <div className="mt-3 space-y-2 text-xs">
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
              <h2 className="text-sm font-semibold text-[#17202A]">Owner Activity Log</h2>
            </div>

            {detail.activityHistory.length === 0 ? (
              <p className="mt-3 text-xs text-[#778394]">No activity recorded yet.</p>
            ) : (
              <ul className="mt-3 space-y-3">
                {detail.activityHistory.map((entry) => (
                  <li key={entry.id} className="border-l-2 border-[#D7DDE5] pl-3 text-xs">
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
                PropConnect tracks operational consultancy relationships only. Ownership associations do not verify legal title, encumbrance status, or statutory KYC compliance.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Change Owner Status Modal */}
      <Modal
        open={statusModalOpen}
        title={`${targetStatus === 'Inactive' ? 'Deactivate' : 'Reactivate'} Owner — ${owner.ownerReference}`}
        subtitle={`Current status: ${owner.ownerStatus}`}
        onClose={() => setStatusModalOpen(false)}
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setStatusModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant={targetStatus === 'Inactive' ? 'danger' : 'primary'}
              size="sm"
              loading={savingStatus}
              onClick={() => void handleConfirmStatusChange()}
            >
              Confirm {targetStatus}
            </Button>
          </>
        }
      >
        <div className="space-y-3 text-xs">
          {statusError ? (
            <StateNotice tone="error" title="Status update failed" description={statusError} />
          ) : null}

          {targetStatus === 'Inactive' && detail.currentProperties.length > 0 ? (
            <StateNotice
              tone="warning"
              title={`Owner has ${detail.currentProperties.length} active property association(s)`}
              description="Deactivating this owner marks the Owner role Inactive but preserves all existing property ownership links and history without altering property availability."
            />
          ) : null}

          <div>
            <label htmlFor="owner-status-reason" className="block font-medium text-[#465466]">
              Reason / Operational Note{' '}
              {targetStatus === 'Inactive' ? <span className="text-[#C0393B]">*</span> : null}
            </label>
            <textarea
              id="owner-status-reason"
              rows={3}
              value={statusReason}
              onChange={(e) => setStatusReason(e.target.value)}
              placeholder="Explain why this owner profile is being deactivated or reactivated..."
              className="mt-1 w-full rounded-md border border-[#D7DDE5] bg-white px-3 py-2 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
            />
          </div>
        </div>
      </Modal>

      {/* Associate Property Modal */}
      <Modal
        open={assocModalOpen}
        title={`Associate Property — ${owner.ownerReference}`}
        subtitle={party.displayName}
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
              disabled={!selectedPropertyId}
              onClick={() => void handleConfirmAssociateProperty()}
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
            <label htmlFor="assoc-property" className="block font-medium text-[#465466]">
              Property <span className="text-[#C0393B]">*</span>
            </label>
            <select
              id="assoc-property"
              value={selectedPropertyId}
              onChange={(e) => setSelectedPropertyId(e.target.value)}
              className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
            >
              {propertyOptions.map((prop) => (
                <option key={prop.propertyId} value={prop.propertyId}>
                  {prop.propertyReference} — {prop.propertyTitle} ({prop.locality})
                </option>
              ))}
            </select>
            {selectedPropertyMeta?.currentPrimaryOwnerName ? (
              <p className="mt-1 text-[11px] text-[#778394]">
                Current primary owner on this property: {selectedPropertyMeta.currentPrimaryOwnerName}
              </p>
            ) : null}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="assoc-type" className="block font-medium text-[#465466]">
                Association Type
              </label>
              <select
                id="assoc-type"
                value={associationType}
                onChange={(e) => {
                  const next = e.target.value as OwnerAssociationType;
                  setAssociationType(next);
                  if (next === 'Primary Owner') {
                    setIsPrimaryContact(true);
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
              <label htmlFor="assoc-effective-from" className="block font-medium text-[#465466]">
                Effective From
              </label>
              <input
                id="assoc-effective-from"
                type="date"
                value={effectiveFrom}
                onChange={(e) => setEffectiveFrom(e.target.value)}
                className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="assoc-share" className="block font-medium text-[#465466]">
                Recorded Share % (optional)
              </label>
              <input
                id="assoc-share"
                type="number"
                min={1}
                max={100}
                value={ownershipShare}
                onChange={(e) => setOwnershipShare(e.target.value)}
                placeholder="e.g., 50"
                className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              />
            </div>

            <div className="flex flex-col justify-end gap-1.5 pb-1">
              <label className="inline-flex items-center gap-2 text-[#17202A]">
                <input
                  type="checkbox"
                  checked={isPrimaryContact}
                  onChange={(e) => setIsPrimaryContact(e.target.checked)}
                />
                <span>Mark as primary contact</span>
              </label>
              {associationType === 'Primary Owner' ? (
                <label className="inline-flex items-center gap-2 text-[#17202A]">
                  <input
                    type="checkbox"
                    checked={replaceCurrentPrimary}
                    onChange={(e) => setReplaceCurrentPrimary(e.target.checked)}
                  />
                  <span>Reassign (close prior Primary Owner as Historical)</span>
                </label>
              ) : null}
            </div>
          </div>

          <div>
            <label htmlFor="assoc-notes" className="block font-medium text-[#465466]">
              Association Notes
            </label>
            <textarea
              id="assoc-notes"
              rows={2}
              value={associationNotes}
              onChange={(e) => setAssociationNotes(e.target.value)}
              className="mt-1 w-full rounded-md border border-[#D7DDE5] bg-white px-3 py-2 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
            />
          </div>
        </div>
      </Modal>

      {/* End Association Modal */}
      <Modal
        open={Boolean(endingRow)}
        title={`End Ownership Association — ${endingRow?.propertyReference ?? ''}`}
        subtitle="Moves this active link to Historical status without deleting past ownership records."
        onClose={() => setEndingRow(null)}
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setEndingRow(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              loading={endingBusy}
              onClick={() => void handleConfirmEndAssociation()}
            >
              End &amp; Preserve History
            </Button>
          </>
        }
      >
        {endingRow ? (
          <div className="space-y-3 text-xs">
            {endError ? (
              <StateNotice tone="error" title="Could not end association" description={endError} />
            ) : null}
            <p className="text-[#465466]">
              Ending <strong>{endingRow.associationType}</strong> association for{' '}
              <strong>{endingRow.propertyTitle}</strong> (started {endingRow.effectiveFrom}).
            </p>
            <div>
              <label htmlFor="end-assoc-date" className="block font-medium text-[#465466]">
                Effective To Date
              </label>
              <input
                id="end-assoc-date"
                type="date"
                value={endDate}
                min={endingRow.effectiveFrom}
                onChange={(e) => setEndDate(e.target.value)}
                className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="end-assoc-notes" className="block font-medium text-[#465466]">
                Reason / Closure Note
              </label>
              <textarea
                id="end-assoc-notes"
                rows={2}
                value={endNotes}
                onChange={(e) => setEndNotes(e.target.value)}
                placeholder="e.g., Property mandate transferred or co-owner stepped down..."
                className="mt-1 w-full rounded-md border border-[#D7DDE5] bg-white px-3 py-2 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              />
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}

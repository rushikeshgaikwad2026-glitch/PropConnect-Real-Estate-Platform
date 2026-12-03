import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Link2,
  Lock,
  RefreshCw,
  RotateCcw,
  Save,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { StateNotice } from '../../components/ui/StateNotice';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useAuth } from '../../context/useAuth';
import { ApiError } from '../../services/apiClient';
import {
  checkDuplicateParties,
  createOwner,
  getOwnerDetails,
  updateOwner,
} from '../../services/ownerService';
import {
  getOwnerStatusTone,
  OWNER_SOURCES,
  OWNER_STATUSES,
  OWNER_TYPES,
  PARTY_TYPES,
  PREFERRED_CONTACT_METHODS,
  type DuplicatePartyCandidate,
  type OwnerDetailResponse,
  type OwnerFormPayload,
  type OwnerStatus,
  type OwnerType,
  type PartyType,
  type PreferredContactMethod,
} from '../../types/owner';

interface OwnerFormState {
  existingPartyId: string | null;
  existingPartyRoles: string[];
  proceedWithNewParty: boolean;
  ownerType: OwnerType;
  partyType: PartyType;
  ownerStatus: OwnerStatus;
  firstName: string;
  middleName: string;
  lastName: string;
  organizationName: string;
  displayName: string;
  contactPersonName: string;
  primaryPhone: string;
  alternatePhone: string;
  primaryEmail: string;
  alternateEmail: string;
  addressLine1: string;
  addressLine2: string;
  locality: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  preferredContactMethod: '' | PreferredContactMethod;
  preferredContactTime: string;
  communicationNotes: string;
  source: string;
  notes: string;
  ownerSince: string;
}

const EMPTY_FORM_STATE: OwnerFormState = {
  existingPartyId: null,
  existingPartyRoles: [],
  proceedWithNewParty: false,
  ownerType: 'Individual',
  partyType: 'Individual',
  ownerStatus: 'Active',
  firstName: '',
  middleName: '',
  lastName: '',
  organizationName: '',
  displayName: '',
  contactPersonName: '',
  primaryPhone: '',
  alternatePhone: '',
  primaryEmail: '',
  alternateEmail: '',
  addressLine1: '',
  addressLine2: '',
  locality: 'Kharadi',
  city: 'Pune',
  state: 'Maharashtra',
  postalCode: '411014',
  country: 'India',
  preferredContactMethod: 'Phone',
  preferredContactTime: '',
  communicationNotes: '',
  source: 'Direct Walk-in',
  notes: '',
  ownerSince: new Date().toISOString().slice(0, 10),
};

function detailToFormState(detail: OwnerDetailResponse): OwnerFormState {
  const { owner, party } = detail;
  return {
    existingPartyId: party.partyId,
    existingPartyRoles: party.existingRoles ?? ['Owner'],
    proceedWithNewParty: false,
    ownerType: owner.ownerType,
    partyType: party.partyType,
    ownerStatus: owner.ownerStatus,
    firstName: party.firstName ?? '',
    middleName: party.middleName ?? '',
    lastName: party.lastName ?? '',
    organizationName: party.organizationName ?? '',
    displayName: party.displayName ?? '',
    contactPersonName: owner.contactPersonName ?? '',
    primaryPhone: party.primaryPhone ?? '',
    alternatePhone: party.alternatePhone ?? '',
    primaryEmail: party.primaryEmail ?? '',
    alternateEmail: party.alternateEmail ?? '',
    addressLine1: party.addressLine1 ?? '',
    addressLine2: party.addressLine2 ?? '',
    locality: party.locality ?? '',
    city: party.city ?? '',
    state: party.state ?? '',
    postalCode: party.postalCode ?? '',
    country: party.country || 'India',
    preferredContactMethod: owner.preferredContactMethod ?? '',
    preferredContactTime: owner.preferredContactTime ?? '',
    communicationNotes: owner.communicationNotes ?? '',
    source: owner.source ?? '',
    notes: owner.notes ?? '',
    ownerSince: owner.ownerSince ?? new Date().toISOString().slice(0, 10),
  };
}

export function OwnerFormPage({ mode }: { mode: 'create' | 'edit' }) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { token, hasPermission } = useAuth();

  const [form, setForm] = useState<OwnerFormState>(EMPTY_FORM_STATE);
  const [initialSnapshot, setInitialSnapshot] = useState<OwnerFormState>(EMPTY_FORM_STATE);
  const [existingDetail, setExistingDetail] = useState<OwnerDetailResponse | null>(null);

  const [loading, setLoading] = useState<boolean>(mode === 'edit');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [checkingDuplicates, setCheckingDuplicates] = useState<boolean>(false);
  const [duplicateCandidates, setDuplicateCandidates] = useState<DuplicatePartyCandidate[]>([]);
  const [concurrencyConflict, setConcurrencyConflict] = useState<boolean>(false);
  const [bannerError, setBannerError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const canChangeStatus = hasPermission('owner.status.change');

  const loadEditRecord = useCallback(async () => {
    if (!token || mode !== 'edit' || !id) return;
    setLoading(true);
    setBannerError(null);
    setConcurrencyConflict(false);
    try {
      const detail = await getOwnerDetails(token, id);
      if (!detail.canEdit) {
        setBannerError(
          'Access denied. Real Estate Agents may only edit owner profiles they registered; contact a Sales Manager or Operations Coordinator.',
        );
      }
      const hydrated = detailToFormState(detail);
      setExistingDetail(detail);
      setForm(hydrated);
      setInitialSnapshot(hydrated);
    } catch (err) {
      setBannerError(
        err instanceof ApiError ? err.message : 'Unable to load owner record for editing.',
      );
    } finally {
      setLoading(false);
    }
  }, [token, mode, id]);

  useEffect(() => {
    if (!token || mode !== 'edit' || !id) return;
    let cancelled = false;
    getOwnerDetails(token, id)
      .then((detail) => {
        if (cancelled) return;
        if (!detail.canEdit) {
          setBannerError(
            'Access denied. Real Estate Agents may only edit owner profiles they registered; contact a Sales Manager or Operations Coordinator.',
          );
        } else {
          setBannerError(null);
        }
        const hydrated = detailToFormState(detail);
        setExistingDetail(detail);
        setForm(hydrated);
        setInitialSnapshot(hydrated);
        setConcurrencyConflict(false);
      })
      .catch((err) => {
        if (!cancelled) {
          setBannerError(
            err instanceof ApiError ? err.message : 'Unable to load owner record for editing.',
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [token, mode, id]);

  const setField = <K extends keyof OwnerFormState>(key: K, value: OwnerFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleOwnerTypeChange = (nextOwnerType: OwnerType) => {
    setForm((prev) => {
      const nextPartyType: PartyType =
        nextOwnerType === 'Organization'
          ? 'Organization'
          : nextOwnerType === 'Individual' || nextOwnerType === 'Joint'
            ? 'Individual'
            : prev.partyType;
      return {
        ...prev,
        ownerType: nextOwnerType,
        partyType: nextPartyType,
      };
    });
  };

  const runDuplicateCheck = async () => {
    if (!token || mode !== 'create' || form.existingPartyId) return;
    const hasSignal =
      form.primaryPhone.trim().length >= 7 ||
      form.primaryEmail.trim().length >= 5 ||
      form.firstName.trim().length >= 2 ||
      form.organizationName.trim().length >= 3;
    if (!hasSignal) return;

    setCheckingDuplicates(true);
    try {
      const res = await checkDuplicateParties(token, {
        displayName: form.displayName,
        firstName: form.firstName,
        lastName: form.lastName,
        organizationName: form.organizationName,
        primaryPhone: form.primaryPhone,
        primaryEmail: form.primaryEmail,
      });
      setDuplicateCandidates(res.candidates);
    } catch {
      // ignore background duplicate hint failures; server POST still enforces full check
    } finally {
      setCheckingDuplicates(false);
    }
  };

  const handleLinkExistingParty = (candidate: DuplicatePartyCandidate) => {
    const tokens = candidate.displayName.replace(/\s*\(Demo Party\)\s*/i, '').trim().split(/\s+/);
    setForm((prev) => ({
      ...prev,
      existingPartyId: candidate.partyId,
      existingPartyRoles: candidate.existingRoles,
      proceedWithNewParty: false,
      partyType: candidate.partyType,
      ownerType:
        candidate.partyType === 'Organization'
          ? 'Organization'
          : prev.ownerType === 'Organization'
            ? 'Individual'
            : prev.ownerType,
      displayName: candidate.displayName,
      firstName:
        candidate.partyType === 'Individual' ? (prev.firstName || tokens[0] || '') : '',
      lastName:
        candidate.partyType === 'Individual'
          ? prev.lastName || tokens.slice(1).join(' ') || ''
          : '',
      organizationName:
        candidate.partyType === 'Organization'
          ? prev.organizationName || candidate.displayName
          : '',
      primaryPhone: candidate.primaryPhone ?? prev.primaryPhone,
      primaryEmail: candidate.primaryEmail ?? prev.primaryEmail,
      locality: candidate.locality ?? prev.locality,
      city: candidate.city ?? prev.city,
      source: prev.source || 'Existing Customer',
    }));
    setBannerError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;

    setSubmitting(true);
    setBannerError(null);
    setFieldErrors({});
    setConcurrencyConflict(false);

    const computedDisplayName =
      form.displayName.trim() ||
      (form.partyType === 'Organization'
        ? form.organizationName.trim()
        : [form.firstName.trim(), form.middleName.trim(), form.lastName.trim()]
            .filter(Boolean)
            .join(' '));

    const payload: OwnerFormPayload = {
      ...(mode === 'create'
        ? {
            existingPartyId: form.existingPartyId ?? undefined,
            proceedWithNewParty: form.proceedWithNewParty,
            ownerSince: form.ownerSince.trim() || undefined,
          }
        : {
            version: existingDetail?.owner.version,
          }),
      partyType: form.partyType,
      ownerType: form.ownerType,
      ownerStatus: form.ownerStatus,
      firstName: form.partyType === 'Individual' ? form.firstName.trim() || null : null,
      middleName: form.partyType === 'Individual' ? form.middleName.trim() || null : null,
      lastName: form.partyType === 'Individual' ? form.lastName.trim() || null : null,
      organizationName:
        form.partyType === 'Organization' ? form.organizationName.trim() || null : null,
      displayName: computedDisplayName || null,
      contactPersonName: form.contactPersonName.trim() || null,
      primaryPhone: form.primaryPhone.trim(),
      alternatePhone: form.alternatePhone.trim() || null,
      primaryEmail: form.primaryEmail.trim() || null,
      alternateEmail: form.alternateEmail.trim() || null,
      addressLine1: form.addressLine1.trim() || null,
      addressLine2: form.addressLine2.trim() || null,
      locality: form.locality.trim() || null,
      city: form.city.trim() || null,
      state: form.state.trim() || null,
      postalCode: form.postalCode.trim() || null,
      country: form.country.trim() || 'India',
      preferredContactMethod: form.preferredContactMethod || null,
      preferredContactTime: form.preferredContactTime.trim() || null,
      communicationNotes: form.communicationNotes.trim() || null,
      source: form.source.trim() || null,
      notes: form.notes.trim() || null,
    };

    try {
      const saved =
        mode === 'create'
          ? await createOwner(token, payload)
          : await updateOwner(token, id!, payload);
      navigate(`/owners/${saved.owner.ownerId}`);
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.code === 'ERR-004' && Array.isArray(err.details?.potentialMatches)) {
          setDuplicateCandidates(err.details.potentialMatches as DuplicatePartyCandidate[]);
        }
        if (err.status === 409 && err.code === 'ERR-007') {
          setConcurrencyConflict(true);
        }
        if (err.details?.fieldErrors && typeof err.details.fieldErrors === 'object') {
          setFieldErrors(err.details.fieldErrors as Record<string, string>);
        }
        setBannerError(err.message);
      } else {
        setBannerError('Unable to save owner record. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4 rounded-lg border border-[#D7DDE5] bg-white p-6">
        {[1, 2, 3].map((n) => (
          <div key={n} className="h-14 animate-pulse rounded bg-[#F3F5F8]" />
        ))}
      </div>
    );
  }

  const hasNonOwnerDuplicateOnly =
    duplicateCandidates.length > 0 && duplicateCandidates.every((c) => !c.existingOwnerId);

  return (
    <div className="space-y-4">
      {/* Page Header */}
      <div className="flex flex-col gap-3 rounded-lg border border-[#D7DDE5] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <UserCheck className="h-5 w-5 text-[#142B4A]" aria-hidden="true" />
            <h1 className="text-xl font-bold tracking-tight text-[#17202A]">
              {mode === 'create' ? 'Register Owner / Seller (SCR-017)' : 'Edit Owner Profile (SCR-019)'}
            </h1>
            {mode === 'edit' && existingDetail ? (
              <StatusBadge
                label={existingDetail.owner.ownerStatus}
                tone={getOwnerStatusTone(existingDetail.owner.ownerStatus)}
              />
            ) : null}
          </div>
          <p className="mt-1 text-xs text-[#465466]">
            {mode === 'create'
              ? 'Creates an Owner business role linked to a shared Party identity. Duplicate phone, email, or name matches are checked before saving.'
              : 'Updates the Owner role and shared Party identity in-place while preserving immutable IDs and all property ownership history.'}
          </p>
        </div>

        <Button
          variant="tertiary"
          size="sm"
          onClick={() =>
            navigate(mode === 'edit' && id ? `/owners/${id}` : '/owners')
          }
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{mode === 'edit' ? 'Back to Details' : 'Back to Owners'}</span>
        </Button>
      </div>

      {/* Immutable Identity Strip on Edit */}
      {mode === 'edit' && existingDetail ? (
        <div className="flex flex-wrap items-center gap-4 rounded-lg border border-[#D7DDE5] bg-[#FAFBFC] px-4 py-3 text-xs">
          <div className="flex items-center gap-1.5 text-[#465466]">
            <Lock className="h-3.5 w-3.5 text-[#142B4A]" aria-hidden="true" />
            <span>Owner Ref:</span>
            <span className="font-mono font-semibold text-[#142B4A]">
              {existingDetail.owner.ownerReference}
            </span>
          </div>
          <div className="text-[#465466]">
            Shared Party UUID:{' '}
            <span className="font-mono text-[#17202A]">{existingDetail.party.partyId}</span>
          </div>
          <div className="text-[#465466] tabular-nums">
            Version: <span className="font-semibold text-[#17202A]">v{existingDetail.owner.version}</span>
          </div>
        </div>
      ) : null}

      {concurrencyConflict ? (
        <StateNotice
          tone="error"
          title="Concurrency Conflict Detected (ERR-007)"
          description="Another staff member modified this owner record while you were editing. Reload the latest version before applying your changes."
          actionLabel="Reload Latest Record"
          onAction={() => void loadEditRecord()}
        />
      ) : bannerError ? (
        <StateNotice tone="error" title="Unable to save owner" description={bannerError} />
      ) : null}

      {/* Selected Existing Party Banner (DMD-001 Scenario 3) */}
      {mode === 'create' && form.existingPartyId ? (
        <StateNotice
          tone="info"
          title="Linking Owner Role to Existing Shared Party (No Identity Duplication)"
          description={`New Owner role will attach to existing Party (${form.existingPartyId})${
            form.existingPartyRoles.length > 0
              ? ` — currently holding role(s): ${form.existingPartyRoles.join(', ')}`
              : ''
          }. Updating contact or address fields below updates the single shared Party record.`}
          actionLabel="Detach & Create Separate Party"
          onAction={() =>
            setForm((prev) => ({
              ...prev,
              existingPartyId: null,
              existingPartyRoles: [],
            }))
          }
        />
      ) : null}

      {/* Duplicate Party Detection Review Panel (UXD-037) */}
      {mode === 'create' && !form.existingPartyId && duplicateCandidates.length > 0 ? (
        <div className="rounded-lg border border-[#F6DB9B] bg-[#FFF8E6] p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#A96808]" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-semibold text-[#17202A]">
                  Potential Duplicate Party Match Detected ({duplicateCandidates.length})
                </h2>
                <p className="mt-0.5 text-xs text-[#465466]">
                  Review existing identity records below to avoid duplicate people/organizations
                  (DMD-001). Reuse an existing non-owner Party or open an existing Owner profile.
                </p>
              </div>
            </div>

            {hasNonOwnerDuplicateOnly || duplicateCandidates.length > 0 ? (
              <label className="inline-flex cursor-pointer items-center gap-2 rounded border border-[#E5D39E] bg-white px-3 py-1.5 text-xs font-medium text-[#17202A]">
                <input
                  type="checkbox"
                  checked={form.proceedWithNewParty}
                  onChange={(e) => setField('proceedWithNewParty', e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-[#D7DDE5] text-[#245B91]"
                />
                <span>Confirm distinct entity &amp; create new Party</span>
              </label>
            ) : null}
          </div>

          <div className="mt-3 grid gap-2.5 md:grid-cols-2">
            {duplicateCandidates.map((cand) => (
              <div
                key={cand.partyId}
                className="flex flex-col justify-between gap-2 rounded-md border border-[#E5D39E] bg-white p-3 text-xs"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-[#17202A]">{cand.displayName}</span>
                    <span className="rounded border border-[#D7DDE5] bg-[#FAFBFC] px-1.5 py-0.5 text-[11px] font-medium text-[#465466]">
                      {cand.partyType}
                    </span>
                  </div>
                  <p className="mt-1 text-[#465466]">
                    {cand.primaryPhone ?? 'No phone'} · {cand.primaryEmail ?? 'No email'}
                  </p>
                  <p className="mt-0.5 text-[#778394]">
                    Roles: {cand.existingRoles.length > 0 ? cand.existingRoles.join(', ') : 'Party Only'} ·{' '}
                    Matched on: {cand.matchReasons.join(', ')}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {cand.existingOwnerId ? (
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => navigate(`/owners/${cand.existingOwnerId}`)}
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open {cand.existingOwnerReference ?? 'Existing Owner'}</span>
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      variant="primary"
                      size="sm"
                      onClick={() => handleLinkExistingParty(cand)}
                    >
                      <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reuse Existing Party (Add Owner Role)</span>
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Section 1: Owner Classification */}
        <section className="rounded-lg border border-[#D7DDE5] bg-white p-5">
          <h2 className="border-b border-[#E5E9F0] pb-2.5 text-sm font-semibold text-[#17202A]">
            1. Owner Role Classification
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="ownerType" className="block text-xs font-medium text-[#465466]">
                Owner Type <span className="text-[#C0393B]">*</span>
              </label>
              <select
                id="ownerType"
                value={form.ownerType}
                onChange={(e) => handleOwnerTypeChange(e.target.value as OwnerType)}
                className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              >
                {OWNER_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              {fieldErrors.ownerType ? (
                <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.ownerType}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="partyType" className="block text-xs font-medium text-[#465466]">
                Shared Party Identity Type <span className="text-[#C0393B]">*</span>
              </label>
              <select
                id="partyType"
                value={form.partyType}
                disabled={form.ownerType !== 'Representative'}
                onChange={(e) => setField('partyType', e.target.value as PartyType)}
                className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] disabled:bg-[#F3F5F8] disabled:text-[#465466] focus:border-[#245B91] focus:outline-none"
              >
                {PARTY_TYPES.map((pt) => (
                  <option key={pt} value={pt}>
                    {pt}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-[11px] text-[#778394]">
                {form.ownerType === 'Representative'
                  ? 'Representatives may represent an Individual or Organization Party.'
                  : 'Automatically aligned with Owner Type.'}
              </p>
            </div>

            <div>
              <label htmlFor="ownerStatus" className="block text-xs font-medium text-[#465466]">
                Owner Status
              </label>
              <select
                id="ownerStatus"
                value={form.ownerStatus}
                disabled={mode === 'edit' && !canChangeStatus}
                onChange={(e) => setField('ownerStatus', e.target.value as OwnerStatus)}
                className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] disabled:bg-[#F3F5F8] disabled:text-[#465466] focus:border-[#245B91] focus:outline-none"
              >
                {OWNER_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
              {mode === 'edit' && !canChangeStatus ? (
                <p className="mt-1 text-[11px] text-[#778394]">
                  Status changes require Sales Manager or Operations Coordinator.
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="source" className="block text-xs font-medium text-[#465466]">
                Acquisition Source
              </label>
              <select
                id="source"
                value={form.source}
                onChange={(e) => setField('source', e.target.value)}
                className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              >
                <option value="">Select source...</option>
                {OWNER_SOURCES.map((src) => (
                  <option key={src} value={src}>
                    {src}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Section 2: Shared Party Identity */}
        <section className="rounded-lg border border-[#D7DDE5] bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E9F0] pb-2.5">
            <h2 className="text-sm font-semibold text-[#17202A]">
              2. Shared Party Identity Details
            </h2>
            {mode === 'create' && !form.existingPartyId ? (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                loading={checkingDuplicates}
                onClick={() => void runDuplicateCheck()}
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Check Duplicate Party</span>
              </Button>
            ) : null}
          </div>

          {form.partyType === 'Individual' ? (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label htmlFor="firstName" className="block text-xs font-medium text-[#465466]">
                  First Name <span className="text-[#C0393B]">*</span>
                </label>
                <input
                  id="firstName"
                  type="text"
                  value={form.firstName}
                  onChange={(e) => setField('firstName', e.target.value)}
                  onBlur={() => void runDuplicateCheck()}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
                {fieldErrors.firstName ? (
                  <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.firstName}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="middleName" className="block text-xs font-medium text-[#465466]">
                  Middle Name
                </label>
                <input
                  id="middleName"
                  type="text"
                  value={form.middleName}
                  onChange={(e) => setField('middleName', e.target.value)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="lastName" className="block text-xs font-medium text-[#465466]">
                  Last Name <span className="text-[#C0393B]">*</span>
                </label>
                <input
                  id="lastName"
                  type="text"
                  value={form.lastName}
                  onChange={(e) => setField('lastName', e.target.value)}
                  onBlur={() => void runDuplicateCheck()}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
                {fieldErrors.lastName ? (
                  <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.lastName}</p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="displayName" className="block text-xs font-medium text-[#465466]">
                  Display Name (optional — auto-derived from name if blank)
                </label>
                <input
                  id="displayName"
                  type="text"
                  value={form.displayName}
                  onChange={(e) => setField('displayName', e.target.value)}
                  placeholder="e.g., Suresh Kulkarni"
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
                {fieldErrors.displayName ? (
                  <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.displayName}</p>
                ) : null}
              </div>

              {form.ownerType === 'Representative' ? (
                <div>
                  <label htmlFor="contactPersonName" className="block text-xs font-medium text-[#465466]">
                    Represented Owner / Principal Name
                  </label>
                  <input
                    id="contactPersonName"
                    type="text"
                    value={form.contactPersonName}
                    onChange={(e) => setField('contactPersonName', e.target.value)}
                    className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                  />
                </div>
              ) : null}
            </div>
          ) : (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="sm:col-span-2">
                <label htmlFor="organizationName" className="block text-xs font-medium text-[#465466]">
                  Organization / Legal Entity Name <span className="text-[#C0393B]">*</span>
                </label>
                <input
                  id="organizationName"
                  type="text"
                  value={form.organizationName}
                  onChange={(e) => setField('organizationName', e.target.value)}
                  onBlur={() => void runDuplicateCheck()}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
                {fieldErrors.organizationName ? (
                  <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.organizationName}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="contactPersonName" className="block text-xs font-medium text-[#465466]">
                  Authorized Contact Person
                </label>
                <input
                  id="contactPersonName"
                  type="text"
                  value={form.contactPersonName}
                  onChange={(e) => setField('contactPersonName', e.target.value)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="displayName" className="block text-xs font-medium text-[#465466]">
                  Display Name (optional — defaults to Organization Name)
                </label>
                <input
                  id="displayName"
                  type="text"
                  value={form.displayName}
                  onChange={(e) => setField('displayName', e.target.value)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
              </div>
            </div>
          )}
        </section>

        {/* Section 3: Contact Information */}
        <section className="rounded-lg border border-[#D7DDE5] bg-white p-5">
          <h2 className="border-b border-[#E5E9F0] pb-2.5 text-sm font-semibold text-[#17202A]">
            3. Contact Information (Stored on Shared Party)
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="primaryPhone" className="block text-xs font-medium text-[#465466]">
                Primary Contact Number <span className="text-[#C0393B]">*</span>
              </label>
              <input
                id="primaryPhone"
                type="text"
                value={form.primaryPhone}
                onChange={(e) => setField('primaryPhone', e.target.value)}
                onBlur={() => void runDuplicateCheck()}
                placeholder="+91 98230 12345"
                className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              />
              {fieldErrors.primaryPhone ? (
                <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.primaryPhone}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="alternatePhone" className="block text-xs font-medium text-[#465466]">
                Alternate Contact Number
              </label>
              <input
                id="alternatePhone"
                type="text"
                value={form.alternatePhone}
                onChange={(e) => setField('alternatePhone', e.target.value)}
                className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              />
              {fieldErrors.alternatePhone ? (
                <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.alternatePhone}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="primaryEmail" className="block text-xs font-medium text-[#465466]">
                Primary Email
              </label>
              <input
                id="primaryEmail"
                type="email"
                value={form.primaryEmail}
                onChange={(e) => setField('primaryEmail', e.target.value)}
                onBlur={() => void runDuplicateCheck()}
                placeholder="owner@example.invalid"
                className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              />
              {fieldErrors.primaryEmail ? (
                <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.primaryEmail}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="alternateEmail" className="block text-xs font-medium text-[#465466]">
                Alternate Email
              </label>
              <input
                id="alternateEmail"
                type="email"
                value={form.alternateEmail}
                onChange={(e) => setField('alternateEmail', e.target.value)}
                className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              />
              {fieldErrors.alternateEmail ? (
                <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.alternateEmail}</p>
              ) : null}
            </div>
          </div>
        </section>

        {/* Section 4: Address Information */}
        <section className="rounded-lg border border-[#D7DDE5] bg-white p-5">
          <h2 className="border-b border-[#E5E9F0] pb-2.5 text-sm font-semibold text-[#17202A]">
            4. Correspondence Address
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="sm:col-span-2">
              <label htmlFor="addressLine1" className="block text-xs font-medium text-[#465466]">
                Address Line 1
              </label>
              <input
                id="addressLine1"
                type="text"
                value={form.addressLine1}
                onChange={(e) => setField('addressLine1', e.target.value)}
                className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="addressLine2" className="block text-xs font-medium text-[#465466]">
                Address Line 2
              </label>
              <input
                id="addressLine2"
                type="text"
                value={form.addressLine2}
                onChange={(e) => setField('addressLine2', e.target.value)}
                className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="locality" className="block text-xs font-medium text-[#465466]">
                Locality / Area
              </label>
              <input
                id="locality"
                type="text"
                value={form.locality}
                onChange={(e) => setField('locality', e.target.value)}
                className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="city" className="block text-xs font-medium text-[#465466]">
                City
              </label>
              <input
                id="city"
                type="text"
                value={form.city}
                onChange={(e) => setField('city', e.target.value)}
                className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="state" className="block text-xs font-medium text-[#465466]">
                State
              </label>
              <input
                id="state"
                type="text"
                value={form.state}
                onChange={(e) => setField('state', e.target.value)}
                className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="postalCode" className="block text-xs font-medium text-[#465466]">
                Postal / PIN Code
              </label>
              <input
                id="postalCode"
                type="text"
                value={form.postalCode}
                onChange={(e) => setField('postalCode', e.target.value)}
                className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              />
              {fieldErrors.postalCode ? (
                <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.postalCode}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="country" className="block text-xs font-medium text-[#465466]">
                Country
              </label>
              <input
                id="country"
                type="text"
                value={form.country}
                onChange={(e) => setField('country', e.target.value)}
                className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Section 5: Communication Preferences & Notes */}
        <section className="rounded-lg border border-[#D7DDE5] bg-white p-5">
          <h2 className="border-b border-[#E5E9F0] pb-2.5 text-sm font-semibold text-[#17202A]">
            5. Communication Preferences &amp; Operational Notes
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label
                htmlFor="preferredContactMethod"
                className="block text-xs font-medium text-[#465466]"
              >
                Preferred Contact Method
              </label>
              <select
                id="preferredContactMethod"
                value={form.preferredContactMethod}
                onChange={(e) =>
                  setField(
                    'preferredContactMethod',
                    e.target.value as '' | PreferredContactMethod,
                  )
                }
                className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              >
                <option value="">Not specified</option>
                {PREFERRED_CONTACT_METHODS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="preferredContactTime" className="block text-xs font-medium text-[#465466]">
                Preferred Contact Window
              </label>
              <input
                id="preferredContactTime"
                type="text"
                value={form.preferredContactTime}
                onChange={(e) => setField('preferredContactTime', e.target.value)}
                placeholder="e.g., Weekdays 10:00 AM - 6:00 PM"
                className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              />
            </div>

            {mode === 'create' ? (
              <div>
                <label htmlFor="ownerSince" className="block text-xs font-medium text-[#465466]">
                  Owner Since
                </label>
                <input
                  id="ownerSince"
                  type="date"
                  value={form.ownerSince}
                  onChange={(e) => setField('ownerSince', e.target.value)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
              </div>
            ) : null}

            <div className="sm:col-span-2 lg:col-span-3">
              <label htmlFor="communicationNotes" className="block text-xs font-medium text-[#465466]">
                Communication Preferences / Mandate Coordination Notes
              </label>
              <textarea
                id="communicationNotes"
                rows={2}
                value={form.communicationNotes}
                onChange={(e) => setField('communicationNotes', e.target.value)}
                className="mt-1 w-full rounded-md border border-[#D7DDE5] bg-white px-3 py-2 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label htmlFor="notes" className="block text-xs font-medium text-[#465466]">
                Internal Consultancy Notes
              </label>
              <textarea
                id="notes"
                rows={2}
                value={form.notes}
                onChange={(e) => setField('notes', e.target.value)}
                className="mt-1 w-full rounded-md border border-[#D7DDE5] bg-white px-3 py-2 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Disclaimer + Actions */}
        <div className="flex flex-col gap-3 rounded-lg border border-[#D7DDE5] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2 text-[11px] text-[#465466]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#245B91]" aria-hidden="true" />
            <span>
              Consultancy contact &amp; mandate record only — PropConnect does not verify legal title or statutory KYC documents.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {mode === 'edit' ? (
              <Button
                type="button"
                variant="tertiary"
                size="sm"
                onClick={() => {
                  setForm(initialSnapshot);
                  setFieldErrors({});
                  setBannerError(null);
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Changes</span>
              </Button>
            ) : null}

            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => navigate(mode === 'edit' && id ? `/owners/${id}` : '/owners')}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              variant="primary"
              size="md"
              loading={submitting}
              disabled={mode === 'edit' && Boolean(existingDetail && !existingDetail.canEdit)}
            >
              {form.existingPartyId && mode === 'create' ? (
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Save className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {mode === 'create'
                  ? form.existingPartyId
                    ? 'Link Owner Role to Party'
                    : 'Register Owner'
                  : 'Save Owner Changes'}
              </span>
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}

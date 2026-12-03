import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  Lock,
  RefreshCw,
  RotateCcw,
  Save,
  UserCheck,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { StateNotice } from '../../components/ui/StateNotice';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useAuth } from '../../context/useAuth';
import { ApiError } from '../../services/apiClient';
import {
  createProperty,
  getPropertyDetails,
  lookupOwners,
  updateProperty,
} from '../../services/propertyService';
import {
  AREA_UNITS,
  COMMON_AMENITIES,
  FURNISHING_STATUSES,
  getPropertyStatusTone,
  LISTING_TYPES,
  OWNER_ASSOCIATION_TYPES,
  PROPERTY_TYPES,
  type AreaUnit,
  type FurnishingStatus,
  type ListingType,
  type OwnerAssociationType,
  type OwnerSummaryRecord,
  type PropertyDetailResponse,
  type PropertyFormPayload,
  type PropertyType,
} from '../../types/property';

interface PropertyFormState {
  propertyTitle: string;
  propertyType: PropertyType;
  listingType: ListingType;
  propertyStatus: 'Draft' | 'Available';
  description: string;
  addressLine1: string;
  addressLine2: string;
  locality: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  landmark: string;
  builtUpArea: string;
  carpetArea: string;
  areaUnit: AreaUnit;
  bedroomCount: string;
  bathroomCount: string;
  balconyCount: string;
  floorNumber: string;
  totalFloors: string;
  furnishingStatus: '' | FurnishingStatus;
  parkingDetails: string;
  amenities: string[];
  possessionStatus: string;
  facing: string;
  ageOfProperty: string;
  salePrice: string;
  monthlyRent: string;
  securityDeposit: string;
  currencyCode: string;
  isPriceNegotiable: boolean;
  ownerId: string;
  associationType: OwnerAssociationType;
  ownershipShare: string;
  associationNotes: string;
  sourceNotes: string;
}

const EMPTY_FORM_STATE: PropertyFormState = {
  propertyTitle: '',
  propertyType: 'Apartment',
  listingType: 'Sale',
  propertyStatus: 'Available',
  description: '',
  addressLine1: '',
  addressLine2: '',
  locality: 'Kharadi',
  city: 'Pune',
  state: 'Maharashtra',
  postalCode: '411014',
  country: 'India',
  landmark: '',
  builtUpArea: '',
  carpetArea: '',
  areaUnit: 'sq.ft',
  bedroomCount: '',
  bathroomCount: '',
  balconyCount: '',
  floorNumber: '',
  totalFloors: '',
  furnishingStatus: '',
  parkingDetails: '',
  amenities: [],
  possessionStatus: '',
  facing: '',
  ageOfProperty: '',
  salePrice: '',
  monthlyRent: '',
  securityDeposit: '',
  currencyCode: 'INR',
  isPriceNegotiable: false,
  ownerId: '',
  associationType: 'Primary Owner',
  ownershipShare: '100',
  associationNotes: '',
  sourceNotes: '',
};

function detailToFormState(detail: PropertyDetailResponse): PropertyFormState {
  const p = detail.property;
  const owner = detail.currentOwner;
  return {
    propertyTitle: p.propertyTitle,
    propertyType: p.propertyType,
    listingType: p.listingType,
    propertyStatus: p.propertyStatus === 'Draft' ? 'Draft' : 'Available',
    description: p.description ?? '',
    addressLine1: p.addressLine1,
    addressLine2: p.addressLine2 ?? '',
    locality: p.locality,
    city: p.city,
    state: p.state,
    postalCode: p.postalCode,
    country: p.country,
    landmark: p.landmark ?? '',
    builtUpArea: p.builtUpArea !== null ? String(p.builtUpArea) : '',
    carpetArea: p.carpetArea !== null ? String(p.carpetArea) : '',
    areaUnit: p.areaUnit ?? 'sq.ft',
    bedroomCount: p.bedroomCount !== null ? String(p.bedroomCount) : '',
    bathroomCount: p.bathroomCount !== null ? String(p.bathroomCount) : '',
    balconyCount: p.balconyCount !== null ? String(p.balconyCount) : '',
    floorNumber: p.floorNumber !== null ? String(p.floorNumber) : '',
    totalFloors: p.totalFloors !== null ? String(p.totalFloors) : '',
    furnishingStatus: p.furnishingStatus ?? '',
    parkingDetails: p.parkingDetails ?? '',
    amenities: [...p.amenities],
    possessionStatus: p.possessionStatus ?? '',
    facing: p.facing ?? '',
    ageOfProperty: p.ageOfProperty ?? '',
    salePrice: p.salePrice !== null ? String(p.salePrice) : '',
    monthlyRent: p.monthlyRent !== null ? String(p.monthlyRent) : '',
    securityDeposit: p.securityDeposit !== null ? String(p.securityDeposit) : '',
    currencyCode: p.currencyCode || 'INR',
    isPriceNegotiable: p.isPriceNegotiable,
    ownerId: owner?.ownerId ?? '',
    associationType:
      owner && owner.associationType !== 'Previous Owner'
        ? owner.associationType
        : 'Primary Owner',
    ownershipShare: owner?.ownershipShare !== null && owner?.ownershipShare !== undefined
      ? String(owner.ownershipShare)
      : '100',
    associationNotes: owner?.associationNotes ?? '',
    sourceNotes: p.sourceNotes ?? '',
  };
}

function toNullableNumber(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : null;
}

export function PropertyFormPage({ mode }: { mode: 'create' | 'edit' }) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { token } = useAuth();

  const [form, setForm] = useState<PropertyFormState>(EMPTY_FORM_STATE);
  const [initialSnapshot, setInitialSnapshot] = useState<PropertyFormState>(EMPTY_FORM_STATE);
  const [existingDetail, setExistingDetail] = useState<PropertyDetailResponse | null>(null);
  const [owners, setOwners] = useState<OwnerSummaryRecord[]>([]);
  const [simulateEmptyOwners, setSimulateEmptyOwners] = useState<boolean>(false);
  const [emptyOwnerGuidance, setEmptyOwnerGuidance] = useState<string | null>(null);
  const [customAmenity, setCustomAmenity] = useState<string>('');

  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [concurrencyConflict, setConcurrencyConflict] = useState<boolean>(false);
  const [bannerError, setBannerError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const loadFormContext = useCallback(
    async (emptyOverride = false) => {
      if (!token) return;
      setLoading(true);
      setBannerError(null);
      setConcurrencyConflict(false);
      try {
        const ownerRes = await lookupOwners(token, { simulateEmpty: emptyOverride });
        setOwners(ownerRes.owners);
        setEmptyOwnerGuidance(ownerRes.emptyGuidance);

        if (mode === 'edit' && id) {
          const detail = await getPropertyDetails(token, id);
          const hydrated = detailToFormState(detail);
          setExistingDetail(detail);
          setForm(hydrated);
          setInitialSnapshot(hydrated);
        } else {
          setExistingDetail(null);
          setForm((prev) => ({
            ...prev,
            ownerId:
              prev.ownerId && ownerRes.owners.some((o) => o.ownerId === prev.ownerId)
                ? prev.ownerId
                : '',
          }));
        }
      } catch (err) {
        setBannerError(
          err instanceof ApiError
            ? err.message
            : 'Unable to load property form details. Please retry.',
        );
      } finally {
        setLoading(false);
      }
    },
    [token, mode, id],
  );

  useEffect(() => {
    if (!token) return;
    let cancelled = false;

    const runInitial = async () => {
      try {
        const ownerRes = await lookupOwners(token, { simulateEmpty: false });
        if (cancelled) return;
        setOwners(ownerRes.owners);
        setEmptyOwnerGuidance(ownerRes.emptyGuidance);

        if (mode === 'edit' && id) {
          const detail = await getPropertyDetails(token, id);
          if (cancelled) return;
          const hydrated = detailToFormState(detail);
          setExistingDetail(detail);
          setForm(hydrated);
          setInitialSnapshot(hydrated);
        }
      } catch (err) {
        if (!cancelled) {
          setBannerError(
            err instanceof ApiError
              ? err.message
              : 'Unable to load property form details. Please retry.',
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void runInitial();
    return () => {
      cancelled = true;
    };
  }, [token, mode, id]);

  const handleToggleEmptyOwnerPreview = async () => {
    if (!token) return;
    const nextEmpty = !simulateEmptyOwners;
    setSimulateEmptyOwners(nextEmpty);
    const ownerRes = await lookupOwners(token, { simulateEmpty: nextEmpty });
    setOwners(ownerRes.owners);
    setEmptyOwnerGuidance(ownerRes.emptyGuidance);
    if (nextEmpty) {
      setForm((prev) => ({ ...prev, ownerId: '' }));
    }
  };

  const updateField = <K extends keyof PropertyFormState>(
    key: K,
    value: PropertyFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
  };

  const handleListingTypeChange = (nextType: ListingType) => {
    setForm((prev) => ({
      ...prev,
      listingType: nextType,
      salePrice: nextType === 'Sale' ? prev.salePrice : '',
      monthlyRent: nextType === 'Rent' ? prev.monthlyRent : '',
      securityDeposit: nextType === 'Rent' ? prev.securityDeposit : '',
    }));
    setFieldErrors((prev) => {
      const copy = { ...prev };
      delete copy.salePrice;
      delete copy.monthlyRent;
      delete copy.securityDeposit;
      return copy;
    });
  };

  const toggleAmenity = (amenity: string) => {
    setForm((prev) => {
      const exists = prev.amenities.includes(amenity);
      return {
        ...prev,
        amenities: exists
          ? prev.amenities.filter((item) => item !== amenity)
          : [...prev.amenities, amenity],
      };
    });
  };

  const addCustomAmenity = () => {
    const trimmed = customAmenity.trim();
    if (!trimmed) return;
    if (!form.amenities.includes(trimmed)) {
      updateField('amenities', [...form.amenities, trimmed]);
    }
    setCustomAmenity('');
  };

  const validateClientForm = (): Record<string, string> => {
    const errs: Record<string, string> = {};
    if (!form.propertyTitle.trim() || form.propertyTitle.trim().length < 4) {
      errs.propertyTitle = 'Property title is required (at least 4 characters).';
    }
    if (!form.addressLine1.trim()) {
      errs.addressLine1 = 'Address Line 1 is required.';
    }
    if (!form.locality.trim()) errs.locality = 'Locality is required.';
    if (!form.city.trim()) errs.city = 'City is required.';
    if (!form.state.trim()) errs.state = 'State is required.';
    if (!form.postalCode.trim()) errs.postalCode = 'Postal / PIN code is required.';

    if (form.listingType === 'Sale') {
      const sale = toNullableNumber(form.salePrice);
      if (sale === null) {
        errs.salePrice = 'Asking sale price is required for Sale listings.';
      } else if (sale < 0) {
        errs.salePrice = 'Asking sale price cannot be negative.';
      }
    } else {
      const rent = toNullableNumber(form.monthlyRent);
      if (rent === null) {
        errs.monthlyRent = 'Monthly rent is required for Rent listings.';
      } else if (rent < 0) {
        errs.monthlyRent = 'Monthly rent cannot be negative.';
      }
      const deposit = toNullableNumber(form.securityDeposit);
      if (form.securityDeposit.trim() && (deposit === null || deposit < 0)) {
        errs.securityDeposit = 'Security deposit cannot be negative.';
      }
    }

    const builtUp = toNullableNumber(form.builtUpArea);
    const carpet = toNullableNumber(form.carpetArea);
    if (form.builtUpArea.trim() && (builtUp === null || builtUp <= 0)) {
      errs.builtUpArea = 'Built-up area must be greater than zero.';
    }
    if (form.carpetArea.trim() && (carpet === null || carpet <= 0)) {
      errs.carpetArea = 'Carpet area must be greater than zero.';
    }
    if (builtUp !== null && carpet !== null && carpet > builtUp) {
      errs.carpetArea = 'Carpet area cannot exceed built-up area.';
    }

    const floors = toNullableNumber(form.totalFloors);
    const floor = toNullableNumber(form.floorNumber);
    if (form.totalFloors.trim() && (floors === null || !Number.isInteger(floors) || floors <= 0)) {
      errs.totalFloors = 'Total floors must be a positive whole number.';
    }
    if (form.floorNumber.trim() && (floor === null || !Number.isInteger(floor) || floor < 0)) {
      errs.floorNumber = 'Floor number must be 0 or greater.';
    } else if (floors !== null && floor !== null && floor > floors) {
      errs.floorNumber = 'Floor number cannot exceed total floors.';
    }

    if (!form.ownerId.trim()) {
      errs.ownerId = 'Select an existing property owner before saving.';
    }

    return errs;
  };

  const submitForm = async (redirectTarget: 'list' | 'details') => {
    if (!token) return;
    setBannerError(null);
    setConcurrencyConflict(false);

    const clientErrors = validateClientForm();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setBannerError('Please correct the highlighted validation errors before saving.');
      return;
    }

    const hasArea = Boolean(form.builtUpArea.trim() || form.carpetArea.trim());
    const payload: PropertyFormPayload = {
      propertyTitle: form.propertyTitle.trim(),
      propertyType: form.propertyType,
      listingType: form.listingType,
      description: form.description.trim() || null,
      addressLine1: form.addressLine1.trim(),
      addressLine2: form.addressLine2.trim() || null,
      locality: form.locality.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      postalCode: form.postalCode.trim(),
      country: form.country.trim() || 'India',
      landmark: form.landmark.trim() || null,
      builtUpArea: toNullableNumber(form.builtUpArea),
      carpetArea: toNullableNumber(form.carpetArea),
      areaUnit: hasArea ? form.areaUnit : null,
      bedroomCount: toNullableNumber(form.bedroomCount),
      bathroomCount: toNullableNumber(form.bathroomCount),
      balconyCount: toNullableNumber(form.balconyCount),
      floorNumber: toNullableNumber(form.floorNumber),
      totalFloors: toNullableNumber(form.totalFloors),
      furnishingStatus: form.furnishingStatus || null,
      parkingDetails: form.parkingDetails.trim() || null,
      amenities: form.amenities,
      possessionStatus: form.possessionStatus.trim() || null,
      facing: form.facing.trim() || null,
      ageOfProperty: form.ageOfProperty.trim() || null,
      salePrice: form.listingType === 'Sale' ? toNullableNumber(form.salePrice) : null,
      monthlyRent: form.listingType === 'Rent' ? toNullableNumber(form.monthlyRent) : null,
      securityDeposit:
        form.listingType === 'Rent' ? toNullableNumber(form.securityDeposit) : null,
      currencyCode: form.currencyCode.trim().toUpperCase() || 'INR',
      isPriceNegotiable: form.isPriceNegotiable,
      ...(mode === 'create' ? { propertyStatus: form.propertyStatus } : {}),
      ownerId: form.ownerId,
      associationType: form.associationType,
      ownershipShare: toNullableNumber(form.ownershipShare),
      associationNotes: form.associationNotes.trim() || null,
      sourceNotes: form.sourceNotes.trim() || null,
      ...(mode === 'edit' && existingDetail ? { version: existingDetail.property.version } : {}),
    };

    setSubmitting(true);
    try {
      if (mode === 'create') {
        const created = await createProperty(token, payload);
        if (redirectTarget === 'details') {
          navigate(`/properties/${created.property.propertyId}`);
        } else {
          navigate('/properties');
        }
      } else if (id) {
        const updated = await updateProperty(token, id, payload);
        navigate(`/properties/${updated.property.propertyId}`);
      }
    } catch (err) {
      if (err instanceof ApiError) {
        setBannerError(err.message);
        if (err.status === 409 && err.code === 'ERR-007') {
          setConcurrencyConflict(true);
        }
        const serverFields = err.details?.fieldErrors as Record<string, string> | undefined;
        if (serverFields) {
          setFieldErrors(serverFields);
        }
      } else {
        setBannerError('Unable to save property record. Your inputs have been preserved.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void submitForm(mode === 'edit' ? 'details' : 'list');
  };

  const isSoldTerminal =
    mode === 'edit' && existingDetail?.property.propertyStatus === 'Sold';

  return (
    <div className="space-y-4">

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-[#142B4A]" aria-hidden="true" />
            <h1 className="text-xl font-bold tracking-tight text-[#17202A]">
              {mode === 'create' ? 'Add New Property' : 'Edit Property'}
            </h1>
            {mode === 'edit' && existingDetail ? (
              <StatusBadge
                label={existingDetail.property.propertyStatus}
                tone={getPropertyStatusTone(existingDetail.property.propertyStatus)}
              />
            ) : null}
          </div>
          <p className="mt-0.5 text-xs text-[#465466]">
            {mode === 'create'
              ? 'SCR-012 · Register residential property details, pricing, and owner association'
              : `SCR-014 · Modify property attributes while preserving ${existingDetail?.property.propertyReference ?? ''} reference & owner history`}
          </p>
        </div>

        <Button
          variant="secondary"
          size="md"
          onClick={() =>
            navigate(
              mode === 'edit' && id ? `/properties/${id}` : '/properties',
            )
          }
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{mode === 'edit' ? 'Back to Details' : 'Back to Inventory'}</span>
        </Button>
      </div>

      <StateNotice
        tone="warning"
        title="Stage 2 Non-Persistent Preview (PostgreSQL Pending)"
        description="Validation, reference generation, DBCR-005 conditional pricing, and OwnerProperty history rules are enforced by the backend API, but saved changes reside in ephemeral server memory until PostgreSQL is provisioned."
      />

      {bannerError ? (
        <StateNotice
          tone="error"
          title={concurrencyConflict ? 'Concurrency Conflict Detected' : 'Unable to save property'}
          description={bannerError}
          actionLabel={concurrencyConflict ? 'Reload Latest Record' : undefined}
          onAction={
            concurrencyConflict
              ? () => {
                  void loadFormContext(false);
                }
              : undefined
          }
        />
      ) : null}

      {isSoldTerminal ? (
        <StateNotice
          tone="denied"
          title="Terminal Record Locked"
          description="Properties in Sold status cannot be edited through ordinary form updates."
          actionLabel="View Property Details"
          onAction={() => navigate(`/properties/${id}`)}
        />
      ) : null}

      {loading ? (
        <div className="space-y-4 rounded-lg border border-[#D7DDE5] bg-white p-6">
          {[1, 2, 3, 4].map((row) => (
            <div key={row} className="h-12 animate-pulse rounded bg-[#F3F5F8]" />
          ))}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {/* Section A: Basic Information */}
          <section className="rounded-lg border border-[#D7DDE5] bg-white p-5">
            <div className="border-b border-[#E5E9F0] pb-3">
              <h2 className="text-sm font-semibold text-[#17202A]">
                A. Basic Information
              </h2>
              <p className="text-xs text-[#778394]">
                Core property identification, transaction purpose, and initial lifecycle status
              </p>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <label htmlFor="propertyTitle" className="block text-xs font-medium text-[#465466]">
                  Property Title <span className="text-[#C0393B]">*</span>
                </label>
                <input
                  id="propertyTitle"
                  type="text"
                  value={form.propertyTitle}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('propertyTitle', e.target.value)}
                  placeholder="e.g., 3 BHK Corner Residence at Eon Waterfront"
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none disabled:bg-[#F3F5F8]"
                />
                {fieldErrors.propertyTitle ? (
                  <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.propertyTitle}</p>
                ) : null}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#465466]">
                  Property Reference Code
                </label>
                <div className="mt-1 flex h-9 items-center gap-2 rounded-md border border-[#D7DDE5] bg-[#FAFBFC] px-3 text-xs text-[#465466]">
                  <Lock className="h-3.5 w-3.5 text-[#778394]" aria-hidden="true" />
                  <span className="font-mono tabular-nums">
                    {mode === 'edit' && existingDetail
                      ? `${existingDetail.property.propertyReference} (Immutable · v${existingDetail.property.version})`
                      : 'Auto-generated by backend upon save (PRP-YYYY-NNNN)'}
                  </span>
                </div>
              </div>

              <div>
                <label htmlFor="listingType" className="block text-xs font-medium text-[#465466]">
                  Listing / Transaction Type <span className="text-[#C0393B]">*</span>
                </label>
                <select
                  id="listingType"
                  value={form.listingType}
                  disabled={isSoldTerminal}
                  onChange={(e) => handleListingTypeChange(e.target.value as ListingType)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none disabled:bg-[#F3F5F8]"
                >
                  {LISTING_TYPES.map((lt) => (
                    <option key={lt} value={lt}>
                      {lt}
                    </option>
                  ))}
                </select>
                {fieldErrors.listingType ? (
                  <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.listingType}</p>
                ) : null}
              </div>

              {mode === 'create' ? (
                <div>
                  <label htmlFor="propertyStatus" className="block text-xs font-medium text-[#465466]">
                    Initial Lifecycle Status
                  </label>
                  <select
                    id="propertyStatus"
                    value={form.propertyStatus}
                    onChange={(e) =>
                      updateField('propertyStatus', e.target.value as 'Draft' | 'Available')
                    }
                    className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                  >
                    <option value="Available">Available</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-medium text-[#465466]">
                    Lifecycle Status
                  </label>
                  <div className="mt-1 flex h-9 items-center justify-between rounded-md border border-[#D7DDE5] bg-[#FAFBFC] px-3 text-xs text-[#465466]">
                    <span>Current: {existingDetail?.property.propertyStatus}</span>
                    <span className="text-[#778394]">Use Change Status on Details screen</span>
                  </div>
                </div>
              )}

              <div className="md:col-span-2">
                <label htmlFor="description" className="block text-xs font-medium text-[#465466]">
                  Property Description
                </label>
                <textarea
                  id="description"
                  rows={3}
                  value={form.description}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="Describe layout highlights, surrounding infrastructure, view, and key consultancy notes..."
                  className="mt-1 w-full rounded-md border border-[#D7DDE5] bg-white px-3 py-2 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none disabled:bg-[#F3F5F8]"
                />
              </div>
            </div>
          </section>

          {/* Section B: Property Classification */}
          <section className="rounded-lg border border-[#D7DDE5] bg-white p-5">
            <div className="border-b border-[#E5E9F0] pb-3">
              <h2 className="text-sm font-semibold text-[#17202A]">B. Property Classification</h2>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label htmlFor="propertyType" className="block text-xs font-medium text-[#465466]">
                  Property Type <span className="text-[#C0393B]">*</span>
                </label>
                <select
                  id="propertyType"
                  value={form.propertyType}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('propertyType', e.target.value as PropertyType)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                >
                  {PROPERTY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="possessionStatus" className="block text-xs font-medium text-[#465466]">
                  Possession Status
                </label>
                <input
                  id="possessionStatus"
                  type="text"
                  value={form.possessionStatus}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('possessionStatus', e.target.value)}
                  placeholder="e.g., Ready to Move"
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="facing" className="block text-xs font-medium text-[#465466]">
                  Facing
                </label>
                <input
                  id="facing"
                  type="text"
                  value={form.facing}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('facing', e.target.value)}
                  placeholder="e.g., East / North-East"
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ageOfProperty" className="block text-xs font-medium text-[#465466]">
                  Age of Property
                </label>
                <input
                  id="ageOfProperty"
                  type="text"
                  value={form.ageOfProperty}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('ageOfProperty', e.target.value)}
                  placeholder="e.g., 3 Years / New Construction"
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Section C: Location Details */}
          <section className="rounded-lg border border-[#D7DDE5] bg-white p-5">
            <div className="border-b border-[#E5E9F0] pb-3">
              <h2 className="text-sm font-semibold text-[#17202A]">C. Location Details</h2>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div className="md:col-span-2 lg:col-span-3">
                <label htmlFor="addressLine1" className="block text-xs font-medium text-[#465466]">
                  Address Line 1 <span className="text-[#C0393B]">*</span>
                </label>
                <input
                  id="addressLine1"
                  type="text"
                  value={form.addressLine1}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('addressLine1', e.target.value)}
                  placeholder="Building, tower, flat / plot number, society name"
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
                {fieldErrors.addressLine1 ? (
                  <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.addressLine1}</p>
                ) : null}
              </div>

              <div className="md:col-span-2">
                <label htmlFor="addressLine2" className="block text-xs font-medium text-[#465466]">
                  Address Line 2
                </label>
                <input
                  id="addressLine2"
                  type="text"
                  value={form.addressLine2}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('addressLine2', e.target.value)}
                  placeholder="Street, phase, or sector"
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="landmark" className="block text-xs font-medium text-[#465466]">
                  Landmark
                </label>
                <input
                  id="landmark"
                  type="text"
                  value={form.landmark}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('landmark', e.target.value)}
                  placeholder="e.g., Near EON IT Park"
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="locality" className="block text-xs font-medium text-[#465466]">
                  Locality <span className="text-[#C0393B]">*</span>
                </label>
                <input
                  id="locality"
                  type="text"
                  value={form.locality}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('locality', e.target.value)}
                  placeholder="e.g., Kharadi"
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
                {fieldErrors.locality ? (
                  <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.locality}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="city" className="block text-xs font-medium text-[#465466]">
                  City <span className="text-[#C0393B]">*</span>
                </label>
                <input
                  id="city"
                  type="text"
                  value={form.city}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('city', e.target.value)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
                {fieldErrors.city ? (
                  <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.city}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="state" className="block text-xs font-medium text-[#465466]">
                  State <span className="text-[#C0393B]">*</span>
                </label>
                <input
                  id="state"
                  type="text"
                  value={form.state}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('state', e.target.value)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
                {fieldErrors.state ? (
                  <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.state}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="postalCode" className="block text-xs font-medium text-[#465466]">
                  Postal / PIN Code <span className="text-[#C0393B]">*</span>
                </label>
                <input
                  id="postalCode"
                  type="text"
                  value={form.postalCode}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('postalCode', e.target.value)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] tabular-nums focus:border-[#245B91] focus:outline-none"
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
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('country', e.target.value)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Section D: Specifications */}
          <section className="rounded-lg border border-[#D7DDE5] bg-white p-5">
            <div className="border-b border-[#E5E9F0] pb-3">
              <h2 className="text-sm font-semibold text-[#17202A]">
                D. Property Specifications &amp; Amenities
              </h2>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label htmlFor="builtUpArea" className="block text-xs font-medium text-[#465466]">
                  Built-Up Area
                </label>
                <input
                  id="builtUpArea"
                  type="number"
                  step="0.01"
                  min="0"
                  value={form.builtUpArea}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('builtUpArea', e.target.value)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] tabular-nums focus:border-[#245B91] focus:outline-none"
                />
                {fieldErrors.builtUpArea ? (
                  <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.builtUpArea}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="carpetArea" className="block text-xs font-medium text-[#465466]">
                  Carpet Area
                </label>
                <input
                  id="carpetArea"
                  type="number"
                  step="0.01"
                  min="0"
                  value={form.carpetArea}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('carpetArea', e.target.value)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] tabular-nums focus:border-[#245B91] focus:outline-none"
                />
                {fieldErrors.carpetArea ? (
                  <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.carpetArea}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="areaUnit" className="block text-xs font-medium text-[#465466]">
                  Area Unit
                </label>
                <select
                  id="areaUnit"
                  value={form.areaUnit}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('areaUnit', e.target.value as AreaUnit)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                >
                  {AREA_UNITS.map((unit) => (
                    <option key={unit} value={unit}>
                      {unit}
                    </option>
                  ))}
                </select>
                {fieldErrors.areaUnit ? (
                  <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.areaUnit}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="furnishingStatus" className="block text-xs font-medium text-[#465466]">
                  Furnishing Status
                </label>
                <select
                  id="furnishingStatus"
                  value={form.furnishingStatus}
                  disabled={isSoldTerminal}
                  onChange={(e) =>
                    updateField('furnishingStatus', e.target.value as '' | FurnishingStatus)
                  }
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                >
                  <option value="">Not specified</option>
                  {FURNISHING_STATUSES.map((fs) => (
                    <option key={fs} value={fs}>
                      {fs}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="bedroomCount" className="block text-xs font-medium text-[#465466]">
                  Bedrooms (BHK)
                </label>
                <input
                  id="bedroomCount"
                  type="number"
                  min={0}
                  step={1}
                  value={form.bedroomCount}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('bedroomCount', e.target.value)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] tabular-nums focus:border-[#245B91] focus:outline-none"
                />
                {fieldErrors.bedroomCount ? (
                  <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.bedroomCount}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="bathroomCount" className="block text-xs font-medium text-[#465466]">
                  Bathrooms
                </label>
                <input
                  id="bathroomCount"
                  type="number"
                  min={0}
                  step={1}
                  value={form.bathroomCount}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('bathroomCount', e.target.value)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] tabular-nums focus:border-[#245B91] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="balconyCount" className="block text-xs font-medium text-[#465466]">
                  Balconies
                </label>
                <input
                  id="balconyCount"
                  type="number"
                  min={0}
                  step={1}
                  value={form.balconyCount}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('balconyCount', e.target.value)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] tabular-nums focus:border-[#245B91] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="parkingDetails" className="block text-xs font-medium text-[#465466]">
                  Parking Details
                </label>
                <input
                  id="parkingDetails"
                  type="text"
                  value={form.parkingDetails}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('parkingDetails', e.target.value)}
                  placeholder="e.g., 1 Covered Stilt"
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="floorNumber" className="block text-xs font-medium text-[#465466]">
                  Floor Number (0 = Ground)
                </label>
                <input
                  id="floorNumber"
                  type="number"
                  min={0}
                  step={1}
                  value={form.floorNumber}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('floorNumber', e.target.value)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] tabular-nums focus:border-[#245B91] focus:outline-none"
                />
                {fieldErrors.floorNumber ? (
                  <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.floorNumber}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="totalFloors" className="block text-xs font-medium text-[#465466]">
                  Total Floors in Building
                </label>
                <input
                  id="totalFloors"
                  type="number"
                  min={1}
                  step={1}
                  value={form.totalFloors}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('totalFloors', e.target.value)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] tabular-nums focus:border-[#245B91] focus:outline-none"
                />
                {fieldErrors.totalFloors ? (
                  <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.totalFloors}</p>
                ) : null}
              </div>
            </div>

            <div className="mt-4 border-t border-[#E5E9F0] pt-4">
              <p className="text-xs font-medium text-[#465466]">Amenities</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {COMMON_AMENITIES.map((amenity) => {
                  const active = form.amenities.includes(amenity);
                  return (
                    <button
                      key={amenity}
                      type="button"
                      disabled={isSoldTerminal}
                      onClick={() => toggleAmenity(amenity)}
                      className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#245B91] bg-[#EAF2FC] text-[#245B91]'
                          : 'border-[#D7DDE5] bg-white text-[#465466] hover:bg-[#FAFBFC]'
                      }`}
                    >
                      {amenity}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex max-w-md gap-2">
                <input
                  type="text"
                  value={customAmenity}
                  disabled={isSoldTerminal}
                  onChange={(e) => setCustomAmenity(e.target.value)}
                  placeholder="Add custom amenity (e.g., EV Charging)"
                  className="h-8 flex-1 rounded-md border border-[#D7DDE5] bg-white px-2.5 text-xs text-[#17202A] focus:border-[#245B91] focus:outline-none"
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  disabled={isSoldTerminal || !customAmenity.trim()}
                  onClick={addCustomAmenity}
                >
                  Add
                </Button>
              </div>
            </div>
          </section>

          {/* Section E: Conditional Pricing Details (DBCR-005 Provisional Model) */}
          <section className="rounded-lg border border-[#D7DDE5] bg-white p-5">
            <div className="border-b border-[#E5E9F0] pb-3">
              <h2 className="text-sm font-semibold text-[#17202A]">
                E. Commercial Pricing Details ({form.listingType} Listing)
              </h2>
              <p className="text-xs text-[#778394]">
                Provisional DBCR-005 model: captures explicit Sale Asking Price or Monthly Rent &amp; Security Deposit separately
              </p>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {form.listingType === 'Sale' ? (
                <div>
                  <label htmlFor="salePrice" className="block text-xs font-medium text-[#465466]">
                    Asking Sale Price ({form.currencyCode}) <span className="text-[#C0393B]">*</span>
                  </label>
                  <input
                    id="salePrice"
                    type="number"
                    min={0}
                    step="1000"
                    value={form.salePrice}
                    disabled={isSoldTerminal}
                    onChange={(e) => updateField('salePrice', e.target.value)}
                    placeholder="e.g., 15800000"
                    className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] tabular-nums focus:border-[#245B91] focus:outline-none"
                  />
                  {fieldErrors.salePrice ? (
                    <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.salePrice}</p>
                  ) : null}
                </div>
              ) : (
                <>
                  <div>
                    <label htmlFor="monthlyRent" className="block text-xs font-medium text-[#465466]">
                      Monthly Rent ({form.currencyCode}) <span className="text-[#C0393B]">*</span>
                    </label>
                    <input
                      id="monthlyRent"
                      type="number"
                      min={0}
                      step="500"
                      value={form.monthlyRent}
                      disabled={isSoldTerminal}
                      onChange={(e) => updateField('monthlyRent', e.target.value)}
                      placeholder="e.g., 44000"
                      className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] tabular-nums focus:border-[#245B91] focus:outline-none"
                    />
                    {fieldErrors.monthlyRent ? (
                      <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.monthlyRent}</p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="securityDeposit" className="block text-xs font-medium text-[#465466]">
                      Security Deposit ({form.currencyCode})
                    </label>
                    <input
                      id="securityDeposit"
                      type="number"
                      min={0}
                      step="1000"
                      value={form.securityDeposit}
                      disabled={isSoldTerminal}
                      onChange={(e) => updateField('securityDeposit', e.target.value)}
                      placeholder="e.g., 120000"
                      className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] tabular-nums focus:border-[#245B91] focus:outline-none"
                    />
                    {fieldErrors.securityDeposit ? (
                      <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.securityDeposit}</p>
                    ) : null}
                  </div>
                </>
              )}

              <div>
                <label htmlFor="currencyCode" className="block text-xs font-medium text-[#465466]">
                  Currency
                </label>
                <select
                  id="currencyCode"
                  value={form.currencyCode}
                  disabled={isSoldTerminal}
                  onChange={(e) => updateField('currencyCode', e.target.value)}
                  className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                >
                  <option value="INR">INR (Indian Rupee)</option>
                  <option value="USD">USD</option>
                </select>
              </div>

              <div className="flex items-end pb-2">
                <label className="inline-flex items-center gap-2 text-xs font-medium text-[#465466]">
                  <input
                    type="checkbox"
                    checked={form.isPriceNegotiable}
                    disabled={isSoldTerminal}
                    onChange={(e) => updateField('isPriceNegotiable', e.target.checked)}
                    className="h-4 w-4 rounded border-[#D7DDE5] text-[#245B91] focus:ring-[#245B91]"
                  />
                  <span>Price / Rent is negotiable</span>
                </label>
              </div>
            </div>
          </section>

          {/* Section F: Owner Association */}
          <section className="rounded-lg border border-[#D7DDE5] bg-white p-5">
            <div className="flex flex-col gap-2 border-b border-[#E5E9F0] pb-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <UserCheck className="h-4 w-4 text-[#142B4A]" aria-hidden="true" />
                  <h2 className="text-sm font-semibold text-[#17202A]">
                    F. Owner Association (OwnerProperty)
                  </h2>
                </div>
                <p className="text-xs text-[#778394]">
                  Operational owner association only — recording an owner does not verify or certify legal title.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => navigate('/owners/new')}
                >
                  <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Register New Owner</span>
                </Button>
                {mode === 'create' ? (
                  <Button
                    type="button"
                    variant="tertiary"
                    size="sm"
                    onClick={() => {
                      void handleToggleEmptyOwnerPreview();
                    }}
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {simulateEmptyOwners
                        ? 'Show Demo Owners'
                        : 'Preview Empty Owner State'}
                    </span>
                  </Button>
                ) : null}
              </div>
            </div>

            {mode === 'edit' ? (
              <div className="mt-3 rounded-md border border-[#C5DCF6] bg-[#EAF2FC] px-3 py-2 text-xs text-[#17202A]">
                Changing the associated owner will automatically close the existing active association with today&apos;s end date and preserve it in the property&apos;s ownership history.
              </div>
            ) : null}

            {owners.length === 0 ? (
              <div className="mt-4 rounded-lg border border-dashed border-[#D7DDE5] bg-[#FAFBFC] p-5 text-center">
                <AlertTriangle className="mx-auto h-6 w-6 text-[#A96808]" aria-hidden="true" />
                <p className="mt-2 text-sm font-semibold text-[#17202A]">
                  No Registered Property Owners Found
                </p>
                <p className="mx-auto mt-1 max-w-lg text-xs text-[#465466]">
                  {emptyOwnerGuidance ??
                    'An owner profile must be registered in the Owners module (SCR-017) before creating and associating a property.'}
                </p>
                <div className="mt-3 flex justify-center">
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={() => navigate('/owners/new')}
                  >
                    <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Register Owner First</span>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="md:col-span-2 lg:col-span-1">
                  <label htmlFor="ownerId" className="block text-xs font-medium text-[#465466]">
                    Associated Owner <span className="text-[#C0393B]">*</span>
                  </label>
                  <select
                    id="ownerId"
                    value={form.ownerId}
                    disabled={isSoldTerminal}
                    onChange={(e) => updateField('ownerId', e.target.value)}
                    className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                  >
                    <option value="">Select an active owner...</option>
                    {owners.map((owner) => (
                      <option key={owner.ownerId} value={owner.ownerId}>
                        {owner.ownerReference} — {owner.displayName}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.ownerId ? (
                    <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.ownerId}</p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="associationType" className="block text-xs font-medium text-[#465466]">
                    Association Role
                  </label>
                  <select
                    id="associationType"
                    value={form.associationType}
                    disabled={isSoldTerminal}
                    onChange={(e) =>
                      updateField('associationType', e.target.value as OwnerAssociationType)
                    }
                    className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                  >
                    {OWNER_ASSOCIATION_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="ownershipShare" className="block text-xs font-medium text-[#465466]">
                    Recorded Share (%)
                  </label>
                  <input
                    id="ownershipShare"
                    type="number"
                    min={1}
                    max={100}
                    step="0.01"
                    value={form.ownershipShare}
                    disabled={isSoldTerminal}
                    onChange={(e) => updateField('ownershipShare', e.target.value)}
                    className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] tabular-nums focus:border-[#245B91] focus:outline-none"
                  />
                  {fieldErrors.ownershipShare ? (
                    <p className="mt-1 text-xs text-[#C0393B]">{fieldErrors.ownershipShare}</p>
                  ) : null}
                </div>

                <div className="md:col-span-2 lg:col-span-3">
                  <label htmlFor="associationNotes" className="block text-xs font-medium text-[#465466]">
                    Ownership Association Notes
                  </label>
                  <input
                    id="associationNotes"
                    type="text"
                    value={form.associationNotes}
                    disabled={isSoldTerminal}
                    onChange={(e) => updateField('associationNotes', e.target.value)}
                    placeholder="e.g., Key handover instructions, representative mandate reference, preferred call window"
                    className="mt-1 h-9 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
                  />
                </div>
              </div>
            )}
          </section>

          {/* Section G: Additional Information */}
          <section className="rounded-lg border border-[#D7DDE5] bg-white p-5">
            <div className="border-b border-[#E5E9F0] pb-3">
              <h2 className="text-sm font-semibold text-[#17202A]">G. Additional Information</h2>
            </div>

            <div className="mt-4">
              <label htmlFor="sourceNotes" className="block text-xs font-medium text-[#465466]">
                Property Source / Internal Intake Notes
              </label>
              <textarea
                id="sourceNotes"
                rows={2}
                value={form.sourceNotes}
                disabled={isSoldTerminal}
                onChange={(e) => updateField('sourceNotes', e.target.value)}
                placeholder="Origin of listing mandate or operational verification reminders"
                className="mt-1 w-full rounded-md border border-[#D7DDE5] bg-white px-3 py-2 text-sm text-[#17202A] focus:border-[#245B91] focus:outline-none"
              />
            </div>
          </section>

          {/* Form Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#D7DDE5] bg-white px-5 py-3.5">
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={() =>
                  navigate(mode === 'edit' && id ? `/properties/${id}` : '/properties')
                }
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="tertiary"
                size="md"
                disabled={submitting || isSoldTerminal}
                onClick={() => {
                  setForm(initialSnapshot);
                  setFieldErrors({});
                  setBannerError(null);
                }}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Reset</span>
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {mode === 'create' ? (
                <>
                  <Button
                    type="button"
                    variant="secondary"
                    size="md"
                    loading={submitting}
                    disabled={owners.length === 0}
                    onClick={() => {
                      void submitForm('list');
                    }}
                  >
                    <Save className="h-4 w-4" aria-hidden="true" />
                    <span>Save Property</span>
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    loading={submitting}
                    disabled={owners.length === 0}
                    onClick={(e) => {
                      e.preventDefault();
                      void submitForm('details');
                    }}
                  >
                    <Save className="h-4 w-4" aria-hidden="true" />
                    <span>Save and View</span>
                  </Button>
                </>
              ) : (
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  loading={submitting}
                  disabled={isSoldTerminal}
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  <span>Save Changes</span>
                </Button>
              )}
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

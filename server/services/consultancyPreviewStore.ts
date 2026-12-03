import crypto from 'node:crypto';
import { AppError } from '../middleware/errorHandler.ts';
import type { OwnerRepository } from '../repositories/ownerRepository.ts';
import type { PropertyRepository } from '../repositories/propertyRepository.ts';
import type {
  ChangeOwnerStatusInput,
  CreateOwnerInput,
  CreateOwnerPropertyAssociationInput,
  DuplicatePartyCandidate,
  OwnerActivityEntry,
  OwnerActorContext,
  OwnerDetailResponse,
  OwnerListItem,
  OwnerListQuery,
  OwnerListResponse,
  OwnerPropertySummary,
  OwnerRoleRecord,
  PartyRecord,
  PropertyLookupOption,
  PropertyOwnerAssociationsResponse,
  UpdateOwnerInput,
  UpdateOwnerPropertyAssociationInput,
} from '../types/owner.ts';
import type {
  ActorContext,
  ChangePropertyStatusInput,
  CreatePropertyInput,
  OwnerAssociationType,
  OwnerPropertyRecord,
  OwnerSummaryRecord,
  PersistenceMetadata,
  PropertyActivityEntry,
  PropertyDetailResponse,
  PropertyImageRecord,
  PropertyListItem,
  PropertyListQuery,
  PropertyListResponse,
  PropertyRecord,
  UpdatePropertyInput,
  UploadPropertyImageInput,
} from '../types/property.ts';
import {
  maskEmailAddress,
  maskPhoneNumber,
  normalizePhoneForMatch,
} from './ownerValidation.ts';
import { getAllowedStatusTransitionsForProperty } from './propertyValidation.ts';

const PERSISTENCE_META: PersistenceMetadata = {
  persistenceMode: 'preview-non-persistent',
  databaseConnected: false,
  objectStorageConfigured: false,
  notice:
    'Application Preview (Non-Persistent): PostgreSQL is not provisioned yet. Property, Party, Owner, and Ownership History changes run in isolated server memory for workflow verification and are not database-persistent.',
};

interface InternalOwnerPropertyRow {
  ownerPropertyId: string;
  propertyId: string;
  ownerId: string;
  associationType: OwnerAssociationType | 'Previous Owner';
  effectiveFrom: string;
  effectiveTo: string | null;
  ownershipShare: number | null;
  isPrimaryContact: boolean;
  associationStatus: 'Active' | 'Historical' | 'Inactive';
  associationNotes: string | null;
  createdAt: string;
  createdByName: string;
  updatedAt?: string | null;
  updatedByUserId?: string | null;
  updatedByName?: string | null;
}

function createSeedPartiesAndOwners(): {
  parties: PartyRecord[];
  owners: OwnerRoleRecord[];
  ownerActivities: Map<string, OwnerActivityEntry[]>;
} {
  const parties: PartyRecord[] = [
    {
      partyId: '22222222-2222-4222-8222-222222222001',
      partyType: 'Individual',
      displayName: 'Raghavendra Kulkarni (Demo Owner)',
      firstName: 'Raghavendra',
      middleName: 'Vasant',
      lastName: 'Kulkarni',
      organizationName: null,
      primaryEmail: 'raghavendra.demo@example.invalid',
      alternateEmail: null,
      primaryPhone: '+91 98230 00101',
      alternatePhone: '+91 98230 99101',
      addressLine1: '14 Gulmohar Residency, Lane 4',
      addressLine2: 'Near EON Free Zone',
      locality: 'Kharadi',
      city: 'Pune',
      state: 'Maharashtra',
      postalCode: '411014',
      country: 'India',
      recordStatus: 'Active',
      createdAt: '2026-07-15T10:00:00.000Z',
      createdByUserId: 'usr-coord-001',
      createdByName: 'Sneha Joshi',
      updatedAt: '2027-02-14T09:30:00.000Z',
      updatedByUserId: 'usr-coord-001',
      updatedByName: 'Sneha Joshi',
      existingRoles: ['Owner'],
    },
    {
      partyId: '22222222-2222-4222-8222-222222222002',
      partyType: 'Individual',
      displayName: 'Meenakshi Deshmukh (Demo Owner)',
      firstName: 'Meenakshi',
      middleName: null,
      lastName: 'Deshmukh',
      organizationName: null,
      primaryEmail: 'meenakshi.demo@example.invalid',
      alternateEmail: null,
      primaryPhone: '+91 98230 00102',
      alternatePhone: null,
      addressLine1: 'Flat 802, Clover Heights',
      addressLine2: 'Datta Mandir Road',
      locality: 'Viman Nagar',
      city: 'Pune',
      state: 'Maharashtra',
      postalCode: '411014',
      country: 'India',
      recordStatus: 'Active',
      createdAt: '2027-01-20T11:30:00.000Z',
      createdByUserId: 'usr-coord-001',
      createdByName: 'Sneha Joshi',
      updatedAt: null,
      updatedByUserId: null,
      updatedByName: null,
      existingRoles: ['Owner'],
    },
    {
      partyId: '22222222-2222-4222-8222-222222222003',
      partyType: 'Organization',
      displayName: 'Sahyadri Enclave Holdings (Demo Owner)',
      firstName: null,
      middleName: null,
      lastName: null,
      organizationName: 'Sahyadri Enclave Holdings Pvt. Ltd.',
      primaryEmail: 'holdings.demo@example.invalid',
      alternateEmail: 'ops.sahyadri.demo@example.invalid',
      primaryPhone: '+91 98230 00103',
      alternatePhone: '+91 20 2689 1103',
      addressLine1: 'Level 6, Panchshil Business Wing',
      addressLine2: 'Magarpatta Bypass',
      locality: 'Magarpatta',
      city: 'Pune',
      state: 'Maharashtra',
      postalCode: '411028',
      country: 'India',
      recordStatus: 'Active',
      createdAt: '2027-01-08T09:15:00.000Z',
      createdByUserId: 'usr-mgr-001',
      createdByName: 'Rohan Kulkarni',
      updatedAt: null,
      updatedByUserId: null,
      updatedByName: null,
      existingRoles: ['Owner'],
    },
    {
      partyId: '22222222-2222-4222-8222-222222222004',
      partyType: 'Individual',
      displayName: 'Anuradha Chitale (Demo Owner)',
      firstName: 'Anuradha',
      middleName: null,
      lastName: 'Chitale',
      organizationName: null,
      primaryEmail: 'anuradha.demo@example.invalid',
      alternateEmail: null,
      primaryPhone: '+91 98230 00104',
      alternatePhone: null,
      addressLine1: '22 Koregaon Annexe',
      addressLine2: 'South Main Road',
      locality: 'Koregaon Park',
      city: 'Pune',
      state: 'Maharashtra',
      postalCode: '411001',
      country: 'India',
      recordStatus: 'Active',
      createdAt: '2026-11-12T14:20:00.000Z',
      createdByUserId: 'usr-mgr-001',
      createdByName: 'Rohan Kulkarni',
      updatedAt: '2027-02-10T10:00:00.000Z',
      updatedByUserId: 'usr-mgr-001',
      updatedByName: 'Rohan Kulkarni',
      existingRoles: ['Owner'],
    },
    // Party-only record (DMD-001 Scenario 3: Existing Party without Owner role)
    {
      partyId: '22222222-2222-4222-8222-222222222005',
      partyType: 'Individual',
      displayName: 'Vikramaditya Patwardhan (Demo Party)',
      firstName: 'Vikramaditya',
      middleName: null,
      lastName: 'Patwardhan',
      organizationName: null,
      primaryEmail: 'vikramaditya.party.demo@example.invalid',
      alternateEmail: null,
      primaryPhone: '+91 98230 00105',
      alternatePhone: null,
      addressLine1: 'Plot 19, Sopan Baug Cooperative Society',
      addressLine2: null,
      locality: 'Ghorpadi',
      city: 'Pune',
      state: 'Maharashtra',
      postalCode: '411001',
      country: 'India',
      recordStatus: 'Active',
      createdAt: '2027-02-22T11:00:00.000Z',
      createdByUserId: 'usr-mgr-001',
      createdByName: 'Rohan Kulkarni',
      updatedAt: null,
      updatedByUserId: null,
      updatedByName: null,
      existingRoles: ['Customer (Prospective Buyer)'],
    },
  ];

  const owners: OwnerRoleRecord[] = [
    {
      ownerId: '11111111-1111-4111-8111-111111111001',
      partyId: '22222222-2222-4222-8222-222222222001',
      ownerReference: 'OWN-DEMO-001',
      ownerType: 'Individual',
      ownerStatus: 'Active',
      ownerSince: '2026-07-15',
      preferredContactMethod: 'Phone',
      preferredContactTime: 'Weekdays 10:00 AM – 1:00 PM',
      communicationNotes: 'Confirm site visit slot 4 hours in advance.',
      source: 'Direct Walk-in',
      contactPersonName: null,
      notes: 'Holds two Kharadi / Wagholi residential units with Vaishnavi Realty.',
      version: 1,
      isDemoRecord: true,
      createdAt: '2026-07-15T10:00:00.000Z',
      createdByUserId: 'usr-coord-001',
      createdByName: 'Sneha Joshi',
      updatedAt: '2027-02-14T09:30:00.000Z',
      updatedByUserId: 'usr-coord-001',
      updatedByName: 'Sneha Joshi',
    },
    {
      ownerId: '11111111-1111-4111-8111-111111111002',
      partyId: '22222222-2222-4222-8222-222222222002',
      ownerReference: 'OWN-DEMO-002',
      ownerType: 'Joint',
      ownerStatus: 'Active',
      ownerSince: '2027-01-20',
      preferredContactMethod: 'WhatsApp',
      preferredContactTime: 'Evenings 6:00 PM – 8:30 PM',
      communicationNotes: 'Joint co-holder Mr. Siddharth Deshmukh consulted on offers.',
      source: 'Referral',
      contactPersonName: 'Meenakshi / Siddharth Deshmukh',
      notes: 'Prefers family tenants for Viman Nagar flat; open to outright sale for Kharadi unit.',
      version: 1,
      isDemoRecord: true,
      createdAt: '2027-01-20T11:30:00.000Z',
      createdByUserId: 'usr-coord-001',
      createdByName: 'Sneha Joshi',
      updatedAt: null,
      updatedByUserId: null,
      updatedByName: null,
    },
    {
      ownerId: '11111111-1111-4111-8111-111111111003',
      partyId: '22222222-2222-4222-8222-222222222003',
      ownerReference: 'OWN-DEMO-003',
      ownerType: 'Organization',
      ownerStatus: 'Active',
      ownerSince: '2027-01-08',
      preferredContactMethod: 'Email',
      preferredContactTime: 'Business hours Mon–Fri',
      communicationNotes: 'Send written offer summaries to corporate desk email.',
      source: 'Builder / Developer Desk',
      contactPersonName: 'Nikhil Gokhale (Asset Coordinator)',
      notes: 'Corporate residential portfolio holder in Magarpatta & Kharadi.',
      version: 1,
      isDemoRecord: true,
      createdAt: '2027-01-08T09:15:00.000Z',
      createdByUserId: 'usr-mgr-001',
      createdByName: 'Rohan Kulkarni',
      updatedAt: null,
      updatedByUserId: null,
      updatedByName: null,
    },
    {
      ownerId: '11111111-1111-4111-8111-111111111004',
      partyId: '22222222-2222-4222-8222-222222222004',
      ownerReference: 'OWN-DEMO-004',
      ownerType: 'Representative',
      ownerStatus: 'Inactive',
      ownerSince: '2026-11-12',
      preferredContactMethod: 'Phone',
      preferredContactTime: 'Afternoons',
      communicationNotes: 'Mandate currently paused by seller request.',
      source: 'Property Mandate Call',
      contactPersonName: 'Anuradha Chitale (Family Representative)',
      notes: 'Inactive demo owner profile with zero active properties for filter validation.',
      version: 2,
      isDemoRecord: true,
      createdAt: '2026-11-12T14:20:00.000Z',
      createdByUserId: 'usr-mgr-001',
      createdByName: 'Rohan Kulkarni',
      updatedAt: '2027-02-10T10:00:00.000Z',
      updatedByUserId: 'usr-mgr-001',
      updatedByName: 'Rohan Kulkarni',
    },
  ];

  const ownerActivities = new Map<string, OwnerActivityEntry[]>();
  for (const owner of owners) {
    const entries: OwnerActivityEntry[] = [
      {
        id: crypto.randomUUID(),
        kind: 'AUDIT_EVENT',
        eventType: 'OWNER_CREATED',
        actorName: owner.createdByName,
        actorRole: 'Staff',
        timestamp: owner.createdAt,
        summary: `Registered owner role ${owner.ownerReference} (${owner.ownerType}) linked to shared Party identity.`,
      },
    ];
    if (owner.ownerStatus === 'Inactive') {
      entries.unshift({
        id: crypto.randomUUID(),
        kind: 'STATUS_CHANGE',
        eventType: 'OWNER_STATUS_CHANGED',
        actorName: 'Rohan Kulkarni',
        actorRole: 'Sales Manager',
        timestamp: owner.updatedAt ?? owner.createdAt,
        summary: 'Owner status changed from Active to Inactive.',
        reason: 'Seller requested temporary hold on new mandates (Demo).',
      });
    }
    ownerActivities.set(owner.ownerId, entries);
  }

  return { parties, owners, ownerActivities };
}

function createInitialProperties(): {
  properties: PropertyRecord[];
  ownerProperties: InternalOwnerPropertyRow[];
  images: PropertyImageRecord[];
  activities: Map<string, PropertyActivityEntry[]>;
} {
  const properties: PropertyRecord[] = [
    {
      propertyId: '33333333-3333-4333-8333-333333333001',
      propertyReference: 'PRP-2027-0084',
      propertyTitle: '3 BHK Residences at Eon Waterfront',
      propertyType: 'Apartment',
      listingType: 'Sale',
      description:
        'Illustrative East-facing corner residence overlooking Mula-Mutha riverside park in Kharadi, close to EON IT Park.',
      addressLine1: 'Tower B, Flat 904, Eon Waterfront Residences',
      addressLine2: 'EON Free Zone Road',
      locality: 'Kharadi',
      city: 'Pune',
      state: 'Maharashtra',
      postalCode: '411014',
      country: 'India',
      landmark: 'Near EON IT Park Phase II',
      builtUpArea: 1680,
      carpetArea: 1290,
      areaUnit: 'sq.ft',
      bedroomCount: 3,
      bathroomCount: 3,
      balconyCount: 2,
      floorNumber: 9,
      totalFloors: 18,
      furnishingStatus: 'Semi-Furnished',
      parkingDetails: '2 Covered Stilt Slots',
      amenities: ['Clubhouse', '24x7 Security', 'Power Backup', 'Gymnasium', 'Covered Parking'],
      possessionStatus: 'Ready to Move',
      facing: 'East',
      ageOfProperty: '3 Years',
      salePrice: 15800000,
      monthlyRent: null,
      securityDeposit: null,
      currencyCode: 'INR',
      isPriceNegotiable: true,
      propertyStatus: 'Available',
      sourceNotes: 'Direct owner intake during Kharadi portfolio review (Demo)',
      version: 1,
      createdAt: '2027-02-14T09:30:00.000Z',
      createdByUserId: 'usr-coord-001',
      createdByName: 'Sneha Joshi',
      updatedAt: '2027-02-20T11:15:00.000Z',
      updatedByUserId: 'usr-mgr-001',
      updatedByName: 'Rohan Kulkarni',
    },
    {
      propertyId: '33333333-3333-4333-8333-333333333002',
      propertyReference: 'PRP-2027-0039',
      propertyTitle: '2 BHK Skyview Terrace Apartment',
      propertyType: 'Flat',
      listingType: 'Rent',
      description:
        'Well-ventilated 2 BHK rental unit with modular kitchen and attached utility terrace near Viman Nagar Jogging Park.',
      addressLine1: 'Wing C, Flat 602, Skyview Residency',
      addressLine2: 'Datta Mandir Chowk',
      locality: 'Viman Nagar',
      city: 'Pune',
      state: 'Maharashtra',
      postalCode: '411014',
      country: 'India',
      landmark: 'Opposite Symbiosis Law Campus',
      builtUpArea: 1180,
      carpetArea: 920,
      areaUnit: 'sq.ft',
      bedroomCount: 2,
      bathroomCount: 2,
      balconyCount: 2,
      floorNumber: 6,
      totalFloors: 11,
      furnishingStatus: 'Fully Furnished',
      parkingDetails: '1 Covered Slot',
      amenities: ['Lift', '24x7 Security', 'Modular Kitchen', 'Solar Water Heater'],
      possessionStatus: 'Immediate',
      facing: 'North',
      ageOfProperty: '5 Years',
      salePrice: null,
      monthlyRent: 44000,
      securityDeposit: 120000,
      currencyCode: 'INR',
      isPriceNegotiable: false,
      propertyStatus: 'Under Offer',
      sourceNotes: 'Repeat landlord mandate (Demo)',
      version: 2,
      createdAt: '2027-02-05T08:00:00.000Z',
      createdByUserId: 'usr-coord-001',
      createdByName: 'Sneha Joshi',
      updatedAt: '2027-03-01T14:40:00.000Z',
      updatedByUserId: 'usr-mgr-001',
      updatedByName: 'Rohan Kulkarni',
    },
    {
      propertyId: '33333333-3333-4333-8333-333333333003',
      propertyReference: 'PRP-2027-0019',
      propertyTitle: '4 BHK Row House — Cybercity Enclave',
      propertyType: 'Row House',
      listingType: 'Sale',
      description:
        'Gated township corner row house with private courtyard and dual parking in Magarpatta City.',
      addressLine1: 'Row House 14, Iris Enclave',
      addressLine2: 'Magarpatta Township',
      locality: 'Magarpatta',
      city: 'Pune',
      state: 'Maharashtra',
      postalCode: '411028',
      country: 'India',
      landmark: 'Near Seasons Mall',
      builtUpArea: 2850,
      carpetArea: 2310,
      areaUnit: 'sq.ft',
      bedroomCount: 4,
      bathroomCount: 4,
      balconyCount: 3,
      floorNumber: 0,
      totalFloors: 2,
      furnishingStatus: 'Semi-Furnished',
      parkingDetails: '2 Private Porch Slots',
      amenities: ['Private Garden', 'Clubhouse', '24x7 Security', 'Power Backup'],
      possessionStatus: 'Ready to Move',
      facing: 'North-East',
      ageOfProperty: '7 Years',
      salePrice: 31500000,
      monthlyRent: null,
      securityDeposit: null,
      currencyCode: 'INR',
      isPriceNegotiable: true,
      propertyStatus: 'Reserved',
      sourceNotes: 'Token confirmation pending transaction tracking (Demo)',
      version: 1,
      createdAt: '2027-01-22T10:15:00.000Z',
      createdByUserId: 'usr-mgr-001',
      createdByName: 'Rohan Kulkarni',
      updatedAt: '2027-02-26T16:10:00.000Z',
      updatedByUserId: 'usr-mgr-001',
      updatedByName: 'Rohan Kulkarni',
    },
    {
      propertyId: '33333333-3333-4333-8333-333333333004',
      propertyReference: 'PRP-2027-0061',
      propertyTitle: '2 BHK Gardenia Phase II Apartment',
      propertyType: 'Apartment',
      listingType: 'Rent',
      description:
        'Family-friendly 2 BHK near Kharadi-Wagholi corridor with podium garden view.',
      addressLine1: 'Tower D, Flat 305, Gardenia Phase II',
      addressLine2: 'Bakori Road',
      locality: 'Wagholi',
      city: 'Pune',
      state: 'Maharashtra',
      postalCode: '412207',
      country: 'India',
      landmark: 'Near JSPM College',
      builtUpArea: 1020,
      carpetArea: 785,
      areaUnit: 'sq.ft',
      bedroomCount: 2,
      bathroomCount: 2,
      balconyCount: 1,
      floorNumber: 3,
      totalFloors: 12,
      furnishingStatus: 'Unfurnished',
      parkingDetails: '1 Open Allocated Slot',
      amenities: ['Lift', 'Children Play Area', '24x7 Security'],
      possessionStatus: 'Available from Next Month',
      facing: 'West',
      ageOfProperty: '2 Years',
      salePrice: null,
      monthlyRent: 24500,
      securityDeposit: 60000,
      currencyCode: 'INR',
      isPriceNegotiable: true,
      propertyStatus: 'Available',
      sourceNotes: 'Inbound owner referral (Demo)',
      version: 1,
      createdAt: '2027-02-18T12:00:00.000Z',
      createdByUserId: 'usr-coord-001',
      createdByName: 'Sneha Joshi',
      updatedAt: null,
      updatedByUserId: null,
      updatedByName: null,
    },
    {
      propertyId: '33333333-3333-4333-8333-333333333005',
      propertyReference: 'PRP-2027-0089',
      propertyTitle: '3 BHK Parkview Residences — Phase III',
      propertyType: 'Apartment',
      listingType: 'Sale',
      description:
        'Spacious 3 BHK draft listing awaiting final floor-plan verification and photo upload.',
      addressLine1: 'Tower A, Flat 1202, Gera Parkview',
      addressLine2: 'Grant Road',
      locality: 'Kharadi',
      city: 'Pune',
      state: 'Maharashtra',
      postalCode: '411014',
      country: 'India',
      landmark: 'Near World Trade Center Pune',
      builtUpArea: 1540,
      carpetArea: 1185,
      areaUnit: 'sq.ft',
      bedroomCount: 3,
      bathroomCount: 3,
      balconyCount: 2,
      floorNumber: 12,
      totalFloors: 20,
      furnishingStatus: 'Unfurnished',
      parkingDetails: '1 Covered Slot',
      amenities: ['Swimming Pool', 'Gymnasium', 'Clubhouse'],
      possessionStatus: 'Ready to Move',
      facing: 'South-East',
      ageOfProperty: 'New Construction',
      salePrice: 14200000,
      monthlyRent: null,
      securityDeposit: null,
      currencyCode: 'INR',
      isPriceNegotiable: false,
      propertyStatus: 'Draft',
      sourceNotes: 'Draft inventory entry pending owner confirmation (Demo)',
      version: 1,
      createdAt: '2027-03-02T07:45:00.000Z',
      createdByUserId: 'usr-coord-001',
      createdByName: 'Sneha Joshi',
      updatedAt: null,
      updatedByUserId: null,
      updatedByName: null,
    },
    {
      propertyId: '33333333-3333-4333-8333-333333333006',
      propertyReference: 'PRP-2027-0012',
      propertyTitle: '3 BHK Forest County Resale Flat',
      propertyType: 'Flat',
      listingType: 'Sale',
      description: 'Completed resale benchmark record retained for historical portfolio audit.',
      addressLine1: 'Building F, Flat 401, Forest County',
      addressLine2: 'Kharadi Bypass',
      locality: 'Kharadi',
      city: 'Pune',
      state: 'Maharashtra',
      postalCode: '411014',
      country: 'India',
      landmark: 'Near Columbia Asia Hospital',
      builtUpArea: 1490,
      carpetArea: 1120,
      areaUnit: 'sq.ft',
      bedroomCount: 3,
      bathroomCount: 2,
      balconyCount: 2,
      floorNumber: 4,
      totalFloors: 14,
      furnishingStatus: 'Semi-Furnished',
      parkingDetails: '1 Covered Slot',
      amenities: ['Clubhouse', '24x7 Security', 'Rainwater Harvesting'],
      possessionStatus: 'Completed Resale',
      facing: 'East',
      ageOfProperty: '6 Years',
      salePrice: 12900000,
      monthlyRent: null,
      securityDeposit: null,
      currencyCode: 'INR',
      isPriceNegotiable: false,
      propertyStatus: 'Sold',
      sourceNotes: 'Closed Q1 transaction reference (Demo)',
      version: 3,
      createdAt: '2027-01-10T09:00:00.000Z',
      createdByUserId: 'usr-coord-001',
      createdByName: 'Sneha Joshi',
      updatedAt: '2027-02-28T17:30:00.000Z',
      updatedByUserId: 'usr-mgr-001',
      updatedByName: 'Rohan Kulkarni',
    },
  ];

  const ownerProperties: InternalOwnerPropertyRow[] = [
    {
      ownerPropertyId: '44444444-4444-4444-8444-444444444001',
      propertyId: '33333333-3333-4333-8333-333333333001',
      ownerId: '11111111-1111-4111-8111-111111111001',
      associationType: 'Primary Owner',
      effectiveFrom: '2027-02-14',
      effectiveTo: null,
      ownershipShare: 100,
      isPrimaryContact: true,
      associationStatus: 'Active',
      associationNotes: 'Primary operational contact for site visit access.',
      createdAt: '2027-02-14T09:30:00.000Z',
      createdByName: 'Sneha Joshi',
    },
    {
      ownerPropertyId: '44444444-4444-4444-8444-444444444002',
      propertyId: '33333333-3333-4333-8333-333333333002',
      ownerId: '11111111-1111-4111-8111-111111111002',
      associationType: 'Primary Owner',
      effectiveFrom: '2027-02-05',
      effectiveTo: null,
      ownershipShare: 100,
      isPrimaryContact: true,
      associationStatus: 'Active',
      associationNotes: 'Prefers evening confirmation calls.',
      createdAt: '2027-02-05T08:00:00.000Z',
      createdByName: 'Sneha Joshi',
    },
    {
      ownerPropertyId: '44444444-4444-4444-8444-444444444003',
      propertyId: '33333333-3333-4333-8333-333333333003',
      ownerId: '11111111-1111-4111-8111-111111111003',
      associationType: 'Primary Owner',
      effectiveFrom: '2027-01-22',
      effectiveTo: null,
      ownershipShare: 100,
      isPrimaryContact: true,
      associationStatus: 'Active',
      associationNotes: 'Corporate seller coordinator.',
      createdAt: '2027-01-22T10:15:00.000Z',
      createdByName: 'Rohan Kulkarni',
    },
    {
      ownerPropertyId: '44444444-4444-4444-8444-444444444004',
      propertyId: '33333333-3333-4333-8333-333333333004',
      ownerId: '11111111-1111-4111-8111-111111111001',
      associationType: 'Primary Owner',
      effectiveFrom: '2027-02-18',
      effectiveTo: null,
      ownershipShare: 100,
      isPrimaryContact: true,
      associationStatus: 'Active',
      associationNotes: 'Keys held at Kharadi office.',
      createdAt: '2027-02-18T12:00:00.000Z',
      createdByName: 'Sneha Joshi',
    },
    {
      ownerPropertyId: '44444444-4444-4444-8444-444444444005',
      propertyId: '33333333-3333-4333-8333-333333333005',
      ownerId: '11111111-1111-4111-8111-111111111002',
      associationType: 'Primary Owner',
      effectiveFrom: '2027-03-02',
      effectiveTo: null,
      ownershipShare: 100,
      isPrimaryContact: true,
      associationStatus: 'Active',
      associationNotes: 'Initial intake record.',
      createdAt: '2027-03-02T07:45:00.000Z',
      createdByName: 'Sneha Joshi',
    },
    {
      ownerPropertyId: '44444444-4444-4444-8444-444444444006',
      propertyId: '33333333-3333-4333-8333-333333333006',
      ownerId: '11111111-1111-4111-8111-111111111001',
      associationType: 'Primary Owner',
      effectiveFrom: '2026-08-01',
      effectiveTo: '2027-01-09',
      ownershipShare: 100,
      isPrimaryContact: false,
      associationStatus: 'Historical',
      associationNotes: 'Previous mandate closed prior to 2027 relisting.',
      createdAt: '2026-08-01T10:00:00.000Z',
      createdByName: 'Rohan Kulkarni',
    },
    {
      ownerPropertyId: '44444444-4444-4444-8444-444444444007',
      propertyId: '33333333-3333-4333-8333-333333333006',
      ownerId: '11111111-1111-4111-8111-111111111003',
      associationType: 'Authorized Representative',
      effectiveFrom: '2027-01-10',
      effectiveTo: null,
      ownershipShare: null,
      isPrimaryContact: true,
      associationStatus: 'Active',
      associationNotes: 'Authorized signatory for Q1 resale closing.',
      createdAt: '2027-01-10T09:00:00.000Z',
      createdByName: 'Sneha Joshi',
    },
  ];

  const activities = new Map<string, PropertyActivityEntry[]>();
  for (const prop of properties) {
    const entries: PropertyActivityEntry[] = [
      {
        id: crypto.randomUUID(),
        kind: 'AUDIT_EVENT',
        eventType: 'PROPERTY_CREATED',
        actorName: prop.createdByName,
        actorRole: 'Staff',
        timestamp: prop.createdAt,
        summary: `Created property ${prop.propertyReference} (${prop.listingType}) in "${prop.propertyStatus === 'Sold' ? 'Draft' : prop.propertyStatus}" status.`,
      },
    ];
    if (prop.propertyStatus === 'Sold') {
      entries.unshift({
        id: crypto.randomUUID(),
        kind: 'STATUS_CHANGE',
        eventType: 'STATUS_TRANSITION',
        actorName: 'Rohan Kulkarni',
        actorRole: 'Sales Manager',
        timestamp: prop.updatedAt ?? prop.createdAt,
        summary: 'Status changed from Under Offer to Sold.',
        previousStatus: 'Under Offer',
        newStatus: 'Sold',
        reason: 'Completed Q1 closing confirmation (Demo)',
      });
    } else if (prop.propertyStatus === 'Under Offer') {
      entries.unshift({
        id: crypto.randomUUID(),
        kind: 'STATUS_CHANGE',
        eventType: 'STATUS_TRANSITION',
        actorName: 'Rohan Kulkarni',
        actorRole: 'Sales Manager',
        timestamp: prop.updatedAt ?? prop.createdAt,
        summary: 'Status changed from Available to Under Offer.',
        previousStatus: 'Available',
        newStatus: 'Under Offer',
        reason: 'Active commercial offer under review (Demo)',
      });
    }
    activities.set(prop.propertyId, entries);
  }

  return {
    properties,
    ownerProperties,
    images: [],
    activities,
  };
}

export function createConsultancyPreviewStore(options?: {
  seedOwners?: boolean;
  seedProperties?: boolean;
}): PropertyRepository & OwnerRepository {
  const seedOwners = options?.seedOwners ?? true;
  const seedProperties = options?.seedProperties ?? true;

  const seededIdentity = seedOwners
    ? createSeedPartiesAndOwners()
    : {
        parties: [],
        owners: [],
        ownerActivities: new Map<string, OwnerActivityEntry[]>(),
      };

  const initial = seedProperties
    ? createInitialProperties()
    : {
        properties: [],
        ownerProperties: [],
        images: [],
        activities: new Map<string, PropertyActivityEntry[]>(),
      };

  const parties: PartyRecord[] = seededIdentity.parties;
  const owners: OwnerRoleRecord[] = seededIdentity.owners;
  const properties: PropertyRecord[] = initial.properties;
  const ownerProperties: InternalOwnerPropertyRow[] = initial.ownerProperties;
  const images: PropertyImageRecord[] = initial.images;
  const propertyActivities: Map<string, PropertyActivityEntry[]> = initial.activities;
  const ownerActivities: Map<string, OwnerActivityEntry[]> = seededIdentity.ownerActivities;

  let propertyRefSeq = 90;
  let ownerRefSeq = 10;

  function shouldMaskContacts(actor?: ActorContext): boolean {
    if (!actor) return false;
    return actor.roleCode === 'ADMINISTRATOR';
  }

  function canActorEditOwner(owner: OwnerRoleRecord, actor: OwnerActorContext): boolean {
    if (actor.roleCode === 'SALES_MANAGER' || actor.roleCode === 'OPERATIONS_COORDINATOR') {
      return true;
    }
    if (actor.roleCode === 'REAL_ESTATE_AGENT') {
      return owner.createdByUserId === actor.userId;
    }
    return false;
  }

  function canActorManageAssociations(actor: OwnerActorContext): boolean {
    return actor.roleCode === 'SALES_MANAGER' || actor.roleCode === 'OPERATIONS_COORDINATOR';
  }

  function findPartyById(partyId: string): PartyRecord | null {
    return parties.find((p) => p.partyId === partyId) ?? null;
  }

  function findOwnerOrThrow(ownerId: string): { owner: OwnerRoleRecord; party: PartyRecord } {
    const owner = owners.find((o) => o.ownerId === ownerId);
    if (!owner) {
      throw new AppError(404, 'ERR-006', `Owner record "${ownerId}" was not found.`);
    }
    const party = findPartyById(owner.partyId);
    if (!party) {
      throw new AppError(500, 'ERR-006', `Linked Party record for owner "${ownerId}" is missing.`);
    }
    return { owner, party };
  }

  function findPropertyOrThrow(propertyId: string): PropertyRecord {
    const prop = properties.find((p) => p.propertyId === propertyId);
    if (!prop) {
      throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
    }
    return prop;
  }

  function toOwnerSummary(owner: OwnerRoleRecord): OwnerSummaryRecord {
    const party = findPartyById(owner.partyId);
    return {
      ownerId: owner.ownerId,
      partyId: owner.partyId,
      ownerReference: owner.ownerReference,
      displayName: party?.displayName ?? owner.ownerReference,
      ownerType: owner.ownerType,
      ownerStatus: owner.ownerStatus,
      primaryPhone: party?.primaryPhone ?? null,
      primaryEmail: party?.primaryEmail ?? null,
      city: party?.city ?? null,
      isDemoRecord: owner.isDemoRecord,
    };
  }

  function hydrateOwnerPropertyRecord(
    row: InternalOwnerPropertyRow,
    actor?: ActorContext,
  ): OwnerPropertyRecord {
    const owner = owners.find((o) => o.ownerId === row.ownerId);
    const party = owner ? findPartyById(owner.partyId) : null;
    const masked = shouldMaskContacts(actor);
    return {
      ownerPropertyId: row.ownerPropertyId,
      propertyId: row.propertyId,
      ownerId: row.ownerId,
      ownerReference: owner?.ownerReference ?? 'OWN-UNKNOWN',
      ownerDisplayName: party?.displayName ?? 'Unknown Owner',
      ownerPhone: masked ? maskPhoneNumber(party?.primaryPhone ?? null) : (party?.primaryPhone ?? null),
      ownerEmail: masked ? maskEmailAddress(party?.primaryEmail ?? null) : (party?.primaryEmail ?? null),
      associationType: row.associationType,
      effectiveFrom: row.effectiveFrom,
      effectiveTo: row.effectiveTo,
      ownershipShare: row.ownershipShare,
      isPrimaryContact: row.isPrimaryContact,
      associationStatus: row.associationStatus,
      associationNotes: row.associationNotes,
      createdAt: row.createdAt,
      createdByName: row.createdByName,
    };
  }

  function hydrateOwnerPropertySummary(row: InternalOwnerPropertyRow): OwnerPropertySummary {
    const prop = properties.find((p) => p.propertyId === row.propertyId);
    return {
      ownerPropertyId: row.ownerPropertyId,
      propertyId: row.propertyId,
      propertyReference: prop?.propertyReference ?? 'PRP-UNKNOWN',
      propertyTitle: prop?.propertyTitle ?? 'Unknown Property',
      propertyType: prop?.propertyType ?? 'Apartment',
      listingType: prop?.listingType ?? 'Sale',
      locality: prop?.locality ?? '—',
      city: prop?.city ?? '—',
      propertyStatus: prop?.propertyStatus ?? 'Unknown',
      associationType: row.associationType,
      effectiveFrom: row.effectiveFrom,
      effectiveTo: row.effectiveTo,
      ownershipShare: row.ownershipShare,
      isPrimaryContact: row.isPrimaryContact,
      associationStatus: row.associationStatus,
      associationNotes: row.associationNotes,
      createdAt: row.createdAt,
      createdByName: row.createdByName,
    };
  }

  function getActivePrimaryOwnerAssociation(propertyId: string): InternalOwnerPropertyRow | null {
    return (
      ownerProperties.find(
        (op) =>
          op.propertyId === propertyId &&
          op.associationStatus === 'Active' &&
          op.isPrimaryContact,
      ) ??
      ownerProperties.find(
        (op) => op.propertyId === propertyId && op.associationStatus === 'Active',
      ) ??
      null
    );
  }

  function recordPropertyActivity(propertyId: string, entry: PropertyActivityEntry): void {
    const existing = propertyActivities.get(propertyId) ?? [];
    existing.unshift(entry);
    propertyActivities.set(propertyId, existing);
  }

  function recordOwnerActivity(ownerId: string, entry: OwnerActivityEntry): void {
    const existing = ownerActivities.get(ownerId) ?? [];
    existing.unshift(entry);
    ownerActivities.set(ownerId, existing);
  }

  function generateUniquePropertyReference(): string {
    const year = new Date().getFullYear();
    let candidate = '';
    do {
      propertyRefSeq += 1;
      candidate = `PRP-${year}-${String(propertyRefSeq).padStart(4, '0')}`;
    } while (
      properties.some((p) => p.propertyReference.toLowerCase() === candidate.toLowerCase())
    );
    return candidate;
  }

  function generateUniqueOwnerReference(): string {
    const year = new Date().getFullYear();
    let candidate = '';
    do {
      ownerRefSeq += 1;
      candidate = `OWN-${year}-${String(ownerRefSeq).padStart(4, '0')}`;
    } while (owners.some((o) => o.ownerReference.toLowerCase() === candidate.toLowerCase()));
    return candidate;
  }

  function buildPropertyListItem(prop: PropertyRecord): PropertyListItem {
    const activeOwnerRow = getActivePrimaryOwnerAssociation(prop.propertyId);
    const activeOwner = activeOwnerRow ? hydrateOwnerPropertyRecord(activeOwnerRow) : null;
    const propImages = images.filter((img) => img.propertyId === prop.propertyId);
    const primaryImage = propImages.find((img) => img.isPrimary) ?? propImages[0] ?? null;

    return {
      propertyId: prop.propertyId,
      propertyReference: prop.propertyReference,
      propertyTitle: prop.propertyTitle,
      propertyType: prop.propertyType,
      listingType: prop.listingType,
      locality: prop.locality,
      city: prop.city,
      bedroomCount: prop.bedroomCount,
      builtUpArea: prop.builtUpArea,
      carpetArea: prop.carpetArea,
      areaUnit: prop.areaUnit,
      salePrice: prop.salePrice,
      monthlyRent: prop.monthlyRent,
      currencyCode: prop.currencyCode,
      propertyStatus: prop.propertyStatus,
      primaryOwnerId: activeOwner?.ownerId ?? null,
      primaryOwnerName: activeOwner?.ownerDisplayName ?? null,
      primaryImageUrl: primaryImage?.previewDataUrl ?? null,
      imageCount: propImages.length,
      version: prop.version,
      createdAt: prop.createdAt,
      updatedAt: prop.updatedAt,
    };
  }

  function buildPropertyDetailResponse(
    prop: PropertyRecord,
    actor: ActorContext,
  ): PropertyDetailResponse {
    const history = ownerProperties
      .filter((op) => op.propertyId === prop.propertyId)
      .sort((a, b) => {
        if (a.associationStatus === 'Active' && b.associationStatus !== 'Active') return -1;
        if (a.associationStatus !== 'Active' && b.associationStatus === 'Active') return 1;
        if (a.isPrimaryContact !== b.isPrimaryContact) return a.isPrimaryContact ? -1 : 1;
        return b.effectiveFrom.localeCompare(a.effectiveFrom);
      })
      .map((row) => hydrateOwnerPropertyRecord(row, actor));

    const currentOwner =
      history.find((op) => op.associationStatus === 'Active' && op.isPrimaryContact) ??
      history.find((op) => op.associationStatus === 'Active') ??
      null;

    const propImages = images
      .filter((img) => img.propertyId === prop.propertyId)
      .sort((a, b) => a.displayOrder - b.displayOrder);
    const propActivityList = [...(propertyActivities.get(prop.propertyId) ?? [])];

    return {
      meta: PERSISTENCE_META,
      property: { ...prop, amenities: [...prop.amenities] },
      currentOwner,
      ownerHistory: history,
      images: propImages,
      activityHistory: propActivityList,
      allowedNextStatuses: getAllowedStatusTransitionsForProperty(
        prop.propertyStatus,
        prop.listingType,
        actor.roleCode,
      ),
      relatedModules: {
        enquiriesCount: 0,
        negotiationsCount: 0,
        transactionsCount: 0,
        statusNote:
          'Related Enquiries, Negotiations, and Transactions modules are scheduled for later stages. No live linked records exist yet.',
      },
    };
  }

  function sortAssociationsChronologically(rows: InternalOwnerPropertyRow[]): InternalOwnerPropertyRow[] {
    return [...rows].sort((a, b) => {
      if (a.associationStatus === 'Active' && b.associationStatus !== 'Active') return -1;
      if (a.associationStatus !== 'Active' && b.associationStatus === 'Active') return 1;
      if (a.isPrimaryContact !== b.isPrimaryContact) return a.isPrimaryContact ? -1 : 1;
      return b.effectiveFrom.localeCompare(a.effectiveFrom);
    });
  }

  function buildOwnerDetailResponse(
    owner: OwnerRoleRecord,
    party: PartyRecord,
    actor: OwnerActorContext,
  ): OwnerDetailResponse {
    const masked = shouldMaskContacts(actor);
    const partyCopy: PartyRecord = masked
      ? {
          ...party,
          primaryPhone: maskPhoneNumber(party.primaryPhone),
          alternatePhone: maskPhoneNumber(party.alternatePhone),
          primaryEmail: maskEmailAddress(party.primaryEmail),
          alternateEmail: maskEmailAddress(party.alternateEmail),
        }
      : { ...party };

    const allAssociations = sortAssociationsChronologically(
      ownerProperties.filter((op) => op.ownerId === owner.ownerId),
    ).map(hydrateOwnerPropertySummary);

    const currentProperties = allAssociations.filter((a) => a.associationStatus === 'Active');

    return {
      meta: PERSISTENCE_META,
      owner: { ...owner },
      party: partyCopy,
      contactMasked: masked,
      canEdit: canActorEditOwner(owner, actor),
      canChangeStatus: actor.roleCode === 'SALES_MANAGER' || actor.roleCode === 'OPERATIONS_COORDINATOR',
      canManageAssociations: canActorManageAssociations(actor),
      currentProperties,
      ownershipHistory: allAssociations,
      activityHistory: [...(ownerActivities.get(owner.ownerId) ?? [])],
      relatedModules: {
        enquiriesCount: 0,
        negotiationsCount: 0,
        transactionsCount: 0,
        statusNote:
          'Enquiries, Negotiations, and Transactions are scheduled in upcoming stages. Only verified Property and Ownership History records are shown.',
      },
    };
  }

  function findDuplicatePartiesInternal(params: {
    displayName?: string;
    firstName?: string;
    lastName?: string;
    organizationName?: string;
    primaryPhone?: string;
    primaryEmail?: string;
    excludePartyId?: string;
  }): DuplicatePartyCandidate[] {
    const phoneDigits = normalizePhoneForMatch(params.primaryPhone);
    const emailLower = params.primaryEmail?.trim().toLowerCase() ?? '';
    const fullName = (
      params.displayName?.trim() ||
      params.organizationName?.trim() ||
      [params.firstName, params.lastName].filter(Boolean).join(' ').trim()
    ).toLowerCase();

    if (!phoneDigits && !emailLower && !fullName) {
      return [];
    }

    const candidates: DuplicatePartyCandidate[] = [];

    for (const party of parties) {
      if (params.excludePartyId && party.partyId === params.excludePartyId) {
        continue;
      }

      const reasons: string[] = [];
      const partyPrimaryDigits = normalizePhoneForMatch(party.primaryPhone);
      const partyAltDigits = normalizePhoneForMatch(party.alternatePhone);
      if (
        phoneDigits &&
        phoneDigits.length >= 7 &&
        (partyPrimaryDigits === phoneDigits || partyAltDigits === phoneDigits)
      ) {
        reasons.push('Matching phone number');
      }

      if (
        emailLower &&
        (party.primaryEmail?.toLowerCase() === emailLower ||
          party.alternateEmail?.toLowerCase() === emailLower)
      ) {
        reasons.push('Matching email address');
      }

      const cleanPartyName = party.displayName.replace(/\s*\(Demo[^)]*\)\s*/gi, '').trim().toLowerCase();
      const orgLower = party.organizationName?.trim().toLowerCase() ?? '';
      if (
        fullName &&
        fullName.length >= 3 &&
        (cleanPartyName === fullName ||
          party.displayName.toLowerCase() === fullName ||
          (orgLower && orgLower === fullName))
      ) {
        reasons.push('Matching party / organization name');
      }

      if (reasons.length > 0) {
        const linkedOwner = owners.find((o) => o.partyId === party.partyId) ?? null;
        candidates.push({
          partyId: party.partyId,
          partyType: party.partyType,
          displayName: party.displayName,
          primaryPhone: party.primaryPhone,
          primaryEmail: party.primaryEmail,
          city: party.city,
          locality: party.locality,
          existingOwnerId: linkedOwner?.ownerId ?? null,
          existingOwnerReference: linkedOwner?.ownerReference ?? null,
          existingRoles: party.existingRoles ?? (linkedOwner ? ['Owner'] : []),
          matchReasons: reasons,
        });
      }
    }

    return candidates;
  }

  function getOwnerSummaryById(
    ownerId: string,
    opts?: { simulateEmpty?: boolean },
  ): OwnerSummaryRecord | null {
    if (opts?.simulateEmpty) return null;
    const owner = owners.find((o) => o.ownerId === ownerId);
    return owner ? toOwnerSummary(owner) : null;
  }

  function getSortedPropertyImages(propertyId: string): PropertyImageRecord[] {
    findPropertyOrThrow(propertyId);
    return images
      .filter((img) => img.propertyId === propertyId)
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }

  function buildPropertyOwnersResponse(
    propertyId: string,
    actor: OwnerActorContext,
  ): PropertyOwnerAssociationsResponse {
    const prop = findPropertyOrThrow(propertyId);
    const history = sortAssociationsChronologically(
      ownerProperties.filter((op) => op.propertyId === propertyId),
    ).map((row) => hydrateOwnerPropertyRecord(row, actor));

    return {
      meta: PERSISTENCE_META,
      propertyId: prop.propertyId,
      propertyReference: prop.propertyReference,
      propertyTitle: prop.propertyTitle,
      currentOwners: history.filter((item) => item.associationStatus === 'Active'),
      history,
    };
  }

  return {
    // ------------------------------------------------------------------------
    // Shared Persistence Metadata
    // ------------------------------------------------------------------------
    getPersistenceMeta(): PersistenceMetadata {
      return PERSISTENCE_META;
    },

    // ------------------------------------------------------------------------
    // Stage 2 PropertyRepository Methods
    // ------------------------------------------------------------------------
    listOwners(opts): OwnerSummaryRecord[] {
      if (opts?.simulateEmpty) {
        return [];
      }
      const q = opts?.search?.trim().toLowerCase() ?? '';
      return owners
        .filter((owner) => owner.ownerStatus === 'Active')
        .map(toOwnerSummary)
        .filter((summary) => {
          if (!q) return true;
          return (
            summary.displayName.toLowerCase().includes(q) ||
            summary.ownerReference.toLowerCase().includes(q) ||
            (summary.primaryPhone ?? '').toLowerCase().includes(q)
          );
        });
    },

    getOwnerById(ownerId: string, opts): OwnerSummaryRecord | null {
      return getOwnerSummaryById(ownerId, opts);
    },

    listProperties(query: PropertyListQuery): PropertyListResponse {
      const search = query.search?.trim().toLowerCase() ?? '';
      const statusFilter = query.status?.trim() ?? '';
      const typeFilter = query.propertyType?.trim() ?? '';
      const listingFilter = query.listingType?.trim() ?? '';
      const localityFilter = query.locality?.trim().toLowerCase() ?? '';
      const minPrice =
        query.minPrice !== undefined && query.minPrice !== '' ? Number(query.minPrice) : null;
      const maxPrice =
        query.maxPrice !== undefined && query.maxPrice !== '' ? Number(query.maxPrice) : null;

      if (minPrice !== null && !Number.isFinite(minPrice)) {
        throw new AppError(400, 'ERR-003', 'Minimum price filter must be a valid number.');
      }
      if (maxPrice !== null && !Number.isFinite(maxPrice)) {
        throw new AppError(400, 'ERR-003', 'Maximum price filter must be a valid number.');
      }
      if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) {
        throw new AppError(
          400,
          'ERR-003',
          'Minimum price filter cannot exceed maximum price filter.',
        );
      }

      const filtered = properties.filter((prop) => {
        if (search) {
          const activeOwner = getActivePrimaryOwnerAssociation(prop.propertyId);
          const ownerDisplayName = activeOwner
            ? hydrateOwnerPropertyRecord(activeOwner).ownerDisplayName.toLowerCase()
            : '';
          const matchesSearch =
            prop.propertyReference.toLowerCase().includes(search) ||
            prop.propertyTitle.toLowerCase().includes(search) ||
            prop.locality.toLowerCase().includes(search) ||
            prop.addressLine1.toLowerCase().includes(search) ||
            ownerDisplayName.includes(search);
          if (!matchesSearch) return false;
        }
        if (statusFilter && statusFilter !== 'ALL' && prop.propertyStatus !== statusFilter) {
          return false;
        }
        if (typeFilter && typeFilter !== 'ALL' && prop.propertyType !== typeFilter) {
          return false;
        }
        if (listingFilter && listingFilter !== 'ALL' && prop.listingType !== listingFilter) {
          return false;
        }
        if (
          localityFilter &&
          localityFilter !== 'all' &&
          prop.locality.toLowerCase() !== localityFilter
        ) {
          return false;
        }

        const effectiveAmount = prop.listingType === 'Sale' ? prop.salePrice : prop.monthlyRent;
        if (minPrice !== null && (effectiveAmount === null || effectiveAmount < minPrice)) {
          return false;
        }
        if (maxPrice !== null && (effectiveAmount === null || effectiveAmount > maxPrice)) {
          return false;
        }
        return true;
      });

      const sorted = [...filtered].sort((a, b) => {
        const aTime = new Date(a.updatedAt ?? a.createdAt).getTime();
        const bTime = new Date(b.updatedAt ?? b.createdAt).getTime();
        return bTime - aTime;
      });

      const pageRaw = Number.parseInt(query.page ?? '1', 10);
      const sizeRaw = Number.parseInt(query.pageSize ?? '10', 10);
      const pageSize = Number.isFinite(sizeRaw) && sizeRaw >= 1 ? Math.min(sizeRaw, 50) : 10;
      const totalItems = sorted.length;
      const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
      const page = Number.isFinite(pageRaw) && pageRaw >= 1 ? Math.min(pageRaw, totalPages) : 1;

      const offset = (page - 1) * pageSize;
      const pageRows = sorted.slice(offset, offset + pageSize).map(buildPropertyListItem);

      const availableLocalities = Array.from(
        new Set(properties.map((prop) => prop.locality)),
      ).sort((a, b) => a.localeCompare(b));

      return {
        meta: PERSISTENCE_META,
        items: pageRows,
        pagination: {
          page,
          pageSize,
          totalItems,
          totalPages,
        },
        availableLocalities,
      };
    },

    getPropertyDetails(propertyId: string, actor: ActorContext): PropertyDetailResponse {
      const prop = findPropertyOrThrow(propertyId);
      return buildPropertyDetailResponse(prop, actor);
    },

    createProperty(
      input: CreatePropertyInput,
      actor: ActorContext,
      opts?: { simulateEmptyOwners?: boolean },
    ): PropertyDetailResponse {
      const ownerSummary = getOwnerSummaryById(input.ownerId, {
        simulateEmpty: opts?.simulateEmptyOwners,
      });
      if (!ownerSummary || ownerSummary.ownerStatus !== 'Active') {
        throw new AppError(
          400,
          'ERR-003',
          'Selected owner record does not exist or is inactive. Register or select an active owner first.',
          { fieldErrors: { ownerId: 'Selected active owner does not exist.' } },
        );
      }

      if (input.propertyReference) {
        const duplicate = properties.some(
          (p) => p.propertyReference.toLowerCase() === input.propertyReference!.toLowerCase(),
        );
        if (duplicate) {
          throw new AppError(
            409,
            'ERR-004',
            `Property reference "${input.propertyReference}" already exists. Property codes must be unique.`,
            { fieldErrors: { propertyReference: 'Property reference already exists.' } },
          );
        }
      }

      const nowIso = new Date().toISOString();
      const todayDate = nowIso.slice(0, 10);
      const propertyId = crypto.randomUUID();
      const propertyReference = input.propertyReference ?? generateUniquePropertyReference();

      const newProp: PropertyRecord = {
        propertyId,
        propertyReference,
        propertyTitle: input.propertyTitle,
        propertyType: input.propertyType,
        listingType: input.listingType,
        description: input.description ?? null,
        addressLine1: input.addressLine1,
        addressLine2: input.addressLine2 ?? null,
        locality: input.locality,
        city: input.city,
        state: input.state,
        postalCode: input.postalCode,
        country: input.country ?? 'India',
        landmark: input.landmark ?? null,
        builtUpArea: input.builtUpArea ?? null,
        carpetArea: input.carpetArea ?? null,
        areaUnit: input.areaUnit ?? null,
        bedroomCount: input.bedroomCount ?? null,
        bathroomCount: input.bathroomCount ?? null,
        balconyCount: input.balconyCount ?? null,
        floorNumber: input.floorNumber ?? null,
        totalFloors: input.totalFloors ?? null,
        furnishingStatus: input.furnishingStatus ?? null,
        parkingDetails: input.parkingDetails ?? null,
        amenities: input.amenities ?? [],
        possessionStatus: input.possessionStatus ?? null,
        facing: input.facing ?? null,
        ageOfProperty: input.ageOfProperty ?? null,
        salePrice: input.listingType === 'Sale' ? (input.salePrice ?? null) : null,
        monthlyRent: input.listingType === 'Rent' ? (input.monthlyRent ?? null) : null,
        securityDeposit: input.listingType === 'Rent' ? (input.securityDeposit ?? null) : null,
        currencyCode: input.currencyCode ?? 'INR',
        isPriceNegotiable: Boolean(input.isPriceNegotiable),
        propertyStatus: input.propertyStatus ?? 'Available',
        sourceNotes: input.sourceNotes ?? null,
        version: 1,
        createdAt: nowIso,
        createdByUserId: actor.userId,
        createdByName: actor.displayName,
        updatedAt: null,
        updatedByUserId: null,
        updatedByName: null,
      };

      const ownerAssoc: InternalOwnerPropertyRow = {
        ownerPropertyId: crypto.randomUUID(),
        propertyId,
        ownerId: ownerSummary.ownerId,
        associationType: input.associationType ?? 'Primary Owner',
        effectiveFrom: todayDate,
        effectiveTo: null,
        ownershipShare: input.ownershipShare ?? 100,
        isPrimaryContact: true,
        associationStatus: 'Active',
        associationNotes: input.associationNotes ?? null,
        createdAt: nowIso,
        createdByName: actor.displayName,
      };

      properties.unshift(newProp);
      ownerProperties.push(ownerAssoc);

      recordPropertyActivity(propertyId, {
        id: crypto.randomUUID(),
        kind: 'AUDIT_EVENT',
        eventType: 'PROPERTY_CREATED',
        actorName: actor.displayName,
        actorRole: actor.roleName,
        timestamp: nowIso,
        summary: `Registered property ${propertyReference} (${newProp.listingType}) with owner ${ownerSummary.ownerReference}.`,
      });

      recordOwnerActivity(ownerSummary.ownerId, {
        id: crypto.randomUUID(),
        kind: 'ASSOCIATION_EVENT',
        eventType: 'PROPERTY_ASSOCIATED',
        actorName: actor.displayName,
        actorRole: actor.roleName,
        timestamp: nowIso,
        summary: `Associated with property ${propertyReference} (${newProp.propertyTitle}) as ${ownerAssoc.associationType}.`,
      });

      return buildPropertyDetailResponse(newProp, actor);
    },

    updateProperty(
      propertyId: string,
      input: UpdatePropertyInput,
      actor: ActorContext,
    ): PropertyDetailResponse {
      const prop = findPropertyOrThrow(propertyId);

      if (prop.version !== input.version) {
        throw new AppError(
          409,
          'ERR-007',
          `Concurrency conflict: Property ${prop.propertyReference} was modified by another user (expected version ${input.version}, current version ${prop.version}). Reload the latest record before saving.`,
        );
      }

      const nowIso = new Date().toISOString();
      const todayDate = nowIso.slice(0, 10);

      if (input.ownerId) {
        const nextOwner = getOwnerSummaryById(input.ownerId);
        if (!nextOwner) {
          throw new AppError(
            400,
            'ERR-003',
            'Selected owner record does not exist.',
            { fieldErrors: { ownerId: 'Selected owner does not exist.' } },
          );
        }

        const currentActive = getActivePrimaryOwnerAssociation(propertyId);
        if (!currentActive || currentActive.ownerId !== nextOwner.ownerId) {
          if (nextOwner.ownerStatus !== 'Active') {
            throw new AppError(
              400,
              'ERR-005',
              `Cannot assign inactive owner ${nextOwner.ownerReference} to a property.`,
              { fieldErrors: { ownerId: 'Select an Active owner record.' } },
            );
          }

          if (currentActive) {
            currentActive.effectiveTo = todayDate;
            currentActive.associationStatus = 'Historical';
            currentActive.isPrimaryContact = false;
            currentActive.updatedAt = nowIso;
            currentActive.updatedByUserId = actor.userId;
            currentActive.updatedByName = actor.displayName;

            recordOwnerActivity(currentActive.ownerId, {
              id: crypto.randomUUID(),
              kind: 'ASSOCIATION_EVENT',
              eventType: 'ASSOCIATION_ENDED',
              actorName: actor.displayName,
              actorRole: actor.roleName,
              timestamp: nowIso,
              summary: `Primary ownership association for ${prop.propertyReference} ended (${todayDate}); retained in ownership history.`,
            });
          }

          const newAssoc: InternalOwnerPropertyRow = {
            ownerPropertyId: crypto.randomUUID(),
            propertyId,
            ownerId: nextOwner.ownerId,
            associationType: input.associationType ?? 'Primary Owner',
            effectiveFrom: todayDate,
            effectiveTo: null,
            ownershipShare: input.ownershipShare ?? 100,
            isPrimaryContact: true,
            associationStatus: 'Active',
            associationNotes: input.associationNotes ?? null,
            createdAt: nowIso,
            createdByName: actor.displayName,
          };
          ownerProperties.push(newAssoc);

          recordPropertyActivity(propertyId, {
            id: crypto.randomUUID(),
            kind: 'AUDIT_EVENT',
            eventType: 'OWNER_ASSOCIATION_UPDATED',
            actorName: actor.displayName,
            actorRole: actor.roleName,
            timestamp: nowIso,
            summary: `Updated primary owner association to ${nextOwner.ownerReference} (${nextOwner.displayName}); prior ownership history preserved.`,
          });

          recordOwnerActivity(nextOwner.ownerId, {
            id: crypto.randomUUID(),
            kind: 'ASSOCIATION_EVENT',
            eventType: 'PROPERTY_ASSOCIATED',
            actorName: actor.displayName,
            actorRole: actor.roleName,
            timestamp: nowIso,
            summary: `Assigned as ${newAssoc.associationType} for ${prop.propertyReference} (${prop.propertyTitle}).`,
          });
        } else {
          if (input.associationType) {
            currentActive.associationType = input.associationType;
          }
          if (input.ownershipShare !== undefined) {
            currentActive.ownershipShare = input.ownershipShare;
          }
          if (input.associationNotes !== undefined) {
            currentActive.associationNotes = input.associationNotes;
          }
          currentActive.updatedAt = nowIso;
          currentActive.updatedByUserId = actor.userId;
          currentActive.updatedByName = actor.displayName;
        }
      }

      prop.propertyTitle = input.propertyTitle;
      prop.propertyType = input.propertyType;
      prop.listingType = input.listingType;
      prop.description = input.description ?? null;
      prop.addressLine1 = input.addressLine1;
      prop.addressLine2 = input.addressLine2 ?? null;
      prop.locality = input.locality;
      prop.city = input.city;
      prop.state = input.state;
      prop.postalCode = input.postalCode;
      prop.country = input.country ?? 'India';
      prop.landmark = input.landmark ?? null;
      prop.builtUpArea = input.builtUpArea ?? null;
      prop.carpetArea = input.carpetArea ?? null;
      prop.areaUnit = input.areaUnit ?? null;
      prop.bedroomCount = input.bedroomCount ?? null;
      prop.bathroomCount = input.bathroomCount ?? null;
      prop.balconyCount = input.balconyCount ?? null;
      prop.floorNumber = input.floorNumber ?? null;
      prop.totalFloors = input.totalFloors ?? null;
      prop.furnishingStatus = input.furnishingStatus ?? null;
      prop.parkingDetails = input.parkingDetails ?? null;
      prop.amenities = input.amenities ?? [];
      prop.possessionStatus = input.possessionStatus ?? null;
      prop.facing = input.facing ?? null;
      prop.ageOfProperty = input.ageOfProperty ?? null;
      prop.salePrice = input.listingType === 'Sale' ? (input.salePrice ?? null) : null;
      prop.monthlyRent = input.listingType === 'Rent' ? (input.monthlyRent ?? null) : null;
      prop.securityDeposit =
        input.listingType === 'Rent' ? (input.securityDeposit ?? null) : null;
      prop.currencyCode = input.currencyCode ?? 'INR';
      prop.isPriceNegotiable = Boolean(input.isPriceNegotiable);
      prop.sourceNotes = input.sourceNotes ?? null;
      prop.version += 1;
      prop.updatedAt = nowIso;
      prop.updatedByUserId = actor.userId;
      prop.updatedByName = actor.displayName;

      recordPropertyActivity(propertyId, {
        id: crypto.randomUUID(),
        kind: 'AUDIT_EVENT',
        eventType: 'PROPERTY_UPDATED',
        actorName: actor.displayName,
        actorRole: actor.roleName,
        timestamp: nowIso,
        summary: `Updated property details for ${prop.propertyReference} (version ${prop.version}).`,
      });

      return buildPropertyDetailResponse(prop, actor);
    },

    changePropertyStatus(
      propertyId: string,
      input: ChangePropertyStatusInput,
      actor: ActorContext,
    ): PropertyDetailResponse {
      const prop = findPropertyOrThrow(propertyId);

      if (prop.version !== input.version) {
        throw new AppError(
          409,
          'ERR-007',
          `Concurrency conflict: Property ${prop.propertyReference} was modified by another user (expected version ${input.version}, current version ${prop.version}). Reload before changing status.`,
        );
      }

      const previousStatus = prop.propertyStatus;
      const nowIso = new Date().toISOString();

      prop.propertyStatus = input.newStatus;
      prop.version += 1;
      prop.updatedAt = nowIso;
      prop.updatedByUserId = actor.userId;
      prop.updatedByName = actor.displayName;

      recordPropertyActivity(propertyId, {
        id: crypto.randomUUID(),
        kind: 'STATUS_CHANGE',
        eventType: 'STATUS_TRANSITION',
        actorName: actor.displayName,
        actorRole: actor.roleName,
        timestamp: nowIso,
        summary: `Status changed from "${previousStatus}" to "${input.newStatus}".`,
        previousStatus,
        newStatus: input.newStatus,
        reason: input.reason ?? null,
      });

      return buildPropertyDetailResponse(prop, actor);
    },

    listPropertyImages(propertyId: string): PropertyImageRecord[] {
      return getSortedPropertyImages(propertyId);
    },

    addPropertyImage(
      propertyId: string,
      input: UploadPropertyImageInput,
      actor: ActorContext,
    ): PropertyImageRecord[] {
      findPropertyOrThrow(propertyId);
      const existing = images.filter((img) => img.propertyId === propertyId);
      const imageId = crypto.randomUUID();
      const shouldBePrimary = Boolean(input.setAsPrimary) || existing.length === 0;

      if (shouldBePrimary) {
        for (const img of existing) {
          img.isPrimary = false;
        }
      }

      const safeName = input.fileName.replace(/[^A-Za-z0-9._-]/g, '_');
      const nowIso = new Date().toISOString();

      const record: PropertyImageRecord = {
        propertyImageId: imageId,
        propertyId,
        fileName: input.fileName,
        mimeType: input.mimeType,
        fileSizeBytes: input.fileSizeBytes,
        storageReference: `pending-object-storage://propconnect/properties/${propertyId}/${imageId}-${safeName}`,
        previewDataUrl: input.previewDataUrl ?? null,
        displayOrder: existing.length + 1,
        isPrimary: shouldBePrimary,
        uploadedAt: nowIso,
        uploadedByUserId: actor.userId,
        uploadedByName: actor.displayName,
        storageStatus: 'pending-object-storage',
      };

      images.push(record);
      recordPropertyActivity(propertyId, {
        id: crypto.randomUUID(),
        kind: 'AUDIT_EVENT',
        eventType: 'IMAGE_ADDED',
        actorName: actor.displayName,
        actorRole: actor.roleName,
        timestamp: nowIso,
        summary: `Added image metadata "${input.fileName}" (${shouldBePrimary ? 'Primary' : 'Gallery'}).`,
      });

      return getSortedPropertyImages(propertyId);
    },

    setPrimaryPropertyImage(
      propertyId: string,
      imageId: string,
      actor: ActorContext,
    ): PropertyImageRecord[] {
      findPropertyOrThrow(propertyId);
      const existing = images.filter((img) => img.propertyId === propertyId);
      const target = existing.find((img) => img.propertyImageId === imageId);
      if (!target) {
        throw new AppError(404, 'ERR-006', `Property image "${imageId}" was not found.`);
      }

      for (const img of existing) {
        img.isPrimary = img.propertyImageId === imageId;
      }

      recordPropertyActivity(propertyId, {
        id: crypto.randomUUID(),
        kind: 'AUDIT_EVENT',
        eventType: 'PRIMARY_IMAGE_CHANGED',
        actorName: actor.displayName,
        actorRole: actor.roleName,
        timestamp: new Date().toISOString(),
        summary: `Set "${target.fileName}" as primary property image.`,
      });

      return getSortedPropertyImages(propertyId);
    },

    deletePropertyImage(
      propertyId: string,
      imageId: string,
      actor: ActorContext,
    ): PropertyImageRecord[] {
      findPropertyOrThrow(propertyId);
      const idx = images.findIndex(
        (img) => img.propertyId === propertyId && img.propertyImageId === imageId,
      );
      if (idx === -1) {
        throw new AppError(404, 'ERR-006', `Property image "${imageId}" was not found.`);
      }

      const [removed] = images.splice(idx, 1);
      const remaining = images
        .filter((img) => img.propertyId === propertyId)
        .sort((a, b) => a.displayOrder - b.displayOrder);

      if (removed.isPrimary && remaining.length > 0) {
        remaining[0].isPrimary = true;
      }
      remaining.forEach((img, index) => {
        img.displayOrder = index + 1;
      });

      recordPropertyActivity(propertyId, {
        id: crypto.randomUUID(),
        kind: 'AUDIT_EVENT',
        eventType: 'IMAGE_REMOVED',
        actorName: actor.displayName,
        actorRole: actor.roleName,
        timestamp: new Date().toISOString(),
        summary: `Removed image "${removed.fileName}" from property gallery.`,
      });

      return remaining;
    },

    // ------------------------------------------------------------------------
    // Stage 3 OwnerRepository Methods
    // ------------------------------------------------------------------------
    listOwnersDetailed(query: OwnerListQuery, actor: OwnerActorContext): OwnerListResponse {
      const search = query.search?.trim().toLowerCase() ?? '';
      const statusFilter = query.status?.trim() ?? '';
      const typeFilter = query.ownerType?.trim() ?? '';
      const locationFilter = query.location?.trim().toLowerCase() ?? '';
      const assocFilter = query.propertyAssociation?.trim() ?? '';
      const masked = shouldMaskContacts(actor);

      const items: OwnerListItem[] = [];

      for (const owner of owners) {
        const party = findPartyById(owner.partyId);
        if (!party) continue;

        const linkedAssociations = ownerProperties.filter((op) => op.ownerId === owner.ownerId);
        const activeAssocCount = linkedAssociations.filter(
          (op) => op.associationStatus === 'Active',
        ).length;
        const totalAssocCount = linkedAssociations.length;

        if (search) {
          const associatedPropRefs = linkedAssociations
            .map((op) => properties.find((p) => p.propertyId === op.propertyId)?.propertyReference ?? '')
            .join(' ')
            .toLowerCase();

          const matchesSearch =
            owner.ownerReference.toLowerCase().includes(search) ||
            party.displayName.toLowerCase().includes(search) ||
            (party.organizationName ?? '').toLowerCase().includes(search) ||
            (owner.contactPersonName ?? '').toLowerCase().includes(search) ||
            (party.primaryEmail ?? '').toLowerCase().includes(search) ||
            (party.primaryPhone ?? '').toLowerCase().includes(search) ||
            normalizePhoneForMatch(party.primaryPhone).includes(normalizePhoneForMatch(search)) ||
            associatedPropRefs.includes(search);
          if (!matchesSearch) continue;
        }

        if (statusFilter && statusFilter !== 'ALL' && owner.ownerStatus !== statusFilter) {
          continue;
        }
        if (typeFilter && typeFilter !== 'ALL' && owner.ownerType !== typeFilter) {
          continue;
        }
        if (locationFilter && locationFilter !== 'all') {
          const locMatch =
            (party.locality ?? '').toLowerCase() === locationFilter ||
            (party.city ?? '').toLowerCase() === locationFilter;
          if (!locMatch) continue;
        }
        if (assocFilter === 'HAS_PROPERTY' && activeAssocCount === 0) {
          continue;
        }
        if (assocFilter === 'NO_PROPERTY' && totalAssocCount > 0) {
          continue;
        }

        items.push({
          ownerId: owner.ownerId,
          partyId: owner.partyId,
          ownerReference: owner.ownerReference,
          displayName: party.displayName,
          ownerType: owner.ownerType,
          partyType: party.partyType,
          contactPersonName: owner.contactPersonName,
          primaryPhone: masked ? maskPhoneNumber(party.primaryPhone) : party.primaryPhone,
          primaryEmail: masked ? maskEmailAddress(party.primaryEmail) : party.primaryEmail,
          contactMasked: masked,
          locality: party.locality,
          city: party.city,
          activePropertyCount: activeAssocCount,
          totalAssociationCount: totalAssocCount,
          ownerStatus: owner.ownerStatus,
          preferredContactMethod: owner.preferredContactMethod,
          isDemoRecord: owner.isDemoRecord,
          canEdit: canActorEditOwner(owner, actor),
          createdAt: owner.createdAt,
          updatedAt: owner.updatedAt,
        });
      }

      const sorted = items.sort((a, b) => {
        const aTime = new Date(a.updatedAt ?? a.createdAt).getTime();
        const bTime = new Date(b.updatedAt ?? b.createdAt).getTime();
        return bTime - aTime;
      });

      const pageRaw = Number.parseInt(query.page ?? '1', 10);
      const sizeRaw = Number.parseInt(query.pageSize ?? '10', 10);
      const pageSize = Number.isFinite(sizeRaw) && sizeRaw >= 1 ? Math.min(sizeRaw, 50) : 10;
      const totalItems = sorted.length;
      const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
      const page = Number.isFinite(pageRaw) && pageRaw >= 1 ? Math.min(pageRaw, totalPages) : 1;

      const offset = (page - 1) * pageSize;
      const pageRows = sorted.slice(offset, offset + pageSize);

      const availableLocations = Array.from(
        new Set(
          owners
            .map((o) => findPartyById(o.partyId)?.locality || findPartyById(o.partyId)?.city)
            .filter((loc): loc is string => Boolean(loc)),
        ),
      ).sort((a, b) => a.localeCompare(b));

      return {
        meta: PERSISTENCE_META,
        items: pageRows,
        pagination: {
          page,
          pageSize,
          totalItems,
          totalPages,
        },
        availableLocations,
        accessNotice: masked
          ? 'System Administrator oversight view: personal phone numbers and emails are masked per PC-SD-030 (SOD-001) and UXD-042.'
          : null,
      };
    },

    getOwnerDetails(ownerId: string, actor: OwnerActorContext): OwnerDetailResponse {
      const { owner, party } = findOwnerOrThrow(ownerId);
      return buildOwnerDetailResponse(owner, party, actor);
    },

    checkDuplicateParties(params): DuplicatePartyCandidate[] {
      return findDuplicatePartiesInternal(params);
    },

    createOwner(input: CreateOwnerInput, actor: OwnerActorContext): OwnerDetailResponse {
      const nowIso = new Date().toISOString();
      let targetParty: PartyRecord | null = null;
      let linkedExistingParty = false;

      if (input.existingPartyId) {
        targetParty = findPartyById(input.existingPartyId);
        if (!targetParty) {
          throw new AppError(
            404,
            'ERR-006',
            `Selected Party "${input.existingPartyId}" was not found.`,
          );
        }
        const existingRole = owners.find((o) => o.partyId === targetParty!.partyId);
        if (existingRole) {
          throw new AppError(
            409,
            'ERR-004',
            `Party "${targetParty.displayName}" already holds Owner role "${existingRole.ownerReference}" (DMD-BR-005). Open or edit the existing owner record instead.`,
            {
              existingOwnerId: existingRole.ownerId,
              existingOwnerReference: existingRole.ownerReference,
            },
          );
        }
        linkedExistingParty = true;
      } else {
        const potentialMatches = findDuplicatePartiesInternal({
          displayName: input.displayName ?? undefined,
          firstName: input.firstName ?? undefined,
          lastName: input.lastName ?? undefined,
          organizationName: input.organizationName ?? undefined,
          primaryPhone: input.primaryPhone,
          primaryEmail: input.primaryEmail ?? undefined,
        });

        if (potentialMatches.length > 0 && !input.proceedWithNewParty) {
          throw new AppError(
            409,
            'ERR-004',
            'Potential duplicate Party match detected. Review the matching identity record: link to the existing Party (if it has no Owner role), open the existing Owner, or confirm a new distinct Party.',
            {
              potentialMatches,
            },
          );
        }
      }

      if (targetParty) {
        // Keep shared Party updated cleanly with any newly provided fields without duplicating identity
        targetParty.partyType = input.partyType;
        targetParty.displayName = input.displayName ?? targetParty.displayName;
        targetParty.firstName = input.partyType === 'Individual' ? (input.firstName ?? targetParty.firstName) : null;
        targetParty.middleName = input.partyType === 'Individual' ? (input.middleName ?? targetParty.middleName) : null;
        targetParty.lastName = input.partyType === 'Individual' ? (input.lastName ?? targetParty.lastName) : null;
        targetParty.organizationName =
          input.partyType === 'Organization' ? (input.organizationName ?? targetParty.organizationName) : null;
        targetParty.primaryPhone = input.primaryPhone;
        targetParty.alternatePhone = input.alternatePhone ?? targetParty.alternatePhone;
        targetParty.primaryEmail = input.primaryEmail ?? targetParty.primaryEmail;
        targetParty.alternateEmail = input.alternateEmail ?? targetParty.alternateEmail;
        targetParty.addressLine1 = input.addressLine1 ?? targetParty.addressLine1;
        targetParty.addressLine2 = input.addressLine2 ?? targetParty.addressLine2;
        targetParty.locality = input.locality ?? targetParty.locality;
        targetParty.city = input.city ?? targetParty.city;
        targetParty.state = input.state ?? targetParty.state;
        targetParty.postalCode = input.postalCode ?? targetParty.postalCode;
        targetParty.country = input.country ?? targetParty.country;
        targetParty.updatedAt = nowIso;
        targetParty.updatedByUserId = actor.userId;
        targetParty.updatedByName = actor.displayName;
        targetParty.existingRoles = Array.from(new Set([...(targetParty.existingRoles ?? []), 'Owner']));
      } else {
        targetParty = {
          partyId: crypto.randomUUID(),
          partyType: input.partyType,
          displayName: input.displayName ?? 'Unnamed Party',
          firstName: input.partyType === 'Individual' ? (input.firstName ?? null) : null,
          middleName: input.partyType === 'Individual' ? (input.middleName ?? null) : null,
          lastName: input.partyType === 'Individual' ? (input.lastName ?? null) : null,
          organizationName:
            input.partyType === 'Organization' ? (input.organizationName ?? null) : null,
          primaryEmail: input.primaryEmail ?? null,
          alternateEmail: input.alternateEmail ?? null,
          primaryPhone: input.primaryPhone,
          alternatePhone: input.alternatePhone ?? null,
          addressLine1: input.addressLine1 ?? null,
          addressLine2: input.addressLine2 ?? null,
          locality: input.locality ?? null,
          city: input.city ?? null,
          state: input.state ?? null,
          postalCode: input.postalCode ?? null,
          country: input.country ?? 'India',
          recordStatus: 'Active',
          createdAt: nowIso,
          createdByUserId: actor.userId,
          createdByName: actor.displayName,
          updatedAt: null,
          updatedByUserId: null,
          updatedByName: null,
          existingRoles: ['Owner'],
        };
        parties.unshift(targetParty);
      }

      const ownerId = crypto.randomUUID();
      const ownerReference = generateUniqueOwnerReference();

      const newOwner: OwnerRoleRecord = {
        ownerId,
        partyId: targetParty.partyId,
        ownerReference,
        ownerType: input.ownerType,
        ownerStatus: input.ownerStatus,
        ownerSince: input.ownerSince ?? nowIso.slice(0, 10),
        preferredContactMethod: input.preferredContactMethod ?? null,
        preferredContactTime: input.preferredContactTime ?? null,
        communicationNotes: input.communicationNotes ?? null,
        source: input.source ?? null,
        contactPersonName: input.contactPersonName ?? null,
        notes: input.notes ?? null,
        version: 1,
        isDemoRecord: false,
        createdAt: nowIso,
        createdByUserId: actor.userId,
        createdByName: actor.displayName,
        updatedAt: null,
        updatedByUserId: null,
        updatedByName: null,
      };

      owners.unshift(newOwner);
      recordOwnerActivity(ownerId, {
        id: crypto.randomUUID(),
        kind: 'AUDIT_EVENT',
        eventType: linkedExistingParty ? 'OWNER_ROLE_LINKED_TO_PARTY' : 'OWNER_CREATED',
        actorName: actor.displayName,
        actorRole: actor.roleName,
        timestamp: nowIso,
        summary: linkedExistingParty
          ? `Added Owner role ${ownerReference} (${newOwner.ownerType}) to existing shared Party "${targetParty.displayName}" without duplicating identity.`
          : `Created Owner ${ownerReference} (${newOwner.ownerType}) with shared Party "${targetParty.displayName}".`,
      });

      return buildOwnerDetailResponse(newOwner, targetParty, actor);
    },

    updateOwner(
      ownerId: string,
      input: UpdateOwnerInput,
      actor: OwnerActorContext,
    ): OwnerDetailResponse {
      const { owner, party } = findOwnerOrThrow(ownerId);

      if (!canActorEditOwner(owner, actor)) {
        throw new AppError(
          403,
          'ERR-002',
          'Access denied. Real Estate Agents may only edit owner records they registered; contact a Sales Manager or Operations Coordinator.',
        );
      }

      if (owner.version !== input.version) {
        throw new AppError(
          409,
          'ERR-007',
          `Concurrency conflict: Owner ${owner.ownerReference} was modified by another user (expected version ${input.version}, current version ${owner.version}). Reload before saving.`,
        );
      }

      const nowIso = new Date().toISOString();
      const contactChanged =
        party.primaryPhone !== input.primaryPhone ||
        party.alternatePhone !== (input.alternatePhone ?? null) ||
        party.primaryEmail !== (input.primaryEmail ?? null) ||
        party.alternateEmail !== (input.alternateEmail ?? null);

      const previousStatus = owner.ownerStatus;
      const requestedStatus = input.ownerStatus ?? owner.ownerStatus;
      if (
        requestedStatus !== previousStatus &&
        actor.roleCode !== 'SALES_MANAGER' &&
        actor.roleCode !== 'OPERATIONS_COORDINATOR'
      ) {
        throw new AppError(
          403,
          'ERR-002',
          'Only a Sales Manager or Operations Coordinator may change Owner lifecycle status.',
        );
      }

      // Update shared Party in-place without creating a duplicate Party record
      party.partyType = input.partyType;
      party.displayName = input.displayName ?? party.displayName;
      party.firstName = input.partyType === 'Individual' ? (input.firstName ?? null) : null;
      party.middleName = input.partyType === 'Individual' ? (input.middleName ?? null) : null;
      party.lastName = input.partyType === 'Individual' ? (input.lastName ?? null) : null;
      party.organizationName =
        input.partyType === 'Organization' ? (input.organizationName ?? null) : null;
      party.primaryPhone = input.primaryPhone;
      party.alternatePhone = input.alternatePhone ?? null;
      party.primaryEmail = input.primaryEmail ?? null;
      party.alternateEmail = input.alternateEmail ?? null;
      party.addressLine1 = input.addressLine1 ?? null;
      party.addressLine2 = input.addressLine2 ?? null;
      party.locality = input.locality ?? null;
      party.city = input.city ?? null;
      party.state = input.state ?? null;
      party.postalCode = input.postalCode ?? null;
      party.country = input.country ?? 'India';
      party.updatedAt = nowIso;
      party.updatedByUserId = actor.userId;
      party.updatedByName = actor.displayName;

      // Update Owner business role attributes (existing OwnerProperty associations preserved)
      owner.ownerType = input.ownerType;
      owner.ownerStatus = requestedStatus;
      owner.preferredContactMethod = input.preferredContactMethod ?? null;
      owner.preferredContactTime = input.preferredContactTime ?? null;
      owner.communicationNotes = input.communicationNotes ?? null;
      owner.source = input.source ?? null;
      owner.contactPersonName = input.contactPersonName ?? null;
      owner.notes = input.notes ?? null;
      owner.version += 1;
      owner.updatedAt = nowIso;
      owner.updatedByUserId = actor.userId;
      owner.updatedByName = actor.displayName;

      recordOwnerActivity(owner.ownerId, {
        id: crypto.randomUUID(),
        kind: 'AUDIT_EVENT',
        eventType: contactChanged ? 'OWNER_CONTACT_AND_PROFILE_UPDATED' : 'OWNER_UPDATED',
        actorName: actor.displayName,
        actorRole: actor.roleName,
        timestamp: nowIso,
        summary: contactChanged
          ? `Updated owner role & shared Party contact details for ${owner.ownerReference} (version ${owner.version}); property ownership history preserved.`
          : `Updated owner profile for ${owner.ownerReference} (version ${owner.version}).`,
      });

      if (requestedStatus !== previousStatus) {
        recordOwnerActivity(owner.ownerId, {
          id: crypto.randomUUID(),
          kind: 'STATUS_CHANGE',
          eventType: 'OWNER_STATUS_CHANGED',
          actorName: actor.displayName,
          actorRole: actor.roleName,
          timestamp: nowIso,
          summary: `Owner status changed from "${previousStatus}" to "${requestedStatus}".`,
        });
      }

      return buildOwnerDetailResponse(owner, party, actor);
    },

    changeOwnerStatus(
      ownerId: string,
      input: ChangeOwnerStatusInput,
      actor: OwnerActorContext,
    ): OwnerDetailResponse {
      const { owner, party } = findOwnerOrThrow(ownerId);

      if (owner.version !== input.version) {
        throw new AppError(
          409,
          'ERR-007',
          `Concurrency conflict: Owner ${owner.ownerReference} was modified by another user (expected version ${input.version}, current version ${owner.version}). Reload before changing status.`,
        );
      }

      const previousStatus = owner.ownerStatus;
      const nowIso = new Date().toISOString();

      owner.ownerStatus = input.newStatus;
      owner.version += 1;
      owner.updatedAt = nowIso;
      owner.updatedByUserId = actor.userId;
      owner.updatedByName = actor.displayName;

      const activePropCount = ownerProperties.filter(
        (op) => op.ownerId === owner.ownerId && op.associationStatus === 'Active',
      ).length;

      recordOwnerActivity(owner.ownerId, {
        id: crypto.randomUUID(),
        kind: 'STATUS_CHANGE',
        eventType: 'OWNER_STATUS_CHANGED',
        actorName: actor.displayName,
        actorRole: actor.roleName,
        timestamp: nowIso,
        summary: `Owner status changed from "${previousStatus}" to "${input.newStatus}".${
          input.newStatus === 'Inactive' && activePropCount > 0
            ? ` Retained ${activePropCount} existing property association(s) in history without altering property status.`
            : ''
        }`,
        reason: input.reason ?? null,
      });

      return buildOwnerDetailResponse(owner, party, actor);
    },

    getOwnerProperties(ownerId: string, _actor: OwnerActorContext) {
      const { owner } = findOwnerOrThrow(ownerId);
      const allAssociations = sortAssociationsChronologically(
        ownerProperties.filter((op) => op.ownerId === owner.ownerId),
      ).map(hydrateOwnerPropertySummary);

      return {
        meta: PERSISTENCE_META,
        ownerId: owner.ownerId,
        ownerReference: owner.ownerReference,
        currentProperties: allAssociations.filter((a) => a.associationStatus === 'Active'),
        ownershipHistory: allAssociations,
      };
    },

    listPropertiesForAssociation(search?: string): PropertyLookupOption[] {
      const q = search?.trim().toLowerCase() ?? '';
      return properties
        .filter((prop) => {
          if (!q) return true;
          return (
            prop.propertyReference.toLowerCase().includes(q) ||
            prop.propertyTitle.toLowerCase().includes(q) ||
            prop.locality.toLowerCase().includes(q)
          );
        })
        .map((prop) => {
          const activePrimary = getActivePrimaryOwnerAssociation(prop.propertyId);
          const hydrated = activePrimary ? hydrateOwnerPropertyRecord(activePrimary) : null;
          return {
            propertyId: prop.propertyId,
            propertyReference: prop.propertyReference,
            propertyTitle: prop.propertyTitle,
            propertyType: prop.propertyType,
            listingType: prop.listingType,
            locality: prop.locality,
            city: prop.city,
            propertyStatus: prop.propertyStatus,
            currentPrimaryOwnerName: hydrated?.ownerDisplayName ?? null,
          };
        });
    },

    getPropertyOwners(
      propertyId: string,
      actor: OwnerActorContext,
    ): PropertyOwnerAssociationsResponse {
      return buildPropertyOwnersResponse(propertyId, actor);
    },

    createPropertyOwnerAssociation(
      propertyId: string,
      input: CreateOwnerPropertyAssociationInput,
      actor: OwnerActorContext,
    ): PropertyOwnerAssociationsResponse {
      const prop = findPropertyOrThrow(propertyId);
      const { owner, party } = findOwnerOrThrow(input.ownerId);

      if (owner.ownerStatus !== 'Active') {
        throw new AppError(
          400,
          'ERR-005',
          `Owner ${owner.ownerReference} is currently Inactive and cannot be newly associated with a property.`,
          { fieldErrors: { ownerId: 'Only Active owners can be newly associated.' } },
        );
      }

      const duplicateActive = ownerProperties.find(
        (op) =>
          op.propertyId === propertyId &&
          op.ownerId === owner.ownerId &&
          op.associationStatus === 'Active',
      );
      if (duplicateActive) {
        throw new AppError(
          409,
          'ERR-004',
          `Owner ${owner.ownerReference} (${party.displayName}) already has an active association with ${prop.propertyReference}.`,
        );
      }

      const nowIso = new Date().toISOString();
      const wantsPrimary = Boolean(input.isPrimaryContact);
      const existingPrimary = ownerProperties.find(
        (op) =>
          op.propertyId === propertyId &&
          op.associationStatus === 'Active' &&
          op.isPrimaryContact,
      );

      if (wantsPrimary && existingPrimary) {
        if (!input.replaceCurrentPrimary) {
          throw new AppError(
            409,
            'ERR-004',
            `Property ${prop.propertyReference} already has an active primary contact. Choose Co-Owner / non-primary contact or confirm replacing the existing primary contact.`,
          );
        }

        // Close prior active primary association cleanly without deleting history
        const closeDate =
          input.effectiveFrom >= existingPrimary.effectiveFrom
            ? input.effectiveFrom
            : nowIso.slice(0, 10);
        existingPrimary.effectiveTo = closeDate;
        existingPrimary.associationStatus = 'Historical';
        existingPrimary.isPrimaryContact = false;
        existingPrimary.updatedAt = nowIso;
        existingPrimary.updatedByUserId = actor.userId;
        existingPrimary.updatedByName = actor.displayName;

        recordOwnerActivity(existingPrimary.ownerId, {
          id: crypto.randomUUID(),
          kind: 'ASSOCIATION_EVENT',
          eventType: 'ASSOCIATION_ENDED',
          actorName: actor.displayName,
          actorRole: actor.roleName,
          timestamp: nowIso,
          summary: `Closed active association with ${prop.propertyReference} (${prop.propertyTitle}) effective ${closeDate} upon ownership reassignment.`,
        });
      }

      const newAssoc: InternalOwnerPropertyRow = {
        ownerPropertyId: crypto.randomUUID(),
        propertyId,
        ownerId: owner.ownerId,
        associationType: input.associationType,
        effectiveFrom: input.effectiveFrom,
        effectiveTo: null,
        ownershipShare: input.ownershipShare ?? null,
        isPrimaryContact: wantsPrimary || !existingPrimary,
        associationStatus: 'Active',
        associationNotes: input.associationNotes ?? null,
        createdAt: nowIso,
        createdByName: actor.displayName,
      };
      ownerProperties.push(newAssoc);

      recordPropertyActivity(propertyId, {
        id: crypto.randomUUID(),
        kind: 'AUDIT_EVENT',
        eventType: 'OWNER_ASSOCIATION_ADDED',
        actorName: actor.displayName,
        actorRole: actor.roleName,
        timestamp: nowIso,
        summary: `Associated ${owner.ownerReference} (${party.displayName}) as ${newAssoc.associationType}${newAssoc.isPrimaryContact ? ' (Primary Contact)' : ''}.`,
      });

      recordOwnerActivity(owner.ownerId, {
        id: crypto.randomUUID(),
        kind: 'ASSOCIATION_EVENT',
        eventType: 'PROPERTY_ASSOCIATED',
        actorName: actor.displayName,
        actorRole: actor.roleName,
        timestamp: nowIso,
        summary: `Associated with ${prop.propertyReference} (${prop.propertyTitle}) as ${newAssoc.associationType} effective ${newAssoc.effectiveFrom}.`,
      });

      return buildPropertyOwnersResponse(propertyId, actor);
    },

    updatePropertyOwnerAssociation(
      propertyId: string,
      associationId: string,
      input: UpdateOwnerPropertyAssociationInput,
      actor: OwnerActorContext,
    ): PropertyOwnerAssociationsResponse {
      const prop = findPropertyOrThrow(propertyId);
      const row = ownerProperties.find(
        (op) => op.propertyId === propertyId && op.ownerPropertyId === associationId,
      );
      if (!row) {
        throw new AppError(
          404,
          'ERR-006',
          `Owner-property association "${associationId}" was not found on ${prop.propertyReference}.`,
        );
      }

      const { owner, party } = findOwnerOrThrow(row.ownerId);
      const nowIso = new Date().toISOString();

      if (input.action === 'end') {
        if (row.associationStatus !== 'Active') {
          throw new AppError(
            400,
            'ERR-005',
            'This ownership association is already closed in historical records.',
          );
        }
        const effectiveTo = input.effectiveTo ?? nowIso.slice(0, 10);
        if (effectiveTo < row.effectiveFrom) {
          throw new AppError(
            400,
            'ERR-003',
            `Effective end date (${effectiveTo}) cannot precede start date (${row.effectiveFrom}).`,
            { fieldErrors: { effectiveTo: 'End date cannot precede start date.' } },
          );
        }
        row.effectiveTo = effectiveTo;
        row.associationStatus = 'Historical';
        row.isPrimaryContact = false;
        if (input.associationNotes !== undefined) {
          row.associationNotes = input.associationNotes;
        }
        row.updatedAt = nowIso;
        row.updatedByUserId = actor.userId;
        row.updatedByName = actor.displayName;

        // If another active association remains, promote first remaining active if none is primary
        const remainingActive = ownerProperties.filter(
          (op) => op.propertyId === propertyId && op.associationStatus === 'Active',
        );
        if (remainingActive.length > 0 && !remainingActive.some((op) => op.isPrimaryContact)) {
          remainingActive[0].isPrimaryContact = true;
        }

        recordPropertyActivity(propertyId, {
          id: crypto.randomUUID(),
          kind: 'AUDIT_EVENT',
          eventType: 'OWNER_ASSOCIATION_ENDED',
          actorName: actor.displayName,
          actorRole: actor.roleName,
          timestamp: nowIso,
          summary: `Ended active association for ${owner.ownerReference} (${party.displayName}) effective ${effectiveTo}; historical record retained.`,
        });

        recordOwnerActivity(owner.ownerId, {
          id: crypto.randomUUID(),
          kind: 'ASSOCIATION_EVENT',
          eventType: 'ASSOCIATION_ENDED',
          actorName: actor.displayName,
          actorRole: actor.roleName,
          timestamp: nowIso,
          summary: `Association with ${prop.propertyReference} (${prop.propertyTitle}) ended effective ${effectiveTo}; historical link retained.`,
        });

        return buildPropertyOwnersResponse(propertyId, actor);
      }

      // action === 'update'
      if (row.associationStatus !== 'Active') {
        throw new AppError(
          400,
          'ERR-005',
          'Historical ownership associations are immutable and cannot be overwritten.',
        );
      }

      if (input.isPrimaryContact) {
        for (const other of ownerProperties) {
          if (
            other.propertyId === propertyId &&
            other.associationStatus === 'Active' &&
            other.ownerPropertyId !== row.ownerPropertyId
          ) {
            other.isPrimaryContact = false;
          }
        }
        row.isPrimaryContact = true;
      } else if (input.isPrimaryContact === false) {
        row.isPrimaryContact = false;
      }

      if (input.associationType) row.associationType = input.associationType;
      if (input.ownershipShare !== undefined) row.ownershipShare = input.ownershipShare;
      if (input.associationNotes !== undefined) row.associationNotes = input.associationNotes;
      row.updatedAt = nowIso;
      row.updatedByUserId = actor.userId;
      row.updatedByName = actor.displayName;

      recordPropertyActivity(propertyId, {
        id: crypto.randomUUID(),
        kind: 'AUDIT_EVENT',
        eventType: 'OWNER_ASSOCIATION_UPDATED',
        actorName: actor.displayName,
        actorRole: actor.roleName,
        timestamp: nowIso,
        summary: `Updated active association metadata for ${owner.ownerReference} (${party.displayName}).`,
      });

      recordOwnerActivity(owner.ownerId, {
        id: crypto.randomUUID(),
        kind: 'ASSOCIATION_EVENT',
        eventType: 'ASSOCIATION_UPDATED',
        actorName: actor.displayName,
        actorRole: actor.roleName,
        timestamp: nowIso,
        summary: `Updated association role/notes on ${prop.propertyReference} (${prop.propertyTitle}).`,
      });

      return buildPropertyOwnersResponse(propertyId, actor);
    },
  };
}

export const consultancyPreviewStore = createConsultancyPreviewStore();

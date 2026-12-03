import path from 'node:path';
import { pathToFileURL } from 'node:url';
import type { Pool } from 'pg';
import { toDbActorUuid } from './actorMapping.ts';

interface SeedPartyRow {
  partyId: string;
  partyType: 'Individual' | 'Organization';
  displayName: string;
  firstName: string | null;
  middleName: string | null;
  lastName: string | null;
  organizationName: string | null;
  primaryEmail: string | null;
  alternateEmail: string | null;
  primaryPhone: string | null;
  alternatePhone: string | null;
  addressLine1: string | null;
  addressLine2: string | null;
  locality: string | null;
  city: string | null;
  state: string | null;
  postalCode: string | null;
  country: string;
  recordStatus: 'Active' | 'Inactive';
  createdAt: string;
  createdByUserId: string;
}

interface SeedOwnerRow {
  ownerId: string;
  partyId: string;
  ownerReference: string;
  ownerType: 'Individual' | 'Joint' | 'Organization' | 'Representative';
  ownerStatus: 'Active' | 'Inactive';
  ownerSince: string;
  preferredContactMethod: 'Phone' | 'Email' | 'WhatsApp' | 'Any';
  preferredContactTime: string | null;
  communicationNotes: string | null;
  source: string;
  contactPersonName: string | null;
  notes: string | null;
  version: number;
  createdAt: string;
  createdByUserId: string;
}

interface SeedPropertyRow {
  propertyId: string;
  propertyReference: string;
  propertyTitle: string;
  propertyType: string;
  listingType: 'Sale' | 'Rent';
  description: string | null;
  addressLine1: string;
  addressLine2: string | null;
  locality: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  landmark: string | null;
  builtUpArea: number | null;
  carpetArea: number | null;
  areaUnit: 'sq.ft' | 'sq.m' | 'sq.yd' | null;
  bedroomCount: number | null;
  bathroomCount: number | null;
  balconyCount: number | null;
  floorNumber: number | null;
  totalFloors: number | null;
  furnishingStatus: string | null;
  parkingDetails: string | null;
  amenities: string[];
  possessionStatus: string | null;
  facing: string | null;
  ageOfProperty: string | null;
  salePrice: number | null;
  monthlyRent: number | null;
  securityDeposit: number | null;
  currencyCode: string;
  isPriceNegotiable: boolean;
  propertyStatus: string;
  sourceNotes: string | null;
  version: number;
  createdAt: string;
  createdByUserId: string;
}

interface SeedOwnerPropertyRow {
  ownerPropertyId: string;
  ownerId: string;
  propertyId: string;
  associationType: 'Primary Owner' | 'Co-Owner' | 'Authorized Representative' | 'Previous Owner';
  effectiveFrom: string;
  effectiveTo: string | null;
  ownershipShare: number | null;
  isPrimaryContact: boolean;
  associationStatus: 'Active' | 'Historical';
  associationNotes: string | null;
  createdAt: string;
  createdByUserId: string;
}

const SEED_PARTIES: SeedPartyRow[] = [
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
    createdAt: '2027-01-05T09:00:00.000Z',
    createdByUserId: 'usr-prev-ops-004',
  },
  {
    partyId: '22222222-2222-4222-8222-222222222002',
    partyType: 'Organization',
    displayName: 'Sahyadri Urban Estates Pvt. Ltd. (Demo Owner)',
    firstName: null,
    middleName: null,
    lastName: null,
    organizationName: 'Sahyadri Urban Estates Pvt. Ltd.',
    primaryEmail: 'portfolio.demo@example.invalid',
    alternateEmail: 'desk.demo@example.invalid',
    primaryPhone: '+91 98230 00102',
    alternatePhone: '+91 20 6700 0102',
    addressLine1: 'Level 4, World Trade Center Annexe',
    addressLine2: 'EON IT Park Road',
    locality: 'Kharadi',
    city: 'Pune',
    state: 'Maharashtra',
    postalCode: '411014',
    country: 'India',
    recordStatus: 'Active',
    createdAt: '2027-01-06T10:30:00.000Z',
    createdByUserId: 'usr-prev-mgr-002',
  },
  {
    partyId: '22222222-2222-4222-8222-222222222003',
    partyType: 'Individual',
    displayName: 'Meera Deshpande (Demo Owner)',
    firstName: 'Meera',
    middleName: null,
    lastName: 'Deshpande',
    organizationName: null,
    primaryEmail: 'meera.demo@example.invalid',
    alternateEmail: null,
    primaryPhone: '+91 98230 00103',
    alternatePhone: null,
    addressLine1: 'C-502, Clover Palisades',
    addressLine2: 'Nagar Road',
    locality: 'Viman Nagar',
    city: 'Pune',
    state: 'Maharashtra',
    postalCode: '411014',
    country: 'India',
    recordStatus: 'Active',
    createdAt: '2027-01-12T11:00:00.000Z',
    createdByUserId: 'usr-prev-ops-004',
  },
  {
    partyId: '22222222-2222-4222-8222-222222222004',
    partyType: 'Individual',
    displayName: 'Sanjay Chitale (Demo Historical Owner)',
    firstName: 'Sanjay',
    middleName: 'Madhav',
    lastName: 'Chitale',
    organizationName: null,
    primaryEmail: 'sanjay.demo@example.invalid',
    alternateEmail: null,
    primaryPhone: '+91 98230 00104',
    alternatePhone: null,
    addressLine1: 'Row House 8, Ivy Estate',
    addressLine2: 'Bakori Road',
    locality: 'Wagholi',
    city: 'Pune',
    state: 'Maharashtra',
    postalCode: '412207',
    country: 'India',
    recordStatus: 'Active',
    createdAt: '2027-01-14T14:00:00.000Z',
    createdByUserId: 'usr-prev-mgr-002',
  },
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
    addressLine1: '19 Sopan Baug Courtyard',
    addressLine2: null,
    locality: 'Ghorpadi',
    city: 'Pune',
    state: 'Maharashtra',
    postalCode: '411001',
    country: 'India',
    recordStatus: 'Active',
    createdAt: '2027-02-01T09:15:00.000Z',
    createdByUserId: 'usr-prev-mgr-002',
  },
];

const SEED_OWNERS: SeedOwnerRow[] = [
  {
    ownerId: '11111111-1111-4111-8111-111111111001',
    partyId: '22222222-2222-4222-8222-222222222001',
    ownerReference: 'OWN-DEMO-001',
    ownerType: 'Individual',
    ownerStatus: 'Active',
    ownerSince: '2027-01-05',
    preferredContactMethod: 'WhatsApp',
    preferredContactTime: '10:00 AM – 1:00 PM IST',
    communicationNotes: 'Prefers scheduled visit confirmations 24 hours ahead (Demo).',
    source: 'Direct Walk-in',
    contactPersonName: null,
    notes: 'Holds two active Kharadi properties in fictional demo inventory.',
    version: 1,
    createdAt: '2027-01-05T09:05:00.000Z',
    createdByUserId: 'usr-prev-ops-004',
  },
  {
    ownerId: '11111111-1111-4111-8111-111111111002',
    partyId: '22222222-2222-4222-8222-222222222002',
    ownerReference: 'OWN-DEMO-002',
    ownerType: 'Organization',
    ownerStatus: 'Active',
    ownerSince: '2027-01-06',
    preferredContactMethod: 'Email',
    preferredContactTime: 'Weekdays 9:30 AM – 6:00 PM IST',
    communicationNotes: 'All formal price revisions routed via authorized portfolio desk (Demo).',
    source: 'Builder / Developer Desk',
    contactPersonName: 'Aarti Gokhale (Authorized Signatory)',
    notes: 'Corporate residential portfolio owner (fictional demo entity).',
    version: 1,
    createdAt: '2027-01-06T10:35:00.000Z',
    createdByUserId: 'usr-prev-mgr-002',
  },
  {
    ownerId: '11111111-1111-4111-8111-111111111003',
    partyId: '22222222-2222-4222-8222-222222222003',
    ownerReference: 'OWN-DEMO-003',
    ownerType: 'Joint',
    ownerStatus: 'Active',
    ownerSince: '2027-01-12',
    preferredContactMethod: 'Phone',
    preferredContactTime: 'Evenings after 5:30 PM IST',
    communicationNotes: 'Co-owned with spouse; primary point of contact for site visits (Demo).',
    source: 'Referral',
    contactPersonName: null,
    notes: 'Joint family owner profile in Viman Nagar / Wagholi corridor (Demo).',
    version: 1,
    createdAt: '2027-01-12T11:10:00.000Z',
    createdByUserId: 'usr-prev-ops-004',
  },
  {
    ownerId: '11111111-1111-4111-8111-111111111004',
    partyId: '22222222-2222-4222-8222-222222222004',
    ownerReference: 'OWN-DEMO-004',
    ownerType: 'Representative',
    ownerStatus: 'Inactive',
    ownerSince: '2027-01-14',
    preferredContactMethod: 'Phone',
    preferredContactTime: 'Weekdays 11:00 AM – 4:00 PM IST',
    communicationNotes: 'Mandate concluded cleanly; retained for historical audit traceability (Demo).',
    source: 'Property Mandate Call',
    contactPersonName: 'Adv. Kedar Gokhale (POA Demo)',
    notes: 'Inactive demonstration owner retained for historical ownership links.',
    version: 2,
    createdAt: '2027-01-14T14:05:00.000Z',
    createdByUserId: 'usr-prev-mgr-002',
  },
];

const SEED_PROPERTIES: SeedPropertyRow[] = [
  {
    propertyId: '33333333-3333-4333-8333-333333333001',
    propertyReference: 'PRP-2027-0084',
    propertyTitle: '3 BHK Eon Waterfront Sky Residence',
    propertyType: 'Apartment',
    listingType: 'Sale',
    description:
      'Corner east-facing 3 BHK apartment overlooking the riverside promenade near EON IT Park, Kharadi.',
    addressLine1: 'Tower B, Flat 904, Eon Waterfront',
    addressLine2: 'Phase II, Near EON Free Zone',
    locality: 'Kharadi',
    city: 'Pune',
    state: 'Maharashtra',
    postalCode: '411014',
    country: 'India',
    landmark: 'Opposite EON IT Park Gate 2',
    builtUpArea: 1620,
    carpetArea: 1245,
    areaUnit: 'sq.ft',
    bedroomCount: 3,
    bathroomCount: 3,
    balconyCount: 2,
    floorNumber: 9,
    totalFloors: 18,
    furnishingStatus: 'Semi-Furnished',
    parkingDetails: '2 Covered Stilt Slots',
    amenities: ['Lift', '24x7 Security', 'Clubhouse', 'Gymnasium', 'Power Backup', 'Covered Parking'],
    possessionStatus: 'Ready to Move',
    facing: 'East',
    ageOfProperty: '3 Years',
    salePrice: 14800000,
    monthlyRent: null,
    securityDeposit: null,
    currencyCode: 'INR',
    isPriceNegotiable: true,
    propertyStatus: 'Available',
    sourceNotes: 'Verified direct mandate in Kharadi residential corridor (Demo)',
    version: 2,
    createdAt: '2027-02-10T09:30:00.000Z',
    createdByUserId: 'usr-prev-ops-004',
  },
  {
    propertyId: '33333333-3333-4333-8333-333333333002',
    propertyReference: 'PRP-2027-0078',
    propertyTitle: '2 BHK Viman Nagar Executive Suite',
    propertyType: 'Flat',
    listingType: 'Rent',
    description:
      'Fully furnished corporate-ready 2 BHK flat with modular kitchen and proximity to Phoenix Marketcity.',
    addressLine1: 'Wing C, Flat 402, Clover Acropolis',
    addressLine2: 'Datta Mandir Chowk',
    locality: 'Viman Nagar',
    city: 'Pune',
    state: 'Maharashtra',
    postalCode: '411014',
    country: 'India',
    landmark: 'Near Phoenix Marketcity Pune',
    builtUpArea: 1180,
    carpetArea: 910,
    areaUnit: 'sq.ft',
    bedroomCount: 2,
    bathroomCount: 2,
    balconyCount: 1,
    floorNumber: 4,
    totalFloors: 12,
    furnishingStatus: 'Fully Furnished',
    parkingDetails: '1 Covered Slot',
    amenities: ['Lift', '24x7 Security', 'Modular Kitchen', 'Power Backup', 'Covered Parking'],
    possessionStatus: 'Immediate',
    facing: 'North-East',
    ageOfProperty: '5 Years',
    salePrice: null,
    monthlyRent: 46000,
    securityDeposit: 120000,
    currencyCode: 'INR',
    isPriceNegotiable: false,
    propertyStatus: 'Available',
    sourceNotes: 'Corporate lease inventory (Demo)',
    version: 1,
    createdAt: '2027-02-14T11:15:00.000Z',
    createdByUserId: 'usr-prev-ops-004',
  },
  {
    propertyId: '33333333-3333-4333-8333-333333333003',
    propertyReference: 'PRP-2027-0071',
    propertyTitle: '4 BHK Riverdale Grand Penthouse',
    propertyType: 'Penthouse',
    listingType: 'Sale',
    description:
      'Duplex sky terrace penthouse with private landscaped deck and panoramic Kharadi skyline view.',
    addressLine1: 'Penthouse 1901, Riverdale Suites',
    addressLine2: 'Riverside Boulevard',
    locality: 'Kharadi',
    city: 'Pune',
    state: 'Maharashtra',
    postalCode: '411014',
    country: 'India',
    landmark: 'Near Zensar Knowledge Park',
    builtUpArea: 2850,
    carpetArea: 2210,
    areaUnit: 'sq.ft',
    bedroomCount: 4,
    bathroomCount: 4,
    balconyCount: 3,
    floorNumber: 19,
    totalFloors: 19,
    furnishingStatus: 'Semi-Furnished',
    parkingDetails: '3 Covered Basement Slots',
    amenities: ['Lift', '24x7 Security', 'Clubhouse', 'Swimming Pool', 'Gymnasium', 'Power Backup'],
    possessionStatus: 'Ready to Move',
    facing: 'North',
    ageOfProperty: '2 Years',
    salePrice: 28500000,
    monthlyRent: null,
    securityDeposit: null,
    currencyCode: 'INR',
    isPriceNegotiable: true,
    propertyStatus: 'Under Offer',
    sourceNotes: 'Active negotiation stage sample record (Demo)',
    version: 3,
    createdAt: '2027-01-25T08:45:00.000Z',
    createdByUserId: 'usr-prev-mgr-002',
  },
  {
    propertyId: '33333333-3333-4333-8333-333333333004',
    propertyReference: 'PRP-2027-0061',
    propertyTitle: '2 BHK Wagholi Ivy Garden Flat',
    propertyType: 'Apartment',
    listingType: 'Rent',
    description:
      'Well-ventilated family apartment with children play area access and proximity to Kharadi-Wagholi corridor.',
    addressLine1: 'Building D, Flat 603, Ivy Botanicals',
    addressLine2: 'Kesnand Road',
    locality: 'Wagholi',
    city: 'Pune',
    state: 'Maharashtra',
    postalCode: '412207',
    country: 'India',
    landmark: 'Near Lexicon International School',
    builtUpArea: 1020,
    carpetArea: 795,
    areaUnit: 'sq.ft',
    bedroomCount: 2,
    bathroomCount: 2,
    balconyCount: 2,
    floorNumber: 6,
    totalFloors: 11,
    furnishingStatus: 'Semi-Furnished',
    parkingDetails: '1 Open Reserved Slot',
    amenities: ['Lift', '24x7 Security', 'Children Play Area', 'Rainwater Harvesting'],
    possessionStatus: 'Immediate',
    facing: 'West',
    ageOfProperty: '4 Years',
    salePrice: null,
    monthlyRent: 24500,
    securityDeposit: 60000,
    currencyCode: 'INR',
    isPriceNegotiable: true,
    propertyStatus: 'Available',
    sourceNotes: 'Inbound owner referral (Demo)',
    version: 1,
    createdAt: '2027-02-18T12:00:00.000Z',
    createdByUserId: 'usr-prev-ops-004',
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
    createdByUserId: 'usr-prev-ops-004',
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
    createdByUserId: 'usr-prev-ops-004',
  },
];

const SEED_OWNER_PROPERTIES: SeedOwnerPropertyRow[] = [
  {
    ownerPropertyId: '44444444-4444-4444-8444-444444444001',
    propertyId: '33333333-3333-4333-8333-333333333001',
    ownerId: '11111111-1111-4111-8111-111111111004',
    associationType: 'Previous Owner',
    effectiveFrom: '2025-04-01',
    effectiveTo: '2027-02-09',
    ownershipShare: 100,
    isPrimaryContact: false,
    associationStatus: 'Historical',
    associationNotes: 'Prior ownership transfer recorded before current resale mandate (Demo).',
    createdAt: '2027-02-10T09:20:00.000Z',
    createdByUserId: 'usr-prev-ops-004',
  },
  {
    ownerPropertyId: '44444444-4444-4444-8444-444444444002',
    propertyId: '33333333-3333-4333-8333-333333333001',
    ownerId: '11111111-1111-4111-8111-111111111001',
    associationType: 'Primary Owner',
    effectiveFrom: '2027-02-10',
    effectiveTo: null,
    ownershipShare: 100,
    isPrimaryContact: true,
    associationStatus: 'Active',
    associationNotes: 'Primary resale mandate contact (Demo).',
    createdAt: '2027-02-10T09:30:00.000Z',
    createdByUserId: 'usr-prev-ops-004',
  },
  {
    ownerPropertyId: '44444444-4444-4444-8444-444444444003',
    propertyId: '33333333-3333-4333-8333-333333333002',
    ownerId: '11111111-1111-4111-8111-111111111002',
    associationType: 'Primary Owner',
    effectiveFrom: '2027-02-14',
    effectiveTo: null,
    ownershipShare: 100,
    isPrimaryContact: true,
    associationStatus: 'Active',
    associationNotes: 'Corporate lease mandate (Demo).',
    createdAt: '2027-02-14T11:15:00.000Z',
    createdByUserId: 'usr-prev-ops-004',
  },
  {
    ownerPropertyId: '44444444-4444-4444-8444-444444444004',
    propertyId: '33333333-3333-4333-8333-333333333003',
    ownerId: '11111111-1111-4111-8111-111111111002',
    associationType: 'Primary Owner',
    effectiveFrom: '2027-01-25',
    effectiveTo: null,
    ownershipShare: 100,
    isPrimaryContact: true,
    associationStatus: 'Active',
    associationNotes: 'Penthouse direct developer portfolio (Demo).',
    createdAt: '2027-01-25T08:45:00.000Z',
    createdByUserId: 'usr-prev-mgr-002',
  },
  {
    ownerPropertyId: '44444444-4444-4444-8444-444444444005',
    propertyId: '33333333-3333-4333-8333-333333333004',
    ownerId: '11111111-1111-4111-8111-111111111003',
    associationType: 'Primary Owner',
    effectiveFrom: '2027-02-18',
    effectiveTo: null,
    ownershipShare: 100,
    isPrimaryContact: true,
    associationStatus: 'Active',
    associationNotes: 'Rental listing contact (Demo).',
    createdAt: '2027-02-18T12:00:00.000Z',
    createdByUserId: 'usr-prev-ops-004',
  },
  {
    ownerPropertyId: '44444444-4444-4444-8444-444444444006',
    propertyId: '33333333-3333-4333-8333-333333333005',
    ownerId: '11111111-1111-4111-8111-111111111001',
    associationType: 'Primary Owner',
    effectiveFrom: '2027-03-02',
    effectiveTo: null,
    ownershipShare: 100,
    isPrimaryContact: true,
    associationStatus: 'Active',
    associationNotes: 'Draft mandate awaiting verification (Demo).',
    createdAt: '2027-03-02T07:45:00.000Z',
    createdByUserId: 'usr-prev-ops-004',
  },
  {
    ownerPropertyId: '44444444-4444-4444-8444-444444444007',
    propertyId: '33333333-3333-4333-8333-333333333006',
    ownerId: '11111111-1111-4111-8111-111111111003',
    associationType: 'Primary Owner',
    effectiveFrom: '2027-01-10',
    effectiveTo: '2027-02-28',
    ownershipShare: 100,
    isPrimaryContact: false,
    associationStatus: 'Historical',
    associationNotes: 'Closed resale association preserved in history (Demo).',
    createdAt: '2027-01-10T09:00:00.000Z',
    createdByUserId: 'usr-prev-ops-004',
  },
];

export interface SeedDemoDataResult {
  skipped: boolean;
  reason: string | null;
  inserted: {
    parties: number;
    owners: number;
    properties: number;
    ownerProperties: number;
  };
}

/**
 * Idempotently seeds fictional Pune demonstration records into PostgreSQL.
 * Uses ON CONFLICT DO NOTHING and active-link guards so re-running never
 * duplicates rows or overwrites user-modified data.
 */
export async function seedDemoData(
  pool: Pool,
  options?: { onlyIfEmpty?: boolean },
): Promise<SeedDemoDataResult> {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    if (options?.onlyIfEmpty) {
      const countsRes = await client.query<{
        party_count: string;
        owner_count: string;
        property_count: string;
      }>(
        `SELECT
          (SELECT COUNT(*) FROM party)::text AS party_count,
          (SELECT COUNT(*) FROM owner)::text AS owner_count,
          (SELECT COUNT(*) FROM property)::text AS property_count`,
      );
      const row = countsRes.rows[0];
      const hasAnyData =
        Number(row.party_count) > 0 ||
        Number(row.owner_count) > 0 ||
        Number(row.property_count) > 0;
      if (hasAnyData) {
        await client.query('ROLLBACK');
        return {
          skipped: true,
          reason: 'Database already contains records; skipped automatic seeding to preserve existing data.',
          inserted: { parties: 0, owners: 0, properties: 0, ownerProperties: 0 },
        };
      }
    }

    let insertedParties = 0;
    for (const p of SEED_PARTIES) {
      const res = await client.query(
        `INSERT INTO party (
          party_id, party_type, display_name, first_name, middle_name, last_name,
          organization_name, primary_email, alternate_email, primary_phone, alternate_phone,
          address_line_1, address_line_2, locality, city, state, postal_code, country,
          record_status, created_at, created_by_user_id
        ) VALUES (
          $1, $2, $3, $4, $5, $6,
          $7, $8, $9, $10, $11,
          $12, $13, $14, $15, $16, $17, $18,
          $19, $20, $21
        )
        ON CONFLICT (party_id) DO NOTHING`,
        [
          p.partyId,
          p.partyType,
          p.displayName,
          p.firstName,
          p.middleName,
          p.lastName,
          p.organizationName,
          p.primaryEmail,
          p.alternateEmail,
          p.primaryPhone,
          p.alternatePhone,
          p.addressLine1,
          p.addressLine2,
          p.locality,
          p.city,
          p.state,
          p.postalCode,
          p.country,
          p.recordStatus,
          p.createdAt,
          toDbActorUuid(p.createdByUserId),
        ],
      );
      insertedParties += res.rowCount ?? 0;
    }

    let insertedOwners = 0;
    for (const o of SEED_OWNERS) {
      const res = await client.query(
        `INSERT INTO owner (
          owner_id, party_id, owner_reference, owner_type, owner_status,
          owner_since, preferred_contact_method, preferred_contact_time,
          communication_notes, source, contact_person_name, notes,
          version, created_at, created_by_user_id
        )
        SELECT
          $1, $2, $3::VARCHAR(50), $4, $5,
          $6, $7, $8,
          $9, $10, $11, $12,
          $13, $14, $15
        WHERE NOT EXISTS (
          SELECT 1 FROM owner existing
          WHERE existing.owner_id = $1
             OR existing.party_id = $2
             OR existing.owner_reference = $3::VARCHAR(50)
        )`,
        [
          o.ownerId,
          o.partyId,
          o.ownerReference,
          o.ownerType,
          o.ownerStatus,
          o.ownerSince,
          o.preferredContactMethod,
          o.preferredContactTime,
          o.communicationNotes,
          o.source,
          o.contactPersonName,
          o.notes,
          o.version,
          o.createdAt,
          toDbActorUuid(o.createdByUserId),
        ],
      );
      insertedOwners += res.rowCount ?? 0;
    }

    let insertedProperties = 0;
    for (const prop of SEED_PROPERTIES) {
      const res = await client.query(
        `INSERT INTO property (
          property_id, property_reference, property_title, property_type, listing_type,
          description, address_line_1, address_line_2, locality, city, state, postal_code, country,
          landmark, built_up_area, carpet_area, area_unit, bedroom_count, bathroom_count,
          balcony_count, floor_number, total_floors, furnishing_status, parking_details,
          amenities, possession_status, facing, age_of_property,
          sale_price, monthly_rent, security_deposit, currency_code, is_price_negotiable,
          property_status, source_notes, version, created_at, created_by_user_id
        )
        SELECT
          $1, $2::VARCHAR(50), $3, $4, $5,
          $6, $7, $8, $9, $10, $11, $12, $13,
          $14, $15, $16, $17, $18, $19,
          $20, $21, $22, $23, $24,
          $25::jsonb, $26, $27, $28,
          $29, $30, $31, $32, $33,
          $34, $35, $36, $37, $38
        WHERE NOT EXISTS (
          SELECT 1 FROM property existing
          WHERE existing.property_id = $1 OR existing.property_reference = $2::VARCHAR(50)
        )`,
        [
          prop.propertyId,
          prop.propertyReference,
          prop.propertyTitle,
          prop.propertyType,
          prop.listingType,
          prop.description,
          prop.addressLine1,
          prop.addressLine2,
          prop.locality,
          prop.city,
          prop.state,
          prop.postalCode,
          prop.country,
          prop.landmark,
          prop.builtUpArea,
          prop.carpetArea,
          prop.areaUnit,
          prop.bedroomCount,
          prop.bathroomCount,
          prop.balconyCount,
          prop.floorNumber,
          prop.totalFloors,
          prop.furnishingStatus,
          prop.parkingDetails,
          JSON.stringify(prop.amenities),
          prop.possessionStatus,
          prop.facing,
          prop.ageOfProperty,
          prop.salePrice,
          prop.monthlyRent,
          prop.securityDeposit,
          prop.currencyCode,
          prop.isPriceNegotiable,
          prop.propertyStatus,
          prop.sourceNotes,
          prop.version,
          prop.createdAt,
          toDbActorUuid(prop.createdByUserId),
        ],
      );
      insertedProperties += res.rowCount ?? 0;
    }

    let insertedLinks = 0;
    for (const op of SEED_OWNER_PROPERTIES) {
      const res = await client.query(
        `INSERT INTO owner_property (
          owner_property_id, property_id, owner_id, association_type,
          effective_from, effective_to, ownership_share, is_primary_contact,
          association_status, association_notes, created_at, created_by_user_id
        )
        SELECT
          $1, $2, $3, $4,
          $5, $6, $7, $8,
          $9::VARCHAR(30), $10, $11, $12
        WHERE NOT EXISTS (
          SELECT 1 FROM owner_property existing
          WHERE existing.owner_property_id = $1
             OR (
               $9::VARCHAR(30) = 'Active'
               AND existing.property_id = $2
               AND existing.association_status = 'Active'
               AND (existing.owner_id = $3 OR ($8 = TRUE AND existing.is_primary_contact = TRUE))
             )
        )`,
        [
          op.ownerPropertyId,
          op.propertyId,
          op.ownerId,
          op.associationType,
          op.effectiveFrom,
          op.effectiveTo,
          op.ownershipShare,
          op.isPrimaryContact,
          op.associationStatus,
          op.associationNotes,
          op.createdAt,
          toDbActorUuid(op.createdByUserId),
        ],
      );
      insertedLinks += res.rowCount ?? 0;
    }

    await client.query('COMMIT');
    return {
      skipped: false,
      reason: null,
      inserted: {
        parties: insertedParties,
        owners: insertedOwners,
        properties: insertedProperties,
        ownerProperties: insertedLinks,
      },
    };
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

const isDirectExecution =
  typeof process.argv[1] === 'string' &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectExecution) {
  const { dbPool } = await import('./connection.ts');
  try {
    const result = await seedDemoData(dbPool);
    console.log('[PropConnect] Demo seed completed:', JSON.stringify(result));
  } finally {
    await dbPool.end();
  }
}

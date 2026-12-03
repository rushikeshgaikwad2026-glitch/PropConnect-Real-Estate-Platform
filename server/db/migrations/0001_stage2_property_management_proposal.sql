-- ============================================================================
-- PropConnect — Stage 2 Property Management PostgreSQL Migration Proposal
-- File: 0001_stage2_property_management_proposal.sql
-- Status: PROPOSAL ONLY — NOT EXECUTED (PostgreSQL credentials & schema
--         approval pending; see server/db/migrations/README.md)
--
-- Provisional Technical Decisions Documented Here:
--   1. DBCR-005 (Pricing Model Reconciliation / PDS-003):
--      Replaces ambiguous single `asking_price` input with explicit
--      listing-specific columns `sale_price` (Sale) and `monthly_rent` (Rent)
--      plus optional `security_deposit` (Rent), enforced via CHECK constraints.
--      Provides generated column `asking_price` = COALESCE(sale_price, monthly_rent)
--      strictly for read-only backward compatibility.
--   2. Property Status Vocabulary:
--      Uses SCR-011..SCR-014 operational statuses:
--      Draft, Available, Reserved, Under Offer, Sold, Rented, Inactive, Withdrawn
--      (reconciling PC-SD-013 screen spec with PC-SD-006/PC-SD-031 pending formal review).
--   3. DBCR-004 / DMD-007 (OwnerProperty Historical Preservation):
--      Preserves historical owner associations via effective_from / effective_to
--      and association_status ('Active', 'Historical', 'Inactive') with RESTRICT deletes.
--   4. Concurrency Control (WFC-009):
--      Adds integer `version` column on `property` for optimistic locking.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- Prerequisite Shared Identity & Owner Role Tables (Stage 2 Minimal Dependency)
-- Full Owner Management module (SCR-016..SCR-019) is deferred to Stage 2b/3.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS party (
    party_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    party_type VARCHAR(30) NOT NULL CHECK (party_type IN ('Individual', 'Organization')),
    display_name VARCHAR(200) NOT NULL,
    first_name VARCHAR(100) NULL,
    last_name VARCHAR(100) NULL,
    organization_name VARCHAR(200) NULL,
    primary_email VARCHAR(255) NULL,
    primary_phone VARCHAR(30) NULL,
    city VARCHAR(100) NULL,
    state VARCHAR(100) NULL,
    country VARCHAR(100) NOT NULL DEFAULT 'India',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_by_user_id UUID NULL,
    updated_at TIMESTAMPTZ NULL,
    updated_by_user_id UUID NULL
);

CREATE TABLE IF NOT EXISTS owner (
    owner_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    party_id UUID NOT NULL UNIQUE REFERENCES party(party_id) ON DELETE RESTRICT,
    owner_reference VARCHAR(50) NOT NULL UNIQUE,
    owner_type VARCHAR(40) NOT NULL CHECK (owner_type IN ('Individual', 'Joint', 'Organization', 'Representative')),
    owner_status VARCHAR(30) NOT NULL DEFAULT 'Active' CHECK (owner_status IN ('Active', 'Inactive', 'Archived')),
    notes TEXT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_by_user_id UUID NULL,
    updated_at TIMESTAMPTZ NULL,
    updated_by_user_id UUID NULL
);

-- ----------------------------------------------------------------------------
-- Core Property Inventory Table (PC-SD-008 §8.1 + DBCR-005 Provisional Decision)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS property (
    property_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_reference VARCHAR(50) NOT NULL UNIQUE,
    property_title VARCHAR(200) NOT NULL,
    property_type VARCHAR(50) NOT NULL CHECK (
        property_type IN (
            'Apartment',
            'Flat',
            'Villa',
            'Independent House',
            'Row House',
            'Penthouse',
            'Plot'
        )
    ),
    listing_type VARCHAR(20) NOT NULL CHECK (listing_type IN ('Sale', 'Rent')),
    description TEXT NULL,

    -- Location Details
    address_line_1 VARCHAR(200) NOT NULL,
    address_line_2 VARCHAR(200) NULL,
    locality VARCHAR(120) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    postal_code VARCHAR(20) NOT NULL,
    country VARCHAR(100) NOT NULL DEFAULT 'India',
    landmark VARCHAR(150) NULL,

    -- Property Specifications
    built_up_area NUMERIC(12,2) NULL CHECK (built_up_area IS NULL OR built_up_area > 0),
    carpet_area NUMERIC(12,2) NULL CHECK (carpet_area IS NULL OR carpet_area > 0),
    area_unit VARCHAR(20) NULL CHECK (area_unit IS NULL OR area_unit IN ('sq.ft', 'sq.m', 'sq.yd')),
    bedroom_count INTEGER NULL CHECK (bedroom_count IS NULL OR bedroom_count >= 0),
    bathroom_count INTEGER NULL CHECK (bathroom_count IS NULL OR bathroom_count >= 0),
    balcony_count INTEGER NULL CHECK (balcony_count IS NULL OR balcony_count >= 0),
    floor_number INTEGER NULL CHECK (floor_number IS NULL OR floor_number >= 0),
    total_floors INTEGER NULL CHECK (total_floors IS NULL OR total_floors > 0),
    furnishing_status VARCHAR(30) NULL CHECK (
        furnishing_status IS NULL OR furnishing_status IN ('Unfurnished', 'Semi-Furnished', 'Fully Furnished')
    ),
    parking_details VARCHAR(120) NULL,
    amenities JSONB NOT NULL DEFAULT '[]'::jsonb,
    possession_status VARCHAR(60) NULL,
    facing VARCHAR(30) NULL,
    age_of_property VARCHAR(40) NULL,

    -- Provisional Listing-Specific Pricing Model (DBCR-005 Resolution Proposal)
    sale_price NUMERIC(14,2) NULL CHECK (sale_price IS NULL OR sale_price >= 0),
    monthly_rent NUMERIC(14,2) NULL CHECK (monthly_rent IS NULL OR monthly_rent >= 0),
    security_deposit NUMERIC(14,2) NULL CHECK (security_deposit IS NULL OR security_deposit >= 0),
    asking_price NUMERIC(14,2) GENERATED ALWAYS AS (COALESCE(sale_price, monthly_rent)) STORED,
    currency_code VARCHAR(3) NOT NULL DEFAULT 'INR' CHECK (currency_code ~ '^[A-Z]{3}$'),
    is_price_negotiable BOOLEAN NOT NULL DEFAULT FALSE,

    -- Lifecycle & Governance
    property_status VARCHAR(30) NOT NULL DEFAULT 'Draft' CHECK (
        property_status IN (
            'Draft',
            'Available',
            'Reserved',
            'Under Offer',
            'Sold',
            'Rented',
            'Inactive',
            'Withdrawn'
        )
    ),
    source_notes TEXT NULL,
    version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),

    -- Standard Audit Columns
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_by_user_id UUID NULL,
    updated_at TIMESTAMPTZ NULL,
    updated_by_user_id UUID NULL,

    -- Cross-Column Integrity Constraints
    CONSTRAINT ck_property_carpet_le_builtup CHECK (
        carpet_area IS NULL OR built_up_area IS NULL OR carpet_area <= built_up_area
    ),
    CONSTRAINT ck_property_floor_le_total CHECK (
        floor_number IS NULL OR total_floors IS NULL OR floor_number <= total_floors
    ),
    CONSTRAINT ck_property_area_unit_required CHECK (
        (built_up_area IS NULL AND carpet_area IS NULL) OR area_unit IS NOT NULL
    ),
    CONSTRAINT ck_property_listing_pricing_conditional CHECK (
        (listing_type = 'Sale' AND sale_price IS NOT NULL AND monthly_rent IS NULL AND security_deposit IS NULL)
        OR
        (listing_type = 'Rent' AND monthly_rent IS NOT NULL AND sale_price IS NULL)
    ),
    CONSTRAINT ck_property_terminal_listing_alignment CHECK (
        (property_status <> 'Sold' OR listing_type = 'Sale')
        AND
        (property_status <> 'Rented' OR listing_type = 'Rent')
    )
);

-- ----------------------------------------------------------------------------
-- Owner-Property Historical Association Table (PC-SD-008 §8.3 & PC-SD-042)
-- Operational association only; does NOT establish or certify legal title.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS owner_property (
    owner_property_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID NOT NULL REFERENCES owner(owner_id) ON DELETE RESTRICT,
    property_id UUID NOT NULL REFERENCES property(property_id) ON DELETE RESTRICT,
    association_type VARCHAR(40) NOT NULL DEFAULT 'Primary Owner' CHECK (
        association_type IN ('Primary Owner', 'Co-Owner', 'Authorized Representative', 'Previous Owner')
    ),
    effective_from DATE NOT NULL DEFAULT CURRENT_DATE,
    effective_to DATE NULL,
    ownership_share NUMERIC(7,4) NULL CHECK (ownership_share IS NULL OR (ownership_share > 0 AND ownership_share <= 100)),
    is_primary_contact BOOLEAN NOT NULL DEFAULT TRUE,
    association_status VARCHAR(30) NOT NULL DEFAULT 'Active' CHECK (
        association_status IN ('Active', 'Historical', 'Pending Confirmation', 'Inactive')
    ),
    association_notes TEXT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_by_user_id UUID NULL,
    CONSTRAINT ck_owner_property_dates CHECK (
        effective_to IS NULL OR effective_to >= effective_from
    )
);

CREATE UNIQUE INDEX IF NOT EXISTS uq_owner_property_active_link
    ON owner_property (property_id, owner_id)
    WHERE association_status = 'Active';

CREATE UNIQUE INDEX IF NOT EXISTS uq_owner_property_primary_contact
    ON owner_property (property_id)
    WHERE association_status = 'Active' AND is_primary_contact = TRUE;

-- ----------------------------------------------------------------------------
-- Property Image Metadata Table (PC-SD-008 §8.2)
-- Binary files are NOT stored in PostgreSQL; storage_reference points to
-- external cloud object storage once configured.
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS property_image (
    property_image_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID NOT NULL REFERENCES property(property_id) ON DELETE RESTRICT,
    storage_reference VARCHAR(500) NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    mime_type VARCHAR(100) NOT NULL CHECK (mime_type IN ('image/jpeg', 'image/png', 'image/webp')),
    file_size_bytes BIGINT NOT NULL CHECK (file_size_bytes > 0 AND file_size_bytes <= 5242880),
    display_order INTEGER NOT NULL DEFAULT 1 CHECK (display_order >= 1),
    is_primary BOOLEAN NOT NULL DEFAULT FALSE,
    uploaded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    uploaded_by_user_id UUID NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS uq_property_image_primary
    ON property_image (property_id)
    WHERE is_primary = TRUE;

-- ----------------------------------------------------------------------------
-- Status History & Audit Event Tables (PC-SD-008 §16.1 & §16.2)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS status_history (
    status_history_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    actor_user_id UUID NULL,
    entity_type VARCHAR(100) NOT NULL,
    entity_record_id UUID NOT NULL,
    previous_status VARCHAR(50) NULL,
    new_status VARCHAR(50) NOT NULL,
    changed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    change_reason TEXT NULL
);

CREATE TABLE IF NOT EXISTS audit_event (
    audit_event_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    actor_user_id UUID NULL,
    event_type VARCHAR(40) NOT NULL,
    entity_type VARCHAR(100) NOT NULL,
    entity_record_id UUID NOT NULL,
    event_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    before_value JSONB NULL,
    after_value JSONB NULL,
    event_description TEXT NULL,
    source VARCHAR(40) NULL
);

-- ----------------------------------------------------------------------------
-- Candidate Secondary Indexes (PC-SD-008 §18 & PC-SD-007 §11.2)
-- ----------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_property_status_listing
    ON property (property_status, listing_type);

CREATE INDEX IF NOT EXISTS idx_property_locality_type
    ON property (locality, property_type);

CREATE INDEX IF NOT EXISTS idx_property_sale_price
    ON property (sale_price)
    WHERE sale_price IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_property_monthly_rent
    ON property (monthly_rent)
    WHERE monthly_rent IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_property_created_at
    ON property (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_owner_property_property
    ON owner_property (property_id, association_status);

CREATE INDEX IF NOT EXISTS idx_property_image_property
    ON property_image (property_id, display_order);

CREATE INDEX IF NOT EXISTS idx_status_history_entity
    ON status_history (entity_type, entity_record_id, changed_at DESC);

CREATE INDEX IF NOT EXISTS idx_audit_event_entity
    ON audit_event (entity_type, entity_record_id, event_at DESC);

-- ============================================================================
-- PropConnect — Stage 3 Owner & Seller Management PostgreSQL Migration Proposal
-- File: 0002_stage3_owner_management_proposal.sql
-- Prerequisite: 0001_stage2_property_management_proposal.sql
-- Status: PROPOSAL ONLY — NOT EXECUTED (PostgreSQL credentials & Cloud SQL
--         provisioning pending; see server/db/migrations/README.md)
--
-- Design Alignment:
--   - PC-SD-036 (DMD-001): Shared Party Identity + Owner Role separation
--   - PC-SD-042 (DMD-007 / DBCR-004): Historical OwnerProperty preservation
--   - PC-SD-008 v2.0 + PC-SD-014 (SCR-016..SCR-019): Reconciled Party/Owner cols
--   - Non-destructive additive ALTER TABLE statements; no duplicate tables.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Extend Shared `party` Table (Reconciling PC-SD-008 §7.1 & PC-SD-014 §7)
-- ----------------------------------------------------------------------------
ALTER TABLE party
    ADD COLUMN IF NOT EXISTS middle_name VARCHAR(100) NULL,
    ADD COLUMN IF NOT EXISTS alternate_email VARCHAR(254) NULL,
    ADD COLUMN IF NOT EXISTS alternate_phone VARCHAR(30) NULL,
    ADD COLUMN IF NOT EXISTS address_line_1 VARCHAR(200) NULL,
    ADD COLUMN IF NOT EXISTS address_line_2 VARCHAR(200) NULL,
    ADD COLUMN IF NOT EXISTS locality VARCHAR(120) NULL,
    ADD COLUMN IF NOT EXISTS postal_code VARCHAR(20) NULL,
    ADD COLUMN IF NOT EXISTS record_status VARCHAR(30) NOT NULL DEFAULT 'Active';

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'ck_party_identity_by_type'
    ) THEN
        ALTER TABLE party
            ADD CONSTRAINT ck_party_identity_by_type CHECK (
                (party_type = 'Individual' AND first_name IS NOT NULL AND last_name IS NOT NULL)
                OR
                (party_type = 'Organization' AND organization_name IS NOT NULL)
            );
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'ck_party_record_status'
    ) THEN
        ALTER TABLE party
            ADD CONSTRAINT ck_party_record_status CHECK (
                record_status IN ('Active', 'Inactive')
            );
    END IF;
END $$;

-- ----------------------------------------------------------------------------
-- 2. Extend `owner` Business Role Table (PC-SD-036 §4.3 & PC-SD-014 §7)
--    Keeps identity & contact fields in `party` without duplicating them here.
-- ----------------------------------------------------------------------------
ALTER TABLE owner
    ADD COLUMN IF NOT EXISTS owner_since DATE NULL DEFAULT CURRENT_DATE,
    ADD COLUMN IF NOT EXISTS preferred_contact_method VARCHAR(30) NULL,
    ADD COLUMN IF NOT EXISTS preferred_contact_time VARCHAR(80) NULL,
    ADD COLUMN IF NOT EXISTS communication_notes TEXT NULL,
    ADD COLUMN IF NOT EXISTS source VARCHAR(80) NULL,
    ADD COLUMN IF NOT EXISTS contact_person_name VARCHAR(150) NULL,
    ADD COLUMN IF NOT EXISTS version INTEGER NOT NULL DEFAULT 1;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'ck_owner_preferred_contact_method'
    ) THEN
        ALTER TABLE owner
            ADD CONSTRAINT ck_owner_preferred_contact_method CHECK (
                preferred_contact_method IS NULL
                OR preferred_contact_method IN ('Phone', 'Email', 'WhatsApp', 'Any')
            );
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'ck_owner_version_positive'
    ) THEN
        ALTER TABLE owner
            ADD CONSTRAINT ck_owner_version_positive CHECK (version >= 1);
    END IF;
END $$;

-- ----------------------------------------------------------------------------
-- 3. Extend `owner_property` Audit Update Metadata (PC-SD-042 §5.2)
-- ----------------------------------------------------------------------------
ALTER TABLE owner_property
    ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NULL,
    ADD COLUMN IF NOT EXISTS updated_by_user_id UUID NULL;

-- ----------------------------------------------------------------------------
-- 4. Secondary Indexes for Owner Search, Duplicate Review, and Ownership Views
-- ----------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_party_display_name
    ON party (LOWER(display_name));

CREATE INDEX IF NOT EXISTS idx_party_primary_phone
    ON party (primary_phone)
    WHERE primary_phone IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_party_primary_email
    ON party (LOWER(primary_email))
    WHERE primary_email IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_owner_status_type
    ON owner (owner_status, owner_type);

CREATE INDEX IF NOT EXISTS idx_owner_property_owner_status
    ON owner_property (owner_id, association_status, effective_from DESC);

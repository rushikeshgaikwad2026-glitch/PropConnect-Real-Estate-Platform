-- ============================================================================
-- PropConnect — Stage 4 Actor Metadata & Schema Reconciliation Proposal
-- File: 0003_stage4_actor_metadata_and_reconciliation_proposal.sql
-- Prerequisite: 0001_stage2_property_management_proposal.sql,
--               0002_stage3_owner_management_proposal.sql
-- Status: PROPOSAL ONLY — NOT EXECUTED (Do not apply automatically)
--
-- Purpose:
--   Captures non-destructive, additive columns identified during Stage 4 Task 3
--   PostgreSQL adapter implementation without altering or dropping existing
--   Stage 2/3 tables or inventing unresolved BA policy decisions:
--     1. Add actor display-name audit columns until a persistent `app_user`
--        directory table and foreign keys are finalized.
--     2. Add `is_demo_record` flag on `owner` to distinguish fictional seeded
--        demonstration owners without relying on reference-prefix conventions.
--     3. Document unresolved BA items left untouched by this proposal:
--        - `owner.owner_status` includes 'Archived' in SQL vs ['Active','Inactive'] in TS.
--        - `owner_property.association_status` includes 'Pending Confirmation' in SQL vs TS.
--        - Cross-row `owner_property.ownership_share` total = 100% validation (OP-001..003).
--        - Property status vocabulary reconciliation (PC-SD-013 vs PC-SD-006 / PC-SD-031).
--        - External object-storage configuration for `property_image`.
-- ============================================================================

ALTER TABLE party
    ADD COLUMN IF NOT EXISTS created_by_name VARCHAR(150) NULL,
    ADD COLUMN IF NOT EXISTS updated_by_name VARCHAR(150) NULL;

ALTER TABLE owner
    ADD COLUMN IF NOT EXISTS created_by_name VARCHAR(150) NULL,
    ADD COLUMN IF NOT EXISTS updated_by_name VARCHAR(150) NULL,
    ADD COLUMN IF NOT EXISTS is_demo_record BOOLEAN NOT NULL DEFAULT FALSE;

ALTER TABLE property
    ADD COLUMN IF NOT EXISTS created_by_name VARCHAR(150) NULL,
    ADD COLUMN IF NOT EXISTS updated_by_name VARCHAR(150) NULL;

ALTER TABLE owner_property
    ADD COLUMN IF NOT EXISTS created_by_name VARCHAR(150) NULL,
    ADD COLUMN IF NOT EXISTS updated_by_name VARCHAR(150) NULL;

ALTER TABLE property_image
    ADD COLUMN IF NOT EXISTS uploaded_by_name VARCHAR(150) NULL;

ALTER TABLE status_history
    ADD COLUMN IF NOT EXISTS actor_name VARCHAR(150) NULL,
    ADD COLUMN IF NOT EXISTS actor_role VARCHAR(80) NULL;

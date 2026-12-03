# PropConnect Database Migration Proposals (Stages 2 & 3)

## Current Environment Status
- **PostgreSQL Connection:** Not provisioned (`SQL_HOST`, `SQL_DB_NAME`, `SQL_USER`, `SQL_ADMIN_USER`, `DATABASE_URL`, and `PGHOST` are absent in the runtime container).
- **Migration Execution Status:** **NOT APPLIED** — Both SQL migration proposals below are reviewed, non-destructive DDL scripts awaiting Cloud SQL / PostgreSQL provisioning and stakeholder sign-off:
  1. `0001_stage2_property_management_proposal.sql` — Property inventory (`property`), `property_image`, baseline `party` / `owner` / `owner_property`, `status_history`, and `audit_event`.
  2. `0002_stage3_owner_management_proposal.sql` — Additive `ALTER TABLE` extension reconciling shared `party` identity (`PC-SD-036`), `owner` business role attributes (`PC-SD-014` & `PC-SD-036`), and `owner_property` update/history indexes (`PC-SD-042`) without creating duplicate tables.

## Provisional Technical Decisions & BA Reconciliation Notes

### 1. Shared Party Identity & Role Separation (`DMD-001` / `DBCR-002` / `PC-SD-036`)
- **Conflict Identified:** `PC-SD-014` lists personal contact and address fields inside Owner forms (`OWF-004`–`OWF-018`), whereas `PC-SD-036` mandates keeping identity/contact attributes on `party` and role-specific metadata on `owner` (`party_id UNIQUE` -> 1:0..1). Also `PC-SD-014` includes `Alternate Email` (`OWF-012`) and `Locality` (`OWF-015`), which are absent from `PC-SD-008 §7.1` (`DBCR-003` notes contact normalization is Open).
- **Provisional Decision:** Store `first_name`, `middle_name`, `last_name`, `organization_name`, `display_name`, `primary_phone`, `alternate_phone`, `primary_email`, `alternate_email`, and address (`address_line_1`, `address_line_2`, `locality`, `city`, `state`, `postal_code`, `country`) exclusively in `party`; store `owner_reference`, `owner_type`, `owner_status`, `owner_since`, `preferred_contact_method`, `preferred_contact_time`, `communication_notes`, `source`, `contact_person_name`, `notes`, and optimistic `version` in `owner`.

### 2. Owner Types & Status Vocabulary (`UXD-035`, `PC-SD-014 §11`)
- `owner_type` supports `'Individual'`, `'Joint'`, `'Organization'`, and `'Representative'`. `Organization` maps to `party_type = 'Organization'`; `Individual`, `Joint`, and `Representative` map to `party_type = 'Individual'` (pending final stakeholder validation of `UXD-035`).
- `owner_status` uses `PC-SD-014` operational statuses `'Active'` and `'Inactive'` (with `'Archived'` permitted in `0001` constraint for future archival policy alignment).

### 3. Property Pricing Model (`DBCR-005` in `PC-SD-009 v2.0` / `PDS-003` in `PC-SD-008`)
- Provisional resolution separates `sale_price` (Sale) and `monthly_rent` + `security_deposit` (Rent) with `currency_code = 'INR'`, `ck_property_listing_pricing_conditional`, and read-only generated column `asking_price`.

### 4. Property Status Vocabulary (`PC-SD-013` vs `PC-SD-006` vs `PC-SD-031`)
- Operational statuses use `PC-SD-013`: `Draft`, `Available`, `Reserved`, `Under Offer`, `Sold`, `Rented`, `Inactive`, `Withdrawn` pending BA baseline reconciliation with `PC-SD-031`.

### 5. Owner-Property Historical Association (`DBCR-004` / `DMD-007` in `PC-SD-042`)
- `owner_property` retains all active and historical associations (`effective_from`, `effective_to`, `association_status`, `is_primary_contact`, `ON DELETE RESTRICT`).
- Ending an association or reassigning a property's primary contact closes the prior active association (`effective_to = CURRENT_DATE`, `association_status = 'Historical'`, `is_primary_contact = FALSE`) rather than deleting or overwriting it.
- Open questions `OP-001`–`OP-003` (multi-owner share totals = 100% enforcement) remain provisional: `ownership_share` accepts `(0, 100]` without forcing cross-row sum = 100%.

### 6. RBAC Provisional Scope (`PC-SD-030 §7.3` & `UXD-042`)
- `SALES_MANAGER` and `OPERATIONS_COORDINATOR`: full Owner create, edit, status change, and `OwnerProperty` association management.
- `REAL_ESTATE_AGENT`: `owner.read` + `owner.create` (`UC-005` & `PC-SD-030` `C`), plus conditional `owner.update` strictly on owner records created by that agent until AgentAssignment-level scoping is implemented.
- `ADMINISTRATOR`: `owner.read` oversight with masked personal phone/email values per `SOD-001` / `UXD-042`, and `403 ERR-002` on all owner/association mutations.

## Google AI Studio Cloud SQL (PostgreSQL) Provisioning Gate
1. **Supported Workflow:** Google AI Studio supports Cloud SQL Developer Edition (PostgreSQL) through the gated consent flow (`cloudsql-setup`), which requires explicit user confirmation in the UI (selecting target Google Cloud project/region, accepting ToS, and ensuring project billing/API eligibility) before creating an instance or installing `pg` / `drizzle-orm`.
2. **Required Credentials / Environment Variables:** Once provisioned, the runtime receives `SQL_HOST`, `SQL_DB_NAME`, `SQL_USER`, `SQL_PASSWORD` (for pooled app queries via Cloud SQL Auth Proxy) and `SQL_ADMIN_USER`, `SQL_ADMIN_PASSWORD` (for schema migrations).
3. **Safe Migration Sequence (Once Connected):**
   1. Verify database connectivity and `pgcrypto` extension support.
   2. Execute `0001_stage2_property_management_proposal.sql` inside a transaction.
   3. Execute `0002_stage3_owner_management_proposal.sql` inside a transaction.
   4. Verify tables/columns/constraints via `information_schema` and seed initial operational/demo records if empty.
   5. Implement PostgreSQL adapters behind `PropertyRepository` and `OwnerRepository` and verify all integration tests against PostgreSQL.

# Physical Database Schema Design

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-008 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Physical Database Schema Design |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 2.0 |
| Date | 14 March 2027 |
| Status | Draft – For Technical Review and Validation |
| Supersedes | Version 1.0 – 27 January 2027 |
| Proposed DBMS | PostgreSQL |
| Related Documents | PC-SD-004 v2.0, PC-SD-005 v2.0, PC-SD-006 v2.0, PC-SD-007 v2.0, PC-SD-009, PC-SD-035, PC-SD-049 |

---

## 1. Purpose

This document defines the proposed physical relational database schema for PropConnect.

It translates the logical entities, attributes, relationships and integrity rules into a PostgreSQL-oriented table design.

The document is intended to provide a common reference for:

- Database implementation.
- Table and column creation.
- Primary and foreign key definitions.
- Data type selection.
- Nullability and uniqueness.
- Indexing.
- Referential integrity.
- Database review and validation.

The proposed PostgreSQL implementation remains subject to technical approval.

## 2. Physical Design Principles

1. Use UUID identifiers for primary keys.
2. Use explicit foreign keys for enforceable relationships.
3. Use consistent naming conventions.
4. Use appropriate numeric precision for monetary and measurement attributes.
5. Use TIMESTAMPTZ for timestamps where timezone-aware recording is required.
6. Use DATE for calendar-only values.
7. Use controlled reference values for business statuses.
8. Preserve historical records where business traceability is required.
9. Use database constraints for integrity wherever practical.
10. Avoid unapproved polymorphic references where they compromise referential integrity.

## 3. Naming Standards

| Database Element | Naming Convention | Example |
|---|---|---|
| Table | snake_case, singular | customer |
| Column | snake_case | customer_id |
| Primary key | table_name_id | property_id |
| Foreign key | referenced_table_id | customer_id |
| Index | idx_table_columns | idx_property_status |
| Unique constraint | uq_table_columns | uq_property_reference |
| Check constraint | chk_table_rule | chk_property_price |
| Foreign key constraint | fk_child_parent | fk_enquiry_customer |
| Junction table | descriptive singular name | user_role |

## 4. Common Physical Data Types

| Logical Type | Proposed PostgreSQL Type | Usage |
|---|---|---|
| UUID | UUID | Primary and foreign keys |
| VARCHAR | VARCHAR(n) | Bounded text |
| TEXT | TEXT | Long-form descriptions |
| INTEGER | INTEGER | Whole-number counts |
| DECIMAL | NUMERIC(p,s) | Monetary and measurement values |
| BOOLEAN | BOOLEAN | True/false values |
| DATE | DATE | Calendar dates |
| DATETIME | TIMESTAMPTZ | Timezone-aware timestamps |
| JSON | JSONB | Structured flexible values where approved |

Proposed monetary precision: NUMERIC(14,2), subject to business and technical validation.

Proposed area precision: NUMERIC(12,2), subject to unit and range validation.

## 5. Schema Organization

The proposed database uses a single application schema named `propconnect`.

The tables are grouped conceptually into the following domains:

1. Identity and access management.
2. Party and business roles.
3. Property management.
4. Customer and enquiry management.
5. Lead and opportunity management.
6. Agent assignment and follow-up.
7. Property search and matching.
8. Site visit management.
9. Negotiation and offers.
10. Transaction management.
11. Audit and document management.

These are conceptual domains, not necessarily separate PostgreSQL schemas.

## 6. Identity and Access Management Tables

### 6.1 user

| Column | PostgreSQL Type | Null | Key | Description |
|---|---|---|---|---|
| user_id | UUID | No | PK | Unique user identifier |
| username | VARCHAR(100) | No | UK | Login username |
| email | VARCHAR(254) | No | UK | Email address |
| password_hash | VARCHAR(255) | No | — | Secure password hash |
| account_status | VARCHAR(30) | No | — | Account lifecycle status |
| last_login_at | TIMESTAMPTZ | Yes | — | Last successful login |
| created_at | TIMESTAMPTZ | No | — | Creation timestamp |
| created_by_user_id | UUID | Yes | FK | Creating user |
| updated_at | TIMESTAMPTZ | Yes | — | Latest update |
| updated_by_user_id | UUID | Yes | FK | Updating user |

### 6.2 role

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| role_id | UUID | No | PK |
| role_name | VARCHAR(100) | No | UK |
| description | TEXT | Yes | — |
| is_active | BOOLEAN | No | — |
| created_at | TIMESTAMPTZ | No | — |
| created_by_user_id | UUID | Yes | FK |
| updated_at | TIMESTAMPTZ | Yes | — |
| updated_by_user_id | UUID | Yes | FK |

### 6.3 permission

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| permission_id | UUID | No | PK |
| permission_code | VARCHAR(120) | No | UK |
| permission_name | VARCHAR(150) | No | — |
| description | TEXT | Yes | — |
| created_at | TIMESTAMPTZ | No | — |

### 6.4 user_role

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| user_role_id | UUID | No | PK |
| user_id | UUID | No | FK |
| role_id | UUID | No | FK |
| assigned_at | TIMESTAMPTZ | No | — |
| assigned_by_user_id | UUID | Yes | FK |
| is_active | BOOLEAN | No | — |

### 6.5 role_permission

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| role_permission_id | UUID | No | PK |
| role_id | UUID | No | FK |
| permission_id | UUID | No | FK |
| granted_at | TIMESTAMPTZ | No | — |
| granted_by_user_id | UUID | Yes | FK |
| is_active | BOOLEAN | No | — |

## 7. Party and Business Role Tables

### 7.1 party

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| party_id | UUID | No | PK |
| party_type | VARCHAR(30) | No | — |
| display_name | VARCHAR(200) | No | — |
| first_name | VARCHAR(100) | Yes | — |
| middle_name | VARCHAR(100) | Yes | — |
| last_name | VARCHAR(100) | Yes | — |
| organization_name | VARCHAR(200) | Yes | — |
| primary_email | VARCHAR(254) | Yes | — |
| primary_phone | VARCHAR(30) | Yes | — |
| alternate_phone | VARCHAR(30) | Yes | — |
| address_line_1 | VARCHAR(200) | Yes | — |
| address_line_2 | VARCHAR(200) | Yes | — |
| city | VARCHAR(100) | Yes | — |
| state | VARCHAR(100) | Yes | — |
| postal_code | VARCHAR(20) | Yes | — |
| country | VARCHAR(100) | Yes | — |
| created_at | TIMESTAMPTZ | No | — |
| created_by_user_id | UUID | Yes | FK |
| updated_at | TIMESTAMPTZ | Yes | — |
| updated_by_user_id | UUID | Yes | FK |

### 7.2 customer

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| customer_id | UUID | No | PK |
| party_id | UUID | No | FK, UK |
| customer_type | VARCHAR(40) | No | — |
| customer_status | VARCHAR(30) | No | — |
| customer_since | DATE | Yes | — |
| notes | TEXT | Yes | — |
| created_at | TIMESTAMPTZ | No | — |
| created_by_user_id | UUID | Yes | FK |
| updated_at | TIMESTAMPTZ | Yes | — |
| updated_by_user_id | UUID | Yes | FK |

### 7.3 owner

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| owner_id | UUID | No | PK |
| party_id | UUID | No | FK, UK |
| owner_type | VARCHAR(40) | No | — |
| owner_status | VARCHAR(30) | No | — |
| notes | TEXT | Yes | — |
| created_at | TIMESTAMPTZ | No | — |
| created_by_user_id | UUID | Yes | FK |
| updated_at | TIMESTAMPTZ | Yes | — |
| updated_by_user_id | UUID | Yes | FK |

### 7.4 agent_profile

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| agent_profile_id | UUID | No | PK |
| party_id | UUID | No | FK, UK |
| user_id | UUID | Yes | FK, UK |
| employee_reference | VARCHAR(80) | Yes | UK |
| agent_status | VARCHAR(30) | No | — |
| joining_date | DATE | Yes | — |
| specialization | VARCHAR(150) | Yes | — |
| notes | TEXT | Yes | — |
| created_at | TIMESTAMPTZ | No | — |
| created_by_user_id | UUID | Yes | FK |
| updated_at | TIMESTAMPTZ | Yes | — |
| updated_by_user_id | UUID | Yes | FK |

The relationship between Party and AgentProfile and between User and AgentProfile remains subject to validation.

## 8. Property Management Tables

### 8.1 property

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| property_id | UUID | No | PK |
| property_reference | VARCHAR(50) | No | UK |
| property_type | VARCHAR(50) | No | — |
| listing_type | VARCHAR(20) | No | — |
| property_title | VARCHAR(200) | No | — |
| description | TEXT | Yes | — |
| address_line_1 | VARCHAR(200) | No | — |
| address_line_2 | VARCHAR(200) | Yes | — |
| locality | VARCHAR(120) | No | — |
| city | VARCHAR(100) | No | — |
| state | VARCHAR(100) | No | — |
| postal_code | VARCHAR(20) | No | — |
| country | VARCHAR(100) | No | — |
| built_up_area | NUMERIC(12,2) | Yes | — |
| carpet_area | NUMERIC(12,2) | Yes | — |
| area_unit | VARCHAR(20) | Yes | — |
| bedroom_count | INTEGER | Yes | — |
| bathroom_count | INTEGER | Yes | — |
| floor_number | INTEGER | Yes | — |
| total_floors | INTEGER | Yes | — |
| furnishing_status | VARCHAR(30) | Yes | — |
| asking_price | NUMERIC(14,2) | No | — |
| currency_code | VARCHAR(3) | No | — |
| property_status | VARCHAR(30) | No | — |
| created_at | TIMESTAMPTZ | No | — |
| created_by_user_id | UUID | Yes | FK |
| updated_at | TIMESTAMPTZ | Yes | — |
| updated_by_user_id | UUID | Yes | FK |

The pricing model requires further validation to determine whether sale price and rental amount should be separate attributes.

### 8.2 property_image

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| property_image_id | UUID | No | PK |
| property_id | UUID | No | FK |
| storage_reference | VARCHAR(500) | No | — |
| file_name | VARCHAR(255) | No | — |
| display_order | INTEGER | Yes | — |
| is_primary | BOOLEAN | No | — |
| uploaded_at | TIMESTAMPTZ | No | — |
| uploaded_by_user_id | UUID | Yes | FK |

### 8.3 owner_property

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| owner_property_id | UUID | No | PK |
| owner_id | UUID | No | FK |
| property_id | UUID | No | FK |
| association_type | VARCHAR(40) | No | — |
| effective_from | DATE | No | — |
| effective_to | DATE | Yes | — |
| ownership_share | NUMERIC(7,4) | Yes | — |
| is_primary_contact | BOOLEAN | Yes | — |
| association_status | VARCHAR(30) | No | — |
| created_at | TIMESTAMPTZ | No | — |
| created_by_user_id | UUID | Yes | FK |

## 9. Customer and Enquiry Tables

### 9.1 customer_preference

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| customer_preference_id | UUID | No | PK |
| customer_id | UUID | No | FK |
| preference_name | VARCHAR(120) | Yes | — |
| preferred_property_type | VARCHAR(50) | Yes | — |
| preferred_listing_type | VARCHAR(20) | Yes | — |
| minimum_budget | NUMERIC(14,2) | Yes | — |
| maximum_budget | NUMERIC(14,2) | Yes | — |
| preferred_localities | JSONB | Yes | — |
| minimum_bedrooms | INTEGER | Yes | — |
| maximum_bedrooms | INTEGER | Yes | — |
| minimum_area | NUMERIC(12,2) | Yes | — |
| maximum_area | NUMERIC(12,2) | Yes | — |
| area_unit | VARCHAR(20) | Yes | — |
| preference_status | VARCHAR(30) | No | — |
| created_at | TIMESTAMPTZ | No | — |
| created_by_user_id | UUID | Yes | FK |
| updated_at | TIMESTAMPTZ | Yes | — |
| updated_by_user_id | UUID | Yes | FK |

### 9.2 enquiry_source

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| enquiry_source_id | UUID | No | PK |
| source_name | VARCHAR(100) | No | UK |
| description | TEXT | Yes | — |
| is_active | BOOLEAN | No | — |

### 9.3 enquiry

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| enquiry_id | UUID | No | PK |
| customer_id | UUID | Yes | FK |
| enquiry_source_id | UUID | No | FK |
| property_id | UUID | Yes | FK |
| enquiry_reference | VARCHAR(50) | No | UK |
| enquiry_type | VARCHAR(40) | No | — |
| enquiry_description | TEXT | Yes | — |
| received_at | TIMESTAMPTZ | No | — |
| enquiry_status | VARCHAR(30) | No | — |
| priority | VARCHAR(20) | Yes | — |
| created_at | TIMESTAMPTZ | No | — |
| created_by_user_id | UUID | Yes | FK |
| updated_at | TIMESTAMPTZ | Yes | — |
| updated_by_user_id | UUID | Yes | FK |

## 10. Lead and Opportunity Tables

### 10.1 lead

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| lead_id | UUID | No | PK |
| enquiry_id | UUID | No | FK |
| lead_reference | VARCHAR(50) | No | UK |
| lead_status | VARCHAR(30) | No | — |
| qualification_result | VARCHAR(30) | Yes | — |
| qualification_notes | TEXT | Yes | — |
| qualified_at | TIMESTAMPTZ | Yes | — |
| created_at | TIMESTAMPTZ | No | — |
| created_by_user_id | UUID | Yes | FK |
| updated_at | TIMESTAMPTZ | Yes | — |
| updated_by_user_id | UUID | Yes | FK |

### 10.2 opportunity

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| opportunity_id | UUID | No | PK |
| lead_id | UUID | No | FK |
| opportunity_reference | VARCHAR(50) | No | UK |
| opportunity_type | VARCHAR(20) | No | — |
| opportunity_status | VARCHAR(30) | No | — |
| expected_value | NUMERIC(14,2) | Yes | — |
| expected_closure_date | DATE | Yes | — |
| probability | NUMERIC(5,2) | Yes | — |
| description | TEXT | Yes | — |
| created_at | TIMESTAMPTZ | No | — |
| created_by_user_id | UUID | Yes | FK |
| updated_at | TIMESTAMPTZ | Yes | — |
| updated_by_user_id | UUID | Yes | FK |

### 10.3 opportunity_property

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| opportunity_property_id | UUID | No | PK |
| opportunity_id | UUID | No | FK |
| property_id | UUID | No | FK |
| association_type | VARCHAR(40) | No | — |
| added_at | TIMESTAMPTZ | No | — |
| added_by_user_id | UUID | Yes | FK |

## 11. Agent Assignment and Follow-up Tables

### 11.1 agent_assignment

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| agent_assignment_id | UUID | No | PK |
| agent_profile_id | UUID | No | FK |
| enquiry_id | UUID | Yes | FK |
| lead_id | UUID | Yes | FK |
| opportunity_id | UUID | Yes | FK |
| assignment_type | VARCHAR(30) | No | — |
| is_primary | BOOLEAN | No | — |
| assigned_at | TIMESTAMPTZ | No | — |
| assigned_by_user_id | UUID | Yes | FK |
| ended_at | TIMESTAMPTZ | Yes | — |
| assignment_status | VARCHAR(30) | No | — |
| reassignment_reason | TEXT | Yes | — |

The physical constraint enforcing the approved assignment context pattern remains open.

### 11.2 follow_up_activity

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| follow_up_activity_id | UUID | No | PK |
| customer_id | UUID | Yes | FK |
| enquiry_id | UUID | Yes | FK |
| lead_id | UUID | Yes | FK |
| opportunity_id | UUID | Yes | FK |
| assigned_user_id | UUID | No | FK |
| assigned_agent_profile_id | UUID | Yes | FK |
| activity_type | VARCHAR(40) | No | — |
| subject | VARCHAR(200) | No | — |
| description | TEXT | Yes | — |
| scheduled_at | TIMESTAMPTZ | No | — |
| completed_at | TIMESTAMPTZ | Yes | — |
| activity_status | VARCHAR(30) | No | — |
| outcome | TEXT | Yes | — |
| next_follow_up_at | TIMESTAMPTZ | Yes | — |
| created_at | TIMESTAMPTZ | No | — |
| created_by_user_id | UUID | Yes | FK |

The context association rule must be resolved before a database CHECK constraint is finalized.

## 12. Property Search and Matching Tables

### 12.1 search_criteria

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| search_criteria_id | UUID | No | PK |
| customer_id | UUID | Yes | FK |
| search_name | VARCHAR(120) | Yes | — |
| listing_type | VARCHAR(20) | Yes | — |
| property_type | VARCHAR(50) | Yes | — |
| minimum_budget | NUMERIC(14,2) | Yes | — |
| maximum_budget | NUMERIC(14,2) | Yes | — |
| localities | JSONB | Yes | — |
| minimum_bedrooms | INTEGER | Yes | — |
| maximum_bedrooms | INTEGER | Yes | — |
| minimum_area | NUMERIC(12,2) | Yes | — |
| maximum_area | NUMERIC(12,2) | Yes | — |
| area_unit | VARCHAR(20) | Yes | — |
| created_at | TIMESTAMPTZ | No | — |
| created_by_user_id | UUID | Yes | FK |

### 12.2 property_match

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| property_match_id | UUID | No | PK |
| search_criteria_id | UUID | No | FK |
| property_id | UUID | No | FK |
| match_reason | TEXT | Yes | — |
| match_score | NUMERIC(5,2) | Yes | — |
| matched_at | TIMESTAMPTZ | No | — |
| match_status | VARCHAR(30) | No | — |

### 12.3 property_shortlist

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| property_shortlist_id | UUID | No | PK |
| customer_id | UUID | No | FK |
| property_id | UUID | No | FK |
| shortlisted_at | TIMESTAMPTZ | No | — |
| shortlisted_by_user_id | UUID | Yes | FK |
| notes | TEXT | Yes | — |
| shortlist_status | VARCHAR(30) | No | — |

## 13. Site Visit Tables

### 13.1 site_visit

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| site_visit_id | UUID | No | PK |
| property_id | UUID | No | FK |
| opportunity_id | UUID | Yes | FK |
| scheduled_at | TIMESTAMPTZ | No | — |
| completed_at | TIMESTAMPTZ | Yes | — |
| visit_status | VARCHAR(30) | No | — |
| visit_purpose | TEXT | Yes | — |
| visit_feedback | TEXT | Yes | — |
| assigned_agent_profile_id | UUID | Yes | FK |
| created_at | TIMESTAMPTZ | No | — |
| created_by_user_id | UUID | Yes | FK |

### 13.2 site_visit_participant

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| site_visit_participant_id | UUID | No | PK |
| site_visit_id | UUID | No | FK |
| party_id | UUID | Yes | FK |
| participant_role | VARCHAR(40) | No | — |
| attendance_status | VARCHAR(30) | No | — |
| attendance_recorded_at | TIMESTAMPTZ | Yes | — |
| notes | TEXT | Yes | — |
| created_at | TIMESTAMPTZ | No | — |

## 14. Negotiation and Offer Tables

### 14.1 negotiation

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| negotiation_id | UUID | No | PK |
| opportunity_id | UUID | No | FK |
| property_id | UUID | Yes | FK |
| assigned_agent_profile_id | UUID | Yes | FK |
| negotiation_status | VARCHAR(30) | No | — |
| outcome | VARCHAR(30) | Yes | — |
| started_at | TIMESTAMPTZ | No | — |
| closed_at | TIMESTAMPTZ | Yes | — |
| notes | TEXT | Yes | — |
| created_at | TIMESTAMPTZ | No | — |
| created_by_user_id | UUID | Yes | FK |

### 14.2 offer

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| offer_id | UUID | No | PK |
| negotiation_id | UUID | No | FK |
| offer_reference | VARCHAR(60) | No | — |
| submitted_by_party_id | UUID | Yes | FK |
| submitted_by_user_id | UUID | Yes | FK |
| submitted_by_role | VARCHAR(30) | No | — |
| offer_type | VARCHAR(30) | No | — |
| parent_offer_id | UUID | Yes | Self-referencing FK |
| proposed_amount | NUMERIC(14,2) | No | — |
| currency_code | VARCHAR(3) | No | — |
| proposed_terms | TEXT | Yes | — |
| submitted_at | TIMESTAMPTZ | No | — |
| valid_until | TIMESTAMPTZ | Yes | — |
| offer_status | VARCHAR(30) | No | — |
| decision_at | TIMESTAMPTZ | Yes | — |
| decision_reason | TEXT | Yes | — |
| created_at | TIMESTAMPTZ | No | — |
| created_by_user_id | UUID | Yes | FK |

OfferReference must be unique within the selected scope. Global uniqueness is recommended for simpler lookup.

## 15. Transaction Tables

### 15.1 transaction

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| transaction_id | UUID | No | PK |
| opportunity_id | UUID | No | FK, proposed UK |
| accepted_offer_id | UUID | Yes | FK, UK |
| transaction_reference | VARCHAR(60) | No | UK |
| transaction_type | VARCHAR(20) | No | — |
| transaction_status | VARCHAR(30) | No | — |
| initiated_at | TIMESTAMPTZ | No | — |
| expected_completion_date | DATE | Yes | — |
| completed_at | TIMESTAMPTZ | Yes | — |
| outcome | VARCHAR(30) | Yes | — |
| notes | TEXT | Yes | — |
| created_at | TIMESTAMPTZ | No | — |
| created_by_user_id | UUID | Yes | FK |
| updated_at | TIMESTAMPTZ | Yes | — |
| updated_by_user_id | UUID | Yes | FK |

The uniqueness of opportunity_id reflects the proposed one-Opportunity-to-zero-or-one-Transaction rule. This remains subject to business validation.

### 15.2 transaction_milestone

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| transaction_milestone_id | UUID | No | PK |
| transaction_id | UUID | No | FK |
| milestone_name | VARCHAR(150) | No | — |
| milestone_description | TEXT | Yes | — |
| due_date | DATE | Yes | — |
| completed_at | TIMESTAMPTZ | Yes | — |
| milestone_status | VARCHAR(30) | No | — |
| sequence_number | INTEGER | Yes | — |
| created_at | TIMESTAMPTZ | No | — |

### 15.3 transaction_blocker

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| transaction_blocker_id | UUID | No | PK |
| transaction_id | UUID | No | FK |
| blocker_title | VARCHAR(200) | No | — |
| description | TEXT | Yes | — |
| severity | VARCHAR(30) | No | — |
| blocker_status | VARCHAR(30) | No | — |
| identified_at | TIMESTAMPTZ | No | — |
| resolved_at | TIMESTAMPTZ | Yes | — |
| assigned_user_id | UUID | Yes | FK |
| resolution_notes | TEXT | Yes | — |

## 16. Audit and Document Tables

### 16.1 audit_event

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| audit_event_id | UUID | No | PK |
| actor_user_id | UUID | Yes | FK |
| event_type | VARCHAR(40) | No | — |
| entity_type | VARCHAR(100) | No | — |
| entity_record_id | UUID | No | — |
| event_at | TIMESTAMPTZ | No | — |
| before_value | JSONB | Yes | — |
| after_value | JSONB | Yes | — |
| event_description | TEXT | Yes | — |
| source | VARCHAR(40) | Yes | — |

### 16.2 status_history

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| status_history_id | UUID | No | PK |
| actor_user_id | UUID | Yes | FK |
| entity_type | VARCHAR(100) | No | — |
| entity_record_id | UUID | No | — |
| previous_status | VARCHAR(50) | Yes | — |
| new_status | VARCHAR(50) | No | — |
| changed_at | TIMESTAMPTZ | No | — |
| change_reason | TEXT | Yes | — |

### 16.3 document_reference

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| document_reference_id | UUID | No | PK |
| file_name | VARCHAR(255) | No | — |
| file_type | VARCHAR(100) | No | — |
| file_size | BIGINT | Yes | — |
| storage_reference | VARCHAR(500) | No | — |
| document_category | VARCHAR(50) | No | — |
| uploaded_at | TIMESTAMPTZ | No | — |
| uploaded_by_user_id | UUID | Yes | FK |
| document_status | VARCHAR(30) | No | — |
| description | TEXT | Yes | — |

### 16.4 document_association

| Column | PostgreSQL Type | Null | Key |
|---|---|---|---|
| document_association_id | UUID | No | PK |
| document_reference_id | UUID | No | FK |
| entity_type | VARCHAR(100) | No | — |
| entity_record_id | UUID | No | — |
| associated_at | TIMESTAMPTZ | No | — |
| associated_by_user_id | UUID | Yes | FK |

EntityType and EntityRecordID are polymorphic and require a validated enforcement strategy.

## 17. Foreign Key Delete Behaviour

Proposed default behaviour:

- Use RESTRICT or NO ACTION for core business records with downstream references.
- Avoid cascading deletion of business history.
- Retain AuditEvent and StatusHistory records.
- Use controlled archival or deactivation for operational records.
- Allow cascading deletion only for dependent records where business retention rules explicitly permit it.

Final ON DELETE and ON UPDATE clauses must be documented for every foreign key before production deployment.

## 18. Proposed Index Definitions

| Index ID | Table | Columns | Index Type |
|---|---|---|---|
| IDX-001 | property | property_status, listing_type | B-tree |
| IDX-002 | property | locality, property_type | B-tree |
| IDX-003 | property | asking_price | B-tree |
| IDX-004 | enquiry | enquiry_status, received_at | B-tree |
| IDX-005 | lead | lead_status, created_at | B-tree |
| IDX-006 | opportunity | opportunity_status, expected_closure_date | B-tree |
| IDX-007 | agent_assignment | agent_profile_id, assignment_status | B-tree |
| IDX-008 | follow_up_activity | assigned_user_id, activity_status, scheduled_at | B-tree |
| IDX-009 | site_visit | scheduled_at, visit_status | B-tree |
| IDX-010 | negotiation | opportunity_id, negotiation_status | B-tree |
| IDX-011 | offer | negotiation_id, submitted_at | B-tree |
| IDX-012 | transaction | transaction_status, expected_completion_date | B-tree |
| IDX-013 | audit_event | entity_type, entity_record_id, event_at | B-tree |
| IDX-014 | status_history | entity_type, entity_record_id, changed_at | B-tree |
| IDX-015 | document_association | entity_type, entity_record_id | B-tree |

Index definitions are candidates and must be confirmed through actual query patterns and performance testing.

## 19. Data Integrity Implementation Notes

The following controls require special attention:

1. Customer, Owner and AgentProfile must reference valid Party records.
2. User and AgentProfile relationship cardinality must be confirmed.
3. AgentAssignment must enforce its approved business-context rule.
4. FollowUpActivity must enforce its approved context association rule.
5. SiteVisitParticipant must support participants without Party identity if that scenario is approved.
6. Offer.ParentOfferID must refer to an offer from the same Negotiation.
7. Transaction.AcceptedOfferID must refer to an offer associated with the originating Opportunity.
8. Transaction.OpportunityID uniqueness must only be implemented after cardinality approval.
9. AuditEvent and StatusHistory polymorphic references require a reliable integrity mechanism.
10. DocumentAssociation polymorphic references require a reliable integrity mechanism.

## 20. Outstanding Physical Schema Decisions

| Issue ID | Topic | Required Action |
|---|---|---|
| PDS-001 | Party contact structure | Assess normalized contact tables |
| PDS-002 | AgentProfile relationships | Validate PartyID and UserID cardinality |
| PDS-003 | Property pricing | Confirm sale and rental pricing attributes |
| PDS-004 | CustomerPreference and SearchCriteria | Evaluate normalized multi-value storage |
| PDS-005 | AgentAssignment | Confirm conditional reference rule |
| PDS-006 | FollowUpActivity | Confirm context association model |
| PDS-007 | SiteVisitParticipant | Define participant identity representation |
| PDS-008 | AuditEvent | Select typed or polymorphic association |
| PDS-009 | StatusHistory | Select typed or polymorphic association |
| PDS-010 | DocumentAssociation | Select typed or polymorphic association |
| PDS-011 | Opportunity and Transaction | Validate cardinality |
| PDS-012 | Offer and Transaction | Define cross-entity integrity enforcement |
| PDS-013 | Lead conversion | Validate relationship cardinalities |
| PDS-014 | Controlled values | Reconcile with PC-SD-031 |

## 21. Technical Validation Checklist

- [ ] All logical entities have physical table definitions.
- [ ] All fields align with PC-SD-006 v2.0.
- [ ] All relationships align with PC-SD-005 v2.0.
- [ ] Primary keys use the approved identifier strategy.
- [ ] Foreign key constraints are defined.
- [ ] Mandatory and optional columns are validated.
- [ ] Unique constraints are validated.
- [ ] Check constraints are validated.
- [ ] Delete behaviour is documented.
- [ ] Indexes are reviewed against application queries.
- [ ] JSONB use is justified.
- [ ] Polymorphic relationships have an approved enforcement strategy.
- [ ] Transaction integrity is tested.
- [ ] Security and retention requirements are reviewed.
- [ ] Schema migrations are planned.
- [ ] Backup and recovery strategy is documented.

## 22. Readiness Assessment

| Assessment Area | Status |
|---|---|
| Table inventory | Drafted |
| Column definitions | Drafted |
| Data types | Proposed |
| Primary keys | Proposed |
| Foreign keys | Proposed |
| Unique constraints | Proposed |
| Indexes | Candidate definitions |
| Referential integrity | Pending final decisions |
| Physical SQL scripts | Not yet prepared |
| Technical validation | Pending |
| Business validation | Pending |
| Production readiness | Not established |

**Overall status: Physical Database Schema version 2.0 drafted – Pending technical and business validation.**

## 23. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 27 January 2027 | Initial physical database schema | Superseded |
| 2.0 | 14 March 2027 | Reconciled physical schema with logical model, ERD, data dictionary and integrity design version 2.0 | Draft – For Technical Review and Validation |

**End of Document**
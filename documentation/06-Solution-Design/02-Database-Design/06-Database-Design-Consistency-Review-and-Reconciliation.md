# Database Design Consistency Review and Reconciliation

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-009 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Database Design Consistency Review and Reconciliation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 2.0 |
| Date | 15 March 2027 |
| Status | Draft – For Business and Technical Validation |
| Supersedes | Version 1.0 – 28 January 2027 |
| Review Scope | Logical Data Model, ERD, Data Dictionary, Constraints and Physical Database Schema |
| Related Documents | PC-SD-004 v2.0, PC-SD-005 v2.0, PC-SD-006 v2.0, PC-SD-007 v2.0, PC-SD-008 v2.0, PC-SD-035, PC-SD-036 to PC-SD-050 |

---

## 1. Executive Summary

This document records an integrated consistency assessment of the PropConnect database design artefacts.

The review considers whether the logical data model, entity relationship diagram, data dictionary, database constraints and physical database schema describe a consistent and implementable data structure.

The review is necessary because each document serves a different purpose:

- The logical data model defines business entities and relationships.
- The ERD communicates entity relationships.
- The data dictionary defines field-level meaning.
- The constraints document defines integrity rules.
- The physical schema translates the design into database tables and columns.

A design may appear complete when documents are reviewed individually but still contain contradictions when compared together.

### 1.1 Overall Assessment

| Review Area | Assessment |
|---|---|
| Entity coverage | Broadly consolidated |
| Entity naming | Generally aligned |
| Attribute definitions | Drafted |
| Primary key strategy | Consistent UUID approach |
| Foreign key mapping | Requires detailed verification |
| Relationship cardinalities | Several unresolved decisions |
| Nullability | Requires reconciliation |
| Unique constraints | Some policies remain unresolved |
| Business rules | Requires traceability |
| Physical implementation | Not yet implementation-ready |
| Overall readiness | Conditional – further reconciliation required |

**Overall conclusion:** Database design version 2.0 provides a substantially consolidated design foundation. However, it should not yet be treated as an approved implementation baseline.

## 2. Review Objectives

The review aims to:

1. Identify inconsistencies between database design documents.
2. Verify entity coverage across the five core artefacts.
3. Identify relationship and cardinality conflicts.
4. Review primary and foreign key consistency.
5. Identify missing or ambiguous field definitions.
6. Validate proposed integrity rules against business relationships.
7. Identify physical schema implementation risks.
8. Establish corrective actions and ownership.
9. Determine whether the database design is ready for implementation.

## 3. Documents Reviewed

| Reference | Document | Version |
|---|---|---|
| PC-SD-004 | Logical Data Model and Entity Catalogue | 2.0 |
| PC-SD-005 | Entity Relationship Diagram | 2.0 |
| PC-SD-006 | Data Dictionary and Field-Level Specifications | 2.0 |
| PC-SD-007 | Database Constraints, Indexing and Data Integrity Design | 2.0 |
| PC-SD-008 | Physical Database Schema Design | 2.0 |
| PC-SD-035 | Data Model Relationship Decision and Reconciliation Register | Existing |
| PC-SD-049 | Consolidated Data Model Relationship Reconciliation and Decision Register | Existing |

The review is document-based. It does not represent execution of SQL scripts, database testing or confirmation by technical stakeholders.

## 4. Review Methodology

The review uses five consistency dimensions.

| Dimension | Assessment |
|---|---|
| Entity consistency | Entity exists consistently across relevant artefacts |
| Attribute consistency | Field names and definitions are aligned |
| Relationship consistency | Parent-child relationships and cardinalities agree |
| Constraint consistency | Key, nullability and integrity rules are compatible |
| Physical consistency | Physical schema can represent the proposed logical design |

Each finding receives a priority:

- **Critical:** Could result in incorrect data relationships or serious integrity failure.
- **High:** Requires resolution before implementation.
- **Medium:** Requires clarification or improvement before detailed development.
- **Low:** Documentation or optimization improvement.

These are proposed review priorities, not validated operational risk ratings.

## 5. Entity Coverage Review

The following domain-level coverage is established from the current database design documents.

| Domain | Principal Entities | Assessment |
|---|---|---|
| Identity and Access | User, Role, Permission, UserRole, RolePermission | Covered |
| Party and Business Roles | Party, Customer, Owner, AgentProfile | Covered |
| Property | Property, PropertyImage, OwnerProperty | Covered |
| Customer Preferences | CustomerPreference, SearchCriteria | Covered |
| Enquiry | Enquiry, EnquirySource | Covered |
| Lead and Opportunity | Lead, Opportunity, OpportunityProperty | Covered |
| Agent Coordination | AgentAssignment | Covered |
| Follow-up | FollowUpActivity | Covered |
| Property Matching | PropertyMatch, PropertyShortlist | Covered |
| Site Visits | SiteVisit, SiteVisitParticipant | Covered |
| Negotiation | Negotiation, Offer | Covered |
| Transaction | Transaction, TransactionMilestone, TransactionBlocker | Covered |
| Audit and History | AuditEvent, StatusHistory | Covered |
| Documents | DocumentReference, DocumentAssociation | Covered |

Coverage means that the entities are represented in the current design. It does not confirm that all fields, relationships or implementation rules are complete.

## 6. Consolidated Consistency Findings

### 6.1 Identity and Party Model

**DBCR-001 – Party and AgentProfile Relationship**

| Attribute | Details |
|---|---|
| Priority | High |
| Affected Entities | Party, AgentProfile, User |
| Affected Documents | PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-008 |
| Observation | The logical relationship descriptions and ERD must consistently represent AgentProfile's relationship to Party and User. |
| Risk | Agent identity and application account identity could be treated as interchangeable. |
| Proposed Resolution | Retain Party as the identity record, AgentProfile as the operational role and User as the application account. Confirm the exact optionality and uniqueness of UserID. |
| Status | Open – Proposed resolution documented |

**DBCR-002 – Customer and Owner Shared Identity**

| Attribute | Details |
|---|---|
| Priority | High |
| Affected Entities | Party, Customer, Owner |
| Observation | Customer and Owner use PartyID as a shared identity reference. |
| Risk | Duplicate identity records or inconsistent role information. |
| Proposed Resolution | Retain separate Customer and Owner role tables with unique PartyID values within each table. Permit a Party to hold both roles where the business scenario allows it. |
| Status | Proposed – Requires validation |

**DBCR-003 – Party Contact Normalization**

| Attribute | Details |
|---|---|
| Priority | Medium |
| Affected Entities | Party |
| Observation | Party currently stores primary and alternate contact attributes directly. |
| Risk | Future support for multiple email addresses, phone numbers or addresses may require repeated fields or schema changes. |
| Proposed Resolution | Assess PartyContact and PartyAddress child entities before implementation. |
| Status | Open |

### 6.2 Property and Ownership

**DBCR-004 – OwnerProperty Historical Association**

| Attribute | Details |
|---|---|
| Priority | High |
| Affected Entities | Owner, Property, OwnerProperty |
| Observation | OwnerProperty is designed as a historical owner-property association. |
| Risk | Overlapping or conflicting active associations may produce misleading ownership information. |
| Proposed Resolution | Define effective-date rules, permitted simultaneous associations, ownership-share handling and historical closure behaviour. |
| Status | Open |

**DBCR-005 – Property Pricing Model**

| Attribute | Details |
|---|---|
| Priority | High |
| Affected Entity | Property |
| Observation | Property currently contains a single AskingPrice attribute for both sale and rental listing types. |
| Risk | Sale and rental amounts may have different meanings and business validation requirements. |
| Proposed Resolution | Evaluate SalePrice and MonthlyRent or another listing-specific pricing model. Confirm currency, frequency and applicable listing types. |
| Status | Open |

### 6.3 Enquiry, Lead and Opportunity

**DBCR-006 – Enquiry-to-Lead Cardinality**

| Attribute | Details |
|---|---|
| Priority | High |
| Affected Entities | Enquiry, Lead |
| Observation | The data dictionary and physical schema permit multiple Lead records to reference one Enquiry unless a unique constraint is introduced. |
| Risk | The model may permit repeated lead creation from the same enquiry without an approved business scenario. |
| Proposed Resolution | Confirm whether one Enquiry may generate one Lead or multiple Leads. Apply uniqueness only after business validation. |
| Status | Open |

**DBCR-007 – Lead-to-Opportunity Cardinality**

| Attribute | Details |
|---|---|
| Priority | High |
| Affected Entities | Lead, Opportunity |
| Observation | Opportunity references LeadID. The physical schema currently permits multiple opportunities for one Lead. |
| Risk | Opportunity creation may not match the intended lead conversion process. |
| Proposed Resolution | Confirm whether one qualified Lead may produce multiple opportunities, such as distinct property or transaction interests. |
| Status | Open |

**DBCR-008 – OpportunityProperty and Opportunity Context**

| Attribute | Details |
|---|---|
| Priority | Medium |
| Affected Entities | Opportunity, OpportunityProperty, Property |
| Observation | OpportunityProperty supports multiple property associations. |
| Risk | Property references held in other entities may not consistently represent the opportunity's selected property. |
| Proposed Resolution | Define whether a negotiation, site visit or transaction must reference a property associated with its Opportunity. |
| Status | Open |

### 6.4 Assignment and Follow-up

**DBCR-009 – AgentAssignment Context Integrity**

| Attribute | Details |
|---|---|
| Priority | High |
| Affected Entities | AgentAssignment, Enquiry, Lead, Opportunity, AgentProfile |
| Observation | AgentAssignment contains three nullable business references. |
| Risk | A record could reference no context or multiple contexts without an approved association rule. |
| Proposed Resolution | Define the allowed context combination and enforce it using suitable database constraints or a validated association design. |
| Status | Open |

**DBCR-010 – FollowUpActivity Context Integrity**

| Attribute | Details |
|---|---|
| Priority | High |
| Affected Entities | FollowUpActivity, Customer, Enquiry, Lead, Opportunity |
| Observation | FollowUpActivity contains four optional business references. |
| Risk | The activity could be associated with unrelated records or lack a meaningful primary context. |
| Proposed Resolution | Establish a primary business context and determine whether additional associations require a separate linking entity. |
| Status | Open |

### 6.5 Customer Search and Matching

**DBCR-011 – CustomerPreference and SearchCriteria Normalization**

| Attribute | Details |
|---|---|
| Priority | Medium |
| Affected Entities | CustomerPreference, SearchCriteria |
| Observation | Locality collections are represented as provisional JSON/JSONB fields. |
| Risk | Filtering, validation and reporting may become more difficult than with normalized relational structures. |
| Proposed Resolution | Assess PreferenceLocality and SearchCriteriaLocality child entities. Retain JSONB only if a documented use case justifies it. |
| Status | Open |

**DBCR-012 – SearchCriteria Customer Optionality**

| Attribute | Details |
|---|---|
| Priority | Medium |
| Affected Entity | SearchCriteria |
| Observation | CustomerID is optional in the data dictionary and physical schema. |
| Risk | Searches without customer association may have unclear ownership and retention rules. |
| Proposed Resolution | Confirm whether standalone searches are permitted and identify their creator and ownership requirements. |
| Status | Open |

### 6.6 Site Visit Participants

**DBCR-013 – Participant Identity Representation**

| Attribute | Details |
|---|---|
| Priority | High |
| Affected Entities | SiteVisitParticipant, Party |
| Observation | PartyID is optional, but the table does not define another explicit participant identity mechanism. |
| Risk | A participant without a Party record cannot be reliably identified or contacted through the proposed structure. |
| Proposed Resolution | Introduce an approved participant identity representation, such as participant display name and contact details, or require a Party record. |
| Status | Open |

**DBCR-014 – Participant Attendance History**

| Attribute | Details |
|---|---|
| Priority | Medium |
| Affected Entities | SiteVisitParticipant, SiteVisit |
| Observation | AttendanceStatus is maintained on the participant association. |
| Risk | Repeated attendance changes may overwrite prior attendance information. |
| Proposed Resolution | Determine whether attendance history is required separately from the current participant status. |
| Status | Open |

### 6.7 Negotiation and Transaction

**DBCR-015 – Negotiation Property and Opportunity Consistency**

| Attribute | Details |
|---|---|
| Priority | High |
| Affected Entities | Negotiation, Opportunity, OpportunityProperty, Property |
| Observation | Negotiation references both OpportunityID and optional PropertyID. |
| Risk | A negotiation may reference a property unrelated to its Opportunity. |
| Proposed Resolution | Validate that the negotiation property belongs to the Opportunity's approved property association set. |
| Status | Open |

**DBCR-016 – Offer Counteroffer Chain**

| Attribute | Details |
|---|---|
| Priority | High |
| Affected Entities | Offer, Negotiation |
| Observation | ParentOfferID is a self-referencing foreign key. |
| Risk | The database could permit a counteroffer to reference an offer from a different Negotiation. |
| Proposed Resolution | Enforce same-Negotiation parent-child consistency using an appropriate composite key or application/database validation strategy. |
| Status | Open |

**DBCR-017 – Accepted Offer and Transaction Relationship**

| Attribute | Details |
|---|---|
| Priority | Critical |
| Affected Entities | Opportunity, Negotiation, Offer, Transaction |
| Observation | Transaction has OpportunityID and optional AcceptedOfferID. A direct foreign key does not ensure that the accepted offer belongs to the same Opportunity. |
| Risk | A transaction could reference an accepted offer from an unrelated Opportunity. |
| Proposed Resolution | Enforce cross-entity consistency and validate the accepted offer's Negotiation and Opportunity relationships within a single transaction. |
| Status | Open |

**DBCR-018 – Opportunity-to-Transaction Cardinality**

| Attribute | Details |
|---|---|
| Priority | High |
| Affected Entities | Opportunity, Transaction |
| Observation | The proposed design uses one Opportunity to zero or one Transaction. The physical schema proposes unique OpportunityID. |
| Risk | The uniqueness constraint could restrict legitimate scenarios if an Opportunity may result in more than one transaction. |
| Proposed Resolution | Validate sale, rental and multi-property scenarios before enforcing uniqueness. |
| Status | Proposed – Requires business validation |

**DBCR-019 – Accepted Offer Uniqueness**

| Attribute | Details |
|---|---|
| Priority | High |
| Affected Entities | Offer, Transaction |
| Observation | AcceptedOfferID is proposed as unique in Transaction. |
| Risk | Without approved cardinality, the uniqueness rule may be too restrictive or insufficient. |
| Proposed Resolution | Confirm whether one accepted offer can generate only one transaction and define offer status consistency controls. |
| Status | Open |

### 6.8 Audit, History and Documents

**DBCR-020 – Polymorphic AuditEvent Reference**

| Attribute | Details |
|---|---|
| Priority | High |
| Affected Entity | AuditEvent |
| Observation | EntityType and EntityRecordID do not provide conventional foreign key enforcement. |
| Risk | Audit records could reference nonexistent or incorrectly identified business records. |
| Proposed Resolution | Evaluate typed association tables, a common entity registry or controlled application-level validation. |
| Status | Open |

**DBCR-021 – Polymorphic StatusHistory Reference**

| Attribute | Details |
|---|---|
| Priority | High |
| Affected Entity | StatusHistory |
| Observation | StatusHistory uses EntityType and EntityRecordID. |
| Risk | Status history could become detached from its underlying business record. |
| Proposed Resolution | Use a validated typed reference approach or another enforceable relationship strategy. |
| Status | Open |

**DBCR-022 – Polymorphic DocumentAssociation Reference**

| Attribute | Details |
|---|---|
| Priority | High |
| Affected Entities | DocumentReference, DocumentAssociation |
| Observation | DocumentAssociation references multiple possible entity types through EntityType and EntityRecordID. |
| Risk | The database cannot independently enforce the existence of the referenced business record. |
| Proposed Resolution | Assess typed association tables for supported entity types or a controlled registry mechanism. |
| Status | Open |

**DBCR-023 – AuditEvent and StatusHistory Responsibilities**

| Attribute | Details |
|---|---|
| Priority | Medium |
| Affected Entities | AuditEvent, StatusHistory |
| Observation | Both entities record historical activity, but their responsibilities must remain distinct. |
| Risk | Duplicate or contradictory history entries. |
| Proposed Resolution | Use AuditEvent for general business data changes and StatusHistory for lifecycle transitions. Define a common event-recording policy. |
| Status | Proposed |

## 7. Physical Schema Consistency Review

The following issues require specific physical schema attention.

| Review ID | Physical Design Area | Required Verification |
|---|---|---|
| PHY-001 | User audit references | Self-referencing foreign keys must be correctly defined |
| PHY-002 | UserRole | Active assignment uniqueness must be implemented appropriately |
| PHY-003 | RolePermission | Active permission mapping uniqueness must be enforced |
| PHY-004 | AgentProfile | PartyID and UserID unique constraints must reflect approved cardinality |
| PHY-005 | Property pricing | Sale and rental pricing must be represented correctly |
| PHY-006 | OwnerProperty | Effective date and overlapping association rules must be enforced |
| PHY-007 | Lead | EnquiryID uniqueness depends on approved cardinality |
| PHY-008 | Opportunity | LeadID uniqueness depends on approved cardinality |
| PHY-009 | AgentAssignment | Conditional association validation is required |
| PHY-010 | FollowUpActivity | Conditional association validation is required |
| PHY-011 | Offer | ParentOfferID same-negotiation validation is required |
| PHY-012 | Transaction | OpportunityID uniqueness requires approval |
| PHY-013 | Transaction | AcceptedOfferID and OpportunityID consistency is required |
| PHY-014 | AuditEvent | Polymorphic reference integrity requires a strategy |
| PHY-015 | StatusHistory | Polymorphic reference integrity requires a strategy |
| PHY-016 | DocumentAssociation | Polymorphic reference integrity requires a strategy |
| PHY-017 | SearchCriteria | JSONB versus normalized locality structure requires a decision |
| PHY-018 | SiteVisitParticipant | Participant identity handling requires a decision |

## 8. Cross-Document Attribute Consistency

The following checks should be completed during the technical schema review.

| Attribute Category | Expected Consistency |
|---|---|
| Primary key names | Same entity identifier across all documents |
| Foreign key names | Match the referenced parent primary key |
| Nullability | Match relationship optionality |
| Unique constraints | Reflect approved cardinality |
| Data types | Map logical types to appropriate physical types |
| Status values | Match PC-SD-031 |
| Audit attributes | Follow PC-SD-006 common metadata definitions |
| Monetary fields | Use consistent precision and currency handling |
| Date and time fields | Use consistent timezone and date semantics |
| Multi-value attributes | Follow approved normalized or JSONB approach |

A detailed column-by-column comparison must be completed against the actual source files and any generated SQL before implementation approval.

## 9. Consolidated Reconciliation Action Register

| Action ID | Related Finding | Corrective Action | Priority | Proposed Responsibility |
|---|---|---|---|---|
| DRA-001 | DBCR-001 | Confirm Party-AgentProfile-User relationships | High | BA / Technical Architect |
| DRA-002 | DBCR-002 | Validate shared Party role model | High | BA |
| DRA-003 | DBCR-003 | Decide contact normalization | Medium | BA / Data Architect |
| DRA-004 | DBCR-004 | Define ownership history constraints | High | BA |
| DRA-005 | DBCR-005 | Confirm listing-specific pricing model | High | BA |
| DRA-006 | DBCR-006 | Confirm Enquiry-to-Lead cardinality | High | BA |
| DRA-007 | DBCR-007 | Confirm Lead-to-Opportunity cardinality | High | BA |
| DRA-008 | DBCR-008 | Define OpportunityProperty validation | Medium | BA / Technical Architect |
| DRA-009 | DBCR-009 | Define AgentAssignment context rule | High | BA / Data Architect |
| DRA-010 | DBCR-010 | Define FollowUpActivity association model | High | BA / Data Architect |
| DRA-011 | DBCR-011 | Decide multi-value storage approach | Medium | Data Architect |
| DRA-012 | DBCR-012 | Confirm standalone search support | Medium | BA |
| DRA-013 | DBCR-013 | Define participant identity approach | High | BA |
| DRA-014 | DBCR-014 | Confirm attendance history requirement | Medium | BA |
| DRA-015 | DBCR-015 | Enforce negotiation property consistency | High | Technical Architect |
| DRA-016 | DBCR-016 | Enforce offer parent-child consistency | High | Technical Architect |
| DRA-017 | DBCR-017 | Enforce accepted offer and transaction consistency | Critical | Technical Architect |
| DRA-018 | DBCR-018 | Validate transaction cardinality | High | BA |
| DRA-019 | DBCR-019 | Validate accepted offer uniqueness | High | BA / Technical Architect |
| DRA-020 | DBCR-020 | Decide audit reference architecture | High | Technical Architect |
| DRA-021 | DBCR-021 | Decide status history reference architecture | High | Technical Architect |
| DRA-022 | DBCR-022 | Decide document association architecture | High | Technical Architect |
| DRA-023 | DBCR-023 | Define audit and status history boundaries | Medium | BA / Technical Architect |

All responsibilities are proposed. No stakeholder assignment or approval is implied.

## 10. Recommended Reconciliation Sequence

The recommended sequence is based on dependencies, not a rigid delivery methodology.

| Sequence | Activity | Expected Output |
|---|---|---|
| 1 | Confirm business cardinalities | Approved relationship decisions |
| 2 | Confirm entity responsibilities | Updated logical data model |
| 3 | Resolve identity and association structures | Updated ERD |
| 4 | Finalize field definitions | Updated Data Dictionary |
| 5 | Define integrity enforcement | Updated constraints document |
| 6 | Reconcile physical tables and columns | Updated Physical Database Schema |
| 7 | Perform cross-document validation | Updated consistency review |
| 8 | Prepare database implementation scripts | Technical database artefacts |

Changes should be incorporated into the relevant core documents rather than producing an independent document for every minor issue.

## 11. Implementation Readiness Gate

The database design should not be treated as implementation-ready until the following conditions are satisfied.

### Business Validation

- [ ] Party, Customer, Owner and AgentProfile responsibilities are validated.
- [ ] Property ownership history rules are confirmed.
- [ ] Sale and rental pricing requirements are confirmed.
- [ ] Enquiry-to-Lead cardinality is confirmed.
- [ ] Lead-to-Opportunity cardinality is confirmed.
- [ ] AgentAssignment and FollowUpActivity association rules are confirmed.
- [ ] Site visit participant requirements are confirmed.
- [ ] Opportunity-to-Transaction cardinality is confirmed.
- [ ] Negotiation and offer lifecycle rules are confirmed.

### Technical Validation

- [ ] All foreign keys are defined.
- [ ] All uniqueness rules are justified.
- [ ] All conditional relationships have enforceable controls.
- [ ] Polymorphic references have an approved architecture.
- [ ] Field types and nullability are consistent.
- [ ] Indexes are justified by query patterns.
- [ ] Audit and history mechanisms are clearly separated.
- [ ] Physical schema has been technically reviewed.

### Documentation Validation

- [ ] Logical Data Model reflects final decisions.
- [ ] ERD reflects final cardinalities.
- [ ] Data Dictionary reflects final fields.
- [ ] Constraints document reflects final integrity rules.
- [ ] Physical schema reflects the approved design.
- [ ] Traceability to relevant business requirements is updated.

## 12. Overall Readiness Decision

| Readiness Dimension | Result |
|---|---|
| Conceptual data design | Consolidated |
| Logical data model | Draft v2.0 |
| Entity relationship design | Draft v2.0 |
| Field-level specifications | Draft v2.0 |
| Integrity and constraint design | Draft v2.0 |
| Physical database design | Draft v2.0 |
| Cross-document consistency | Open findings identified |
| Business validation | Pending |
| Technical validation | Pending |
| Implementation readiness | Not yet established |

**Review conclusion: Conditionally ready for continued design refinement; not yet ready for production database implementation.**

This conclusion is based on the proposed design and documented open issues, not on actual database execution or stakeholder approval.

## 13. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 28 January 2027 | Initial database design consistency review | Superseded |
| 2.0 | 15 March 2027 | Integrated consistency assessment across logical model, ERD, data dictionary, constraints and physical schema v2.0 | Draft – For Business and Technical Validation |

**End of Document**
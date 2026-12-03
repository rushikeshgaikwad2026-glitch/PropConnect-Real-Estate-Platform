# Database Constraints, Indexing and Data Integrity Design

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-007 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Database Constraints, Indexing and Data Integrity Design |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 2.0 |
| Date | 13 March 2027 |
| Status | Draft – For Design Review and Validation |
| Supersedes | Version 1.0 – 26 January 2027 |
| Related Documents | PC-SD-004 v2.0, PC-SD-005 v2.0, PC-SD-006 v2.0, PC-SD-008, PC-SD-009, PC-SD-031, PC-SD-035, PC-SD-049 |

---

## 1. Purpose

This document defines the proposed database integrity, constraint, indexing and validation design for PropConnect.

Its purpose is to ensure that stored data remains:

- Accurate and consistent.
- Uniquely identifiable.
- Referentially valid.
- Protected against invalid business states.
- Efficiently retrievable.
- Traceable where business history is required.

Version 2.0 reconciles the constraint design with the revised logical data model and ERD.

The document describes logical database controls. Final implementation syntax and physical index strategies will be determined during technical design.

## 2. Design Principles

1. Use primary keys to uniquely identify records.
2. Use foreign keys wherever relationships can be enforced directly.
3. Use unique constraints to prevent duplicate business identifiers.
4. Use NOT NULL constraints for mandatory attributes.
5. Use CHECK constraints for simple, deterministic field-level rules.
6. Use controlled reference values for lifecycle and classification attributes.
7. Preserve historical business records where required.
8. Avoid relying exclusively on frontend validation.
9. Use transactions for operations that must succeed or fail together.
10. Avoid polymorphic references where they compromise referential integrity without an appropriate enforcement strategy.

## 3. Constraint Categories

| Constraint Type | Purpose | Example |
|---|---|---|
| Primary Key | Unique record identity | PropertyID |
| Foreign Key | Referential integrity | Customer.PartyID |
| Unique | Prevent duplicate values | PropertyReference |
| Not Null | Enforce mandatory data | Property.PropertyTitle |
| Check | Restrict invalid values | AskingPrice >= 0 |
| Default | Set controlled initial values | CreatedAt |
| Composite Unique | Prevent duplicate combinations | RoleID + PermissionID |
| Application Validation | Enforce cross-entity rules | Accepted offer belongs to originating opportunity |
| Transaction Control | Maintain atomic operations | Offer acceptance and transaction initiation |

## 4. Primary Key Strategy

All core business entities should use stable, system-generated UUID identifiers.

| Entity | Primary Key |
|---|---|
| User | UserID |
| Role | RoleID |
| Permission | PermissionID |
| UserRole | UserRoleID |
| RolePermission | RolePermissionID |
| Party | PartyID |
| Customer | CustomerID |
| Owner | OwnerID |
| AgentProfile | AgentProfileID |
| Property | PropertyID |
| PropertyImage | PropertyImageID |
| OwnerProperty | OwnerPropertyID |
| CustomerPreference | CustomerPreferenceID |
| EnquirySource | EnquirySourceID |
| Enquiry | EnquiryID |
| Lead | LeadID |
| Opportunity | OpportunityID |
| OpportunityProperty | OpportunityPropertyID |
| AgentAssignment | AgentAssignmentID |
| FollowUpActivity | FollowUpActivityID |
| SearchCriteria | SearchCriteriaID |
| PropertyMatch | PropertyMatchID |
| PropertyShortlist | PropertyShortlistID |
| SiteVisit | SiteVisitID |
| SiteVisitParticipant | SiteVisitParticipantID |
| Negotiation | NegotiationID |
| Offer | OfferID |
| Transaction | TransactionID |
| TransactionMilestone | TransactionMilestoneID |
| TransactionBlocker | TransactionBlockerID |
| AuditEvent | AuditEventID |
| StatusHistory | StatusHistoryID |
| DocumentReference | DocumentReferenceID |
| DocumentAssociation | DocumentAssociationID |

Primary keys must not be reused after record deletion or archival.

## 5. Foreign Key and Referential Integrity Design

### 5.1 Identity and Access Management

| Child Entity | Foreign Key | Parent Entity | Proposed Relationship |
|---|---|---|---|
| UserRole | UserID | User | Required |
| UserRole | RoleID | Role | Required |
| UserRole | AssignedByUserID | User | Optional |
| RolePermission | RoleID | Role | Required |
| RolePermission | PermissionID | Permission | Required |

### 5.2 Party and Business Roles

| Child Entity | Foreign Key | Parent Entity | Proposed Relationship |
|---|---|---|---|
| Customer | PartyID | Party | Required, unique |
| Owner | PartyID | Party | Required, unique |
| AgentProfile | PartyID | Party | Required, unique, subject to validation |
| AgentProfile | UserID | User | Optional, proposed unique |

Customer and Owner must remain separate business-role records. A Party may potentially hold both roles.

### 5.3 Property Management

| Child Entity | Foreign Key | Parent Entity | Requirement |
|---|---|---|---|
| PropertyImage | PropertyID | Property | Required |
| OwnerProperty | OwnerID | Owner | Required |
| OwnerProperty | PropertyID | Property | Required |

OwnerProperty must preserve historical associations. A previous ownership association must not be silently overwritten when an owner relationship ends.

### 5.4 Customer, Enquiry and Opportunity

| Child Entity | Foreign Key | Parent Entity | Requirement |
|---|---|---|---|
| CustomerPreference | CustomerID | Customer | Required |
| Enquiry | CustomerID | Customer | Optional |
| Enquiry | EnquirySourceID | EnquirySource | Required |
| Enquiry | PropertyID | Property | Optional |
| Lead | EnquiryID | Enquiry | Required |
| Opportunity | LeadID | Lead | Required |
| OpportunityProperty | OpportunityID | Opportunity | Required |
| OpportunityProperty | PropertyID | Property | Required |

The final Lead-to-Enquiry and Opportunity-to-Lead cardinalities must be confirmed against approved business scenarios.

### 5.5 Assignment and Follow-up

| Child Entity | Foreign Key | Parent Entity | Requirement |
|---|---|---|---|
| AgentAssignment | AgentProfileID | AgentProfile | Required |
| AgentAssignment | EnquiryID | Enquiry | Conditional |
| AgentAssignment | LeadID | Lead | Conditional |
| AgentAssignment | OpportunityID | Opportunity | Conditional |
| FollowUpActivity | CustomerID | Customer | Conditional |
| FollowUpActivity | EnquiryID | Enquiry | Conditional |
| FollowUpActivity | LeadID | Lead | Conditional |
| FollowUpActivity | OpportunityID | Opportunity | Conditional |
| FollowUpActivity | AssignedUserID | User | Required |
| FollowUpActivity | AssignedAgentProfileID | AgentProfile | Optional |

Conditional references require an approved association rule. The final design must prevent invalid combinations and ensure that referenced records exist.

### 5.6 Search and Site Visits

| Child Entity | Foreign Key | Parent Entity | Requirement |
|---|---|---|---|
| SearchCriteria | CustomerID | Customer | Optional |
| PropertyMatch | SearchCriteriaID | SearchCriteria | Required |
| PropertyMatch | PropertyID | Property | Required |
| PropertyShortlist | CustomerID | Customer | Required |
| PropertyShortlist | PropertyID | Property | Required |
| SiteVisit | PropertyID | Property | Required |
| SiteVisit | OpportunityID | Opportunity | Optional |
| SiteVisit | AssignedAgentProfileID | AgentProfile | Optional |
| SiteVisitParticipant | SiteVisitID | SiteVisit | Required |
| SiteVisitParticipant | PartyID | Party | Optional |

### 5.7 Negotiation and Transaction

| Child Entity | Foreign Key | Parent Entity | Requirement |
|---|---|---|---|
| Negotiation | OpportunityID | Opportunity | Required |
| Negotiation | PropertyID | Property | Optional |
| Negotiation | AssignedAgentProfileID | AgentProfile | Optional |
| Offer | NegotiationID | Negotiation | Required |
| Offer | ParentOfferID | Offer | Optional |
| Offer | SubmittedByPartyID | Party | Optional |
| Offer | SubmittedByUserID | User | Optional |
| Transaction | OpportunityID | Opportunity | Required |
| Transaction | AcceptedOfferID | Offer | Optional |
| TransactionMilestone | TransactionID | Transaction | Required |
| TransactionBlocker | TransactionID | Transaction | Required |
| TransactionBlocker | AssignedUserID | User | Optional |

The Transaction-to-Opportunity relationship is proposed as one Opportunity to zero or one Transaction. This cardinality remains subject to validation.

The accepted offer must belong to a negotiation associated with the same Opportunity as the Transaction.

### 5.8 Audit and Document Records

| Child Entity | Reference | Parent | Integrity Consideration |
|---|---|---|---|
| AuditEvent | ActorUserID | User | Direct FK |
| StatusHistory | ActorUserID | User | Direct FK |
| DocumentReference | UploadedByUserID | User | Direct FK |
| DocumentAssociation | DocumentReferenceID | DocumentReference | Direct FK |
| DocumentAssociation | EntityType + EntityRecordID | Multiple business entities | Polymorphic reference |

EntityType and EntityRecordID do not provide ordinary database-enforced foreign key integrity across multiple tables.

A typed association strategy or controlled application-level validation is required.

## 6. Unique Constraints

| Constraint ID | Entity | Attribute(s) | Proposed Rule |
|---|---|---|---|
| UQ-001 | User | Username | Unique |
| UQ-002 | User | Email | Unique, subject to case-insensitive normalization |
| UQ-003 | Role | RoleName | Unique |
| UQ-004 | Permission | PermissionCode | Unique |
| UQ-005 | Customer | PartyID | Unique |
| UQ-006 | Owner | PartyID | Unique |
| UQ-007 | AgentProfile | PartyID | Unique, subject to relationship validation |
| UQ-008 | AgentProfile | UserID | Unique where populated |
| UQ-009 | Property | PropertyReference | Unique |
| UQ-010 | Enquiry | EnquiryReference | Unique |
| UQ-011 | Lead | LeadReference | Unique |
| UQ-012 | Opportunity | OpportunityReference | Unique |
| UQ-013 | Transaction | TransactionReference | Unique |
| UQ-014 | EnquirySource | SourceName | Unique |
| UQ-015 | UserRole | UserID + RoleID | No duplicate active assignment |
| UQ-016 | RolePermission | RoleID + PermissionID | No duplicate active mapping |
| UQ-017 | OpportunityProperty | OpportunityID + PropertyID | No duplicate active association |
| UQ-018 | PropertyShortlist | CustomerID + PropertyID | No duplicate active shortlist |
| UQ-019 | Transaction | AcceptedOfferID | Unique where populated |

For UQ-015 to UQ-018, the implementation must decide whether uniqueness applies to all historical rows or only active records. If history is retained, partial unique indexes or equivalent controls may be appropriate.

## 7. Check Constraints and Field Validation

| Constraint ID | Entity | Field / Rule | Proposed Validation |
|---|---|---|---|
| CK-001 | Property | AskingPrice | Must be greater than or equal to zero |
| CK-002 | Property | BuiltUpArea | Must be greater than zero when populated |
| CK-003 | Property | CarpetArea | Must be greater than zero when populated |
| CK-004 | Property | BedroomCount | Must be zero or greater |
| CK-005 | Property | BathroomCount | Must be zero or greater |
| CK-006 | Property | TotalFloors | Must be greater than zero when populated |
| CK-007 | Property | FloorNumber | Must be valid relative to TotalFloors where both are supplied |
| CK-008 | CustomerPreference | MinimumBudget | Must be non-negative |
| CK-009 | CustomerPreference | MaximumBudget | Must be greater than or equal to MinimumBudget when both are supplied |
| CK-010 | SearchCriteria | MinimumBudget | Must be non-negative |
| CK-011 | SearchCriteria | MaximumBudget | Must be greater than or equal to MinimumBudget when both are supplied |
| CK-012 | Offer | ProposedAmount | Must be greater than zero |
| CK-013 | Transaction | ExpectedCompletionDate | Must follow valid business date rules |
| CK-014 | OwnerProperty | EffectiveTo | Must not precede EffectiveFrom |
| CK-015 | Offer | ParentOfferID | Must not reference the same OfferID |
| CK-016 | TransactionBlocker | ResolvedAt | Must not precede IdentifiedAt |
| CK-017 | TransactionMilestone | CompletedAt | Must follow valid milestone date rules |

Cross-table conditions, such as FloorNumber not exceeding TotalFloors, may require application validation or database triggers depending on the chosen database platform.

## 8. Conditional Association Constraints

### 8.1 AgentAssignment

Proposed rule:

- AgentProfileID must always be populated.
- At least one approved business context must be associated.
- The approved number of context references must be confirmed.
- Duplicate active assignments must be prevented where the business rules require it.
- Historical assignments must remain available.

The design must not assume exactly one context reference until the assignment scenarios are validated.

### 8.2 FollowUpActivity

Proposed rule:

- AssignedUserID must always be populated.
- A valid business context must be associated.
- The relationship may require a primary context plus secondary references.
- Rescheduling must preserve the identity of the original activity.
- Completion and cancellation must retain historical details.

The exact context constraint remains open.

### 8.3 SiteVisitParticipant

Proposed rule:

- SiteVisitID must always be populated.
- PartyID may be optional.
- A participant without a Party record must still be identifiable through an approved participant representation.
- Duplicate participant associations must be prevented where appropriate.

## 9. Status and Lifecycle Integrity

Status values must align with the workflow definitions in PC-SD-031.

| Entity | Integrity Requirement |
|---|---|
| User | Inactive or locked accounts must not authenticate |
| Property | Only approved lifecycle transitions are permitted |
| Enquiry | Closed enquiries must not accept ordinary active processing |
| Lead | Disqualified leads must not proceed through ordinary qualification |
| Opportunity | Closed opportunities must follow approved reopening rules |
| AgentAssignment | Ended assignments must not remain active |
| FollowUpActivity | Completed activities must retain completion details |
| SiteVisit | Completed visits must retain visit outcome |
| Negotiation | Closed negotiations must not accept new active offers |
| Offer | Accepted, rejected or withdrawn offers must preserve decision history |
| Transaction | Completed or cancelled transactions must follow approved transition rules |

Status changes must be recorded in StatusHistory or an equivalent approved historical mechanism.

## 10. Referential Delete and Update Strategy

| Relationship Category | Proposed Delete Behaviour |
|---|---|
| User to UserRole | Restrict physical deletion; deactivate user instead |
| Role to RolePermission | Restrict or controlled cascade after validation |
| Party to Customer | Restrict physical deletion |
| Party to Owner | Restrict physical deletion |
| Property to PropertyImage | Controlled cascade or soft deletion, subject to retention |
| Property to OwnerProperty | Restrict physical deletion; retain history |
| Customer to Enquiry | Preserve enquiry history; avoid cascade deletion |
| Enquiry to Lead | Restrict deletion when downstream records exist |
| Lead to Opportunity | Restrict deletion when downstream records exist |
| Opportunity to Transaction | Restrict deletion |
| Negotiation to Offer | Restrict deletion; retain offer history |
| Transaction to Milestone | Controlled cascade only if history and audit requirements are preserved |
| Transaction to Blocker | Controlled cascade only if history and audit requirements are preserved |
| DocumentReference to DocumentAssociation | Restrict deletion while active associations exist |
| AuditEvent | No ordinary user-driven deletion |

Business records should generally be deactivated, archived or marked with lifecycle statuses rather than physically deleted.

## 11. Indexing Strategy

Indexes must support common search, filtering, sorting, joins and reporting use cases.

### 11.1 Primary and Unique Indexes

Primary keys and unique constraints should generate or use appropriate indexes.

### 11.2 Proposed Secondary Indexes

| Index ID | Entity | Proposed Indexed Attributes | Purpose |
|---|---|---|---|
| IX-001 | Property | PropertyStatus, ListingType | Property inventory filtering |
| IX-002 | Property | Locality, PropertyType | Location-based search |
| IX-003 | Property | AskingPrice | Budget filtering |
| IX-004 | Property | CreatedAt | Recent property records |
| IX-005 | Customer | PartyID | Customer identity lookup |
| IX-006 | Enquiry | EnquiryStatus, ReceivedAt | Enquiry work queues |
| IX-007 | Enquiry | CustomerID | Customer enquiry history |
| IX-008 | Lead | LeadStatus, CreatedAt | Lead pipeline |
| IX-009 | Opportunity | OpportunityStatus, ExpectedClosureDate | Opportunity tracking |
| IX-010 | AgentAssignment | AgentProfileID, AssignmentStatus | Agent workload |
| IX-011 | FollowUpActivity | AssignedUserID, ActivityStatus, ScheduledAt | Follow-up task lists |
| IX-012 | SiteVisit | ScheduledAt, VisitStatus | Site visit calendar |
| IX-013 | Negotiation | OpportunityID, NegotiationStatus | Negotiation tracking |
| IX-014 | Offer | NegotiationID, SubmittedAt | Offer history |
| IX-015 | Transaction | TransactionStatus, ExpectedCompletionDate | Transaction tracking |
| IX-016 | TransactionMilestone | TransactionID, MilestoneStatus | Milestone reporting |
| IX-017 | AuditEvent | EntityType, EntityRecordID, EventAt | Record history lookup |
| IX-018 | StatusHistory | EntityType, EntityRecordID, ChangedAt | Status history lookup |
| IX-019 | DocumentAssociation | EntityType, EntityRecordID | Associated document lookup |

The index list is a candidate design. Final index selection must be supported by query patterns, data volume assumptions and execution-plan testing.

### 11.3 Composite Index Considerations

Composite indexes may be evaluated for:

- PropertyStatus + ListingType + Locality.
- EnquiryStatus + ReceivedAt.
- LeadStatus + CreatedAt.
- OpportunityStatus + ExpectedClosureDate.
- AssignedUserID + ActivityStatus + ScheduledAt.
- ScheduledAt + VisitStatus.
- TransactionStatus + ExpectedCompletionDate.

Column order must reflect actual query predicates and selectivity.

### 11.4 Indexing Cautions

- Avoid excessive indexes on frequently updated tables.
- Review write performance before adding indexes.
- Avoid duplicating indexes already created by primary or unique constraints.
- Consider partial indexes for active records where supported.
- Validate index performance with representative query execution plans.

## 12. Transaction Integrity

The following operations should be treated as transactional business operations:

| Operation | Required Atomic Behaviour |
|---|---|
| User role assignment | UserRole creation and audit recording |
| Property ownership association | Association creation and history recording |
| Agent assignment | New assignment and previous assignment closure, where applicable |
| Offer acceptance | Offer status change, negotiation update and associated audit/history events |
| Transaction initiation | Transaction creation and accepted-offer association |
| Site visit rescheduling | Schedule update and history recording |
| Follow-up completion | Activity status and completion details update |
| Status transition | Current status update and StatusHistory creation |

Failure of a required step must not leave partially updated business records.

## 13. Audit and Historical Integrity

1. Audit events must identify the affected record and event timestamp.
2. Actor information should be captured where available.
3. Sensitive information such as passwords and authentication secrets must never be recorded in audit payloads.
4. Before and after values should be limited to approved business attributes.
5. StatusHistory should capture lifecycle changes rather than duplicate every ordinary field update.
6. AuditEvent and StatusHistory responsibilities must remain distinct.
7. Historical records should be protected from ordinary modification.
8. Retention and archival rules must be defined before implementation.

## 14. Security and Data Protection Controls

| Control ID | Requirement |
|---|---|
| SEC-DB-001 | Passwords must be stored as secure hashes, never plaintext |
| SEC-DB-002 | Access to database credentials must be restricted |
| SEC-DB-003 | Application users must not receive unrestricted database access |
| SEC-DB-004 | Sensitive data must not be exposed through ordinary reports |
| SEC-DB-005 | Database access must follow least-privilege principles |
| SEC-DB-006 | Audit records must be protected against unauthorized modification |
| SEC-DB-007 | Backup and recovery controls must be defined |
| SEC-DB-008 | Data retention and archival policies must be established |
| SEC-DB-009 | Uploaded document references must be protected by authorization controls |
| SEC-DB-010 | Database operations must use parameterized queries or equivalent protections |

## 15. PostgreSQL Implementation Considerations

PostgreSQL remains a proposed physical database candidate, not a finalized technology decision.

If PostgreSQL is selected, implementation may use:

- UUID primary keys.
- Foreign key constraints.
- UNIQUE and CHECK constraints.
- Partial unique indexes for active associations.
- Composite indexes for common filtering patterns.
- Transactions for multi-record business operations.
- JSONB only where justified by the approved data model.
- Triggers only where declarative constraints or application transaction logic are insufficient.

The final SQL design must be reviewed by the technical team.

## 16. Outstanding Design Decisions

| Decision ID | Topic | Required Decision |
|---|---|---|
| DCD-001 | Party contact details | Determine whether separate contact entities are needed |
| DCD-002 | AgentProfile relationship | Confirm PartyID and UserID cardinality |
| DCD-003 | AgentAssignment context | Confirm allowed business references |
| DCD-004 | FollowUpActivity context | Confirm primary and secondary association model |
| DCD-005 | SiteVisitParticipant identity | Define representation of participants without Party records |
| DCD-006 | AuditEvent reference | Choose polymorphic or typed association |
| DCD-007 | StatusHistory reference | Choose polymorphic or typed association |
| DCD-008 | DocumentAssociation reference | Choose polymorphic or typed association |
| DCD-009 | Transaction cardinality | Confirm Opportunity-to-Transaction rules |
| DCD-010 | Accepted Offer validation | Define cross-entity consistency enforcement |
| DCD-011 | Property pricing | Separate sale and rental pricing where required |
| DCD-012 | Multi-value preferences | Confirm normalized storage design |
| DCD-013 | Historical uniqueness | Define active versus all-record uniqueness policies |
| DCD-014 | Lead conversion | Confirm Enquiry-to-Lead and Lead-to-Opportunity cardinality |

## 17. Validation and Review Checklist

- [ ] Every entity has a primary key.
- [ ] Every required relationship has an appropriate foreign key.
- [ ] Unique constraints are consistent with the business model.
- [ ] Mandatory fields are correctly identified.
- [ ] Check constraints cover valid numeric and date ranges.
- [ ] Conditional associations have explicit enforcement rules.
- [ ] Delete and update behaviours preserve required history.
- [ ] Status constraints align with PC-SD-031.
- [ ] Transaction operations preserve atomicity.
- [ ] Audit controls protect sensitive information.
- [ ] Indexes support actual application queries.
- [ ] Polymorphic references have an agreed enforcement approach.
- [ ] Constraints reconcile with PC-SD-006 v2.0.
- [ ] Physical implementation is reviewed against PC-SD-008.

## 18. Readiness Assessment

| Assessment Area | Status |
|---|---|
| Primary key strategy | Proposed |
| Foreign key strategy | Proposed |
| Unique constraints | Drafted |
| Check constraints | Drafted |
| Referential delete behaviour | Proposed |
| Indexing strategy | Candidate indexes documented |
| Transaction integrity | Proposed |
| Audit integrity | Proposed |
| Security controls | Proposed |
| Physical implementation syntax | Pending |
| Business validation | Pending |
| Technical validation | Pending |
| Formal approval | Not obtained |

**Overall status: Database constraints and indexing design version 2.0 drafted – Pending business and technical validation.**

## 19. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 26 January 2027 | Initial database constraints, indexing and integrity design | Superseded |
| 2.0 | 13 March 2027 | Reconciled with logical data model v2.0, ERD v2.0 and Data Dictionary v2.0 | Draft – For Design Review and Validation |

**End of Document**
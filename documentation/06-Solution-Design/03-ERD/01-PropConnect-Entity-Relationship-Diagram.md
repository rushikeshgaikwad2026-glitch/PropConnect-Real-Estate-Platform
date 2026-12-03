# PropConnect Entity Relationship Diagram

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-005 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Entity Relationship Diagram and Relationship Specification |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 2.0 |
| Date | 11 March 2027 |
| Status | Draft – For Design Review and Validation |
| Supersedes | Version 1.0 – 24 January 2027 |
| Related Documents | PC-SD-004 v2.0, PC-SD-006, PC-SD-007, PC-SD-008, PC-SD-009, PC-SD-035, PC-SD-049 |

---

## 1. Purpose

This document defines the consolidated Entity Relationship Diagram (ERD) for PropConnect.

The ERD translates the consolidated logical data model in PC-SD-004 version 2.0 into a visual representation of the proposed entities and their relationships.

It provides a common reference for:

- Business Analysts.
- Database Designers.
- Software Developers.
- QA Engineers.
- Technical Reviewers.

The ERD is a logical design artefact. Physical database types, indexes, implementation-specific constraints and final foreign key enforcement will be addressed in the relevant database design documents.

## 2. Modelling Scope

The ERD covers the following business domains:

1. Identity and access management.
2. Party and business roles.
3. Property management.
4. Customer management.
5. Enquiry management.
6. Lead and opportunity management.
7. Agent assignment and coordination.
8. Follow-up management.
9. Property search and matching.
10. Site visit management.
11. Negotiation and offer management.
12. Transaction management.
13. Audit and historical records.
14. Document reference management.

## 3. ERD Notation

| Notation | Meaning |
|---|---|
| PK | Primary Key |
| FK | Foreign Key |
| UK | Unique Key |
| 1 | Exactly one |
| 0..1 | Zero or one |
| 0..* | Zero or many |
| 1..* | One or many |
| Optional relationship | Association may not exist |
| Mandatory relationship | Association must exist |

The diagram uses Mermaid ER notation.

## 4. Consolidated Logical ERD

The following ERD represents the proposed consolidated model.

```mermaid
erDiagram

    USER ||--o{ USER_ROLE : assigned
    ROLE ||--o{ USER_ROLE : contains
    ROLE ||--o{ ROLE_PERMISSION : grants
    PERMISSION ||--o{ ROLE_PERMISSION : included

    PARTY ||--o| CUSTOMER : has_role
    PARTY ||--o| OWNER : has_role
    PARTY ||--o| AGENT_PROFILE : has_profile
    USER ||--o| AGENT_PROFILE : has_account

    PROPERTY ||--o{ PROPERTY_IMAGE : contains
    PROPERTY ||--o{ OWNER_PROPERTY : ownership_history
    OWNER ||--o{ OWNER_PROPERTY : associated_with

    CUSTOMER ||--o{ CUSTOMER_PREFERENCE : maintains
    ENQUIRY_SOURCE ||--o{ ENQUIRY : originates
    CUSTOMER o|--o{ ENQUIRY : submits

    ENQUIRY ||--o{ LEAD : may_generate
    LEAD ||--o{ OPPORTUNITY : may_generate

    OPPORTUNITY ||--o{ OPPORTUNITY_PROPERTY : includes
    PROPERTY ||--o{ OPPORTUNITY_PROPERTY : associated_with

    AGENT_PROFILE ||--o{ AGENT_ASSIGNMENT : receives
    ENQUIRY o|--o{ AGENT_ASSIGNMENT : assigned_to
    LEAD o|--o{ AGENT_ASSIGNMENT : assigned_to
    OPPORTUNITY o|--o{ AGENT_ASSIGNMENT : assigned_to

    CUSTOMER o|--o{ FOLLOW_UP_ACTIVITY : related_to
    ENQUIRY o|--o{ FOLLOW_UP_ACTIVITY : related_to
    LEAD o|--o{ FOLLOW_UP_ACTIVITY : related_to
    OPPORTUNITY o|--o{ FOLLOW_UP_ACTIVITY : related_to

    CUSTOMER o|--o{ SEARCH_CRITERIA : searches
    SEARCH_CRITERIA ||--o{ PROPERTY_MATCH : produces
    PROPERTY ||--o{ PROPERTY_MATCH : matches
    CUSTOMER ||--o{ PROPERTY_SHORTLIST : shortlists
    PROPERTY ||--o{ PROPERTY_SHORTLIST : shortlisted

    PROPERTY ||--o{ SITE_VISIT : visited
    SITE_VISIT ||--o{ SITE_VISIT_PARTICIPANT : includes
    PARTY o|--o{ SITE_VISIT_PARTICIPANT : participates

    OPPORTUNITY ||--o{ NEGOTIATION : progresses_to
    NEGOTIATION ||--o{ OFFER : contains
    PARTY o|--o{ OFFER : submits
    OFFER o|--o{ OFFER : countered_by

    OPPORTUNITY ||--o| TRANSACTION : originates
    OFFER o|--o| TRANSACTION : accepted_offer
    TRANSACTION ||--o{ TRANSACTION_MILESTONE : tracks
    TRANSACTION ||--o{ TRANSACTION_BLOCKER : contains

    USER o|--o{ AUDIT_EVENT : performs
    USER o|--o{ STATUS_HISTORY : changes
    DOCUMENT_REFERENCE ||--o{ DOCUMENT_ASSOCIATION : linked_through

    USER {
        uuid UserID PK
        string Username UK
        string Email
        string AccountStatus
        datetime CreatedAt
    }

    ROLE {
        uuid RoleID PK
        string RoleName UK
        string Description
    }

    PERMISSION {
        uuid PermissionID PK
        string PermissionCode UK
        string Description
    }

    USER_ROLE {
        uuid UserRoleID PK
        uuid UserID FK
        uuid RoleID FK
    }

    ROLE_PERMISSION {
        uuid RolePermissionID PK
        uuid RoleID FK
        uuid PermissionID FK
    }

    PARTY {
        uuid PartyID PK
        string PartyType
        string DisplayName
        string ContactDetails
    }

    CUSTOMER {
        uuid CustomerID PK
        uuid PartyID FK
        string CustomerStatus
    }

    OWNER {
        uuid OwnerID PK
        uuid PartyID FK
        string OwnerStatus
    }

    AGENT_PROFILE {
        uuid AgentProfileID PK
        uuid PartyID FK
        uuid UserID FK
        string AgentStatus
    }

    PROPERTY {
        uuid PropertyID PK
        string PropertyReference UK
        string PropertyType
        string ListingStatus
        decimal AskingPrice
    }

    PROPERTY_IMAGE {
        uuid PropertyImageID PK
        uuid PropertyID FK
        string StorageReference
    }

    OWNER_PROPERTY {
        uuid OwnerPropertyID PK
        uuid OwnerID FK
        uuid PropertyID FK
        date EffectiveFrom
        date EffectiveTo
    }

    CUSTOMER_PREFERENCE {
        uuid CustomerPreferenceID PK
        uuid CustomerID FK
        string PreferenceStatus
    }

    ENQUIRY_SOURCE {
        uuid EnquirySourceID PK
        string SourceName UK
    }

    ENQUIRY {
        uuid EnquiryID PK
        uuid CustomerID FK
        uuid EnquirySourceID FK
        string EnquiryStatus
    }

    LEAD {
        uuid LeadID PK
        uuid EnquiryID FK
        string LeadStatus
    }

    OPPORTUNITY {
        uuid OpportunityID PK
        uuid LeadID FK
        string OpportunityStatus
    }

    OPPORTUNITY_PROPERTY {
        uuid OpportunityPropertyID PK
        uuid OpportunityID FK
        uuid PropertyID FK
    }

    AGENT_ASSIGNMENT {
        uuid AgentAssignmentID PK
        uuid AgentProfileID FK
        uuid EnquiryID FK
        uuid LeadID FK
        uuid OpportunityID FK
        datetime AssignedAt
    }

    FOLLOW_UP_ACTIVITY {
        uuid FollowUpActivityID PK
        uuid CustomerID FK
        uuid EnquiryID FK
        uuid LeadID FK
        uuid OpportunityID FK
        string ActivityStatus
        datetime ScheduledAt
    }

    SEARCH_CRITERIA {
        uuid SearchCriteriaID PK
        uuid CustomerID FK
        string SearchName
        datetime CreatedAt
    }

    PROPERTY_MATCH {
        uuid PropertyMatchID PK
        uuid SearchCriteriaID FK
        uuid PropertyID FK
    }

    PROPERTY_SHORTLIST {
        uuid PropertyShortlistID PK
        uuid CustomerID FK
        uuid PropertyID FK
    }

    SITE_VISIT {
        uuid SiteVisitID PK
        uuid PropertyID FK
        datetime ScheduledAt
        string VisitStatus
    }

    SITE_VISIT_PARTICIPANT {
        uuid SiteVisitParticipantID PK
        uuid SiteVisitID FK
        uuid PartyID FK
        string ParticipantRole
        string AttendanceStatus
    }

    NEGOTIATION {
        uuid NegotiationID PK
        uuid OpportunityID FK
        string NegotiationStatus
    }

    OFFER {
        uuid OfferID PK
        uuid NegotiationID FK
        uuid SubmittedByPartyID FK
        uuid ParentOfferID FK
        decimal ProposedAmount
        string OfferStatus
    }

    TRANSACTION {
        uuid TransactionID PK
        uuid OpportunityID FK
        uuid AcceptedOfferID FK
        string TransactionStatus
    }

    TRANSACTION_MILESTONE {
        uuid TransactionMilestoneID PK
        uuid TransactionID FK
        string MilestoneStatus
    }

    TRANSACTION_BLOCKER {
        uuid TransactionBlockerID PK
        uuid TransactionID FK
        string BlockerStatus
    }

    AUDIT_EVENT {
        uuid AuditEventID PK
        uuid ActorUserID FK
        string EntityType
        uuid EntityRecordID
        datetime EventAt
    }

    STATUS_HISTORY {
        uuid StatusHistoryID PK
        uuid ActorUserID FK
        string EntityType
        uuid EntityRecordID
        string PreviousStatus
        string NewStatus
        datetime ChangedAt
    }

    DOCUMENT_REFERENCE {
        uuid DocumentReferenceID PK
        string FileName
        string StorageReference
    }

    DOCUMENT_ASSOCIATION {
        uuid DocumentAssociationID PK
        uuid DocumentReferenceID FK
        string EntityType
        uuid EntityRecordID
    }
```

**Diagram interpretation note:** The ERD includes proposed optional and multiple associations. Some relationships are represented conceptually using nullable references or entity-type identifiers. These relationships must not be assumed to have fully enforceable database foreign keys until PC-SD-007 and PC-SD-008 are reconciled.

## 5. Relationship Specifications

### 5.1 Identity and Access Management

| Relationship | Cardinality | Business Meaning |
|---|---|---|
| User to UserRole | 1 to 0..many | A user may have multiple assigned application roles |
| Role to UserRole | 1 to 0..many | A role may be assigned to multiple users |
| Role to RolePermission | 1 to 0..many | A role may contain multiple permissions |
| Permission to RolePermission | 1 to 0..many | A permission may be granted to multiple roles |

UserRole and RolePermission are associative entities.

Their final uniqueness constraints should prevent duplicate assignments.

### 5.2 Party and Business Roles

| Relationship | Cardinality | Business Meaning |
|---|---|---|
| Party to Customer | 1 to 0..1 | A Party may have a Customer role |
| Party to Owner | 1 to 0..1 | A Party may have an Owner role |
| Party to AgentProfile | 1 to 0..1 | A Party may have an AgentProfile |
| User to AgentProfile | 1 to 0..1 | A User may have an AgentProfile |

The Party entity provides shared identity.

The Customer and Owner entities contain their respective business role information.

A Party may be both a Customer and an Owner.

The User-to-AgentProfile relationship is an application-account relationship, not a substitute for Party identity.

### 5.3 Property and Ownership

| Relationship | Cardinality | Business Meaning |
|---|---|---|
| Property to PropertyImage | 1 to 0..many | A property may have multiple images |
| Property to OwnerProperty | 1 to 0..many | A property may have multiple historical owner associations |
| Owner to OwnerProperty | 1 to 0..many | An owner may have multiple property associations |

OwnerProperty represents an operational ownership association.

Effective dates and ownership share representation require further design validation.

### 5.4 Customer and Enquiry

| Relationship | Cardinality | Business Meaning |
|---|---|---|
| Customer to CustomerPreference | 1 to 0..many | A customer may maintain multiple preference records |
| EnquirySource to Enquiry | 1 to 0..many | A source may originate multiple enquiries |
| Customer to Enquiry | 1 to 0..many | A customer may submit multiple enquiries |

Customer association is optional on Enquiry where an enquiry is recorded before the customer's identity is fully established.

### 5.5 Lead and Opportunity

| Relationship | Cardinality | Business Meaning |
|---|---|---|
| Enquiry to Lead | 1 to 0..many | An enquiry may generate one or more lead records under the proposed model |
| Lead to Opportunity | 1 to 0..many | A lead may develop into multiple opportunities |
| Opportunity to OpportunityProperty | 1 to 0..many | An opportunity may involve multiple properties |
| Property to OpportunityProperty | 1 to 0..many | A property may be associated with multiple opportunities |

The one-to-many Enquiry-to-Lead and Lead-to-Opportunity relationships require explicit business validation. If the actual lifecycle requires one-to-one conversion, the model and constraints must be revised.

### 5.6 Agent Assignment

AgentAssignment represents the assignment history between an AgentProfile and a permitted business context.

The proposed structure contains optional references to:

- EnquiryID.
- LeadID.
- OpportunityID.

The final design must establish the valid association pattern and enforce the applicable rule.

A record must not be allowed to refer to an invalid combination of business contexts.

### 5.7 Follow-up Activity

FollowUpActivity may be associated with:

- Customer.
- Enquiry.
- Lead.
- Opportunity.

The final model must distinguish the primary context from other related records.

The diagram shows possible associations, not permission to populate every foreign key simultaneously.

The business context rule remains open for validation.

### 5.8 Property Search and Matching

| Relationship | Cardinality | Business Meaning |
|---|---|---|
| Customer to SearchCriteria | 1 to 0..many | A customer may perform multiple searches |
| SearchCriteria to PropertyMatch | 1 to 0..many | A search may generate multiple property matches |
| Property to PropertyMatch | 1 to 0..many | A property may match multiple searches |
| Customer to PropertyShortlist | 1 to 0..many | A customer may shortlist multiple properties |
| Property to PropertyShortlist | 1 to 0..many | A property may appear in multiple customer shortlists |

PropertyMatch represents a recorded matching result, not a guarantee of property availability.

A shortlist does not reserve a property.

### 5.9 Site Visit

| Relationship | Cardinality | Business Meaning |
|---|---|---|
| Property to SiteVisit | 1 to 0..many | A property may have multiple site visits |
| SiteVisit to SiteVisitParticipant | 1 to 0..many | A visit may include multiple participants |
| Party to SiteVisitParticipant | 1 to 0..many | A Party may participate in multiple visits |

Participant identity handling remains subject to validation for individuals who do not have an existing Party record.

### 5.10 Negotiation and Offer

| Relationship | Cardinality | Business Meaning |
|---|---|---|
| Opportunity to Negotiation | 1 to 0..many | An opportunity may have multiple negotiation records |
| Negotiation to Offer | 1 to 0..many | A negotiation may contain multiple offers |
| Party to Offer | 1 to 0..many | A Party may submit multiple offers |
| Offer to Offer | 1 to 0..many | An offer may be referenced by multiple counteroffers |

ParentOfferID supports the counteroffer chain.

Earlier offers must be retained.

Only a validated and accepted offer may be considered for transaction linkage.

### 5.11 Transaction

| Relationship | Cardinality | Business Meaning |
|---|---|---|
| Opportunity to Transaction | 1 to 0..1 | An opportunity may originate one transaction in the proposed initial model |
| Offer to Transaction | 1 to 0..1 | An accepted offer may be referenced by one transaction |
| Transaction to TransactionMilestone | 1 to 0..many | A transaction may contain multiple milestones |
| Transaction to TransactionBlocker | 1 to 0..many | A transaction may contain multiple blockers |

The Opportunity remains the primary transaction-originating context.

The accepted Offer provides supporting commercial traceability.

### 5.12 Audit and Status History

AuditEvent records qualifying business or security events.

StatusHistory records status transitions.

The two entities must have clearly defined responsibilities.

Both currently use a proposed entity-type and entity-record reference pattern. This creates a referential integrity concern because a conventional foreign key cannot validate a reference to several unrelated tables.

The final model must evaluate typed association tables or another enforceable design.

### 5.13 Document Reference Management

DocumentReference stores document metadata.

DocumentAssociation links documents to business records.

The current conceptual model uses EntityType and EntityRecordID for the associated business record.

The final model must determine whether typed association tables are required to guarantee referential integrity.

## 6. Associative Entities

The following entities resolve many-to-many relationships or represent meaningful business associations.

| Entity | Associated Entities | Purpose |
|---|---|---|
| UserRole | User, Role | Application role assignment |
| RolePermission | Role, Permission | Permission mapping |
| OwnerProperty | Owner, Property | Ownership association and history |
| OpportunityProperty | Opportunity, Property | Opportunity-property association |
| PropertyMatch | SearchCriteria, Property | Search matching results |
| PropertyShortlist | Customer, Property | Customer shortlist |
| SiteVisitParticipant | SiteVisit, Party | Participant and attendance |
| DocumentAssociation | DocumentReference, Business Entity | Document linkage |

AgentAssignment and FollowUpActivity are also association-oriented business entities, but they have independent lifecycle and operational attributes.

## 7. Important Design Constraints

| Constraint ID | Proposed Constraint |
|---|---|
| ERD-CTL-001 | Primary keys must uniquely identify records. |
| ERD-CTL-002 | PartyID in Customer must be unique. |
| ERD-CTL-003 | PartyID in Owner must be unique. |
| ERD-CTL-004 | UserID in AgentProfile must be unique if the proposed one-to-one relationship is retained. |
| ERD-CTL-005 | UserRole must not contain duplicate UserID and RoleID combinations. |
| ERD-CTL-006 | RolePermission must not contain duplicate RoleID and PermissionID combinations. |
| ERD-CTL-007 | OwnerProperty must preserve historical association periods. |
| ERD-CTL-008 | AgentAssignment must follow the approved business context association rule. |
| ERD-CTL-009 | FollowUpActivity must follow the approved context association rule. |
| ERD-CTL-010 | Counteroffers must reference an existing Offer in the same Negotiation. |
| ERD-CTL-011 | An accepted Offer must belong to the Opportunity associated with its Transaction. |
| ERD-CTL-012 | A Transaction must reference a valid originating Opportunity. |
| ERD-CTL-013 | StatusHistory must preserve the previous and new status values. |
| ERD-CTL-014 | Document associations must reference valid business records. |

These constraints are proposed and require detailed definition in PC-SD-007.

## 8. Identified Referential Integrity Risks

| Risk ID | Relationship | Issue | Required Resolution |
|---|---|---|---|
| ERD-R-001 | AuditEvent to business entity | EntityType and EntityRecordID are polymorphic | Evaluate typed audit associations or application-level enforcement |
| ERD-R-002 | StatusHistory to business entity | Polymorphic reference cannot use one conventional FK | Evaluate typed history associations |
| ERD-R-003 | DocumentAssociation to business entity | Polymorphic document association | Evaluate typed association tables |
| ERD-R-004 | AgentAssignment to business context | Multiple nullable business references | Define and enforce context selection |
| ERD-R-005 | FollowUpActivity to business context | Multiple possible business references | Define primary and secondary association rules |
| ERD-R-006 | SiteVisitParticipant to Party | Some participants may lack a Party record | Define controlled participant identity handling |
| ERD-R-007 | Transaction to Opportunity | Proposed one-to-zero-or-one cardinality | Confirm against business lifecycle scenarios |
| ERD-R-008 | Offer to Transaction | Accepted offer uniqueness and opportunity alignment | Define unique and consistency constraints |

## 9. Reconciliation with Logical Data Model

This ERD is derived from PC-SD-004 version 2.0.

The following alignment must be preserved:

| Data Domain | Entity Coverage |
|---|---|
| Identity and Access | User, Role, Permission, UserRole, RolePermission |
| Party and Business Roles | Party, Customer, Owner, AgentProfile |
| Property Management | Property, PropertyImage, OwnerProperty |
| Customer Management | CustomerPreference |
| Enquiry Management | EnquirySource, Enquiry |
| Lead and Opportunity | Lead, Opportunity, OpportunityProperty |
| Agent Coordination | AgentAssignment |
| Follow-up Management | FollowUpActivity |
| Search and Matching | SearchCriteria, PropertyMatch, PropertyShortlist |
| Site Visit | SiteVisit, SiteVisitParticipant |
| Negotiation and Offer | Negotiation, Offer |
| Transaction | Transaction, TransactionMilestone, TransactionBlocker |
| Audit and History | AuditEvent, StatusHistory |
| Document Management | DocumentReference, DocumentAssociation |

Any change to entity names, identifiers, cardinalities or business responsibilities must be reflected in both documents.

## 10. Downstream Design Impact

| Document | Required Action |
|---|---|
| PC-SD-006 – Data Dictionary | Reconcile all attributes, PKs and FKs against this ERD |
| PC-SD-007 – Database Constraints and Integrity Design | Define enforceable relationship constraints |
| PC-SD-008 – Physical Database Schema | Align physical table structures and references |
| PC-SD-009 – Database Design Consistency Review | Update outstanding relationship issues |
| PC-SD-029 – UI-to-Data Mapping Register | Confirm UI field-to-entity mapping |
| PC-SD-035 – Data Model Relationship Decision Register | Update decision dispositions when validated |

## 11. Validation Checklist

The following checks must be completed before the ERD can be considered stable.

- [ ] Confirm Party-to-Customer and Party-to-Owner cardinalities.
- [ ] Confirm User-to-AgentProfile cardinality.
- [ ] Validate OwnerProperty history and multiple-owner scenarios.
- [ ] Validate Enquiry-to-Lead conversion cardinality.
- [ ] Validate Lead-to-Opportunity cardinality.
- [ ] Confirm AgentAssignment context enforcement.
- [ ] Confirm FollowUpActivity association rules.
- [ ] Validate SearchCriteria and CustomerPreference separation.
- [ ] Confirm SiteVisitParticipant identity handling.
- [ ] Validate Negotiation and Offer counteroffer relationships.
- [ ] Confirm accepted Offer and Transaction linkage.
- [ ] Confirm Opportunity-to-Transaction cardinality.
- [ ] Resolve polymorphic reference enforcement.
- [ ] Align all relationships with the data dictionary.
- [ ] Reconcile all database constraints.

## 12. Readiness Assessment

| Assessment Area | Status |
|---|---|
| Entity coverage | Consolidated proposed model |
| Main business relationships | Documented |
| Cardinalities | Proposed, pending validation |
| Associative entities | Identified |
| Historical relationships | Proposed |
| Referential integrity | Outstanding design decisions |
| Field-level alignment | Pending PC-SD-006 reconciliation |
| Physical database alignment | Pending PC-SD-008 reconciliation |
| Formal approval | Not obtained |

**Overall status: Consolidated logical ERD drafted – Pending detailed validation and database design reconciliation.**

## 13. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 24 January 2027 | Initial PropConnect entity relationship diagram | Superseded |
| 2.0 | 11 March 2027 | Consolidated ERD aligned with PC-SD-004 version 2.0 and relationship decisions DMD-001 to DMD-013 | Draft – For Design Review and Validation |

**End of Document**
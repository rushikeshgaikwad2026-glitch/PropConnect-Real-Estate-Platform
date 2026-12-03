# Logical Data Model and Entity Catalogue

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-004 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Logical Data Model and Entity Catalogue |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 2.0 |
| Date | 10 March 2027 |
| Status | Draft – For Design Review and Validation |
| Supersedes | Version 1.0 – 23 January 2027 |
| Consolidation Reference | PC-SD-035 and PC-SD-049 |

---

## 1. Purpose

This document defines the consolidated logical data model for PropConnect.

It identifies the principal business entities, their responsibilities, key attributes, relationships and important data integrity considerations.

Version 2.0 incorporates the proposed relationship decisions documented in PC-SD-036 through PC-SD-048 and the consolidated reconciliation assessment in PC-SD-049.

The purpose is to establish a consistent logical data structure before updating the ERD, data dictionary, database constraints and physical database schema.

This document represents a proposed logical design. It is not a formally approved or implementation-ready database specification.

## 2. Scope

The logical data model covers the initial release business capabilities:

- User and access administration.
- Property and property ownership management.
- Customer and owner identity management.
- Enquiry and lead management.
- Opportunity management.
- Agent assignment and coordination.
- Follow-up activity management.
- Property search and matching.
- Site visit scheduling and attendance.
- Negotiation and offer management.
- Transaction tracking.
- Audit and status history.
- Document reference management.
- Management reporting.

The model does not include payment processing, legal title verification, property maintenance, mortgage processing, accounting, construction management or external property marketplace integration.

## 3. Data Modelling Principles

The following principles govern the proposed model.

| Principle | Design Application |
|---|---|
| Business identity separation | Shared identity information is separated from business roles. |
| Entity responsibility | Each entity has a clearly defined business responsibility. |
| Referential integrity | Relationships should be enforceable through appropriate database constraints wherever feasible. |
| Historical preservation | Important historical records should not be overwritten or removed through routine updates. |
| Controlled duplication | Shared information should be maintained in one authoritative location where practical. |
| Lifecycle management | Current status and historical transitions have distinct responsibilities. |
| Auditability | Material changes should be traceable to an identifiable actor and time. |
| Extensibility | The logical design should accommodate future enhancements without unnecessary initial complexity. |
| Security | Sensitive information must be protected through application and database access controls. |

## 4. Logical Data Domain Overview

The proposed logical model is organized into 14 data domains.

| Domain ID | Data Domain | Primary Business Purpose |
|---|---|---|
| DD-001 | Identity and Access Management | Manage application users, roles and permissions |
| DD-002 | Party and Business Roles | Maintain shared identity and customer, owner and agent roles |
| DD-003 | Property Management | Maintain property information and ownership associations |
| DD-004 | Customer Management | Maintain customer profiles and preferences |
| DD-005 | Enquiry Management | Record and manage incoming enquiries |
| DD-006 | Lead and Opportunity Management | Manage prospective business and sales opportunities |
| DD-007 | Agent Assignment and Coordination | Manage agent profiles and operational assignments |
| DD-008 | Follow-up Management | Maintain follow-up activities and their business context |
| DD-009 | Property Search and Matching | Record search criteria and property matching results |
| DD-010 | Site Visit Management | Schedule visits and record participants and attendance |
| DD-011 | Negotiation and Offer Management | Maintain negotiations, offers and counteroffers |
| DD-012 | Transaction Management | Track transaction progress, milestones and blockers |
| DD-013 | Audit and Historical Records | Maintain audit events and status history |
| DD-014 | Document Reference Management | Maintain document metadata and business associations |

## 5. Consolidated Entity Catalogue

### 5.1 Identity and Access Management

| Entity | Description | Primary Identifier |
|---|---|---|
| User | Application user account | UserID |
| Role | Application role | RoleID |
| Permission | Permission available for access control | PermissionID |
| UserRole | Association between users and roles | UserRoleID |
| RolePermission | Association between roles and permissions | RolePermissionID |

**Design responsibility**

This domain controls application access and authorization.

Business roles such as Customer, Owner and Agent must not be confused with application security roles.

A person may have a business relationship with Vaishnavi Realty without having an application account.

### 5.2 Party and Business Roles

| Entity | Description | Primary Identifier |
|---|---|---|
| Party | Shared identity record for an individual or permitted organization | PartyID |
| Customer | Customer business role associated with a Party | CustomerID |
| Owner | Property owner business role associated with a Party | OwnerID |
| AgentProfile | Operational agent profile associated with an application user and identity | AgentProfileID |

**Proposed relationships**

- One Party may have zero or one Customer record.
- One Party may have zero or one Owner record.
- One Party may participate in more than one business role.
- One User may have zero or one AgentProfile in the proposed initial model.
- A business identity does not automatically require a User account.

The exact AgentProfile relationship with Party and User requires further reconciliation.

### 5.3 Property Management

| Entity | Description | Primary Identifier |
|---|---|---|
| Property | Core residential property record | PropertyID |
| PropertyImage | Image metadata associated with a property | PropertyImageID |
| OwnerProperty | Historical association between a property and an owner | OwnerPropertyID |

**Proposed relationships**

- One Property may have multiple PropertyImage records.
- One Property may have multiple OwnerProperty records over time.
- One Owner may have multiple OwnerProperty records.
- OwnerProperty retains the association period and relevant ownership relationship information.

OwnerProperty is an operational ownership association. It does not establish or certify legal title.

### 5.4 Customer Management

| Entity | Description | Primary Identifier |
|---|---|---|
| CustomerPreference | Persistent customer property requirements | CustomerPreferenceID |

Customer identity is maintained through Party and Customer.

CustomerPreference represents ongoing requirements and should remain separate from search-specific criteria.

### 5.5 Enquiry Management

| Entity | Description | Primary Identifier |
|---|---|---|
| EnquirySource | Configured source of incoming enquiries | EnquirySourceID |
| Enquiry | Incoming customer enquiry | EnquiryID |

An Enquiry may be associated with a Customer and a property, where applicable.

The final model must support enquiries that have been received before a complete customer profile has been created.

### 5.6 Lead and Opportunity Management

| Entity | Description | Primary Identifier |
|---|---|---|
| Lead | Qualified or developing business prospect | LeadID |
| Opportunity | Business opportunity associated with a prospective property transaction | OpportunityID |
| OpportunityProperty | Association between an opportunity and relevant properties | OpportunityPropertyID |

OpportunityProperty supports the association of an opportunity with relevant properties without assuming that every opportunity relates to exactly one property.

The exact rules for converting an Enquiry into a Lead and associating Leads with Opportunities must be aligned with the requirements and workflow definitions.

### 5.7 Agent Assignment and Coordination

| Entity | Description | Primary Identifier |
|---|---|---|
| AgentAssignment | Historical record of assigning an agent to a business context | AgentAssignmentID |
| AgentProfile | Agent operational profile | AgentProfileID |

AgentAssignment should identify the assigned AgentProfile and the relevant business context.

The proposed initial design uses explicit optional references to Enquiry, Lead and Opportunity, with validation to ensure that the permitted association pattern is respected.

Only one active primary assignment per relevant business context is proposed, subject to business validation.

Historical assignment records should be retained.

### 5.8 Follow-up Management

| Entity | Description | Primary Identifier |
|---|---|---|
| FollowUpActivity | Record of a scheduled or completed follow-up activity | FollowUpActivityID |

FollowUpActivity should maintain:

- Activity type.
- Scheduled date and time.
- Completion details.
- Outcome.
- Responsible user or agent.
- Primary business context.
- Relevant customer or other participants where applicable.

The earlier exactly-one-context proposal requires validation.

The final model must distinguish the primary business context from other related entities or involved parties.

### 5.9 Property Search and Matching

| Entity | Description | Primary Identifier |
|---|---|---|
| SearchCriteria | Criteria associated with an individual property search | SearchCriteriaID |
| PropertyMatch | Property identified as matching a search | PropertyMatchID |
| PropertyShortlist | Record of a customer or authorized user shortlisting a property | PropertyShortlistID |

SearchCriteria is separate from CustomerPreference.

A search may use saved preferences as its starting point, but later changes to customer preferences should not automatically overwrite previously recorded search criteria.

Property matching in the initial scope uses defined filters and rules rather than AI-based recommendations.

### 5.10 Site Visit Management

| Entity | Description | Primary Identifier |
|---|---|---|
| SiteVisit | Scheduled or completed property visit | SiteVisitID |
| SiteVisitParticipant | Association between a site visit and a participant | SiteVisitParticipantID |

One SiteVisit may contain multiple SiteVisitParticipant records.

SiteVisitParticipant should capture:

- SiteVisit reference.
- Participant identity, where available.
- Participant role.
- Attendance status.
- Relevant participation details.

A participant without an existing Party identity requires a validated representation approach.

Participant attendance must be distinct from the overall SiteVisit status.

### 5.11 Negotiation and Offer Management

| Entity | Description | Primary Identifier |
|---|---|---|
| Negotiation | Negotiation context associated with an opportunity | NegotiationID |
| Offer | Individual commercial proposal within a negotiation | OfferID |

**Proposed relationships**

- One Opportunity may have multiple Negotiations.
- One Negotiation may have multiple Offers.
- One Offer may have multiple counteroffers.
- A counteroffer may reference its preceding Offer through ParentOfferID.
- Each Offer should identify its submitting party or approved submitting actor.

Previous offers must be preserved.

An accepted offer may be referenced by a subsequent Transaction. Acceptance must not be treated as proof of legal agreement execution or transaction completion.

### 5.12 Transaction Management

| Entity | Description | Primary Identifier |
|---|---|---|
| Transaction | Operational record of a transaction initiated from an opportunity | TransactionID |
| TransactionMilestone | Milestone associated with a transaction | TransactionMilestoneID |
| TransactionBlocker | Issue or blocker affecting transaction progress | TransactionBlockerID |

**Proposed relationships**

- One Opportunity may have zero or one Transaction in the initial model.
- One Transaction must reference its originating Opportunity.
- A Transaction may reference an accepted Offer where applicable.
- One Transaction may have multiple TransactionMilestone records.
- One Transaction may have multiple TransactionBlocker records.

The Opportunity-to-Transaction cardinality remains subject to validation.

Transaction records represent operational tracking, not legal completion certification.

### 5.13 Audit and Historical Records

| Entity | Description | Primary Identifier |
|---|---|---|
| AuditEvent | Detailed record of a qualifying business or security event | AuditEventID |
| StatusHistory | Record of a business entity status transition | StatusHistoryID |

**Design responsibility**

AuditEvent captures qualifying changes and events.

StatusHistory captures previous and new status values, the actor, timestamp and reason where applicable.

These entities have different responsibilities and must not duplicate the same information without a defined purpose.

The proposed use of polymorphic entity references requires a referential integrity decision.

### 5.14 Document Reference Management

| Entity | Description | Primary Identifier |
|---|---|---|
| DocumentReference | Metadata and storage reference for a document | DocumentReferenceID |
| DocumentAssociation | Association between a document and a business record | DocumentAssociationID |

DocumentReference stores document metadata and storage location information.

DocumentAssociation connects a document to its relevant business record.

The final implementation must decide whether typed association tables are preferable to polymorphic associations for database-level referential integrity.

The system does not provide legal verification or electronic signature services within the initial scope.

## 6. Consolidated Entity Relationship Summary

| Parent Entity | Child Entity | Proposed Cardinality | Relationship Purpose |
|---|---|---|---|
| Role | UserRole | 1 to 0..many | Role assignment |
| User | UserRole | 1 to 0..many | User role membership |
| Role | RolePermission | 1 to 0..many | Role permission mapping |
| Permission | RolePermission | 1 to 0..many | Permission mapping |
| Party | Customer | 1 to 0..1 | Customer business role |
| Party | Owner | 1 to 0..1 | Owner business role |
| User | AgentProfile | 1 to 0..1 | Agent operational profile |
| Property | PropertyImage | 1 to 0..many | Property images |
| Property | OwnerProperty | 1 to 0..many | Property ownership associations |
| Owner | OwnerProperty | 1 to 0..many | Owner property associations |
| Customer | CustomerPreference | 1 to 0..many | Saved preferences |
| EnquirySource | Enquiry | 1 to 0..many | Enquiry origin |
| Customer | Enquiry | 1 to 0..many | Customer enquiries |
| Enquiry | Lead | 1 to 0..many | Lead derivation, subject to conversion rules |
| Lead | Opportunity | 1 to 0..many | Opportunity development |
| Opportunity | OpportunityProperty | 1 to 0..many | Opportunity property association |
| Property | OpportunityProperty | 1 to 0..many | Property opportunity association |
| AgentProfile | AgentAssignment | 1 to 0..many | Agent assignment history |
| Enquiry | AgentAssignment | 1 to 0..many | Enquiry assignment |
| Lead | AgentAssignment | 1 to 0..many | Lead assignment |
| Opportunity | AgentAssignment | 1 to 0..many | Opportunity assignment |
| Customer | FollowUpActivity | 1 to 0..many | Customer-related follow-ups |
| Customer | SearchCriteria | 1 to 0..many | Customer searches |
| SearchCriteria | PropertyMatch | 1 to 0..many | Matching results |
| Property | PropertyMatch | 1 to 0..many | Matched property |
| Customer | PropertyShortlist | 1 to 0..many | Customer shortlist |
| Property | PropertyShortlist | 1 to 0..many | Shortlisted property |
| Property | SiteVisit | 1 to 0..many | Property visits |
| SiteVisit | SiteVisitParticipant | 1 to 0..many | Visit participants |
| Party | SiteVisitParticipant | 1 to 0..many | Participant identity |
| Opportunity | Negotiation | 1 to 0..many | Negotiation context |
| Negotiation | Offer | 1 to 0..many | Offers and counteroffers |
| Party | Offer | 1 to 0..many | Offer submission |
| Offer | Offer | 1 to 0..many | Counteroffer relationship |
| Opportunity | Transaction | 1 to 0..1 | Transaction origin |
| Transaction | TransactionMilestone | 1 to 0..many | Transaction progress |
| Transaction | TransactionBlocker | 1 to 0..many | Transaction issues |

The relationships shown are logical proposals. Optionality and exact enforcement mechanisms must be confirmed in the detailed ERD and constraints design.

## 7. Logical Model Grouping

The following diagram illustrates the principal business relationships.

```mermaid
flowchart TB
    subgraph Identity["Identity and Access"]
        PARTY[Party]
        CUSTOMER[Customer]
        OWNER[Owner]
        USER[User]
        AGENT[AgentProfile]
        PARTY --> CUSTOMER
        PARTY --> OWNER
        PARTY --> AGENT
        USER --> AGENT
    end

    subgraph Property["Property Management"]
        PROPERTY[Property]
        IMAGE[PropertyImage]
        OWNERSHIP[OwnerProperty]
        OWNER --> OWNERSHIP
        PROPERTY --> OWNERSHIP
        PROPERTY --> IMAGE
    end

    subgraph Sales["Customer and Opportunity"]
        ENQUIRY[Enquiry]
        LEAD[Lead]
        OPPORTUNITY[Opportunity]
        ENQUIRY --> LEAD
        LEAD --> OPPORTUNITY
    end

    subgraph Operations["Operational Coordination"]
        ASSIGNMENT[AgentAssignment]
        FOLLOWUP[FollowUpActivity]
        VISIT[SiteVisit]
        PARTICIPANT[SiteVisitParticipant]
        AGENT --> ASSIGNMENT
        OPPORTUNITY --> ASSIGNMENT
        OPPORTUNITY --> FOLLOWUP
        PROPERTY --> VISIT
        VISIT --> PARTICIPANT
    end

    subgraph Commercial["Negotiation and Transaction"]
        NEGOTIATION[Negotiation]
        OFFER[Offer]
        TRANSACTION[Transaction]
        MILESTONE[TransactionMilestone]
        BLOCKER[TransactionBlocker]
        OPPORTUNITY --> NEGOTIATION
        NEGOTIATION --> OFFER
        OPPORTUNITY --> TRANSACTION
        OFFER --> TRANSACTION
        TRANSACTION --> MILESTONE
        TRANSACTION --> BLOCKER
    end

    subgraph Governance["Data Governance"]
        AUDIT[AuditEvent]
        HISTORY[StatusHistory]
        DOCUMENT[DocumentReference]
        ASSOCIATION[DocumentAssociation]
        DOCUMENT --> ASSOCIATION
    end
```

This is a domain-level relationship illustration, not a substitute for the detailed entity relationship diagram.

## 8. Shared Identity Design

Party is the proposed common identity entity.

It avoids maintaining duplicate identity and contact details in Customer and Owner records.

### 8.1 Proposed Responsibility

Party should maintain common identity information such as:

- Party identifier.
- Party type.
- Display name.
- Contact details.
- Communication preferences where approved.
- Record creation and modification metadata.

### 8.2 Business Role Separation

Customer and Owner maintain role-specific information.

For example:

| Shared Party Information | Customer-Specific Information | Owner-Specific Information |
|---|---|---|
| Name | Customer classification | Owner classification |
| Contact details | Customer status | Owner status |
| Communication details | Customer preferences | Owner-related operational notes |
| Identity reference | Customer relationship information | Ownership association information |

The final field-level design must avoid unnecessary duplication.

## 9. Historical Data and Lifecycle Management

The model should distinguish current operational records from historical information.

| Business Area | Current Information | Historical Information |
|---|---|---|
| Agent assignment | Current active assignment | Previous assignment records |
| Property ownership | Current ownership association | Previous OwnerProperty records |
| Negotiation | Current negotiation status | Earlier offers and decisions |
| Offer | Current offer status | Previous offer records |
| Site visit | Current visit status | Participant attendance history |
| Transaction | Current transaction status | Status history and audit events |
| User administration | Current account status | Relevant access and audit history |

Historical records must not be deleted merely because a business relationship ends or a user account becomes inactive.

Retention and archival policies require separate validation.

## 10. Common Audit Attributes

The following common attributes are proposed for applicable business entities:

| Attribute | Purpose |
|---|---|
| CreatedAt | Record creation timestamp |
| CreatedByUserID | User responsible for record creation |
| UpdatedAt | Last modification timestamp |
| UpdatedByUserID | User responsible for the latest modification |

These attributes must be applied consistently.

Not every entity necessarily requires every attribute. Junction entities, immutable records and system-generated records may require different controls.

AuditEvent provides detailed event history and does not replace these common attributes.

## 11. Data Integrity and Relationship Controls

The following controls should guide the detailed database design.

| Control ID | Control | Expected Outcome |
|---|---|---|
| LDM-CTL-001 | Primary identifiers must be unique | Entity records remain individually identifiable |
| LDM-CTL-002 | Foreign key references must identify valid parent records | Invalid relationships are prevented |
| LDM-CTL-003 | Party role records must reference valid Party records | Shared identity consistency |
| LDM-CTL-004 | OwnerProperty must preserve ownership association history | Historical ownership is retained |
| LDM-CTL-005 | AgentAssignment must retain assignment history | Assignment accountability |
| LDM-CTL-006 | Follow-up associations must follow approved context rules | Correct business linkage |
| LDM-CTL-007 | Counteroffers must preserve preceding offer references | Offer history is retained |
| LDM-CTL-008 | Transaction must reference its originating Opportunity | Transaction traceability |
| LDM-CTL-009 | Accepted Offer must match the originating Opportunity context | Commercial relationship integrity |
| LDM-CTL-010 | Site visit participants must be associated with valid visits | Attendance consistency |
| LDM-CTL-011 | Status history must capture qualifying transitions | Lifecycle traceability |
| LDM-CTL-012 | Audit events must preserve actor and event context | Accountability |
| LDM-CTL-013 | Document associations must reference valid business records | Document traceability |
| LDM-CTL-014 | Historical business records must not be overwritten by routine updates | Historical preservation |

## 12. Reconciliation with Existing Design Decisions

| Decision ID | Related Document | Consolidated Design Treatment | Remaining Concern |
|---|---|---|---|
| DMD-001 | PC-SD-036 | Party with Customer and Owner business roles | Contact normalization |
| DMD-002 | PC-SD-037 | Dedicated AgentAssignment | Assignment context enforcement |
| DMD-003 | PC-SD-038 | FollowUpActivity with explicit context associations | Multiple related contexts |
| DMD-004 | PC-SD-039 | Central AuditEvent | Polymorphic reference integrity |
| DMD-005 | PC-SD-040 | DocumentReference and DocumentAssociation | Typed associations |
| DMD-006 | PC-SD-041 | Opportunity-originated Transaction | Transaction cardinality |
| DMD-007 | PC-SD-042 | Historical OwnerProperty association | Ownership periods and multiple owners |
| DMD-008 | PC-SD-046 | Separate StatusHistory | Entity-specific history scope |
| DMD-009 | PC-SD-043 | User and AgentProfile separated | Party relationship and lifecycle |
| DMD-010 | PC-SD-044 | CustomerPreference separate from SearchCriteria | Multiple active preferences |
| DMD-011 | PC-SD-045 | Common audit attributes | Nullability and system actors |
| DMD-012 | PC-SD-047 | Dedicated SiteVisitParticipant | Participants without Party identity |
| DMD-013 | PC-SD-048 | Multiple Offers under Negotiation | Acceptance and transaction linkage |

All dispositions remain proposed pending validation.

## 13. Outstanding Modelling Decisions

The following items require resolution before the model can be considered stable.

| Issue ID | Outstanding Issue | Priority |
|---|---|---|
| LDM-001 | Confirm whether polymorphic associations should be replaced with typed association tables | High |
| LDM-002 | Define the final FollowUpActivity association pattern | High |
| LDM-003 | Confirm User, Party and AgentProfile relationships | High |
| LDM-004 | Define participant identity handling for SiteVisitParticipant | Medium |
| LDM-005 | Confirm whether Opportunity may generate multiple Transactions | High |
| LDM-006 | Confirm the accepted Offer linkage and uniqueness constraints | High |
| LDM-007 | Confirm the complete status history entity coverage | High |
| LDM-008 | Define the ownership share and multiple-owner representation, if required | Medium |
| LDM-009 | Reconcile multi-value search and customer preference attributes | Medium |
| LDM-010 | Align all entity attributes with the existing Data Dictionary | High |

## 14. Impact on Downstream Design Artefacts

| Document | Required Update |
|---|---|
| PC-SD-005 – Entity Relationship Diagram | Produce consolidated relationships from this logical model |
| PC-SD-006 – Data Dictionary | Align fields, identifiers, nullability and foreign keys |
| PC-SD-007 – Database Constraints and Integrity Design | Define enforcement rules |
| PC-SD-008 – Physical Database Schema | Align physical structures with the validated logical model |
| PC-SD-009 – Database Design Consistency Review | Record resolved and unresolved issues |
| PC-SD-029 – UI-to-Data Mapping Register | Reconcile screen fields with final entities |
| PC-SD-034 – Requirements-to-Screen Traceability Matrix | Align data requirements and screens |

## 15. Validation Approach

The logical data model should be validated through:

1. Entity responsibility review.
2. Relationship cardinality review.
3. Business scenario walkthroughs.
4. Duplicate and shared identity assessment.
5. Historical data scenario review.
6. Data integrity assessment.
7. Requirements traceability review.
8. Technical feasibility review.

The review must cover representative scenarios including:

- A customer who is also a property owner.
- One property with multiple ownership associations.
- An enquiry converted into a lead and opportunity.
- An agent reassignment.
- A follow-up involving a customer and opportunity.
- A property search based on saved preferences.
- A site visit involving multiple participants.
- Multiple offers and counteroffers.
- An accepted offer progressing into transaction tracking.
- A status change with corresponding history and audit records.

No validation or stakeholder approval is claimed until supporting evidence is obtained.

## 16. Readiness Assessment

| Assessment Area | Current Assessment |
|---|---|
| Business entity coverage | Consolidated proposed model |
| Identity structure | Proposed |
| Relationship definitions | Proposed, with open cardinality questions |
| Historical data strategy | Proposed |
| Audit strategy | Proposed |
| Referential integrity | Requires detailed constraints design |
| Field-level completeness | Pending data dictionary reconciliation |
| Physical database alignment | Pending |
| Requirements traceability | Pending detailed reconciliation |
| Formal approval | Not obtained |

**Overall status: Consolidated logical model drafted – Pending detailed validation and downstream reconciliation.**

## 17. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 23 January 2027 | Initial logical data model and entity catalogue | Superseded |
| 2.0 | 10 March 2027 | Consolidated model incorporating relationship decision proposals DMD-001 to DMD-013 | Draft – For Design Review and Validation |

**End of Document**
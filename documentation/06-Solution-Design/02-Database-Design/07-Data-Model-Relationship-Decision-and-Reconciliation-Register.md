# Data Model Relationship Decision and Reconciliation Register

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-035 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Database Design Reconciliation and Decision Register |
| Prepared By | Business Analyst |
| Version | 1.0 |
| Date | 23 February 2027 |
| Status | Draft – For Design Review and Validation |
| Related Documents | PC-SD-003 to PC-SD-009 |

---

## 1. Purpose

This document establishes a consolidated register of unresolved data model relationship decisions identified during the PropConnect solution design activities.

The project has already produced the following database design artefacts:

- Data architecture and database design strategy.
- Logical data model and entity catalogue.
- Entity Relationship Diagram.
- Data dictionary and field-level specifications.
- Database constraints, indexing and data integrity design.
- Physical database schema.
- Database design consistency review and reconciliation.

Although these artefacts provide a substantial foundation, several relationship and structural decisions require further reconciliation.

The purpose of this document is to:

1. Consolidate unresolved database design decisions.
2. Identify the affected entities and relationships.
3. Document the business and technical considerations for each decision.
4. Establish proposed resolution directions.
5. Identify the artefacts that must be updated after a decision.
6. Maintain traceability between the logical and physical database designs.
7. Prevent inconsistent database structures from progressing into implementation.

This document is a decision and reconciliation register. It does not claim that the proposed resolutions have been technically validated or formally approved.

## 2. Database Design Artefacts in Scope

| Document ID | Document Name | Role in Reconciliation |
|---|---|---|
| PC-SD-003 | Data Architecture and Database Design Strategy | Defines data architecture principles |
| PC-SD-004 | Logical Data Model and Entity Catalogue | Defines logical entities and relationships |
| PC-SD-005 | Entity Relationship Diagram | Visual representation of entity relationships |
| PC-SD-006 | Data Dictionary and Field-Level Specifications | Defines attributes, data types and field meaning |
| PC-SD-007 | Database Constraints, Indexing and Data Integrity Design | Defines integrity and database constraints |
| PC-SD-008 | Physical Database Schema Design | Defines proposed physical tables and columns |
| PC-SD-009 | Database Design Consistency Review and Reconciliation | Records earlier consistency findings |
| PC-SD-029 | UI-to-Data Mapping Register | Connects interface fields with data entities |
| PC-SD-031 | Business Workflow Status and Transition Matrix | Defines proposed workflow state changes |

## 3. Data Model Reconciliation Principles

The following principles should guide all relationship decisions.

### 3.1 Business Meaning First

Every entity and relationship must represent a clearly understood business concept.

The database structure should not be determined only by screen layouts or programming convenience.

### 3.2 Consistent Entity Definitions

An entity must have a consistent meaning across:

- Logical data model.
- ERD.
- Data dictionary.
- Physical database schema.
- Application interfaces.
- Reporting definitions.

### 3.3 Referential Integrity

Relationships between records must be supported by appropriate primary keys, foreign keys, and integrity controls.

Where a relationship is optional, its optionality must be explicitly documented.

### 3.4 Historical Data Preservation

Business-critical changes, such as ownership associations, agent assignments, status transitions, and negotiation offers, should be traceable where required.

Overwriting current values must not unintentionally destroy required business history.

### 3.5 Controlled Scope

The database must support the agreed initial PropConnect scope.

It should not introduce unsupported capabilities such as property title verification, payment processing, legal agreement management, or AI-based recommendations.

### 3.6 Logical and Physical Separation

The logical model should describe business entities and relationships independently of a particular database implementation.

The physical schema should implement the approved logical design using the selected database technology and its capabilities.

PostgreSQL remains a candidate in the existing design and is not treated as a final technology decision by this document.

## 4. Consolidated Relationship Decision Register

The following decisions consolidate the key unresolved items previously identified in PC-SD-009.

| Decision ID | Subject | Primary Entities | Priority | Current Status |
|---|---|---|---|---|
| DMD-001 | Shared Customer and Owner identity | Customer, Owner, Party/Person | High | Open |
| DMD-002 | Agent assignment relationships | User, AgentProfile, AgentAssignment | High | Open |
| DMD-003 | Follow-up activity association | FollowUpActivity and business records | High | Open |
| DMD-004 | Audit event relationship strategy | AuditEvent and business records | High | Open |
| DMD-005 | Document reference relationship strategy | DocumentReference and business records | High | Open |
| DMD-006 | Opportunity and Transaction cardinality | Opportunity, Offer, Transaction | High | Open |
| DMD-007 | Property ownership history | Property, Owner, OwnerProperty | High | Open |
| DMD-008 | Business status history | Business entities and status history | High | Open |
| DMD-009 | Agent profile cardinality | User, AgentProfile | Medium | Open |
| DMD-010 | Customer preferences and search criteria | CustomerPreference, SearchCriteria | Medium | Open |
| DMD-011 | Common audit attributes | Core business entities | Medium | Open |
| DMD-012 | Site visit participant relationships | SiteVisit, SiteVisitParticipant, Customer, User | High | Open |
| DMD-013 | Negotiation and offer relationships | Negotiation, Offer, Opportunity | High | Open |

The detailed decision records below establish the analysis required for each item.

## 5. Detailed Relationship Decision Records

### 5.1 DMD-001 – Shared Customer and Owner Identity

**Affected entities:** Customer, Owner, Party/Person.

**Problem statement:**

A person may participate in more than one business capacity. For example, an individual may be a property owner and also a prospective buyer or tenant.

The design must avoid unnecessary duplicate identity records while preserving the distinct business information associated with each role.

**Options for consideration:**

| Option | Description | Consideration |
|---|---|---|
| A | Maintain separate Customer and Owner identity records | Simpler initial structure, but may duplicate personal details |
| B | Introduce a shared Party/Person entity with Customer and Owner role-specific records | Supports shared identity and multiple business roles, but introduces additional relationships |
| C | Maintain one common person record with role attributes | May simplify identity storage but can become difficult to extend as roles and relationships grow |

**Proposed direction:** Evaluate Option B as the preferred logical design candidate.

A shared identity entity would hold common personal information, while Customer and Owner records would hold role-specific business information.

**Questions to resolve:**

- Can one individual have both Customer and Owner roles?
- Can one organization be represented as an owner or business customer?
- How should duplicate identity records be detected?
- How should records be merged without losing historical relationships?

**Affected artefacts:** PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-007 and PC-SD-008.

**Decision status:** Open – business and data design validation required.

### 5.2 DMD-002 – Agent Assignment Relationships

**Affected entities:** User, AgentProfile, AgentAssignment, Enquiry, Lead, Opportunity.

**Problem statement:**

The agent assignment design must clearly identify the assigned agent, assigning user, associated business record, assignment date, assignment status, and reassignment history.

**Proposed direction:**

Use AgentAssignment as a dedicated relationship entity rather than storing only a single agent reference on each business record.

The relationship should support:

- Assignment to an agent.
- Assignment by an authorized user.
- Assignment date and time.
- Assignment status.
- Reassignment history.
- Relevant business record association.

The exact relationship structure must be confirmed against the supported assignment scope.

**Questions to resolve:**

- Which business record types can receive agent assignments?
- Can a record have multiple simultaneous agents?
- Is one assignment considered primary?
- How are previous assignments retained?
- Can an assignment be cancelled or ended independently of the business record?

**Affected artefacts:** PC-SD-004 to PC-SD-008 and PC-SD-018.

**Decision status:** Open – relationship and cardinality validation required.

### 5.3 DMD-003 – Follow-up Activity Association

**Affected entities:** FollowUpActivity, Customer, Enquiry, Lead, Opportunity, AgentAssignment.

**Problem statement:**

Follow-up activities may relate to different business records.

The database must provide a consistent way to identify the record being followed up without creating unclear or invalid references.

**Options for consideration:**

| Option | Description | Consideration |
|---|---|---|
| A | Multiple nullable foreign keys in FollowUpActivity | Relationally explicit but requires controls to prevent conflicting references |
| B | Shared business activity or interaction parent entity | More structured but introduces additional entities and relationships |
| C | Generic entity type and record identifier | Flexible but does not provide conventional foreign key enforcement for each target entity |

**Proposed direction:** Evaluate a structured relationship approach before accepting a generic polymorphic reference.

The selected approach must support referential integrity and reliable retrieval of follow-up history.

**Required controls:**

- Every follow-up must have a valid business association.
- The activity owner or assigned agent must be identifiable.
- Completion and cancellation must retain the activity record.
- Overdue activities must be identifiable from the due date and current status.
- Historical activity records must remain accessible according to permissions.

**Affected artefacts:** PC-SD-004 to PC-SD-008 and PC-SD-019.

**Decision status:** Open.

### 5.4 DMD-004 – Audit Event Relationship Strategy

**Affected entities:** AuditEvent and audited business entities.

**Problem statement:**

AuditEvent must identify which business record was affected, what action occurred, who performed it, and when it occurred.

A generic entity reference can provide flexibility but may weaken referential integrity if implemented as an entity type and arbitrary record identifier.

**Proposed direction:**

Evaluate the audit requirements before selecting between:

- Entity-specific audit relationships.
- A common auditable parent structure.
- A generic reference model with application-level validation and documented integrity controls.

The design must support traceability of significant business actions and administrative changes.

**Minimum audit information to evaluate:**

- Audit event identifier.
- Actor user identifier.
- Action type.
- Target entity type.
- Target record reference.
- Event timestamp.
- Relevant change information.
- Correlation or request reference where technically appropriate.

Audit data must not expose sensitive information unnecessarily.

**Affected artefacts:** PC-SD-004 to PC-SD-008 and PC-SD-025.

**Decision status:** Open.

### 5.5 DMD-005 – Document Reference Relationship Strategy

**Affected entities:** DocumentReference and relevant business records.

**Problem statement:**

The application may need to reference documents associated with properties, owners, customers, site visits, negotiations, or transactions.

The design must distinguish between a document reference and a document management or legal verification service.

**Proposed direction:**

Evaluate a controlled document association model that supports:

- Document metadata.
- Document category.
- Storage reference.
- Uploading user.
- Upload date.
- Associated business record.
- Access restrictions.
- Availability and deletion state, where applicable.

The initial scope must not imply legal validation, title verification, e-signature, or legal document processing.

**Affected artefacts:** PC-SD-004 to PC-SD-008 and the relevant UI screen specifications.

**Decision status:** Open.

### 5.6 DMD-006 – Opportunity and Transaction Cardinality

**Affected entities:** Opportunity, Offer, Transaction.

**Problem statement:**

The relationship between an opportunity and a transaction must reflect the actual business lifecycle.

An opportunity may involve several properties or offers, while transaction creation should follow the applicable accepted-offer business rule.

**Proposed direction:**

Model the transaction initiation relationship explicitly and ensure that the database prevents invalid or unintended transaction duplication.

The design must distinguish:

- Opportunity progression.
- Negotiation activity.
- Offer creation and history.
- Offer acceptance.
- Transaction initiation.
- Transaction operational closure.

Acceptance of an offer must not automatically imply legal completion.

**Questions to resolve:**

- Can one opportunity produce more than one transaction over time?
- Can an accepted offer be replaced or withdrawn?
- Can multiple offers be accepted for the same opportunity?
- What prevents duplicate active transactions?
- What happens when a transaction is cancelled?

**Affected artefacts:** PC-SD-004 to PC-SD-008, PC-SD-022 and PC-SD-023.

**Decision status:** Open – high-priority business lifecycle decision.

### 5.7 DMD-007 – Property Ownership History

**Affected entities:** Property, Owner, OwnerProperty.

**Problem statement:**

A property may have different owner associations over time.

The model must distinguish current ownership associations from historical records.

**Proposed direction:**

Evaluate OwnerProperty as a relationship entity with effective dates and an appropriate association status.

The design should support:

- Property-to-owner association.
- Association start date.
- Association end date where applicable.
- Current or historical association classification.
- Source or notes where required.
- Auditability of association changes.

The application records business-provided ownership information; it does not independently verify legal title.

**Affected artefacts:** PC-SD-004 to PC-SD-008 and PC-SD-014.

**Decision status:** Open.

### 5.8 DMD-008 – Business Status History

**Affected entities:** Enquiry, Lead, Opportunity, Property, AgentAssignment, FollowUpActivity, SiteVisit, Negotiation, Transaction and User.

**Problem statement:**

Current status fields alone may not provide enough information to reconstruct the progression of a business record.

The design must determine which status changes require historical retention.

**Proposed direction:**

Evaluate a consistent status history approach for business entities where status progression is operationally important.

The history model should consider:

- Entity and record reference.
- Previous status.
- New status.
- Changed by.
- Change timestamp.
- Reason or comment where required.
- Related workflow action.

The final relationship structure must be compatible with the database integrity strategy.

**Affected artefacts:** PC-SD-004 to PC-SD-008 and PC-SD-031.

**Decision status:** Open.

### 5.9 DMD-009 – Agent Profile Cardinality

**Affected entities:** User, AgentProfile.

**Problem statement:**

The design must clarify whether every agent profile corresponds to exactly one application user and whether a user can have more than one agent profile.

**Proposed direction:**

Evaluate a one-to-one relationship between User and AgentProfile for the initial scope.

The design should distinguish application identity from agent-specific operational information.

**Affected artefacts:** PC-SD-004 to PC-SD-008 and PC-SD-018.

**Decision status:** Open.

### 5.10 DMD-010 – Customer Preferences and Search Criteria

**Affected entities:** CustomerPreference, SearchCriteria, PropertyMatch.

**Problem statement:**

Customer preferences describe ongoing property requirements, whereas search criteria may represent a particular search activity or search request.

Combining both concepts may result in loss of historical search context or unnecessary duplication.

**Proposed direction:**

Maintain a conceptual distinction between:

- Persistent customer preferences.
- Individual search criteria.
- Generated or manually identified property matches.

Define how current preferences may be used to initialize a new search without overwriting previous search activity.

**Affected artefacts:** PC-SD-004 to PC-SD-008 and PC-SD-020.

**Decision status:** Open.

### 5.11 DMD-011 – Common Audit Attributes

**Affected entities:** Core business entities.

**Problem statement:**

The data dictionary and physical schema must use a consistent approach for common creation and modification attributes.

**Proposed direction:**

Define a standard set of applicable audit attributes, subject to entity-specific requirements.

Potential attributes include:

- CreatedAt.
- CreatedBy.
- UpdatedAt.
- UpdatedBy.
- RecordStatus or IsActive, where appropriate.

These fields should not be added mechanically to every table. Their applicability must be determined by entity purpose and lifecycle.

**Affected artefacts:** PC-SD-004, PC-SD-006, PC-SD-007 and PC-SD-008.

**Decision status:** Open.

### 5.12 DMD-012 – Site Visit Participant Relationships

**Affected entities:** SiteVisit, SiteVisitParticipant, Customer, User.

**Problem statement:**

A site visit may involve one or more customers and agents.

The design must clarify how participants are associated with a visit and how participant roles are represented.

**Proposed direction:**

Evaluate SiteVisitParticipant as a relationship entity connecting a site visit with its participants.

The design should support:

- Participant identity.
- Participant role.
- Attendance or participation status.
- Relevant notes.
- Participant-specific history where required.

The relationship should prevent duplicate participant associations for the same visit where they are not permitted.

**Affected artefacts:** PC-SD-004 to PC-SD-008 and PC-SD-021.

**Decision status:** Open.

### 5.13 DMD-013 – Negotiation and Offer Relationships

**Affected entities:** Negotiation, Offer, Opportunity, Customer, Owner.

**Problem statement:**

The model must distinguish negotiation records from individual offers and counteroffers.

A negotiation may involve several offer exchanges. The design should preserve each offer rather than overwriting the previous value.

**Proposed direction:**

Evaluate Offer as a separate entity associated with a negotiation and the relevant opportunity.

The relationship model should support:

- Offer amount.
- Offer date.
- Offer creator.
- Offer direction or submitting party.
- Offer status.
- Counteroffer relationship or sequence.
- Acceptance, rejection or withdrawal.
- Historical preservation.

The model must also establish how the negotiating parties are represented without duplicating identity information.

**Affected artefacts:** PC-SD-004 to PC-SD-008 and PC-SD-022.

**Decision status:** Open.

## 6. Decision Assessment Criteria

Each decision must be evaluated using the following criteria.

| Criterion | Assessment Question |
|---|---|
| Business Fit | Does the relationship represent the actual business concept? |
| Data Integrity | Can invalid or inconsistent references be prevented? |
| Historical Traceability | Can relevant past changes be reconstructed? |
| Simplicity | Is the model understandable and maintainable? |
| Scalability | Can the model support expected future business growth? |
| Reporting | Can the required reports be generated reliably? |
| Security | Can access be controlled at the appropriate record level? |
| Implementation Complexity | Is the design practical to implement and test? |
| Scope Alignment | Does the model remain within the agreed project scope? |

A decision should not be selected solely because it is the easiest option to implement.

## 7. Artefact Reconciliation Matrix

Once a relationship decision is resolved, every affected design artefact must be checked and updated.

| Decision Area | Logical Model | ERD | Data Dictionary | Constraints | Physical Schema | UI-to-Data Mapping |
|---|---|---|---|---|---|---|
| Shared Customer and Owner identity | Required | Required | Required | Required | Required | Required |
| Agent assignment | Required | Required | Required | Required | Required | Required |
| Follow-up association | Required | Required | Required | Required | Required | Required |
| Audit event relationships | Required | Required | Required | Required | Required | As applicable |
| Document references | Required | Required | Required | Required | Required | Required |
| Opportunity and Transaction | Required | Required | Required | Required | Required | Required |
| Ownership history | Required | Required | Required | Required | Required | Required |
| Status history | Required | Required | Required | Required | Required | As applicable |
| Agent profile cardinality | Required | Required | Required | Required | Required | As applicable |
| Preferences and search criteria | Required | Required | Required | Required | Required | Required |
| Common audit attributes | As applicable | As applicable | Required | Required | Required | As applicable |
| Site visit participants | Required | Required | Required | Required | Required | Required |
| Negotiation and offers | Required | Required | Required | Required | Required | Required |

The reconciliation must be completed across all affected artefacts rather than updating only the ERD.

## 8. Decision Record Template

Every decision must be recorded using the following structure.

| Attribute | Description |
|---|---|
| Decision ID | Unique DMD identifier |
| Decision Subject | Business or data model topic |
| Problem Statement | Issue requiring resolution |
| Options Considered | Viable alternatives |
| Recommended Option | Proposed solution |
| Business Rationale | Why the option fits the business |
| Technical Rationale | Data integrity and implementation considerations |
| Affected Entities | Entities and relationships affected |
| Affected Documents | Artefacts requiring updates |
| Decision Owner | Person or role responsible for the decision |
| Review Participants | Relevant reviewers |
| Decision Date | Date of documented decision |
| Decision Status | Open, Proposed, Validated, Approved, Rejected or Deferred |
| Change Reference | Related change or issue reference |

An item must not be marked Approved without the relevant review and authorization.

## 9. Reconciliation Workflow

The recommended reconciliation sequence is:

1. Review the relevant business process and requirements.
2. Confirm the business meaning of the affected entities.
3. Review the existing logical relationship.
4. Identify alternative relationship structures.
5. Assess the alternatives using the decision criteria.
6. Record the proposed resolution.
7. Review the proposal with the appropriate business and technical stakeholders.
8. Update the logical model and ERD.
9. Update the data dictionary.
10. Update database constraints and physical schema.
11. Review affected screen-to-data mappings.
12. Perform a consistency check across all affected documents.
13. Record the decision outcome and change history.

## 10. Current Reconciliation Position

The project has identified 13 principal relationship decision areas for detailed review.

Their current status is Open because the proposed directions in this register have not yet been validated against the complete source artefacts or confirmed by the relevant decision-makers.

The most important dependencies for the next design activities are:

- Shared identity structure.
- Opportunity, offer and transaction relationships.
- Follow-up and audit reference strategy.
- Ownership and status history.
- Site visit participant relationships.
- Negotiation and offer history.

These decisions should be prioritized because they affect multiple business modules, data relationships, and user interactions.

## 11. Exit Criteria

The data model relationship reconciliation activity may be considered ready for baseline review when:

- All 13 decision areas have documented outcomes.
- Business meaning and relationship cardinality are clear.
- Required historical data is accounted for.
- Referential integrity requirements are documented.
- The logical model and ERD agree.
- Data dictionary attributes agree with the model.
- Database constraints reflect the approved relationships.
- Physical schema reflects the logical design.
- UI-to-data mappings reflect the revised entities and attributes.
- Outstanding issues have owners and documented dispositions.
- Relevant design decisions have been reviewed through the project's governance process.

## 12. Overall Recommendation

The current database design should remain under controlled refinement until the identified relationship decisions are resolved.

The recommended approach is to prioritize decisions that affect multiple functional modules, especially shared identity, assignment history, follow-up relationships, negotiation and offer structures, and transaction initiation.

Once the decisions have been validated, the affected database documents should be updated together and subjected to a consolidated consistency review.

**Current status: Relationship decision register established; data model reconciliation remains in progress.**

## 13. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 23 February 2027 | Initial consolidated data model relationship decision and reconciliation register | Draft – For Design Review and Validation |

**End of Document**
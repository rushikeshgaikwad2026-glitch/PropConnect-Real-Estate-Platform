# Consolidated Data Model Relationship Reconciliation and Decision Register

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-049 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Data Model Reconciliation and Decision Control |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Date | 9 March 2027 |
| Status | Draft – For Design Review and Validation |
| Related Documents | PC-SD-004 to PC-SD-009, PC-SD-035 to PC-SD-048 |

---

## 1. Purpose

This document consolidates the 13 data model relationship decisions identified during the database design consistency review.

Individual design proposals have been documented for the major relationship issues. However, those proposals must be evaluated together to ensure that they form a consistent logical data model.

This document establishes:

- A consolidated decision register.
- Proposed dispositions for all 13 decisions.
- Dependencies between decisions.
- Cross-document consistency requirements.
- Outstanding design questions.
- A controlled sequence for updating the core database design artefacts.

This document does not declare the data model formally approved or implementation-ready.

## 2. Background

PC-SD-009 identified relationship, identity, history and referential integrity concerns across the logical and physical database designs.

PC-SD-035 consolidated these issues into decisions DMD-001 through DMD-013.

The following documents subsequently provided detailed proposed resolutions:

| Document ID | Design Topic |
|---|---|
| PC-SD-036 | Shared Party Identity and Business Role Data Model |
| PC-SD-037 | Agent Assignment and Reassignment Data Model |
| PC-SD-038 | Follow-up Activity Association Data Model |
| PC-SD-039 | Audit Event and Activity History Data Model |
| PC-SD-040 | Document Reference and Attachment Data Model |
| PC-SD-041 | Opportunity-to-Transaction Relationship Data Model |
| PC-SD-042 | Ownership and Property Ownership History Data Model |
| PC-SD-043 | Agent Profile Cardinality and Lifecycle Data Model |
| PC-SD-044 | Customer Preference and Search Criteria Relationship Data Model |
| PC-SD-045 | Common Audit Attributes and Data Change Strategy |
| PC-SD-046 | Business Entity Status History Data Model |
| PC-SD-047 | Site Visit Participant and Attendance Data Model |
| PC-SD-048 | Negotiation and Offer Relationship Data Model |

The individual proposals are inputs to this consolidated assessment. Their proposed structures must not be treated as independently approved decisions.

## 3. Consolidated Decision Register

| Decision ID | Decision Area | Proposed Direction | Key Dependency | Status |
|---|---|---|---|---|
| DMD-001 | Shared Party Identity | Introduce Party as a common identity record with Customer and Owner as business roles | Owner, Customer and participant relationships | Proposed |
| DMD-002 | Agent Assignment | Use a dedicated AgentAssignment entity with assignment history | Enquiry, Lead and Opportunity relationships | Proposed |
| DMD-003 | Follow-up Association | Associate each follow-up with an explicitly defined business context | Customer, Enquiry, Lead and Opportunity | Proposed |
| DMD-004 | Audit Event | Maintain a centralized AuditEvent entity for material business and security events, with appropriate separation | Common audit attributes and status history | Proposed |
| DMD-005 | Document Reference | Separate document metadata from entity associations | Polymorphic reference integrity and access control | Proposed |
| DMD-006 | Opportunity-to-Transaction | Maintain Opportunity as the originating business context and reference the accepted Offer where applicable | Negotiation and Offer | Proposed |
| DMD-007 | Ownership History | Maintain OwnerProperty as a relationship with historical ownership periods | Party, Owner and Property | Proposed |
| DMD-008 | Status History | Maintain current status on business entities and record qualifying transitions in status history | Workflow matrix and AuditEvent | Proposed |
| DMD-009 | Agent Profile Cardinality | Establish a controlled relationship between User and AgentProfile | User lifecycle and agent access | Proposed |
| DMD-010 | Customer Preference and Search Criteria | Separate persistent customer preferences from search-specific criteria | Customer and property matching | Proposed |
| DMD-011 | Common Audit Attributes | Standardize creation and modification metadata across applicable entities | User references and AuditEvent | Proposed |
| DMD-012 | Site Visit Participants | Retain SiteVisitParticipant as a dedicated association entity | Party and business role identity | Proposed |
| DMD-013 | Negotiation and Offer | Maintain multiple Offer records under Negotiation, preserving counteroffer history | Opportunity and Transaction | Proposed |

All decision statuses remain proposed and pending validation.

## 4. Decision Dependency Analysis

The decisions are interdependent. The following dependencies should be considered before updating the core data model.

| Decision | Depends On | Reason |
|---|---|---|
| DMD-001 | DMD-007, DMD-012, DMD-013 | Shared identity affects ownership, site visit participants and offer submitters |
| DMD-002 | DMD-001, DMD-011 | Agent identity and common record metadata |
| DMD-003 | DMD-001, DMD-011, DMD-008 | Follow-up association, attribution and lifecycle history |
| DMD-004 | DMD-011, DMD-008 | Audit event responsibilities must align with common metadata and status history |
| DMD-005 | DMD-001, DMD-004, DMD-011 | Document ownership, association and audit controls |
| DMD-006 | DMD-013 | Accepted Offer relationship must align with Transaction origin |
| DMD-007 | DMD-001, DMD-011 | Ownership history relies on owner identity and audit conventions |
| DMD-008 | DMD-004, DMD-011 | Status history must align with audit and record metadata |
| DMD-009 | DMD-001, DMD-011 | Agent profile must align with user and identity conventions |
| DMD-010 | DMD-001 | Customer preferences must remain associated with the correct customer identity |
| DMD-011 | DMD-004 | Common metadata must not duplicate detailed audit responsibilities |
| DMD-012 | DMD-001, DMD-004, DMD-008 | Participant identity, audit and attendance history |
| DMD-013 | DMD-001, DMD-006, DMD-008 | Offer identity, transaction linkage and offer status history |

## 5. Cross-Decision Reconciliation Findings

### 5.1 Shared Identity and Role-Specific Relationships

PC-SD-036 proposes Party as a shared identity entity.

The following conventions should be applied:

- Party stores shared identity information.
- Customer represents the customer business role.
- Owner represents the owner business role.
- AgentProfile represents an agent's operational profile.
- Role-specific information remains within the relevant business entity.
- Multiple business roles may belong to the same Party where permitted.

The final model must avoid storing duplicate contact and identity information in multiple business role records without a clear reason.

### 5.2 Ownership and Property Association

PC-SD-042 proposes a historical OwnerProperty association.

This must be reconciled with the OwnerProperty entity already identified in PC-SD-005.

The consolidated model should clarify:

- Whether OwnerProperty represents the current ownership association and its history.
- How ownership start and end dates are represented.
- How multiple owners are associated with one property.
- How previous ownership associations are retained.
- How inactive or ended ownership records are treated.

The system must not present these operational records as legal title verification or ownership certification.

### 5.3 Agent Assignment and Agent Profile

AgentAssignment and AgentProfile have separate responsibilities.

- AgentProfile represents an agent's operational profile.
- AgentAssignment represents responsibility for a business record.
- User represents an application account.

The final model must define whether one User can have zero or one AgentProfile in the initial release and how historical agent assignments remain available when a profile is deactivated.

A deactivated agent profile must not cause historical assignment records to disappear.

### 5.4 Follow-up Association

PC-SD-038 proposes explicit optional references from FollowUpActivity to Customer, Enquiry, Lead and Opportunity.

The exactly-one-reference proposal requires business validation.

A follow-up may relate to a particular opportunity while also involving a customer. The final design must distinguish:

- Primary business context.
- Involved parties.
- Related business records.

The model should not impose an overly restrictive association rule if legitimate operational scenarios require multiple relationships.

### 5.5 Audit Event and Common Audit Attributes

PC-SD-039 and PC-SD-045 must be treated as complementary.

The consolidated convention is:

- Business entities store common creation and modification metadata.
- AuditEvent records qualifying detailed events.
- Security events should be identifiable separately from ordinary business changes.
- AuditEvent must not unnecessarily duplicate sensitive information.
- Common audit fields do not replace historical event records.

The final design must determine how actor references behave when user accounts are disabled or retained only for historical purposes.

### 5.6 Document Reference and Attachment Association

PC-SD-040 proposes separating document metadata from the business records to which documents relate.

The final model must determine whether polymorphic DocumentAssociation references are sufficient or whether typed association tables are necessary for strict referential integrity.

The design must also define:

- Document access control.
- File metadata.
- Storage reference handling.
- Retention and deletion.
- Optional document versioning.

Document storage must not be interpreted as a commitment to legal document verification or electronic signature functionality.

### 5.7 Opportunity and Transaction

PC-SD-041 proposes that Transaction references its originating Opportunity and optionally the accepted Offer.

PC-SD-048 proposes multiple offers under Negotiation.

These proposals must be aligned so that:

- Negotiation belongs to an Opportunity.
- Offer belongs to a Negotiation.
- A counteroffer references the offer it responds to, where applicable.
- An accepted Offer can be linked to a Transaction.
- The Transaction retains its originating Opportunity reference.
- The accepted Offer and Transaction must belong to the same Opportunity context.

A direct NegotiationID on Transaction should not be added unless it provides a justified business or technical benefit.

### 5.8 Status History

PC-SD-046 proposes a dedicated status history capability.

The final model must distinguish:

- Current status on the business entity.
- Historical status transitions.
- Detailed audit events.

The implementation should avoid recording the same event redundantly in multiple structures without a defined purpose.

The exact entities requiring status history must be confirmed against PC-SD-031.

### 5.9 Site Visit Participants

PC-SD-047 proposes a dedicated SiteVisitParticipant entity.

The final model must clarify how participants without an existing Customer, Owner or AgentProfile record are represented.

The preferred direction is to use shared Party identity where available, while defining an approved approach for accompanying persons or other permitted participants who do not have an existing business role.

Attendance status must remain separate from overall SiteVisit status.

### 5.10 Customer Preferences and Search Criteria

The final model should distinguish:

- Persistent CustomerPreference records representing ongoing customer requirements.
- SearchCriteria representing criteria for a particular property search activity.

The two concepts may share attribute definitions, but should not be treated as the same business record.

The final design must clarify how a search can use, override or refine saved customer preferences.

## 6. Consolidated Relationship Conventions

The following conventions are recommended for the updated logical data model.

| Relationship Area | Proposed Convention |
|---|---|
| Party and Customer | One Party may have zero or one Customer role record |
| Party and Owner | One Party may have zero or one Owner role record |
| Party and AgentProfile | Agent identity should align with the shared identity model |
| Property and Owner | Many-to-many through OwnerProperty |
| Opportunity and Negotiation | One Opportunity may have multiple Negotiations |
| Negotiation and Offer | One Negotiation may contain multiple Offers |
| Offer and Counteroffer | A parent Offer may have multiple counteroffers |
| Opportunity and Transaction | One Opportunity may have zero or one Transaction under the proposed initial scope |
| Transaction and Accepted Offer | One accepted Offer may be referenced by no more than one Transaction |
| SiteVisit and Participant | One SiteVisit may have multiple participant associations |
| Follow-up and Business Context | Explicit business context references with validated association rules |
| Business Entity and Status History | One applicable business record may have multiple status history entries |
| Business Entity and AuditEvent | One business record may have multiple audit events |

These cardinalities are proposed directions and must be validated against business scenarios and the final requirements baseline.

## 7. Outstanding Design Risks

| Risk ID | Description | Impact | Proposed Control |
|---|---|---|---|
| DDR-001 | Polymorphic references may bypass database-level foreign key validation | High | Evaluate typed associations or controlled application validation |
| DDR-002 | Shared Party identity may introduce migration complexity | High | Define identity matching and duplicate prevention rules |
| DDR-003 | Follow-up association may be too restrictive | Medium | Validate real operational scenarios |
| DDR-004 | AuditEvent and StatusHistory may duplicate information | Medium | Define event ownership and recording rules |
| DDR-005 | Ownership history may conflict with the existing OwnerProperty structure | High | Consolidate ownership relationship design |
| DDR-006 | AgentProfile cardinality may conflict with user administration | Medium | Define account and profile lifecycle |
| DDR-007 | Offer and Transaction relationships may become inconsistent | High | Validate same-Opportunity constraints |
| DDR-008 | Site visit participants without role records may not fit the identity model | Medium | Define a participant identity approach |
| DDR-009 | Current data dictionary may not match the proposed relationships | High | Reconcile field-level specifications |
| DDR-010 | Physical schema may implement outdated relationships | High | Update the schema only after logical model reconciliation |

## 8. Required Core Data Model Updates

The following artefacts must be updated after the consolidated decisions are validated.

| Artefact | Required Outcome |
|---|---|
| PC-SD-004 – Logical Data Model and Entity Catalogue | One consolidated entity and relationship definition |
| PC-SD-005 – ERD | One consistent conceptual and logical relationship model |
| PC-SD-006 – Data Dictionary | Reconciled attributes, identifiers, foreign keys and nullability |
| PC-SD-007 – Database Constraints and Integrity Design | Consistent uniqueness, check, FK and lifecycle rules |
| PC-SD-008 – Physical Database Schema | Physical implementation aligned with validated logical design |
| PC-SD-009 – Database Design Consistency Review | Updated issue disposition and readiness assessment |
| PC-SD-035 – Data Model Relationship Decision Register | Final decision status and rationale |

The individual documents PC-SD-036 to PC-SD-048 should remain as design rationale and supporting decision records.

They should not be treated as replacements for the consolidated core artefacts.

## 9. Recommended Reconciliation Sequence

The following sequence is proposed to avoid reworking the same design artefacts repeatedly.

| Sequence | Activity | Expected Output |
|---|---|---|
| 1 | Validate all 13 proposed relationship decisions | Consolidated decision dispositions |
| 2 | Reconcile shared identity and role relationships | Final Party and role model |
| 3 | Reconcile ownership, assignment and follow-up relationships | Consistent operational associations |
| 4 | Reconcile Negotiation, Offer and Transaction relationships | Consistent opportunity lifecycle model |
| 5 | Reconcile audit, status history and common metadata | Consistent history and audit strategy |
| 6 | Reconcile document and participant associations | Consistent supporting entity relationships |
| 7 | Update logical entity catalogue | PC-SD-004 revised |
| 8 | Update ERD | PC-SD-005 revised |
| 9 | Update data dictionary | PC-SD-006 revised |
| 10 | Update constraints and integrity design | PC-SD-007 revised |
| 11 | Update physical schema | PC-SD-008 revised |
| 12 | Perform consolidated consistency review | PC-SD-009 revised |

## 10. Decision Approval and Validation Control

Each decision must move through a controlled status lifecycle.

| Status | Meaning |
|---|---|
| Identified | Issue has been recorded |
| Proposed | A design direction has been documented |
| Under Review | Business or technical review is in progress |
| Validated | Relevant review evidence supports the decision |
| Approved | Authorized decision-maker has formally approved the direction |
| Superseded | A later decision replaces the earlier direction |
| Deferred | Decision is postponed |

The current status of all 13 decisions remains Proposed.

A document being created or saved does not constitute stakeholder approval.

Validation evidence, reviewer details, decision date and any resulting changes must be recorded when actual review takes place.

## 11. Proposed Business Rules and Design Controls

| Control ID | Proposed Control |
|---|---|
| DDR-CTL-001 | All 13 relationship decisions must be reconciled against one consolidated logical model. |
| DDR-CTL-002 | Duplicate identity information must be minimized through shared Party identity. |
| DDR-CTL-003 | Historical business associations must not be removed through routine updates. |
| DDR-CTL-004 | All relationship cardinalities must be supported by defined business scenarios. |
| DDR-CTL-005 | Polymorphic relationships must have documented referential integrity controls. |
| DDR-CTL-006 | Business status history and detailed audit history must have distinct responsibilities. |
| DDR-CTL-007 | Offer and Transaction relationships must preserve originating Opportunity context. |
| DDR-CTL-008 | Physical schema changes must follow logical model reconciliation. |
| DDR-CTL-009 | Model-specific proposed rules must be reconciled with PC-RA-005. |
| DDR-CTL-010 | Unvalidated design decisions must remain explicitly marked as proposed. |

## 12. Open Questions Requiring Resolution

| Question ID | Question | Priority |
|---|---|---|
| Q-001 | Should polymorphic associations be replaced with typed association tables where feasible? | High |
| Q-002 | Can one follow-up relate to multiple business contexts? | High |
| Q-003 | What is the final AgentProfile-to-User cardinality? | Medium |
| Q-004 | How are accompanying site visit participants without Party records represented? | Medium |
| Q-005 | Which entities require dedicated status history? | High |
| Q-006 | Which document association types are required in the initial release? | Medium |
| Q-007 | Can one Opportunity generate more than one Transaction under any permitted scenario? | High |
| Q-008 | Which entities require IsActive in addition to business status? | Medium |
| Q-009 | What is the approved retention strategy for audit and historical records? | High |
| Q-010 | Which proposed model-specific rules should become authoritative BRL entries? | High |

## 13. Recommendation

Use PC-SD-049 as the controlling consolidation document for the 13 relationship decisions.

Do not make isolated physical database changes based only on the individual proposal documents.

The next design activity should be a consolidated update of the logical data model and entity catalogue, followed by the ERD, data dictionary, constraints and physical schema.

This sequence will reduce inconsistency and create a defensible chain from business requirements to logical and physical database design.

**Overall status: Consolidation framework established – Pending validation and formal decision approval.**

## 14. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 9 March 2027 | Initial consolidated data model relationship reconciliation and decision register | Draft – For Design Review and Validation |

**End of Document**
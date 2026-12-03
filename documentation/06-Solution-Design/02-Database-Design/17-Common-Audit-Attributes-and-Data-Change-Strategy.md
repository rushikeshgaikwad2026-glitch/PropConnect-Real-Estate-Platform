# Common Audit Attributes and Data Change Strategy

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-045 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Data Architecture and Database Design Specification |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Date | 5 March 2027 |
| Status | Draft – For Design Review and Validation |
| Related Decision | DMD-011 – Common Audit Attributes and Data Change Strategy |
| Related Documents | PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-007, PC-SD-008, PC-SD-009, PC-SD-030, PC-SD-035, PC-SD-039 |

---

## 1. Purpose

This document defines a proposed common audit attribute standard and data change strategy for PropConnect.

The design aims to establish consistent record creation, update, and lifecycle tracking across business entities.

It also clarifies the distinction between:

- Common audit attributes stored on business records.
- Detailed business change history.
- Security and authentication events.
- Operational activity records.

The objective is to provide consistent accountability and traceability without duplicating the responsibilities of the centralized AuditEvent model defined in PC-SD-039.

## 2. Business Context

PropConnect manages operational information across multiple business domains, including:

- Properties and owners.
- Customers and enquiries.
- Leads and opportunities.
- Agent assignments.
- Follow-up activities.
- Site visits.
- Negotiations and offers.
- Transactions.
- User administration.

Users may create, update, deactivate, or otherwise change these records during normal business operations.

Without a common audit convention, individual entities may use inconsistent field names, timestamps, or user references.

A common standard supports:

1. Consistent record lifecycle management.
2. Identification of record creators and modifiers.
3. Reliable operational accountability.
4. Better integration with audit history.
5. Easier reporting and troubleshooting.
6. Consistent data dictionary and physical schema design.

## 3. Design Objectives

The proposed design should:

1. Define common audit attributes.
2. Standardize creation and modification metadata.
3. Distinguish record status from deletion.
4. Preserve detailed changes through AuditEvent.
5. Avoid unnecessary duplication of audit information.
6. Support traceability across business entities.
7. Define controls for system-generated and user-generated changes.
8. Support consistent database implementation.
9. Protect sensitive information in audit records.
10. Align with application authorization and retention requirements.

## 4. Audit Design Principles

| Principle | Description |
|---|---|
| Consistency | Common fields should use standardized names and types |
| Accountability | User-initiated changes should identify the responsible user |
| Traceability | Important changes should be recorded in AuditEvent |
| Data Integrity | Audit references must remain meaningful |
| Separation of Concerns | Record metadata and detailed event history have different responsibilities |
| Security | Audit records must be protected from unauthorized modification |
| Data Minimization | Audit records should not unnecessarily copy sensitive information |
| Historical Preservation | Important business history should not be lost through routine updates |

## 5. Proposed Common Audit Attributes

The following fields are proposed as the standard for applicable business entities.

| Attribute | Suggested Data Type | Purpose |
|---|---|---|
| CreatedAt | Timestamp with time zone | Date and time the record was created |
| CreatedByUserID | UUID, nullable where system-generated | User responsible for creating the record |
| UpdatedAt | Timestamp with time zone | Date and time of the latest update |
| UpdatedByUserID | UUID, nullable where system-generated | User responsible for the latest update |
| IsActive | Boolean, where applicable | Indicates whether the record is operationally active |

The final implementation must use consistent naming, data types, nullability and foreign key behaviour.

### 5.1 CreatedAt

CreatedAt identifies when the record was initially created.

Proposed behaviour:

- Populated automatically during record creation.
- Stored using a consistent timestamp convention.
- Must not be changed during normal updates.
- Must be retained when the record is deactivated.

### 5.2 CreatedByUserID

CreatedByUserID identifies the application user responsible for creating the record.

Proposed behaviour:

- Populated from the authenticated user context when available.
- May be null for approved system-generated or imported records.
- Must not be changed during ordinary record updates.
- System-generated creation should be distinguishable through an appropriate event or source reference.

### 5.3 UpdatedAt

UpdatedAt identifies when a record was last modified.

Proposed behaviour:

- Updated whenever a material record change occurs.
- Maintained by a trusted application or database mechanism.
- Uses a consistent timestamp convention.
- Must not be manually altered by ordinary users.

### 5.4 UpdatedByUserID

UpdatedByUserID identifies the user responsible for the latest modification.

Proposed behaviour:

- Updated when an authenticated user makes a qualifying change.
- May be null where an approved automated process makes the change.
- Must not be treated as a substitute for detailed AuditEvent history.

### 5.5 IsActive

IsActive may be used for entities where an active/inactive lifecycle is appropriate.

It should not replace a business-specific status field.

For example:

- Property may have PropertyStatus.
- Customer may have CustomerStatus.
- User may have AccountStatus.
- AgentProfile may have AgentStatus.

The design should avoid adding IsActive mechanically where it duplicates or conflicts with an existing lifecycle model.

## 6. Applicability by Entity

| Entity Group | CreatedAt / CreatedBy | UpdatedAt / UpdatedBy | IsActive |
|---|---|---|---|
| Property | Applicable | Applicable | Subject to PropertyStatus design |
| Owner | Applicable | Applicable | Subject to OwnerStatus design |
| Customer | Applicable | Applicable | Subject to CustomerStatus design |
| Enquiry | Applicable | Applicable | Use business status where appropriate |
| Lead | Applicable | Applicable | Use business status where appropriate |
| Opportunity | Applicable | Applicable | Use business status where appropriate |
| AgentProfile | Applicable | Applicable | Subject to AgentStatus design |
| AgentAssignment | Applicable | Applicable | Prefer assignment lifecycle status |
| FollowUpActivity | Applicable | Applicable | Prefer activity status |
| SiteVisit | Applicable | Applicable | Prefer site visit status |
| Negotiation | Applicable | Applicable | Prefer negotiation status |
| Offer | Applicable | Applicable | Prefer offer status |
| Transaction | Applicable | Applicable | Prefer transaction status |
| TransactionMilestone | Applicable | Applicable | Prefer milestone status |
| User | Applicable | Applicable | Use AccountStatus |
| Role and Permission | Applicable | Applicable | Use approved lifecycle or configuration status |

The table is an applicability proposal. Entity-specific field definitions must be reconciled with PC-SD-006.

## 7. Common Audit Attributes vs AuditEvent

Common audit attributes and AuditEvent serve different purposes.

| Dimension | Common Audit Attributes | AuditEvent |
|---|---|---|
| Purpose | Shows basic record creation and latest update metadata | Captures detailed business change events |
| Storage | Stored on applicable business entities | Centralized event entity |
| History | Does not preserve every previous value | Can preserve relevant before/after information |
| Typical fields | CreatedAt, CreatedByUserID, UpdatedAt, UpdatedByUserID | EventID, EntityType, EntityRecordID, ActorUserID, EventType, OccurredAt |
| Use | Operational record management | Audit investigation and historical traceability |

The latest UpdatedAt value does not provide a complete history of previous changes.

AuditEvent remains the proposed central mechanism for recording material changes.

## 8. Proposed AuditEvent Integration

PC-SD-039 defines the centralized AuditEvent model.

The proposed integration is:

1. A user performs an authorized business operation.
2. The application validates the operation.
3. The business record is created or updated.
4. Common audit attributes are maintained.
5. A corresponding AuditEvent is recorded for events requiring audit history.
6. The business operation and its audit event should be committed consistently.

Where a business operation fails, the application should not leave an audit record falsely indicating that the business change succeeded.

The final implementation should define transaction handling and failure recovery.

## 9. Data Change Categories

The following categories are proposed for consistent change classification.

| Change Category | Description | Example |
|---|---|---|
| Create | New business record created | New property added |
| Update | Existing business information modified | Customer contact details updated |
| Status Change | Business lifecycle status changed | Enquiry moved to Qualified |
| Assignment Change | Responsibility reassigned | Lead assigned to another agent |
| Deactivation | Record made inactive | Agent profile deactivated |
| Reinstatement | Previously inactive record restored | Customer record reactivated |
| Archive | Record moved to an archival state or storage | Historical operational record archived |
| Delete | Record physically removed where legally and operationally permitted | Approved removal of test data |

Not every change category requires the same treatment. Business-critical events should have explicit audit requirements.

## 10. Deactivation and Deletion Strategy

The proposed default is to use business lifecycle statuses or controlled deactivation rather than routine physical deletion of operational records.

Examples:

- An inactive property remains identifiable.
- A deactivated customer remains available for authorized historical reference.
- A completed transaction remains retained according to applicable retention requirements.
- A deactivated agent retains historical assignment information.

Physical deletion must be restricted to approved scenarios and must follow applicable legal, privacy, and data-retention requirements.

The design does not prescribe indefinite retention.

## 11. User and System-Generated Changes

Changes may originate from:

- Authenticated users.
- Approved background processes.
- Administrative operations.
- Data migration activities.
- Controlled integrations, if introduced later.

The system should distinguish the initiating actor and the source of a change.

For system-generated changes, the implementation should use an approved service identity or event-source mechanism rather than inventing a human user attribution.

## 12. Audit Data Protection

Audit information may contain customer, property, financial or operational details.

The design should:

- Restrict access to audit records.
- Prevent ordinary users from altering historical audit events.
- Avoid storing passwords, authentication secrets or tokens.
- Minimize copying personal or financial information into before/after payloads.
- Apply suitable access controls to audit exports.
- Define retention and archival policies.
- Protect audit records against unauthorized deletion.

Where sensitive field values change, the audit strategy should record the fact of change without unnecessarily exposing the underlying sensitive value.

## 13. Proposed Business Rules

| Rule ID | Business Rule |
|---|---|
| DMD-BR-127 | Applicable business entities must follow the approved common audit attribute standard. |
| DMD-BR-128 | CreatedAt must represent the original record creation time. |
| DMD-BR-129 | CreatedByUserID must not be overwritten during ordinary updates. |
| DMD-BR-130 | UpdatedAt must reflect the latest qualifying record update. |
| DMD-BR-131 | UpdatedByUserID must identify the responsible user where a user initiated the change. |
| DMD-BR-132 | System-generated changes must be distinguishable from user-generated changes. |
| DMD-BR-133 | Common audit attributes must not replace detailed AuditEvent history. |
| DMD-BR-134 | Material business changes must follow the approved audit event policy. |
| DMD-BR-135 | Ordinary business operations must not physically delete historical operational records without authorization. |
| DMD-BR-136 | Audit records must be protected from unauthorized modification and deletion. |
| DMD-BR-137 | Audit payloads must not unnecessarily contain authentication secrets or sensitive data. |
| DMD-BR-138 | Record creation and corresponding required audit events must be handled consistently. |

These are proposed model-specific rules and must be reconciled with PC-RA-005 before inclusion in the authoritative Business Rules Catalogue.

## 14. Data Integrity and Technical Considerations

| Area | Proposed Design Consideration |
|---|---|
| User foreign keys | Define behaviour when a user account is disabled or removed |
| Timestamp standard | Use a consistent timezone-aware timestamp strategy |
| Update control | Maintain UpdatedAt and UpdatedBy through trusted application or database logic |
| Nullability | Allow controlled null values for approved system-generated records |
| Referential integrity | Preserve meaningful audit actor references |
| Event consistency | Align business changes and required audit events |
| Indexing | Consider indexes on CreatedAt, UpdatedAt and actor references where useful |
| Retention | Define entity-specific and audit-specific retention requirements |

The final indexing design must be based on actual query patterns and should avoid unnecessary indexes.

## 15. Application Impact Assessment

| Application Module | Expected Impact |
|---|---|
| Property Management | Standardized record metadata |
| Customer Management | Consistent creation and update tracking |
| Enquiry and Lead Management | Traceable business record updates |
| Agent Management | Consistent profile and assignment history |
| Follow-up Management | Record-level accountability |
| Negotiation and Transaction Management | Traceability of important changes |
| User Administration | Controlled account lifecycle tracking |
| Audit History | Integration with detailed AuditEvent records |
| Reporting | Consistent record metadata for operational analysis |

## 16. Open Design Questions

| Question ID | Question | Required Review |
|---|---|---|
| OP-001 | Which entities require IsActive in addition to business status? | Data model validation |
| OP-002 | Which changes must create AuditEvent records? | Business and security validation |
| OP-003 | Should CreatedByUserID and UpdatedByUserID support service identities? | Technical validation |
| OP-004 | What retention periods apply to business records and audit events? | Governance validation |
| OP-005 | Which fields require before/after value masking? | Security validation |
| OP-006 | Should audit events be immutable at database level? | Technical validation |
| OP-007 | What archival process is required for historical records? | Technical and business validation |

## 17. Affected Design Artefacts

| Document ID | Document | Required Action |
|---|---|---|
| PC-SD-004 | Logical Data Model and Entity Catalogue | Add common audit conventions |
| PC-SD-005 | Entity Relationship Diagram | Review user audit references |
| PC-SD-006 | Data Dictionary | Standardize audit fields |
| PC-SD-007 | Database Constraints and Integrity Design | Define audit attribute constraints |
| PC-SD-008 | Physical Database Schema | Reconcile audit columns |
| PC-SD-009 | Database Design Consistency Review | Update DCR-011 disposition |
| PC-SD-030 | Role-Based Access Control and Permission Matrix | Confirm audit access permissions |
| PC-SD-039 | Audit Event and Activity History Data Model | Align common metadata and event history |
| PC-SD-035 | Data Model Relationship Decision Register | Record DMD-011 outcome |

## 18. Reconciliation and Validation Plan

Before finalizing the design:

1. Confirm the common audit fields.
2. Identify entities where IsActive is unnecessary or duplicative.
3. Reconcile user foreign key behaviour.
4. Define user and system-generated actor attribution.
5. Confirm which business changes require AuditEvent records.
6. Define sensitive data masking requirements.
7. Confirm retention and archival rules.
8. Align PC-SD-039 with the common audit standard.
9. Update the data dictionary.
10. Update database constraints and physical schema.
11. Record the final decision in the data model decision register.

## 19. Recommendation and Decision Status

Adopt a common creation and modification metadata convention across applicable business entities.

Use CreatedAt, CreatedByUserID, UpdatedAt and UpdatedByUserID as the standard proposed attributes, subject to entity-specific validation.

Use IsActive only where it does not duplicate an existing business lifecycle status.

Continue to use AuditEvent for detailed business change history rather than attempting to store complete historical changes in common audit columns.

**DMD-011 status: Proposed resolution documented – Pending business, security and technical validation.**

The design must be reconciled with PC-SD-039, the logical data model, data dictionary, database constraints and physical schema before implementation.

## 20. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 5 March 2027 | Initial Common Audit Attributes and Data Change Strategy | Draft – For Design Review and Validation |

**End of Document**
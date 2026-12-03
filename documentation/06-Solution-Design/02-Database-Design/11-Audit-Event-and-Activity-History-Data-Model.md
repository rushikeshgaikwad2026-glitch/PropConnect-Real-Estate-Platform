# Audit Event and Activity History Data Model

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-039 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Logical Data Model Design Specification |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Date | 27 February 2027 |
| Status | Draft – For Design Review and Validation |
| Related Decision | DMD-004 – Audit Event and Historical Record Associations |
| Related Documents | PC-SD-002, PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-007, PC-SD-008, PC-SD-009, PC-SD-030, PC-SD-031, PC-SD-035, PC-SD-037, PC-SD-038 |

---

## 1. Purpose

This document proposes a consistent audit event and activity history data model for PropConnect.

The model is intended to record significant actions performed within the application and provide traceability for important business and administrative changes.

It addresses the following requirements:

- Identify who performed an action.
- Record when an action occurred.
- Identify the affected business record.
- Classify the type of action performed.
- Capture relevant change information.
- Support investigation of operational changes.
- Preserve historical event records.
- Support authorized audit-history access.
- Avoid relying exclusively on manually maintained history fields within individual business entities.

## 2. Business Context

PropConnect is expected to manage information across multiple business modules.

Examples of important actions include:

- Creating or updating a property.
- Changing property availability.
- Updating customer information.
- Assigning or reassigning an agent.
- Updating an enquiry or lead status.
- Rescheduling a follow-up.
- Updating negotiation or offer information.
- Changing transaction milestones.
- Creating or deactivating application users.
- Modifying roles and permissions.

Without a consistent audit approach, it may be difficult to determine who made a change or when it occurred.

A centralized audit event model can provide a common structure for recording these actions across the application.

Audit events are intended to supplement ordinary business records, not replace their current state or workflow history.

## 3. Design Objectives

The proposed design must:

1. Maintain a centralized audit event record.
2. Identify the application user responsible for an action.
3. Record the event timestamp.
4. Identify the action category.
5. Identify the affected record.
6. Support relevant before-and-after change information.
7. Support business and administrative audit events.
8. Protect audit records against unauthorized modification.
9. Support filtering and retrieval of audit information.
10. Avoid unnecessary duplication of business data.
11. Align with the access-control model.
12. Consider privacy and sensitive-data exposure.
13. Support future audit reporting.

## 4. Existing Entity Review

The current database design includes an AuditEvent entity.

Its proposed role is to capture significant application activities across the business modules.

The current design requires further clarification regarding:

- The relationship between AuditEvent and User.
- How an affected business record is identified.
- Whether before-and-after values are stored.
- How sensitive information is excluded or masked.
- Whether event records can be modified or deleted.
- How audit retention is managed.
- Whether business workflow history and technical audit events should be separated.

This document proposes a common logical structure for resolving these issues.

## 5. Proposed AuditEvent Entity

### 5.1 Entity Description

AuditEvent represents a recorded event describing an important action performed within PropConnect.

Examples include creation, update, deletion where permitted, status transition, assignment, reassignment, permission change and administrative configuration change.

### 5.2 Proposed Attributes

| Attribute | Description |
|---|---|
| AuditEventID | Unique identifier for the audit event |
| UserID | Reference to the application user responsible for the action, where available |
| EventType | Category of action performed |
| EntityType | Type of affected business or administrative entity |
| EntityRecordID | Identifier of the affected record |
| EventTimestamp | Date and time the event occurred |
| EventDescription | Human-readable summary of the event |
| BeforeValue | Relevant previous value or structured change information, where appropriate |
| AfterValue | Relevant new value or structured change information, where appropriate |
| SourceModule | Application module from which the event originated |
| CorrelationID | Identifier used to associate related events within an operation, where required |
| Outcome | Result of the attempted action |
| CreatedAt | Audit event record creation timestamp |

The final attribute names, types and constraints must be reconciled with PC-SD-006 and PC-SD-008.

The model must distinguish between the time an action occurred and the time its audit record was persisted if delayed processing is introduced.

### 5.3 Actor Identification

UserID should reference the application User entity when the action is attributable to an authenticated application user.

The design must also consider system-generated events.

For example:

- Scheduled background processing.
- Automated status updates.
- System maintenance operations.
- Integration-triggered actions, if integrations are introduced later.

A system-generated event must not be falsely attributed to a human user.

The exact actor representation requires technical validation.

## 6. Proposed Entity Relationship Model

| Parent Entity | Child Entity | Cardinality | Description |
|---|---|---|---|
| User | AuditEvent | 1 to many | A user may generate multiple audit events |
| Business Entity | AuditEvent | Conceptual 1 to many | A business record may have multiple associated audit events |

The affected-record relationship requires special consideration.

A generic pair of EntityType and EntityRecordID fields can support a centralized audit structure, but the database cannot ordinarily enforce a conventional foreign key from one record identifier to multiple unrelated entity tables.

Therefore, this approach must be documented as a controlled polymorphic reference rather than a fully enforced foreign-key relationship.

The technical design must evaluate appropriate integrity controls, indexing, validation and retention behaviour.

## 7. Conceptual Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ AUDIT_EVENT : "performs"

    AUDIT_EVENT {
        uuid AuditEventID PK
        uuid UserID FK
        string EventType
        string EntityType
        uuid EntityRecordID
        datetime EventTimestamp
        string EventDescription
        json BeforeValue
        json AfterValue
        string SourceModule
        string CorrelationID
        string Outcome
    }

    USER {
        uuid UserID PK
        string Username
        string DisplayName
        string AccountStatus
    }
```

The diagram illustrates the conceptual relationship between an application user and audit events.

The affected business record is represented through a controlled polymorphic reference and is therefore not shown as a conventional ERD foreign-key relationship.

## 8. Audit Event Categories

The following event categories are proposed.

| Event Category | Description | Example |
|---|---|---|
| CREATE | New record created | New customer created |
| UPDATE | Existing record updated | Customer contact information changed |
| STATUS_CHANGE | Business status changed | Enquiry moved to Qualified |
| ASSIGNMENT | Responsibility assigned | Enquiry assigned to an agent |
| REASSIGNMENT | Responsibility changed | Agent A replaced by Agent B |
| CANCELLATION | Business activity cancelled | Follow-up cancelled |
| ACCESS_CHANGE | User access modified | Permission assigned |
| AUTHENTICATION | Authentication-related event | Successful or unsuccessful login |
| CONFIGURATION_CHANGE | Application configuration changed | Reference value updated |
| ARCHIVE | Record archived where supported | Property archived |

The event catalogue must be reviewed with the security and technical design.

Not every read-only action needs to generate a permanent audit event. Access logging requirements should be determined separately based on security, privacy, performance and operational needs.

## 9. Before-and-After Change Information

Where relevant, an audit event may capture the previous and new values associated with a change.

Example:

| Field | Previous Value | New Value |
|---|---|---|
| Enquiry Status | Open | Qualified |
| Assigned Agent | Agent A | Agent B |
| Property Availability | Available | Under Negotiation |

The model should not automatically store entire business records as before-and-after snapshots for every update.

Instead, it should capture relevant changed fields and avoid storing unnecessary personal or sensitive information.

The technical design must determine the structure and serialization format for change details.

## 10. Audit Event Lifecycle

The proposed lifecycle is:

1. An application action is initiated.
2. The application validates the user's authorization.
3. The business operation is processed.
4. The relevant audit event is generated.
5. The event records the actor, action, affected record and timestamp.
6. Relevant change information is included where permitted.
7. The event is persisted.
8. Authorized users may retrieve the audit history.
9. Audit events remain protected under the applicable retention policy.

For critical business changes, the technical architecture should evaluate whether the business transaction and audit event must be committed atomically.

The system should avoid situations where a successful business change occurs without its required audit event.

Failed actions may also need security-event logging, but should be distinguished from successful business changes.

## 11. Audit Event Integrity and Protection

Audit records should be protected from unauthorized modification and deletion.

Proposed controls include:

- Restricting audit-event creation to authorized application services.
- Preventing ordinary users from editing audit events.
- Preventing ordinary users from deleting audit events.
- Restricting audit-history access by role.
- Capturing relevant actor and timestamp information.
- Applying retention and archival policies.
- Monitoring unusual audit access or administrative activity.
- Protecting sensitive values from unnecessary exposure.

The final technical design should assess whether additional database permissions, append-only mechanisms, immutable storage or other controls are appropriate.

## 12. Proposed Business Rules

| Rule ID | Business Rule |
|---|---|
| DMD-BR-049 | Every audit event must have a unique identifier. |
| DMD-BR-050 | Every attributable user action must identify the responsible application user. |
| DMD-BR-051 | System-generated events must be distinguishable from user-generated events. |
| DMD-BR-052 | Every audit event must record an event timestamp. |
| DMD-BR-053 | Every business audit event must identify its affected entity type and record identifier. |
| DMD-BR-054 | Event types must use an approved event catalogue. |
| DMD-BR-055 | Audit events must not be editable by ordinary application users. |
| DMD-BR-056 | Audit events must not be deleted through ordinary business workflows. |
| DMD-BR-057 | Relevant changes should capture appropriate before-and-after information. |
| DMD-BR-058 | Sensitive information must not be unnecessarily duplicated in audit records. |
| DMD-BR-059 | Failed operations must be distinguished from successful business changes where logged. |
| DMD-BR-060 | Access to audit history must be permission-controlled. |
| DMD-BR-061 | Audit event retention must follow the approved data retention policy. |
| DMD-BR-062 | Related events should be correlatable where a single operation produces multiple audit records. |
| DMD-BR-063 | Audit records must preserve the original event context. |

These are proposed model-specific rules and must be reconciled with PC-RA-005 before inclusion in the authoritative Business Rules Catalogue.

## 13. Data Integrity and Technical Considerations

| Control | Expected Behaviour |
|---|---|
| Primary key | Uniquely identifies each audit event |
| User reference | Identifies the responsible user where applicable |
| Event type validation | Restricts values to approved event categories |
| Entity type validation | Restricts values to supported entity types |
| Event timestamp | Records the actual event time |
| Record identifier | Identifies the affected record |
| Change payload | Uses a controlled and validated structure |
| Sensitive-data controls | Excludes or masks protected values |
| Append-only behaviour | Prevents ordinary modification and deletion |
| Indexing | Supports retrieval by actor, entity, record and date |
| Retention | Applies approved retention and archival rules |

The technical implementation must evaluate the performance impact of audit event creation and retrieval.

## 14. Reporting and Analytics Impact

The audit model may support:

| Reporting Area | Potential Measure |
|---|---|
| User Activity | Number of relevant actions performed by user |
| Record History | Chronological history of a business record |
| Status Changes | Number and types of status transitions |
| Assignment History | Historical assignment and reassignment activity |
| Administrative Changes | Changes to users, roles and permissions |
| Configuration History | Changes to application reference data |
| Failed Operations | Count of selected unsuccessful actions |
| Audit Access | Audit-history retrieval activity where required |

Audit events should not automatically be treated as business performance KPIs.

Reporting must distinguish operational activity from business outcomes.

## 15. Security and Privacy Considerations

The audit model may contain references to customer, property and transaction information.

The implementation should:

- Avoid copying full customer records into audit payloads.
- Avoid storing passwords, authentication secrets or tokens.
- Avoid storing unnecessary personal or financial information.
- Restrict access to audit history.
- Apply appropriate masking when displaying sensitive values.
- Protect audit exports.
- Apply retention and deletion policies consistent with approved governance requirements.
- Record privileged administrative actions appropriately.

The final security and privacy requirements must be validated with the relevant stakeholders and technical team.

## 16. Application Impact Assessment

| Application Module | Expected Impact |
|---|---|
| Property Management | Records relevant property changes |
| Customer Management | Records relevant customer changes |
| Enquiry Management | Records enquiry actions and status changes |
| Lead Management | Records lead progression |
| Agent Management | Records assignment-related actions |
| Follow-up Management | Records creation, rescheduling and cancellation |
| Negotiation Management | Records negotiation and offer changes |
| Transaction Management | Records milestone and transaction updates |
| Administration | Records user, role and permission changes |
| Audit History | Provides authorized event retrieval and review |

The audit model should be integrated consistently across modules rather than implemented independently in every screen.

## 17. Open Design Questions

| Question ID | Question | Required Review |
|---|---|---|
| AE-001 | Which business actions must generate audit events? | Business and security validation |
| AE-002 | Which read-only actions require access logging? | Security validation |
| AE-003 | Should system-generated events use a dedicated system actor identity? | Technical validation |
| AE-004 | Should before-and-after values use structured JSON or a separate change-detail entity? | Technical validation |
| AE-005 | How should polymorphic references be integrity-checked? | Database design validation |
| AE-006 | Which roles may view audit history? | Access-control validation |
| AE-007 | What is the required retention period? | Governance validation |
| AE-008 | Should selected audit records be exported? | Scope and security validation |
| AE-009 | Must critical business updates and audit records be committed atomically? | Technical validation |
| AE-010 | Should audit events be stored in the same database as business records? | Architecture validation |

## 18. Affected Design Artefacts

| Document ID | Document | Required Action |
|---|---|---|
| PC-SD-004 | Logical Data Model and Entity Catalogue | Confirm AuditEvent structure |
| PC-SD-005 | Entity Relationship Diagram | Reconcile AuditEvent relationships |
| PC-SD-006 | Data Dictionary | Define audit fields and data types |
| PC-SD-007 | Database Constraints and Integrity Design | Define integrity and immutability controls |
| PC-SD-008 | Physical Database Schema | Reconcile audit table structure |
| PC-SD-009 | Database Design Consistency Review | Update DCR-004 disposition |
| PC-SD-030 | Role-Based Access Control and Permission Matrix | Confirm audit-history permissions |
| PC-SD-031 | Business Workflow Status and Transition Matrix | Align audit events with workflow changes |
| PC-SD-035 | Data Model Relationship Decision Register | Record DMD-004 outcome |
| PC-SD-037 | Agent Assignment and Reassignment Data Model | Align assignment audit events |
| PC-SD-038 | Follow-up Activity Association Data Model | Align activity audit events |

## 19. Reconciliation and Validation Plan

The following activities are required before the model can be finalized:

1. Define the list of business actions requiring audit events.
2. Confirm the actor-identification approach.
3. Confirm the affected-record reference strategy.
4. Decide the structure of before-and-after change information.
5. Define sensitive-data exclusions and masking rules.
6. Confirm event integrity and access restrictions.
7. Define retention and archival requirements.
8. Reconcile the model with the application architecture.
9. Update the logical ERD and entity catalogue.
10. Update the data dictionary and physical database schema.
11. Confirm how the model supports assignment and follow-up history.
12. Validate the design with security and technical stakeholders.

## 20. Recommendation and Decision Status

A centralized AuditEvent entity is recommended for recording significant application actions across PropConnect.

The model should capture the responsible actor, event type, affected record, timestamp and relevant change information.

A controlled polymorphic reference is proposed for identifying affected business records, with the limitation that ordinary foreign-key constraints cannot directly enforce references across multiple unrelated entity tables.

The design should prioritize audit integrity, access control, privacy protection and appropriate retention.

**DMD-004 status: Proposed resolution documented – Pending business, security and technical validation.**

The design must be reconciled with the existing logical data model, ERD, data dictionary, physical schema and application access controls before implementation.

## 21. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 27 February 2027 | Initial audit event and activity history data model proposal | Draft – For Design Review and Validation |

**End of Document**
# Business Entity Status History Data Model

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-046 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Logical Data Model Design Specification |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Date | 6 March 2027 |
| Status | Draft – For Design Review and Validation |
| Related Decision | DMD-008 – Business Entity Status History |
| Related Documents | PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-007, PC-SD-008, PC-SD-009, PC-SD-031, PC-SD-035, PC-SD-039, PC-SD-045 |

---

## 1. Purpose

This document proposes a consistent data model for tracking business entity status changes across PropConnect.

The design distinguishes the current status stored on a business record from the historical sequence of status transitions.

It aims to preserve operational history, support accountability, enable historical reporting and maintain consistency with the existing workflow status and audit event designs.

## 2. Business Context

PropConnect manages several business processes through defined lifecycle statuses.

Examples include:

- Enquiries progressing from newly received to qualified or closed.
- Leads progressing through qualification and opportunity creation.
- Opportunities progressing through evaluation, negotiation and closure.
- Properties moving between availability states.
- Site visits moving through scheduling and completion.
- Negotiations and offers progressing through decision outcomes.
- Transactions progressing through operational milestones and closure.

The current status of a record is necessary for day-to-day operations. However, the current value alone does not explain how the record reached that state.

For example, knowing that an enquiry is currently Closed does not explain whether it was closed because the customer was not interested, the enquiry was duplicated, or the requirement was fulfilled.

A dedicated status history capability can preserve these transitions.

## 3. Design Objectives

The proposed design should:

1. Preserve the current status on each applicable business entity.
2. Record historical status transitions.
3. Identify the actor responsible for a status change.
4. Capture the time of each transition.
5. Support optional transition reasons and comments.
6. Prevent unauthorized or invalid status changes.
7. Support historical reporting.
8. Avoid duplicating the responsibilities of AuditEvent.
9. Support consistent workflow implementation.
10. Preserve status history when business records are deactivated or archived.

## 4. Current Status vs Status History

| Dimension | Current Status | Status History |
|---|---|---|
| Purpose | Represents the present business state | Represents the sequence of previous states |
| Storage | Business entity record | Dedicated history record |
| Number of values | One current value per applicable record | Multiple historical transition records |
| Update behaviour | Updated during a valid transition | New history entry created for each qualifying transition |
| Reporting use | Current operational dashboards | Historical and transition analysis |
| Example | Enquiry = Qualified | New → Contacted → Qualified |

The current status must remain available directly on the relevant business entity to support efficient operational queries.

Status history should supplement, not replace, the current status field.

## 5. Proposed StatusHistory Entity

### 5.1 Entity Description

StatusHistory represents a historical status transition for a business entity.

It records the previous status, new status, transition timestamp and relevant actor information.

### 5.2 Proposed Attributes

| Attribute | Description |
|---|---|
| StatusHistoryID | Unique status history identifier |
| EntityType | Type of business entity whose status changed |
| EntityRecordID | Identifier of the affected business record |
| PreviousStatus | Status before the transition |
| NewStatus | Status after the transition |
| ChangedAt | Date and time of the transition |
| ChangedByUserID | User responsible for the change, where applicable |
| ChangeReason | Reason for the transition, where required |
| Comments | Optional supporting operational comments |
| SourceType | Indicates user, system or approved migration source |
| RelatedAuditEventID | Optional reference to the corresponding AuditEvent |

The exact attributes, data types and nullability must be reconciled with PC-SD-006 and PC-SD-039.

## 6. Proposed Entity Relationship

The proposed StatusHistory entity records transitions for multiple business entity types.

Conceptually, each status history record relates to one business record. A business record may have multiple status history entries over its lifecycle.

The proposed relationship is:

| Business Entity | Status History Relationship |
|---|---|
| Enquiry | One-to-many |
| Lead | One-to-many |
| Opportunity | One-to-many |
| Property | One-to-many |
| AgentAssignment | One-to-many |
| FollowUpActivity | One-to-many |
| SiteVisit | One-to-many |
| Negotiation | One-to-many |
| Offer | One-to-many |
| Transaction | One-to-many |
| User | One-to-many, where account status history is required |

Not every entity necessarily requires the same status history implementation. Applicability must be confirmed against PC-SD-031 and the final entity catalogue.

## 7. Conceptual Entity Relationship Diagram

```mermaid id="sh8v4c"
erDiagram
    USER ||--o{ STATUS_HISTORY : "performs"
    STATUS_HISTORY }o--o| AUDIT_EVENT : "may reference"

    STATUS_HISTORY {
        uuid StatusHistoryID PK
        string EntityType
        uuid EntityRecordID
        string PreviousStatus
        string NewStatus
        timestamp ChangedAt
        uuid ChangedByUserID FK
        string ChangeReason
        string SourceType
        uuid RelatedAuditEventID FK
    }

    USER {
        uuid UserID PK
        string Username
        string AccountStatus
    }

    AUDIT_EVENT {
        uuid AuditEventID PK
        string EntityType
        uuid EntityRecordID
        string EventType
        timestamp OccurredAt
    }
```

The business entity relationship is polymorphic in this proposal. EntityType and EntityRecordID identify the affected record.

This approach requires application-level reference validation because a conventional foreign key cannot directly reference multiple different entity tables.

A typed association design should be considered if strict database-level referential integrity is required.

## 8. Status Transition Workflow

A proposed status transition follows this sequence:

1. A user or approved system process initiates a status change.
2. The application identifies the affected business record.
3. The current status is retrieved.
4. The requested transition is checked against the approved workflow transition matrix.
5. Role permissions and transition preconditions are validated.
6. Any required reason or supporting information is captured.
7. The business record's current status is updated.
8. A StatusHistory record is created.
9. A corresponding AuditEvent is created where required by the audit policy.
10. The business change and required history records are committed consistently.

If validation fails, the status must remain unchanged and the application should provide an appropriate explanation.

## 9. Previous Status and New Status

The proposed history record stores both the previous and new status.

Example:

| Status History | Entity | Previous Status | New Status |
|---|---|---|---|
| SH-001 | Enquiry ENQ-101 | New | Contacted |
| SH-002 | Enquiry ENQ-101 | Contacted | Qualified |
| SH-003 | Enquiry ENQ-101 | Qualified | Converted |

These are illustrative records only.

For a newly created entity, the first history record may have no PreviousStatus because the entity did not have an earlier persisted status.

The initial status should nevertheless be captured where status history is enabled for that entity.

## 10. Relationship with PC-SD-031

PC-SD-031 defines proposed business workflow statuses and permitted transitions.

StatusHistory should record actual transitions that have been validated against the applicable workflow rules.

The responsibilities are different:

| Artefact | Responsibility |
|---|---|
| Workflow Status and Transition Matrix | Defines permitted statuses and transitions |
| Business Entity | Stores current status |
| StatusHistory | Stores historical status transitions |
| AuditEvent | Records the relevant audit event and broader change context |

The history model must not independently redefine permitted transitions.

If the workflow matrix changes, the status history model should remain capable of storing historical values even when older status labels are no longer active.

## 11. Proposed Status History Controls

| Control | Proposed Behaviour |
|---|---|
| Initial status | Capture the initial status where history tracking applies |
| Valid transition | Record the previous and new status |
| Invalid transition | Reject the status change |
| Actor identification | Record the responsible user or approved system source |
| Timestamp | Capture transition time consistently |
| Reason | Require a reason for selected transitions |
| Comments | Allow relevant supporting comments |
| Historical preservation | Prevent routine alteration of historical transition records |
| Audit integration | Link to an AuditEvent where applicable |
| Concurrent updates | Prevent conflicting status updates from overwriting one another |

## 12. Polymorphic Reference Considerations

The proposed EntityType and EntityRecordID approach is flexible, but it has a referential integrity limitation.

A conventional foreign key cannot guarantee that EntityRecordID references a valid record in the table identified by EntityType.

Potential implementation approaches include:

| Option | Description | Consideration |
|---|---|---|
| A. Polymorphic reference | EntityType plus EntityRecordID | Flexible, but requires application-level validation |
| B. Typed history tables | Separate history tables for selected entity types | Stronger FK enforcement but more schema objects |
| C. Common business record registry | Shared entity registry referenced by history records | Additional architectural complexity |

The recommended direction is to retain the conceptual centralized StatusHistory model during design, then evaluate the physical implementation against referential integrity, maintainability and query requirements.

The final decision must be recorded during database reconciliation.

## 13. Proposed Business Rules

| Rule ID | Business Rule |
|---|---|
| DMD-BR-139 | Applicable business entities must retain their current status independently of historical status records. |
| DMD-BR-140 | Every qualifying status transition must create a corresponding history record. |
| DMD-BR-141 | A status transition must follow the approved workflow transition rules. |
| DMD-BR-142 | The previous status must represent the status immediately before the transition. |
| DMD-BR-143 | The new status must represent the status after the transition. |
| DMD-BR-144 | Status history must identify the responsible user or approved system source where applicable. |
| DMD-BR-145 | Status transition timestamps must follow the common timestamp convention. |
| DMD-BR-146 | Required transition reasons must be captured before a status change is accepted. |
| DMD-BR-147 | Invalid status transitions must not update the business record. |
| DMD-BR-148 | Historical status records must not be routinely overwritten or deleted. |
| DMD-BR-149 | Status changes and required history records must be committed consistently. |
| DMD-BR-150 | Status history must remain interpretable when workflow status definitions change. |

These are proposed model-specific rules and must be reconciled with PC-RA-005 before inclusion in the authoritative Business Rules Catalogue.

## 14. Reporting and Analytics Impact

The proposed model can support:

- Current status distribution.
- Number of transitions per business record.
- Time spent in selected workflow statuses.
- Enquiry progression analysis.
- Lead conversion analysis.
- Opportunity progression analysis.
- Site visit status trends.
- Negotiation outcome history.
- Transaction lifecycle analysis.
- User-level status change activity.

Historical duration calculations must use consistent timestamp rules and must account for records that remain in their current status.

No performance target or operational baseline is assumed by this design.

## 15. Security and Data Governance Considerations

Status history may contain operationally sensitive information.

The design should:

- Restrict access to historical status records.
- Allow changes only through authorized workflow operations.
- Prevent ordinary users from directly editing history records.
- Avoid exposing sensitive information in ChangeReason or Comments.
- Retain actor attribution according to the approved retention policy.
- Protect audit and status history from unauthorized deletion.
- Ensure reporting respects role-based access restrictions.

## 16. Open Design Questions

| Question ID | Question | Required Review |
|---|---|---|
| OP-001 | Which entities require dedicated status history in the initial release? | Business validation |
| OP-002 | Should every initial status be captured as a history record? | Technical validation |
| OP-003 | Which transitions require mandatory reasons? | Business validation |
| OP-004 | Should StatusHistory use polymorphic references or typed associations? | Technical validation |
| OP-005 | Should status history and AuditEvent be created for every transition or only qualifying events? | Governance validation |
| OP-006 | What retention period applies to status history? | Governance validation |
| OP-007 | How should concurrent status updates be handled? | Technical validation |
| OP-008 | Should historical status labels be retained as snapshots when reference data changes? | Data model validation |

## 17. Affected Design Artefacts

| Document ID | Document | Required Action |
|---|---|---|
| PC-SD-004 | Logical Data Model and Entity Catalogue | Add StatusHistory entity proposal |
| PC-SD-005 | Entity Relationship Diagram | Update status history relationships |
| PC-SD-006 | Data Dictionary | Define status history fields |
| PC-SD-007 | Database Constraints and Integrity Design | Define transition and history controls |
| PC-SD-008 | Physical Database Schema | Evaluate history table implementation |
| PC-SD-009 | Database Design Consistency Review | Update DCR-008 disposition |
| PC-SD-031 | Business Workflow Status and Transition Matrix | Align permitted transitions |
| PC-SD-039 | Audit Event and Activity History Data Model | Reconcile audit event responsibilities |
| PC-SD-045 | Common Audit Attributes and Data Change Strategy | Align common metadata |
| PC-SD-035 | Data Model Relationship Decision Register | Record DMD-008 outcome |

## 18. Reconciliation and Validation Plan

Before finalizing the model:

1. Confirm which business entities require status history.
2. Confirm the initial status capture approach.
3. Define transitions that require reasons.
4. Reconcile status values with PC-SD-031.
5. Confirm the relationship between StatusHistory and AuditEvent.
6. Evaluate polymorphic versus typed association implementation.
7. Define concurrency controls.
8. Confirm historical retention and access requirements.
9. Update the logical data model and ERD.
10. Update the data dictionary and database constraints.
11. Reconcile the physical schema.
12. Record the final decision in the data model decision register.

## 19. Recommendation and Decision Status

Maintain current status fields on applicable business entities and introduce a dedicated status history capability to preserve qualifying transitions.

The proposed StatusHistory model should record previous status, new status, timestamp, actor and relevant transition context.

It should complement the workflow transition matrix and centralized AuditEvent design rather than duplicate their responsibilities.

**DMD-008 status: Proposed resolution documented – Pending business, technical and governance validation.**

The final design must be reconciled with PC-SD-031, PC-SD-039, common audit attributes, the logical ERD, data dictionary, database constraints and physical schema before implementation.

## 20. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 6 March 2027 | Initial Business Entity Status History Data Model | Draft – For Design Review and Validation |

**End of Document**

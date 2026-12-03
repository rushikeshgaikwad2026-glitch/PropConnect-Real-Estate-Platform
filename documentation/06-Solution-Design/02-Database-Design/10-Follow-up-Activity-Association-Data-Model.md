# Follow-up Activity Association Data Model

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-038 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Logical Data Model Design Specification |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Date | 26 February 2027 |
| Status | Draft – For Design Review and Validation |
| Related Decision | DMD-003 – Follow-up Activity Associations |
| Related Documents | PC-SD-002, PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-007, PC-SD-008, PC-SD-009, PC-SD-019, PC-SD-029, PC-SD-031, PC-SD-035 |

---

## 1. Purpose

This document proposes the logical data model for associating follow-up activities with the relevant business records in PropConnect.

The objective is to ensure that each follow-up activity has a clear business context, responsible user, scheduled date, completion outcome and history.

The design addresses the following needs:

- Record follow-up activities against relevant business records.
- Identify the user responsible for performing a follow-up.
- Maintain scheduled and completed follow-up information.
- Record communication outcomes and next actions.
- Support follow-up rescheduling and cancellation.
- Preserve follow-up history.
- Enable operational monitoring and reporting.
- Maintain data integrity between follow-up activities and their associated records.

## 2. Business Context

Real estate consultancy operations involve repeated communication with customers, property owners, buyers, tenants and other relevant parties.

Follow-up activities may arise from:

- A new property enquiry.
- A customer requirement discussion.
- Lead qualification.
- Opportunity progression.
- Property recommendations.
- Site visit feedback.
- Negotiation discussions.
- Transaction-related coordination.

A follow-up should not exist as an isolated activity without a clear business association.

For example, a reminder to contact a prospective buyer should be traceable to the relevant customer and, where applicable, the enquiry, lead or opportunity that generated the activity.

The data model must support this traceability while avoiding unnecessary duplication of customer and business information.

## 3. Design Objectives

The proposed model must:

1. Maintain a dedicated FollowUpActivity entity.
2. Associate each activity with an identifiable business context.
3. Identify the assigned user responsible for the follow-up.
4. Record scheduling and completion timestamps.
5. Support activity status management.
6. Capture communication outcomes.
7. Preserve historical follow-up records.
8. Support rescheduling without losing previous scheduling information where required.
9. Prevent invalid or ambiguous business associations.
10. Support reporting and workload monitoring.
11. Align with user permissions and workflow controls.
12. Reconcile with the existing data dictionary and physical database design.

## 4. Existing Entity Review

The existing design identifies the following relevant entities:

| Entity | Business Purpose |
|---|---|
| User | Application user responsible for activities |
| Customer | Customer identity and relationship information |
| Enquiry | Customer enquiry information |
| Lead | Qualified lead information |
| Opportunity | Potential business transaction |
| FollowUpActivity | Records planned and completed follow-up activities |

The existing FollowUpActivity relationship structure requires reconciliation to ensure that activities can be associated with business records through enforceable relationships.

## 5. Proposed FollowUpActivity Entity

### 5.1 Entity Description

FollowUpActivity represents a scheduled, completed, cancelled or otherwise tracked follow-up action performed by an authorized application user.

The activity may involve a phone call, message, email, meeting or another supported communication method.

### 5.2 Proposed Attributes

| Attribute | Description |
|---|---|
| FollowUpActivityID | Unique identifier for the follow-up activity |
| CustomerID | Optional reference to the relevant customer |
| EnquiryID | Optional reference to the relevant enquiry |
| LeadID | Optional reference to the relevant lead |
| OpportunityID | Optional reference to the relevant opportunity |
| AssignedToUserID | User responsible for performing the follow-up |
| CreatedByUserID | User who created the activity |
| ActivityType | Type of follow-up activity |
| Subject | Short description of the activity |
| Description | Additional activity details |
| ScheduledAt | Planned date and time |
| CompletedAt | Actual completion date and time, where applicable |
| ActivityStatus | Current activity status |
| Outcome | Result of the follow-up |
| NextAction | Proposed next action, where applicable |
| CancellationReason | Reason for cancellation, where applicable |
| CreatedAt | Record creation timestamp |
| UpdatedAt | Last update timestamp |
| UpdatedByUserID | User who last updated the record |

The final field names, data types, nullability and constraints must be reconciled with PC-SD-006.

### 5.3 Business Association Rule

The proposed initial model uses explicit optional foreign keys to supported business entities.

For every FollowUpActivity, exactly one of the following association references must be populated:

- CustomerID
- EnquiryID
- LeadID
- OpportunityID

This is a proposed design rule intended to provide a clear activity context and enforceable referential integrity.

The final supported association types require business validation. If activities must be associated with multiple records simultaneously, the design should instead consider a dedicated association table with controlled relationship types.

A generic reference consisting only of an entity name and entity identifier is not preferred for the initial relational design because it cannot provide ordinary foreign-key enforcement to all possible target tables.

## 6. Proposed Relationship Model

| Parent Entity | Child Entity | Cardinality | Description |
|---|---|---|---|
| Customer | FollowUpActivity | 1 to many | A customer may have multiple follow-up activities |
| Enquiry | FollowUpActivity | 1 to many | An enquiry may have multiple follow-up activities |
| Lead | FollowUpActivity | 1 to many | A lead may have multiple follow-up activities |
| Opportunity | FollowUpActivity | 1 to many | An opportunity may have multiple follow-up activities |
| User | FollowUpActivity | 1 to many | A user may be responsible for multiple activities |
| User | FollowUpActivity | 1 to many | A user may create multiple activities |

Each FollowUpActivity must reference exactly one supported business context and one responsible user.

The creating user and responsible user may be different.

## 7. Conceptual Entity Relationship Diagram

```mermaid
erDiagram
    CUSTOMER ||--o{ FOLLOW_UP_ACTIVITY : "has activities"
    ENQUIRY ||--o{ FOLLOW_UP_ACTIVITY : "has activities"
    LEAD ||--o{ FOLLOW_UP_ACTIVITY : "has activities"
    OPPORTUNITY ||--o{ FOLLOW_UP_ACTIVITY : "has activities"

    USER ||--o{ FOLLOW_UP_ACTIVITY : "is assigned"
    USER ||--o{ FOLLOW_UP_ACTIVITY : "creates"

    FOLLOW_UP_ACTIVITY {
        uuid FollowUpActivityID PK
        uuid CustomerID FK
        uuid EnquiryID FK
        uuid LeadID FK
        uuid OpportunityID FK
        uuid AssignedToUserID FK
        uuid CreatedByUserID FK
        string ActivityType
        string Subject
        datetime ScheduledAt
        datetime CompletedAt
        string ActivityStatus
        string Outcome
    }

    CUSTOMER {
        uuid CustomerID PK
    }

    ENQUIRY {
        uuid EnquiryID PK
    }

    LEAD {
        uuid LeadID PK
    }

    OPPORTUNITY {
        uuid OpportunityID PK
    }

    USER {
        uuid UserID PK
    }
```

This diagram represents the proposed logical structure. It does not replace the consolidated ERD or physical database schema.

## 8. Follow-up Activity Types

The following activity types are proposed for initial consideration:

| Activity Type | Description |
|---|---|
| Phone Call | Planned or completed telephone communication |
| Email | Email communication |
| Message | Text or messaging-based communication |
| Meeting | Scheduled discussion or meeting |
| Reminder | Reminder for a future action |
| Other | Another approved follow-up activity |

The activity type catalogue must be maintained as controlled reference data where appropriate.

The model does not assume that PropConnect will automatically send emails or messages. Recording an activity and integrating with an external communication service are separate capabilities.

## 9. Follow-up Activity Statuses

| Status | Description |
|---|---|
| Planned | Activity has been created and scheduled |
| In Progress | Activity has started but is not completed |
| Completed | Activity has been performed |
| Rescheduled | Previously scheduled activity has been moved to another date |
| Cancelled | Activity has been cancelled |
| Overdue | Scheduled activity has passed its due time without completion or cancellation |

Overdue may be implemented as a derived operational condition rather than a permanently stored status. This decision must be reconciled with PC-SD-031.

A completed activity must have a completion timestamp.

A cancelled activity should record a cancellation reason when required by the business process.

## 10. Follow-up Activity Lifecycle

The proposed lifecycle is:

1. A business record requires further communication or action.
2. An authorized user creates a follow-up activity.
3. The user selects the relevant business context.
4. The responsible user is assigned.
5. The scheduled date and time are recorded.
6. The activity appears in the responsible user's follow-up list.
7. The user performs the activity.
8. The user records the outcome.
9. The activity is marked Completed.
10. If another action is required, a new follow-up activity may be created.

A completed activity should not be reused as a replacement for a new follow-up event. New activities should receive new identifiers so that the activity history remains understandable.

## 11. Rescheduling and Cancellation

### 11.1 Rescheduling

When a follow-up cannot be performed at the originally scheduled time:

1. An authorized user initiates rescheduling.
2. The new scheduled date and time are entered.
3. The reason for rescheduling is recorded where required.
4. The activity status is updated.
5. The change is recorded in the audit history.

The system must determine whether rescheduling updates the existing activity or creates a new activity linked to the previous one.

**Proposed direction:** Retain the same activity identifier for ordinary rescheduling and maintain a separate scheduling history record if detailed schedule-change history is required.

This avoids creating duplicate operational activities while preserving the ability to understand schedule changes.

### 11.2 Cancellation

When an activity is no longer required:

1. An authorized user initiates cancellation.
2. A cancellation reason is recorded where required.
3. The activity status changes to Cancelled.
4. The activity remains available in historical records.
5. The activity is excluded from active follow-up workload.

Cancelled activities must not be physically deleted as part of ordinary business processing.

## 12. Proposed Business Rules

| Rule ID | Business Rule |
|---|---|
| DMD-BR-033 | Every FollowUpActivity must have a unique identifier. |
| DMD-BR-034 | Every FollowUpActivity must reference exactly one supported business context. |
| DMD-BR-035 | Every FollowUpActivity must reference an existing responsible User. |
| DMD-BR-036 | Every FollowUpActivity must record the user who created it. |
| DMD-BR-037 | ScheduledAt must contain a valid date and time for planned activities. |
| DMD-BR-038 | CompletedAt must be populated when an activity is marked Completed. |
| DMD-BR-039 | CompletedAt must not precede the activity creation timestamp. |
| DMD-BR-040 | A cancelled activity must not be included in active follow-up workload. |
| DMD-BR-041 | Rescheduling must retain the activity's identity. |
| DMD-BR-042 | Material changes to scheduled dates must be traceable. |
| DMD-BR-043 | Completed activities must not be silently overwritten to represent new activities. |
| DMD-BR-044 | Follow-up outcomes must be recorded when required by the applicable workflow. |
| DMD-BR-045 | Follow-up status must remain separate from the status of its associated business record. |
| DMD-BR-046 | Only authorized users may create, update, reschedule or cancel follow-up activities. |
| DMD-BR-047 | Follow-up activities must remain accessible according to applicable retention and access policies. |
| DMD-BR-048 | An activity must not be assigned to an inactive or unauthorized user. |

These are proposed model-specific rules. They must be reconciled with PC-RA-005 before inclusion in the authoritative Business Rules Catalogue.

## 13. Data Integrity and Constraint Considerations

| Control | Expected Behaviour |
|---|---|
| Primary key | Uniquely identifies each activity |
| Business context foreign keys | References valid customer, enquiry, lead or opportunity records |
| Association exclusivity | Exactly one business context reference is populated |
| Responsible user foreign key | References an existing application user |
| Created-by foreign key | References an existing application user |
| Activity type validation | Restricts activity type to approved values |
| Activity status validation | Restricts activity status to approved values |
| Completion validation | Requires completion timestamp for completed activities |
| Date validation | Prevents invalid date relationships |
| Historical preservation | Retains completed and cancelled activities |
| Audit controls | Captures material activity changes |

The exact implementation of the association exclusivity constraint must be verified against the selected database platform.

Application-level validation must supplement database constraints where necessary, but must not replace critical referential integrity controls.

## 14. Follow-up History Considerations

A key design consideration is whether the existing FollowUpActivity entity is sufficient to maintain both the current activity state and historical scheduling changes.

The following information may be required for detailed history:

- Original scheduled date and time.
- Revised scheduled date and time.
- Previous activity status.
- New activity status.
- User who made the change.
- Change timestamp.
- Reason for the change.

**Proposed direction:** Maintain FollowUpActivity as the main activity record and evaluate a separate FollowUpActivityHistory entity if the business requires detailed before-and-after history beyond the general AuditEvent mechanism.

This decision must be coordinated with DMD-004 and the audit data model.

## 15. Reporting and Analytics Impact

| Reporting Area | Potential Measure |
|---|---|
| Pending Follow-ups | Count of activities awaiting action |
| Overdue Follow-ups | Count of activities past their scheduled time |
| Completed Follow-ups | Number of completed activities during a reporting period |
| Follow-up Workload | Number of activities assigned to each user |
| Rescheduled Activities | Number of activities rescheduled |
| Cancelled Activities | Number of cancelled activities |
| Follow-up Outcomes | Distribution of recorded outcomes |
| Activity Completion Time | Time between scheduling and completion |
| Customer Follow-up History | Activity history associated with a customer |
| Lead Follow-up History | Activity history associated with a lead |

Metric definitions, date boundaries, and exclusion rules must be confirmed before these measures are included in approved reporting specifications.

## 16. Security and Access Control Considerations

The proposed model must align with PC-SD-030.

- Only authorized users may create follow-up activities.
- Only authorized users may change assigned responsibility.
- Agents may view activities within their permitted record scope.
- Users must not access restricted customer or opportunity information through an activity reference.
- Cancellation and rescheduling actions must be permission-controlled.
- Completed activity records must be protected from unauthorized changes.
- Material activity changes must be auditable.

Access to a FollowUpActivity must not automatically grant access to its associated business record.

## 17. Application Impact Assessment

| Application Module | Expected Impact |
|---|---|
| Follow-up Management | Creates, schedules, updates and tracks activities |
| Customer Management | Displays customer-related follow-up history |
| Enquiry Management | Displays enquiry-related follow-up activities |
| Lead Management | Displays lead follow-up history |
| Opportunity Management | Displays opportunity-related follow-up history |
| Agent Management | Displays assigned follow-up workload |
| Dashboard | Displays pending and overdue activity indicators |
| Reporting | Supports follow-up performance and workload reporting |
| Audit History | Records material activity changes |

Screen-level mappings must be reviewed against PC-SD-019 and PC-SD-029 after the model is reconciled.

## 18. Open Design Questions

| Question ID | Question | Required Review |
|---|---|---|
| FA-001 | Must every follow-up be linked to exactly one business record? | Business validation |
| FA-002 | Can a follow-up relate to multiple records simultaneously? | Business validation |
| FA-003 | Should Owner records be supported as a direct follow-up context? | Scope validation |
| FA-004 | Should site visits have their own follow-up relationship or use the associated enquiry/opportunity? | Process validation |
| FA-005 | Should detailed scheduling history be maintained in a separate entity? | Technical validation |
| FA-006 | Is overdue a stored status or a derived condition? | Technical and reporting validation |
| FA-007 | Which activity outcomes are mandatory for each activity type? | Business validation |
| FA-008 | Can completed activities be reopened? | Workflow validation |
| FA-009 | What retention policy applies to completed and cancelled activities? | Governance validation |
| FA-010 | Should follow-up reminders be generated automatically in the initial release? | Scope validation |

## 19. Affected Design Artefacts

| Document ID | Document | Required Action |
|---|---|---|
| PC-SD-004 | Logical Data Model and Entity Catalogue | Confirm FollowUpActivity attributes |
| PC-SD-005 | Entity Relationship Diagram | Update activity associations |
| PC-SD-006 | Data Dictionary | Reconcile field definitions |
| PC-SD-007 | Database Constraints and Integrity Design | Define association and date constraints |
| PC-SD-008 | Physical Database Schema | Update proposed table structure |
| PC-SD-009 | Database Design Consistency Review | Update DCR-003 disposition |
| PC-SD-019 | Follow-up Management Screen Specifications | Reconcile activity fields and lifecycle |
| PC-SD-029 | UI-to-Data Mapping Register | Map follow-up fields to entities |
| PC-SD-030 | Role-Based Access Control and Permission Matrix | Confirm follow-up permissions |
| PC-SD-031 | Business Workflow Status and Transition Matrix | Reconcile activity statuses |
| PC-SD-035 | Data Model Relationship Decision Register | Record DMD-003 outcome |

## 20. Reconciliation and Validation Plan

The following activities are required before the design can be finalized:

1. Confirm the supported business contexts for follow-up activities.
2. Confirm whether a follow-up may relate to multiple business records.
3. Review existing FollowUpActivity attributes and references.
4. Confirm the responsible-user relationship.
5. Decide whether scheduling history requires a separate entity.
6. Confirm the activity status catalogue.
7. Define completion and cancellation validation rules.
8. Reconcile the design with the audit model.
9. Update the logical ERD.
10. Update the data dictionary and database constraints.
11. Reconcile the physical schema.
12. Review the corresponding screen and workflow specifications.

## 21. Recommendation and Decision Status

A dedicated FollowUpActivity entity is recommended as the central record for planned and completed follow-up actions.

The preferred initial design uses explicit foreign-key associations to supported business record types. This approach provides clear business context and referential integrity.

The activity's identity should remain stable during ordinary rescheduling, and completed or cancelled activities should remain available for historical reference.

A separate history entity should be introduced only if the detailed scheduling and status history cannot be adequately supported by the existing audit design.

**DMD-003 status: Proposed resolution documented – Pending business and technical validation.**

The proposed model must be reconciled with the existing logical data model, ERD, data dictionary, constraints, physical schema, screen specifications, workflow matrix and audit design before implementation.

## 22. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 26 February 2027 | Initial follow-up activity association data model proposal | Draft – For Design Review and Validation |

**End of Document**
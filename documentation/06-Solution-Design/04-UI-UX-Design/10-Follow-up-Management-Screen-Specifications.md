# Follow-up Management Screen Specifications

## Document Control

| Attribute | Details |
|---|---|
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Document ID | PC-SD-019 |
| Document Name | Follow-up Management Screen Specifications |
| Version | 1.0 |
| Date | 07 February 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Document Status | Draft – For Design Review |
| Related Documents | PC-RA-003, PC-RA-004, PC-RA-005, PC-RA-006, PC-RA-007, PC-SD-002, PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-008, PC-SD-010, PC-SD-011, PC-SD-016, PC-SD-017, PC-SD-018 |

---

## 1. Purpose

This document defines the screen-level UI specifications for the Follow-up Management module within PropConnect.

The module provides a structured mechanism for creating, scheduling, assigning, tracking and completing follow-up activities associated with customers and operational business records.

It enables authorized users to review upcoming and overdue activities, record interaction outcomes, maintain activity history and monitor follow-up responsibilities.

## 2. Business Context

Real estate consultancy operations involve repeated communication with buyers, tenants, property owners and sellers.

Follow-up activities may relate to:

- New enquiries.
- Customer requirements.
- Lead qualification.
- Property recommendations.
- Site visit coordination.
- Negotiation progress.
- Transaction milestones.

Without a structured follow-up mechanism, important customer interactions and pending actions may be difficult to track.

PropConnect will provide a centralized follow-up workspace to improve activity visibility, ownership and continuity of communication.

## 3. Scope

### 3.1 In Scope

- Follow-up activity creation.
- Follow-up scheduling.
- Activity assignment.
- Upcoming follow-up view.
- Overdue follow-up view.
- Follow-up completion.
- Interaction outcome recording.
- Rescheduling.
- Cancellation.
- Follow-up history.
- Related customer and business record navigation.
- In-application reminders, subject to notification design.

### 3.2 Out of Scope

- Automated telephone calling.
- Call recording.
- WhatsApp or SMS automation.
- External email campaign management.
- Marketing automation.
- AI-generated conversation summaries.
- Predictive customer engagement scoring.
- Calendar synchronization with external platforms unless separately approved.

## 4. Screen Inventory

| Screen ID | Screen Name | Purpose |
|---|---|---|
| SCR-047 | Follow-up Dashboard | View follow-up workload and activity summaries |
| SCR-048 | Follow-up List | Search and manage follow-up activities |
| SCR-049 | Create Follow-up | Schedule a new follow-up |
| SCR-050 | Follow-up Details | View complete activity information |
| SCR-051 | Edit Follow-up | Update permitted activity information |
| SCR-052 | Complete Follow-up | Record interaction outcome |
| SCR-053 | Reschedule Follow-up | Change a pending activity date and time |
| SCR-054 | Follow-up History | Review completed and historical activities |

## 5. User Roles and Access

| User Role | Proposed Access |
|---|---|
| Business Owner / Sponsor | View authorized follow-up summaries |
| Sales Manager | View team follow-ups and manage permitted activities |
| Real Estate Agent | View and manage assigned follow-ups |
| Operations Coordinator | Review and coordinate permitted follow-up activities |
| System Administrator | Manage relevant system configuration |

Users must only access follow-up records within their authorized data scope.

## 6. Follow-up Dashboard – SCR-047

### 6.1 Purpose

The Follow-up Dashboard provides a consolidated overview of pending, completed and overdue follow-up activities.

It helps users identify actions requiring attention.

### 6.2 Proposed Screen Layout

```text
+-----------------------------------------------------------+
| Follow-up Dashboard                              [+ New Follow-up]|
+-----------------------------------------------------------+
| Due Today | Upcoming | Overdue | Completed                      |
+-----------------------------------------------------------+
| My Follow-ups                         | Team Follow-ups          |
+-----------------------------------------------------------+
| Today's Activities                                               |
| Time | Customer | Related Record | Activity Type | Status        |
+-----------------------------------------------------------+
| Overdue Activities                                               |
| Customer | Related Record | Due Date | Assigned Agent | Action   |
+-----------------------------------------------------------+
| Recent Completed Follow-ups                                      |
+-----------------------------------------------------------+
```

### 6.3 Dashboard Indicators

| Indicator ID | Indicator | Description |
|---|---|---|
| FDB-001 | Due Today | Follow-ups scheduled for the current date |
| FDB-002 | Upcoming | Pending follow-ups scheduled for future dates |
| FDB-003 | Overdue | Pending follow-ups whose due date/time has passed |
| FDB-004 | Completed | Follow-ups completed within the selected period |
| FDB-005 | My Follow-ups | Activities assigned to the logged-in user |
| FDB-006 | Team Follow-ups | Activities within the user's authorized team scope |

### 6.4 Dashboard Behaviour

- Dashboard information should reflect the logged-in user's permissions.
- Users should be able to open the relevant follow-up record.
- Summary counts should follow consistent status and date definitions.
- Date and time values should use the configured business timezone.
- The dashboard should provide navigation to the full follow-up list.
- Completed activities should not appear as pending.

## 7. Follow-up List – SCR-048

### 7.1 Purpose

Provides a searchable and filterable list of follow-up activities.

### 7.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Follow-ups                                      [+ New Follow-up]|
+----------------------------------------------------------------+
| Search... [Status] [Activity Type] [Assigned Agent]             |
| [Due Date] [Related Record Type]                [Clear Filters]  |
+----------------------------------------------------------------+
| Activity ID | Customer | Type | Due Date | Agent | Status        |
|----------------------------------------------------------------|
| FUP-001     | Example  | Call | Date     | Agent A | Pending     |
| FUP-002     | Example  | Visit| Date     | Agent B | Completed   |
+----------------------------------------------------------------+
|                         Pagination                             |
+----------------------------------------------------------------+
```

### 7.3 Screen Elements

| Element ID | Element | Description |
|---|---|---|
| FLS-001 | Page Header | Display follow-up management title |
| FLS-002 | New Follow-up Button | Open creation form |
| FLS-003 | Search Field | Search follow-up records |
| FLS-004 | Status Filter | Filter activity status |
| FLS-005 | Activity Type Filter | Filter by activity category |
| FLS-006 | Assigned Agent Filter | Filter responsible agent |
| FLS-007 | Due Date Filter | Filter scheduled date range |
| FLS-008 | Related Record Filter | Filter by related business record |
| FLS-009 | Follow-up Table | Display matching records |
| FLS-010 | Row Actions | View, edit, complete or reschedule |
| FLS-011 | Pagination | Navigate results |

### 7.4 Proposed Table Columns

| Column | Description |
|---|---|
| Activity ID | Unique follow-up reference |
| Customer | Related customer |
| Related Record | Enquiry, lead, opportunity or other supported record |
| Activity Type | Call, meeting, visit coordination or other configured type |
| Scheduled Date | Follow-up date |
| Scheduled Time | Follow-up time |
| Assigned Agent | Responsible agent |
| Priority | Configured activity priority |
| Status | Pending, Completed, Overdue or Cancelled |
| Actions | Available operations |

### 7.5 Search and Filters

Search should support:

- Follow-up reference.
- Customer name.
- Related record reference.
- Agent name.
- Activity subject.

Proposed filters:

| Filter | Values |
|---|---|
| Status | Pending, Completed, Overdue, Cancelled |
| Activity Type | Call, Meeting, Email, Site Visit Coordination, Other |
| Priority | Low, Medium, High |
| Assigned Agent | Active agent list |
| Due Date | Date range |
| Related Record Type | Enquiry, Lead, Opportunity, Customer, Transaction |

The exact activity categories must be reconciled with the business rules and data dictionary.

## 8. Create Follow-up Screen – SCR-049

### 8.1 Purpose

Allows authorized users to schedule a follow-up activity.

### 8.2 Form Sections

1. Activity Information.
2. Customer and Related Record.
3. Assignment.
4. Schedule.
5. Priority and Instructions.

### 8.3 Activity Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| FUF-001 | Activity ID | System Generated | Yes | Unique activity reference |
| FUF-002 | Activity Type | Dropdown | Yes | Type of follow-up |
| FUF-003 | Subject | Text | Yes | Short activity description |
| FUF-004 | Description | Text Area | No | Additional activity details |
| FUF-005 | Priority | Dropdown | Yes | Configured priority |

### 8.4 Customer and Related Record

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| FUF-006 | Customer | Customer Lookup | Conditional | Related customer |
| FUF-007 | Related Record Type | Dropdown | Conditional | Type of linked business record |
| FUF-008 | Related Record | Lookup | Conditional | Selected business record |

The form should support relevant relationships without requiring every follow-up to have multiple unrelated record references.

Where a follow-up is associated with an enquiry or lead, the customer relationship should be available through the relevant business record where possible.

### 8.5 Assignment

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| FUF-009 | Assigned Agent | Agent Lookup | Yes | Responsible agent |
| FUF-010 | Created By | System Generated | Yes | User creating the activity |

The default assigned agent may be suggested from the related business record, but the system must validate the selection.

### 8.6 Schedule

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| FUF-011 | Scheduled Date | Date | Yes | Planned activity date |
| FUF-012 | Scheduled Time | Time | Conditional | Planned activity time |
| FUF-013 | Reminder Setting | Dropdown | No | Reminder preference |
| FUF-014 | Reminder Date/Time | DateTime | Conditional | Reminder schedule |

### 8.7 Validation Rules

- Activity type is mandatory.
- Subject is mandatory.
- Scheduled date is mandatory.
- Assigned agent is mandatory.
- Related record references must be valid.
- The selected agent must be eligible for the activity.
- Reminder time must be valid relative to the scheduled activity.
- Invalid or incomplete information must not be saved.
- The system must prevent accidental duplicate submission.

## 9. Follow-up Details Screen – SCR-050

### 9.1 Purpose

Displays complete information about an individual follow-up activity.

### 9.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Follow-ups > Activity Details                                    |
+----------------------------------------------------------------+
| Activity Subject                         [Edit] [Complete]       |
| Activity ID | Status | Priority                                  |
+----------------------------------------------------------------+
| Schedule Information                                             |
| Scheduled Date | Scheduled Time | Reminder                       |
+----------------------------------------------------------------+
| Customer and Related Record                                      |
+----------------------------------------------------------------+
| Assignment Information                                           |
| Assigned Agent | Created By | Created Date                       |
+----------------------------------------------------------------+
| Activity Description                                             |
+----------------------------------------------------------------+
| Completion Outcome                                               |
+----------------------------------------------------------------+
| Activity History                                                 |
+----------------------------------------------------------------+
```

### 9.3 Information Sections

| Section | Description |
|---|---|
| Activity Summary | Activity ID, subject, type and status |
| Schedule | Date, time and reminder information |
| Customer Details | Associated customer |
| Related Record | Enquiry, lead or other supported reference |
| Assignment | Responsible agent |
| Activity Description | Notes and instructions |
| Completion Outcome | Recorded result |
| Audit History | Creation and modification events |

### 9.4 Available Actions

Depending on status and user permissions:

- Edit.
- Complete.
- Reschedule.
- Cancel.
- View Related Record.

Completed and cancelled activities should not be editable through the normal pending-activity workflow.

## 10. Edit Follow-up Screen – SCR-051

### 10.1 Purpose

Allows authorized users to update a pending follow-up.

### 10.2 Editable Fields

- Activity type.
- Subject.
- Description.
- Related record, subject to validation.
- Assigned agent.
- Scheduled date and time.
- Priority.
- Reminder settings.

### 10.3 Update Workflow

1. User opens a pending follow-up.
2. User selects Edit.
3. System loads the existing activity.
4. User modifies permitted fields.
5. System validates the changes.
6. User saves the update.
7. System records the change.
8. Updated activity details are displayed.

### 10.4 Update Controls

- Activity ID must remain unchanged.
- Completed activities must not be reopened through ordinary editing.
- Schedule changes must be auditable.
- Changes to assigned agent must follow assignment permissions.
- Related record changes must preserve data integrity.

## 11. Complete Follow-up Screen – SCR-052

### 11.1 Purpose

Allows an agent or authorized user to record the outcome of a follow-up activity.

### 11.2 Completion Form

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| FCF-001 | Activity ID | Derived | Yes | Selected follow-up |
| FCF-002 | Completion Date/Time | System Generated | Yes | Actual completion timestamp |
| FCF-003 | Outcome | Dropdown | Yes | Interaction result |
| FCF-004 | Interaction Notes | Text Area | Yes | Summary of the activity |
| FCF-005 | Next Action Required | Boolean | Yes | Indicates another action is required |
| FCF-006 | Next Follow-up Date | Date | Conditional | Next planned activity date |
| FCF-007 | Next Follow-up Notes | Text Area | Conditional | Description of next action |

### 11.3 Proposed Outcomes

| Outcome | Description |
|---|---|
| Contact Established | Successful communication |
| No Response | Customer or contact did not respond |
| Call Back Requested | Contact requested another interaction |
| Information Shared | Requested information was provided |
| Further Discussion Required | Additional discussion is needed |
| Meeting Arranged | A meeting has been scheduled |
| Not Interested | Contact expressed no further interest |
| Other | Alternative outcome with explanation |

These values are proposed and require business validation.

### 11.4 Completion Workflow

1. User opens a pending follow-up.
2. User selects Complete.
3. System displays completion form.
4. User selects outcome.
5. User records interaction notes.
6. User indicates whether another action is required.
7. If another action is required, the user schedules a new follow-up.
8. User confirms completion.
9. System updates activity status.
10. System records completion information.
11. The completed activity becomes available in history.

### 11.5 Validation Rules

- Only eligible pending activities can be completed.
- Completion outcome is mandatory.
- Interaction notes are mandatory.
- Next follow-up date is required when another follow-up is explicitly scheduled.
- Completion timestamp must be system-generated.
- Completion must be auditable.
- Completing an activity must not automatically close the associated enquiry, lead or opportunity.

## 12. Reschedule Follow-up Screen – SCR-053

### 12.1 Purpose

Allows authorized users to change the schedule of a pending follow-up.

### 12.2 Reschedule Form

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| RFS-001 | Activity ID | Derived | Yes | Selected activity |
| RFS-002 | Existing Schedule | Derived | Yes | Current date and time |
| RFS-003 | New Scheduled Date | Date | Yes | Revised date |
| RFS-004 | New Scheduled Time | Time | Conditional | Revised time |
| RFS-005 | Reschedule Reason | Dropdown | Yes | Reason for change |
| RFS-006 | Additional Notes | Text Area | No | Explanation |

### 12.3 Proposed Reschedule Reasons

- Customer requested change.
- Agent unavailable.
- Scheduling conflict.
- Operational requirement.
- Other.

### 12.4 Reschedule Workflow

1. User opens a pending follow-up.
2. User selects Reschedule.
3. System displays existing schedule.
4. User enters new date and time.
5. User selects a reason.
6. System validates the new schedule.
7. User confirms the change.
8. System updates the scheduled activity.
9. System records the previous and revised schedule in history.
10. Reminder settings are recalculated where applicable.

Rescheduling must not create an additional duplicate activity unless the business process explicitly requires a separate activity.

## 13. Follow-up History Screen – SCR-054

### 13.1 Purpose

Provides historical visibility of completed, cancelled and previously scheduled follow-up activities.

### 13.2 Proposed Table Columns

| Column | Description |
|---|---|
| Activity ID | Unique reference |
| Subject | Activity description |
| Customer | Related customer |
| Related Record | Linked business record |
| Assigned Agent | Responsible agent |
| Scheduled Date | Original or current scheduled date |
| Completion Date | Actual completion timestamp |
| Outcome | Recorded result |
| Status | Completed or Cancelled |
| Created By | Activity creator |

### 13.3 History Behaviour

- Historical activities should be read-only for ordinary users.
- Authorized users can review historical outcomes.
- Schedule changes should remain traceable.
- Completed activities should remain linked to their business records.
- History should support filtering by customer, agent, activity type and date range.

## 14. Follow-up Status Lifecycle

### 14.1 Proposed Status Values

| Status | Description |
|---|---|
| Pending | Activity is scheduled and awaiting completion |
| Completed | Activity has been completed |
| Overdue | Pending activity has passed its due date/time |
| Cancelled | Activity has been cancelled |

Overdue should preferably be derived from a pending activity's scheduled date/time rather than treated as an unrelated manually assigned status.

### 14.2 Status Transition

```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> Completed: Complete activity
    Pending --> Cancelled: Cancel activity
    Pending --> Overdue: Scheduled time passed
    Overdue --> Completed: Complete activity
    Overdue --> Cancelled: Cancel activity
    Overdue --> Pending: Reschedule
```

Rescheduling should update the activity's schedule and return its effective status to Pending when the revised schedule is in the future.

## 15. Notifications and Reminders

### 15.1 Proposed Reminder Behaviour

- Reminders may be displayed before scheduled activities.
- Overdue activities should be highlighted.
- Agents should be able to identify their upcoming actions.
- Managers may review team-level follow-up status.
- Reminder preferences should be configurable.

### 15.2 Notification Events

| Event | Intended Recipient |
|---|---|
| New follow-up assigned | Assigned agent |
| Follow-up rescheduled | Assigned agent |
| Follow-up due | Assigned agent |
| Follow-up overdue | Assigned agent and authorized manager |
| Follow-up completed | Relevant authorized users, where appropriate |

Notification timing and delivery channels require validation.

## 16. Data Relationships

| Entity | Relationship Purpose |
|---|---|
| FollowUpActivity | Main follow-up record |
| Customer | Associated customer |
| Enquiry | Related enquiry, where applicable |
| Lead | Related lead, where applicable |
| Opportunity | Related opportunity, where applicable |
| AgentProfile | Responsible agent |
| User | Activity creator and modifier |
| SiteVisit | Related visit activity, where supported |
| Transaction | Related transaction activity, where supported |
| AuditEvent | Activity change history |

The existing FollowUpActivity model contains multiple possible business record references. Its relationship strategy must be reconciled before implementation to ensure that invalid combinations and orphaned references cannot be created.

## 17. Audit and Data Integrity

The system should record:

- Follow-up creation.
- Follow-up updates.
- Assignment changes.
- Schedule changes.
- Completion.
- Cancellation.
- Outcome recording.
- Reminder configuration changes.

Audit information should include the acting user, event timestamp, affected activity and relevant change details.

The system must preserve historical activity information even when the associated customer, agent or business record becomes inactive.

## 18. Security and Privacy

- Users should only access permitted follow-up records.
- Interaction notes may contain sensitive customer information and must be protected.
- Agents should see their authorized activities.
- Managers should see activities within their permitted scope.
- Completed and cancelled records should not be modified without authorized correction procedures.
- Audit history must be protected from unauthorized changes.
- Backend authorization must enforce access restrictions.

## 19. Screen-to-Requirement Traceability

| Screen | Business Capability | Related Use Case |
|---|---|---|
| SCR-047 | Follow-up Overview | UC-011, UC-003 |
| SCR-048 | Follow-up Search and Management | UC-011 |
| SCR-049 | Create Follow-up | UC-011 |
| SCR-050 | Follow-up Details | UC-011 |
| SCR-051 | Update Follow-up | UC-011 |
| SCR-052 | Complete Follow-up | UC-011 |
| SCR-053 | Reschedule Follow-up | UC-011 |
| SCR-054 | Follow-up History | UC-011, UC-018 |

Detailed FR, NFR, business rule, user story and test case mapping will be completed during consolidated UI traceability.

## 20. Screen-Level Acceptance Criteria

### 20.1 Dashboard and List

| AC ID | Acceptance Criterion |
|---|---|
| AC-FU-001 | Authorized users can access the follow-up dashboard. |
| AC-FU-002 | Dashboard displays pending, upcoming, overdue and completed counts. |
| AC-FU-003 | Users can access their permitted follow-up records. |
| AC-FU-004 | Users can search and filter follow-up activities. |
| AC-FU-005 | Overdue activities are distinguishable from upcoming activities. |

### 20.2 Creation and Management

| AC ID | Acceptance Criterion |
|---|---|
| AC-FU-006 | Authorized users can create follow-up activities. |
| AC-FU-007 | Mandatory activity information is validated. |
| AC-FU-008 | Follow-ups can be associated with supported business records. |
| AC-FU-009 | Follow-up assignment is validated. |
| AC-FU-010 | Authorized users can update pending activities. |

### 20.3 Completion and Rescheduling

| AC ID | Acceptance Criterion |
|---|---|
| AC-FU-011 | Eligible activities can be completed. |
| AC-FU-012 | Completion outcome and interaction notes are captured. |
| AC-FU-013 | Users can schedule a subsequent follow-up when required. |
| AC-FU-014 | Authorized users can reschedule pending activities. |
| AC-FU-015 | Reschedule reasons are recorded. |
| AC-FU-016 | Previous schedule information remains traceable. |
| AC-FU-017 | Completing a follow-up does not automatically close its related business record. |

### 20.4 History and Security

| AC ID | Acceptance Criterion |
|---|---|
| AC-FU-018 | Completed and cancelled activities remain available in history. |
| AC-FU-019 | Activity history is linked to the relevant business record. |
| AC-FU-020 | Unauthorized users cannot modify follow-up records. |
| AC-FU-021 | Important activity changes are auditable. |
| AC-FU-022 | Reminder behaviour follows configured preferences. |

## 21. Open Design Decisions

| ID | Decision Area | Current Position |
|---|---|---|
| UXD-083 | Supported activity types | Requires business validation |
| UXD-084 | Mandatory customer relationship | Requires process validation |
| UXD-085 | Multiple related record references | Requires database reconciliation |
| UXD-086 | Follow-up reminder intervals | Pending validation |
| UXD-087 | Overdue calculation and timezone | Requires technical validation |
| UXD-088 | Follow-up completion outcomes | Requires business validation |
| UXD-089 | Follow-up cancellation reasons | Pending validation |
| UXD-090 | Rescheduling permissions | Requires role validation |
| UXD-091 | Follow-up assignment inheritance | Requires process validation |
| UXD-092 | Notification channels | Subject to integration decisions |
| UXD-093 | Historical activity retention | Requires data governance validation |

## 22. Design Validation Checklist

| Validation Area | Status |
|---|---|
| Follow-up dashboard | Pending |
| Follow-up list | Pending |
| Activity creation | Pending |
| Customer and record association | Pending |
| Agent assignment | Pending |
| Follow-up details | Pending |
| Activity editing | Pending |
| Completion workflow | Pending |
| Completion outcomes | Pending |
| Rescheduling workflow | Pending |
| Overdue calculation | Pending |
| Reminder behaviour | Pending |
| Follow-up history | Pending |
| Role-based access | Pending |
| Audit and data integrity | Pending |

## 23. Conclusion

This document defines the proposed screen-level specifications for Follow-up Management.

It establishes a centralized activity lifecycle covering scheduling, assignment, completion, rescheduling, cancellation, reminders and historical tracking.

The next activity will address Property Search and Matching screen specifications, covering customer preferences, property search criteria, matching results, shortlist management and property recommendation workflows.

---

**End of Document**
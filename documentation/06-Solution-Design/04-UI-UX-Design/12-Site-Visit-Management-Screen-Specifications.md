# Site Visit Management Screen Specifications

## Document Control

| Attribute | Details |
|---|---|
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Document ID | PC-SD-021 |
| Document Name | Site Visit Management Screen Specifications |
| Version | 1.0 |
| Date | 09 February 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Document Status | Draft – For Design Review |
| Related Documents | PC-RA-003, PC-RA-004, PC-RA-005, PC-RA-006, PC-RA-007, PC-SD-002, PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-008, PC-SD-010, PC-SD-011, PC-SD-017, PC-SD-018, PC-SD-019, PC-SD-020 |

---

## 1. Purpose

This document defines the screen-level UI specifications for Site Visit Management within PropConnect.

The module enables authorized users to schedule property visits, coordinate customers and agents, maintain visit details, track visit status, record customer feedback and manage follow-up actions arising from visits.

It establishes the screen structure, information fields, workflow, validations, permissions and acceptance criteria required to support the site visit lifecycle.

## 2. Business Context

Property visits are an important part of the residential real estate consultancy lifecycle.

After identifying and shortlisting potentially suitable properties, an agent may coordinate a visit between the customer and the relevant property representative.

The process involves:

- Selecting a property.
- Identifying the customer.
- Coordinating with the responsible agent.
- Scheduling a date and time.
- Recording visit participants.
- Confirming visit arrangements.
- Tracking visit completion or cancellation.
- Recording customer feedback.
- Creating subsequent follow-up activities.

PropConnect will provide a centralized mechanism for coordinating and tracking these activities.

The platform records visit coordination information. It does not independently verify property access, physical condition, ownership or customer attendance.

## 3. Scope

### 3.1 In Scope

- Site visit scheduling.
- Customer and property association.
- Agent assignment.
- Participant management.
- Visit date and time management.
- Visit status tracking.
- Visit confirmation.
- Rescheduling.
- Cancellation.
- Visit completion.
- Customer feedback recording.
- Post-visit follow-up initiation.
- Visit history.
- Calendar-style visit overview, subject to UI design validation.

### 3.2 Out of Scope

- GPS-based agent tracking.
- Automated route optimization.
- Property inspection and certification.
- Legal or ownership verification.
- Automatic property access authorization.
- External calendar synchronization unless approved.
- Customer self-service visit booking in the initial release.
- Automated customer messaging through third-party platforms.
- Travel expense management.

## 4. Screen Inventory

| Screen ID | Screen Name | Purpose |
|---|---|---|
| SCR-064 | Site Visit Dashboard | View visit summaries and upcoming activities |
| SCR-065 | Site Visit List | Search and manage site visits |
| SCR-066 | Schedule Site Visit | Create a new visit schedule |
| SCR-067 | Site Visit Details | View complete visit information |
| SCR-068 | Edit Site Visit | Update permitted visit details |
| SCR-069 | Reschedule Site Visit | Change an existing visit schedule |
| SCR-070 | Cancel Site Visit | Record visit cancellation |
| SCR-071 | Complete Site Visit | Record visit completion and outcome |
| SCR-072 | Visit Feedback and History | Review feedback and historical visits |

## 5. User Roles and Access

| User Role | Proposed Access |
|---|---|
| Business Owner / Sponsor | View authorized visit summaries |
| Sales Manager | Review team visits and manage permitted schedules |
| Real Estate Agent | View and manage assigned visits |
| Operations Coordinator | Coordinate visit schedules and participants |
| System Administrator | Manage relevant system configuration |

Agents should only access visits within their authorized responsibility.

Managers and coordinators may view wider operational information according to their permissions.

## 6. Site Visit Dashboard – SCR-064

### 6.1 Purpose

Provides a consolidated view of site visit activities and upcoming schedules.

### 6.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Site Visits                                  [+ Schedule Visit] |
+----------------------------------------------------------------+
| Scheduled Today | Upcoming | Completed | Cancelled              |
+----------------------------------------------------------------+
| Today's Visits                                                  |
| Time | Customer | Property | Agent | Status | Action            |
+----------------------------------------------------------------+
| Upcoming Visits                                                 |
| Date | Time | Customer | Property | Agent | Status              |
+----------------------------------------------------------------+
| Visit Follow-up Required                                        |
| Customer | Property | Visit Date | Feedback Status              |
+----------------------------------------------------------------+
```

### 6.3 Dashboard Indicators

| Indicator ID | Indicator | Description |
|---|---|---|
| SVD-001 | Scheduled Today | Visits scheduled for the current date |
| SVD-002 | Upcoming Visits | Future scheduled visits |
| SVD-003 | Completed Visits | Visits marked completed |
| SVD-004 | Cancelled Visits | Visits cancelled |
| SVD-005 | Rescheduled Visits | Visits whose schedules were changed |
| SVD-006 | Feedback Pending | Completed visits awaiting feedback |
| SVD-007 | My Visits | Visits assigned to the logged-in agent |

### 6.4 Dashboard Behaviour

- Display visit information according to user permissions.
- Allow users to navigate to individual visit records.
- Clearly distinguish upcoming, completed and cancelled visits.
- Highlight visits requiring coordination or feedback.
- Use the configured business timezone.
- Ensure dashboard counts follow consistent visit status definitions.

## 7. Site Visit List – SCR-065

### 7.1 Purpose

Provides a searchable and filterable list of site visits.

### 7.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Site Visits                                  [+ Schedule Visit] |
+----------------------------------------------------------------+
| Search... [Visit Status] [Date Range] [Agent]                   |
| [Customer] [Property] [Location]                [Clear Filters]  |
+----------------------------------------------------------------+
| Visit ID | Customer | Property | Date | Agent | Status          |
|----------------------------------------------------------------|
| SV-001   | Example  | Property A | Date | Agent A | Scheduled    |
| SV-002   | Example  | Property B | Date | Agent B | Completed    |
+----------------------------------------------------------------+
|                         Pagination                             |
+----------------------------------------------------------------+
```

### 7.3 Screen Elements

| Element ID | Element | Description |
|---|---|---|
| SVL-001 | Page Header | Display site visit title |
| SVL-002 | Schedule Visit Button | Open scheduling form |
| SVL-003 | Search Field | Search visit records |
| SVL-004 | Status Filter | Filter by visit status |
| SVL-005 | Date Range Filter | Filter by visit date |
| SVL-006 | Agent Filter | Filter by assigned agent |
| SVL-007 | Customer Filter | Filter by customer |
| SVL-008 | Property Filter | Filter by property |
| SVL-009 | Location Filter | Filter by property location |
| SVL-010 | Visit Table | Display matching records |
| SVL-011 | Row Actions | View, edit, reschedule or cancel |
| SVL-012 | Pagination | Navigate result pages |

### 7.4 Proposed Table Columns

| Column | Description |
|---|---|
| Visit ID | Unique visit reference |
| Customer | Associated customer |
| Property | Property being visited |
| Property Location | Recorded property location |
| Visit Date | Scheduled date |
| Visit Time | Scheduled time |
| Assigned Agent | Responsible agent |
| Visit Status | Current visit status |
| Feedback Status | Feedback recorded or pending |
| Actions | Available operations |

## 8. Schedule Site Visit – SCR-066

### 8.1 Purpose

Allows an authorized user to schedule a property visit for a customer.

### 8.2 Form Sections

1. Visit Information.
2. Customer Information.
3. Property Information.
4. Agent Assignment.
5. Participant Details.
6. Schedule.
7. Coordination Notes.

### 8.3 Visit Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| SVF-001 | Visit ID | System Generated | Yes | Unique visit reference |
| SVF-002 | Visit Type | Dropdown | Yes | Property visit or configured visit category |
| SVF-003 | Visit Purpose | Text Area | No | Reason for the visit |
| SVF-004 | Visit Status | System Controlled | Yes | Initial visit status |

### 8.4 Customer Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| SVF-005 | Customer | Customer Lookup | Yes | Customer attending the visit |
| SVF-006 | Related Enquiry | Lookup | No | Associated enquiry |
| SVF-007 | Related Lead | Lookup | No | Associated lead |
| SVF-008 | Related Opportunity | Lookup | No | Associated opportunity |
| SVF-009 | Customer Notes | Text Area | No | Relevant coordination notes |

### 8.5 Property Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| SVF-010 | Property | Property Lookup | Yes | Property selected for the visit |
| SVF-011 | Property Location | Derived | Yes | Recorded property location |
| SVF-012 | Property Owner / Representative | Lookup | Conditional | Relevant contact, where available |
| SVF-013 | Access Coordination Notes | Text Area | No | Visit access coordination information |

The system must not interpret the presence of a property record as proof that access has been authorized.

### 8.6 Agent Assignment

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| SVF-014 | Assigned Agent | Agent Lookup | Yes | Responsible agent |
| SVF-015 | Created By | System Generated | Yes | User creating the visit |

The selected agent must be active and authorized for the relevant activity.

### 8.7 Participant Details

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| SVF-016 | Participant Name | Text / Lookup | Conditional | Participant name |
| SVF-017 | Participant Type | Dropdown | Conditional | Customer, agent, owner representative or other |
| SVF-018 | Contact Details | Text | No | Participant contact information |

The customer and assigned agent should be represented through their existing relationships rather than unnecessarily duplicated as independent participant records.

### 8.8 Schedule Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| SVF-019 | Visit Date | Date | Yes | Planned visit date |
| SVF-020 | Start Time | Time | Yes | Planned start time |
| SVF-021 | End Time | Time | No | Planned end time |
| SVF-022 | Timezone | Configured | Yes | Applicable business timezone |
| SVF-023 | Coordination Notes | Text Area | No | Additional scheduling notes |

### 8.9 Validation Rules

- Customer must exist and be accessible.
- Property must exist and be accessible.
- Assigned agent must be active.
- Visit date must be valid.
- End time, if entered, must be later than start time.
- Required participant information must be valid.
- Relevant property status must be checked before scheduling.
- Potential agent scheduling conflicts should be identified.
- Duplicate visits should be identified for user review.
- Visit creation must be restricted to authorized users.

A scheduling conflict warning should not automatically reject a visit unless an approved business rule requires that behaviour.

## 9. Site Visit Details – SCR-067

### 9.1 Purpose

Displays the complete details of a site visit.

### 9.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Site Visits > Visit Details                                     |
+----------------------------------------------------------------+
| Visit Reference                         [Edit] [Reschedule]      |
| Date | Time | Status                                           |
+----------------------------------------------------------------+
| Customer Information                                             |
+----------------------------------------------------------------+
| Property Information                                             |
+----------------------------------------------------------------+
| Assigned Agent                                                   |
+----------------------------------------------------------------+
| Participants                                                     |
+----------------------------------------------------------------+
| Coordination Notes                                               |
+----------------------------------------------------------------+
| Visit Outcome and Feedback                                       |
+----------------------------------------------------------------+
| Activity History                                                 |
+----------------------------------------------------------------+
```

### 9.3 Information Sections

| Section | Description |
|---|---|
| Visit Summary | Reference, status and schedule |
| Customer | Customer details |
| Property | Property information and location |
| Assignment | Responsible agent |
| Participants | Associated visit participants |
| Coordination | Access and scheduling notes |
| Outcome | Completion result |
| Feedback | Customer feedback |
| History | Visit changes and activity records |

### 9.4 Available Actions

Depending on visit status and permissions:

- Edit Visit.
- Reschedule Visit.
- Cancel Visit.
- Complete Visit.
- View Customer.
- View Property.
- Create Follow-up.

## 10. Edit Site Visit – SCR-068

### 10.1 Purpose

Allows authorized users to update permitted information about an existing visit.

### 10.2 Editable Fields

- Visit purpose.
- Assigned agent.
- Participant details.
- Visit date and time.
- Coordination notes.
- Relevant related record references, subject to validation.

### 10.3 Update Workflow

1. User opens the visit details.
2. User selects Edit.
3. System retrieves the existing visit.
4. User updates permitted fields.
5. System validates the changes.
6. User saves the record.
7. System records the update.
8. Updated information is displayed.

### 10.4 Update Controls

- Visit ID must remain unchanged.
- Completed and cancelled visits must not be edited through the normal pending-visit workflow.
- Schedule changes must be traceable.
- Agent changes must follow assignment permissions.
- Historical information must remain available.

## 11. Reschedule Site Visit – SCR-069

### 11.1 Purpose

Allows authorized users to change the date or time of a scheduled visit.

### 11.2 Reschedule Form

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| SVR-001 | Visit Reference | Derived | Yes | Selected visit |
| SVR-002 | Existing Date | Derived | Yes | Current visit date |
| SVR-003 | Existing Time | Derived | Yes | Current visit time |
| SVR-004 | New Visit Date | Date | Yes | Revised date |
| SVR-005 | New Start Time | Time | Yes | Revised start time |
| SVR-006 | New End Time | Time | No | Revised end time |
| SVR-007 | Reschedule Reason | Dropdown | Yes | Reason for change |
| SVR-008 | Additional Notes | Text Area | No | Explanation |

### 11.3 Proposed Reschedule Reasons

- Customer requested change.
- Agent unavailable.
- Property representative unavailable.
- Scheduling conflict.
- Operational requirement.
- Other.

### 11.4 Workflow

1. User opens a scheduled visit.
2. User selects Reschedule.
3. System displays the existing schedule.
4. User enters a revised date and time.
5. User selects a reason.
6. System checks relevant scheduling constraints.
7. User confirms the change.
8. System updates the visit schedule.
9. System records the previous and revised schedule.
10. Relevant users can view the updated schedule.

Rescheduling must update the existing visit record rather than creating a duplicate visit unless a separate visit is intentionally required.

## 12. Cancel Site Visit – SCR-070

### 12.1 Purpose

Allows authorized users to cancel a scheduled visit and record the reason.

### 12.2 Cancellation Form

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| SVC-001 | Visit Reference | Derived | Yes | Selected visit |
| SVC-002 | Customer | Derived | Yes | Related customer |
| SVC-003 | Property | Derived | Yes | Related property |
| SVC-004 | Cancellation Reason | Dropdown | Yes | Reason for cancellation |
| SVC-005 | Additional Notes | Text Area | No | Explanation |
| SVC-006 | Cancelled By | System Generated | Yes | Acting user |
| SVC-007 | Cancellation Timestamp | System Generated | Yes | Cancellation timestamp |

### 12.3 Proposed Cancellation Reasons

- Customer cancelled.
- Agent unavailable.
- Property representative unavailable.
- Property no longer available.
- Scheduling conflict.
- Customer requirement changed.
- Other.

### 12.4 Cancellation Workflow

1. User opens a scheduled visit.
2. User selects Cancel Visit.
3. System displays cancellation confirmation.
4. User selects a reason.
5. User enters optional notes.
6. User confirms cancellation.
7. System updates visit status.
8. System records cancellation details.
9. Visit history remains accessible.

### 12.5 Cancellation Controls

- Completed visits cannot be cancelled through the normal workflow.
- Cancellation reason is mandatory.
- Cancellation must be auditable.
- Related customer, property and opportunity records must not be automatically closed.
- Any required subsequent follow-up should be created separately.

## 13. Complete Site Visit – SCR-071

### 13.1 Purpose

Allows authorized users to record that a site visit has taken place and capture its outcome.

### 13.2 Completion Form

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| SVCF-001 | Visit Reference | Derived | Yes | Selected visit |
| SVCF-002 | Actual Visit Date | Date | Yes | Actual visit date |
| SVCF-003 | Completion Timestamp | System Generated | Yes | Completion timestamp |
| SVCF-004 | Visit Outcome | Dropdown | Yes | Recorded visit outcome |
| SVCF-005 | Attendance Status | Dropdown | Yes | Attendance information |
| SVCF-006 | Customer Feedback | Text Area | No | Customer response |
| SVCF-007 | Agent Notes | Text Area | No | Agent observations |
| SVCF-008 | Further Interest | Dropdown | No | Customer's expressed interest |
| SVCF-009 | Next Action Required | Boolean | Yes | Indicates whether further action is required |

### 13.3 Proposed Visit Outcomes

- Customer Interested.
- Customer Not Interested.
- Further Discussion Required.
- Additional Visit Requested.
- Property Not Suitable.
- Visit Completed – Outcome Pending.
- Other.

### 13.4 Proposed Attendance Values

- Attended.
- Customer Did Not Attend.
- Agent Did Not Attend.
- Visit Partially Attended.
- Attendance Not Confirmed.

### 13.5 Completion Workflow

1. User opens a scheduled visit.
2. User selects Complete Visit.
3. System displays the completion form.
4. User enters actual visit information.
5. User records attendance.
6. User selects the visit outcome.
7. User enters feedback and notes.
8. User indicates whether another action is required.
9. User confirms completion.
10. System updates visit status.
11. System records the outcome and completion timestamp.
12. The visit becomes available in historical records.

### 13.6 Completion Controls

- Only eligible visits can be completed.
- Visit outcome is mandatory.
- Actual visit date is mandatory.
- Completion timestamp must be system-generated.
- Attendance must be recorded.
- Completion must be auditable.
- Completing a visit must not automatically close the associated opportunity or transaction.
- If further action is required, a separate follow-up may be created.

## 14. Visit Feedback and History – SCR-072

### 14.1 Purpose

Provides a consolidated view of visit outcomes, customer feedback and historical visit activity.

### 14.2 Information Display

| Information | Description |
|---|---|
| Visit Reference | Unique visit ID |
| Customer | Associated customer |
| Property | Visited property |
| Visit Date | Actual or scheduled date |
| Assigned Agent | Responsible agent |
| Attendance | Recorded attendance |
| Visit Outcome | Selected completion result |
| Customer Feedback | Recorded customer response |
| Next Action | Follow-up requirement |
| Updated By | User responsible for latest update |

### 14.3 History Behaviour

- Completed and cancelled visits remain available.
- Previous schedule changes remain traceable.
- Feedback should be associated with the relevant visit.
- Historical records should be read-only for ordinary users.
- Authorized users may review visit history from customer, property and opportunity records.
- Visit history must not be deleted through normal operational workflows.

## 15. Site Visit Status Lifecycle

### 15.1 Proposed Status Values

| Status | Description |
|---|---|
| Scheduled | Visit has been created and is awaiting coordination or confirmation |
| Confirmed | Visit arrangements have been confirmed |
| Rescheduled | Visit schedule has been changed |
| Completed | Visit has been completed and outcome recorded |
| Cancelled | Visit has been cancelled |
| No Show | Applicable participant did not attend |

### 15.2 Proposed Status Flow

```mermaid
stateDiagram-v2
    [*] --> Scheduled
    Scheduled --> Confirmed: Confirm arrangements
    Scheduled --> Rescheduled: Change schedule
    Confirmed --> Rescheduled: Change schedule
    Rescheduled --> Confirmed: Confirm revised schedule
    Scheduled --> Cancelled: Cancel visit
    Confirmed --> Cancelled: Cancel visit
    Scheduled --> NoShow: Record non-attendance
    Confirmed --> NoShow: Record non-attendance
    Scheduled --> Completed: Record completion
    Confirmed --> Completed: Record completion
    Rescheduled --> Completed: Record completion
    Completed --> [*]
    Cancelled --> [*]
    NoShow --> [*]
```

The exact transition rules, including whether a No Show status should be terminal or permit rescheduling, require business validation.

## 16. Participant Management

The SiteVisitParticipant entity should support recording additional visit participants.

Potential participant categories include:

- Customer.
- Customer representative.
- Assigned agent.
- Property owner.
- Owner representative.
- Other authorized participant.

The implementation should avoid duplicating customer and agent information unnecessarily.

Participant information must be linked to the visit and protected by appropriate access controls.

## 17. Data Relationships

| Entity | Relationship Purpose |
|---|---|
| SiteVisit | Main site visit record |
| Customer | Customer attending the visit |
| Property | Property being visited |
| AgentProfile | Assigned agent |
| SiteVisitParticipant | Additional visit participants |
| Opportunity | Related business opportunity, where applicable |
| Lead | Related lead, where applicable |
| Enquiry | Related enquiry, where applicable |
| PropertyShortlist | Source of shortlisted property, where applicable |
| FollowUpActivity | Subsequent follow-up activity |
| User | Visit creator and modifier |
| AuditEvent | Visit history and audit events |

The relationship between SiteVisit, SiteVisitParticipant and the customer, agent and property entities must be reconciled with the logical and physical data models before implementation.

## 18. Scheduling Conflict Management

The system should identify potential scheduling conflicts involving:

- Assigned agent availability.
- Existing visits assigned to the same agent.
- Overlapping visit schedules.
- Relevant configured scheduling constraints.

The initial release should provide conflict visibility to authorized users.

Automatic scheduling optimization is not included in the initial scope.

The system should distinguish a warning from a blocking validation rule. Blocking conditions must be based on approved business rules.

## 19. Notifications and Reminders

### 19.1 Proposed Notification Events

| Event | Intended Recipient |
|---|---|
| New visit scheduled | Assigned agent |
| Visit schedule changed | Assigned agent and relevant coordinator |
| Visit confirmed | Relevant authorized participants |
| Visit cancelled | Assigned agent and relevant coordinator |
| Visit approaching | Assigned agent |
| Visit completed | Relevant authorized users, where appropriate |
| Feedback pending | Assigned agent or responsible coordinator |

### 19.2 Notification Behaviour

- In-application notifications may be used where supported.
- Notification content should include visit reference, date, time and property.
- Notification recipients must be determined by permissions and responsibility.
- External email and SMS delivery require separate integration approval.
- Notifications must not expose unnecessary customer contact information.

## 20. Security and Privacy

- Only authorized users may create and manage site visits.
- Customer and property information must follow role-based access controls.
- Agents should access visits within their permitted responsibility.
- Participant contact information must be protected.
- Cancellation and completion actions must be permission-controlled.
- Visit history must remain protected from unauthorized modification.
- Backend authorization must enforce access restrictions.

## 21. Screen-to-Requirement Traceability

| Screen | Business Capability | Related Use Case |
|---|---|---|
| SCR-064 | Site Visit Overview | UC-013, UC-003 |
| SCR-065 | Site Visit Search and Management | UC-013 |
| SCR-066 | Schedule Site Visit | UC-013 |
| SCR-067 | Site Visit Details | UC-013 |
| SCR-068 | Update Site Visit | UC-013 |
| SCR-069 | Reschedule Site Visit | UC-013 |
| SCR-070 | Cancel Site Visit | UC-013 |
| SCR-071 | Complete Site Visit | UC-013 |
| SCR-072 | Visit Feedback and History | UC-013, UC-018 |

Detailed functional requirement, business rule, user story and test case mapping will be completed during consolidated UI traceability.

## 22. Screen-Level Acceptance Criteria

### 22.1 Dashboard and List

| AC ID | Acceptance Criterion |
|---|---|
| AC-SV-001 | Authorized users can access the site visit dashboard. |
| AC-SV-002 | Dashboard displays upcoming and completed visit summaries. |
| AC-SV-003 | Users can search and filter site visits. |
| AC-SV-004 | Visit records are displayed according to user permissions. |
| AC-SV-005 | Users can navigate to individual visit details. |

### 22.2 Scheduling and Management

| AC ID | Acceptance Criterion |
|---|---|
| AC-SV-006 | Authorized users can schedule a site visit. |
| AC-SV-007 | Customer and property associations are validated. |
| AC-SV-008 | An active eligible agent must be assigned. |
| AC-SV-009 | Mandatory visit schedule fields are validated. |
| AC-SV-010 | Potential scheduling conflicts are identified. |
| AC-SV-011 | Participant information can be recorded where applicable. |
| AC-SV-012 | Authorized users can update permitted visit information. |

### 22.3 Rescheduling and Cancellation

| AC ID | Acceptance Criterion |
|---|---|
| AC-SV-013 | Authorized users can reschedule eligible visits. |
| AC-SV-014 | Reschedule changes remain traceable. |
| AC-SV-015 | Authorized users can cancel eligible visits. |
| AC-SV-016 | Cancellation reason is mandatory. |
| AC-SV-017 | Cancelled visits remain available in history. |

### 22.4 Completion and Feedback

| AC ID | Acceptance Criterion |
|---|---|
| AC-SV-018 | Eligible visits can be marked completed. |
| AC-SV-019 | Attendance information is recorded. |
| AC-SV-020 | Visit outcome is mandatory. |
| AC-SV-021 | Customer feedback can be recorded. |
| AC-SV-022 | Subsequent follow-up can be initiated separately. |
| AC-SV-023 | Completing a visit does not automatically close the opportunity. |
| AC-SV-024 | Visit completion is auditable. |

### 22.5 Security and Integrity

| AC ID | Acceptance Criterion |
|---|---|
| AC-SV-025 | Unauthorized users cannot create or modify visits. |
| AC-SV-026 | Historical visit records remain available. |
| AC-SV-027 | Previous schedule changes remain traceable. |
| AC-SV-028 | Customer and participant information is protected. |

## 23. Open Design Decisions

| ID | Decision Area | Current Position |
|---|---|---|
| UXD-107 | Visit confirmation workflow | Requires business validation |
| UXD-108 | Participant categories | Requires business validation |
| UXD-109 | Agent scheduling conflict rules | Requires business validation |
| UXD-110 | Visit duration and time-slot handling | Pending validation |
| UXD-111 | Property representative coordination | Requires process validation |
| UXD-112 | No Show status behaviour | Requires business validation |
| UXD-113 | Visit cancellation permissions | Requires role validation |
| UXD-114 | Visit feedback fields | Requires business validation |
| UXD-115 | Calendar view requirements | Requires usability validation |
| UXD-116 | Notification timing and recipients | Pending validation |
| UXD-117 | SiteVisitParticipant relationship design | Requires database reconciliation |
| UXD-118 | Visit rescheduling history strategy | Requires data design validation |

## 24. Design Validation Checklist

| Validation Area | Status |
|---|---|
| Site visit dashboard | Pending |
| Site visit list | Pending |
| Scheduling form | Pending |
| Customer association | Pending |
| Property association | Pending |
| Agent assignment | Pending |
| Participant management | Pending |
| Visit details | Pending |
| Editing workflow | Pending |
| Rescheduling workflow | Pending |
| Cancellation workflow | Pending |
| Completion workflow | Pending |
| Attendance tracking | Pending |
| Feedback capture | Pending |
| Visit history | Pending |
| Scheduling conflict handling | Pending |
| Notifications | Pending |
| Role-based access | Pending |

## 25. Conclusion

This document defines the proposed screen-level specifications for Site Visit Management.

It establishes a structured workflow for visit scheduling, participant coordination, assignment, rescheduling, cancellation, completion, attendance and feedback.

The design maintains clear separation between a scheduled visit, an actual completed visit and any subsequent customer follow-up.

The next activity will address Negotiation Management screen specifications, covering negotiation records, offers, counteroffers, negotiation status, communication notes and progression towards a transaction.

---

**End of Document**
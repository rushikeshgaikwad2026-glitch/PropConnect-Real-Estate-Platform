# To-Be Follow-up Management Process Design

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-036 |
| Document Name | To-Be Follow-up Management Process Design |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 05 December 2026 |
| Document Status | Draft – For Analysis and Validation |
| Process Group | PG-007 – Follow-up Management |
| Related Process IDs | PR-025 to PR-028 |
| Related Documents | PC-PA-001, PC-PA-007, PC-PA-029, PC-PA-033, PC-PA-034, PC-PA-035 |

---

## 1. Purpose

This document defines the proposed future-state (To-Be) process design for Follow-up Management within the PropConnect platform.

The process establishes a structured mechanism for planning, scheduling, assigning, executing, monitoring and recording follow-up activities associated with customers, enquiries, leads, opportunities and other relevant business records.

The objective is to ensure that customer engagement activities are consistently tracked, assigned to responsible users and completed within expected timelines.

The proposed process will provide a centralized activity management capability, allowing agents and managers to understand what action is required, who is responsible, when it is due and what outcome was recorded.

The design covers:

- Follow-up activity creation.
- Follow-up scheduling and assignment.
- Activity prioritization.
- Follow-up reminders and notifications.
- Activity execution and outcome recording.
- Rescheduling and cancellation.
- Pending and overdue activity monitoring.
- Escalation and management review.
- Follow-up history and auditability.
- Management reporting and performance indicators.

## 2. Process Context

### 2.1 Process Overview

Follow-up Management is a cross-functional operational process that supports customer engagement throughout the consultancy lifecycle.

Follow-up activities may be generated during:

- Enquiry registration and qualification.
- Lead engagement.
- Opportunity management.
- Property search and matching.
- Site visit coordination.
- Negotiation.
- Transaction coordination.

A follow-up activity represents a planned action that requires attention from a responsible user.

Examples include:

- Calling a customer to understand property requirements.
- Sharing suitable property options.
- Obtaining feedback after a property visit.
- Confirming a customer's availability for a meeting.
- Following up on a commercial discussion.
- Requesting missing information.
- Checking the status of a pending customer decision.

The system must maintain a relationship between each follow-up activity and its relevant business record wherever applicable.

### 2.2 Process Group and Process Inventory

| Process Group ID | Process Group | Process ID | Process Name |
|---|---|---|---|
| PG-007 | Follow-up Management | PR-025 | Follow-up Activity Creation and Scheduling |
| PG-007 | Follow-up Management | PR-026 | Follow-up Assignment and Execution |
| PG-007 | Follow-up Management | PR-027 | Follow-up Monitoring and Escalation |
| PG-007 | Follow-up Management | PR-028 | Follow-up Rescheduling, Cancellation and Closure |

### 2.3 Process Triggers

The process may be triggered by:

- A user identifying a required customer action.
- An enquiry requiring additional information.
- A lead requiring further engagement.
- An opportunity requiring customer feedback.
- A site visit requiring post-visit communication.
- A negotiation requiring further discussion.
- A transaction requiring a coordination update.
- A scheduled follow-up reaching its due date.
- A manager creating an operational task.
- An existing follow-up requiring rescheduling.

### 2.4 Process Outcomes

The process may result in:

- Follow-up activity successfully completed.
- Follow-up activity rescheduled.
- Follow-up activity cancelled with a reason.
- Follow-up activity marked as unable to complete.
- Follow-up activity escalated.
- Customer interaction recorded.
- Further action generated.
- Related business record updated.

---

## 3. To-Be Process Objectives

| Objective ID | Objective | Expected Outcome |
|---|---|---|
| TFM-OBJ-001 | Centralize follow-up activity management. | One consistent view of pending and completed activities. |
| TFM-OBJ-002 | Standardize follow-up creation and scheduling. | Consistent activity records. |
| TFM-OBJ-003 | Establish clear activity ownership. | Defined responsibility for every assigned follow-up. |
| TFM-OBJ-004 | Provide reminders for upcoming activities. | Improved awareness of pending commitments. |
| TFM-OBJ-005 | Record activity outcomes. | Better visibility into customer engagement. |
| TFM-OBJ-006 | Monitor overdue follow-ups. | Reduced risk of missed customer interactions. |
| TFM-OBJ-007 | Support rescheduling and cancellation. | Controlled management of changing commitments. |
| TFM-OBJ-008 | Enable escalation of unresolved activities. | Improved management intervention. |
| TFM-OBJ-009 | Maintain a complete activity history. | Better continuity and traceability. |
| TFM-OBJ-010 | Provide follow-up performance reporting. | Improved operational oversight. |

## 4. Scope of the To-Be Process

### 4.1 In Scope

The following capabilities are included:

1. Follow-up activity creation.
2. Linking activities to customers, enquiries, leads and opportunities.
3. Linking activities to site visits and negotiations where applicable.
4. Activity type selection.
5. Activity priority assignment.
6. Due date and time scheduling.
7. Assignment to responsible users.
8. Reminder and notification management.
9. Activity execution tracking.
10. Activity outcome recording.
11. Rescheduling and cancellation.
12. Pending activity monitoring.
13. Overdue activity identification.
14. Escalation to managers.
15. Follow-up history and audit trail.
16. Management dashboards and reports.

### 4.2 Out of Scope

The following are outside the initial process boundary:

- Automated voice calling.
- Automated SMS or WhatsApp campaigns.
- Marketing campaign automation.
- Call recording and transcription.
- AI-generated customer communication.
- Predictive customer engagement scoring.
- Full calendar synchronization with external providers.
- Employee attendance monitoring.
- GPS-based agent tracking.
- Commission and incentive calculations.

External communication integrations may be evaluated as future enhancements.

---

## 5. Future-State Process Architecture

### 5.1 Subprocess 1 – Follow-up Activity Creation and Scheduling

A follow-up activity is created whenever a business interaction requires a future action.

The activity may be created manually by an authorized user or initiated from a related business workflow.

The system captures the activity type, linked business record, responsible user, due date, priority and relevant instructions.

### 5.2 Subprocess 2 – Follow-up Assignment and Execution

The activity is assigned to a responsible user.

The assigned user reviews the activity, performs the required action and records the outcome.

Where the activity cannot be completed, the user records the reason and determines whether rescheduling or escalation is required.

### 5.3 Subprocess 3 – Follow-up Monitoring and Escalation

The system monitors activity due dates and statuses.

Upcoming and overdue activities are highlighted through the user interface and configured notification mechanisms.

Managers review unresolved activities and initiate escalation or reassignment where necessary.

### 5.4 Subprocess 4 – Follow-up Rescheduling, Cancellation and Closure

Activities may be rescheduled when the planned action cannot be completed on time.

Activities may be cancelled when they are no longer required.

Completed, cancelled and otherwise closed activities retain their history for future reference and reporting.

---

## 6. Detailed To-Be Workflow

### 6.1 Stage 1 – Identify Follow-up Requirement

**Responsible Role:** Real Estate Agent / Operations Coordinator / Authorized Manager

The responsible user identifies an action that must be performed in relation to a customer or business record.

Examples include:

- Contacting a customer after an enquiry.
- Confirming property requirements.
- Sharing property options.
- Obtaining feedback after a site visit.
- Following up on negotiation discussions.
- Confirming a pending decision.
- Requesting additional information.

The user determines whether the action requires a follow-up activity in the system.

### 6.2 Stage 2 – Create Follow-up Activity

The user creates a new follow-up record.

The system captures:

- Activity title.
- Activity type.
- Description.
- Related customer.
- Related enquiry, lead or opportunity.
- Related property or site visit, where applicable.
- Responsible user.
- Priority.
- Due date and time.
- Reminder preference.
- Supporting notes.

The system generates a unique follow-up activity ID.

### 6.3 Stage 3 – Validate Follow-up Information

The system validates mandatory activity information.

Validation includes:

- Activity title is provided.
- Activity type is selected.
- Responsible user is identified.
- Due date and time are valid.
- Related business record is linked where required.
- Priority is recorded.
- Reminder settings comply with configured rules.

If mandatory information is missing, the system displays the relevant validation message and prevents incomplete submission.

### 6.4 Stage 4 – Assign Follow-up Activity

The activity is assigned to an eligible user.

The responsible user may be:

- The agent owning the related lead.
- The agent owning the opportunity.
- An operations coordinator.
- A manager.
- Another authorized user designated for the activity.

Where the activity is generated from an existing business record, the system may suggest the current record owner as the default assignee.

The user creating the activity must be able to change the assignee where authorized.

### 6.5 Stage 5 – Confirm Activity Schedule

The system records the scheduled due date and time.

The activity becomes visible in the assigned user's task or follow-up list.

The user can view:

- Activity details.
- Related customer.
- Related business record.
- Priority.
- Due date.
- Current status.
- Supporting instructions.

### 6.6 Stage 6 – Generate Reminder

The system evaluates the activity's reminder settings.

Where reminders are enabled, the system generates notifications through supported in-platform mechanisms.

Potential reminder points include:

- At activity creation.
- Before the due date.
- At the scheduled due time.
- After the due date if the activity remains incomplete.

Reminder timing must be configurable according to business policy.

The system must avoid treating a reminder as proof that the user completed the activity.

### 6.7 Stage 7 – Review Scheduled Activity

The assigned user reviews upcoming activities through the follow-up dashboard or task list.

The user can filter activities by:

- Due date.
- Priority.
- Activity type.
- Related customer.
- Related opportunity.
- Status.
- Assignment.

The user reviews the instructions and prepares to complete the required action.

### 6.8 Stage 8 – Execute Follow-up Activity

The assigned user performs the planned action.

Examples include:

- Calling the customer.
- Sending information through an approved communication channel.
- Confirming a meeting.
- Coordinating a property visit.
- Obtaining customer feedback.
- Providing a progress update.

The system does not assume that the communication itself is automatically performed by the platform.

The user records the actual outcome after completing the activity.

### 6.9 Stage 9 – Record Activity Outcome

After performing the action, the user updates the follow-up record.

The outcome may include:

- Successfully contacted.
- No response.
- Customer requested another time.
- Information shared.
- Information received.
- Meeting confirmed.
- Further action required.
- Unable to complete.
- Other configured outcomes.

The user adds relevant notes and records whether another follow-up is required.

### 6.10 Stage 10 – Determine Next Action

The system or user evaluates whether additional action is required.

Possible decisions include:

- Close the activity as completed.
- Create another follow-up activity.
- Reschedule the current activity.
- Escalate to a manager.
- Update the related lead or opportunity.
- Cancel the activity if it is no longer required.

Where another activity is needed, the user creates a new follow-up linked to the same relevant business record.

The previous activity remains available in history.

### 6.11 Stage 11 – Monitor Pending Activities

The system maintains a consolidated view of pending follow-ups.

Activities are classified according to their status and due date.

The assigned user can view:

- Activities due today.
- Upcoming activities.
- Overdue activities.
- High-priority activities.
- Activities awaiting action.
- Activities requiring additional information.

The manager can review activities across agents according to access permissions.

### 6.12 Stage 12 – Identify Overdue Activity

An activity is identified as overdue when its due date and time have passed and it has not reached a completed or otherwise valid terminal status.

The system highlights the activity as overdue.

The assigned user is expected to review the activity and determine the next action.

The system may generate an overdue notification according to configured rules.

### 6.13 Stage 13 – Escalate Unresolved Activity

Where an activity remains overdue beyond an approved threshold, or represents a significant operational concern, it may be escalated.

Potential escalation conditions include:

- High-priority activity remains overdue.
- Customer commitment has been missed.
- Multiple follow-up attempts have not produced a response.
- Activity remains unresolved for an extended period.
- Assigned user is unavailable.
- Manager intervention is required.

The escalation record includes:

- Activity reference.
- Assigned user.
- Escalation reason.
- Escalated by.
- Escalation date.
- Current status.
- Required action.

### 6.14 Stage 14 – Reschedule or Reassign Activity

The assigned user or authorized manager may reschedule an activity when the planned action cannot be completed.

The system records the revised due date and the reason for rescheduling.

Where responsibility must change, the activity may be reassigned to another eligible user.

Previous assignment information must be retained.

### 6.15 Stage 15 – Complete or Cancel Activity

The activity is closed when the required action is completed or when an authorized user determines that the activity is no longer required.

For completed activities, the user records the outcome.

For cancelled activities, the user records the cancellation reason.

The system retains the complete activity history.

### 6.16 Stage 16 – Update Related Business Records

Where relevant, the user updates the associated:

- Customer record.
- Enquiry record.
- Lead record.
- Opportunity record.
- Site visit record.
- Negotiation record.
- Transaction record.

The follow-up outcome should provide sufficient context for the next person reviewing the related business record.

### 6.17 Stage 17 – Management Reporting

The system updates follow-up dashboards and management reports.

Reports may include:

- Total follow-up activities.
- Pending activities.
- Completed activities.
- Overdue activities.
- Activities by agent.
- Activities by priority.
- Activities by type.
- Rescheduled activities.
- Cancelled activities.
- Escalated activities.
- Follow-up completion rate.

---

## 7. Follow-up Activity Classification

### 7.1 Activity Types

| Activity Type ID | Activity Type | Description |
|---|---|---|
| TFM-TYP-001 | Customer Call | Planned telephone interaction with a customer. |
| TFM-TYP-002 | Customer Message | Planned communication through an approved messaging channel. |
| TFM-TYP-003 | Email Communication | Planned email communication. |
| TFM-TYP-004 | Requirement Clarification | Action to obtain or confirm customer requirements. |
| TFM-TYP-005 | Property Sharing | Action to share property information or options. |
| TFM-TYP-006 | Site Visit Follow-up | Post-visit customer communication or feedback collection. |
| TFM-TYP-007 | Negotiation Follow-up | Follow-up relating to commercial discussions. |
| TFM-TYP-008 | Document / Information Request | Request for additional information relevant to consultancy coordination. |
| TFM-TYP-009 | Meeting Coordination | Action to schedule or confirm a meeting. |
| TFM-TYP-010 | Internal Coordination | Internal task involving another team member. |
| TFM-TYP-011 | Customer Decision Follow-up | Action to obtain a pending customer decision. |
| TFM-TYP-012 | Other | Other approved activity types. |

### 7.2 Activity Priority

| Priority ID | Priority | Description |
|---|---|---|
| TFM-PRI-001 | High | Time-sensitive or business-critical activity requiring prompt attention. |
| TFM-PRI-002 | Medium | Important activity that should be completed within its scheduled period. |
| TFM-PRI-003 | Low | Routine activity with lower immediate urgency. |

Priority should guide attention and workload planning. It should not replace the due date or the business owner's escalation policy.

### 7.3 Activity Statuses

| Status ID | Activity Status | Description |
|---|---|---|
| TFM-STS-001 | Draft | Activity created but not yet submitted or confirmed. |
| TFM-STS-002 | Scheduled | Activity has a confirmed due date and responsible user. |
| TFM-STS-003 | Pending | Activity is awaiting execution. |
| TFM-STS-004 | In Progress | User has started working on the activity. |
| TFM-STS-005 | Completed | Activity has been successfully completed. |
| TFM-STS-006 | Overdue | Activity due date has passed without completion. |
| TFM-STS-007 | Rescheduled | Activity has been assigned a revised due date. |
| TFM-STS-008 | Cancelled | Activity has been cancelled with a recorded reason. |
| TFM-STS-009 | Escalated | Activity requires management intervention. |
| TFM-STS-010 | Unable to Complete | Activity could not be completed and requires a recorded reason or further action. |

Overdue may be implemented as a derived indicator based on the due date and activity status rather than as an independently stored lifecycle status. The final implementation approach should be confirmed during solution design.

### 7.4 Activity Outcomes

| Outcome ID | Outcome | Description |
|---|---|---|
| TFM-OUT-001 | Successfully Contacted | Customer contact was established. |
| TFM-OUT-002 | No Response | Customer did not respond. |
| TFM-OUT-003 | Information Shared | Requested information was communicated. |
| TFM-OUT-004 | Information Received | Required information was received. |
| TFM-OUT-005 | Meeting Confirmed | Meeting or interaction was confirmed. |
| TFM-OUT-006 | Customer Requested Reschedule | Customer requested another interaction time. |
| TFM-OUT-007 | Further Action Required | Additional activity is necessary. |
| TFM-OUT-008 | Unable to Complete | Planned action could not be completed. |
| TFM-OUT-009 | Not Required | Activity is no longer necessary. |
| TFM-OUT-010 | Other | Other documented outcome. |

---

## 8. Follow-up Scheduling Framework

### 8.1 Scheduling Requirements

Every scheduled follow-up should capture:

- Activity ID.
- Activity title.
- Activity type.
- Linked business record.
- Assigned user.
- Due date.
- Due time, where relevant.
- Priority.
- Reminder setting.
- Description.
- Creation details.

### 8.2 Reminder Configuration

The system should support configurable reminder options.

| Reminder ID | Reminder Option | Description |
|---|---|---|
| TFM-REM-001 | No Reminder | No automatic reminder is generated. |
| TFM-REM-002 | At Due Time | Reminder is generated at the scheduled due time. |
| TFM-REM-003 | Before Due Time | Reminder is generated before the due time. |
| TFM-REM-004 | Custom Reminder | Authorized user selects an available reminder interval. |

The available reminder intervals should be configurable.

### 8.3 Scheduling Rules

- A follow-up must have a valid due date.
- Past due dates should not be accepted for newly scheduled future activities unless an authorized backdated record entry is permitted.
- Rescheduling must preserve the original due date.
- The system should record the reason for rescheduling where required.
- Reminder delivery must be recorded where supported.
- Reminder generation must not automatically change the activity to completed.
- The assigned user must be able to view pending and upcoming activities.

---

## 9. Decision Gateways

| Decision ID | Decision Point | Evaluation | Possible Outcomes |
|---|---|---|---|
| TFM-DEC-001 | Is a follow-up activity required? | Business action identified. | Create Activity / No Activity Required. |
| TFM-DEC-002 | Is the activity information complete? | Mandatory field validation. | Continue / Request Information. |
| TFM-DEC-003 | Is the activity linked to a business record? | Related record validation. | Link Record / Continue According to Policy. |
| TFM-DEC-004 | Is the assigned user eligible? | User status and permissions. | Assign / Select Another User. |
| TFM-DEC-005 | Is a reminder required? | Reminder configuration. | Generate Reminder / No Reminder. |
| TFM-DEC-006 | Can the activity be completed? | Execution result. | Complete / Reschedule / Unable to Complete. |
| TFM-DEC-007 | Was the customer contacted? | Recorded communication outcome. | Contacted / No Response / Other Outcome. |
| TFM-DEC-008 | Is further action required? | Activity outcome and business need. | Create Next Activity / Close Current Activity. |
| TFM-DEC-009 | Is the activity overdue? | Due date and current status. | Flag Overdue / Continue Normal Handling. |
| TFM-DEC-010 | Does the activity require escalation? | Priority, ageing and business rules. | Escalate / Continue Normal Handling. |
| TFM-DEC-011 | Is rescheduling required? | User or customer request. | Reschedule / Retain Current Schedule. |
| TFM-DEC-012 | Is reassignment required? | Availability and responsibility review. | Reassign / Retain Current Owner. |
| TFM-DEC-013 | Is the activity still required? | Current business need. | Continue / Cancel. |
| TFM-DEC-014 | Has the activity been completed? | Completion outcome and required information. | Close as Completed / Keep Open. |

---

## 10. Business Rules

| Rule ID | Business Rule | Enforcement |
|---|---|---|
| TFM-BR-001 | Every follow-up activity must have a unique system-generated ID. | System generation. |
| TFM-BR-002 | Every scheduled activity must have an activity title and type. | Mandatory validation. |
| TFM-BR-003 | Every active assigned activity must have a responsible user. | Ownership validation. |
| TFM-BR-004 | Follow-up activities should be linked to a relevant business record wherever applicable. | Relationship validation. |
| TFM-BR-005 | An activity may be linked to a customer, enquiry, lead, opportunity or other supported business record. | Relationship configuration. |
| TFM-BR-006 | An activity must have a valid due date and time according to its scheduling requirements. | Date validation. |
| TFM-BR-007 | Activity priority must be selected from approved values. | Controlled master data. |
| TFM-BR-008 | Only authorized users may assign or reassign activities. | Role-based access. |
| TFM-BR-009 | The system may suggest the owner of the linked business record as the default activity assignee. | Default assignment logic. |
| TFM-BR-010 | The activity creator must be able to select another eligible assignee where authorized. | Assignment control. |
| TFM-BR-011 | Reminder settings must follow configured business rules. | Reminder configuration. |
| TFM-BR-012 | A reminder must not automatically mark an activity as completed. | Status control. |
| TFM-BR-013 | Completed activities must have a recorded outcome. | Conditional mandatory field. |
| TFM-BR-014 | Activities marked Unable to Complete must have an explanation. | Conditional mandatory field. |
| TFM-BR-015 | Activities marked Cancelled must have a cancellation reason. | Mandatory closure field. |
| TFM-BR-016 | Rescheduling must retain the original scheduled due date in the activity history. | Audit trail. |
| TFM-BR-017 | The system must record the revised due date after rescheduling. | Data update. |
| TFM-BR-018 | Overdue status must be determined using the due date, time and activity status. | Status calculation. |
| TFM-BR-019 | Completed and cancelled activities must not be counted as pending. | Reporting rule. |
| TFM-BR-020 | Overdue activities must remain visible until resolved or validly closed. | Monitoring control. |
| TFM-BR-021 | Escalation must retain the original activity owner and escalation history. | Audit trail. |
| TFM-BR-022 | Reassignment must preserve previous ownership information. | Audit trail. |
| TFM-BR-023 | Creating a subsequent follow-up must not delete the previous activity. | History preservation. |
| TFM-BR-024 | An activity must not be closed as completed solely because its due time has passed. | Completion validation. |
| TFM-BR-025 | The system must distinguish rescheduling from cancellation. | Lifecycle validation. |
| TFM-BR-026 | Activities linked to closed business records must follow the applicable activity closure policy. | Relationship validation. |
| TFM-BR-027 | Significant activity changes must record the user and timestamp. | Audit control. |
| TFM-BR-028 | Follow-up records must be accessible according to role-based permissions. | Access control. |
| TFM-BR-029 | Managers must be able to monitor activities across agents according to their permissions. | Reporting access. |
| TFM-BR-030 | Follow-up performance reporting must distinguish completed, pending, overdue, rescheduled and cancelled activities. | Reporting validation. |

---

## 11. Data Requirements

### 11.1 Follow-up Activity Data

| Data ID | Attribute | Description | Requirement |
|---|---|---|---|
| TFM-D-001 | Follow-up ID | Unique activity reference. | Mandatory, system-generated. |
| TFM-D-002 | Activity Title | Short description of the activity. | Mandatory. |
| TFM-D-003 | Activity Type | Approved activity category. | Mandatory. |
| TFM-D-004 | Activity Description | Detailed action required. | Optional or conditionally mandatory. |
| TFM-D-005 | Customer ID | Associated customer reference. | Required where applicable. |
| TFM-D-006 | Enquiry ID | Associated enquiry reference. | Optional. |
| TFM-D-007 | Lead ID | Associated lead reference. | Optional. |
| TFM-D-008 | Opportunity ID | Associated opportunity reference. | Optional. |
| TFM-D-009 | Property ID | Associated property reference. | Optional. |
| TFM-D-010 | Site Visit ID | Associated site visit reference. | Optional. |
| TFM-D-011 | Negotiation ID | Associated negotiation reference. | Optional. |
| TFM-D-012 | Assigned User ID | Responsible user. | Mandatory for active assigned activity. |
| TFM-D-013 | Created By | User who created the activity. | System-generated. |
| TFM-D-014 | Created Date | Activity creation timestamp. | System-generated. |
| TFM-D-015 | Due Date | Scheduled activity date. | Mandatory. |
| TFM-D-016 | Due Time | Scheduled activity time. | Conditional. |
| TFM-D-017 | Priority | Activity priority. | Mandatory. |
| TFM-D-018 | Activity Status | Current lifecycle status. | Mandatory. |
| TFM-D-019 | Reminder Type | Selected reminder option. | Conditional. |
| TFM-D-020 | Reminder Date and Time | Configured reminder timestamp. | Conditional. |
| TFM-D-021 | Completion Date | Actual activity completion timestamp. | Conditional. |
| TFM-D-022 | Activity Outcome | Result of the activity. | Mandatory for completion. |
| TFM-D-023 | Outcome Notes | Supporting activity details. | Optional or conditionally mandatory. |
| TFM-D-024 | Rescheduled From | Original due date and time. | Conditional. |
| TFM-D-025 | Rescheduled To | Revised due date and time. | Conditional. |
| TFM-D-026 | Reschedule Reason | Reason for schedule change. | Conditional. |
| TFM-D-027 | Cancellation Reason | Reason for cancellation. | Conditional. |
| TFM-D-028 | Escalation Status | Current escalation indicator. | System-managed or controlled. |
| TFM-D-029 | Escalated By | User who initiated escalation. | Conditional. |
| TFM-D-030 | Escalation Date | Escalation timestamp. | Conditional. |
| TFM-D-031 | Last Updated By | User responsible for the latest update. | System-generated. |
| TFM-D-032 | Last Updated Date | Latest modification timestamp. | System-generated. |

### 11.2 Activity History

The system should preserve:

- Original activity creation details.
- Assignment history.
- Due date changes.
- Priority changes.
- Status transitions.
- Reminder generation events where supported.
- Completion outcomes.
- Rescheduling reasons.
- Cancellation reasons.
- Escalation events.
- Reassignment details.
- User and timestamp of significant actions.

---

## 12. Roles and Responsibilities

| Role | Responsibilities |
|---|---|
| Real Estate Agent | Creates, manages and completes assigned follow-up activities. |
| Sales Manager | Monitors overdue and high-priority activities and handles escalations. |
| Operations Coordinator | Supports scheduling and coordination activities where assigned. |
| Business Owner / Sponsor | Provides direction on escalation policy and operational priorities. |
| System Administrator | Maintains activity types, reminder configuration and access permissions. |
| Customer | Participates in communication and provides information or decisions required for the activity. |

### 12.1 Responsibility Principles

- Every active assigned activity must have an identifiable owner.
- The activity owner is responsible for updating the activity outcome.
- Managers may review and intervene in overdue or escalated activities.
- Reassignment must preserve the history of previous ownership.
- Activity creation does not automatically imply that a customer has been contacted.

---

## 13. Exception and Alternative Flow Management

| Exception ID | Scenario | Expected System / Business Response |
|---|---|---|
| TFM-EX-001 | Required activity information is missing. | Prevent submission and identify missing fields. |
| TFM-EX-002 | No eligible assignee is available. | Retain activity as unassigned and escalate where necessary. |
| TFM-EX-003 | Linked business record cannot be found. | Prevent invalid association and request correction. |
| TFM-EX-004 | Assigned user becomes unavailable. | Allow authorized reassignment. |
| TFM-EX-005 | Customer does not respond. | Record outcome and determine whether another attempt is required. |
| TFM-EX-006 | Customer requests a different contact time. | Reschedule the activity and retain original schedule history. |
| TFM-EX-007 | Activity cannot be completed as planned. | Record reason and reschedule or escalate. |
| TFM-EX-008 | Activity becomes overdue. | Highlight activity and generate configured notifications. |
| TFM-EX-009 | High-priority activity remains overdue. | Escalate according to approved policy. |
| TFM-EX-010 | Reminder is not delivered. | Preserve activity status and display delivery failure where supported. |
| TFM-EX-011 | Duplicate follow-up activity is created. | Display potential duplicate and allow authorized review. |
| TFM-EX-012 | Activity is no longer required. | Allow cancellation with a recorded reason. |
| TFM-EX-013 | Activity is completed but outcome is missing. | Prevent completion until required outcome information is captured. |
| TFM-EX-014 | Activity is reassigned while in progress. | Preserve history and transfer relevant context. |
| TFM-EX-015 | Related opportunity is closed while follow-ups remain pending. | Flag linked activities for review according to closure policy. |
| TFM-EX-016 | User attempts to modify a completed activity. | Restrict modification or require authorized correction while preserving history. |
| TFM-EX-017 | Multiple users attempt to update the same activity. | Apply controlled update handling and retain audit history. |
| TFM-EX-018 | System notification service is unavailable. | Keep activity accessible and retain reminder configuration for subsequent processing. |

---

## 14. Functional Capabilities

| Capability ID | Functional Capability | Description |
|---|---|---|
| TFM-FC-001 | Follow-up Activity Creation | Create a new follow-up activity. |
| TFM-FC-002 | Activity Type Management | Select approved follow-up activity types. |
| TFM-FC-003 | Business Record Association | Link activities to relevant customer and business records. |
| TFM-FC-004 | Activity Scheduling | Set activity due date and time. |
| TFM-FC-005 | Activity Priority Management | Assign activity priority. |
| TFM-FC-006 | Activity Assignment | Assign activities to eligible users. |
| TFM-FC-007 | Activity Reassignment | Transfer activity responsibility. |
| TFM-FC-008 | Reminder Configuration | Configure activity reminders. |
| TFM-FC-009 | In-Platform Notifications | Display upcoming and overdue activity notifications. |
| TFM-FC-010 | Follow-up Dashboard | Display pending, upcoming and completed activities. |
| TFM-FC-011 | Activity Execution Tracking | Update activities as they are being performed. |
| TFM-FC-012 | Activity Outcome Recording | Record communication and activity outcomes. |
| TFM-FC-013 | Activity Rescheduling | Change due dates while retaining history. |
| TFM-FC-014 | Activity Cancellation | Cancel activities with appropriate reasons. |
| TFM-FC-015 | Overdue Activity Identification | Identify activities that have passed their due dates. |
| TFM-FC-016 | Activity Escalation | Escalate unresolved activities. |
| TFM-FC-017 | Activity History | Maintain status, ownership and schedule history. |
| TFM-FC-018 | Manager Monitoring | Support monitoring across agents and teams. |
| TFM-FC-019 | Follow-up Reporting | Generate activity and performance reports. |
| TFM-FC-020 | Next Action Creation | Create subsequent activities based on recorded outcomes. |

---

## 15. Process Controls

| Control ID | Control | Control Purpose |
|---|---|---|
| TFM-CTRL-001 | Mandatory activity validation | Prevent incomplete follow-up records. |
| TFM-CTRL-002 | Responsible user validation | Ensure active activities have clear ownership. |
| TFM-CTRL-003 | Business record association | Maintain traceability to customer and operational records. |
| TFM-CTRL-004 | Due date validation | Prevent invalid scheduling. |
| TFM-CTRL-005 | Priority validation | Ensure consistent activity prioritization. |
| TFM-CTRL-006 | Reminder configuration control | Maintain valid reminder settings. |
| TFM-CTRL-007 | Completion outcome validation | Ensure completed activities have recorded outcomes. |
| TFM-CTRL-008 | Overdue identification | Highlight activities requiring attention. |
| TFM-CTRL-009 | Escalation monitoring | Support timely management intervention. |
| TFM-CTRL-010 | Rescheduling history | Preserve original and revised due dates. |
| TFM-CTRL-011 | Cancellation reason validation | Ensure cancelled activities are explained. |
| TFM-CTRL-012 | Reassignment history | Maintain ownership traceability. |
| TFM-CTRL-013 | Closed activity protection | Prevent unauthorized alteration of completed activities. |
| TFM-CTRL-014 | Activity audit trail | Preserve significant changes and outcomes. |
| TFM-CTRL-015 | Reporting status validation | Ensure activity statuses are consistently reflected in reports. |

---

## 16. Performance Measurement and KPIs

| KPI ID | KPI | Measurement Approach |
|---|---|---|
| TFM-KPI-001 | Follow-up Completion Rate | Completed activities ÷ activities due in the reporting period × 100, using an agreed treatment of rescheduled and cancelled records. |
| TFM-KPI-002 | Overdue Follow-up Rate | Overdue activities ÷ active activities requiring completion × 100. |
| TFM-KPI-003 | On-Time Completion Rate | Activities completed on or before due date/time ÷ completed activities × 100. |
| TFM-KPI-004 | Average Follow-up Completion Time | Average time between activity creation or scheduling and completion, using the agreed starting point. |
| TFM-KPI-005 | Follow-up Rescheduling Rate | Rescheduled activities ÷ scheduled activities × 100. |
| TFM-KPI-006 | Follow-up Cancellation Rate | Cancelled activities ÷ created activities × 100. |
| TFM-KPI-007 | Activity Assignment Coverage | Assigned active activities ÷ active activities requiring assignment × 100. |
| TFM-KPI-008 | High-Priority Overdue Rate | High-priority overdue activities ÷ active high-priority activities × 100. |
| TFM-KPI-009 | Escalation Rate | Escalated activities ÷ active activities × 100. |
| TFM-KPI-010 | Customer Contact Success Rate | Activities with successful customer contact ÷ completed customer contact attempts × 100. |
| TFM-KPI-011 | Activity Record Completeness | Activities meeting mandatory data requirements ÷ total activities × 100. |
| TFM-KPI-012 | Average Overdue Age | Average elapsed time beyond the due date for overdue activities. |
| TFM-KPI-013 | Follow-up Outcome Recording Rate | Completed activities with recorded outcomes ÷ completed activities × 100. |
| TFM-KPI-014 | Follow-up Workload by Agent | Number of pending and completed activities by assigned agent and reporting period. |

### KPI Governance

- KPI calculation rules must be standardized before reporting.
- Cancelled and rescheduled activities must be handled consistently.
- Historical due dates must be retained to support on-time completion measurement.
- Reports must distinguish activity volume from successful customer engagement.
- Baselines and targets must be established using validated operational data.

---

## 17. Integration with Other Process Groups

| Related Process Group | Integration | Information Exchanged |
|---|---|---|
| PG-003 – Customer Management | Follow-ups may be associated with customer records. | Customer ID, contact details and interaction history. |
| PG-004 – Enquiry Management | Enquiries may require additional information or customer contact. | Enquiry ID, activity and outcome. |
| PG-005 – Lead and Opportunity Management | Leads and opportunities generate customer engagement activities. | Lead ID, opportunity ID, next action and activity outcome. |
| PG-006 – Agent Assignment and Coordination | Follow-up activities are assigned to responsible agents. | Agent ID, ownership and workload. |
| PG-008 – Property Search and Matching | Property recommendations may require follow-up communication. | Property reference and customer response. |
| PG-009 – Site Visit Management | Site visits may generate pre-visit and post-visit activities. | Site visit reference, customer feedback and next action. |
| PG-010 – Negotiation Management | Negotiation discussions may require further communication. | Negotiation reference, pending action and outcome. |
| PG-011 – Transaction Management | Transaction coordination may generate pending tasks. | Transaction reference, responsible user and activity status. |
| PG-012 – Management Reporting | Follow-up information supports operational reporting. | Activity counts, completion status, ageing and outcomes. |

### 17.1 Key Handoffs

| Handoff ID | From | To | Handoff Event | Information |
|---|---|---|---|---|
| TFM-HO-001 | PG-004 | PG-007 | Enquiry requires further customer engagement. | Enquiry ID, customer ID and next action. |
| TFM-HO-002 | PG-005 | PG-007 | Lead or opportunity requires a follow-up activity. | Lead/opportunity ID and activity details. |
| TFM-HO-003 | PG-006 | PG-007 | Agent is identified as responsible for an activity. | Agent ID and assignment details. |
| TFM-HO-004 | PG-007 | PG-005 | Follow-up outcome changes lead or opportunity information. | Activity outcome and related record reference. |
| TFM-HO-005 | PG-007 | PG-009 | Follow-up is required for a site visit. | Site visit ID, customer and scheduled action. |
| TFM-HO-006 | PG-007 | PG-010 | Follow-up is required for negotiation coordination. | Negotiation reference and pending action. |
| TFM-HO-007 | PG-007 | PG-012 | Follow-up activity data becomes available for reporting. | Activity status, dates, owner and outcome. |

---

## 18. AS-IS to To-Be Improvement Mapping

| AS-IS Observation / Potential Issue | To-Be Improvement | Expected Benefit |
|---|---|---|
| Follow-up activities may be recorded in separate places. | Centralized follow-up activity register. | Better visibility and consistency. |
| Activity ownership may not be clear. | Mandatory responsible user for active assigned activities. | Improved accountability. |
| Follow-up dates may not be systematically monitored. | Central scheduling and due-date tracking. | Better planning. |
| Reminders may depend on manual memory. | Configurable reminders and in-platform notifications. | Reduced risk of missed activities. |
| Outcomes may not be consistently recorded. | Structured outcome capture. | Better customer interaction history. |
| Overdue activities may be difficult to identify. | Automated overdue identification. | Improved operational monitoring. |
| Rescheduling may not retain previous dates. | Maintain original and revised schedule history. | Better auditability. |
| Managers may lack consolidated visibility. | Follow-up dashboard and escalation views. | Better management oversight. |
| Activities may be disconnected from customer and opportunity records. | Link follow-ups to relevant business entities. | Improved traceability. |

---

## 19. Proposed User Experience Considerations

The following interface areas should support the process:

1. **Follow-up Register**
   - Search and filter all permitted activities.
   - Display status, due date, priority and assigned user.
   - Highlight upcoming and overdue activities.

2. **Create Follow-up Screen**
   - Enter activity details.
   - Select activity type and priority.
   - Link relevant customer and business records.
   - Assign a responsible user.
   - Configure due date and reminders.

3. **My Follow-ups Dashboard**
   - Display activities assigned to the logged-in user.
   - Show today's activities, upcoming work and overdue tasks.
   - Provide quick access to activity details.

4. **Follow-up Details**
   - Display activity instructions and linked records.
   - Show assignment and scheduling history.
   - Allow authorized status and outcome updates.

5. **Reschedule Activity Screen**
   - Capture revised due date and time.
   - Record the rescheduling reason.
   - Preserve the original schedule.

6. **Activity Outcome Screen**
   - Capture the result of the interaction.
   - Record relevant notes.
   - Indicate whether further action is required.

7. **Manager Follow-up Dashboard**
   - Display pending and overdue activities across agents.
   - Highlight high-priority work.
   - Show escalations and activity ageing.

8. **Follow-up Reports**
   - Show completion rates.
   - Display overdue trends.
   - Provide activity distribution by agent, type and priority.

These interface areas are proposed business capabilities and will be refined during solution design.

---

## 20. Non-Functional Considerations

| Category | Requirement Consideration |
|---|---|
| Security | Restrict activity access and updates according to user roles. |
| Data Integrity | Maintain valid relationships between activities and business records. |
| Auditability | Retain activity, assignment, scheduling and outcome history. |
| Performance | Support efficient retrieval and filtering of activity records. |
| Usability | Provide clear due dates, priorities and actionable task views. |
| Reliability | Preserve activities and outcomes during normal system operations. |
| Maintainability | Allow authorized configuration of activity types and reminder rules. |
| Scalability | Support growth in customer interactions and activity volumes. |
| Availability | Provide access to operational follow-ups during agreed business periods. |
| Notification Reliability | Record reminder and notification outcomes where supported. |

---

## 21. Dependencies

| Dependency ID | Dependency | Related Process / Area |
|---|---|---|
| TFM-DEP-001 | Customer records must be available for activity association. | PG-003 |
| TFM-DEP-002 | Enquiry records must support follow-up relationships. | PG-004 |
| TFM-DEP-003 | Lead and opportunity records must support activity references. | PG-005 |
| TFM-DEP-004 | Agent and user information must be available for assignment. | PG-006, PG-013 |
| TFM-DEP-005 | Property information must be available where activities relate to a property. | PG-001 |
| TFM-DEP-006 | Site visit records must support activity association. | PG-009 |
| TFM-DEP-007 | Negotiation records must support follow-up association. | PG-010 |
| TFM-DEP-008 | Transaction records must support activity tracking where applicable. | PG-011 |
| TFM-DEP-009 | Notification capability must be available for in-platform reminders. | Platform Capability |
| TFM-DEP-010 | System timestamps and due-date calculations must be reliable. | Platform Capability |
| TFM-DEP-011 | Reporting must have access to activity history and status data. | PG-012 |

---

## 22. Assumptions

| Assumption ID | Assumption | Validation Requirement |
|---|---|---|
| TFM-ASM-001 | Follow-up activities may be generated from multiple business processes. | Confirm supported activity sources. |
| TFM-ASM-002 | Agents are the primary users responsible for customer follow-ups. | Confirm responsibility allocation. |
| TFM-ASM-003 | Managers require visibility into activities across assigned agents. | Confirm access and reporting needs. |
| TFM-ASM-004 | Follow-up activities should be linked to relevant business records. | Confirm relationship requirements. |
| TFM-ASM-005 | In-platform reminders are suitable for the initial release. | Confirm notification expectations. |
| TFM-ASM-006 | Users may reschedule activities when customer availability changes. | Confirm rescheduling policy. |
| TFM-ASM-007 | Some activities may require escalation after defined periods. | Confirm escalation thresholds. |
| TFM-ASM-008 | Activity history should remain available after completion or cancellation. | Confirm retention policy. |

---

## 23. Constraints

| Constraint ID | Constraint | Impact |
|---|---|---|
| TFM-CON-001 | Actual follow-up volumes and operating schedules are not confirmed. | Reminder and workload thresholds remain provisional. |
| TFM-CON-002 | No approved escalation time thresholds are available. | Escalation rules require validation. |
| TFM-CON-003 | External communication integrations are not established. | Communication execution may remain outside the platform. |
| TFM-CON-004 | Notification delivery capability depends on the selected technical solution. | Reminder implementation requires technical validation. |
| TFM-CON-005 | Existing activity history and data quality are unknown. | Historical migration requirements remain open. |
| TFM-CON-006 | Calendar integration is outside the confirmed initial scope. | Scheduling may initially use the platform's own activity views. |

---

## 24. Open Questions for Business Validation

| Question ID | Open Question | Area |
|---|---|---|
| TFM-OQ-001 | Which activity types must be supported in the initial release? | Activity Types |
| TFM-OQ-002 | Which activities require mandatory linkage to a customer or business record? | Record Association |
| TFM-OQ-003 | Should users be able to create standalone follow-up activities? | Activity Creation |
| TFM-OQ-004 | Who can create, assign and reassign follow-up activities? | Authorization |
| TFM-OQ-005 | Should the linked record owner automatically become the default assignee? | Assignment |
| TFM-OQ-006 | Which priority levels should be supported? | Priority |
| TFM-OQ-007 | Which reminder intervals should be available? | Reminders |
| TFM-OQ-008 | Should reminders be available only in-platform or through additional channels? | Notifications |
| TFM-OQ-009 | What should happen when an activity becomes overdue? | Overdue Management |
| TFM-OQ-010 | What time thresholds should trigger escalation? | Escalation |
| TFM-OQ-011 | Who should receive escalated activity notifications? | Escalation |
| TFM-OQ-012 | Should users be required to record outcomes for every completed activity? | Outcome Management |
| TFM-OQ-013 | Which activity outcomes should be mandatory for specific activity types? | Outcome Management |
| TFM-OQ-014 | Should rescheduling require a reason in every case? | Rescheduling |
| TFM-OQ-015 | Who can cancel or close an activity created by another user? | Closure |
| TFM-OQ-016 | Should activities linked to closed opportunities be automatically reviewed? | Lifecycle Integration |
| TFM-OQ-017 | How should activities be handled when an agent leaves or becomes unavailable? | Reassignment |
| TFM-OQ-018 | Should the system support recurring follow-up activities? | Scheduling |
| TFM-OQ-019 | Which follow-up KPIs should be visible to agents and managers? | Reporting |
| TFM-OQ-020 | What is the required retention period for completed and cancelled activities? | Data Governance |

---

## 25. Traceability

| Related Reference | Relationship |
|---|---|
| PC-PI-002 | Addresses potential problems relating to delayed follow-ups and operational visibility. |
| PC-PI-003 | Supports improved follow-up completion, agent coordination and reduced manual effort. |
| PC-PI-005 | Aligns with the defined follow-up management functional scope. |
| PC-BAP-001 | Follows the Business Analysis Approach. |
| PC-BAP-005 | Applies requirements traceability and change management principles. |
| PC-PA-001 | Aligns with PG-007 and process IDs PR-025 to PR-028. |
| PC-PA-007 | Uses the AS-IS Follow-up Management analysis as the current-state reference. |
| PC-PA-029 | Follows the To-Be business process framework. |
| PC-PA-033 | Supports enquiry-related follow-up activities. |
| PC-PA-034 | Supports lead and opportunity engagement activities. |
| PC-PA-035 | Uses agent assignment and ownership information for activity responsibility. |

---

## 26. Entry and Exit Criteria

### 26.1 Process Entry Criteria

The process may begin when:

- A customer interaction requires a future action.
- A business record requires additional information.
- An agent or manager creates a follow-up activity.
- A scheduled activity becomes due.
- A pending activity requires rescheduling or escalation.

### 26.2 Activity Creation Exit Criteria

Activity creation is complete when:

- Mandatory activity details are captured.
- The activity is linked to the appropriate business record where applicable.
- A responsible user is identified.
- A valid due date is recorded.
- The activity is saved and made visible to the responsible user.

### 26.3 Activity Completion Exit Criteria

An activity is completed when:

- The planned action has been performed.
- The actual outcome is recorded.
- Relevant notes are captured.
- Further action is either created or determined to be unnecessary.
- The activity history is retained.

### 26.4 Activity Closure and Cancellation Exit Criteria

An activity is closed or cancelled when:

- The appropriate terminal status is selected.
- Required outcome or cancellation information is recorded.
- Pending escalation is resolved or documented.
- The activity remains available for authorized historical review.

---

## 27. Expected Business Benefits

The proposed future-state process is expected to support:

1. Centralized follow-up activity management.
2. Better visibility into upcoming and overdue customer interactions.
3. Clear ownership of follow-up responsibilities.
4. More consistent scheduling and activity recording.
5. Improved continuity of customer engagement.
6. Better monitoring of high-priority and overdue activities.
7. Structured rescheduling and cancellation.
8. Improved escalation and management oversight.
9. Better traceability between activities and business records.
10. Improved reporting on operational follow-up performance.

Benefits should be evaluated after implementation using agreed baseline measurements and business-approved targets.

---

## 28. Validation and Approval

### 28.1 Validation Checklist

| Validation Area | Validation Status |
|---|---|
| Activity types | Proposed – Pending validation |
| Activity priorities | Proposed – Pending validation |
| Mandatory activity information | Pending business validation |
| Business record associations | Pending business validation |
| Activity assignment rules | Pending business validation |
| Reminder configuration | Pending business validation |
| Notification channels | Pending technical and business validation |
| Activity outcomes | Proposed – Pending validation |
| Overdue identification rules | Proposed – Pending validation |
| Escalation thresholds | Pending business validation |
| Rescheduling and cancellation rules | Proposed – Pending validation |
| Reassignment rules | Pending business validation |
| Activity history and retention | Pending validation |
| KPI definitions and targets | Pending business validation |

### 28.2 Review and Approval

| Role | Name | Status | Date |
|---|---|---|---|
| Business Analyst | Rushikesh Gaikwad | Prepared | 05 December 2026 |
| Business Owner / Sponsor | To be confirmed | Pending Review | TBD |
| Sales Manager | To be confirmed | Pending Review | TBD |
| Project Manager / Delivery Lead | To be confirmed | Pending Review | TBD |

---

## 29. Conclusion

The proposed To-Be Follow-up Management process establishes a centralized and controlled approach for planning, assigning, executing and monitoring customer-related activities.

The process provides clear activity ownership, structured scheduling, outcome recording, overdue monitoring, escalation and historical traceability.

It also connects follow-up activities with the broader PropConnect business lifecycle, ensuring that customer engagement information remains accessible across enquiry management, lead and opportunity management, agent coordination, site visits, negotiation and transaction coordination.

The design will serve as the future-state business reference for subsequent requirements elaboration, process diagrams, user stories and solution development.

**Next Process Design:** To-Be Property Search and Matching Process Design (PG-008).
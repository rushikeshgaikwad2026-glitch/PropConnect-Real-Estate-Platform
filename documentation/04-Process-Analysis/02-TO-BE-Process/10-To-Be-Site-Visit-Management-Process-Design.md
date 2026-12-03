# To-Be Site Visit Management Process Design

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-038 |
| Document Name | To-Be Site Visit Management Process Design |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 07 December 2026 |
| Document Status | Draft – For Analysis and Validation |
| Process Group | PG-009 – Site Visit Management |
| Related Process IDs | PR-033 to PR-036 |
| Related Documents | PC-PA-001, PC-PA-029, PC-PA-034, PC-PA-036, PC-PA-037 |

---

## 1. Purpose

This document defines the proposed future-state process for Site Visit Management within the PropConnect platform.

The process establishes a structured approach for receiving customer site visit requests, validating visit details, coordinating availability, scheduling visits, assigning responsible agents, tracking visit execution, capturing outcomes and initiating appropriate next actions.

The objective is to improve coordination among customers, agents and property owners or authorized representatives while maintaining a reliable record of every site visit.

The process covers:

- Site visit request initiation.
- Customer and property reference validation.
- Visit preference capture.
- Agent availability and assignment.
- Property access coordination.
- Visit scheduling and confirmation.
- Visit reminders.
- Rescheduling and cancellation.
- Visit execution tracking.
- Visit outcome recording.
- Customer feedback.
- Follow-up creation.
- Opportunity progression.
- Site visit reporting.

## 2. Process Context

### 2.1 Process Overview

Site Visit Management begins when a customer expresses interest in physically viewing a shortlisted or recommended property.

The responsible agent initiates a site visit request using the customer and property information already maintained in PropConnect.

The system records the requested date and time, responsible agent, property reference and coordination details.

The agent coordinates with the relevant property owner or authorized representative to establish whether access can be arranged.

Once availability is confirmed, the visit is scheduled and communicated to the customer and relevant participants.

After the scheduled visit, the agent records the visit outcome and customer feedback.

The outcome determines whether the opportunity progresses to negotiation, another property search, a follow-up activity or closure.

### 2.2 Process Group and Process Inventory

| Process Group ID | Process Group | Process ID | Process Name |
|---|---|---|---|
| PG-009 | Site Visit Management | PR-033 | Site Visit Request and Validation |
| PG-009 | Site Visit Management | PR-034 | Site Visit Scheduling and Coordination |
| PG-009 | Site Visit Management | PR-035 | Site Visit Execution and Outcome Recording |
| PG-009 | Site Visit Management | PR-036 | Site Visit Follow-up and Closure |

### 2.3 Process Triggers

The process may be triggered by:

- Customer interest in a recommended property.
- Customer request for a property viewing.
- Agent identification of a suitable property for viewing.
- Customer acceptance of a property shortlist.
- Follow-up activity resulting in a visit request.
- Opportunity progression requiring a property inspection.
- Rescheduling of an existing visit.

### 2.4 Process Outcomes

Possible outcomes include:

- Site visit request recorded.
- Visit details validated.
- Agent assigned.
- Property access coordinated.
- Visit scheduled.
- Visit confirmed.
- Visit rescheduled.
- Visit cancelled.
- Visit completed.
- Customer feedback captured.
- Follow-up activity created.
- Negotiation process initiated.
- Alternative property search initiated.
- Site visit closed.

---

## 3. To-Be Process Objectives

| Objective ID | Objective | Expected Outcome |
|---|---|---|
| TSV-OBJ-001 | Standardize site visit request capture. | Consistent visit records. |
| TSV-OBJ-002 | Link visits with customer and property records. | Improved traceability. |
| TSV-OBJ-003 | Validate visit information before scheduling. | Reduced incomplete requests. |
| TSV-OBJ-004 | Improve agent assignment and coordination. | Clear responsibility for each visit. |
| TSV-OBJ-005 | Support property access coordination. | Better coordination with owners or representatives. |
| TSV-OBJ-006 | Maintain visit scheduling information. | Centralized visit calendar and records. |
| TSV-OBJ-007 | Improve communication of visit details. | Better participant awareness. |
| TSV-OBJ-008 | Support rescheduling and cancellation. | Controlled schedule changes. |
| TSV-OBJ-009 | Record visit completion and outcomes. | Improved operational visibility. |
| TSV-OBJ-010 | Capture customer feedback. | Better understanding of customer interest. |
| TSV-OBJ-011 | Integrate site visit outcomes with opportunities. | Better sales process continuity. |
| TSV-OBJ-012 | Support follow-up activities after visits. | Timely customer engagement. |
| TSV-OBJ-013 | Provide site visit performance reporting. | Improved management oversight. |

---

## 4. Scope of the To-Be Process

### 4.1 In Scope

1. Site visit request creation.
2. Customer and property identification.
3. Opportunity association.
4. Preferred visit date and time capture.
5. Visit purpose and special instructions.
6. Agent assignment.
7. Agent availability review.
8. Property owner or representative coordination.
9. Property access confirmation.
10. Visit scheduling.
11. Visit confirmation.
12. Visit reminders.
13. Rescheduling.
14. Cancellation.
15. Visit execution status tracking.
16. Visit outcome recording.
17. Customer feedback capture.
18. Post-visit follow-up.
19. Negotiation handoff.
20. Alternative property search handoff.
21. Visit history and reporting.

### 4.2 Out of Scope

The following capabilities are outside the initial process boundary:

- Automated transportation arrangements.
- Customer vehicle or travel booking.
- GPS-based agent tracking.
- Live location tracking during visits.
- Automated owner access authorization.
- Property inspection certification.
- Legal due diligence.
- Property valuation.
- Automated customer identity verification.
- Digital property booking.
- Online advance payment collection.
- Automated negotiation.
- Third-party calendar synchronization unless separately approved.
- Customer self-service visit booking unless included in a future release.

The platform records and coordinates visit-related information. It does not guarantee physical access to a property or certify property condition.

---

## 5. Future-State Process Architecture

### 5.1 Subprocess 1 – Site Visit Request and Validation

The process begins when the customer requests a property viewing.

The agent creates a site visit request using the relevant customer and property references.

The system validates mandatory information and checks whether the selected property is eligible for a visit request.

### 5.2 Subprocess 2 – Site Visit Scheduling and Coordination

The agent coordinates the requested visit date and time with relevant participants.

The agent reviews availability and confirms the property access arrangement with the owner or authorized representative.

The visit is scheduled once the necessary arrangements have been confirmed.

### 5.3 Subprocess 3 – Site Visit Execution and Outcome Recording

The agent conducts or coordinates the scheduled visit.

The system maintains the visit status and allows the agent to record whether the visit occurred.

The agent captures the customer's feedback and relevant observations.

### 5.4 Subprocess 4 – Site Visit Follow-up and Closure

The agent determines the next action based on the visit outcome.

Possible actions include:

- Proceeding to negotiation.
- Sharing alternative properties.
- Scheduling another visit.
- Creating a follow-up activity.
- Updating the opportunity.
- Closing the site visit.

---

## 6. Detailed To-Be Workflow

### 6.1 Stage 1 – Receive Site Visit Request

**Responsible Role:** Real Estate Agent

A site visit request is initiated when the customer expresses interest in viewing a property.

The request may originate from:

- A property recommendation.
- A customer shortlist.
- A direct customer request.
- An ongoing opportunity.
- A follow-up conversation.

Where the request originates from a recommendation, the system should retain the relationship to the relevant recommendation record.

### 6.2 Stage 2 – Create Site Visit Request

The agent opens the Site Visit Management function and creates a new visit request.

The system captures:

- Customer ID.
- Property ID.
- Requirement ID, where applicable.
- Lead ID, where applicable.
- Opportunity ID, where applicable.
- Responsible agent.
- Preferred visit date.
- Preferred visit time.
- Alternative date or time.
- Visit purpose.
- Customer instructions.
- Additional notes.

A unique Site Visit ID is generated.

### 6.3 Stage 3 – Validate Visit Request

The system validates the request.

Validation includes:

- Customer record exists.
- Property record exists.
- Property is not archived.
- Customer and property references are valid.
- Responsible agent is identified.
- Preferred date and time are valid.
- Required visit information is available.
- Related opportunity is valid where one is specified.

If information is incomplete, the system displays the relevant validation message.

The request may remain in draft status until mandatory information is available.

### 6.4 Stage 4 – Review Property Visit Eligibility

The agent reviews whether the property can proceed to scheduling.

The review includes:

- Current property availability information.
- Property listing status.
- Whether access arrangements can be coordinated.
- Whether the owner or representative contact is available.
- Any restrictions or instructions recorded against the property.

If the property is unavailable or access cannot be arranged, the agent records the issue and informs the customer.

The agent may propose an alternative property or date.

### 6.5 Stage 5 – Review Agent Availability

The agent or authorized coordinator reviews availability for the proposed visit.

The system should support recording the assigned agent and the scheduled visit time.

Where an agent is unavailable, the visit may be reassigned or rescheduled according to business policy.

The system should prevent unintended assignment conflicts where scheduling data is available.

### 6.6 Stage 6 – Coordinate with Property Owner or Representative

The responsible agent contacts the property owner or authorized representative to coordinate property access.

The agent confirms:

- Whether the property can be shown.
- Preferred visit time.
- Access instructions.
- Any restrictions.
- Required advance notice.
- Relevant contact information.

The outcome of coordination is recorded.

The system should distinguish an access request from confirmed property access.

### 6.7 Stage 7 – Confirm Visit Availability

The agent reviews the availability information from all relevant participants.

The visit may proceed when:

- The customer has agreed to the proposed date and time.
- The agent is available.
- Property access has been confirmed.
- Required visit details are available.

If any participant is unavailable, the agent coordinates an alternative time.

### 6.8 Stage 8 – Schedule Site Visit

Once the necessary arrangements are confirmed, the agent updates the visit status to Scheduled.

The system records:

- Confirmed visit date.
- Confirmed visit time.
- Responsible agent.
- Property reference.
- Customer reference.
- Access coordination status.
- Relevant instructions.
- Scheduling timestamp.

The scheduled visit should appear in the appropriate agent's visit list or calendar view.

### 6.9 Stage 9 – Communicate Visit Details

The agent communicates the confirmed visit details to the customer and relevant participants.

The communication should include:

- Property reference.
- Visit date.
- Visit time.
- Meeting or access instructions.
- Responsible agent contact details.
- Any additional instructions.

The system records the communication method and status where supported.

A visit must not be marked as confirmed with the customer solely because an internal schedule has been created.

### 6.10 Stage 10 – Send or Record Visit Reminder

Before the scheduled visit, the agent or system initiates a reminder according to the agreed reminder policy.

The reminder may be sent through an approved communication channel.

The system records:

- Reminder date.
- Reminder method.
- Reminder status.
- Responsible user or system process.

If automated reminders are not supported, the system may provide a pending reminder task for the agent.

### 6.11 Stage 11 – Review Pre-Visit Changes

Before the scheduled visit, the agent checks whether any changes have occurred.

Potential changes include:

- Customer requests a different time.
- Agent becomes unavailable.
- Property access is withdrawn.
- Property becomes unavailable.
- Owner or representative requests rescheduling.
- Customer cancels the visit.

The agent updates the visit record and initiates the appropriate alternative flow.

### 6.12 Stage 12 – Conduct Site Visit

The agent coordinates the visit at the scheduled date and time.

The visit is conducted with the customer and relevant participants.

The agent may record whether the visit started and whether it was completed.

The system should allow visit execution status to be updated by an authorized user.

The platform does not certify the physical condition or legal status of the property.

### 6.13 Stage 13 – Record Visit Completion

After the visit, the agent updates the visit status.

The agent records:

- Actual visit date and time.
- Visit completion status.
- Attendees, where appropriate.
- Any relevant observations.
- Whether the customer viewed the property.
- Any issues encountered.

If the visit did not occur, the appropriate reason is recorded.

### 6.14 Stage 14 – Capture Customer Feedback

The agent records the customer's response.

Possible feedback includes:

- Interested.
- Highly Interested.
- Not Interested.
- Needs More Information.
- Wants Another Visit.
- Wants Alternative Property.
- Price Concern.
- Location Concern.
- Property Condition Concern.
- Decision Pending.

Additional comments may be recorded to provide context.

### 6.15 Stage 15 – Evaluate Visit Outcome

The agent reviews the feedback and determines the next action.

The process may result in:

- Progression to negotiation.
- Additional property information request.
- Alternative property search.
- Another site visit.
- Follow-up activity.
- Opportunity update.
- Closure.

The site visit outcome must be associated with the relevant customer and opportunity where applicable.

### 6.16 Stage 16 – Create Follow-up Activity

Where additional customer engagement is required, the agent creates a follow-up activity.

Examples include:

- Call customer to discuss property.
- Share additional property details.
- Confirm customer decision.
- Discuss price expectations.
- Arrange another viewing.
- Share alternative properties.

The follow-up is created through PG-007.

### 6.17 Stage 17 – Initiate Negotiation

If the customer expresses serious interest and the business determines that the opportunity is ready for negotiation, the agent initiates the Negotiation Management process.

The handoff should include:

- Customer ID.
- Property ID.
- Opportunity ID.
- Site Visit ID.
- Visit outcome.
- Customer feedback.
- Relevant agent notes.

The negotiation process is managed through PG-010.

### 6.18 Stage 18 – Reschedule or Cancel Visit

If the visit cannot proceed as planned, the agent updates the visit record.

For rescheduling, the agent captures:

- New proposed date and time.
- Reason for change.
- Updated availability.
- Revised confirmation status.

For cancellation, the agent records:

- Cancellation reason.
- Initiated by.
- Cancellation date.
- Customer communication status.

Historical scheduling details should remain available.

### 6.19 Stage 19 – Close Site Visit

The agent closes the site visit once the visit outcome and next action have been recorded.

Closure may occur when:

- The visit is completed and no further visit action is required.
- The visit is cancelled.
- The visit request is withdrawn.
- The visit is superseded by another scheduled visit.
- The customer no longer wishes to proceed.

Closing a site visit does not automatically close the related lead or opportunity.

### 6.20 Stage 20 – Update Management Reporting

The system makes site visit data available for reporting.

Potential reports include:

- Total visit requests.
- Scheduled visits.
- Completed visits.
- Cancelled visits.
- Rescheduled visits.
- No-show visits.
- Visit completion rate.
- Customer interest after visits.
- Negotiation progression from site visits.
- Visit activity by agent.
- Visit activity by property.

---

## 7. Site Visit Classification

### 7.1 Visit Types

| Visit Type ID | Visit Type | Description |
|---|---|---|
| TSV-TYP-001 | Initial Visit | First viewing of a selected property. |
| TSV-TYP-002 | Repeat Visit | Additional viewing of a previously visited property. |
| TSV-TYP-003 | Family / Joint Visit | Visit involving additional customer participants. |
| TSV-TYP-004 | Follow-up Visit | Visit arranged after a previous discussion or evaluation. |
| TSV-TYP-005 | Alternative Visit | Visit arranged for another property following customer feedback. |

### 7.2 Visit Priority

| Priority ID | Priority | Description |
|---|---|---|
| TSV-PRI-001 | High | Time-sensitive customer or opportunity requirement. |
| TSV-PRI-002 | Medium | Normal scheduling requirement. |
| TSV-PRI-003 | Low | Flexible visit request without immediate urgency. |

The priority must be used for coordination and must not replace the confirmed visit date and time.

---

## 8. Site Visit Lifecycle and Statuses

| Status ID | Status | Description |
|---|---|---|
| TSV-STS-001 | Draft | Visit request is being prepared. |
| TSV-STS-002 | Requested | Visit request has been submitted. |
| TSV-STS-003 | Pending Validation | Request requires validation. |
| TSV-STS-004 | Pending Coordination | Agent or property access coordination is underway. |
| TSV-STS-005 | Pending Customer Confirmation | Proposed schedule is awaiting customer confirmation. |
| TSV-STS-006 | Pending Property Access Confirmation | Property access arrangement is awaiting confirmation. |
| TSV-STS-007 | Scheduled | Visit date and time have been recorded. |
| TSV-STS-008 | Confirmed | Required participant confirmations have been obtained. |
| TSV-STS-009 | Reminder Due | Visit reminder is due. |
| TSV-STS-010 | In Progress | Visit is being conducted. |
| TSV-STS-011 | Completed | Visit was completed. |
| TSV-STS-012 | Reschedule Requested | A participant has requested a new time. |
| TSV-STS-013 | Rescheduled | A revised schedule has been recorded. |
| TSV-STS-014 | Cancelled | Visit was cancelled. |
| TSV-STS-015 | No Show | Expected participant did not attend. |
| TSV-STS-016 | Pending Outcome | Visit completion is recorded but outcome is not yet captured. |
| TSV-STS-017 | Closed | Site visit activity is closed. |

Status transitions must be governed by valid process rules.

For example, a visit should not move directly from Requested to Completed without an appropriate scheduling and execution history.

---

## 9. Visit Confirmation Framework

### 9.1 Confirmation Participants

The following confirmations may be required:

| Participant | Confirmation Requirement |
|---|---|
| Customer | Agrees to the visit date and time. |
| Assigned Agent | Confirms availability. |
| Property Owner / Representative | Confirms access arrangement. |
| Operations Coordinator | Supports coordination where assigned. |

### 9.2 Confirmation Status

| Confirmation ID | Status | Description |
|---|---|---|
| TSV-CFM-001 | Pending | Confirmation has not been received. |
| TSV-CFM-002 | Confirmed | Participant has confirmed. |
| TSV-CFM-003 | Declined | Participant cannot attend or provide access. |
| TSV-CFM-004 | Change Requested | Participant requests a revised schedule. |
| TSV-CFM-005 | Not Required | Confirmation is not required under the applicable process. |

### 9.3 Confirmation Principles

- Internal scheduling and customer confirmation must be distinguished.
- Property access must be coordinated before the visit is treated as fully confirmed.
- A declined confirmation requires an alternative arrangement or cancellation.
- Confirmation details should retain the responsible user and timestamp.
- Communication must not be marked successful without actual confirmation.

---

## 10. Decision Gateways

| Decision ID | Decision Point | Evaluation | Possible Outcomes |
|---|---|---|---|
| TSV-DEC-001 | Is the customer valid? | Validate customer reference. | Continue / Correct Reference. |
| TSV-DEC-002 | Is the property valid? | Validate property record. | Continue / Reject Request. |
| TSV-DEC-003 | Is the property eligible for a visit? | Review listing and availability status. | Proceed / Hold / Alternative Property. |
| TSV-DEC-004 | Is the visit request complete? | Validate mandatory information. | Proceed / Request Details. |
| TSV-DEC-005 | Is the agent available? | Review assigned agent availability. | Continue / Reassign / Reschedule. |
| TSV-DEC-006 | Is property access available? | Review owner or representative confirmation. | Proceed / Reschedule / Cancel. |
| TSV-DEC-007 | Is the customer available? | Confirm proposed date and time. | Proceed / Reschedule. |
| TSV-DEC-008 | Are all required confirmations received? | Review confirmation records. | Schedule / Continue Coordination. |
| TSV-DEC-009 | Should the visit reminder be initiated? | Review reminder policy. | Send / Record Reminder Task. |
| TSV-DEC-010 | Has a schedule change been requested? | Review customer, agent or owner response. | Reschedule / Continue. |
| TSV-DEC-011 | Did the visit occur? | Review execution information. | Completed / No Show / Cancelled. |
| TSV-DEC-012 | Is the visit outcome recorded? | Validate feedback and outcome. | Close / Request Outcome. |
| TSV-DEC-013 | Is the customer interested? | Review feedback. | Initiate Negotiation / Continue Search / Follow-up. |
| TSV-DEC-014 | Is another visit required? | Review customer request. | Create Repeat Visit / Close Visit. |
| TSV-DEC-015 | Is additional follow-up required? | Review next action. | Create PG-007 Activity / No Further Action. |
| TSV-DEC-016 | Should negotiation begin? | Review customer interest and business readiness. | Initiate PG-010 / Continue Evaluation. |

---

## 11. Business Rules

| Rule ID | Business Rule | Enforcement |
|---|---|---|
| TSV-BR-001 | Every site visit must have a unique system-generated ID. | System generation. |
| TSV-BR-002 | Every site visit must reference a valid customer. | Relationship validation. |
| TSV-BR-003 | Every site visit must reference a valid property. | Relationship validation. |
| TSV-BR-004 | A site visit must have an assigned responsible agent before scheduling is finalized. | Mandatory validation. |
| TSV-BR-005 | The requested visit date must be valid and not in the past when initially scheduled. | Date validation. |
| TSV-BR-006 | A site visit must have a defined proposed date and time before scheduling. | Mandatory validation. |
| TSV-BR-007 | A property must be eligible for a visit before scheduling is confirmed. | Inventory validation. |
| TSV-BR-008 | Property access coordination must be recorded where required. | Coordination control. |
| TSV-BR-009 | A visit must not be marked Confirmed until required participant confirmations are obtained. | Status validation. |
| TSV-BR-010 | Agent assignment must follow the configured access and responsibility rules. | Assignment control. |
| TSV-BR-011 | Scheduling conflicts should be identified where agent calendar information is available. | Conflict validation. |
| TSV-BR-012 | The system must distinguish Scheduled from Confirmed. | Status control. |
| TSV-BR-013 | Visit reminders must follow the approved reminder policy. | Reminder configuration. |
| TSV-BR-014 | Reminder status must not imply successful delivery without delivery evidence. | Communication control. |
| TSV-BR-015 | Rescheduling must retain the previous scheduling history. | Audit trail. |
| TSV-BR-016 | Cancellation must include a cancellation reason. | Mandatory validation. |
| TSV-BR-017 | A completed visit must have an actual visit date. | Mandatory validation. |
| TSV-BR-018 | A completed visit must have an outcome recorded before closure. | Closure validation. |
| TSV-BR-019 | A no-show status must identify the relevant participant or reason where known. | Outcome validation. |
| TSV-BR-020 | Customer feedback must be linked to the relevant site visit. | Relationship validation. |
| TSV-BR-021 | A customer may request multiple visits for the same property. | Relationship configuration. |
| TSV-BR-022 | A customer may have visits for multiple properties. | Relationship configuration. |
| TSV-BR-023 | A site visit closure must not automatically close the related opportunity. | Process separation. |
| TSV-BR-024 | Negotiation initiation must reference the related customer, property and opportunity. | Handoff validation. |
| TSV-BR-025 | Follow-up activities must be linked to the relevant site visit where applicable. | Relationship validation. |
| TSV-BR-026 | Changes to a scheduled visit must be traceable to the responsible user. | Audit control. |
| TSV-BR-027 | Only authorized users may update visit status and coordination information. | Role-based access. |
| TSV-BR-028 | Property availability must be reviewed before the visit is confirmed. | Availability control. |
| TSV-BR-029 | Historical visit records must be retained according to the applicable retention policy. | Data retention. |
| TSV-BR-030 | A cancelled visit must not be deleted from the system. | History preservation. |
| TSV-BR-031 | A rescheduled visit must retain its relationship to the original request. | Relationship control. |
| TSV-BR-032 | Visit reporting must distinguish scheduled, completed, cancelled, rescheduled and no-show visits. | Reporting governance. |

---

## 12. Data Requirements

### 12.1 Site Visit Request Data

| Data ID | Attribute | Description | Requirement |
|---|---|---|---|
| TSV-D-001 | Site Visit ID | Unique visit reference. | Mandatory, system-generated. |
| TSV-D-002 | Customer ID | Customer associated with the visit. | Mandatory. |
| TSV-D-003 | Property ID | Property to be viewed. | Mandatory. |
| TSV-D-004 | Requirement ID | Associated customer requirement. | Optional. |
| TSV-D-005 | Enquiry ID | Related enquiry, where applicable. | Optional. |
| TSV-D-006 | Lead ID | Related lead, where applicable. | Optional. |
| TSV-D-007 | Opportunity ID | Related opportunity, where applicable. | Optional. |
| TSV-D-008 | Recommendation ID | Related property recommendation. | Optional. |
| TSV-D-009 | Visit Type | Initial, repeat, joint, follow-up or alternative visit. | Mandatory. |
| TSV-D-010 | Visit Priority | High, Medium or Low. | Optional. |
| TSV-D-011 | Visit Purpose | Reason for the visit. | Mandatory. |
| TSV-D-012 | Preferred Visit Date | Customer's preferred date. | Mandatory. |
| TSV-D-013 | Preferred Visit Time | Customer's preferred time. | Mandatory. |
| TSV-D-014 | Alternative Date | Alternative date where provided. | Optional. |
| TSV-D-015 | Alternative Time | Alternative time where provided. | Optional. |
| TSV-D-016 | Assigned Agent ID | Responsible agent. | Mandatory before scheduling. |
| TSV-D-017 | Visit Status | Current visit lifecycle status. | Mandatory. |
| TSV-D-018 | Customer Instructions | Additional customer requirements. | Optional. |
| TSV-D-019 | Internal Notes | Coordination information. | Optional. |
| TSV-D-020 | Created By | User who created the visit. | System-generated. |
| TSV-D-021 | Created Date | Request creation timestamp. | System-generated. |
| TSV-D-022 | Last Updated By | User who last updated the visit. | System-generated. |
| TSV-D-023 | Last Updated Date | Latest update timestamp. | System-generated. |

### 12.2 Scheduling and Coordination Data

| Data ID | Attribute | Description |
|---|---|---|
| TSV-D-024 | Scheduled Visit Date | Confirmed date recorded for the visit. |
| TSV-D-025 | Scheduled Visit Time | Confirmed time recorded for the visit. |
| TSV-D-026 | Actual Visit Date | Actual date of visit execution. |
| TSV-D-027 | Actual Visit Start Time | Actual visit start time, where captured. |
| TSV-D-028 | Actual Visit End Time | Actual visit end time, where captured. |
| TSV-D-029 | Property Access Status | Status of access coordination. |
| TSV-D-030 | Owner / Representative Reference | Relevant property contact reference. |
| TSV-D-031 | Agent Confirmation Status | Agent availability confirmation. |
| TSV-D-032 | Customer Confirmation Status | Customer confirmation. |
| TSV-D-033 | Property Access Confirmation Status | Access confirmation. |
| TSV-D-034 | Confirmation Date | Date confirmation was recorded. |
| TSV-D-035 | Reminder Date | Planned reminder date. |
| TSV-D-036 | Reminder Status | Pending, sent, failed or manually completed. |
| TSV-D-037 | Communication Method | Communication channel used. |
| TSV-D-038 | Communication Notes | Details of visit communication. |

### 12.3 Visit Outcome Data

| Data ID | Attribute | Description |
|---|---|---|
| TSV-D-039 | Visit Outcome ID | Unique outcome reference, where separately maintained. |
| TSV-D-040 | Visit Completion Status | Completed, no-show, cancelled or other approved result. |
| TSV-D-041 | Customer Feedback | Customer's response to the property. |
| TSV-D-042 | Interest Level | Customer interest classification. |
| TSV-D-043 | Feedback Notes | Additional customer comments. |
| TSV-D-044 | Visit Observations | Relevant agent observations. |
| TSV-D-045 | Next Action | Required follow-up action. |
| TSV-D-046 | Follow-up Activity ID | Related follow-up reference. |
| TSV-D-047 | Cancellation Reason | Reason for cancellation. |
| TSV-D-048 | Rescheduling Reason | Reason for changing the schedule. |
| TSV-D-049 | Outcome Recorded By | User who recorded the outcome. |
| TSV-D-050 | Outcome Recorded Date | Outcome recording timestamp. |
| TSV-D-051 | Closure Date | Date the visit was closed. |

A separate visit outcome record may be appropriate where multiple outcomes or participant feedback entries need to be retained.

---

## 13. Roles and Responsibilities

| Role | Responsibilities |
|---|---|
| Real Estate Agent | Creates visit requests, coordinates scheduling, conducts or coordinates visits and records outcomes. |
| Sales Manager | Monitors visit activities and supports escalations. |
| Operations Coordinator | Supports scheduling and participant coordination where assigned. |
| Property Owner / Seller | Provides access coordination through the established communication process. |
| Authorized Property Representative | Supports property access where applicable. |
| Customer | Confirms visit preferences, attends the visit and provides feedback. |
| System Administrator | Maintains user permissions and relevant system configuration. |
| Business Analyst | Defines and maintains process requirements and business rules. |

### 13.1 Responsibility Principles

- Each active site visit must have an identifiable responsible agent.
- Property access arrangements must be coordinated through authorized contacts.
- The customer must receive accurate visit information.
- The agent must record actual visit outcomes.
- The sales manager may monitor unresolved or overdue visit activities.
- The platform must preserve accountability for scheduling changes and visit outcomes.

---

## 14. Exception and Alternative Flow Management

| Exception ID | Scenario | Expected System / Business Response |
|---|---|---|
| TSV-EX-001 | Customer requests a visit without a valid customer record. | Create or correct customer record before proceeding. |
| TSV-EX-002 | Selected property is invalid or archived. | Prevent scheduling and identify the property issue. |
| TSV-EX-003 | Property is no longer available. | Hold or cancel the visit and initiate alternative property search. |
| TSV-EX-004 | Visit request lacks mandatory details. | Display validation errors and request completion. |
| TSV-EX-005 | Assigned agent is unavailable. | Reassign or reschedule the visit. |
| TSV-EX-006 | Owner or representative does not confirm access. | Keep coordination pending and arrange an alternative. |
| TSV-EX-007 | Customer does not confirm the proposed schedule. | Keep confirmation pending and initiate follow-up. |
| TSV-EX-008 | Multiple participants request different dates. | Coordinate an agreed alternative date and time. |
| TSV-EX-009 | Agent scheduling conflict is identified. | Prevent unintended conflict and review reassignment. |
| TSV-EX-010 | Customer requests rescheduling. | Capture reason and initiate revised coordination. |
| TSV-EX-011 | Owner or representative withdraws access. | Notify the responsible agent and review alternatives. |
| TSV-EX-012 | Property becomes unavailable before the visit. | Update visit status and inform the customer. |
| TSV-EX-013 | Customer cancels the visit. | Record cancellation and reason. |
| TSV-EX-014 | Agent cancels or cannot attend. | Reassign or cancel according to business policy. |
| TSV-EX-015 | Customer does not attend. | Record customer no-show and next action. |
| TSV-EX-016 | Property access is unavailable at the scheduled time. | Record the incident and arrange an alternative. |
| TSV-EX-017 | Visit is completed but outcome is not recorded. | Retain Pending Outcome status and prompt the agent. |
| TSV-EX-018 | Customer is interested but requires additional information. | Create a follow-up activity. |
| TSV-EX-019 | Customer rejects the property after viewing. | Capture feedback and initiate alternative search. |
| TSV-EX-020 | Customer requests another visit. | Create a new or repeat site visit request. |
| TSV-EX-021 | Customer expresses negotiation interest. | Initiate PG-010 after appropriate business review. |
| TSV-EX-022 | System is unavailable during scheduling. | Use the approved contingency procedure and reconcile records when service resumes. |

---

## 15. Functional Capabilities

| Capability ID | Functional Capability | Description |
|---|---|---|
| TSV-FC-001 | Site Visit Request Creation | Create new site visit requests. |
| TSV-FC-002 | Customer and Property Association | Link visits with customer and property records. |
| TSV-FC-003 | Opportunity Association | Link visits to related opportunities. |
| TSV-FC-004 | Visit Details Validation | Validate mandatory scheduling information. |
| TSV-FC-005 | Visit Type Classification | Classify initial, repeat and other visit types. |
| TSV-FC-006 | Agent Assignment | Assign a responsible agent. |
| TSV-FC-007 | Agent Availability Review | Support agent scheduling checks. |
| TSV-FC-008 | Property Access Coordination | Record access coordination details. |
| TSV-FC-009 | Visit Scheduling | Record proposed and confirmed schedules. |
| TSV-FC-010 | Participant Confirmation Tracking | Record customer, agent and access confirmations. |
| TSV-FC-011 | Visit Calendar / List View | Display scheduled and upcoming visits. |
| TSV-FC-012 | Visit Reminder Management | Support reminders and reminder tasks. |
| TSV-FC-013 | Rescheduling Management | Update visit dates and retain history. |
| TSV-FC-014 | Cancellation Management | Record cancellations and reasons. |
| TSV-FC-015 | Visit Status Management | Maintain lifecycle status. |
| TSV-FC-016 | Visit Execution Tracking | Record actual visit completion information. |
| TSV-FC-017 | Visit Outcome Recording | Capture visit outcomes. |
| TSV-FC-018 | Customer Feedback Management | Record customer feedback and interest. |
| TSV-FC-019 | Follow-up Integration | Create post-visit follow-up activities. |
| TSV-FC-020 | Negotiation Handoff | Initiate negotiation where appropriate. |
| TSV-FC-021 | Alternative Property Search Handoff | Initiate revised property search. |
| TSV-FC-022 | Visit History | Maintain previous visits and changes. |
| TSV-FC-023 | Visit Reporting | Provide operational visit reports. |
| TSV-FC-024 | Access and Audit Controls | Restrict updates and maintain accountability. |

---

## 16. Process Controls

| Control ID | Control | Control Purpose |
|---|---|---|
| TSV-CTRL-001 | Customer reference validation | Ensure each visit belongs to a valid customer. |
| TSV-CTRL-002 | Property reference validation | Ensure each visit references a valid property. |
| TSV-CTRL-003 | Mandatory visit information validation | Prevent incomplete scheduling. |
| TSV-CTRL-004 | Property eligibility review | Avoid scheduling visits for ineligible properties. |
| TSV-CTRL-005 | Agent assignment control | Establish clear visit responsibility. |
| TSV-CTRL-006 | Agent availability review | Reduce scheduling conflicts. |
| TSV-CTRL-007 | Property access confirmation | Confirm access arrangements where required. |
| TSV-CTRL-008 | Customer confirmation | Ensure customer awareness and agreement. |
| TSV-CTRL-009 | Schedule conflict control | Identify conflicting visit assignments. |
| TSV-CTRL-010 | Visit reminder control | Support timely communication. |
| TSV-CTRL-011 | Rescheduling audit trail | Preserve schedule changes. |
| TSV-CTRL-012 | Cancellation reason control | Maintain cancellation traceability. |
| TSV-CTRL-013 | Visit completion validation | Confirm actual execution information. |
| TSV-CTRL-014 | Outcome recording control | Ensure completed visits have outcomes. |
| TSV-CTRL-015 | Customer feedback control | Maintain feedback traceability. |
| TSV-CTRL-016 | Follow-up handoff control | Ensure required next actions are recorded. |
| TSV-CTRL-017 | Negotiation handoff control | Ensure correct opportunity and property references. |
| TSV-CTRL-018 | Role-based access control | Restrict unauthorized updates. |
| TSV-CTRL-019 | Historical visit retention | Preserve visit history. |
| TSV-CTRL-020 | Reporting definition control | Maintain consistent visit performance measurements. |

---

## 17. Performance Measurement and KPIs

| KPI ID | KPI | Measurement Approach |
|---|---|---|
| TSV-KPI-001 | Site Visit Request Volume | Total site visit requests created in the reporting period. |
| TSV-KPI-002 | Visit Scheduling Rate | Requests successfully scheduled ÷ eligible visit requests × 100. |
| TSV-KPI-003 | Visit Confirmation Rate | Confirmed visits ÷ scheduled visits × 100. |
| TSV-KPI-004 | Visit Completion Rate | Completed visits ÷ confirmed visits due in the reporting period × 100. |
| TSV-KPI-005 | Visit Cancellation Rate | Cancelled visits ÷ scheduled visits × 100. |
| TSV-KPI-006 | Visit Rescheduling Rate | Rescheduled visits ÷ scheduled visits × 100. |
| TSV-KPI-007 | Customer No-Show Rate | Visits with customer no-show ÷ confirmed visits due × 100. |
| TSV-KPI-008 | Average Scheduling Lead Time | Average time between visit request and confirmed schedule. |
| TSV-KPI-009 | Average Time to Complete Coordination | Average time between request creation and scheduling confirmation. |
| TSV-KPI-010 | Post-Visit Outcome Recording Rate | Completed visits with recorded outcomes ÷ completed visits × 100. |
| TSV-KPI-011 | Customer Interest Rate After Visit | Visits resulting in positive customer interest ÷ visits with recorded feedback × 100. |
| TSV-KPI-012 | Negotiation Progression Rate | Completed visits progressing to negotiation ÷ completed visits × 100. |
| TSV-KPI-013 | Alternative Search Rate | Completed visits resulting in alternative property search ÷ completed visits × 100. |
| TSV-KPI-014 | Follow-up Creation Rate | Visits requiring follow-up with a linked activity ÷ visits requiring follow-up × 100. |
| TSV-KPI-015 | Visits by Agent | Number of visits assigned to each agent. |
| TSV-KPI-016 | Visits by Property | Number of visits associated with each property. |

### KPI Governance

- Cancelled visits must be separated from customer no-shows.
- Rescheduled visits must retain their original scheduling history.
- Visit completion rate should use visits due within the reporting period.
- Negotiation progression must be measured using a defined handoff event.
- Baselines and targets must be established using validated operational data.
- KPI definitions must avoid counting one rescheduled visit as multiple unrelated visits.

---

## 18. Integration with Other Process Groups

| Related Process Group | Integration | Information Exchanged |
|---|---|---|
| PG-001 – Property Acquisition and Management | Supplies property inventory and availability information. | Property ID, location, listing status and availability. |
| PG-002 – Property Owner and Seller Management | Supports identification of relevant owner or representative contacts. | Owner and representative references. |
| PG-003 – Customer Management | Supplies customer identity and contact information. | Customer ID and profile. |
| PG-004 – Enquiry Management | Provides original customer enquiry context where applicable. | Enquiry ID and customer requirements. |
| PG-005 – Lead and Opportunity Management | Supplies opportunity information and receives visit outcomes. | Lead ID, opportunity ID and progression details. |
| PG-006 – Agent Assignment and Coordination | Supports responsible agent identification and assignment. | Agent ID and assignment information. |
| PG-007 – Follow-up Management | Receives follow-up activities after visit scheduling or completion. | Activity reference, due date and next action. |
| PG-008 – Property Search and Matching | Provides shortlisted and recommended properties for viewing. | Property ID, requirement ID and recommendation reference. |
| PG-010 – Negotiation Management | Receives customer interest and visit outcome information. | Site Visit ID, property ID and opportunity reference. |
| PG-012 – Management Reporting | Receives visit scheduling and outcome information. | Visit status, outcomes and performance information. |
| PG-013 – User and Access Administration | Controls user permissions for visit information. | User roles and access permissions. |

### 18.1 Key Handoffs

| Handoff ID | From | To | Handoff Event | Information |
|---|---|---|---|---|
| TSV-HO-001 | PG-008 | PG-009 | Customer requests a visit for a recommended property. | Customer, property and recommendation references. |
| TSV-HO-002 | PG-005 | PG-009 | Opportunity requires property viewing. | Opportunity and customer references. |
| TSV-HO-003 | PG-001 | PG-009 | Property availability information is required. | Property availability and listing status. |
| TSV-HO-004 | PG-002 | PG-009 | Owner or representative coordination is required. | Authorized contact reference. |
| TSV-HO-005 | PG-006 | PG-009 | Agent assignment or availability is required. | Agent assignment details. |
| TSV-HO-006 | PG-009 | PG-007 | Customer requires post-visit follow-up. | Site Visit ID and next action. |
| TSV-HO-007 | PG-009 | PG-005 | Visit outcome affects opportunity progression. | Visit outcome and customer interest. |
| TSV-HO-008 | PG-009 | PG-010 | Customer is ready to proceed to negotiation. | Customer, property, opportunity and visit references. |
| TSV-HO-009 | PG-009 | PG-008 | Customer requests alternative properties. | Updated requirement and visit feedback. |
| TSV-HO-010 | PG-009 | PG-012 | Visit information is available for reporting. | Scheduling and outcome records. |

---

## 19. AS-IS to To-Be Improvement Mapping

| AS-IS Observation / Potential Issue | To-Be Improvement | Expected Benefit |
|---|---|---|
| Visit requests may be coordinated through informal communication. | Centralized site visit request records. | Improved traceability. |
| Visit details may be incomplete. | Structured request validation. | Better scheduling information. |
| Agent availability may be difficult to coordinate. | Assigned agent and availability information. | Improved coordination. |
| Property access may require separate confirmation. | Recorded owner/representative coordination. | Better access management. |
| Visit schedules may be maintained independently. | Centralized visit scheduling records. | Better visibility. |
| Participants may not receive consistent reminders. | Reminder management and tracking. | Reduced missed communication. |
| Rescheduling may not retain previous details. | Schedule history and reason tracking. | Improved accountability. |
| Visit outcomes may not be consistently recorded. | Structured outcome management. | Better process continuity. |
| Customer feedback may not be linked to visits. | Visit-specific feedback records. | Better customer insight. |
| Follow-up actions may not be systematically generated. | Integration with PG-007. | Improved customer engagement. |
| Visit outcomes may not influence opportunity records. | Integration with PG-005 and PG-010. | Better progression tracking. |

---

## 20. Proposed User Experience Considerations

### 20.1 Site Visit Request Screen

Should allow the agent to:

- Select customer.
- Select property.
- Link related recommendation.
- Link opportunity.
- Select visit type.
- Enter preferred date and time.
- Record alternative dates.
- Assign responsible agent.
- Add visit instructions.
- Save the request.

### 20.2 Site Visit Scheduling Screen

Should display:

- Requested date and time.
- Agent availability information.
- Customer confirmation status.
- Property access confirmation status.
- Proposed schedule.
- Confirmed schedule.
- Coordination notes.

### 20.3 Visit Calendar / List View

Should support:

- Upcoming visits.
- Today's visits.
- Pending confirmations.
- Visits requiring coordination.
- Rescheduled visits.
- Cancelled visits.
- Completed visits.
- Filters by agent, date, property and status.

### 20.4 Visit Details Screen

Should display:

- Site Visit ID.
- Customer information.
- Property information.
- Responsible agent.
- Visit date and time.
- Confirmation status.
- Property access information.
- Reminder history.
- Scheduling history.
- Related opportunity.

### 20.5 Visit Outcome Screen

Should allow the agent to:

- Mark visit completed.
- Record actual visit details.
- Capture customer feedback.
- Record observations.
- Identify the next action.
- Initiate follow-up.
- Initiate alternative property search.
- Initiate negotiation where appropriate.

### 20.6 Site Visit Dashboard

Should provide visibility into:

- Upcoming visits.
- Pending confirmations.
- Visits requiring rescheduling.
- Visits awaiting outcome.
- Completed visits.
- Customer feedback.
- Visits progressing to negotiation.
- Visits requiring follow-up.

These interface areas are proposed capabilities and will be refined during solution design.

---

## 21. Non-Functional Considerations

| Category | Requirement Consideration |
|---|---|
| Security | Restrict customer, property and contact information according to role permissions. |
| Performance | Support efficient retrieval of visit schedules and details. |
| Data Integrity | Maintain valid relationships between visits, customers, properties and opportunities. |
| Usability | Provide clear scheduling and status information. |
| Auditability | Preserve scheduling changes, cancellations and visit outcomes. |
| Reliability | Maintain visit information and prevent unintended record loss. |
| Availability | Support access to visit schedules during operational hours. |
| Maintainability | Allow authorized updates to visit types and status configuration. |
| Compatibility | Support agreed web browsers and devices. |
| Privacy | Limit access to personal contact information and visit details. |

---

## 22. Dependencies

| Dependency ID | Dependency | Related Process / Area |
|---|---|---|
| TSV-DEP-001 | Customer records must be available. | PG-003 |
| TSV-DEP-002 | Property inventory must contain valid property records. | PG-001 |
| TSV-DEP-003 | Property availability information must be maintained. | PG-001 |
| TSV-DEP-004 | Owner and representative contact information must be available where required. | PG-002 |
| TSV-DEP-005 | Agent records and assignments must be maintained. | PG-006 |
| TSV-DEP-006 | Customer recommendations must be available where the visit originates from a shortlist. | PG-008 |
| TSV-DEP-007 | Opportunity references must be available where applicable. | PG-005 |
| TSV-DEP-008 | Follow-up activities must support post-visit actions. | PG-007 |
| TSV-DEP-009 | Negotiation management must accept relevant visit and opportunity references. | PG-010 |
| TSV-DEP-010 | User permissions must support site visit management. | PG-013 |
| TSV-DEP-011 | Reporting must consume visit information. | PG-012 |
| TSV-DEP-012 | Approved communication methods must be defined. | Communication / Administration |

---

## 23. Assumptions

| Assumption ID | Assumption | Validation Requirement |
|---|---|---|
| TSV-ASM-001 | Site visits are coordinated by assigned real estate agents. | Confirm responsibility model. |
| TSV-ASM-002 | A site visit is associated with one customer and one primary property. | Confirm data model. |
| TSV-ASM-003 | A customer may request multiple visits for the same property. | Confirm repeat visit handling. |
| TSV-ASM-004 | Property access may require owner or representative confirmation. | Confirm coordination policy. |
| TSV-ASM-005 | Agents are responsible for recording visit outcomes. | Confirm operating procedure. |
| TSV-ASM-006 | Visit reminders may initially require manual communication. | Confirm communication capabilities. |
| TSV-ASM-007 | Customer feedback is captured after the visit where available. | Confirm feedback requirements. |
| TSV-ASM-008 | A site visit may result in negotiation, further search or follow-up. | Confirm process handoffs. |
| TSV-ASM-009 | The initial release does not provide automated travel or navigation services. | Confirm scope. |
| TSV-ASM-010 | Historical visit records should remain available to authorized users. | Confirm retention policy. |
| TSV-ASM-011 | The platform records coordination information but does not guarantee physical property access. | Confirm business responsibility boundaries. |

---

## 24. Constraints

| Constraint ID | Constraint | Impact |
|---|---|---|
| TSV-CON-001 | Agent calendar integration is not confirmed. | Availability may initially require manual maintenance. |
| TSV-CON-002 | Property access confirmation may occur outside the platform. | Communication tracking may be partially manual. |
| TSV-CON-003 | Automated SMS, email or messaging integration is not confirmed. | Reminders may require manual action. |
| TSV-CON-004 | Owner and representative contact information may be incomplete. | Scheduling may be delayed. |
| TSV-CON-005 | Real-time property availability is not guaranteed. | Availability requires verification before confirmation. |
| TSV-CON-006 | Customer self-service scheduling is not included in the initial scope. | Agent-led scheduling is assumed. |
| TSV-CON-007 | Live location tracking is outside initial scope. | Visit execution is based on user-recorded information. |
| TSV-CON-008 | Property inspection and certification are outside platform responsibility. | Visit observations must not be represented as certified assessments. |

---

## 25. Open Questions for Business Validation

| Question ID | Open Question | Area |
|---|---|---|
| TSV-OQ-001 | Which site visit types should be supported in the initial release? | Visit Classification |
| TSV-OQ-002 | Who is authorized to create a site visit request? | User Roles |
| TSV-OQ-003 | Can customers request visits directly or only through agents? | Request Initiation |
| TSV-OQ-004 | Which participants must confirm a visit before it is finalized? | Confirmation |
| TSV-OQ-005 | How should agent availability be maintained? | Scheduling |
| TSV-OQ-006 | Should agent calendar integration be included in the initial release? | Integration |
| TSV-OQ-007 | Who is responsible for obtaining property access confirmation? | Coordination |
| TSV-OQ-008 | Should owner or representative confirmation be mandatory for every visit? | Access |
| TSV-OQ-009 | What is the minimum advance notice required for a visit? | Scheduling |
| TSV-OQ-010 | Should the system support multiple customers attending the same visit? | Participants |
| TSV-OQ-011 | How many reminders should be issued before a scheduled visit? | Reminder Policy |
| TSV-OQ-012 | Which communication channels should be supported? | Communication |
| TSV-OQ-013 | What are the approved cancellation reasons? | Cancellation |
| TSV-OQ-014 | How should customer and agent no-shows be distinguished? | Visit Outcome |
| TSV-OQ-015 | Which visit outcome values should be mandatory? | Outcome Management |
| TSV-OQ-016 | Should customer feedback be mandatory before closing a completed visit? | Feedback |
| TSV-OQ-017 | Should repeat visits create a new visit record or update the original record? | Data Model |
| TSV-OQ-018 | Should a cancelled visit automatically create a follow-up activity? | Follow-up |
| TSV-OQ-019 | Under which conditions can a site visit progress to negotiation? | Negotiation Handoff |
| TSV-OQ-020 | Which visit performance reports are required by management? | Reporting |
| TSV-OQ-021 | What is the required retention period for site visit history? | Data Governance |
| TSV-OQ-022 | Should customer self-service visit scheduling be considered for a future release? | Future Scope |

---

## 26. Traceability

| Related Reference | Relationship |
|---|---|
| PC-PI-002 | Addresses potential coordination and customer engagement challenges. |
| PC-PI-003 | Supports customer service and operational efficiency objectives. |
| PC-PI-005 | Aligns with the defined Site Visit Management scope. |
| PC-BAP-001 | Follows the agreed Business Analysis Approach. |
| PC-BAP-005 | Applies requirements traceability and change management principles. |
| PC-PA-001 | Aligns with PG-009 and process IDs PR-033 to PR-036. |
| PC-PA-019 | Uses the AS-IS Site Visit Management analysis as the current-state reference. |
| PC-PA-029 | Follows the To-Be business process framework. |
| PC-PA-034 | Uses lead and opportunity information. |
| PC-PA-036 | Integrates follow-up activities. |
| PC-PA-037 | Receives shortlisted and recommended property information. |

---

## 27. Entry and Exit Criteria

### 27.1 Process Entry Criteria

The process may begin when:

- A customer requests a property viewing.
- An agent identifies a suitable property for viewing.
- A recommendation results in customer interest.
- An opportunity requires a site visit.
- A customer requests a repeat visit.

### 27.2 Request Validation Exit Criteria

The request is ready for coordination when:

- Customer reference is valid.
- Property reference is valid.
- Required visit information is available.
- Responsible agent is identified.
- Proposed visit date and time are captured.

### 27.3 Scheduling Exit Criteria

Scheduling is complete when:

- Agent availability has been reviewed.
- Property access coordination is recorded.
- Customer availability is confirmed.
- Required participant confirmations are obtained.
- Confirmed visit details are recorded.

### 27.4 Execution Exit Criteria

Visit execution is complete when:

- Actual visit status is recorded.
- Actual visit date is captured.
- Relevant execution information is recorded.
- Customer feedback or the reason for missing feedback is documented.

### 27.5 Process Closure Criteria

The visit may be closed when:

- Visit outcome is recorded.
- Required follow-up is initiated.
- Relevant opportunity information is updated.
- No further visit-related action remains pending.

A site visit may also be closed after cancellation or withdrawal, provided the reason and relevant communication status are recorded.

Closure of a site visit does not automatically close the related customer, lead or opportunity.

---

## 28. Expected Business Benefits

The proposed future-state process is expected to support:

1. Consistent site visit request management.
2. Better scheduling coordination.
3. Clear responsibility for each visit.
4. Improved property access coordination.
5. Better visibility into upcoming visits.
6. Reduced risk of missed confirmations.
7. More controlled rescheduling and cancellation.
8. Improved recording of visit outcomes.
9. Better capture of customer feedback.
10. Faster transition to follow-up activities.
11. Improved opportunity progression tracking.
12. Better management reporting on visit performance.

Benefits should be evaluated after implementation using agreed baselines and business-approved targets.

---

## 29. Validation and Approval

### 29.1 Validation Checklist

| Validation Area | Validation Status |
|---|---|
| Site visit types | Proposed – Pending validation |
| Request creation responsibilities | Pending business validation |
| Customer and property relationships | Proposed – Pending validation |
| Required visit information | Proposed – Pending validation |
| Agent assignment | Proposed – Pending validation |
| Agent availability management | Pending business validation |
| Property access coordination | Pending business validation |
| Customer confirmation | Proposed – Pending validation |
| Reminder policy | Pending business validation |
| Rescheduling rules | Proposed – Pending validation |
| Cancellation rules | Proposed – Pending validation |
| No-show classification | Proposed – Pending validation |
| Visit outcome values | Proposed – Pending validation |
| Customer feedback requirements | Pending business validation |
| Follow-up integration | Proposed – Pending validation |
| Negotiation handoff | Proposed – Pending validation |
| Reporting requirements | Proposed – Pending validation |

### 29.2 Review and Approval

| Role | Name | Status | Date |
|---|---|---|---|
| Business Analyst | Rushikesh Gaikwad | Prepared | 07 December 2026 |
| Business Owner / Sponsor | To be confirmed | Pending Review | TBD |
| Sales Manager | To be confirmed | Pending Review | TBD |
| Project Manager / Delivery Lead | To be confirmed | Pending Review | TBD |

---

## 30. Conclusion

The proposed To-Be Site Visit Management process establishes a structured approach for coordinating property viewings from initial customer request through scheduling, execution, feedback and closure.

It introduces centralized visit records, participant coordination, agent assignment, confirmation tracking, rescheduling, cancellation management, outcome recording and integration with follow-up and negotiation processes.

The process creates a clear operational connection between Property Search and Matching and the subsequent stages of customer engagement and transaction progression.

This design will serve as the future-state business reference for detailed requirements, process diagrams, user stories and solution development.

**Next Process Design:** To-Be Negotiation Management Process Design (PG-010).
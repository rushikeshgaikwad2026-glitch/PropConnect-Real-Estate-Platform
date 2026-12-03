# PG-009 – Site Visit Management Gap Analysis

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | PG-009 – Site Visit Management Gap Analysis |
| Document ID | PC-PA-066 |
| Process Group | PG-009 – Site Visit Management |
| Process IDs | PR-033 to PR-036 |
| Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Creation Date | 04 January 2027 |
| Review Status | Pending Review |
| Approval Status | Pending Approval |
| Classification | Project Documentation |

---

# 1. Introduction

## 1.1 Purpose

This document presents the gap analysis for PG-009 – Site Visit Management.

The analysis compares the AS-IS process reference model with the proposed To-Be process design to identify candidate gaps in site visit initiation, scheduling, coordination, confirmation, execution, outcome recording and subsequent customer engagement.

The objective is to establish a structured process through which property visits can be coordinated and monitored while maintaining visibility of customer, agent, property and owner-related arrangements.

## 1.2 Background

Site visits are an important activity in the residential real estate consultancy lifecycle.

After a customer expresses interest in a property, the consultancy may need to coordinate several parties:

- Customer or prospective buyer/tenant.
- Assigned real estate agent.
- Property owner or authorized representative.
- Property access contact, where applicable.
- Operations coordinator or scheduling support.

The process may involve confirming property availability, agreeing on a visit date and time, communicating visit details, handling schedule changes and capturing the customer's response after the visit.

Poor coordination can create avoidable delays, missed appointments, repeated communication and incomplete customer interaction history.

PropConnect proposes a centralized site visit management capability to improve coordination and traceability.

## 1.3 Objectives

This analysis aims to:

1. Examine site visit initiation and eligibility.
2. Identify gaps in visit request information.
3. Assess scheduling and availability coordination.
4. Evaluate customer, agent and property access confirmation.
5. Identify gaps in visit status management.
6. Assess rescheduling and cancellation controls.
7. Evaluate visit execution and attendance recording.
8. Identify gaps in visit outcome capture.
9. Assess follow-up and opportunity integration.
10. Establish process controls and reporting implications.
11. Recommend improvements and closure criteria.

## 1.4 Analysis Approach

The assessment follows PC-PA-056 – Gap Analysis Framework and Assessment Methodology.

The comparison considers process structure, information, responsibilities, controls, technology, integration, customer experience and reporting.

All identified gaps are candidate findings pending validation.

---

# 2. Reference Documents

| Reference ID | Document | Purpose |
|---|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework | Process architecture |
| PC-PA-019 | AS-IS Site Visit Management Process Analysis | Current-state reference |
| PC-PA-020 | AS-IS Site Visit Management BPMN | Current-state process diagram |
| PC-PA-029 | To-Be Business Process Framework and Future-State Design Principles | Future-state principles |
| PC-PA-032 | To-Be Customer Management Process Design | Customer information |
| PC-PA-034 | To-Be Lead and Opportunity Management Process Design | Customer opportunity context |
| PC-PA-035 | To-Be Agent Assignment and Coordination Process Design | Agent ownership and availability |
| PC-PA-036 | To-Be Follow-up Management Process Design | Follow-up coordination |
| PC-PA-037 | To-Be Property Search and Matching Process Design | Property recommendations |
| PC-PA-038 | To-Be Site Visit Management Process Design | Future-state process |
| PC-PA-039 | To-Be Negotiation Management Process Design | Post-visit negotiation handoff |
| PC-PA-041 | To-Be Management Reporting Process Design | Reporting |
| PC-PA-051 | To-Be Site Visit Management BPMN | Future-state process diagram |
| PC-PA-056 | Gap Analysis Framework and Assessment Methodology | Gap assessment standards |
| PC-PA-057 | Consolidated Gap Register | Central gap tracking |
| PC-PA-060 | PG-003 Customer Management Gap Analysis | Customer data dependencies |
| PC-PA-062 | PG-005 Lead and Opportunity Management Gap Analysis | Opportunity dependencies |
| PC-PA-063 | PG-006 Agent Assignment and Coordination Gap Analysis | Agent coordination dependencies |
| PC-PA-064 | PG-007 Follow-up Management Gap Analysis | Follow-up dependencies |
| PC-PA-065 | PG-008 Property Search and Matching Gap Analysis | Property selection dependencies |

---

# 3. Process Overview

## 3.1 Process Group Information

| Attribute | Details |
|---|---|
| Process Group ID | PG-009 |
| Process Group Name | Site Visit Management |
| Process IDs | PR-033 to PR-036 |
| Business Area | Customer Engagement and Property Viewing |
| Proposed Process Owner | Sales Manager |
| Primary Participants | Real Estate Agent, Operations Coordinator, Customer, Property Owner or Representative |
| Upstream Processes | PG-001, PG-003, PG-005, PG-006, PG-007, PG-008 |
| Downstream Processes | PG-007, PG-010, PG-011, PG-012 |
| Primary Business Outcome | Coordinated property visits with recorded confirmation, execution status and customer outcome |

## 3.2 Process Scope

| Process ID | Process Name | Analysis Focus |
|---|---|---|
| PR-033 | Site Visit Request and Initiation | Create a visit against a relevant customer and property |
| PR-034 | Site Visit Scheduling and Coordination | Coordinate customer, agent and property access availability |
| PR-035 | Site Visit Execution and Status Tracking | Monitor visit execution, attendance and changes |
| PR-036 | Site Visit Outcome and Follow-up | Record feedback and determine subsequent actions |

## 3.3 Key Business Concepts

| Concept | Definition |
|---|---|
| Site Visit Request | A request to arrange a physical or otherwise approved property viewing |
| Site Visit Record | Centralized record containing visit details and status |
| Visit Schedule | Agreed date and time for the visit |
| Visit Confirmation | Recorded confirmation from relevant participants |
| Property Access Confirmation | Confirmation that access arrangements have been coordinated |
| Visit Attendance | Recorded participation or non-attendance |
| Visit Outcome | Customer response or operational result after the visit |
| Rescheduling | Changing the planned visit date or time |
| Cancellation | Terminating a planned visit |
| Follow-up Action | Subsequent customer or operational activity arising from the visit |

## 3.4 Process Boundaries

The site visit process coordinates property viewing activities.

The platform:

- Records visit requests.
- Supports scheduling.
- Tracks confirmation.
- Maintains visit status.
- Records attendance and outcomes.
- Supports follow-up and handoff.

The platform does not guarantee physical access, property condition, legal title, ownership rights or the accuracy of information supplied by property representatives.

A completed site visit does not automatically mean the customer has accepted the property or that a negotiation or transaction has started.

---

# 4. AS-IS and To-Be Comparison

## 4.1 AS-IS Reference

The AS-IS reference model represents site visit coordination as an activity following customer interest in a property.

The analysis considers the following potential activities:

1. Identify customer interest.
2. Identify the property.
3. Receive or initiate a visit request.
4. Coordinate possible dates and times.
5. Check agent availability.
6. Contact the owner or representative.
7. Confirm visit arrangements.
8. Communicate details to the customer.
9. Conduct or attempt the visit.
10. Record visit completion or non-completion.
11. Capture customer feedback.
12. Initiate follow-up.

The actual consistency, ownership and supporting tools used for these activities require validation.

## 4.2 To-Be Reference

PC-PA-038 proposes a structured site visit lifecycle:

1. Initiate a site visit request.
2. Validate customer and property references.
3. Check whether the property is suitable for scheduling.
4. Assign the responsible agent.
5. Propose visit dates and times.
6. Coordinate customer availability.
7. Coordinate agent availability.
8. Confirm property access arrangements.
9. Record confirmation status.
10. Finalize the visit schedule.
11. Notify relevant participants.
12. Monitor the visit.
13. Record attendance and execution status.
14. Capture customer feedback.
15. Determine subsequent actions.
16. Close the visit record.

## 4.3 Comparison Matrix

| Analysis Area | AS-IS Reference | To-Be Design | Candidate Gap |
|---|---|---|---|
| Visit initiation | Initiation method requires validation | Structured visit request | Request standardization |
| Customer linkage | Customer association requires validation | Customer-linked visit | Data relationship |
| Property linkage | Property association requires validation | Property-linked visit | Data relationship |
| Eligibility | Scheduling eligibility requires validation | Pre-scheduling checks | Control gap |
| Agent assignment | Responsibility requires validation | Assigned agent | Ownership visibility |
| Availability | Coordination method requires validation | Availability checks | Scheduling control |
| Owner coordination | Access confirmation requires validation | Recorded access coordination | Coordination gap |
| Scheduling | Scheduling approach requires validation | Centralized scheduling | Scheduling capability |
| Confirmation | Confirmation tracking requires validation | Separate confirmation statuses | Confirmation gap |
| Notifications | Communication method requires validation | Controlled notifications | Communication gap |
| Rescheduling | Change handling requires validation | Controlled rescheduling | Change management |
| Cancellation | Cancellation handling requires validation | Structured cancellation | Lifecycle control |
| Attendance | Attendance recording requires validation | Attendance tracking | Execution traceability |
| Visit outcome | Feedback recording requires validation | Structured outcome capture | Outcome management |
| Follow-up | Next action linkage requires validation | Follow-up integration | Process integration |
| Reporting | Performance visibility requires validation | Operational reporting | Reporting gap |

---

# 5. Identified Gap Register

## 5.1 Gap Summary

The following twelve candidate gaps have been identified.

| Gap ID | Gap Title | Category | Impact | Priority |
|---|---|---|---|---|
| GAP-085 | Standardized Site Visit Request Capture | Data and Information | High | P2 |
| GAP-086 | Customer, Property and Opportunity Linkage | Data and Information | High | P2 |
| GAP-087 | Site Visit Eligibility and Property Readiness Validation | Control and Governance | High | P2 |
| GAP-088 | Integrated Customer, Agent and Property Access Availability Coordination | Process | High | P2 |
| GAP-089 | Centralized Site Visit Scheduling and Conflict Prevention | Technology and Automation | High | P2 |
| GAP-090 | Separate and Trackable Visit Confirmation Management | Process | High | P2 |
| GAP-091 | Timely Visit Communication and Notification Management | Customer Experience | Moderate | P3 |
| GAP-092 | Controlled Rescheduling and Cancellation Management | Process | High | P2 |
| GAP-093 | Standardized Visit Execution and Attendance Recording | Data and Information | Moderate | P3 |
| GAP-094 | Structured Site Visit Outcome and Customer Feedback Capture | Data and Information | High | P2 |
| GAP-095 | Integrated Post-Visit Follow-up and Opportunity Handoff | Integration and Dependency | High | P2 |
| GAP-096 | Site Visit Monitoring and Performance Reporting | Reporting and Performance | Moderate | P3 |

**Total candidate gaps: 12**

The impact and priority ratings are preliminary.

---

# 6. Detailed Gap Analysis

## 6.1 GAP-085 – Standardized Site Visit Request Capture

| Attribute | Details |
|---|---|
| Gap ID | GAP-085 |
| Process | PR-033 |
| Category | Data and Information |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state model includes initiating a site visit following customer interest.

The consistency of capturing visit request information requires validation.

### To-Be Design

The future-state process proposes a structured site visit request containing:

- Visit reference.
- Customer reference.
- Property reference.
- Related requirement.
- Related opportunity, where applicable.
- Assigned agent.
- Requested date.
- Preferred time.
- Visit type.
- Customer availability.
- Special instructions.
- Request source.
- Requesting user.
- Request date.
- Visit status.

### Identified Gap

Without standardized visit request information, scheduling may require repeated clarification and manual coordination.

### Potential Root Cause Hypotheses

- Visit information may not follow a standard structure.
- Customer and property references may be recorded separately.
- Important scheduling information may be omitted.
- Visit requests may not have unique identifiers.

### Business Impact

- Incomplete scheduling information.
- Repeated clarification.
- Increased coordination effort.
- Reduced traceability.

### Recommendation

Introduce a standardized site visit request with mandatory fields, controlled values and unique visit identification.

### Proposed Closure Criteria

- Visit requests use a defined structure.
- Customer and property references are mandatory where applicable.
- Requested date and time preferences can be recorded.
- Visit requests have unique identifiers.
- Request creation is traceable.

### Traceability

PC-PA-038, PC-PA-051.

---

## 6.2 GAP-086 – Customer, Property and Opportunity Linkage

| Attribute | Details |
|---|---|
| Gap ID | GAP-086 |
| Process | PR-033 |
| Category | Data and Information |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

Site visits depend on identifying the customer and property involved.

The consistency of linking visits to relevant business records requires validation.

### To-Be Design

The proposed solution maintains relationships between:

- Customer.
- Property.
- Customer requirement.
- Lead or opportunity, where applicable.
- Assigned agent.
- Visit record.
- Follow-up activity.

### Identified Gap

Without reliable relationships between these records, visit history may become fragmented.

### Potential Root Cause Hypotheses

- Visit information may be stored independently.
- Customer and property references may not be consistently maintained.
- Multiple opportunities may exist for the same customer.
- Visit records may not identify the relevant requirement.

### Business Impact

- Fragmented customer history.
- Difficulty reviewing property interest.
- Incomplete opportunity tracking.
- Reporting inaccuracies.

### Recommendation

Establish explicit relationships between site visit records and the relevant customer, property and opportunity.

The relationship model should allow one customer and one opportunity to have multiple visits.

### Proposed Closure Criteria

- Each visit references the relevant customer and property.
- Opportunity association is supported where applicable.
- Multiple visits can be associated with the same opportunity.
- Visit history is accessible from authorized business records.

### Traceability

PC-PA-032, PC-PA-034, PC-PA-038.

---

## 6.3 GAP-087 – Site Visit Eligibility and Property Readiness Validation

| Attribute | Details |
|---|---|
| Gap ID | GAP-087 |
| Process | PR-033, PR-034 |
| Category | Control and Governance |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The AS-IS process includes coordinating a visit for a property of interest.

The checks performed before scheduling require validation.

### To-Be Design

The future-state design proposes eligibility checks before a visit is finalized.

Potential checks include:

- Property record exists.
- Property is active.
- Property is suitable for the intended transaction.
- Property availability is recorded.
- Property access arrangements can be coordinated.
- Customer and property references are valid.
- Assigned agent is available.
- Required visit details are present.

### Identified Gap

Without pre-scheduling validation, visits may be arranged for properties that are inactive, unavailable or not ready for viewing.

### Potential Root Cause Hypotheses

- Property status may not be checked before scheduling.
- Availability information may be outdated.
- Visit eligibility criteria may not be defined.
- Property access confirmation may be handled separately.

### Business Impact

- Failed or unnecessary visits.
- Customer dissatisfaction.
- Wasted agent time.
- Repeated scheduling effort.

### Recommendation

Introduce a visit eligibility checklist and property readiness validation.

Where availability or access is uncertain, the visit should remain pending confirmation rather than being represented as fully confirmed.

### Proposed Closure Criteria

- Eligibility rules are documented.
- Inactive properties are prevented from progressing through normal scheduling.
- Availability status is visible.
- Unconfirmed access is identifiable.
- Validation results are traceable.

### Traceability

PC-PA-030, PC-PA-038, PC-PA-065.

---

## 6.4 GAP-088 – Integrated Customer, Agent and Property Access Availability Coordination

| Attribute | Details |
|---|---|
| Gap ID | GAP-088 |
| Process | PR-034 |
| Category | Process |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

Visit scheduling may require coordination among the customer, agent and property owner or representative.

The coordination approach requires validation.

### To-Be Design

The future-state process proposes capturing availability and confirmation from relevant parties.

The coordination model should consider:

- Customer preferred dates.
- Agent availability.
- Owner or representative availability.
- Property access conditions.
- Agreed visit time.
- Responsible coordinator.

### Identified Gap

Without a structured availability coordination process, scheduling may depend on separate communications and repeated manual checks.

### Potential Root Cause Hypotheses

- Availability information may be maintained separately.
- There may be no centralized view of coordination status.
- Responsibilities may not be clear.
- Property access confirmation may not be recorded.

### Business Impact

- Scheduling delays.
- Repeated communication.
- Appointment conflicts.
- Unclear visit ownership.

### Recommendation

Introduce a coordination workflow that records the availability and confirmation status of relevant participants.

The platform should not assume that a proposed date is confirmed merely because one participant has accepted it.

### Proposed Closure Criteria

- Relevant availability information can be recorded.
- Confirmation from required participants is distinguishable.
- The coordinator is identifiable.
- Unresolved availability issues are visible.
- Final scheduling requires approved confirmation conditions.

### Traceability

PC-PA-035, PC-PA-038.

---

## 6.5 GAP-089 – Centralized Site Visit Scheduling and Conflict Prevention

| Attribute | Details |
|---|---|
| Gap ID | GAP-089 |
| Process | PR-034 |
| Category | Technology and Automation |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The AS-IS model includes agreeing on visit dates and times.

The availability of centralized scheduling and conflict checks requires validation.

### To-Be Design

The future-state process proposes centralized scheduling with:

- Visit date.
- Start time.
- Expected duration.
- Assigned agent.
- Property.
- Customer.
- Confirmation status.
- Scheduling history.
- Conflict indicators.

### Identified Gap

Without centralized scheduling, overlapping visits and conflicting agent assignments may be difficult to identify.

### Potential Root Cause Hypotheses

- Scheduling records may be maintained separately.
- Agent calendars may not be visible.
- Visit duration may not be considered.
- Changes may not update all relevant records.

### Business Impact

- Double booking.
- Agent scheduling conflicts.
- Delayed visits.
- Increased administrative effort.

### Recommendation

Introduce centralized scheduling with:

1. Calendar or schedule view.
2. Conflict detection.
3. Agent assignment validation.
4. Visit duration.
5. Rescheduling history.
6. Clear confirmation status.

External calendar integration may be assessed separately.

### Proposed Closure Criteria

- Visits can be centrally scheduled.
- Conflicting assignments can be identified.
- Assigned agent availability can be reviewed.
- Schedule changes are recorded.
- Approved scheduling rules are applied.

### Traceability

PC-PA-035, PC-PA-038, PC-PA-051.

---

## 6.6 GAP-090 – Separate and Trackable Visit Confirmation Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-090 |
| Process | PR-034 |
| Category | Process |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The AS-IS process includes confirming visit arrangements.

The method for recording confirmation from different participants requires validation.

### To-Be Design

The future-state process proposes distinct confirmation information for relevant parties.

Potential confirmation dimensions include:

- Customer confirmation.
- Agent confirmation.
- Property access confirmation.
- Owner or representative confirmation.
- Overall visit confirmation.

### Identified Gap

A single confirmation status may not provide sufficient visibility into whether all required arrangements are complete.

### Potential Root Cause Hypotheses

- Confirmation information may be recorded informally.
- Different confirmation responsibilities may not be distinguished.
- Confirmation changes may not be traceable.
- A visit may be marked confirmed prematurely.

### Business Impact

- Unclear appointment readiness.
- Missed visits.
- Incomplete communication.
- Increased operational risk.

### Recommendation

Introduce separate confirmation statuses and an overall confirmation rule.

For example, a visit should only be treated as confirmed when all required confirmations have been received or an approved exception is recorded.

### Proposed Closure Criteria

- Confirmation dimensions are defined.
- Each confirmation can be tracked separately.
- Pending confirmations are visible.
- Overall status follows approved rules.
- Confirmation changes are recorded.

### Traceability

PC-PA-038.

---

## 6.7 GAP-091 – Timely Visit Communication and Notification Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-091 |
| Process | PR-034 |
| Category | Customer Experience |
| Impact | Moderate |
| Priority | P3 – Medium |
| Status | Candidate – Pending Validation |

### AS-IS Reference

Visit arrangements need to be communicated to the customer and other relevant participants.

The communication process requires validation.

### To-Be Design

The proposed solution supports recording and communicating:

- Visit date and time.
- Property details.
- Meeting or access instructions.
- Assigned agent.
- Contact information.
- Changes to visit arrangements.
- Cancellation information.

### Identified Gap

Without structured visit communication, participants may not receive consistent or timely appointment information.

### Potential Root Cause Hypotheses

- Communications may be distributed through separate channels.
- Visit changes may not be communicated consistently.
- Notification responsibilities may be unclear.
- Communication history may not be recorded.

### Business Impact

- Missed appointments.
- Customer confusion.
- Repeated enquiries.
- Coordination effort.

### Recommendation

Introduce controlled notification and communication capabilities.

The system should record notification events where supported and distinguish between a notification being generated, sent and successfully delivered when delivery information is available.

### Proposed Closure Criteria

- Visit details can be communicated using approved methods.
- Schedule changes trigger appropriate communication.
- Notification history is recorded where supported.
- Delivery status is not assumed without evidence.

### Traceability

PC-PA-036, PC-PA-038.

---

## 6.8 GAP-092 – Controlled Rescheduling and Cancellation Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-092 |
| Process | PR-034, PR-035 |
| Category | Process |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

Visit schedules may change because of customer unavailability, agent conflicts, property access issues or other circumstances.

The current handling of rescheduling and cancellation requires validation.

### To-Be Design

The future-state process proposes controlled rescheduling and cancellation.

The system should record:

- Original schedule.
- Revised schedule.
- Reason for change.
- Requested by.
- Change date.
- Approval or confirmation where required.
- Communication status.
- Cancellation reason.
- Final visit status.

### Identified Gap

Without controlled change management, original arrangements and reasons for schedule changes may be lost.

### Potential Root Cause Hypotheses

- Changes may be communicated informally.
- Previous schedule details may be overwritten.
- Cancellation reasons may not be standardized.
- Participants may not be notified consistently.

### Business Impact

- Conflicting appointment information.
- Incomplete audit history.
- Repeated coordination.
- Difficulty analyzing cancellations.

### Recommendation

Introduce controlled rescheduling and cancellation functionality.

A rescheduled visit should retain its previous schedule history.

A cancelled visit should retain the cancellation reason and should not be treated as completed.

### Proposed Closure Criteria

- Rescheduling is supported.
- Original schedule is preserved.
- Change reasons can be recorded.
- Cancellation reasons can be recorded.
- Relevant participants can be notified.
- Final statuses remain distinguishable.

### Traceability

PC-PA-038, PC-PA-051.

---

## 6.9 GAP-093 – Standardized Visit Execution and Attendance Recording

| Attribute | Details |
|---|---|
| Gap ID | GAP-093 |
| Process | PR-035 |
| Category | Data and Information |
| Impact | Moderate |
| Priority | P3 – Medium |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The AS-IS process includes conducting or attempting a site visit.

The method for recording actual visit execution and attendance requires validation.

### To-Be Design

The future-state process proposes structured execution information.

Potential fields include:

- Actual visit date.
- Actual start and end time, where required.
- Customer attendance.
- Agent attendance.
- Visit execution status.
- Property access result.
- Reason for non-completion.
- Recorded by.
- Remarks.

### Identified Gap

Without structured execution and attendance information, scheduled visits may not be reliably distinguished from completed or attempted visits.

### Potential Root Cause Hypotheses

- Execution status may not be consistently recorded.
- Attendance may not be captured.
- Non-completion reasons may not be standardized.
- Visit records may remain open after the scheduled date.

### Business Impact

- Inaccurate operational reporting.
- Incomplete customer history.
- Difficulty monitoring missed visits.
- Unclear next actions.

### Recommendation

Introduce standardized execution statuses and attendance recording.

Illustrative statuses include:

- Scheduled.
- In Progress.
- Completed.
- Attempted – Not Completed.
- Customer No-Show.
- Agent Unavailable.
- Property Access Failed.
- Cancelled.
- Rescheduled.

Final status definitions should be validated before implementation.

### Proposed Closure Criteria

- Execution status is mandatory at closure.
- Attendance can be recorded.
- Non-completion reasons can be captured.
- Scheduled and completed visits are distinguishable.
- Visit execution history is retained.

### Traceability

PC-PA-038, PC-PA-041.

---

## 6.10 GAP-094 – Structured Site Visit Outcome and Customer Feedback Capture

| Attribute | Details |
|---|---|
| Gap ID | GAP-094 |
| Process | PR-036 |
| Category | Data and Information |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The AS-IS process includes obtaining customer feedback after a visit.

The consistency of capturing feedback and visit outcomes requires validation.

### To-Be Design

The future-state process proposes structured visit outcome recording.

Potential outcomes include:

- Interested.
- Not Interested.
- Requires Another Visit.
- More Information Required.
- Budget Concern.
- Location Concern.
- Property Condition Concern.
- Property Does Not Meet Requirements.
- Interested in Negotiation.
- Decision Pending.
- Other.

### Identified Gap

Without standardized outcome recording, customer preferences and property evaluation may not be available for subsequent decisions.

### Potential Root Cause Hypotheses

- Feedback may be recorded in free text.
- Feedback may not be linked to the relevant property.
- Visit outcome categories may not be standardized.
- Subsequent actions may not be consistently identified.

### Business Impact

- Incomplete customer history.
- Repeated unsuitable recommendations.
- Limited insight into customer preferences.
- Delayed follow-up and negotiation.

### Recommendation

Introduce structured feedback and outcome capture.

The visit record should support:

1. Customer feedback.
2. Property-specific comments.
3. Interest status.
4. Reason for rejection where applicable.
5. Further visit requirement.
6. Follow-up requirement.
7. Opportunity status reference.
8. Outcome date and recording user.

### Proposed Closure Criteria

- Outcome categories are documented.
- Feedback can be associated with the property and visit.
- Customer interest is recorded.
- Rejection reasons can be captured.
- Follow-up requirements are identifiable.

### Traceability

PC-PA-037, PC-PA-038, PC-PA-062.

---

## 6.11 GAP-095 – Integrated Post-Visit Follow-up and Opportunity Handoff

| Attribute | Details |
|---|---|
| Gap ID | GAP-095 |
| Process | PR-036 |
| Category | Integration and Dependency |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

Following a visit, customer feedback may require further action.

The connection between visit outcomes, follow-up activities and opportunity progression requires validation.

### To-Be Design

The future-state design proposes integrating site visit outcomes with:

- Follow-up management.
- Lead and opportunity management.
- Negotiation management.
- Customer management.

Possible actions include:

- Schedule a follow-up call.
- Arrange another visit.
- Share additional property information.
- Update customer requirements.
- Initiate negotiation discussion.
- Close or update an opportunity where appropriate.

### Identified Gap

Without structured handoff, visit outcomes may not reliably result in appropriate subsequent actions.

### Potential Root Cause Hypotheses

- Visit outcomes may not trigger follow-up activity creation.
- Follow-up records may not reference the visit.
- Opportunity updates may be performed separately.
- Responsibility for subsequent actions may be unclear.

### Business Impact

- Delayed customer engagement.
- Missed follow-up opportunities.
- Fragmented opportunity history.
- Incomplete pipeline information.

### Recommendation

Introduce structured post-visit action management.

The system should allow authorized users to create linked follow-up activities and update opportunity information based on the recorded outcome.

A completed visit should not automatically move an opportunity into negotiation or transaction stages.

### Proposed Closure Criteria

- Follow-up activities can reference a visit.
- Responsibility for subsequent action is identifiable.
- Opportunity updates are traceable.
- Multiple visits and follow-ups can be linked to the same opportunity.
- Visit completion does not automatically imply deal progression.

### Traceability

PC-PA-034, PC-PA-036, PC-PA-038, PC-PA-039.

---

## 6.12 GAP-096 – Site Visit Monitoring and Performance Reporting

| Attribute | Details |
|---|---|
| Gap ID | GAP-096 |
| Process | PR-033 to PR-036 |
| Category | Reporting and Performance |
| Impact | Moderate |
| Priority | P3 – Medium |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state process includes site visit coordination and execution.

The availability of consolidated monitoring and reporting requires validation.

### To-Be Design

The future-state design proposes reporting across:

- Scheduled visits.
- Completed visits.
- Cancelled visits.
- Rescheduled visits.
- Pending confirmations.
- Customer no-shows.
- Property access failures.
- Visit outcomes.
- Agent-wise visit activity.
- Follow-up actions.

### Identified Gap

Without structured reporting, management may have limited visibility into visit scheduling performance and customer outcomes.

### Potential Root Cause Hypotheses

- Visit statuses may not be recorded consistently.
- Outcomes may not use standard categories.
- Visit records may not be linked to opportunities.
- Reporting definitions may not be established.

### Business Impact

- Limited operational oversight.
- Difficulty identifying recurring scheduling issues.
- Incomplete agent activity visibility.
- Reduced understanding of customer engagement outcomes.

### Recommendation

Introduce a site visit dashboard and reporting catalogue with clearly defined metrics.

### Proposed Closure Criteria

- Visit status definitions are approved.
- Reporting measures are documented.
- Completed and cancelled visits are distinguishable.
- Outcome information is reportable.
- Reports reconcile with underlying visit records.

### Traceability

PC-PA-038, PC-PA-041.

---

# 7. Root Cause Analysis

## 7.1 Potential Root Cause Summary

| Root Cause ID | Potential Root Cause | Related Gaps |
|---|---|---|
| PG009-RCA-001 | Site visit request information may not be standardized | GAP-085 |
| PG009-RCA-002 | Visit records may not be consistently linked to customer, property and opportunity records | GAP-086 |
| PG009-RCA-003 | Pre-scheduling eligibility and property readiness checks may be insufficient | GAP-087 |
| PG009-RCA-004 | Customer, agent and property access coordination may not be centralized | GAP-088 |
| PG009-RCA-005 | Scheduling and conflict management may rely on separate records | GAP-089 |
| PG009-RCA-006 | Confirmation responsibilities and statuses may not be distinguished | GAP-090 |
| PG009-RCA-007 | Visit communication and notification history may not be consistently maintained | GAP-091 |
| PG009-RCA-008 | Rescheduling and cancellation changes may not preserve complete history | GAP-092 |
| PG009-RCA-009 | Visit execution and attendance may not be recorded using standard statuses | GAP-093 |
| PG009-RCA-010 | Customer feedback and visit outcomes may not be standardized | GAP-094 |
| PG009-RCA-011 | Post-visit activities may not be linked to follow-up and opportunity records | GAP-095 |
| PG009-RCA-012 | Site visit reporting measures may not be consistently defined | GAP-096 |

## 7.2 Root Cause Validation

The following areas require further investigation:

- Visit request creation and ownership.
- Customer and property record linkage.
- Scheduling eligibility.
- Agent and owner availability.
- Confirmation rules.
- Communication methods.
- Rescheduling and cancellation practices.
- Attendance recording.
- Visit outcome categories.
- Follow-up creation.
- Opportunity updates.
- Management reporting.

Root cause hypotheses should only be confirmed after appropriate process validation.

---

# 8. Impact Assessment

## 8.1 Business Impact Summary

| Impact Area | Potential Effect |
|---|---|
| Customer Experience | Confusing or poorly coordinated visit arrangements |
| Agent Productivity | Additional scheduling and coordination effort |
| Property Access | Risk of unsuccessful visits |
| Operational Efficiency | Repeated communication and manual rescheduling |
| Data Quality | Incomplete visit and attendance records |
| Customer Engagement | Feedback may not be captured consistently |
| Opportunity Management | Post-visit actions may be delayed |
| Process Governance | Unclear confirmation and cancellation controls |
| Reporting | Incomplete visibility into visit performance |

## 8.2 Priority Distribution

| Priority | Number of Gaps | Gap IDs |
|---|---:|---|
| P2 – High | 9 | GAP-085, GAP-086, GAP-087, GAP-088, GAP-089, GAP-090, GAP-092, GAP-094, GAP-095 |
| P3 – Medium | 3 | GAP-091, GAP-093, GAP-096 |
| P1 – Critical | 0 | None currently identified |
| P4 – Low | 0 | None currently identified |

The priority classifications are preliminary and subject to validation.

---

# 9. Recommended Improvement Roadmap

## 9.1 Improvement Initiatives

| Initiative ID | Improvement Initiative | Related Gaps | Priority |
|---|---|---|---|
| PG009-IMP-001 | Standardize site visit request information | GAP-085 | P2 |
| PG009-IMP-002 | Establish customer, property and opportunity relationships | GAP-086 | P2 |
| PG009-IMP-003 | Introduce visit eligibility and property readiness checks | GAP-087 | P2 |
| PG009-IMP-004 | Centralize availability coordination | GAP-088 | P2 |
| PG009-IMP-005 | Introduce centralized visit scheduling | GAP-089 | P2 |
| PG009-IMP-006 | Establish participant-specific confirmation tracking | GAP-090 | P2 |
| PG009-IMP-007 | Improve visit communication and notifications | GAP-091 | P3 |
| PG009-IMP-008 | Introduce controlled rescheduling and cancellation | GAP-092 | P2 |
| PG009-IMP-009 | Standardize execution and attendance recording | GAP-093 | P3 |
| PG009-IMP-010 | Standardize visit outcome and feedback capture | GAP-094 | P2 |
| PG009-IMP-011 | Integrate follow-up and opportunity handoffs | GAP-095 | P2 |
| PG009-IMP-012 | Establish site visit monitoring and reporting | GAP-096 | P3 |

## 9.2 Recommended Implementation Sequence

| Sequence | Activity | Expected Output |
|---|---|---|
| 1 | Define site visit record structure | Visit data model |
| 2 | Define customer, property and opportunity relationships | Relationship model |
| 3 | Define eligibility and readiness rules | Visit validation rules |
| 4 | Define availability coordination | Coordination workflow |
| 5 | Define scheduling and conflict checks | Scheduling requirements |
| 6 | Define participant confirmation rules | Confirmation model |
| 7 | Define notification and communication requirements | Communication requirements |
| 8 | Define rescheduling and cancellation rules | Change management rules |
| 9 | Define attendance and execution statuses | Visit lifecycle |
| 10 | Define customer feedback and outcomes | Outcome catalogue |
| 11 | Define follow-up and opportunity integration | Handoff requirements |
| 12 | Define monitoring and reporting | Dashboard requirements |

---

# 10. Cross-Process Dependencies

| Process Group | Dependency | Related Gaps |
|---|---|---|
| PG-001 – Property Acquisition and Management | Provides property information, status and availability | GAP-087 |
| PG-002 – Property Owner and Seller Management | Provides owner and representative coordination context | GAP-088 |
| PG-003 – Customer Management | Provides customer profile and contact information | GAP-085, GAP-086 |
| PG-005 – Lead and Opportunity Management | Provides relevant customer opportunity and requirement | GAP-086, GAP-095 |
| PG-006 – Agent Assignment and Coordination | Provides assigned agent and workload information | GAP-088, GAP-089 |
| PG-007 – Follow-up Management | Supports post-visit actions and communication | GAP-091, GAP-095 |
| PG-008 – Property Search and Matching | Supplies shortlisted property options | GAP-087, GAP-086 |
| PG-010 – Negotiation Management | Receives customer interest and negotiation handoff | GAP-094, GAP-095 |
| PG-011 – Transaction Management | Receives relevant transaction context after negotiation progression | GAP-095 |
| PG-012 – Management Reporting | Consumes visit and outcome information | GAP-096 |
| PG-013 – User and Access Administration | Controls access to customer, property and visit records | GAP-085, GAP-086, GAP-096 |

## 10.1 Important Process Rules

The following principles should guide the future-state solution:

1. A visit must be linked to a valid property record.
2. A visit must be associated with the relevant customer.
3. Opportunity association should be maintained where applicable.
4. Scheduling should not imply confirmed property access.
5. Customer, agent and property access confirmations should be distinguishable.
6. Rescheduling should preserve the original schedule.
7. Cancellation should retain its reason.
8. A scheduled visit and completed visit must have different statuses.
9. Attendance and execution outcomes should be recorded.
10. A failed or attempted visit should not automatically be treated as completed.
11. Customer feedback should be associated with the relevant visit and property.
12. Follow-up activities should reference the visit where appropriate.
13. Visit completion must not automatically close or progress an opportunity.
14. A visit outcome indicating customer interest may initiate a negotiation-related review, but does not itself constitute an accepted offer.
15. The platform coordinates visits but does not guarantee physical access or property condition.

---

# 11. Requirement Implications

Formal requirement identifiers will be allocated during requirements analysis.

| Requirement Area | Requirement Implication | Related Gaps |
|---|---|---|
| Visit Request | Create structured visit requests | GAP-085 |
| Record Linkage | Associate visits with customers, properties and opportunities | GAP-086 |
| Eligibility | Validate visit readiness | GAP-087 |
| Availability Coordination | Record participant availability | GAP-088 |
| Scheduling | Support centralized scheduling and conflict checks | GAP-089 |
| Confirmation | Track separate confirmation statuses | GAP-090 |
| Notifications | Communicate appointment details and changes | GAP-091 |
| Rescheduling | Preserve original and revised schedules | GAP-092 |
| Attendance | Record attendance and execution status | GAP-093 |
| Outcome | Capture structured feedback and visit outcomes | GAP-094 |
| Follow-up | Link visits with subsequent activities and opportunity updates | GAP-095 |
| Reporting | Provide visit monitoring and performance reports | GAP-096 |

---

# 12. Validation Questions

## 12.1 Visit Initiation and Eligibility

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG009-OQ-001 | Who can initiate a site visit request? | GAP-085 |
| PG009-OQ-002 | Which information must be mandatory when creating a visit? | GAP-085 |
| PG009-OQ-003 | Must every visit be linked to an opportunity? | GAP-086 |
| PG009-OQ-004 | Which property statuses permit visit scheduling? | GAP-087 |
| PG009-OQ-005 | What checks are required before a visit can be confirmed? | GAP-087 |

## 12.2 Scheduling and Coordination

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG009-OQ-006 | Who is responsible for coordinating visit schedules? | GAP-088 |
| PG009-OQ-007 | Which participants must confirm availability? | GAP-088 |
| PG009-OQ-008 | Should agent availability be checked automatically? | GAP-089 |
| PG009-OQ-009 | Should the system prevent overlapping visits for the same agent? | GAP-089 |
| PG009-OQ-010 | Should property access confirmation be mandatory before final confirmation? | GAP-090 |
| PG009-OQ-011 | Which communication methods are required for visit notifications? | GAP-091 |

## 12.3 Rescheduling and Execution

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG009-OQ-012 | Who can reschedule a confirmed visit? | GAP-092 |
| PG009-OQ-013 | Which rescheduling reasons should be standardized? | GAP-092 |
| PG009-OQ-014 | Which cancellation reasons should be captured? | GAP-092 |
| PG009-OQ-015 | Should the system retain all previous visit schedules? | GAP-092 |
| PG009-OQ-016 | Which attendance statuses are required? | GAP-093 |
| PG009-OQ-017 | Who is responsible for updating visit execution status? | GAP-093 |

## 12.4 Outcome and Follow-up

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG009-OQ-018 | Which customer feedback categories should be supported? | GAP-094 |
| PG009-OQ-019 | Should feedback be mandatory before visit closure? | GAP-094 |
| PG009-OQ-020 | Should a customer be able to request another visit for the same property? | GAP-094 |
| PG009-OQ-021 | Which visit outcomes should trigger follow-up activities? | GAP-095 |
| PG009-OQ-022 | Should customer interest initiate a negotiation review? | GAP-095 |

## 12.5 Reporting and Governance

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG009-OQ-023 | Which site visit indicators should management monitor? | GAP-096 |
| PG009-OQ-024 | Should reports distinguish completed, cancelled and unsuccessful visits? | GAP-096 |
| PG009-OQ-025 | Which roles should have access to visit history and customer feedback? | GAP-096 |
| PG009-OQ-026 | What visit information should be retained for audit and reporting purposes? | GAP-096 |

---

# 13. Assumptions

| Assumption ID | Assumption Description | Validation Requirement |
|---|---|---|
| PG009-ASM-001 | Site visits are initiated after a customer expresses interest in a property | Confirm initiation trigger |
| PG009-ASM-002 | Each visit is associated with a customer and property | Confirm relationship model |
| PG009-ASM-003 | A customer may schedule multiple visits | Confirm repeat visit handling |
| PG009-ASM-004 | Multiple participants may need to coordinate availability | Confirm coordination requirements |
| PG009-ASM-005 | Agent availability is relevant to visit scheduling | Confirm assignment rules |
| PG009-ASM-006 | Property access confirmation may be required | Confirm owner coordination |
| PG009-ASM-007 | Visits may be rescheduled or cancelled | Confirm lifecycle |
| PG009-ASM-008 | Attendance and visit execution should be recorded | Confirm recording responsibility |
| PG009-ASM-009 | Customer feedback may result in additional follow-up | Confirm outcome handling |
| PG009-ASM-010 | Visit completion does not automatically imply negotiation or transaction progression | Confirm stage transition rules |

---

# 14. Constraints

| Constraint ID | Constraint Description |
|---|---|
| PG009-CON-001 | Scheduling depends on customer and agent availability. |
| PG009-CON-002 | Property access depends on the owner or authorized representative. |
| PG009-CON-003 | The platform cannot guarantee physical access to a property. |
| PG009-CON-004 | Scheduling conflict prevention depends on accurate schedule information. |
| PG009-CON-005 | External calendar integration requires separate technical assessment. |
| PG009-CON-006 | Notification delivery depends on selected communication channels and their capabilities. |
| PG009-CON-007 | Visit outcome quality depends on timely user updates. |
| PG009-CON-008 | Customer and property information must be protected through appropriate access controls. |
| PG009-CON-009 | The platform does not certify property condition, legal title or regulatory compliance. |

---

# 15. Risks

| Risk ID | Risk Description | Potential Impact | Proposed Mitigation |
|---|---|---|---|
| PG009-RSK-001 | Incomplete visit request information | Scheduling delays | Mandatory field validation |
| PG009-RSK-002 | Incorrect customer or property linkage | Fragmented records | Record relationship validation |
| PG009-RSK-003 | Outdated property availability | Failed visit | Availability confirmation |
| PG009-RSK-004 | Conflicting participant schedules | Appointment delays | Centralized coordination |
| PG009-RSK-005 | Agent double booking | Missed or delayed visits | Scheduling conflict checks |
| PG009-RSK-006 | Incomplete participant confirmation | Unsuccessful visit | Separate confirmation tracking |
| PG009-RSK-007 | Notification not received | Customer confusion | Notification status and alternate communication |
| PG009-RSK-008 | Schedule changes not recorded | Conflicting arrangements | Schedule history |
| PG009-RSK-009 | Visit outcome not recorded | Incomplete customer history | Outcome completion controls |
| PG009-RSK-010 | Follow-up not initiated | Lost engagement opportunity | Linked follow-up actions |
| PG009-RSK-011 | Inaccurate reporting | Poor management decisions | Standardized status and outcome definitions |

---

# 16. Gap Closure Criteria

The PG-009 gap analysis should be considered ready for closure when:

1. Candidate gaps have been reviewed and validated.
2. Confirmed gaps are distinguished from rejected or deferred findings.
3. Visit request information has been agreed.
4. Customer, property and opportunity relationships are documented.
5. Visit eligibility rules have been reviewed.
6. Property readiness and availability checks are defined.
7. Participant availability coordination has been agreed.
8. Scheduling and conflict rules are documented.
9. Confirmation responsibilities are clear.
10. Notification and communication requirements are validated.
11. Rescheduling and cancellation controls are documented.
12. Attendance and execution statuses are approved.
13. Visit outcome and feedback categories are defined.
14. Follow-up and opportunity handoffs are documented.
15. Reporting requirements are identified.
16. Requirement implications are transferred to the requirements backlog.
17. The consolidated gap register is updated.
18. Outstanding validation questions have assigned owners.

---

# 17. Consolidated Gap Register Update

The following entries should be added to PC-PA-057 – Consolidated Gap Register.

| Gap ID | Process Group | Gap Title | Priority | Initial Status |
|---|---|---|---|---|
| GAP-085 | PG-009 | Standardized Site Visit Request Capture | P2 | Candidate – Pending Validation |
| GAP-086 | PG-009 | Customer, Property and Opportunity Linkage | P2 | Candidate – Pending Validation |
| GAP-087 | PG-009 | Site Visit Eligibility and Property Readiness Validation | P2 | Candidate – Pending Validation |
| GAP-088 | PG-009 | Integrated Customer, Agent and Property Access Availability Coordination | P2 | Candidate – Pending Validation |
| GAP-089 | PG-009 | Centralized Site Visit Scheduling and Conflict Prevention | P2 | Candidate – Pending Validation |
| GAP-090 | PG-009 | Separate and Trackable Visit Confirmation Management | P2 | Candidate – Pending Validation |
| GAP-091 | PG-009 | Timely Visit Communication and Notification Management | P3 | Candidate – Pending Validation |
| GAP-092 | PG-009 | Controlled Rescheduling and Cancellation Management | P2 | Candidate – Pending Validation |
| GAP-093 | PG-009 | Standardized Visit Execution and Attendance Recording | P3 | Candidate – Pending Validation |
| GAP-094 | PG-009 | Structured Site Visit Outcome and Customer Feedback Capture | P2 | Candidate – Pending Validation |
| GAP-095 | PG-009 | Integrated Post-Visit Follow-up and Opportunity Handoff | P2 | Candidate – Pending Validation |
| GAP-096 | PG-009 | Site Visit Monitoring and Performance Reporting | P3 | Candidate – Pending Validation |

## 17.1 Process Group Coverage Update

| Attribute | Value |
|---|---|
| Process Group | PG-009 |
| Process Group Name | Site Visit Management |
| Candidate Gaps Identified | 12 |
| Gap ID Range | GAP-085 to GAP-096 |
| Validation Status | Pending |
| Process Analysis Status | Draft – For Analysis and Validation |

---

# 18. Conclusion

The PG-009 gap analysis identifies twelve candidate improvement areas covering site visit initiation, record linkage, eligibility validation, availability coordination, scheduling, confirmation, communication, rescheduling, execution, feedback, follow-up and reporting.

The most significant improvement themes are:

- Standardized site visit request management.
- Reliable customer and property record relationships.
- Property readiness and access validation.
- Centralized availability coordination and scheduling.
- Clear confirmation responsibilities.
- Controlled rescheduling and cancellation.
- Consistent attendance and visit outcome recording.
- Structured post-visit follow-up.
- Improved operational reporting.

The proposed improvements aim to make site visit coordination more predictable, traceable and customer-focused.

All candidate gaps and root cause hypotheses remain subject to validation before being converted into approved solution requirements.

---

# 19. Review and Approval

## 19.1 Review Status

| Review Item | Status |
|---|---|
| AS-IS and To-Be comparison | Completed – Draft Analysis |
| Candidate gap identification | Completed |
| Impact and priority assessment | Preliminary |
| Root cause assessment | Hypotheses identified |
| Cross-process dependency analysis | Completed – Proposed |
| Requirement implications | Identified |
| Stakeholder validation | Pending |
| Gap register reconciliation | Pending |
| Final approval | Pending |

## 19.2 Approval Record

| Role | Name | Approval Status | Date |
|---|---|---|---|
| Business Analyst | Rushikesh Gaikwad | Prepared | 04 January 2027 |
| Business Owner / Sponsor | To be confirmed | Pending | — |
| Sales Manager / Process Representative | To be confirmed | Pending | — |
| Project Manager / Delivery Lead | To be confirmed | Pending | — |

---

**End of Document**

*Document ID: PC-PA-066 | Version: 1.0 | Status: Draft – For Analysis and Validation*
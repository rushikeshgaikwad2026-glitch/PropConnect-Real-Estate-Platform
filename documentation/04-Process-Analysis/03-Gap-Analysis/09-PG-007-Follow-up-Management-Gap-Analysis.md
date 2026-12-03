# PG-007 – Follow-up Management Gap Analysis

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | PG-007 – Follow-up Management Gap Analysis |
| Document ID | PC-PA-064 |
| Process Group | PG-007 – Follow-up Management |
| Process IDs | PR-025 to PR-028 |
| Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Creation Date | 02 January 2027 |
| Review Status | Pending Review |
| Approval Status | Pending Approval |
| Classification | Project Documentation |

---

# 1. Introduction

## 1.1 Purpose

This document presents the gap analysis for **PG-007 – Follow-up Management** within the PropConnect project.

The purpose is to compare the AS-IS process reference model with the proposed To-Be process design and identify candidate gaps relating to follow-up creation, scheduling, assignment, execution, reminders, monitoring, rescheduling, cancellation, completion and escalation.

The assessment examines how the consultancy can maintain consistent customer engagement, ensure pending actions have identifiable owners, preserve interaction history and provide operational visibility into follow-up activities.

## 1.2 Background

Follow-up management is a cross-functional operational process within a real estate consultancy.

Agents and other authorized users may need to contact customers, clarify property requirements, share property information, obtain feedback, coordinate visits, communicate negotiation updates and complete other customer-related actions.

These activities may relate to:

- Enquiries.
- Leads.
- Opportunities.
- Customers.
- Property owners.
- Property records.
- Site visits.
- Negotiations.
- Transaction coordination.

The future-state PropConnect solution proposes centralized follow-up scheduling and activity tracking, including ownership, reminders, outcomes, rescheduling, monitoring and management reporting.

The process must distinguish a scheduled follow-up from a completed interaction. Creating an activity does not mean that the intended customer interaction has taken place.

## 1.3 Objectives

The objectives of this gap analysis are to:

1. Assess the current-state approach to follow-up creation and scheduling.
2. Identify gaps in follow-up information and classification.
3. Evaluate assignment and ownership of follow-up activities.
4. Assess scheduling, reminders and due-date management.
5. Identify gaps in follow-up execution and outcome recording.
6. Evaluate rescheduling, cancellation and closure controls.
7. Assess overdue activity monitoring and escalation.
8. Examine integration with customers, enquiries, leads, opportunities and other processes.
9. Identify gaps in activity history and traceability.
10. Assess follow-up dashboards and operational reporting.
11. Establish recommendations and closure criteria for identified gaps.

## 1.4 Analysis Approach

The analysis follows the methodology defined in:

**PC-PA-056 – Gap Analysis Framework and Assessment Methodology**

The comparison considers:

- Follow-up creation and classification.
- Activity information and mandatory attributes.
- Scheduling and due-date management.
- Assignment and responsibility.
- Reminders and notifications.
- Activity execution and outcomes.
- Rescheduling and cancellation.
- Overdue activity monitoring.
- Escalation and exception handling.
- Historical traceability.
- Cross-process integration.
- Management reporting.

All identified gaps remain candidate findings pending validation.

---

# 2. Reference Documents

| Reference ID | Document | Purpose |
|---|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework | Process architecture |
| PC-PA-007 | AS-IS Follow-up Management Process Analysis | Current-state reference model |
| PC-PA-008 | AS-IS Follow-up Management BPMN | Current-state process diagram |
| PC-PA-029 | To-Be Business Process Framework and Future-State Design Principles | Future-state design principles |
| PC-PA-032 | To-Be Customer Management Process Design | Customer information and engagement context |
| PC-PA-033 | To-Be Enquiry Management Process Design | Enquiry-related follow-ups |
| PC-PA-034 | To-Be Lead and Opportunity Management Process Design | Lead and opportunity activity relationships |
| PC-PA-035 | To-Be Agent Assignment and Coordination Process Design | Activity ownership and agent coordination |
| PC-PA-036 | To-Be Follow-up Management Process Design | Future-state follow-up process |
| PC-PA-037 | To-Be Property Search and Matching Process Design | Property recommendation activities |
| PC-PA-038 | To-Be Site Visit Management Process Design | Visit-related follow-ups |
| PC-PA-039 | To-Be Negotiation Management Process Design | Negotiation-related follow-ups |
| PC-PA-040 | To-Be Transaction Management Process Design | Transaction coordination activities |
| PC-PA-041 | To-Be Management Reporting Process Design | Operational reporting |
| PC-PA-049 | To-Be Follow-up Management BPMN | Future-state process diagram |
| PC-PA-056 | Gap Analysis Framework and Assessment Methodology | Gap assessment standards |
| PC-PA-057 | Consolidated Gap Register | Central gap tracking |
| PC-PA-060 | PG-003 Customer Management Gap Analysis | Customer data dependencies |
| PC-PA-061 | PG-004 Enquiry Management Gap Analysis | Enquiry follow-up context |
| PC-PA-062 | PG-005 Lead and Opportunity Management Gap Analysis | Lead and opportunity activity relationships |
| PC-PA-063 | PG-006 Agent Assignment and Coordination Gap Analysis | Activity ownership and assignment dependencies |

---

# 3. Process Overview

## 3.1 Process Group Information

| Attribute | Details |
|---|---|
| Process Group ID | PG-007 |
| Process Group Name | Follow-up Management |
| Process IDs | PR-025 to PR-028 |
| Business Area | Customer Engagement and Operational Coordination |
| Proposed Process Owner | Sales Manager |
| Primary Participants | Real Estate Agent, Sales Manager, Operations Coordinator |
| Upstream Processes | PG-003, PG-004, PG-005, PG-006, PG-008, PG-009, PG-010, PG-011 |
| Downstream Processes | PG-005, PG-008, PG-009, PG-010, PG-011, PG-012 |
| Primary Business Outcome | Timely, traceable and accountable completion of customer-related follow-up activities |

## 3.2 Process Scope

| Process ID | Process Name | Analysis Focus |
|---|---|---|
| PR-025 | Follow-up Creation and Scheduling | Activity creation, classification, priority and scheduling |
| PR-026 | Follow-up Assignment and Execution | Responsibility allocation, activity execution and outcome recording |
| PR-027 | Follow-up Monitoring and Escalation | Due-date monitoring, reminders, overdue identification and escalation |
| PR-028 | Follow-up Rescheduling, Cancellation and Closure | Schedule changes, cancellation, completion and lifecycle control |

## 3.3 Follow-up Activity Definition

A follow-up is a planned or recorded business activity intended to progress or maintain a customer or operational engagement.

Examples include:

- Calling a prospective buyer.
- Contacting a tenant regarding property requirements.
- Sharing shortlisted properties.
- Obtaining customer feedback after a site visit.
- Confirming a property viewing.
- Contacting a property owner for updated information.
- Communicating a negotiation update.
- Following up on pending transaction coordination information.

A follow-up activity should have an identifiable purpose, responsible user, relevant business context and appropriate status.

## 3.4 Important Business Distinctions

| Concept | Meaning |
|---|---|
| Follow-up Activity | A scheduled or recorded business action |
| Reminder | A notification intended to prompt attention to an activity |
| Due Date | The date by which an activity is intended to be completed |
| Completion | Recording that the intended activity has been performed |
| Outcome | The result of the performed activity |
| Rescheduling | Changing the planned date or time |
| Cancellation | Ending an activity without completing the intended action |
| Overdue Activity | An activity that has passed its applicable due point without being completed or otherwise resolved |
| Escalation | Raising an unresolved activity or exception to an appropriate responsible person |

A reminder does not itself complete an activity. Similarly, a completed phone call does not necessarily mean that the associated lead or opportunity has progressed.

---

# 4. AS-IS and To-Be Comparison

## 4.1 Current-State Reference

The AS-IS reference model represents follow-up activities as part of customer engagement and operational coordination.

The current-state assessment considers how activities may be identified, scheduled, assigned, performed and monitored.

The following areas require validation:

- Whether follow-up information is captured in a consistent format.
- Whether activities are linked to the appropriate customer and business record.
- Whether due dates and priorities are standardized.
- How responsibility is assigned.
- Whether reminders are available.
- How activity outcomes are recorded.
- How overdue activities are identified.
- How rescheduling and cancellation are handled.
- Whether historical activity information is retained.
- What monitoring and reporting capabilities are available.

## 4.2 Future-State Reference

The To-Be process defined in PC-PA-036 proposes a centralized follow-up lifecycle.

The future-state process includes:

1. Identifying the need for a follow-up.
2. Creating a follow-up activity.
3. Selecting an activity type and purpose.
4. Linking the activity to the relevant business record.
5. Assigning a responsible user.
6. Setting priority and due date.
7. Scheduling reminders where applicable.
8. Executing the activity.
9. Recording the actual outcome.
10. Completing, rescheduling or cancelling the activity.
11. Monitoring pending and overdue activities.
12. Escalating unresolved exceptions.
13. Maintaining historical activity information.
14. Providing operational dashboards and reports.

## 4.3 Comparison Matrix

| Analysis Area | AS-IS Reference | To-Be Design | Identified Difference |
|---|---|---|---|
| Activity creation | Creation method requires validation | Structured activity creation | Standardization gap |
| Activity classification | Activity categories require validation | Defined activity types | Data standardization gap |
| Business record linkage | Related record association requires validation | Linkage to relevant customer, lead or opportunity | Traceability gap |
| Scheduling | Scheduling method requires validation | Structured date and time management | Scheduling gap |
| Priority | Priority handling requires validation | Defined priority classification | Control gap |
| Assignment | Activity ownership requires validation | Responsible user recorded | Accountability gap |
| Reminders | Reminder availability requires validation | Configurable reminders | Automation gap |
| Execution tracking | Activity completion method requires validation | Controlled execution and status recording | Lifecycle gap |
| Outcome recording | Outcome consistency requires validation | Structured activity outcomes | Data quality gap |
| Rescheduling | Schedule change handling requires validation | Controlled rescheduling | Process control gap |
| Cancellation | Cancellation handling requires validation | Reason-based cancellation | Governance gap |
| Overdue monitoring | Overdue visibility requires validation | Centralized overdue monitoring | Monitoring gap |
| Escalation | Escalation process requires validation | Defined escalation workflow | Exception management gap |
| History | Activity history requires validation | Historical activity and change records | Auditability gap |
| Reporting | Reporting capabilities require validation | Operational dashboards and reports | Reporting gap |

---

# 5. Identified Gap Register

## 5.1 Gap Summary

The following candidate gaps have been identified through comparison of the AS-IS and To-Be reference models.

| Gap ID | Gap Title | Category | Impact | Priority |
|---|---|---|---|---|
| GAP-061 | Standardized Follow-up Activity Creation and Information Capture | Data and Information | High | P2 |
| GAP-062 | Follow-up Classification and Activity Type Standardization | Process | Moderate | P3 |
| GAP-063 | Follow-up Linkage to Relevant Business Records | Integration and Dependency | High | P2 |
| GAP-064 | Structured Follow-up Scheduling and Due-Date Management | Process | High | P2 |
| GAP-065 | Follow-up Priority and Urgency Management | Process | Moderate | P3 |
| GAP-066 | Follow-up Assignment and Responsibility Control | People and Responsibility | High | P2 |
| GAP-067 | Automated Reminder and Notification Management | Technology and Automation | High | P2 |
| GAP-068 | Standardized Follow-up Execution and Outcome Recording | Process | High | P2 |
| GAP-069 | Controlled Rescheduling and Cancellation Management | Control and Governance | Moderate | P3 |
| GAP-070 | Centralized Overdue Follow-up Monitoring and Escalation | Control and Governance | High | P2 |
| GAP-071 | Follow-up History and Change Traceability | Data and Information | Moderate | P3 |
| GAP-072 | Follow-up Dashboard and Operational Performance Reporting | Reporting and Performance | High | P2 |

**Total candidate gaps: 12**

The impact and priority classifications are preliminary and require validation.

---

# 6. Detailed Gap Analysis

## 6.1 GAP-061 – Standardized Follow-up Activity Creation and Information Capture

| Attribute | Details |
|---|---|
| Gap ID | GAP-061 |
| Process Group | PG-007 |
| Process ID | PR-025 |
| Gap Category | Data and Information |
| Gap Type | Data Standardization / Capability Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes creation of follow-up activities to support customer engagement and operational coordination.

The consistency and completeness of activity information require validation.

### To-Be Design

The future-state design proposes structured follow-up creation with information such as:

- Follow-up identifier.
- Activity title.
- Activity type.
- Activity description.
- Purpose.
- Related customer.
- Related enquiry, lead or opportunity, where applicable.
- Responsible user.
- Planned date and time.
- Priority.
- Status.
- Reminder configuration.
- Creation date and creator.
- Outcome information after execution.

### Identified Gap

A standardized activity information structure may be required to ensure that users can understand the purpose, context, ownership and expected completion of each follow-up.

### Potential Root Cause Hypotheses

- Activity details may not follow a consistent format.
- Mandatory information may not be defined.
- Follow-ups may be recorded in different locations.
- Business context may not be captured consistently.

### Business Impact

- Incomplete activity records.
- Difficulty understanding follow-up purpose.
- Additional effort to identify related customer information.
- Reduced operational visibility.
- Inconsistent reporting.

### Recommendation

Introduce a standardized follow-up activity record with:

1. Unique activity identification.
2. Mandatory activity title and purpose.
3. Activity type.
4. Related business record.
5. Responsible user.
6. Due date and time where applicable.
7. Priority and status.
8. Outcome information.
9. Creation and modification history.

### Proposed Closure Criteria

- Follow-up records follow an approved structure.
- Mandatory information is validated.
- Activities have unique identifiers.
- Related business context is recorded where applicable.
- Activity records can be searched and reviewed.

### Traceability

PC-PA-036, PC-PA-049.

---

## 6.2 GAP-062 – Follow-up Classification and Activity Type Standardization

| Attribute | Details |
|---|---|
| Gap ID | GAP-062 |
| Process Group | PG-007 |
| Process ID | PR-025 |
| Gap Category | Process |
| Gap Type | Standardization Enhancement |
| Impact | Moderate |
| Priority | P3 – Medium |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes different follow-up activities performed by business users.

The consistency of activity classification requires validation.

### To-Be Design

The future-state process proposes standardized activity types.

Illustrative activity types include:

- Customer Call.
- Customer Meeting.
- Message or Email.
- Property Information Sharing.
- Requirement Clarification.
- Site Visit Confirmation.
- Post-Visit Feedback.
- Property Owner Contact.
- Negotiation Follow-up.
- Transaction Coordination.
- Internal Coordination Task.
- Other.

The final activity catalogue should be configurable and validated against operational needs.

### Identified Gap

Without standardized activity types, similar activities may be recorded differently, reducing consistency and reporting usefulness.

### Potential Root Cause Hypotheses

- Activity categories may not be formally defined.
- Users may rely on free-text descriptions.
- No controlled activity classification may exist.
- Activity categories may not align with reporting needs.

### Business Impact

- Inconsistent activity records.
- Difficulty filtering follow-ups.
- Limited activity analysis.
- Reduced reporting consistency.

### Recommendation

Establish an activity classification catalogue with:

1. Activity type identifier.
2. Activity type name.
3. Description.
4. Active or inactive status.
5. Applicable business process.
6. Required fields, where applicable.
7. Reporting category.

### Proposed Closure Criteria

- Activity types are documented.
- Categories are consistently available.
- Inactive categories cannot be selected for new activities.
- Activity types support reporting and filtering.
- Authorized users can maintain the catalogue.

### Traceability

PC-PA-036, PC-PA-041.

---

## 6.3 GAP-063 – Follow-up Linkage to Relevant Business Records

| Attribute | Details |
|---|---|
| Gap ID | GAP-063 |
| Process Group | PG-007 |
| Process ID | PR-025, PR-026 |
| Gap Category | Integration and Dependency |
| Gap Type | Relationship Management / Traceability Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes follow-up activities associated with customer and operational engagements.

The consistency of linking each activity to the relevant business record requires validation.

### To-Be Design

The future-state process proposes linkage to relevant records, including:

- Customer.
- Enquiry.
- Lead.
- Opportunity.
- Property.
- Property owner.
- Site visit.
- Negotiation.
- Transaction.

Not every activity requires every relationship. The system should support the appropriate business context without creating unnecessary links.

### Identified Gap

Without structured relationships between follow-up activities and business records, interaction history may become fragmented.

### Potential Root Cause Hypotheses

- Activities may be maintained separately from operational records.
- Relationship rules may not be clearly defined.
- Users may not consistently identify the relevant opportunity or enquiry.
- Activity history may not be accessible from related records.

### Business Impact

- Fragmented customer interaction history.
- Difficulty understanding the purpose of an activity.
- Repeated customer communication.
- Reduced traceability.
- Incomplete opportunity history.

### Recommendation

Introduce structured activity relationships with:

1. Customer association.
2. Optional enquiry association.
3. Optional lead association.
4. Optional opportunity association.
5. Relevant property or visit association where applicable.
6. Relationship validation.
7. Access controls.
8. History preservation.

An activity may be related to a customer without being related to a specific opportunity.

### Proposed Closure Criteria

- Activities can be linked to appropriate business records.
- Related activities can be viewed from relevant records.
- Relationships are validated.
- Unnecessary duplicate relationships are prevented.
- Historical links remain available.

### Traceability

PC-PA-032, PC-PA-033, PC-PA-034, PC-PA-036.

---

## 6.4 GAP-064 – Structured Follow-up Scheduling and Due-Date Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-064 |
| Process Group | PG-007 |
| Process ID | PR-025 |
| Gap Category | Process |
| Gap Type | Scheduling Control Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes scheduling of future follow-up activities.

The consistency of due-date recording, time selection and schedule changes requires validation.

### To-Be Design

The future-state process proposes structured scheduling with:

- Planned date.
- Planned time, where required.
- Due date and time.
- Responsible user.
- Scheduling status.
- Reminder configuration.
- Relevant customer or business record.
- Rescheduling history.

### Identified Gap

Without consistent scheduling information and due-date controls, follow-up activities may be difficult to prioritize and monitor.

### Potential Root Cause Hypotheses

- Follow-up dates may be recorded inconsistently.
- Due-date rules may not be standardized.
- Scheduling may not be linked to responsible users.
- Schedule changes may not be recorded.

### Business Impact

- Missed or delayed activities.
- Difficulty identifying upcoming work.
- Increased coordination effort.
- Inconsistent due-date reporting.
- Reduced customer engagement continuity.

### Recommendation

Implement structured scheduling with:

1. Valid date and time fields.
2. Clear due-date definitions.
3. Responsible user assignment.
4. Optional reminder settings.
5. Validation of invalid or incomplete schedules.
6. Rescheduling controls.
7. Schedule history.

Business-specific response times or service-level targets should be defined only after validation.

### Proposed Closure Criteria

- Follow-up schedules can be recorded.
- Required due dates are validated.
- Assigned users can view upcoming activities.
- Schedule changes are traceable.
- Date and time information is consistent.

### Traceability

PC-PA-036, PC-PA-049.

---

## 6.5 GAP-065 – Follow-up Priority and Urgency Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-065 |
| Process Group | PG-007 |
| Process ID | PR-025, PR-027 |
| Gap Category | Process |
| Gap Type | Standardization / Decision Support |
| Impact | Moderate |
| Priority | P3 – Medium |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state model includes different follow-up activities that may require different levels of attention.

The method used to distinguish urgent activities from routine activities requires validation.

### To-Be Design

The future-state design proposes standardized priority levels.

Illustrative priority values include:

- Critical.
- High.
- Medium.
- Low.

Potential priority considerations include:

- Customer commitment.
- Time sensitivity.
- Opportunity stage.
- Scheduled site visit.
- Negotiation dependency.
- Business importance.
- Operational escalation.

Priority should represent business urgency and should not simply duplicate the activity status.

### Identified Gap

Without a consistent priority model, users may have difficulty distinguishing urgent follow-ups from routine activities.

### Potential Root Cause Hypotheses

- Priority definitions may not be documented.
- Users may interpret urgency differently.
- Priority may be recorded as unstructured text.
- Priority may not be visible in monitoring dashboards.

### Business Impact

- Ineffective prioritization.
- Delayed handling of important activities.
- Difficulty identifying urgent work.
- Inconsistent operational reporting.

### Recommendation

Define a priority framework with:

1. Priority levels.
2. Clear definitions.
3. Assignment guidance.
4. Optional default priority rules.
5. Authorized priority changes.
6. Priority visibility in dashboards.
7. Escalation rules for relevant high-priority activities.

### Proposed Closure Criteria

- Priority levels are defined.
- Users can select an appropriate priority.
- Priority is visible in relevant views.
- Changes are recorded.
- Priority is distinguishable from activity status.

### Traceability

PC-PA-036, PC-PA-041.

---

## 6.6 GAP-066 – Follow-up Assignment and Responsibility Control

| Attribute | Details |
|---|---|
| Gap ID | GAP-066 |
| Process Group | PG-007 |
| Process ID | PR-026 |
| Gap Category | People and Responsibility |
| Gap Type | Accountability / Control Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes execution of follow-up activities by relevant business participants.

The consistency of assigning responsibility for each activity requires validation.

### To-Be Design

The future-state process proposes that each actionable follow-up has an identifiable responsible user.

Relevant information includes:

- Assigned user.
- Assignment date.
- Assigned by.
- Activity owner.
- Assignment status.
- Reassignment information.
- Completion responsibility.

The activity owner may differ from the owner of the related lead or opportunity.

### Identified Gap

Without clear activity-level ownership, pending follow-ups may not have an identifiable person responsible for completion.

### Potential Root Cause Hypotheses

- Responsibility may be inferred from lead or opportunity ownership.
- Activity assignment may not be separately recorded.
- Reassignment controls may be insufficient.
- Pending activities may not have clear ownership.

### Business Impact

- Unclear accountability.
- Missed follow-ups.
- Conflicting responsibilities.
- Increased management intervention.
- Reduced visibility into activity completion.

### Recommendation

Introduce activity-level responsibility controls with:

1. Responsible user.
2. Assignment date and assigning user.
3. Assignment status.
4. Controlled reassignment.
5. Activity ownership history.
6. Appropriate manager oversight.
7. Validation against active and eligible system users.

### Proposed Closure Criteria

- Each actionable activity has an identifiable owner.
- Assignment is recorded.
- Ownership changes preserve history.
- Inactive users cannot receive normal new assignments.
- Managers can review activity ownership.

### Traceability

PC-PA-035, PC-PA-036, PC-PA-042.

---

## 6.7 GAP-067 – Automated Reminder and Notification Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-067 |
| Process Group | PG-007 |
| Process ID | PR-025, PR-027 |
| Gap Category | Technology and Automation |
| Gap Type | Automation / Operational Control Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes follow-up scheduling and execution.

The availability and reliability of reminder mechanisms require validation.

### To-Be Design

The future-state process proposes configurable reminders and notifications for relevant activities.

Potential reminder scenarios include:

- Upcoming follow-up.
- Activity due.
- Activity overdue.
- Assignment received.
- Activity reassigned.
- Schedule changed.
- Activity requiring attention.
- Escalation raised.

The notification channel and frequency require business and technical decisions.

### Identified Gap

Without reliable reminder and notification capabilities, users may need to depend on manual checks to identify upcoming and overdue activities.

### Potential Root Cause Hypotheses

- Reminder functionality may not be available.
- Notifications may not be connected to activity status.
- Reminder timing may not be configurable.
- Notification delivery and acknowledgement may not be monitored.

### Business Impact

- Increased risk of missed activities.
- Additional manual monitoring.
- Delayed customer communication.
- Reduced visibility into upcoming responsibilities.

### Recommendation

Introduce reminder and notification functionality with:

1. Configurable reminder timing.
2. Activity-based notification triggers.
3. Responsible user identification.
4. Notification status where required.
5. Duplicate notification controls.
6. User notification preferences.
7. Delivery failure handling where supported.
8. Appropriate notification history.

Notifications should prompt action but should not automatically mark an activity as completed.

### Proposed Closure Criteria

- Reminders can be configured for applicable activities.
- Notifications are triggered by approved conditions.
- Relevant users receive activity notifications through supported channels.
- Reminder behavior respects activity status and schedule changes.
- Notifications do not alter activity outcomes automatically.

### Traceability

PC-PA-036, PC-PA-049.

---

## 6.8 GAP-068 – Standardized Follow-up Execution and Outcome Recording

| Attribute | Details |
|---|---|
| Gap ID | GAP-068 |
| Process Group | PG-007 |
| Process ID | PR-026 |
| Gap Category | Process |
| Gap Type | Lifecycle / Data Quality Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state model includes execution of follow-up activities.

The consistency of recording whether an activity was attempted, completed or unsuccessful requires validation.

### To-Be Design

The future-state design proposes structured activity execution and outcome recording.

Illustrative activity statuses include:

- Scheduled.
- In Progress.
- Completed.
- Rescheduled.
- Cancelled.
- Overdue.

Illustrative outcomes include:

- Successfully Contacted.
- No Response.
- Customer Requested Callback.
- Information Shared.
- Requirement Updated.
- Visit Confirmed.
- Customer Not Interested.
- Unable to Complete.
- Other.

The final status and outcome catalogue should be validated.

### Identified Gap

Without consistent execution and outcome recording, the system may not reliably distinguish planned activities from completed interactions and their actual results.

### Potential Root Cause Hypotheses

- Activity status definitions may not be standardized.
- Outcomes may be captured inconsistently.
- Users may close activities without recording results.
- Completion rules may not be clearly defined.

### Business Impact

- Inaccurate activity history.
- Difficulty understanding customer engagement.
- Incomplete operational reporting.
- Repeated customer interactions.
- Limited visibility into unresolved actions.

### Recommendation

Introduce structured execution and outcome controls with:

1. Activity status.
2. Completion date and time.
3. Actual completion user.
4. Outcome category.
5. Notes or supporting details.
6. Follow-up required indicator.
7. Next action date where applicable.
8. Controlled completion rules.

An unsuccessful contact attempt may still be a completed activity if the attempted action has been properly recorded. The next required action should be scheduled separately.

### Proposed Closure Criteria

- Activity statuses are defined.
- Completion rules are documented.
- Activity outcomes are captured.
- Completion information identifies the responsible user.
- Follow-on actions can be created where needed.
- Activity history remains accessible.

### Traceability

PC-PA-036, PC-PA-049.

---

## 6.9 GAP-069 – Controlled Rescheduling and Cancellation Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-069 |
| Process Group | PG-007 |
| Process ID | PR-028 |
| Gap Category | Control and Governance |
| Gap Type | Lifecycle Control Enhancement |
| Impact | Moderate |
| Priority | P3 – Medium |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes the handling of follow-up activities that cannot be completed as originally scheduled.

The consistency of rescheduling and cancellation decisions requires validation.

### To-Be Design

The future-state design proposes controlled rescheduling and cancellation.

Potential reasons for rescheduling include:

- Customer requested another time.
- Agent unavailable.
- Information not yet available.
- Site visit schedule changed.
- Business dependency not completed.

Potential cancellation reasons include:

- Customer withdrew the request.
- Activity no longer required.
- Duplicate activity.
- Related opportunity closed.
- Incorrect activity creation.

### Identified Gap

Without standardized rescheduling and cancellation controls, users may overwrite original schedules or close activities without preserving the reason.

### Potential Root Cause Hypotheses

- Schedule change procedures may not be defined.
- Cancellation reasons may not be captured.
- Previous schedule information may be overwritten.
- Related business record changes may not be reflected in follow-up activities.

### Business Impact

- Loss of scheduling history.
- Unclear reasons for cancelled activities.
- Inaccurate overdue reporting.
- Duplicate activity creation.
- Difficulty reviewing changes.

### Recommendation

Introduce controlled rescheduling and cancellation with:

1. Previous scheduled date and time.
2. New scheduled date and time.
3. Change reason.
4. User making the change.
5. Change timestamp.
6. Cancellation reason.
7. Relevant notifications.
8. Updated reminder scheduling.

Cancelling a follow-up should not automatically cancel the related lead or opportunity.

### Proposed Closure Criteria

- Rescheduling preserves previous schedule information.
- Cancellation reasons are recorded.
- Relevant users are notified where required.
- Cancelled activities remain available in history.
- Related business records are not unintentionally changed.

### Traceability

PC-PA-036, PC-PA-049.

---

## 6.10 GAP-070 – Centralized Overdue Follow-up Monitoring and Escalation

| Attribute | Details |
|---|---|
| Gap ID | GAP-070 |
| Process Group | PG-007 |
| Process ID | PR-027 |
| Gap Category | Control and Governance |
| Gap Type | Monitoring / Exception Management Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes monitoring of pending follow-up activities.

The availability of a consistent overdue monitoring and escalation approach requires validation.

### To-Be Design

The future-state process proposes centralized monitoring of:

- Upcoming activities.
- Activities due today.
- Overdue activities.
- High-priority pending activities.
- Activities without an assigned owner.
- Activities with repeated rescheduling.
- Activities requiring management attention.

Escalation should be based on approved business rules.

### Identified Gap

Without centralized overdue monitoring and defined escalation, pending activities may remain unresolved without appropriate visibility or intervention.

### Potential Root Cause Hypotheses

- Overdue definitions may not be standardized.
- Activity monitoring may rely on individual users.
- No escalation responsibility may be defined.
- Managers may lack consolidated visibility.

### Business Impact

- Delayed customer engagement.
- Unresolved pending actions.
- Increased risk of missed commitments.
- Limited management oversight.
- Reduced operational accountability.

### Recommendation

Implement overdue monitoring and escalation controls with:

1. Standard overdue definition.
2. Overdue activity identification.
3. Priority and ageing information.
4. Assigned owner visibility.
5. Escalation conditions.
6. Responsible escalation recipient.
7. Resolution status.
8. Escalation history.

Escalation time thresholds should be agreed with the business rather than assumed.

### Proposed Closure Criteria

- Overdue activities can be identified.
- Overdue records display responsible users.
- Managers can review unresolved activities.
- Escalation rules are configurable or documented.
- Escalation decisions and resolutions are recorded.

### Traceability

PC-PA-036, PC-PA-041, PC-PA-049.

---

## 6.11 GAP-071 – Follow-up History and Change Traceability

| Attribute | Details |
|---|---|
| Gap ID | GAP-071 |
| Process Group | PG-007 |
| Process ID | PR-025 to PR-028 |
| Gap Category | Data and Information |
| Gap Type | Auditability / Traceability Enhancement |
| Impact | Moderate |
| Priority | P3 – Medium |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state model includes the creation, scheduling and execution of follow-up activities.

The extent to which historical activity changes and execution information are retained requires validation.

### To-Be Design

The future-state design proposes retention of relevant activity history, including:

- Activity creation.
- Initial schedule.
- Schedule changes.
- Assignment changes.
- Status transitions.
- Outcome updates.
- Cancellation.
- Completion.
- Escalation.
- Responsible user.
- Change timestamp.

### Identified Gap

Without appropriate history and traceability, it may be difficult to reconstruct the sequence of events associated with a follow-up activity.

### Potential Root Cause Hypotheses

- Activity changes may overwrite previous values.
- Assignment history may not be maintained.
- Status changes may not be recorded.
- Activity notes may be stored inconsistently.

### Business Impact

- Reduced auditability.
- Difficulty investigating missed activities.
- Limited understanding of repeated rescheduling.
- Incomplete customer engagement history.
- Reduced confidence in operational reports.

### Recommendation

Introduce activity history controls with:

1. Creation and modification timestamps.
2. User identification.
3. Status transition history.
4. Assignment history.
5. Schedule change history.
6. Outcome history.
7. Cancellation and escalation records.
8. Appropriate access and retention controls.

### Proposed Closure Criteria

- Relevant activity changes are recorded.
- Historical values are preserved where required.
- Users can review activity history according to their permissions.
- History identifies the responsible user and change time.
- Retention rules are defined.

### Traceability

PC-PA-036, PC-PA-042, PC-PA-049.

---

## 6.12 GAP-072 – Follow-up Dashboard and Operational Performance Reporting

| Attribute | Details |
|---|---|
| Gap ID | GAP-072 |
| Process Group | PG-007 |
| Process ID | PR-027, PR-028 |
| Gap Category | Reporting and Performance |
| Gap Type | Reporting / Management Visibility Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state model includes monitoring of follow-up activities and operational progress.

The availability and consistency of follow-up reporting require validation.

### To-Be Design

The future-state process proposes operational dashboards and reports.

Potential reporting dimensions include:

- Follow-ups by status.
- Follow-ups by activity type.
- Follow-ups by priority.
- Activities by assigned agent.
- Upcoming activities.
- Overdue activities.
- Completed activities.
- Rescheduled activities.
- Cancelled activities.
- Activity outcomes.
- Follow-up completion rate.
- Overdue follow-up rate.
- Pending activity ageing.
- Escalation counts.
- Activities by related process group.

### Identified Gap

Without structured activity reporting, managers may have limited visibility into follow-up completion, pending work, overdue activities and recurring operational issues.

### Potential Root Cause Hypotheses

- Activity data may not be standardized.
- Follow-up statuses and outcomes may be inconsistent.
- Activity ownership may not be reliably maintained.
- Reporting definitions may not be agreed.
- Historical schedule changes may not be available.

### Business Impact

- Limited visibility into pending work.
- Difficulty identifying recurring delays.
- Inconsistent agent activity reporting.
- Reduced management oversight.
- Difficulty evaluating operational efficiency.

### Recommendation

Introduce follow-up dashboards and reports with:

1. Activity status summaries.
2. Agent-wise activity views.
3. Due and overdue activity indicators.
4. Activity outcome reporting.
5. Priority-based monitoring.
6. Rescheduling and cancellation analysis.
7. Escalation reporting.
8. Data completeness indicators.
9. Role-based access.

Metrics should use approved definitions. Baselines and numerical targets should be established through business validation rather than assumed.

### Proposed Closure Criteria

- Follow-up reporting definitions are documented.
- Users can view activities by relevant dimensions.
- Overdue and pending activities are visible.
- Activity outcomes can be analyzed.
- Reports reconcile with underlying records.
- Access restrictions are applied appropriately.

### Traceability

PC-PA-036, PC-PA-041, PC-PA-049.

---

# 7. Root Cause Analysis

## 7.1 Potential Root Cause Summary

| Root Cause ID | Potential Root Cause | Related Gaps |
|---|---|---|
| PG007-RCA-001 | Follow-up activity information may not be standardized | GAP-061, GAP-062 |
| PG007-RCA-002 | Activity relationships with business records may not be consistently maintained | GAP-063 |
| PG007-RCA-003 | Scheduling, due-date and priority rules may not be sufficiently defined | GAP-064, GAP-065 |
| PG007-RCA-004 | Activity ownership may not be separately and consistently recorded | GAP-066 |
| PG007-RCA-005 | Reminder and notification mechanisms may be limited or inconsistent | GAP-067 |
| PG007-RCA-006 | Activity execution and outcome recording may not be standardized | GAP-068 |
| PG007-RCA-007 | Rescheduling, cancellation and historical changes may not be sufficiently controlled | GAP-069, GAP-071 |
| PG007-RCA-008 | Overdue monitoring and escalation responsibilities may not be defined | GAP-070 |
| PG007-RCA-009 | Follow-up reporting may depend on incomplete or inconsistent activity data | GAP-072 |

## 7.2 Root Cause Validation

These root causes are hypotheses and require validation.

Validation should determine:

- What tools or methods are used to record follow-ups.
- Whether mandatory activity information is defined.
- How activities are linked to customers and opportunities.
- Whether assignment and scheduling are centrally maintained.
- What reminders are available.
- How completed interactions and outcomes are recorded.
- How overdue activities are identified.
- Whether managers have access to activity dashboards.
- Whether activity history is retained.

---

# 8. Impact Assessment

## 8.1 Business Impact Summary

| Impact Area | Potential Effect |
|---|---|
| Customer Engagement | Delayed or inconsistent communication |
| Operational Efficiency | Additional manual monitoring and coordination |
| Agent Accountability | Unclear responsibility for pending actions |
| Scheduling | Missed or poorly coordinated activities |
| Data Quality | Incomplete activity information and outcomes |
| Process Continuity | Fragmented interaction history |
| Management Oversight | Limited visibility into pending and overdue activities |
| Customer Experience | Repeated requests and inconsistent follow-up |
| Reporting | Reduced confidence in activity completion and performance measures |
| Governance | Inconsistent escalation and exception handling |

## 8.2 Priority Distribution

| Priority | Number of Gaps | Gap IDs |
|---|---:|---|
| P2 – High | 8 | GAP-061, GAP-063, GAP-064, GAP-066, GAP-067, GAP-068, GAP-070, GAP-072 |
| P3 – Medium | 4 | GAP-062, GAP-065, GAP-069, GAP-071 |
| P1 – Critical | 0 | None currently identified |
| P4 – Low | 0 | None currently identified |

The priority distribution is preliminary and may change after stakeholder validation.

---

# 9. Recommended Improvement Roadmap

## 9.1 Improvement Initiatives

| Initiative ID | Improvement Initiative | Related Gaps | Proposed Priority |
|---|---|---|---|
| PG007-IMP-001 | Standardize follow-up activity records | GAP-061, GAP-062 | P2/P3 |
| PG007-IMP-002 | Establish business record linkage | GAP-063 | P2 |
| PG007-IMP-003 | Standardize scheduling and due-date controls | GAP-064 | P2 |
| PG007-IMP-004 | Introduce activity priority classification | GAP-065 | P3 |
| PG007-IMP-005 | Establish activity ownership and responsibility | GAP-066 | P2 |
| PG007-IMP-006 | Introduce reminders and notifications | GAP-067 | P2 |
| PG007-IMP-007 | Standardize activity execution and outcomes | GAP-068 | P2 |
| PG007-IMP-008 | Establish rescheduling and cancellation controls | GAP-069 | P3 |
| PG007-IMP-009 | Introduce overdue monitoring and escalation | GAP-070 | P2 |
| PG007-IMP-010 | Maintain activity history and traceability | GAP-071 | P3 |
| PG007-IMP-011 | Introduce follow-up dashboards and reporting | GAP-072 | P2 |

## 9.2 Recommended Implementation Sequence

| Sequence | Activity | Expected Output |
|---|---|---|
| 1 | Confirm follow-up activity definition and catalogue | Activity taxonomy |
| 2 | Define mandatory activity information | Follow-up data requirements |
| 3 | Define relationships to customers and operational records | Activity relationship model |
| 4 | Define scheduling and due-date rules | Scheduling framework |
| 5 | Define priority and ownership | Responsibility and prioritization model |
| 6 | Define reminder and notification behavior | Notification requirements |
| 7 | Define execution and outcome rules | Activity lifecycle model |
| 8 | Define rescheduling and cancellation controls | Change management workflow |
| 9 | Define overdue monitoring and escalation | Monitoring and escalation rules |
| 10 | Define history and audit requirements | Activity history model |
| 11 | Define dashboards and performance reporting | Reporting requirements |

---

# 10. Cross-Process Dependencies

Follow-up Management is a cross-functional process and depends on accurate information from multiple process groups.

| Process Group | Dependency | Related Gaps |
|---|---|---|
| PG-001 – Property Acquisition and Management | Provides property-related context for activities | GAP-063 |
| PG-002 – Property Owner and Seller Management | Provides owner and seller communication context | GAP-063 |
| PG-003 – Customer Management | Provides customer profile and contact information | GAP-063 |
| PG-004 – Enquiry Management | Provides enquiry-related follow-up context | GAP-063, GAP-064 |
| PG-005 – Lead and Opportunity Management | Provides lead and opportunity relationships | GAP-063, GAP-066 |
| PG-006 – Agent Assignment and Coordination | Provides agent availability and responsibility information | GAP-066, GAP-070 |
| PG-008 – Property Search and Matching | Generates property recommendation and feedback activities | GAP-063, GAP-068 |
| PG-009 – Site Visit Management | Generates visit confirmation and post-visit follow-ups | GAP-063, GAP-064, GAP-068 |
| PG-010 – Negotiation Management | Generates negotiation-related follow-ups | GAP-063, GAP-068 |
| PG-011 – Transaction Management | Generates transaction coordination activities | GAP-063, GAP-068 |
| PG-012 – Management Reporting | Consumes follow-up data for operational reporting | GAP-072 |
| PG-013 – User and Access Administration | Provides valid users and activity access controls | GAP-066, GAP-071, GAP-072 |

## 10.1 Important Follow-up Management Principles

The following principles should be maintained:

1. Every actionable follow-up should have an identifiable responsible user.
2. A follow-up should have a clear purpose.
3. Activity ownership should be distinguished from lead or opportunity ownership.
4. An activity should be linked to the relevant business context where applicable.
5. A reminder does not constitute activity completion.
6. An attempted interaction can be recorded as completed with an appropriate outcome.
7. An activity outcome and the associated lead or opportunity outcome are separate concepts.
8. Rescheduling should preserve the previous schedule.
9. Cancellation should preserve the reason and activity history.
10. Overdue activities should be identifiable.
11. Escalation should not silently change the activity outcome.
12. Completed activities should remain available for historical review.
13. Reassignment should preserve responsibility history.
14. Notifications should respect activity status and updated schedules.
15. Activity reporting should distinguish scheduled, completed, cancelled and overdue records.

---

# 11. Requirement Implications

The following requirement areas should be considered during detailed requirements analysis.

Formal FR and NFR identifiers will be allocated in the requirements documentation.

| Requirement Area | Requirement Implication | Related Gaps |
|---|---|---|
| Activity Creation | Create structured follow-up records | GAP-061 |
| Activity Classification | Maintain standardized activity types | GAP-062 |
| Business Record Linkage | Associate activities with relevant business records | GAP-063 |
| Scheduling | Maintain due dates and planned schedules | GAP-064 |
| Priority Management | Classify activities by business priority | GAP-065 |
| Assignment | Assign activities to responsible users | GAP-066 |
| Notifications | Generate reminders and relevant notifications | GAP-067 |
| Activity Execution | Record activity status and outcomes | GAP-068 |
| Rescheduling and Cancellation | Support controlled schedule changes and cancellation | GAP-069 |
| Overdue Monitoring | Identify and escalate overdue activities | GAP-070 |
| Activity History | Preserve activity and change history | GAP-071 |
| Reporting | Provide follow-up dashboards and reports | GAP-072 |

---

# 12. Validation Questions

## 12.1 Activity Creation and Classification

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG007-OQ-001 | What types of follow-up activities are required in the business? | GAP-062 |
| PG007-OQ-002 | Which fields should be mandatory when creating a follow-up? | GAP-061 |
| PG007-OQ-003 | Should follow-ups be created manually, automatically from process events, or both? | GAP-061 |
| PG007-OQ-004 | Should users be able to create internal tasks that are not associated with a customer? | GAP-063 |

## 12.2 Relationships, Scheduling and Priority

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG007-OQ-005 | Which business records should support follow-up association? | GAP-063 |
| PG007-OQ-006 | Can a follow-up be associated with more than one related business record? | GAP-063 |
| PG007-OQ-007 | Should follow-up scheduling require both date and time? | GAP-064 |
| PG007-OQ-008 | Should different activity types have different scheduling rules? | GAP-064 |
| PG007-OQ-009 | Which priority levels should be used? | GAP-065 |
| PG007-OQ-010 | Who can change the priority of an activity? | GAP-065 |

## 12.3 Assignment and Notifications

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG007-OQ-011 | Who should be allowed to assign follow-up activities? | GAP-066 |
| PG007-OQ-012 | Can an activity owner differ from the assigned lead or opportunity owner? | GAP-066 |
| PG007-OQ-013 | Should agents be able to reassign activities to other agents? | GAP-066 |
| PG007-OQ-014 | Which reminder intervals should be supported? | GAP-067 |
| PG007-OQ-015 | Which notification channels should be supported in the initial release? | GAP-067 |
| PG007-OQ-016 | Should users be able to configure personal reminder preferences? | GAP-067 |

## 12.4 Execution, Rescheduling and Escalation

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG007-OQ-017 | Which activity statuses should be available? | GAP-068 |
| PG007-OQ-018 | Which activity outcomes should be standardized? | GAP-068 |
| PG007-OQ-019 | Should a failed contact attempt be recorded as a completed activity with an outcome? | GAP-068 |
| PG007-OQ-020 | Which reasons should be available for rescheduling? | GAP-069 |
| PG007-OQ-021 | Should cancellation require a reason? | GAP-069 |
| PG007-OQ-022 | What conditions should cause an activity to become overdue? | GAP-070 |
| PG007-OQ-023 | Who should receive escalations for overdue activities? | GAP-070 |

## 12.5 History and Reporting

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG007-OQ-024 | Which activity changes must be retained in the history? | GAP-071 |
| PG007-OQ-025 | Who should be allowed to view historical follow-up information? | GAP-071 |
| PG007-OQ-026 | Which follow-up indicators should be available to managers? | GAP-072 |
| PG007-OQ-027 | Should reports support agent-wise and activity-type analysis? | GAP-072 |
| PG007-OQ-028 | Should overdue activity reporting include ageing categories? | GAP-072 |

---

# 13. Assumptions

| Assumption ID | Assumption Description | Validation Requirement |
|---|---|---|
| PG007-ASM-001 | Follow-ups represent actionable business activities | Confirm business definition |
| PG007-ASM-002 | Follow-up activities may be associated with different business record types | Confirm relationship model |
| PG007-ASM-003 | Actionable activities should have an identifiable responsible user | Confirm responsibility rules |
| PG007-ASM-004 | Follow-up scheduling should support due-date information | Confirm scheduling requirements |
| PG007-ASM-005 | Reminders may be configured for relevant activities | Confirm notification requirements |
| PG007-ASM-006 | Activity completion should include an outcome where applicable | Confirm outcome model |
| PG007-ASM-007 | Rescheduling and cancellation should preserve history | Confirm audit requirements |
| PG007-ASM-008 | Managers require visibility into pending and overdue activities | Confirm reporting requirements |
| PG007-ASM-009 | Activity ownership may differ from lead or opportunity ownership | Confirm ownership model |

---

# 14. Constraints

| Constraint ID | Constraint Description |
|---|---|
| PG007-CON-001 | Activity classifications depend on business validation. |
| PG007-CON-002 | Scheduling rules depend on the operational needs of different activity types. |
| PG007-CON-003 | Reminder functionality depends on the selected technical notification capabilities. |
| PG007-CON-004 | Follow-up ownership depends on valid user and assignment information. |
| PG007-CON-005 | Overdue monitoring depends on approved due-date definitions. |
| PG007-CON-006 | Escalation thresholds and recipients must be approved before configuration. |
| PG007-CON-007 | Historical activity retention must align with approved access and data-retention policies. |
| PG007-CON-008 | Follow-up reporting depends on consistent activity statuses and outcomes. |

---

# 15. Risks

| Risk ID | Risk Description | Potential Impact | Proposed Mitigation |
|---|---|---|---|
| PG007-RSK-001 | Follow-up records contain incomplete information | Reduced activity visibility | Define mandatory activity attributes |
| PG007-RSK-002 | Activities are not linked to relevant business records | Fragmented engagement history | Establish relationship rules |
| PG007-RSK-003 | Activity schedules are inaccurate | Missed or delayed follow-ups | Introduce schedule validation |
| PG007-RSK-004 | Activity ownership is unclear | Uncompleted responsibilities | Maintain activity-level ownership |
| PG007-RSK-005 | Reminder notifications are unreliable | Missed scheduled activities | Validate notification triggers and behavior |
| PG007-RSK-006 | Activity outcomes are not recorded consistently | Inaccurate reporting | Standardize outcome categories |
| PG007-RSK-007 | Rescheduling overwrites historical information | Reduced traceability | Preserve schedule history |
| PG007-RSK-008 | Overdue activities are not escalated appropriately | Delayed customer engagement | Define monitoring and escalation rules |
| PG007-RSK-009 | Reporting relies on incomplete activity information | Unreliable management decisions | Introduce data quality controls |

---

# 16. Gap Closure Criteria

The PG-007 gap analysis should be considered ready for closure when:

1. Candidate gaps have been reviewed and validated.
2. Confirmed gaps are distinguished from rejected or deferred findings.
3. Follow-up activity definitions and classifications have been reviewed.
4. Activity information and relationship requirements have been agreed.
5. Scheduling, priority and ownership controls have been assessed.
6. Reminder and notification requirements have been validated.
7. Activity execution and outcome definitions have been confirmed.
8. Rescheduling and cancellation rules have been reviewed.
9. Overdue monitoring and escalation responsibilities have been agreed.
10. Activity history and reporting requirements have been documented.
11. Requirement implications have been transferred into the requirements backlog.
12. The consolidated gap register has been updated.
13. Outstanding validation questions have assigned owners.

---

# 17. Consolidated Gap Register Update

The following entries should be added to PC-PA-057 – Consolidated Gap Register.

| Gap ID | Process Group | Gap Title | Priority | Initial Status |
|---|---|---|---|---|
| GAP-061 | PG-007 | Standardized Follow-up Activity Creation and Information Capture | P2 | Candidate – Pending Validation |
| GAP-062 | PG-007 | Follow-up Classification and Activity Type Standardization | P3 | Candidate – Pending Validation |
| GAP-063 | PG-007 | Follow-up Linkage to Relevant Business Records | P2 | Candidate – Pending Validation |
| GAP-064 | PG-007 | Structured Follow-up Scheduling and Due-Date Management | P2 | Candidate – Pending Validation |
| GAP-065 | PG-007 | Follow-up Priority and Urgency Management | P3 | Candidate – Pending Validation |
| GAP-066 | PG-007 | Follow-up Assignment and Responsibility Control | P2 | Candidate – Pending Validation |
| GAP-067 | PG-007 | Automated Reminder and Notification Management | P2 | Candidate – Pending Validation |
| GAP-068 | PG-007 | Standardized Follow-up Execution and Outcome Recording | P2 | Candidate – Pending Validation |
| GAP-069 | PG-007 | Controlled Rescheduling and Cancellation Management | P3 | Candidate – Pending Validation |
| GAP-070 | PG-007 | Centralized Overdue Follow-up Monitoring and Escalation | P2 | Candidate – Pending Validation |
| GAP-071 | PG-007 | Follow-up History and Change Traceability | P3 | Candidate – Pending Validation |
| GAP-072 | PG-007 | Follow-up Dashboard and Operational Performance Reporting | P2 | Candidate – Pending Validation |

**Process Group Coverage Update**

| Attribute | Value |
|---|---|
| Process Group | PG-007 |
| Process Group Name | Follow-up Management |
| Candidate Gaps Identified | 12 |
| Gap ID Range | GAP-061 to GAP-072 |
| Validation Status | Pending |
| Process Analysis Status | Draft – For Analysis and Validation |

---

# 18. Conclusion

The PG-007 gap analysis identifies twelve candidate improvement areas covering follow-up activity creation, classification, business record relationships, scheduling, priority, assignment, reminders, execution, outcomes, rescheduling, cancellation, overdue monitoring, escalation, history and reporting.

The most significant improvement themes are:

- Establishing a centralized and standardized follow-up activity model.
- Maintaining relationships between activities and relevant business records.
- Defining clear scheduling and responsibility controls.
- Supporting reminders and notifications.
- Recording activity execution and outcomes consistently.
- Improving overdue monitoring and escalation.
- Preserving historical activity information.
- Providing operational visibility through dashboards and reports.

These improvements are intended to support consistent customer engagement, reduce fragmented activity management and improve accountability across the consultancy lifecycle.

The identified gaps remain subject to validation and prioritization before being translated into approved solution requirements.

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
| Business Analyst | Rushikesh Gaikwad | Prepared | 02 January 2027 |
| Business Owner / Sponsor | To be confirmed | Pending | — |
| Sales Manager / Process Representative | To be confirmed | Pending | — |
| Project Manager / Delivery Lead | To be confirmed | Pending | — |

---

**End of Document**

*Document ID: PC-PA-064 | Version: 1.0 | Status: Draft – For Analysis and Validation*
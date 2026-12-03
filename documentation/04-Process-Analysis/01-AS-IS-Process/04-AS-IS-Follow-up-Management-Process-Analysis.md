# Detailed AS-IS Process Analysis – Follow-up Management

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | Detailed AS-IS Process Analysis – Follow-up Management |
| Document ID | PC-PA-007 |
| Version | 1.0 |
| Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Process Group | PG-007 – Follow-up Management |
| Process IDs | PR-025 to PR-028 |
| SIPOC Reference | SIPOC-007 |
| Related Documents | PC-PA-001, PC-PA-002, PC-PA-003, PC-PA-005, PC-PA-006 |
| Classification | Simulated Portfolio Case Study |

---

## 1. Purpose

The purpose of this document is to analyze the proposed AS-IS Follow-up Management process within the PropConnect project.

The analysis examines how customer interactions and follow-up activities may be planned, assigned, executed, recorded, monitored, and closed throughout the real estate consultancy lifecycle.

The document establishes a structured understanding of:

- Follow-up identification and initiation.
- Follow-up activity creation and scheduling.
- Assignment of follow-up responsibility.
- Customer communication and interaction.
- Recording of interaction outcomes.
- Rescheduling and pending follow-up management.
- Reminder and overdue activity handling.
- Follow-up escalation and reassignment.
- Customer engagement history.
- Follow-up completion and closure.
- Integration with enquiry, lead, opportunity, site visit, and transaction processes.

The analysis provides a baseline for identifying potential operational gaps and developing an improved TO-BE Follow-up Management process.

**Evidence classification:** The actual follow-up procedures of Vaishnavi Realty have not been established through verified stakeholder interviews or operational observations. This document represents a hypothetical AS-IS reference workflow developed for the simulated portfolio case study. It must not be interpreted as a verified description of actual business operations.

## 2. Business Context

Within the proposed PropConnect business scenario, Vaishnavi Realty facilitates residential property buying, selling, and renting activities.

Customer engagement may extend over multiple interactions before a property transaction is completed.

A customer may require:

- Initial clarification of property requirements.
- Additional information about available properties.
- Property recommendations.
- Updates about property availability.
- Site visit coordination.
- Feedback collection after property visits.
- Price or rental expectation discussions.
- Negotiation-related communication.
- Updates on the next steps in the transaction.

These interactions may occur through telephone calls, messaging applications, email, in-person meetings, or other communication channels.

Without a structured follow-up process, there is a potential risk that planned customer interactions may be delayed, overlooked, or not properly documented.

Follow-up Management therefore plays an important role in maintaining customer engagement and ensuring that agents and management have visibility into pending activities.

## 3. Analysis Scope

### 3.1 In Scope

The following activities are included:

1. Identification of follow-up requirements.
2. Creation of follow-up activities.
3. Association with customer, enquiry, lead, or opportunity records.
4. Follow-up scheduling.
5. Assignment of follow-up ownership.
6. Customer communication.
7. Recording interaction details.
8. Recording follow-up outcomes.
9. Rescheduling pending activities.
10. Managing unsuccessful contact attempts.
11. Monitoring overdue follow-ups.
12. Escalating pending activities.
13. Reassigning follow-ups when required.
14. Maintaining interaction history.
15. Closing completed or no-longer-required follow-ups.
16. Providing follow-up information for operational reporting.

### 3.2 Out of Scope

| Area | Treatment |
|---|---|
| Initial enquiry registration | Covered under PC-PA-003. |
| Lead qualification | Covered under PC-PA-005. |
| Opportunity creation and progression | Covered under PC-PA-005. |
| Agent allocation and workload management | Analyzed separately. |
| Property search and matching | Separate process analysis. |
| Site visit scheduling and tracking | Separate process analysis. |
| Negotiation activities | Separate process analysis. |
| Transaction completion | Separate process analysis. |
| Automated messaging platform integration | Not established as an initial requirement. |
| Marketing campaigns and mass communication | Outside the initial project scope. |

## 4. Process Identification

| Attribute | Details |
|---|---|
| Process Group ID | PG-007 |
| Process Group Name | Follow-up Management |
| Process IDs | PR-025 to PR-028 |
| SIPOC Reference | SIPOC-007 |
| Proposed Process Owner | Sales Manager |
| Primary Operational Participant | Real Estate Agent |
| Supporting Participant | Operations Coordinator |
| Primary Business Customer | Buyer, Tenant, Property Owner/Seller |
| Process Trigger | A customer interaction or business activity creates a requirement for further communication or action. |
| Process Outcome | Follow-up is completed, rescheduled, escalated, reassigned, or closed. |

### 4.1 Process Inventory Mapping

| Process ID | Proposed Process Name | Description |
|---|---|---|
| PR-025 | Follow-up Identification and Scheduling | Identify required customer interactions and schedule corresponding activities. |
| PR-026 | Follow-up Execution and Interaction Recording | Execute planned follow-ups and record communication details and outcomes. |
| PR-027 | Pending Follow-up Monitoring and Escalation | Monitor upcoming, pending, and overdue activities and take corrective action. |
| PR-028 | Follow-up Closure and History Management | Complete or close activities and maintain traceable interaction history. |

These process names are aligned with the process inventory established in PC-PA-001 and remain subject to business validation.

## 5. Process Objectives

The primary objective is to establish a consistent approach for managing customer follow-up activities throughout the consultancy lifecycle.

Supporting objectives:

- Ensure required customer interactions are identified.
- Maintain clear ownership of follow-up activities.
- Reduce the likelihood of missed customer interactions.
- Maintain visibility into upcoming and overdue activities.
- Record customer communication outcomes.
- Support timely rescheduling of pending activities.
- Maintain a history of customer interactions.
- Improve coordination between agents and management.
- Support customer engagement and opportunity progression.
- Provide reliable follow-up information for management reporting.

## 6. Process Boundaries

### 6.1 Start Boundary

The process begins when a follow-up activity is identified due to:

- An initial enquiry requiring a subsequent customer interaction.
- A lead qualification discussion requiring additional information.
- A property recommendation requiring customer feedback.
- A customer request for a callback.
- A scheduled property-related discussion.
- A site visit requiring feedback or further communication.
- An opportunity requiring a next action.
- A negotiation or transaction update requiring customer communication.

### 6.2 End Boundary

The process ends when:

- The follow-up activity is completed and recorded.
- The follow-up is rescheduled.
- The activity is reassigned.
- The activity is escalated.
- The activity is cancelled or closed because it is no longer required.
- The associated business process no longer requires the follow-up.

A completed follow-up does not necessarily mean that the customer relationship or associated lead has been closed.

## 7. Participants and Responsibilities

The following roles are proposed for the simulated process model.

| Stakeholder ID | Participant | Proposed Responsibilities |
|---|---|---|
| STK-002 | Sales Manager | Monitors follow-up activities, reviews overdue items, and handles escalations. |
| STK-003 | Real Estate Agent | Creates, schedules, executes, and records customer follow-ups. |
| STK-004 | Operations Coordinator | May assist with administrative updates and coordination. |
| STK-010 | Property Owner / Seller | Participates in relevant property-related communications. |
| STK-011 | Buyer | Provides feedback and information during follow-up interactions. |
| STK-012 | Tenant | Provides feedback and information during follow-up interactions. |
| STK-005 | Business Analyst | Analyzes and documents the process; not an operational participant. |

### 7.1 Responsibility Considerations

- The Real Estate Agent is the proposed primary owner of customer follow-up activities.
- The Sales Manager provides oversight and may review overdue or escalated activities.
- The Operations Coordinator may provide administrative support.
- Customers participate by responding to communication and providing relevant information.
- The actual authority to assign, reassign, cancel, or escalate activities must be confirmed.

## 8. Inputs, Outputs, Suppliers, and Customers

### 8.1 Inputs

| Input ID | Input | Description |
|---|---|---|
| FUP-IN-001 | Customer Reference | Identifier and details of the customer. |
| FUP-IN-002 | Enquiry Reference | Related enquiry, where applicable. |
| FUP-IN-003 | Lead Reference | Associated lead record. |
| FUP-IN-004 | Opportunity Reference | Associated opportunity, where applicable. |
| FUP-IN-005 | Previous Interaction History | Previously recorded customer communications. |
| FUP-IN-006 | Follow-up Requirement | Reason for contacting the customer. |
| FUP-IN-007 | Follow-up Due Date | Planned date for the next interaction. |
| FUP-IN-008 | Assigned Agent | Person responsible for the follow-up. |
| FUP-IN-009 | Customer Communication Preference | Preferred communication channel, if known and recorded. |
| FUP-IN-010 | Related Business Activity | Property recommendation, site visit, negotiation, or other activity requiring follow-up. |

### 8.2 Outputs

| Output ID | Output | Description |
|---|---|---|
| FUP-OUT-001 | Follow-up Activity Record | Structured record of a planned interaction. |
| FUP-OUT-002 | Assigned Follow-up Owner | Person responsible for execution. |
| FUP-OUT-003 | Completed Interaction Record | Details of the communication performed. |
| FUP-OUT-004 | Follow-up Outcome | Result of the customer interaction. |
| FUP-OUT-005 | Updated Next Action | Subsequent activity identified after interaction. |
| FUP-OUT-006 | Rescheduled Follow-up | Revised date and time for pending activity. |
| FUP-OUT-007 | Overdue Follow-up Information | Activities that have passed their due dates. |
| FUP-OUT-008 | Escalation Record | Follow-up activity requiring management attention. |
| FUP-OUT-009 | Customer Interaction History | Chronological record of interactions. |
| FUP-OUT-010 | Follow-up Performance Information | Data supporting operational reporting. |

### 8.3 Suppliers

- Enquiry Management.
- Lead and Opportunity Management.
- Customer Management.
- Property Search and Matching.
- Site Visit Management.
- Negotiation Management.
- Buyers and tenants.
- Property owners and sellers.
- Real Estate Agents.

### 8.4 Customers

- Real Estate Agents.
- Sales Manager.
- Operations Coordinator.
- Buyers.
- Tenants.
- Property owners and sellers.
- Lead and Opportunity Management.
- Site Visit Management.
- Negotiation Management.
- Management Reporting.

## 9. Detailed Hypothetical AS-IS Workflow

### 9.1 Stage 1 – Follow-up Identification

**Objective:** Identify when a customer or business record requires a subsequent interaction.

| Step ID | Activity | Proposed Responsible Role | Description |
|---|---|---|---|
| FUP-STEP-001 | Review customer or business activity | Real Estate Agent | Review enquiry, lead, opportunity, or related business activity. |
| FUP-STEP-002 | Identify follow-up requirement | Real Estate Agent | Determine whether further customer communication is required. |
| FUP-STEP-003 | Establish follow-up purpose | Real Estate Agent | Identify the reason for the interaction. |
| FUP-STEP-004 | Determine related business record | Real Estate Agent | Identify the customer, enquiry, lead, opportunity, or other relevant reference. |
| FUP-STEP-005 | Determine next action | Real Estate Agent | Identify the communication or action required. |

**Potential outcome:** A follow-up requirement is identified and ready for scheduling.

### 9.2 Stage 2 – Follow-up Activity Creation and Scheduling

**Objective:** Establish a planned activity with an identifiable owner and due date.

| Step ID | Activity | Proposed Responsible Role | Description |
|---|---|---|---|
| FUP-STEP-006 | Create follow-up activity | Real Estate Agent / Authorized User | Register the planned customer interaction. |
| FUP-STEP-007 | Record follow-up purpose | Real Estate Agent | Describe why the interaction is required. |
| FUP-STEP-008 | Select communication method | Real Estate Agent | Identify the intended channel, such as telephone, email, messaging, or meeting. |
| FUP-STEP-009 | Determine due date and time | Real Estate Agent | Establish when the follow-up should occur. |
| FUP-STEP-010 | Assign follow-up owner | Real Estate Agent / Sales Manager | Identify the responsible person. |
| FUP-STEP-011 | Associate related records | Authorized User | Link the follow-up to the relevant customer and business records. |
| FUP-STEP-012 | Save follow-up activity | Authorized User | Record the planned activity. |

**Potential outcome:** A follow-up activity is available for execution.

### 9.3 Stage 3 – Follow-up Execution

**Objective:** Perform the planned customer interaction.

| Step ID | Activity | Proposed Responsible Role | Description |
|---|---|---|---|
| FUP-STEP-013 | Review upcoming follow-ups | Real Estate Agent | Review activities due for execution. |
| FUP-STEP-014 | Review customer history | Real Estate Agent | Examine previous interactions and relevant customer information. |
| FUP-STEP-015 | Initiate communication | Real Estate Agent | Contact the customer through the intended channel. |
| FUP-STEP-016 | Conduct discussion | Real Estate Agent | Discuss the relevant requirement, property information, or next action. |
| FUP-STEP-017 | Determine interaction outcome | Real Estate Agent | Establish whether the customer was contacted and the result of the interaction. |
| FUP-STEP-018 | Record interaction details | Real Estate Agent | Capture relevant communication notes and outcome. |

**Potential outcome:** The interaction is completed or identified as unsuccessful or pending.

### 9.4 Stage 4 – Follow-up Outcome Assessment

**Objective:** Determine the next action based on the result of the interaction.

| Step ID | Activity | Proposed Responsible Role | Description |
|---|---|---|---|
| FUP-STEP-019 | Review interaction outcome | Real Estate Agent | Assess the result of the communication. |
| FUP-STEP-020 | Determine customer response | Real Estate Agent | Identify whether the customer responded, requested more information, or declined further engagement. |
| FUP-STEP-021 | Identify next action | Real Estate Agent | Determine whether another interaction or business activity is required. |
| FUP-STEP-022 | Update related business record | Real Estate Agent | Update relevant enquiry, lead, or opportunity information. |
| FUP-STEP-023 | Determine whether another follow-up is required | Real Estate Agent | Decide whether to create a subsequent activity. |

**Potential outcome:** The follow-up is completed, rescheduled, or linked to a new activity.

### 9.5 Stage 5 – Rescheduling and Pending Activity Management

**Objective:** Manage follow-ups that cannot be completed as originally planned.

| Step ID | Activity | Proposed Responsible Role | Description |
|---|---|---|---|
| FUP-STEP-024 | Identify incomplete follow-up | Real Estate Agent | Identify an activity that remains incomplete. |
| FUP-STEP-025 | Determine reason for non-completion | Real Estate Agent | Record why the planned interaction did not occur. |
| FUP-STEP-026 | Assess whether follow-up remains required | Real Estate Agent | Determine whether the activity should continue. |
| FUP-STEP-027 | Determine revised schedule | Real Estate Agent | Establish a revised due date where appropriate. |
| FUP-STEP-028 | Update follow-up record | Authorized User | Record the revised date and status. |
| FUP-STEP-029 | Maintain pending activity | Real Estate Agent | Keep the activity visible until completed or closed. |

**Potential outcome:** Follow-up is rescheduled or closed with an appropriate reason.

### 9.6 Stage 6 – Overdue Monitoring and Escalation

**Objective:** Identify activities that have not been completed within the expected timeframe.

| Step ID | Activity | Proposed Responsible Role | Description |
|---|---|---|---|
| FUP-STEP-030 | Review pending activities | Real Estate Agent / Sales Manager | Review outstanding follow-ups. |
| FUP-STEP-031 | Identify overdue activities | Authorized User | Identify activities that have passed their due dates. |
| FUP-STEP-032 | Assess overdue reason | Real Estate Agent | Determine the reason for delay. |
| FUP-STEP-033 | Determine corrective action | Real Estate Agent / Sales Manager | Decide whether to execute, reschedule, reassign, or escalate. |
| FUP-STEP-034 | Escalate where required | Real Estate Agent | Raise activities requiring management attention. |
| FUP-STEP-035 | Record escalation outcome | Sales Manager / Authorized User | Record management action or revised responsibility. |

**Potential outcome:** Pending and overdue activities receive appropriate attention.

### 9.7 Stage 7 – Follow-up Closure and History Management

**Objective:** Complete the follow-up lifecycle and retain an appropriate interaction history.

| Step ID | Activity | Proposed Responsible Role | Description |
|---|---|---|---|
| FUP-STEP-036 | Confirm activity outcome | Real Estate Agent | Confirm whether the follow-up is completed or no longer required. |
| FUP-STEP-037 | Update activity status | Authorized User | Record the final activity status. |
| FUP-STEP-038 | Record closure details | Real Estate Agent | Capture relevant closure information. |
| FUP-STEP-039 | Preserve interaction history | System / Authorized User | Maintain the interaction record and associated references. |
| FUP-STEP-040 | Create subsequent activity if required | Real Estate Agent | Schedule the next follow-up where further engagement is necessary. |

**Potential outcome:** Follow-up activity is closed with traceable information.

## 10. Follow-up Outcome Classification

The following outcomes are proposed for process analysis.

| Outcome ID | Outcome | Description | Potential Next Action |
|---|---|---|---|
| FUP-RES-001 | Successfully Contacted | Customer was reached and discussion occurred. | Record discussion and determine next action. |
| FUP-RES-002 | No Response | Customer did not respond to the attempted communication. | Reschedule or apply approved contact policy. |
| FUP-RES-003 | Call Back Requested | Customer requested communication at a later time. | Schedule another follow-up. |
| FUP-RES-004 | Information Shared | Requested property or business information was shared. | Await feedback or schedule another interaction. |
| FUP-RES-005 | More Information Required | Customer requires additional information. | Coordinate information and follow up. |
| FUP-RES-006 | Customer Interested | Customer expressed continued interest. | Progress the associated lead or opportunity. |
| FUP-RES-007 | Customer Not Interested | Customer declined further engagement regarding the current requirement. | Update related record and assess closure. |
| FUP-RES-008 | Requirement Changed | Customer communicated a revised requirement. | Update customer requirement information. |
| FUP-RES-009 | Follow-up Rescheduled | Activity could not be completed as planned. | Create or update the next scheduled activity. |
| FUP-RES-010 | Follow-up Cancelled | Activity is no longer required. | Record cancellation reason. |

These outcomes are proposed classifications and must be validated before being used as system-controlled values.

## 11. Proposed Follow-up Status Model

### 11.1 Status Definitions

| Status | Description | Proposed Entry Condition |
|---|---|---|
| Draft | Follow-up details are being prepared. | Activity creation initiated but not finalized. |
| Scheduled | Follow-up has been recorded with a planned due date. | Scheduling information saved. |
| Due | Follow-up is due for execution. | Planned due date or time is reached. |
| In Progress | Follow-up execution has started. | Responsible user begins the activity. |
| Completed | Follow-up has been executed and its outcome recorded. | Completion details are captured. |
| Rescheduled | Activity has been assigned a revised due date. | Original activity is deferred. |
| Overdue | Activity has passed its due date without completion. | Due date has passed and activity remains incomplete. |
| Escalated | Activity requires management attention. | Escalation is recorded. |
| Cancelled | Activity is no longer required. | Authorized cancellation is recorded. |

### 11.2 Proposed Status Transitions

| Current Status | Proposed Next Status | Condition |
|---|---|---|
| Draft | Scheduled | Activity details are finalized. |
| Scheduled | Due | Planned execution time is reached. |
| Due | In Progress | Agent begins the activity. |
| Due | Completed | Activity is performed and recorded. |
| Due | Overdue | Due date passes without completion. |
| In Progress | Completed | Interaction is completed. |
| In Progress | Rescheduled | Interaction cannot be completed as planned. |
| Overdue | In Progress | Agent resumes the pending activity. |
| Overdue | Rescheduled | A revised schedule is established. |
| Overdue | Escalated | Activity requires management intervention. |
| Escalated | Scheduled | A revised activity plan is established. |
| Scheduled | Cancelled | Activity is no longer required. |
| Rescheduled | Scheduled | Revised schedule is confirmed. |

The status model is a proposed reference model. Actual business status definitions and transition rules remain unconfirmed.

## 12. Decision Gateway Analysis

| Gateway ID | Decision Point | Positive Path | Alternative Path |
|---|---|---|---|
| FUP-DEC-001 | Is another customer interaction required? | Create a follow-up activity. | No follow-up activity required. |
| FUP-DEC-002 | Is the activity information complete? | Schedule the follow-up. | Complete missing details. |
| FUP-DEC-003 | Is the follow-up due? | Proceed with execution. | Retain as scheduled. |
| FUP-DEC-004 | Was the customer successfully contacted? | Record discussion and outcome. | Record unsuccessful contact attempt. |
| FUP-DEC-005 | Is another interaction required? | Create subsequent follow-up. | Close the activity. |
| FUP-DEC-006 | Can the follow-up be completed as planned? | Execute and record activity. | Reschedule or cancel. |
| FUP-DEC-007 | Is the activity overdue? | Review delay and corrective action. | Continue scheduled activity monitoring. |
| FUP-DEC-008 | Does the activity require escalation? | Escalate to management. | Agent continues handling activity. |
| FUP-DEC-009 | Is reassignment required? | Reassign to another authorized user. | Retain existing ownership. |
| FUP-DEC-010 | Is the associated customer engagement still active? | Continue follow-up management. | Close or cancel unnecessary activities. |

## 13. Exception Scenarios

| Exception ID | Scenario | Potential Handling |
|---|---|---|
| FUP-EX-001 | Customer does not answer the call. | Record the unsuccessful attempt and assess rescheduling. |
| FUP-EX-002 | Customer requests a callback. | Schedule another follow-up according to the requested timing. |
| FUP-EX-003 | Agent forgets or misses a scheduled follow-up. | Record the delay and determine corrective action. |
| FUP-EX-004 | Follow-up date is entered incorrectly. | Correct the schedule through an authorized update. |
| FUP-EX-005 | Agent is unavailable. | Consider reassignment or rescheduling. |
| FUP-EX-006 | Customer communication details are invalid. | Verify and update contact information through an appropriate process. |
| FUP-EX-007 | Customer changes the preferred communication method. | Update the recorded communication preference. |
| FUP-EX-008 | Customer changes the property requirement. | Update the associated customer and lead information. |
| FUP-EX-009 | Customer is no longer interested. | Record the outcome and update the related business record. |
| FUP-EX-010 | Follow-up becomes unnecessary because the opportunity is closed. | Cancel or close outstanding activities as appropriate. |
| FUP-EX-011 | Multiple follow-ups exist for the same customer and purpose. | Review and consolidate where appropriate. |
| FUP-EX-012 | An activity is overdue without an assigned owner. | Refer for ownership resolution. |
| FUP-EX-013 | Follow-up outcome is not recorded. | Request completion of the interaction record. |
| FUP-EX-014 | Customer requests no further contact. | Record the request and apply appropriate communication restrictions. |
| FUP-EX-015 | Follow-up is reassigned but the new owner is not informed. | Confirm reassignment and responsibility transfer. |

## 14. Proposed Business Rules

| Rule ID | Proposed Business Rule | Rationale | Status |
|---|---|---|---|
| FUP-BR-001 | Every follow-up activity should have a unique identifier. | Supports traceability. | Proposed |
| FUP-BR-002 | Every follow-up should be associated with a customer record. | Maintains customer relationship linkage. | Proposed |
| FUP-BR-003 | A follow-up should be associated with an enquiry, lead, opportunity, or relevant business activity wherever applicable. | Maintains process context. | Proposed |
| FUP-BR-004 | Every scheduled follow-up should have a due date and time or an explicitly defined scheduling rule. | Supports monitoring. | Proposed |
| FUP-BR-005 | Every active follow-up should have an identifiable owner. | Establishes accountability. | Proposed |
| FUP-BR-006 | Follow-up activities should have a recorded purpose. | Clarifies expected action. | Proposed |
| FUP-BR-007 | Completed follow-ups should have an outcome recorded. | Supports interaction history. | Proposed |
| FUP-BR-008 | Rescheduled follow-ups should retain the revised schedule and relevant history. | Supports traceability. | Proposed |
| FUP-BR-009 | Overdue follow-ups should remain identifiable until resolved. | Prevents incomplete activities from disappearing from operational visibility. | Proposed |
| FUP-BR-010 | Follow-up reassignment should be restricted to authorized users. | Maintains responsibility control. | Proposed |
| FUP-BR-011 | Follow-up closure or cancellation should include a reason where applicable. | Supports reporting and auditability. | Proposed |
| FUP-BR-012 | Customer interaction history should not be overwritten when a new interaction is recorded. | Preserves historical information. | Proposed |
| FUP-BR-013 | Users should be able to identify upcoming, due, and overdue follow-ups. | Supports daily activity management. | Proposed |
| FUP-BR-014 | Follow-up records should retain creation and modification information. | Supports accountability. | Proposed |
| FUP-BR-015 | Communication preferences and contact restrictions should be respected. | Supports appropriate customer communication. | Proposed |
| FUP-BR-016 | Duplicate follow-up activities should be reviewed before creating additional records. | Reduces unnecessary activity duplication. | Proposed |

## 15. Information and Data Requirements

### 15.1 Follow-up Activity Data

| Data ID | Data Element | Description | Mandatory Status |
|---|---|---|---|
| FUP-D-001 | Follow-up ID | Unique activity reference. | Proposed Mandatory |
| FUP-D-002 | Customer ID | Associated customer reference. | Proposed Mandatory |
| FUP-D-003 | Enquiry ID | Associated enquiry reference, where applicable. | Conditional |
| FUP-D-004 | Lead ID | Associated lead reference, where applicable. | Conditional |
| FUP-D-005 | Opportunity ID | Associated opportunity reference, where applicable. | Conditional |
| FUP-D-006 | Activity Type | Call, email, message, meeting, or other approved type. | Proposed Mandatory |
| FUP-D-007 | Follow-up Purpose | Reason for the interaction. | Proposed Mandatory |
| FUP-D-008 | Due Date | Planned execution date. | Proposed Mandatory |
| FUP-D-009 | Due Time | Planned execution time, where applicable. | Conditional |
| FUP-D-010 | Assigned User ID | Responsible user reference. | Proposed Mandatory |
| FUP-D-011 | Communication Channel | Intended communication method. | Conditional |
| FUP-D-012 | Activity Status | Current follow-up status. | Proposed Mandatory |
| FUP-D-013 | Priority | Activity priority, if defined. | Conditional |
| FUP-D-014 | Reminder Information | Reminder configuration, if supported. | Conditional |
| FUP-D-015 | Completion Date | Date and time of completion. | Conditional |
| FUP-D-016 | Outcome | Result of the interaction. | Conditional |
| FUP-D-017 | Interaction Notes | Relevant discussion details. | Conditional |
| FUP-D-018 | Rescheduled Date | Revised due date, where applicable. | Conditional |
| FUP-D-019 | Closure Reason | Reason for cancellation or closure. | Conditional |
| FUP-D-020 | Escalation Status | Indicates whether escalation occurred. | Conditional |
| FUP-D-021 | Created By | User who created the activity. | Proposed Mandatory |
| FUP-D-022 | Updated By | User who last updated the activity. | Proposed Mandatory |
| FUP-D-023 | Created At | Record creation timestamp. | Proposed Mandatory |
| FUP-D-024 | Updated At | Last modification timestamp. | Proposed Mandatory |

### 15.2 Interaction History Data

| Data ID | Data Element | Description |
|---|---|---|
| FUP-D-025 | Interaction ID | Unique interaction reference. |
| FUP-D-026 | Follow-up ID | Associated follow-up reference, where applicable. |
| FUP-D-027 | Customer ID | Associated customer reference. |
| FUP-D-028 | Interaction Date and Time | When the interaction occurred. |
| FUP-D-029 | Interaction Channel | Method used for communication. |
| FUP-D-030 | Interaction Outcome | Result of the communication. |
| FUP-D-031 | Interaction Summary | Relevant discussion summary. |
| FUP-D-032 | Recorded By | User who recorded the interaction. |
| FUP-D-033 | Related Record Reference | Associated enquiry, lead, opportunity, or property reference. |

### 15.3 Data Quality Considerations

The future solution should consider:

- Unique follow-up and interaction identifiers.
- Valid customer references.
- Appropriate linkage with related business records.
- Valid due dates and times.
- Clear activity ownership.
- Standardized activity types and outcomes.
- Preservation of interaction history.
- Appropriate handling of rescheduled activities.
- Clear distinction between completed and overdue activities.
- Auditability of ownership and status changes.
- Appropriate restrictions on access to customer communication information.

## 16. Potential Process Controls

| Control ID | Proposed Control | Control Objective |
|---|---|---|
| FUP-CTRL-001 | Unique follow-up identifier | Ensure traceable activity records. |
| FUP-CTRL-002 | Mandatory customer association | Maintain customer linkage. |
| FUP-CTRL-003 | Follow-up owner assignment | Establish accountability. |
| FUP-CTRL-004 | Due date validation | Prevent invalid scheduling information. |
| FUP-CTRL-005 | Standardized outcome recording | Improve consistency of interaction history. |
| FUP-CTRL-006 | Overdue activity identification | Improve visibility of delayed activities. |
| FUP-CTRL-007 | Rescheduling history | Preserve changes to planned activities. |
| FUP-CTRL-008 | Controlled reassignment | Maintain responsibility and ownership. |
| FUP-CTRL-009 | Interaction history retention | Prevent loss of previous customer communication details. |
| FUP-CTRL-010 | Role-based activity access | Restrict unauthorized changes. |
| FUP-CTRL-011 | Cancellation reason capture | Support closure analysis. |
| FUP-CTRL-012 | Activity audit trail | Maintain record of significant changes. |

These controls are proposed considerations for the future solution, not confirmed existing operational controls.

## 17. Potential Process Performance Measures

| KPI ID | KPI Name | Definition / Formula |
|---|---|---|
| FUP-KPI-001 | Follow-up Scheduling Rate | Follow-up activities scheduled ÷ follow-up activities identified as required × 100 |
| FUP-KPI-002 | Follow-up Completion Rate | Follow-ups completed ÷ follow-ups due during the reporting period × 100 |
| FUP-KPI-003 | Overdue Follow-up Rate | Overdue follow-ups ÷ total active follow-ups × 100 |
| FUP-KPI-004 | On-Time Follow-up Completion Rate | Follow-ups completed on or before due date ÷ follow-ups completed × 100 |
| FUP-KPI-005 | Follow-up Record Completeness | Complete follow-up records ÷ total follow-up records reviewed × 100 |
| FUP-KPI-006 | Interaction Outcome Recording Rate | Completed follow-ups with recorded outcomes ÷ total completed follow-ups × 100 |
| FUP-KPI-007 | Follow-up Rescheduling Rate | Rescheduled follow-ups ÷ total scheduled follow-ups × 100 |
| FUP-KPI-008 | Unsuccessful Contact Rate | Follow-ups resulting in unsuccessful contact ÷ total contact attempts × 100 |
| FUP-KPI-009 | Average Follow-up Delay | Total delay between due date and completion date for overdue completed activities ÷ number of overdue completed activities |
| FUP-KPI-010 | Follow-up Ownership Coverage | Active follow-ups with an assigned owner ÷ total active follow-ups × 100 |
| FUP-KPI-011 | Follow-up Escalation Rate | Escalated follow-ups ÷ total active follow-ups × 100 |
| FUP-KPI-012 | Customer Interaction History Completeness | Relevant interactions recorded ÷ relevant interactions identified during review × 100 |
| FUP-KPI-013 | Follow-up Cancellation Rate | Cancelled follow-ups ÷ total created follow-ups × 100 |

### 17.1 KPI Governance Considerations

No actual baseline or performance target is established.

Before defining targets, the project should validate:

- How follow-ups are currently recorded.
- Whether due dates and completion timestamps are available.
- What constitutes an on-time follow-up.
- Whether unsuccessful contact attempts are recorded.
- How overdue activities are identified.
- What level of follow-up activity should be monitored by management.
- Which reporting period is appropriate for each measure.

These measures should be aligned with the project success-measure framework documented in PC-PI-003.

## 18. Potential Process Observations and Gap Candidates

The following observations are hypotheses requiring validation.

| Observation ID | Potential Observation | Possible Business Impact | Validation Required |
|---|---|---|---|
| FUP-OBS-001 | Follow-up activities may be maintained through personal reminders or informal records. | Limited centralized visibility. | Review current tracking practices. |
| FUP-OBS-002 | Follow-up scheduling may not follow a standardized method. | Inconsistent activity planning. | Confirm existing scheduling procedures. |
| FUP-OBS-003 | Activity ownership may not always be visible. | Unclear accountability. | Examine responsibility assignment. |
| FUP-OBS-004 | Customer interactions may not be consistently documented. | Incomplete customer history. | Review interaction recording practices. |
| FUP-OBS-005 | Overdue follow-ups may not be systematically identified. | Delayed customer engagement. | Examine overdue monitoring. |
| FUP-OBS-006 | Follow-up outcomes may be recorded in inconsistent formats. | Difficulties in reporting and analysis. | Review current outcome classifications. |
| FUP-OBS-007 | Rescheduled activities may not retain a clear history. | Reduced traceability. | Examine rescheduling practices. |
| FUP-OBS-008 | Management may have limited visibility into agent follow-up workload. | Difficulty monitoring pending activities. | Review management reporting. |
| FUP-OBS-009 | Follow-up activities may not be consistently linked to leads and opportunities. | Fragmented customer journey information. | Examine record linkage. |
| FUP-OBS-010 | Reassignment and escalation may depend on informal coordination. | Delayed resolution of pending activities. | Validate escalation and reassignment practices. |

## 19. Process Risks

| Risk ID | Risk Description | Potential Impact | Proposed Mitigation Consideration |
|---|---|---|---|
| FUP-RSK-001 | Scheduled customer follow-ups are missed. | Customer engagement may decline. | Introduce centralized activity tracking. |
| FUP-RSK-002 | Follow-ups lack assigned ownership. | Activities may remain unattended. | Establish mandatory ownership. |
| FUP-RSK-003 | Customer interactions are not recorded. | Incomplete customer history. | Standardize interaction recording. |
| FUP-RSK-004 | Overdue activities are not visible. | Delays may remain unnoticed. | Introduce overdue indicators. |
| FUP-RSK-005 | Incorrect due dates are recorded. | Incorrect scheduling and reminders. | Introduce date validation. |
| FUP-RSK-006 | Activities are duplicated. | Unnecessary customer contact and workload. | Introduce duplicate activity checks. |
| FUP-RSK-007 | Agent reassignment is not communicated. | Follow-up responsibility may be lost. | Introduce controlled reassignment. |
| FUP-RSK-008 | Customer communication preferences are ignored. | Poor customer experience and potential compliance concerns. | Record and respect communication preferences. |
| FUP-RSK-009 | Closure reasons are not recorded. | Limited insight into cancelled activities. | Standardize closure reasons. |
| FUP-RSK-010 | Follow-up history is overwritten. | Loss of historical information. | Maintain an interaction audit trail. |

## 20. Process Dependencies and Handoffs

| Handoff ID | Originating Process | Receiving Process | Information / Outcome Transferred |
|---|---|---|---|
| FUP-HO-001 | Enquiry Management | Follow-up Management | Customer reference and required next interaction. |
| FUP-HO-002 | Lead and Opportunity Management | Follow-up Management | Lead or opportunity reference, owner, and next action. |
| FUP-HO-003 | Customer Management | Follow-up Management | Customer profile and communication preferences. |
| FUP-HO-004 | Follow-up Management | Customer Management | Updated interaction information. |
| FUP-HO-005 | Follow-up Management | Lead and Opportunity Management | Customer feedback and progression information. |
| FUP-HO-006 | Property Search and Matching | Follow-up Management | Property options requiring customer communication. |
| FUP-HO-007 | Site Visit Management | Follow-up Management | Site visit outcome requiring further customer interaction. |
| FUP-HO-008 | Negotiation Management | Follow-up Management | Negotiation updates requiring customer communication. |
| FUP-HO-009 | Follow-up Management | Management Reporting | Activity status, completion, overdue, and outcome information. |

## 21. Relationship with Business Objectives

| Business Objective | Relationship to Follow-up Management |
|---|---|
| OBJ-002 – Improve Customer Information Management | Maintains customer interaction history. |
| OBJ-003 – Improve Enquiry and Lead Tracking | Supports progression through scheduled customer interactions. |
| OBJ-004 – Improve Follow-up Management | Directly addresses activity planning, tracking, and completion. |
| OBJ-005 – Improve Agent Coordination | Establishes ownership and visibility of pending activities. |
| OBJ-008 – Improve Management Reporting | Provides follow-up performance information. |
| OBJ-009 – Reduce Manual Operational Effort | Creates opportunities to reduce manual reminders and tracking. |

## 22. Stakeholder Validation and Elicitation Questions

### 22.1 Follow-up Identification and Scheduling

1. What business events normally trigger a follow-up?
2. Who is responsible for creating follow-up activities?
3. Can a follow-up be created without an associated enquiry or lead?
4. Can one customer have multiple active follow-ups?
5. How are follow-up dates and times currently determined?
6. Are follow-ups categorized by activity type or purpose?

### 22.2 Execution and Recording

7. Which communication channels are used for customer follow-ups?
8. How are unsuccessful contact attempts recorded?
9. What information must be captured after each interaction?
10. Are customer responses recorded in a standardized format?
11. Can an agent complete a follow-up after its scheduled date?
12. Is interaction history maintained centrally?

### 22.3 Rescheduling and Overdue Monitoring

13. How are missed follow-ups identified?
14. Are reminders currently used?
15. Who monitors overdue activities?
16. Are there defined thresholds for escalation?
17. Can agents reschedule their own follow-ups?
18. How are repeated unsuccessful contact attempts handled?

### 22.4 Ownership and Escalation

19. Who assigns follow-up responsibility?
20. Under what conditions can an activity be reassigned?
21. Who approves reassignment?
22. What happens when an agent becomes unavailable?
23. Are managers able to view all pending activities?
24. Is there a defined escalation process?

### 22.5 Closure and Reporting

25. When is a follow-up considered complete?
26. What reasons are used to cancel a follow-up?
27. Can a completed follow-up generate another follow-up automatically or manually?
28. What reports are required by management?
29. Which measures are used to evaluate follow-up performance?
30. How are customer communication preferences and restrictions maintained?

## 23. Assumptions

| Assumption ID | Assumption | Status |
|---|---|---|
| FUP-ASM-001 | Customer engagement may require multiple interactions before a transaction is completed. | Working Assumption |
| FUP-ASM-002 | Follow-up activities may be triggered by enquiries, leads, opportunities, and related business events. | Working Assumption |
| FUP-ASM-003 | Real Estate Agents are the primary users responsible for customer follow-ups. | Working Assumption |
| FUP-ASM-004 | Follow-up activities require identifiable owners and planned execution dates. | Proposed Process Consideration |
| FUP-ASM-005 | Customer interactions may occur through multiple communication channels. | Working Assumption |
| FUP-ASM-006 | Follow-up outcomes influence subsequent business activities. | Working Assumption |
| FUP-ASM-007 | Some follow-ups may remain pending or require rescheduling. | Working Assumption |
| FUP-ASM-008 | Management may require visibility into overdue and pending activities. | Working Assumption |
| FUP-ASM-009 | Follow-up history is relevant to customer and opportunity management. | Working Assumption |
| FUP-ASM-010 | Centralized follow-up tracking may support the project objectives. | Proposed Improvement Hypothesis |

## 24. Constraints

| Constraint ID | Constraint |
|---|---|
| FUP-CON-001 | Actual follow-up procedures have not been verified. |
| FUP-CON-002 | Existing communication channels and tools are unknown. |
| FUP-CON-003 | Current reminder mechanisms are unknown. |
| FUP-CON-004 | Actual follow-up ownership and escalation authority are unconfirmed. |
| FUP-CON-005 | Historical follow-up records have not been supplied. |
| FUP-CON-006 | Current performance baselines are unavailable. |
| FUP-CON-007 | Customer communication policies and preferences require validation. |

## 25. Dependencies

| Dependency ID | Dependency | Description |
|---|---|---|
| FUP-DEP-001 | Customer Management | Provides customer information and interaction references. |
| FUP-DEP-002 | Enquiry Management | Provides initial enquiry context. |
| FUP-DEP-003 | Lead and Opportunity Management | Provides lead and opportunity context and next actions. |
| FUP-DEP-004 | Agent Management | Provides responsible agent information. |
| FUP-DEP-005 | Property Management | Provides property information relevant to customer communication. |
| FUP-DEP-006 | Property Search and Matching | Provides property options for customer follow-up. |
| FUP-DEP-007 | Site Visit Management | Provides visit outcomes and required follow-up actions. |
| FUP-DEP-008 | Negotiation Management | Provides updates requiring further communication. |
| FUP-DEP-009 | Reporting and Analytics | Consumes activity and outcome information for reporting. |

## 26. Open Questions and Traceability

The following questions extend the project open-question register.

| Question ID | Open Question | Priority | Related Area |
|---|---|---|---|
| OQ-143 | What events trigger follow-up activities? | High | Follow-up Identification |
| OQ-144 | Who is authorized to create follow-up activities? | Medium | Activity Creation |
| OQ-145 | What information is mandatory when scheduling a follow-up? | High | Scheduling |
| OQ-146 | Which communication channels are officially used? | Medium | Communication |
| OQ-147 | How are unsuccessful contact attempts handled? | High | Execution |
| OQ-148 | What interaction details must be recorded? | High | Interaction History |
| OQ-149 | Are reminders currently used for scheduled activities? | Medium | Reminders |
| OQ-150 | Who monitors overdue follow-ups? | High | Monitoring |
| OQ-151 | What conditions trigger escalation? | High | Escalation |
| OQ-152 | Who is authorized to reassign follow-up activities? | Medium | Ownership |
| OQ-153 | What are the approved follow-up statuses? | High | Status Management |
| OQ-154 | What reasons are used for cancellation or closure? | Medium | Closure |
| OQ-155 | How are repeated unsuccessful contact attempts managed? | Medium | Exception Handling |
| OQ-156 | Are follow-up activities linked to customer, enquiry, lead, and opportunity records? | High | Data Relationship |
| OQ-157 | What management reports are required for follow-up monitoring? | Medium | Reporting |
| OQ-158 | What time thresholds define an overdue activity? | High | Performance Monitoring |
| OQ-159 | Are customer communication preferences formally recorded? | Medium | Customer Management |
| OQ-160 | How is follow-up history retained and accessed? | Medium | Data Governance |

### 26.1 Traceability Matrix

| Source Reference | Relationship |
|---|---|
| PC-PI-002 – Business Problem Analysis and Statement | Potential challenges involving follow-up visibility and customer engagement. |
| PC-PI-003 – Business Objectives and Success Measures | OBJ-002, OBJ-003, OBJ-004, OBJ-005, OBJ-008, OBJ-009. |
| PC-PI-004 – Stakeholder Identification and Analysis | STK-002, STK-003, STK-004, STK-010, STK-011, STK-012. |
| PC-PI-005 – Project Scope Statement | Follow-up Management and related customer and lead management capabilities. |
| PC-BAP-005 – Requirements Management Plan | Requirement traceability, validation, and change management. |
| PC-PA-001 – Business Process Inventory and Analysis Framework | PG-007 and PR-025 to PR-028. |
| PC-PA-002 – SIPOC Analysis and Process Boundary Assessment | SIPOC-007. |
| PC-PA-003 – Detailed AS-IS Enquiry Management Process Analysis | Initial customer interaction and enquiry handoff. |
| PC-PA-005 – Detailed AS-IS Lead and Opportunity Management Process Analysis | Lead ownership, qualification, opportunity progression, and next actions. |
| PC-PA-006 – AS-IS Lead and Opportunity Management Process Diagram | Visual reference for the related lead and opportunity workflow. |

## 27. Process Analysis Deliverables

| Deliverable | Description | Status |
|---|---|---|
| Detailed textual process analysis | Documents the proposed follow-up workflow. | Drafted |
| Process step register | Defines the activities and proposed responsibilities. | Drafted |
| Decision gateway register | Identifies major process decisions. | Drafted |
| Follow-up outcome register | Defines candidate interaction outcomes. | Drafted |
| Follow-up status model | Defines proposed activity statuses and transitions. | Drafted |
| Business rule register | Documents proposed follow-up rules. | Drafted |
| Data requirement register | Identifies follow-up and interaction information. | Drafted |
| Exception register | Identifies potential exception scenarios. | Drafted |
| Control register | Defines proposed process controls. | Drafted |
| KPI register | Identifies candidate performance measures. | Drafted |
| Open-question register | Records matters requiring stakeholder validation. | Drafted |
| AS-IS process diagram | Visual representation of the follow-up workflow. | Pending Separate Diagram Deliverable |
| Stakeholder validation | Confirmation of actual business procedures. | Pending |

## 28. Entry and Exit Criteria

### 28.1 Entry Criteria

- Project initiation documentation is available.
- Business Analysis Planning documentation is available.
- Business process inventory is established.
- SIPOC analysis is documented.
- Enquiry Management analysis is available.
- Lead and Opportunity Management analysis is available.

### 28.2 Exit Criteria

The analysis activity is ready for process modeling when:

- Process boundaries are documented.
- Follow-up triggers and activities are identified.
- Proposed roles and responsibilities are documented.
- Scheduling and execution stages are analyzed.
- Interaction outcomes are classified.
- Pending and overdue handling is documented.
- Rescheduling and escalation scenarios are identified.
- Proposed business rules are recorded.
- Data requirements and controls are identified.
- Performance measures are defined.
- Dependencies and handoffs are documented.
- Open questions are registered.

Stakeholder validation remains pending and is not implied by completion of this document.

## 29. Conclusion

This document establishes a structured hypothetical AS-IS reference model for Follow-up Management within the PropConnect project.

It describes how customer follow-up requirements may be identified, scheduled, assigned, executed, recorded, monitored, rescheduled, escalated, and closed.

The analysis also identifies potential business rules, activity statuses, data requirements, controls, performance measures, exceptions, dependencies, and opportunities for improvement.

The findings provide a foundation for creating the AS-IS process diagram and conducting subsequent gap analysis.

All process details remain subject to validation against actual business practices. No actual stakeholder approval or operational verification is claimed.

---

**End of Document**

**Document ID:** PC-PA-007  
**Version:** 1.0  
**Prepared By:** Rushikesh Gaikwad – Business Analyst  
**Project:** PropConnect – Real Estate Consultancy Operations Management Platform
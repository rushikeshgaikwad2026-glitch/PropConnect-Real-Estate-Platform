# AS-IS Site Visit Management Process Analysis

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document ID | PC-PA-019 |
| Document Name | AS-IS Site Visit Management Process Analysis |
| Document Version | 1.0 |
| Process Group | PG-009 – Site Visit Management |
| Related Process IDs | PR-033, PR-034, PR-035, PR-036 |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Role | Business Analyst |
| Date | 01 December 2026 |
| Document Status | Draft – For Analysis and Validation |
| Review Status | Pending |
| Approval Status | Not Approved – Simulated Case Study |
| Related Process Analysis | PC-PA-017 – AS-IS Property Search and Matching Process Analysis |
| Related Customer Process | PC-PA-009 – AS-IS Customer Management Process Analysis |
| Related Property Process | PC-PA-015 – AS-IS Property Acquisition and Management Process Analysis |

---

## 1. Purpose

The purpose of this document is to analyze the proposed AS-IS Site Visit Management process for Vaishnavi Realty.

The process covers the activities involved in arranging and managing a physical property inspection after a buyer or tenant expresses interest in a recommended property.

It examines how site visit requests are received, property access is coordinated, visit schedules are agreed upon, stakeholders are informed, visits are conducted, outcomes are recorded and subsequent actions are initiated.

The analysis aims to:

1. Understand how site visit requests originate.
2. Identify information required to arrange a property visit.
3. Examine coordination between customers, agents and property owners.
4. Understand visit scheduling and confirmation activities.
5. Identify how cancellations, rescheduling and failed visits are handled.
6. Analyze how visit outcomes and customer feedback are recorded.
7. Identify potential operational gaps and improvement opportunities.
8. Establish a baseline for future To-Be process design.

**Case study qualification:** This document is a hypothetical AS-IS reference model developed for the PropConnect simulated portfolio project. It is not based on actual operational observation, verified stakeholder interviews or confirmed Vaishnavi Realty procedures.

---

## 2. Business Context

Site visits are an important activity in residential real estate consultancy.

After reviewing recommended properties, a buyer or tenant may wish to physically inspect one or more properties before making a decision.

A site visit generally requires coordination among:

- The interested customer.
- The assigned real estate agent.
- The property owner or seller.
- The person responsible for property access, where different from the owner.
- The operations team, where administrative coordination is required.

The process may involve identifying suitable visit slots, confirming property availability, coordinating access, communicating visit details, handling changes and recording the inspection outcome.

Poor coordination may result in missed visits, repeated communication, customer dissatisfaction and delays in progressing a property opportunity.

### 2.1 Business Scenario

For this simulated case study, the following scenario is considered:

A buyer or tenant reviews a recommended property and confirms interest in physically inspecting it.

The agent initiates a site visit request and obtains relevant scheduling preferences. The agent coordinates with the property owner or authorized representative to establish property access and availability.

Once a suitable schedule is agreed, the visit is confirmed with the customer and relevant participants.

Following the visit, the agent records the customer's feedback and determines the next action, which may include another visit, further property search, negotiation or closure of interest.

### 2.2 Business Importance

Effective Site Visit Management may contribute to:

- Better customer experience.
- Improved coordination between customers and property owners.
- Reduced scheduling conflicts.
- Improved agent productivity.
- Better visibility into planned and completed visits.
- Faster progression of interested customers.
- More reliable management reporting.

These represent intended benefits, not measured outcomes.

---

## 3. Process Identification

The process group is identified as PG-009 in the Business Process Inventory and Analysis Framework.

| Process ID | Process Name | Description |
|---|---|---|
| PR-033 | Site Visit Request Initiation and Registration | Capture and register a customer's request to inspect a property |
| PR-034 | Site Visit Scheduling and Coordination | Coordinate suitable date, time, access and participant availability |
| PR-035 | Site Visit Execution and Attendance Management | Manage the scheduled inspection and record attendance or visit completion |
| PR-036 | Site Visit Outcome and Follow-up Management | Record feedback, determine next actions and coordinate subsequent activities |

### 3.1 Process Objective

To coordinate and manage property inspections in a structured manner, ensuring that customer interest is translated into a scheduled visit, the visit outcome is recorded and the appropriate next action is initiated.

### 3.2 Proposed Process Owner

**Proposed Process Owner:** Sales Manager

The Sales Manager is assumed to oversee site visit coordination practices, resolve escalations and monitor visit outcomes. This responsibility requires stakeholder validation.

### 3.3 Primary Participants

- Buyer.
- Tenant.
- Real Estate Agent.
- Sales Manager.
- Operations Coordinator.
- Property Owner/Seller.
- Authorized Property Representative, where applicable.

---

## 4. Process Scope and Boundaries

### 4.1 In-Scope Activities

This analysis covers:

1. Receipt of a site visit request.
2. Identification of the customer and property.
3. Retrieval of relevant property and customer information.
4. Confirmation of customer interest.
5. Collection of preferred visit dates and times.
6. Coordination with the property owner or representative.
7. Verification of property access and availability.
8. Agreement on visit schedule.
9. Communication of visit details.
10. Visit confirmation and reminders.
11. Handling rescheduling and cancellations.
12. Recording visit attendance and execution status.
13. Capturing customer feedback.
14. Determining subsequent actions.
15. Handoffs to Follow-up, Property Search and Matching, Negotiation or other relevant processes.

### 4.2 Out-of-Scope Activities

| Activity | Related Process |
|---|---|
| Customer registration and profile management | PG-003 – Customer Management |
| Initial enquiry and lead registration | PG-004 – Enquiry Management |
| Lead qualification and opportunity progression | PG-005 – Lead and Opportunity Management |
| Agent assignment and workload management | PG-006 – Agent Assignment and Coordination |
| Follow-up scheduling and execution | PG-007 – Follow-up Management |
| Property registration and availability maintenance | PG-001 – Property Acquisition and Management |
| Property recommendation and matching | PG-008 – Property Search and Matching |
| Price negotiation and offer management | PG-010 – Negotiation Management |
| Transaction completion | PG-011 – Transaction Management |

### 4.3 Process Trigger

The process may be triggered when:

- A buyer requests a physical inspection of a recommended property.
- A tenant requests a rental property visit.
- An existing customer expresses interest in inspecting another property.
- An agent identifies that a site visit is the appropriate next step following property recommendation.
- A previously cancelled visit needs to be rescheduled.

### 4.4 Process End Conditions

A site visit activity may end when:

- The visit is completed and feedback is recorded.
- The visit is cancelled.
- The visit is rescheduled and a new schedule is confirmed.
- The customer does not attend.
- Property access is unavailable.
- The customer declines further interest.
- The customer wishes to proceed to negotiation.
- The customer requests additional property recommendations.

A site visit closure does not necessarily mean that the overall customer opportunity is closed.

---

## 5. Stakeholder and Role Analysis

The following participants are proposed for the simulated process.

| Stakeholder ID | Stakeholder | Process Responsibility |
|---|---|---|
| STK-001 | Business Owner / Sponsor | Provides business oversight |
| STK-002 | Sales Manager | Oversees visit operations and resolves escalations |
| STK-003 | Real Estate Agent | Coordinates and manages customer site visits |
| STK-004 | Operations Coordinator | Provides administrative and information support |
| STK-010 | Property Owner / Seller | Confirms property access and availability |
| STK-011 | Buyer | Requests and attends property visits |
| STK-012 | Tenant | Requests and attends rental property visits |
| STK-005 | Business Analyst | Analyzes and documents the process; not an operational participant |

### 5.1 Role Responsibilities

**Real Estate Agent**

- Receive site visit requests.
- Confirm the customer's interest and property selection.
- Collect preferred visit dates and times.
- Coordinate with property owners or representatives.
- Confirm visit details with the customer.
- Manage visit changes and exceptions.
- Record attendance and feedback.
- Initiate subsequent actions.

**Property Owner / Seller**

- Confirm whether the property can be inspected.
- Provide suitable access arrangements.
- Communicate restrictions or unavailable time slots.
- Inform the agent of changes that affect access.

**Buyer / Tenant**

- Confirm interest in the property.
- Communicate preferred visit availability.
- Attend the scheduled visit.
- Provide feedback after inspection.
- Confirm the desired next action.

**Sales Manager**

- Support scheduling escalations.
- Review unresolved coordination issues.
- Monitor visit activity and outcomes.

**Operations Coordinator**

- Support record updates and administrative coordination where required.

---

## 6. Process Inputs and Outputs

### 6.1 Inputs

| Input ID | Input | Source |
|---|---|---|
| SVM-IN-001 | Customer reference | Customer Management |
| SVM-IN-002 | Customer contact information | Customer Management |
| SVM-IN-003 | Property reference | Property Acquisition and Management |
| SVM-IN-004 | Customer interest or visit request | Property Search and Matching |
| SVM-IN-005 | Property details | Property Acquisition and Management |
| SVM-IN-006 | Property availability status | Property Acquisition and Management |
| SVM-IN-007 | Customer preferred visit date and time | Buyer / Tenant |
| SVM-IN-008 | Agent availability | Agent Assignment and Coordination |
| SVM-IN-009 | Property access information | Property Owner / Representative |
| SVM-IN-010 | Previous communication history | Follow-up Management |
| SVM-IN-011 | Special visit instructions | Property Owner / Agent |
| SVM-IN-012 | Existing visit history | Previous site visit records |

### 6.2 Outputs

| Output ID | Output | Recipient / Destination |
|---|---|---|
| SVM-OUT-001 | Registered site visit request | Agent / Internal Records |
| SVM-OUT-002 | Proposed visit schedule | Customer / Property Owner |
| SVM-OUT-003 | Confirmed visit schedule | Customer / Agent / Property Owner |
| SVM-OUT-004 | Visit confirmation communication | Customer and relevant participants |
| SVM-OUT-005 | Visit attendance record | Internal Records |
| SVM-OUT-006 | Visit execution status | Internal Records |
| SVM-OUT-007 | Customer feedback | Agent |
| SVM-OUT-008 | Visit outcome | Agent / Sales Manager |
| SVM-OUT-009 | Rescheduling or cancellation record | Internal Records |
| SVM-OUT-010 | Follow-up action | Follow-up Management |
| SVM-OUT-011 | Negotiation handoff | Negotiation Management |
| SVM-OUT-012 | Revised property search request | Property Search and Matching |

---

## 7. Detailed AS-IS Process Workflow

### Stage 1: Receive Site Visit Request

The process begins when a buyer or tenant expresses interest in physically inspecting a recommended property.

The request may originate from a property recommendation or a direct discussion between the customer and agent.

The agent identifies:

- The customer.
- The selected property.
- The relevant recommendation or search context.
- The customer's intention to inspect the property.

If the customer or property reference cannot be identified, clarification is required before the request can be coordinated.

**Expected output:** Identified customer and property visit request.

### Stage 2: Register Site Visit Request

The agent records the site visit request using the available business record-keeping method.

Potential information includes:

- Customer reference.
- Property reference.
- Assigned agent.
- Visit request date.
- Preferred visit date and time.
- Customer contact information.
- Special requirements.
- Relevant remarks.

If the request relates to an existing visit record, the agent should review the previous visit details before creating another record.

**Expected output:** Site visit request record.

### Stage 3: Collect Customer Availability

The agent communicates with the customer to understand suitable visit dates and times.

The agent may collect:

- Preferred visit date.
- Preferred time slot.
- Alternative dates.
- Number of expected attendees, where relevant.
- Special access or coordination requirements.

If the customer's preferred schedule is not available, alternative options may be discussed.

**Expected output:** Customer availability preferences.

### Stage 4: Coordinate with Property Owner or Representative

The agent contacts the property owner or authorized representative to confirm whether the property can be inspected.

The agent may need to verify:

- Property availability for inspection.
- Suitable date and time.
- Access arrangements.
- Person responsible for opening or providing access.
- Any restrictions on the visit.
- Any updated property condition or availability information.

If the owner or representative cannot accommodate the proposed time, alternative slots may be requested.

**Expected output:** Property access availability information.

### Stage 5: Identify a Mutually Suitable Schedule

The agent compares customer, property and agent availability.

A mutually suitable schedule is identified where all essential participants can accommodate the visit.

If no suitable slot is available, the agent may:

- Request alternative customer availability.
- Request alternative property access slots.
- Discuss another date.
- Escalate unresolved scheduling issues.

**Expected output:** Proposed mutually suitable visit schedule.

### Stage 6: Confirm Site Visit

Once the schedule is agreed, the agent confirms the visit details with the relevant participants.

The confirmation may include:

- Customer name.
- Property reference and location.
- Visit date and time.
- Agent contact details.
- Access instructions.
- Meeting point.
- Relevant restrictions or instructions.

The agent records the confirmation and updates the visit status.

**Expected output:** Confirmed site visit.

### Stage 7: Communicate Visit Details and Reminders

The agent communicates the confirmed schedule to the customer and relevant participants.

A reminder may be sent before the scheduled visit.

The exact reminder method and timing require validation.

If any participant communicates a schedule change, the agent reassesses the visit arrangement.

**Expected output:** Participants informed of visit details.

### Stage 8: Manage Pre-Visit Changes

Before the visit, one or more participants may request a change.

Possible scenarios include:

- Customer requests rescheduling.
- Owner becomes unavailable.
- Property access is restricted.
- Agent becomes unavailable.
- Property is no longer available for inspection.
- Customer cancels the request.

The agent reviews the reason and determines whether the visit can be rescheduled or must be cancelled.

Where rescheduling is possible, the workflow returns to schedule coordination.

**Expected output:** Updated visit schedule or cancellation record.

### Stage 9: Conduct Site Visit

At the scheduled time, the customer and agent attend the property inspection, subject to the agreed access arrangement.

The agent may:

- Coordinate arrival.
- Facilitate property access.
- Present relevant property information.
- Address customer questions.
- Record relevant observations.
- Confirm whether the customer wishes to proceed with further action.

The exact responsibilities during a physical inspection require stakeholder validation.

**Expected output:** Visit execution information.

### Stage 10: Record Attendance and Visit Status

After the scheduled visit, the agent records whether the visit was completed.

Possible outcomes include:

- Completed.
- Customer did not attend.
- Owner or representative unavailable.
- Agent unavailable.
- Property access unavailable.
- Cancelled.
- Rescheduled.

The agent records relevant reasons and remarks.

**Expected output:** Visit status and attendance record.

### Stage 11: Capture Customer Feedback

The agent requests feedback from the customer following the visit.

Feedback may include:

- Property meets expectations.
- Property partially meets expectations.
- Property does not meet expectations.
- Price is not acceptable.
- Location is unsuitable.
- Property configuration is unsuitable.
- Property condition is unsuitable.
- Customer requires additional information.
- Customer wants another visit.
- Customer wishes to proceed with negotiation.

The agent records feedback against the relevant site visit and property.

**Expected output:** Recorded customer feedback.

### Stage 12: Determine Next Action

The agent determines the next step based on the visit outcome and customer feedback.

| Customer Feedback / Visit Outcome | Potential Next Action |
|---|---|
| Customer is interested | Initiate Negotiation Management where appropriate |
| Customer wants another visit | Create or update a subsequent visit request |
| Customer rejects the property | Return to Property Search and Matching |
| Customer needs more information | Initiate appropriate follow-up |
| Customer did not attend | Contact customer and determine whether to reschedule |
| Property access was unavailable | Coordinate another visit slot |
| Customer suspends interest | Record pending or on-hold outcome |
| Customer withdraws interest | Record the outcome and update related process records |

### Stage 13: Close or Continue Visit Activity

The agent updates the site visit record with its outcome and next action.

The site visit activity may be closed while the overall customer requirement continues through another property search or negotiation cycle.

**Expected output:** Updated visit history and appropriate process handoff.

---

## 8. Decision Gateway Analysis

| Gateway ID | Decision Point | Positive Path | Alternate Path |
|---|---|---|---|
| SVM-DEC-001 | Is customer and property information available? | Register visit request | Request clarification |
| SVM-DEC-002 | Has the customer provided visit preferences? | Coordinate schedule | Request availability |
| SVM-DEC-003 | Is property access available? | Continue scheduling | Request alternative slot |
| SVM-DEC-004 | Is a mutually suitable schedule available? | Confirm visit | Rework schedule or escalate |
| SVM-DEC-005 | Has the visit been confirmed? | Communicate visit details | Keep pending and follow up |
| SVM-DEC-006 | Has any pre-visit change occurred? | Reassess schedule | Continue with confirmed schedule |
| SVM-DEC-007 | Was the visit completed? | Capture feedback | Record cancellation or non-attendance outcome |
| SVM-DEC-008 | Is customer interested after the visit? | Determine next action | Record rejection and search alternatives |
| SVM-DEC-009 | Does the customer request another visit? | Initiate another visit cycle | Continue to another process |
| SVM-DEC-010 | Should the visit activity be closed? | Close visit record | Retain pending or rescheduled status |

---

## 9. Proposed Site Visit Status Model

The following status model is proposed for analysis and validation.

| Status ID | Status | Description |
|---|---|---|
| SVM-STS-001 | Visit Requested | Customer has requested a property inspection |
| SVM-STS-002 | Request Registered | Site visit request has been recorded |
| SVM-STS-003 | Awaiting Customer Availability | Customer schedule is pending |
| SVM-STS-004 | Awaiting Property Confirmation | Owner or representative confirmation is pending |
| SVM-STS-005 | Scheduling in Progress | Suitable visit time is being coordinated |
| SVM-STS-006 | Visit Confirmed | Schedule has been agreed and confirmed |
| SVM-STS-007 | Reminder Sent | Visit reminder has been communicated |
| SVM-STS-008 | Rescheduling Required | Existing schedule needs revision |
| SVM-STS-009 | Visit in Progress | Scheduled inspection is underway |
| SVM-STS-010 | Visit Completed | Inspection was completed |
| SVM-STS-011 | Customer Did Not Attend | Customer did not attend |
| SVM-STS-012 | Access Unavailable | Property access could not be provided |
| SVM-STS-013 | Visit Cancelled | Visit was cancelled |
| SVM-STS-014 | Awaiting Customer Feedback | Visit completed but feedback is pending |
| SVM-STS-015 | Outcome Recorded | Customer feedback and next action are recorded |
| SVM-STS-016 | Visit Closed | Visit activity has been closed |

### 9.1 Status Governance Considerations

- Visit status and customer opportunity status should be maintained separately.
- A customer may have multiple visits for different properties.
- A property may have multiple visit requests from different customers.
- A cancelled visit should retain its reason and history.
- A completed visit should have a recorded outcome where required.
- A rescheduled visit should preserve the previous schedule history.
- Closing a visit should not automatically close the related customer requirement.

---

## 10. Proposed Business Rules

| Rule ID | Business Rule | Rationale |
|---|---|---|
| SVM-BR-001 | A site visit should be associated with an identifiable customer and property. | Maintain traceability |
| SVM-BR-002 | A visit request should have a responsible agent or owner. | Establish accountability |
| SVM-BR-003 | Customer availability should be obtained before confirming the schedule. | Reduce scheduling conflicts |
| SVM-BR-004 | Property access availability should be confirmed before communicating a confirmed visit. | Avoid failed visits |
| SVM-BR-005 | Visit date and time should be recorded. | Maintain scheduling information |
| SVM-BR-006 | Relevant visit instructions should be communicated to participants. | Improve coordination |
| SVM-BR-007 | A change to a confirmed visit should be recorded. | Maintain visit history |
| SVM-BR-008 | A cancelled visit should have a recorded cancellation reason where available. | Support reporting |
| SVM-BR-009 | A completed visit should have an execution status. | Maintain operational visibility |
| SVM-BR-010 | Customer feedback should be associated with the relevant property and visit. | Maintain feedback traceability |
| SVM-BR-011 | A customer requesting another inspection should initiate another visit cycle. | Support repeat visits |
| SVM-BR-012 | A visit outcome indicating customer interest may initiate negotiation activities. | Support downstream progression |
| SVM-BR-013 | A rejected property may be returned to Property Search and Matching. | Support alternative recommendations |
| SVM-BR-014 | A site visit record should remain distinguishable from the overall customer opportunity. | Avoid incorrect lifecycle closure |
| SVM-BR-015 | Site visit history should remain available for relevant operational reporting. | Support management visibility |

All rules are proposed and require stakeholder validation.

---

## 11. Data and Information Requirements

### 11.1 Site Visit Request Data

| Data ID | Attribute | Description |
|---|---|---|
| SVM-D-001 | Site Visit Reference | Unique visit identifier |
| SVM-D-002 | Customer Reference | Associated customer identifier |
| SVM-D-003 | Customer Name | Buyer or tenant name |
| SVM-D-004 | Customer Contact | Contact information |
| SVM-D-005 | Property Reference | Associated property identifier |
| SVM-D-006 | Property Location | Property address or locality |
| SVM-D-007 | Requirement Reference | Associated customer property requirement |
| SVM-D-008 | Recommendation Reference | Related property recommendation, where applicable |
| SVM-D-009 | Visit Request Date | Date the request was received |
| SVM-D-010 | Request Source | Source of the visit request |
| SVM-D-011 | Assigned Agent | Agent responsible for coordination |
| SVM-D-012 | Visit Purpose | Purchase or rental inspection |
| SVM-D-013 | Visit Status | Current visit lifecycle status |

### 11.2 Scheduling and Coordination Data

| Data ID | Attribute | Description |
|---|---|---|
| SVM-D-014 | Customer Preferred Date | Customer's preferred visit date |
| SVM-D-015 | Customer Preferred Time | Customer's preferred visit time |
| SVM-D-016 | Alternative Visit Date | Alternative date, where applicable |
| SVM-D-017 | Property Access Confirmation | Confirmation from owner or representative |
| SVM-D-018 | Property Representative | Person responsible for property access |
| SVM-D-019 | Agent Availability | Agent's availability |
| SVM-D-020 | Confirmed Visit Date | Agreed visit date |
| SVM-D-021 | Confirmed Visit Time | Agreed visit time |
| SVM-D-022 | Meeting Point | Agreed meeting location |
| SVM-D-023 | Access Instructions | Instructions for accessing the property |
| SVM-D-024 | Special Visit Instructions | Additional requirements |
| SVM-D-025 | Confirmation Date | Date the visit was confirmed |
| SVM-D-026 | Reminder Date | Date a reminder was communicated |
| SVM-D-027 | Confirmation Communication Channel | Method used to communicate the confirmation |

### 11.3 Execution and Outcome Data

| Data ID | Attribute | Description |
|---|---|---|
| SVM-D-028 | Actual Visit Date | Date the visit occurred |
| SVM-D-029 | Actual Visit Start Time | Actual start time, if recorded |
| SVM-D-030 | Actual Visit End Time | Actual end time, if recorded |
| SVM-D-031 | Customer Attendance | Customer attendance outcome |
| SVM-D-032 | Agent Attendance | Agent attendance outcome |
| SVM-D-033 | Property Access Outcome | Whether access was provided |
| SVM-D-034 | Visit Execution Status | Completed, cancelled or other outcome |
| SVM-D-035 | Cancellation Reason | Reason for cancellation |
| SVM-D-036 | Rescheduling Reason | Reason for rescheduling |
| SVM-D-037 | Customer Feedback | Feedback after inspection |
| SVM-D-038 | Property Suitability Feedback | Customer's view of suitability |
| SVM-D-039 | Interest Level | Customer's stated interest |
| SVM-D-040 | Next Action | Subsequent activity |
| SVM-D-041 | Follow-up Reference | Related follow-up activity |
| SVM-D-042 | Negotiation Reference | Related negotiation activity |
| SVM-D-043 | Next Visit Reference | Related subsequent visit |
| SVM-D-044 | Visit Remarks | Additional notes |
| SVM-D-045 | Last Updated Date | Most recent record update |

These attributes describe information requirements for analysis. They do not represent a finalized database design.

---

## 12. Exception and Alternate Scenario Analysis

| Exception ID | Scenario | Potential Process Response |
|---|---|---|
| SVM-EX-001 | Customer does not provide availability | Keep request pending and follow up |
| SVM-EX-002 | Property owner is unavailable | Request alternative access slots |
| SVM-EX-003 | Agent is unavailable | Assess reassignment or alternative scheduling |
| SVM-EX-004 | No mutually suitable schedule exists | Rework schedule or escalate |
| SVM-EX-005 | Property becomes unavailable before the visit | Inform customer and reconsider the visit |
| SVM-EX-006 | Customer requests rescheduling | Record change and coordinate a new schedule |
| SVM-EX-007 | Owner requests rescheduling | Communicate change and obtain customer agreement |
| SVM-EX-008 | Customer cancels the visit | Record cancellation and reason |
| SVM-EX-009 | Customer does not attend | Record non-attendance and determine follow-up |
| SVM-EX-010 | Agent does not attend | Escalate and assess rescheduling |
| SVM-EX-011 | Property access cannot be provided | Record access failure and coordinate an alternative |
| SVM-EX-012 | Customer arrives late | Coordinate with relevant participants |
| SVM-EX-013 | Property information differs from recommendation | Clarify discrepancy and record feedback |
| SVM-EX-014 | Customer requests another inspection | Initiate another visit request |
| SVM-EX-015 | Customer rejects the property after inspection | Record feedback and return to matching |
| SVM-EX-016 | Customer wants to negotiate | Initiate Negotiation Management |
| SVM-EX-017 | Property owner changes visit restrictions | Reconfirm the schedule and access conditions |
| SVM-EX-018 | Visit outcome is not recorded | Follow up with the responsible agent |

---

## 13. Potential Process Observations

The following observations are preliminary hypotheses requiring validation.

| Observation ID | Potential Observation | Possible Business Impact |
|---|---|---|
| SVM-OBS-001 | Visit requests may be received through different channels | Inconsistent request tracking |
| SVM-OBS-002 | Customer and property availability may require repeated coordination | Increased scheduling effort |
| SVM-OBS-003 | Visit confirmations may not be centrally traceable | Uncertainty about visit status |
| SVM-OBS-004 | Property access arrangements may be communicated informally | Risk of failed visits |
| SVM-OBS-005 | Rescheduling and cancellation history may not be consistently retained | Reduced process visibility |
| SVM-OBS-006 | Visit attendance may not be systematically recorded | Incomplete reporting |
| SVM-OBS-007 | Customer feedback may be recorded inconsistently | Limited understanding of property suitability |
| SVM-OBS-008 | Visit outcomes may not be linked to subsequent actions | Delayed customer progression |
| SVM-OBS-009 | Multiple visits may not be clearly associated with a single customer requirement | Difficulties tracking customer journey |
| SVM-OBS-010 | Property changes may not be communicated before a scheduled visit | Customer dissatisfaction |
| SVM-OBS-011 | No-show and failed-access cases may not have consistent handling | Repeated coordination effort |
| SVM-OBS-012 | Management may have limited visibility into visit completion and outcomes | Reduced operational oversight |

These observations are not verified deficiencies.

---

## 14. Preliminary Root Cause Analysis

| Root Cause ID | Potential Root Cause | Category | Related Observation |
|---|---|---|---|
| SVM-RCA-001 | No standardized site visit request capture method | Process | SVM-OBS-001 |
| SVM-RCA-002 | Multiple participants have independent availability constraints | People / Process | SVM-OBS-002 |
| SVM-RCA-003 | Visit confirmations may be distributed across communication channels | Data / Technology | SVM-OBS-003 |
| SVM-RCA-004 | Property access responsibilities may not be clearly defined | People / Process | SVM-OBS-004 |
| SVM-RCA-005 | No consistent change history may be maintained | Data / Process | SVM-OBS-005 |
| SVM-RCA-006 | Visit outcome recording may not be standardized | Process / Measurement | SVM-OBS-006 |
| SVM-RCA-007 | Feedback may not be associated with visit records | Data | SVM-OBS-007 |
| SVM-RCA-008 | Subsequent actions may not be systematically linked to visit outcomes | Process | SVM-OBS-008 |

These are preliminary hypotheses for investigation, not confirmed root causes.

---

## 15. Potential Business Impacts

| Impact ID | Potential Impact | Business Area |
|---|---|---|
| SVM-IMP-001 | Increased effort in coordinating visits | Operational Efficiency |
| SVM-IMP-002 | Missed or delayed property inspections | Customer Experience |
| SVM-IMP-003 | Repeated scheduling communication | Agent Productivity |
| SVM-IMP-004 | Failed visits due to access issues | Operational Efficiency |
| SVM-IMP-005 | Limited visibility into visit outcomes | Management Oversight |
| SVM-IMP-006 | Delayed progression to negotiation | Sales Performance |
| SVM-IMP-007 | Incomplete customer feedback history | Customer Experience |
| SVM-IMP-008 | Difficulty identifying frequent cancellation or no-show patterns | Management Reporting |
| SVM-IMP-009 | Inconsistent customer follow-up after inspection | Customer Relationship Management |
| SVM-IMP-010 | Reduced ability to measure site visit effectiveness | Business Intelligence |

No quantified financial or operational loss is asserted.

---

## 16. Proposed Process Controls

| Control ID | Control Description | Control Objective |
|---|---|---|
| SVM-CTRL-001 | Unique site visit reference | Maintain visit traceability |
| SVM-CTRL-002 | Customer and property association check | Ensure correct visit context |
| SVM-CTRL-003 | Customer availability capture | Reduce scheduling conflicts |
| SVM-CTRL-004 | Property access confirmation | Reduce failed visits |
| SVM-CTRL-005 | Agent availability confirmation | Ensure assigned agent can attend |
| SVM-CTRL-006 | Confirmed schedule recording | Improve visit visibility |
| SVM-CTRL-007 | Visit reminder communication | Reduce missed visits |
| SVM-CTRL-008 | Rescheduling and cancellation history | Maintain change traceability |
| SVM-CTRL-009 | Attendance recording | Improve operational reporting |
| SVM-CTRL-010 | Customer feedback recording | Improve downstream decisions |
| SVM-CTRL-011 | Next-action assignment | Ensure visit outcomes are acted upon |
| SVM-CTRL-012 | Visit closure review | Improve record completeness |

These controls are proposed for To-Be evaluation and are not confirmed existing controls.

---

## 17. Process Performance Measures and KPIs

The following KPIs are proposed to assess Site Visit Management performance.

Baselines and targets remain TBD until reliable operational data is available.

| KPI ID | KPI Name | Measurement Formula | Purpose |
|---|---|---|---|
| SVM-KPI-001 | Site Visit Request Registration Rate | Registered visit requests / Total visit requests received × 100 | Measure request tracking |
| SVM-KPI-002 | Visit Scheduling Time | Visit confirmation timestamp − Request registration timestamp | Measure scheduling turnaround |
| SVM-KPI-003 | Visit Confirmation Rate | Confirmed visits / Total visit requests × 100 | Measure scheduling completion |
| SVM-KPI-004 | Property Access Confirmation Rate | Visits with recorded access confirmation / Visits requiring access confirmation × 100 | Measure access readiness |
| SVM-KPI-005 | Visit Completion Rate | Completed visits / Confirmed visits × 100 | Measure visit execution |
| SVM-KPI-006 | Visit Cancellation Rate | Cancelled visits / Confirmed visits × 100 | Monitor cancellations |
| SVM-KPI-007 | Customer No-Show Rate | Visits where customer did not attend / Confirmed visits × 100 | Monitor customer attendance |
| SVM-KPI-008 | Rescheduling Rate | Rescheduled visits / Confirmed visits × 100 | Monitor schedule changes |
| SVM-KPI-009 | Visit Outcome Recording Rate | Visits with recorded outcomes / Completed visits × 100 | Measure outcome documentation |
| SVM-KPI-010 | Customer Feedback Recording Rate | Completed visits with recorded customer feedback / Completed visits × 100 | Measure feedback capture |
| SVM-KPI-011 | Visit-to-Negotiation Progression Rate | Visits progressing to negotiation / Completed visits × 100 | Measure downstream progression |
| SVM-KPI-012 | Visit-to-Alternative-Search Rate | Visits resulting in renewed property search / Completed visits × 100 | Understand property suitability |
| SVM-KPI-013 | Average Visits per Customer Requirement | Total visits / Distinct requirements with visits | Understand visit volume |
| SVM-KPI-014 | Post-Visit Action Assignment Rate | Visits with an assigned next action / Completed visits × 100 | Measure action traceability |

### 17.1 KPI Measurement Considerations

- Confirmed visits should be distinguished from requested visits.
- Cancellation reasons should be recorded where possible.
- Customer no-show and owner access failure should be measured separately.
- Multiple visits for the same property and customer should remain distinguishable.
- Negotiation progression should use linked process records.
- KPI targets must not be assumed without a validated baseline.

---

## 18. Process Dependencies and Handoffs

### 18.1 Upstream Dependencies

| Dependency ID | Upstream Process | Required Information |
|---|---|---|
| SVM-DEP-001 | PG-003 – Customer Management | Customer profile and contact information |
| SVM-DEP-002 | PG-005 – Lead and Opportunity Management | Customer opportunity context |
| SVM-DEP-003 | PG-006 – Agent Assignment and Coordination | Assigned agent |
| SVM-DEP-004 | PG-007 – Follow-up Management | Relevant communication history |
| SVM-DEP-005 | PG-001 – Property Acquisition and Management | Property information and availability |
| SVM-DEP-006 | PG-008 – Property Search and Matching | Customer interest and selected property |
| SVM-DEP-007 | PG-002 – Property Owner and Seller Management | Owner or representative contact information |

### 18.2 Downstream Dependencies

| Dependency ID | Downstream Process | Information Handoff |
|---|---|---|
| SVM-DEP-008 | PG-007 – Follow-up Management | Pending customer feedback or next action |
| SVM-DEP-009 | PG-008 – Property Search and Matching | Rejected property and revised search requirement |
| SVM-DEP-010 | PG-010 – Negotiation Management | Customer interest and property visit outcome |
| SVM-DEP-011 | PG-005 – Lead and Opportunity Management | Updated opportunity progression information |
| SVM-DEP-012 | PG-012 – Management Reporting | Visit schedule, completion and outcome information |

### 18.3 Handoff Information Requirements

A site visit handoff to Negotiation Management may include:

- Customer reference.
- Property reference.
- Site visit reference.
- Visit completion status.
- Customer feedback.
- Interest confirmation.
- Relevant remarks.
- Next action.
- Assigned agent.

A handoff back to Property Search and Matching may include:

- Customer reference.
- Visited property reference.
- Rejection reason.
- Revised requirement or preferences.
- Alternative property search request.

---

## 19. Risks and Constraints

### 19.1 Process Risks

| Risk ID | Risk Description | Potential Impact |
|---|---|---|
| SVM-RSK-001 | Property access is not confirmed before the visit | Failed visit |
| SVM-RSK-002 | Customer availability is incorrectly recorded | Scheduling conflict |
| SVM-RSK-003 | Agent is unavailable at the agreed time | Visit disruption |
| SVM-RSK-004 | Schedule changes are not communicated | Customer dissatisfaction |
| SVM-RSK-005 | Visit attendance is not recorded | Incomplete reporting |
| SVM-RSK-006 | Customer feedback is not captured | Poor follow-up decisions |
| SVM-RSK-007 | Visit outcomes are not linked to downstream activities | Delayed progression |
| SVM-RSK-008 | Multiple visits are not correctly associated with customer requirements | Incomplete customer journey history |
| SVM-RSK-009 | Property availability changes before inspection | Failed or unsuitable visit |
| SVM-RSK-010 | Cancellation and no-show patterns are not monitored | Repeated operational inefficiencies |

### 19.2 Constraints

| Constraint ID | Constraint Description |
|---|---|
| SVM-CON-001 | Visit scheduling depends on customer availability. |
| SVM-CON-002 | Property access depends on owner or authorized representative availability. |
| SVM-CON-003 | Agent availability may constrain visit scheduling. |
| SVM-CON-004 | Property access arrangements may vary by property. |
| SVM-CON-005 | Property availability may change before the visit. |
| SVM-CON-006 | The actual scheduling and communication tools are not confirmed. |
| SVM-CON-007 | The process
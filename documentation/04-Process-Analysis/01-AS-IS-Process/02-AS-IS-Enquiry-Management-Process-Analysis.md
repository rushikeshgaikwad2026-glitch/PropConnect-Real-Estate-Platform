# Detailed AS-IS Process Analysis – Enquiry Management

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Project Location | Kharadi, Pune, Maharashtra, India |
| Document Title | Detailed AS-IS Process Analysis – Enquiry Management |
| Document ID | PC-PA-003 |
| Document Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Document Owner | Business Analysis Function |
| Process Group | PG-004 – Enquiry Management |
| Process IDs | PR-013 to PR-016 |
| Related SIPOC | SIPOC-004 |
| Related Documents | PC-PA-001, PC-PA-002, PC-PI-002, PC-PI-003, PC-PI-004, PC-PI-005, PC-BAP-001, PC-BAP-004 |
| Classification | Simulated Portfolio Case Study |

---

## 1. Introduction

### 1.1 Purpose

The purpose of this document is to perform a detailed analysis of the Enquiry Management business process within the proposed PropConnect platform initiative.

Enquiry Management represents an important operational capability within a real estate consultancy because it provides the initial point of structured interaction between prospective customers and the organization.

The process analysis examines how an enquiry may enter the organization, how customer information is identified or captured, how the enquiry is classified, how it may be assigned to an appropriate agent, and how its progress is monitored.

This document establishes a structured process reference that can subsequently be used for:

- Understanding the proposed current-state operational workflow.
- Identifying process participants and their responsibilities.
- Identifying process activities, decision points, and handoffs.
- Examining information requirements and potential data-quality concerns.
- Identifying exceptions and alternative process paths.
- Evaluating potential operational controls.
- Identifying candidate process gaps and improvement opportunities.
- Supporting the preparation of an AS-IS BPMN process diagram.
- Establishing a foundation for subsequent TO-BE process design.

**Important classification:** This is a simulated case study. No actual observation, interview, system walkthrough, or stakeholder confirmation has been conducted with Vaishnavi Realty. The process described is a hypothetical reference workflow developed from the assumed business context and must not be interpreted as a verified description of the organization's actual operations.

### 1.2 Background

The initial project analysis identified a business need to improve the handling of property-related enquiries through a centralized digital platform.

Within the hypothetical business scenario, prospective buyers, tenants, and property owners may contact the consultancy to request information, express interest in a property, communicate property requirements, or explore potential real estate services.

If these interactions are managed through disconnected communication channels and informal tracking mechanisms, the organization may face challenges in maintaining enquiry visibility, identifying ownership, coordinating responses, and monitoring enquiry outcomes.

The proposed PropConnect initiative therefore considers Enquiry Management as a key operational process requiring detailed analysis.

### 1.3 Business Analysis Context

This analysis is based on the following project artifacts:

| Reference | Document | Relevance |
|---|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework | Establishes process groups, process IDs, and analysis standards. |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment | Establishes the enquiry process boundary, suppliers, inputs, outputs, and customers. |
| PC-PI-002 | Business Problem Analysis and Statement | Establishes the hypothetical business problem context. |
| PC-PI-003 | Business Objectives and Success Measures | Establishes relevant business objectives and candidate measures. |
| PC-PI-004 | Stakeholder Identification and Analysis | Establishes proposed stakeholder roles. |
| PC-PI-005 | Project Scope Statement | Establishes the preliminary functional and operational scope. |
| PC-BAP-004 | Requirements Elicitation Plan | Establishes the proposed approach for validating process information. |

### 1.4 Analysis Objectives

The specific objectives of this process analysis are:

1. Establish the boundaries of the Enquiry Management process.
2. Identify the proposed activities involved in receiving and handling enquiries.
3. Identify operational participants and their potential responsibilities.
4. Examine how customer and enquiry information may be captured and maintained.
5. Identify decision points affecting enquiry progression.
6. Examine assignment and ownership considerations.
7. Identify exception scenarios that may interrupt normal processing.
8. Establish provisional business rules and information requirements.
9. Identify potential operational risks and control requirements.
10. Establish candidate process performance indicators.
11. Prepare the analytical foundation for the AS-IS BPMN diagram.

---

## 2. Process Identification and Classification

### 2.1 Process Hierarchy

| Level | Reference | Process Name |
|---|---|---|
| Process Group | PG-004 | Enquiry Management |
| Process | PR-013 | Enquiry Receipt and Registration |
| Process | PR-014 | Enquiry Classification and Validation |
| Process | PR-015 | Enquiry Assignment and Acknowledgement |
| Process | PR-016 | Enquiry Monitoring and Disposition |

### 2.2 Process Description

The Enquiry Management process covers the receipt, registration, validation, classification, assignment, acknowledgement, and monitoring of enquiries received by the real estate consultancy.

The process is intended to ensure that an incoming enquiry is identifiable, contains sufficient information for further action, has an appropriate ownership or disposition, and can be monitored until it is transferred to the next relevant business process or closed.

### 2.3 Process Classification

| Attribute | Description |
|---|---|
| Process Category | Core Business Process |
| Process Group | Enquiry Management |
| Process Nature | Customer-facing and operational |
| Process Trigger | Receipt of a new property-related or service-related enquiry |
| Primary Business Function | Sales and Customer Engagement |
| Supporting Functions | Operations Coordination and Management |
| Process Frequency | Event-driven; volume not established |
| Process Complexity | Medium – preliminary assessment |
| Process Priority | High – proposed analysis priority |
| Process Orientation | Customer enquiry lifecycle |
| Process Outcome | Registered and appropriately routed enquiry with a recorded disposition |

### 2.4 Related Process Dependencies

| Process Reference | Process Name | Relationship |
|---|---|---|
| PR-003 to PR-004 | Customer Information Management | Existing customer identification and customer record creation. |
| PR-001 to PR-004 | Property Information Management | Property identification and reference linking. |
| PR-017 to PR-020 | Lead and Opportunity Management | Potential conversion of qualified enquiries into leads or opportunities. |
| PR-021 to PR-024 | Agent Assignment and Coordination | Assignment and ownership coordination. |
| PR-025 to PR-028 | Follow-up Management | Subsequent customer communication and follow-up activities. |
| PR-029 to PR-032 | Property Search and Matching | Property requirement matching and recommendations. |
| PR-041 to PR-044 | Management Reporting | Operational monitoring and management reporting. |

The above relationships are based on the proposed process inventory and require validation against actual operational responsibilities and handoffs.

---

## 3. Process Scope and Boundaries

### 3.1 Process Scope

The analysis covers the following activities:

- Receiving an incoming enquiry.
- Identifying the enquiry source and type.
- Identifying whether the customer already exists.
- Capturing or referencing customer information.
- Recording enquiry-specific information.
- Linking the enquiry to a property, where applicable.
- Checking the completeness of the captured information.
- Identifying potential duplicate enquiries.
- Classifying the enquiry.
- Determining the appropriate assignment route.
- Assigning an enquiry to an authorized agent or responsible person.
- Communicating acknowledgement or assignment information.
- Monitoring enquiry status and ownership.
- Determining the appropriate next process or final disposition.

### 3.2 In-Scope Activities

| Activity ID | Activity | Description |
|---|---|---|
| ENQ-ACT-001 | Enquiry Receipt | Receive an enquiry through a potential business communication channel. |
| ENQ-ACT-002 | Source Identification | Identify and record the channel through which the enquiry originated. |
| ENQ-ACT-003 | Enquiry Type Identification | Determine whether the enquiry relates to buying, renting, selling, or another service. |
| ENQ-ACT-004 | Customer Identification | Search for an existing customer record or identify the need for a new record. |
| ENQ-ACT-005 | Customer Information Capture | Capture relevant customer contact and identification information. |
| ENQ-ACT-006 | Enquiry Registration | Create a distinct enquiry record. |
| ENQ-ACT-007 | Property Reference Identification | Identify and link a property when the enquiry concerns a specific listing. |
| ENQ-ACT-008 | Requirement Capture | Record property requirements when no specific property has been identified. |
| ENQ-ACT-009 | Information Validation | Check whether sufficient information is available for further processing. |
| ENQ-ACT-010 | Duplicate Assessment | Check whether the enquiry may already exist. |
| ENQ-ACT-011 | Enquiry Classification | Categorize the enquiry for operational handling. |
| ENQ-ACT-012 | Assignment Assessment | Determine the appropriate person or team for handling the enquiry. |
| ENQ-ACT-013 | Enquiry Assignment | Assign the enquiry to an authorized responsible person. |
| ENQ-ACT-014 | Acknowledgement | Communicate receipt or assignment information, where applicable. |
| ENQ-ACT-015 | Status Maintenance | Maintain the current enquiry status. |
| ENQ-ACT-016 | Enquiry Monitoring | Monitor ownership, pending actions, and progression. |
| ENQ-ACT-017 | Enquiry Disposition | Transfer, hold, close, or otherwise disposition the enquiry according to applicable rules. |

### 3.3 Out-of-Scope Activities

The following activities are not examined in detail in this document:

- Full lead qualification and opportunity management.
- Detailed customer relationship management.
- Detailed agent task and follow-up execution.
- Property matching algorithms and recommendation logic.
- Site visit scheduling and execution.
- Negotiation and transaction management.
- Financial settlement and commission processing.
- Customer marketing campaign management.
- External marketplace integration.

These processes may receive an enquiry as an input or provide information to the Enquiry Management process, but they are analyzed separately.

### 3.4 Process Start and End Boundaries

**Process Start:**

The process begins when the consultancy receives a new enquiry from a prospective customer, existing customer, property owner, or other relevant source.

**Process End:**

The process ends when the enquiry has been assigned and appropriately handed over to the next business process, placed into an approved holding state, or closed with a recorded disposition.

An enquiry converted into a lead is considered to have completed the enquiry-level processing stage and moved into the Lead and Opportunity Management process.

---

## 4. Process Participants and Responsibilities

### 4.1 Identified Participants

The following stakeholder roles are considered potential operational participants within the proposed workflow.

| Stakeholder ID | Role | Proposed Process Responsibility |
|---|---|---|
| STK-002 | Sales Manager | Oversees enquiry allocation, reviews pending enquiries, and resolves assignment-related issues. |
| STK-003 | Real Estate Agent | Receives assigned enquiries and performs initial customer engagement or subsequent handling. |
| STK-004 | Operations Coordinator | May support enquiry registration, information verification, record maintenance, and operational coordination. |
| STK-010 | Property Owner/Seller | May initiate an owner-side enquiry relating to a property or consultancy service. |
| STK-011 | Buyer | May submit an enquiry regarding property purchase requirements or a specific property. |
| STK-012 | Tenant | May submit an enquiry regarding rental requirements or a specific rental property. |

**Analyst responsibility:** STK-005, Business Analyst, is responsible for analyzing and documenting the process. The Business Analyst is not treated as an operational participant in the business workflow.

### 4.2 Proposed Responsibility Matrix

| Activity | Sales Manager | Real Estate Agent | Operations Coordinator | Buyer/Tenant/Owner |
|---|---|---|---|---|
| Submit enquiry | I | I | I | R |
| Receive enquiry | A/C | R | R | I |
| Register enquiry | A/C | R | R | I |
| Identify customer | C | R | R | C |
| Capture missing information | C | R | R | R |
| Validate enquiry information | A/C | R | R | C |
| Assess duplicate enquiry | A/C | C | R | I |
| Determine assignment | A/R | C | C | I |
| Accept or handle assigned enquiry | C | R | I | C |
| Monitor assignment | A/R | C | R | I |
| Record enquiry disposition | A/C | R | R | I |

**Legend:** R – Responsible; A – Accountable; C – Consulted; I – Informed.

This matrix is a proposed responsibility model and is not a confirmed organizational RACI.

---

## 5. AS-IS Reference Workflow

### 5.1 Workflow Overview

The hypothetical reference workflow describes how an enquiry may move through the consultancy's operations.

The process is structured into the following stages:

1. Enquiry initiation and receipt.
2. Source and enquiry-type identification.
3. Customer identification.
4. Enquiry information capture.
5. Property reference or requirement identification.
6. Information completeness assessment.
7. Duplicate assessment.
8. Enquiry classification.
9. Assignment determination.
10. Agent assignment and acknowledgement.
11. Status monitoring.
12. Enquiry disposition or transition to the next process.

The sequence is a proposed analytical model. The actual sequence, responsible roles, communication channels, and use of manual or digital records remain unverified.

### 5.2 Stage 1 – Enquiry Initiation and Receipt

**Activity Reference:** ENQ-ACT-001

A prospective customer or other relevant party initiates contact with the consultancy to request information or express interest in a real estate service.

Potential enquiry channels may include:

- Telephone calls.
- Direct walk-in enquiries.
- Website enquiry forms.
- Email.
- Social media communication.
- Customer referrals.
- Existing customer references.
- Property-related advertising channels.

These channels are illustrative possibilities only. The actual channels used by Vaishnavi Realty have not been established.

**Proposed workflow:**

1. An individual initiates an enquiry.
2. The enquiry is received by an available business representative or communication channel.
3. The recipient identifies that the interaction requires business follow-up.
4. The enquiry source is identified.
5. Initial enquiry information is communicated or recorded.

**Potential information captured:**

- Customer name.
- Contact information.
- Enquiry source.
- Date and time received.
- General enquiry description.
- Initial indication of customer interest.

**Potential issue requiring validation:**

Where enquiries originate from different channels, the method used to ensure that all enquiries are recorded and made visible to the appropriate personnel must be established.

### 5.3 Stage 2 – Enquiry Type Identification

**Activity Reference:** ENQ-ACT-003

The recipient identifies the general nature of the enquiry.

Proposed enquiry categories include:

| Enquiry Type | Description |
|---|---|
| Buyer Enquiry | An individual interested in purchasing residential property. |
| Tenant Enquiry | An individual interested in renting residential property. |
| Owner/Seller Enquiry | A property owner seeking assistance with selling or renting a property. |
| General Enquiry | A request for information or assistance that does not immediately fit the above categories. |

**Proposed workflow:**

1. Review the customer's initial request.
2. Identify the primary purpose of the enquiry.
3. Categorize the enquiry.
4. Record the enquiry type.
5. Seek clarification if the enquiry type cannot be determined.

**Decision:** Is the enquiry type identifiable?

- Yes: Proceed to customer identification and enquiry registration.
- No: Request clarification or record the enquiry for further review, depending on the applicable operating procedure.

The actual enquiry categories and classification responsibilities require validation.

### 5.4 Stage 3 – Customer Identification

**Activity Reference:** ENQ-ACT-004

The business representative determines whether the individual already exists within the organization's customer information records.

**Proposed workflow:**

1. Search available customer records using suitable identifiers.
2. Review potential matching records.
3. Determine whether a reliable match exists.
4. If a match exists, reference the existing customer record.
5. If no match exists, initiate customer information capture.
6. If the identity is uncertain, avoid creating an unverified duplicate and seek clarification.

**Decision:** Does the customer already exist?

- Yes: Link the enquiry to the existing customer record.
- No: Capture the customer's relevant information and create a new customer record, subject to the applicable process.
- Uncertain: Route for clarification or review.

**Potential concern:**

If customer records are maintained across multiple files, communication channels, or independent records, identifying an existing customer may require additional manual effort.

This is a potential risk hypothesis, not a verified observation.

### 5.5 Stage 4 – Enquiry Registration

**Activity Reference:** ENQ-ACT-006

The enquiry information is recorded in an appropriate business record or tracking mechanism.

For the hypothetical current-state reference workflow, the recording mechanism is deliberately left unspecified because the actual systems and tools used by the organization are unknown.

**Proposed workflow:**

1. Capture the available enquiry information.
2. Associate the enquiry with the identified customer.
3. Record the date and source of the enquiry.
4. Record the enquiry type.
5. Capture the initial requirement or request.
6. Generate or identify a unique enquiry reference, where supported.
7. Make the enquiry available for subsequent processing.

**Potential information:**

- Customer reference.
- Enquiry source.
- Enquiry date and time.
- Enquiry type.
- Requirement summary.
- Initial property reference, if applicable.
- Contact details.
- Initial status.

The method of registration and existence of a unique enquiry identifier require validation.

### 5.6 Stage 5 – Property Reference or Requirement Identification

**Activity References:** ENQ-ACT-007 and ENQ-ACT-008

The enquiry is examined to determine whether it relates to a specific property or a general property requirement.

**Scenario A – Specific Property Enquiry**

1. Identify the property referenced by the customer.
2. Search the available property information.
3. Confirm whether a suitable property record can be identified.
4. Link the enquiry to the property reference, if identifiable.
5. Record any relevant property-specific information.

**Scenario B – General Property Requirement**

1. Capture the customer's property requirements.
2. Record the preferred location or locality, where provided.
3. Record the expected budget or rental range, where provided.
4. Capture relevant property preferences.
5. Record the requirement for subsequent property matching.

**Decision:** Is the enquiry related to a specific property?

- Yes: Identify and reference the relevant property.
- No: Capture the customer's broader property requirement.

A specific property may not be known at the time the enquiry is received. Therefore, a property reference should not be treated as mandatory for every enquiry.

### 5.7 Stage 6 – Information Completeness Assessment

**Activity Reference:** ENQ-ACT-009

The available enquiry information is reviewed to determine whether it is sufficient for further handling.

**Proposed workflow:**

1. Review the captured customer information.
2. Review the enquiry description and type.
3. Check whether the available contact information is usable.
4. Determine whether essential information is missing.
5. If information is incomplete, request the required clarification.
6. Update the enquiry record when additional information becomes available.

**Decision:** Is the information sufficient for further processing?

- Yes: Proceed to duplicate assessment and classification.
- No: Place the enquiry into an information-pending state or another approved handling route.

The exact minimum information required for different enquiry types must be defined through business validation.

### 5.8 Stage 7 – Duplicate Enquiry Assessment

**Activity Reference:** ENQ-ACT-010

The enquiry is assessed to identify whether it may represent an existing enquiry already recorded by the organization.

**Proposed workflow:**

1. Search for enquiries associated with the same customer.
2. Review potential matching property references.
3. Compare enquiry purpose and timing.
4. Determine whether the enquiry is a genuine new request, a follow-up to an existing enquiry, or a potential duplicate.
5. Record the appropriate outcome.

**Decision:** Is the enquiry a duplicate?

- Yes: Link or reference the existing enquiry, subject to business rules.
- No: Continue normal processing.
- Uncertain: Route for review rather than automatically rejecting the enquiry.

Duplicate detection criteria and the method for handling repeated enquiries require validation.

### 5.9 Stage 8 – Enquiry Classification

**Activity Reference:** ENQ-ACT-011

The enquiry is classified to support appropriate operational handling.

Potential classification dimensions include:

- Enquiry type.
- Purchase or rental requirement.
- Specific property versus general requirement.
- Property location.
- Initial customer requirement.
- Urgency or priority, if an approved classification policy exists.
- Completeness of information.
- Potential business suitability.

Priority categories and scoring criteria are not established at this stage and must not be assumed.

### 5.10 Stage 9 – Assignment Assessment

**Activity Reference:** ENQ-ACT-012

The enquiry is reviewed to determine which individual or business function should be responsible for handling it.

Potential assignment considerations include:

- Enquiry type.
- Property location.
- Agent availability.
- Agent responsibilities.
- Existing customer relationship.
- Relevant property knowledge.
- Current workload.
- Management-defined assignment rules.

**Proposed workflow:**

1. Review the enquiry details.
2. Determine whether assignment is required.
3. Identify an appropriate responsible person.
4. Check whether the selected person is available to handle the enquiry.
5. Refer unresolved assignment decisions to the authorized manager.
6. Keep the enquiry in an appropriate pending state if no assignment can be made.

**Decision:** Can the enquiry be assigned?

- Yes: Proceed to agent assignment.
- No: Keep the enquiry in an unassigned or pending state and escalate where appropriate.

The actual allocation authority, workload rules, and assignment method remain unknown.

### 5.11 Stage 10 – Enquiry Assignment and Acknowledgement

**Activity References:** ENQ-ACT-013 and ENQ-ACT-014

An authorized person assigns the enquiry to a responsible agent or other designated individual.

**Proposed workflow:**

1. Select the responsible agent.
2. Record the assignment.
3. Communicate the assignment to the responsible person.
4. Communicate receipt or acknowledgement to the customer, where required.
5. Record the assignment date and time.
6. Update the enquiry status.

The communication method may vary depending on the organization's actual operating practices.

Potential acknowledgement channels include telephone, email, messaging, or another approved communication method.

The actual communication standard and expected acknowledgement timeframe require validation.

### 5.12 Stage 11 – Enquiry Monitoring

**Activity Reference:** ENQ-ACT-016

The enquiry is monitored to determine whether it has been assigned, acknowledged, and progressed appropriately.

Potential monitoring activities include:

1. Reviewing enquiries that have not been assigned.
2. Reviewing enquiries awaiting additional information.
3. Identifying enquiries without a recorded next action.
4. Checking the responsible person's ownership.
5. Reviewing enquiries that remain pending.
6. Updating the enquiry status when a meaningful event occurs.
7. Escalating enquiries requiring management intervention.

The frequency and ownership of monitoring activities must be confirmed.

### 5.13 Stage 12 – Enquiry Disposition

**Activity Reference:** ENQ-ACT-017

After the initial enquiry handling stage, an appropriate outcome is recorded.

Potential outcomes include:

| Disposition | Description |
|---|---|
| Converted to Lead | The enquiry progresses to lead qualification and opportunity management. |
| On Hold | Further processing is temporarily deferred. |
| Awaiting Information | Additional customer or property information is required. |
| Closed | The enquiry is closed with a recorded reason or outcome. |
| Duplicate | The enquiry is identified as a duplicate of another enquiry. |
| Rejected | The enquiry is determined to be unsuitable or outside the organization's service scope. |

These outcomes are proposed reference dispositions and must be validated before becoming operational rules.

---

## 6. Decision Points and Business Logic

### 6.1 Decision Point Register

| Decision ID | Decision | Yes Path | No / Alternative Path |
|---|---|---|---|
| ENQ-DEC-001 | Is the enquiry identifiable as a business enquiry? | Continue processing. | Seek clarification or route for review. |
| ENQ-DEC-002 | Is the enquiry type identifiable? | Record the enquiry type. | Request clarification. |
| ENQ-DEC-003 | Does the customer already exist? | Link the existing customer record. | Capture customer information. |
| ENQ-DEC-004 | Is the enquiry related to a specific property? | Identify and link the property. | Capture general property requirements. |
| ENQ-DEC-005 | Is the information sufficiently complete? | Continue processing. | Request missing information. |
| ENQ-DEC-006 | Is the enquiry a duplicate? | Link or reference the existing enquiry. | Continue as a new enquiry. |
| ENQ-DEC-007 | Can the enquiry be assigned? | Assign to the responsible person. | Keep pending and escalate as applicable. |
| ENQ-DEC-008 | Is the enquiry suitable for lead progression? | Transfer to Lead Management. | Hold, close, or reject with an appropriate disposition. |

### 6.2 Decision Logic Considerations

The following decision rules should be investigated during stakeholder validation:

- A customer match should not be treated as certain solely because two records contain similar names.
- A property reference should be optional for general property requirement enquiries.
- Missing information should not automatically result in enquiry rejection.
- Duplicate detection should consider whether the interaction is a new request or a continuation of an existing enquiry.
- Assignment should be performed only by an authorized role.
- An enquiry should not be considered successfully handed over unless its ownership and destination process are identifiable.
- Closure or rejection should have an appropriate disposition reason.

---

## 7. Exception and Alternate Scenarios

### 7.1 Exception Register

| Exception ID | Scenario | Potential Impact | Proposed Handling Consideration |
|---|---|---|---|
| ENQ-EX-001 | Incomplete enquiry information | Delayed processing and repeated communication | Request missing information and retain a pending status. |
| ENQ-EX-002 | Duplicate enquiry | Duplicate records and fragmented history | Identify the existing enquiry and apply an approved duplicate-handling rule. |
| ENQ-EX-003 | Unidentifiable customer | Incorrect customer association | Seek clarification before linking records. |
| ENQ-EX-004 | No agent available | Delayed assignment | Keep the enquiry visible in a pending queue and escalate if required. |
| ENQ-EX-005 | Customer does not respond | Enquiry remains incomplete | Record communication attempts and apply an approved closure or holding policy. |
| ENQ-EX-006 | Out-of-scope request | Operational effort spent on unsupported services | Record the reason and route or close according to business policy. |
| ENQ-EX-007 | Referenced property unavailable | Customer expectation mismatch | Record the property status and explore alternative handling. |
| ENQ-EX-008 | Customer cancels enquiry | Unnecessary follow-up activity | Record cancellation and close or disposition the enquiry. |
| ENQ-EX-009 | Incorrect contact information | Inability to communicate | Seek correction or classify as contact information pending. |
| ENQ-EX-010 | Multiple requests in one interaction | Incomplete or ambiguous enquiry tracking | Determine whether separate enquiry records are required. |
| ENQ-EX-011 | Enquiry received outside operating hours | Delayed acknowledgement | Record receipt time and apply the approved response process. |
| ENQ-EX-012 | Incorrect agent assignment | Delayed or misdirected handling | Reassign through an authorized process while retaining assignment history. |

### 7.2 Exception Handling Principles

The following principles are proposed for subsequent process and solution design:

1. Exceptions should be visible to the responsible business role.
2. An enquiry should not silently disappear from the processing flow.
3. Unresolved enquiries should retain an identifiable status.
4. Reassignment should preserve the history of ownership changes.
5. Closure should capture an appropriate outcome or reason.
6. Uncertain duplicate matches should be reviewed rather than automatically discarded.
7. Exceptions should be measurable wherever practical.

---

## 8. Enquiry Status Model – Proposed Reference

### 8.1 Proposed Status Definitions

The following status model is a preliminary business proposal for analysis. It is not a confirmed current-state status list.

| Status ID | Proposed Status | Description |
|---|---|---|
| ENQ-STS-001 | New | Enquiry received but not yet fully reviewed. |
| ENQ-STS-002 | Under Review | Enquiry information is being examined. |
| ENQ-STS-003 | Awaiting Information | Additional information is required. |
| ENQ-STS-004 | Ready for Assignment | Enquiry has sufficient information for assignment consideration. |
| ENQ-STS-005 | Assigned | Enquiry has been allocated to a responsible person. |
| ENQ-STS-006 | In Progress | The assigned person has started handling the enquiry. |
| ENQ-STS-007 | Converted to Lead | Enquiry has progressed to the Lead and Opportunity Management process. |
| ENQ-STS-008 | On Hold | Enquiry processing is temporarily paused. |
| ENQ-STS-009 | Closed | Enquiry has been closed with an appropriate outcome. |
| ENQ-STS-010 | Duplicate | Enquiry has been identified as a duplicate. |
| ENQ-STS-011 | Rejected | Enquiry has been determined unsuitable or outside the service scope. |

### 8.2 Proposed Status Transition Matrix

| Current Status | Event / Condition | Proposed Next Status |
|---|---|---|
| New | Review initiated | Under Review |
| Under Review | Information is incomplete | Awaiting Information |
| Awaiting Information | Required information received | Under Review |
| Under Review | Information is sufficient | Ready for Assignment |
| Ready for Assignment | Assignment completed | Assigned |
| Assigned | Handling initiated | In Progress |
| In Progress | Lead qualification required | Converted to Lead |
| In Progress | Processing temporarily suspended | On Hold |
| On Hold | Processing resumed | In Progress |
| Under Review / In Progress | Duplicate confirmed | Duplicate |
| Under Review / In Progress | Enquiry closed | Closed |
| Under Review / In Progress | Enquiry deemed unsuitable | Rejected |

This matrix represents candidate transitions. Additional rules, permissible transitions, reopening scenarios, and authorized roles must be established during requirements analysis.

### 8.3 Status Governance Considerations

The future solution should consider:

- Restricting status changes to authorized roles.
- Maintaining status-change timestamps.
- Recording the user responsible for status changes.
- Requiring a reason for specific closure and rejection outcomes.
- Preventing invalid status transitions.
- Maintaining a record of prior statuses.
- Identifying enquiries that remain in a pending state beyond an approved threshold.

---

## 9. Business Rules – Proposed

The following business rules are provisional and require business validation.

| Business Rule ID | Proposed Business Rule | Rationale |
|---|---|---|
| ENQ-BR-001 | Every new enquiry should have a distinguishable enquiry reference. | Supports identification and tracking. |
| ENQ-BR-002 | An enquiry should be associated with a customer record wherever the customer can be reliably identified. | Supports customer history and traceability. |
| ENQ-BR-003 | A new customer record should not be created when an existing customer can be reliably identified. | Reduces duplicate customer records. |
| ENQ-BR-004 | The enquiry source should be recorded when it is known. | Supports source analysis. |
| ENQ-BR-005 | The enquiry type should be recorded before normal assignment processing. | Supports appropriate handling. |
| ENQ-BR-006 | A property reference should be optional when the enquiry relates to a general property requirement. | Supports enquiries without a specific listing. |
| ENQ-BR-007 | Required enquiry information should be defined according to the enquiry type. | Avoids applying one unsuitable completeness standard to all enquiries. |
| ENQ-BR-008 | Potential duplicate enquiries should be reviewed before a separate record is treated as an independent enquiry. | Reduces duplicate tracking. |
| ENQ-BR-009 | Enquiry assignment should be performed by an authorized business role. | Establishes accountability. |
| ENQ-BR-010 | Every active enquiry should have an identifiable ownership or pending-assignment state. | Improves visibility. |
| ENQ-BR-011 | Changes in enquiry status should be recorded. | Supports process traceability. |
| ENQ-BR-012 | Enquiries transferred to Lead Management should retain a reference to their originating enquiry. | Preserves process continuity. |
| ENQ-BR-013 | Closed or rejected enquiries should have a recorded disposition reason where applicable. | Supports reporting and review. |
| ENQ-BR-014 | Reassignment should preserve the previous assignment history. | Supports accountability and auditability. |
| ENQ-BR-015 | Access to customer information should be limited according to authorized business responsibilities. | Supports privacy and information security. |

---

## 10. Information and Data Requirements

### 10.1 Logical Data Elements

The following data elements represent preliminary information requirements for Enquiry Management.

They are logical business data requirements and do not prescribe a database design.

| Data Element ID | Data Element | Description | Mandatory Status |
|---|---|---|---|
| ENQ-DATA-001 | Enquiry ID | Unique reference identifying the enquiry. | Proposed mandatory |
| ENQ-DATA-002 | Customer ID | Reference to the associated customer record. | Mandatory where identifiable |
| ENQ-DATA-003 | Enquiry Source | Channel through which the enquiry originated. | Required where known |
| ENQ-DATA-004 | Enquiry Received Date/Time | Date and time when the enquiry was received. | Proposed mandatory |
| ENQ-DATA-005 | Customer Name | Name of the person or entity submitting the enquiry. | Subject to enquiry type |
| ENQ-DATA-006 | Contact Information | Relevant contact details for communication. | Subject to business validation |
| ENQ-DATA-007 | Enquiry Type | Buyer, tenant, owner/seller, or general enquiry. | Proposed mandatory |
| ENQ-DATA-008 | Property Reference | Reference to the specific property, if applicable. | Conditional |
| ENQ-DATA-009 | Requirement Summary | Summary of the customer's requirement or request. | Proposed mandatory |
| ENQ-DATA-010 | Assigned Agent ID | Reference to the responsible agent. | Conditional |
| ENQ-DATA-011 | Enquiry Status | Current processing status. | Proposed mandatory |
| ENQ-DATA-012 | Enquiry Priority | Priority classification, where an approved policy exists. | Conditional |
| ENQ-DATA-013 | Next Action | Identifies the next expected business activity. | Proposed for active enquiries |
| ENQ-DATA-014 | Assignment Date/Time | Date and time of assignment. | Conditional |
| ENQ-DATA-015 | Acknowledgement Date/Time | Date and time of customer acknowledgement, where applicable. | Conditional |
| ENQ-DATA-016 | Enquiry Outcome | Final or intermediate disposition. | Required at disposition |
| ENQ-DATA-017 | Created By | User or process that created the record. | Proposed mandatory |
| ENQ-DATA-018 | Created Date/Time | Record creation timestamp. | Proposed mandatory |
| ENQ-DATA-019 | Updated By | User responsible for the latest update. | Proposed mandatory |
| ENQ-DATA-020 | Updated Date/Time | Timestamp of the latest update. | Proposed mandatory |
| ENQ-DATA-021 | Duplicate Reference | Reference to the original enquiry when a duplicate is identified. | Conditional |
| ENQ-DATA-022 | Closure Reason | Reason for closing or rejecting an enquiry. | Conditional |
| ENQ-DATA-023 | Previous Assignment | Historical assignment reference. | Conditional |
| ENQ-DATA-024 | Lead Reference | Reference to the lead created from the enquiry. | Conditional |

### 10.2 Data Quality Considerations

The following data-quality dimensions should be considered:

| Dimension | Potential Issue | Proposed Control |
|---|---|---|
| Completeness | Missing customer or enquiry information | Define enquiry-type-specific required fields. |
| Accuracy | Incorrect customer contact information | Provide verification and correction mechanisms. |
| Consistency | Different enquiry categories used by different users | Establish standardized classification values. |
| Uniqueness | Duplicate customer or enquiry records | Introduce duplicate identification and review rules. |
| Timeliness | Delayed recording of received enquiries | Capture receipt and record creation timestamps. |
| Traceability | Missing ownership and status history | Maintain assignment and status-change history. |
| Validity | Invalid or unsupported field values | Apply field validation and controlled values. |

### 10.3 Personal Data Considerations

Enquiry information may contain personal information such as names, contact details, and property preferences.

The process and future solution should therefore consider:

- Collecting only information required for legitimate business processing.
- Restricting access to authorized users.
- Avoiding unnecessary collection of sensitive personal information.
- Maintaining appropriate record security.
- Defining retention and deletion policies.
- Preventing unauthorized disclosure of customer information.
- Establishing suitable controls for exports and reports.

Applicable privacy and data-protection obligations should be assessed during solution design and implementation.

---

## 11. Process Controls and Governance

### 11.1 Proposed Operational Controls

| Control ID | Control Description | Control Objective |
|---|---|---|
| ENQ-CTRL-001 | Enquiry reference generation | Ensure each enquiry can be distinctly identified. |
| ENQ-CTRL-002 | Customer identification check | Reduce duplicate customer records. |
| ENQ-CTRL-003 | Required-field validation | Improve enquiry information completeness. |
| ENQ-CTRL-004 | Duplicate enquiry review | Reduce duplicate enquiry tracking. |
| ENQ-CTRL-005 | Authorized assignment | Ensure accountable enquiry ownership. |
| ENQ-CTRL-006 | Pending enquiry monitoring | Prevent enquiries from remaining unnoticed. |
| ENQ-CTRL-007 | Status-change recording | Maintain a traceable process history. |
| ENQ-CTRL-008 | Closure reason capture | Improve enquiry outcome visibility. |
| ENQ-CTRL-009 | Role-based information access | Protect customer information. |
| ENQ-CTRL-010 | Enquiry-to-lead reference | Maintain continuity between business processes. |

### 11.2 Governance Considerations

The following governance responsibilities should be validated:

- Who is authorized to create and update enquiry records?
- Who can assign and reassign enquiries?
- Who is responsible for monitoring unassigned enquiries?
- Who can close or reject an enquiry?
- Who can reopen a previously closed enquiry?
- Who can access customer contact information?
- Who is accountable for resolving duplicate records?
- Who owns the enquiry classification and status definitions?

The answers should be incorporated into the requirements baseline and access-control model.

---

## 12. Potential Process Gaps and Observations

### 12.1 Candidate Observation Register

The following observations are analytical hypotheses derived from the proposed workflow. They are not confirmed findings about actual Vaishnavi Realty operations.

| Observation ID | Candidate Observation | Potential Business Impact | Validation Required |
|---|---|---|---|
| ENQ-OBS-001 | Enquiries from different channels may not be recorded through a common mechanism. | Incomplete enquiry visibility. | Confirm all enquiry channels and registration practices. |
| ENQ-OBS-002 | Customer identification may depend on manual searching. | Duplicate customer records and additional effort. | Examine customer information storage and search methods. |
| ENQ-OBS-003 | Enquiry information may be captured inconsistently. | Incomplete records and repeated clarification. | Review existing enquiry records or templates, if available. |
| ENQ-OBS-004 | Enquiry ownership may not be consistently visible. | Delayed handling and unclear accountability. | Validate assignment and responsibility practices. |
| ENQ-OBS-005 | Assignment may depend on informal communication. | Delayed or missed handoffs. | Confirm assignment and communication mechanisms. |
| ENQ-OBS-006 | Pending enquiries may not have a consistent monitoring mechanism. | Enquiries may remain unattended. | Examine monitoring routines and escalation procedures. |
| ENQ-OBS-007 | Enquiry status definitions may not be standardized. | Inconsistent reporting and process interpretation. | Review existing status categories and usage. |
| ENQ-OBS-008 | Enquiry closure reasons may not be systematically recorded. | Limited visibility into enquiry outcomes. | Review closure practices and available records. |
| ENQ-OBS-009 | Enquiry-to-lead handoff may not preserve a common reference. | Fragmented customer and process history. | Validate handoff and record-linking practices. |
| ENQ-OBS-010 | Management may lack consolidated enquiry reporting. | Reduced operational visibility. | Review available management reports and dashboards. |

### 12.2 Preliminary Root-Cause Hypotheses

Potential contributing factors requiring investigation include:

1. Absence of standardized enquiry registration procedures.
2. Use of multiple independent communication channels.
3. Inconsistent customer and enquiry data standards.
4. Unclear assignment and escalation responsibilities.
5. Limited visibility into pending activities.
6. Lack of standardized process performance measurement.

These are candidate root-cause hypotheses, not confirmed causes.

### 12.3 Potential Business Impact

If the above conditions are present, the possible consequences may include:

- Delayed response to prospective customers.
- Reduced visibility into enquiry volume and status.
- Repeated manual data entry.
- Difficulty identifying existing customers.
- Unclear agent accountability.
- Inconsistent customer communication.
- Difficulty measuring enquiry conversion.
- Increased operational coordination effort.

The actual frequency, severity, and financial impact of these issues must be established through evidence and stakeholder validation.

---

## 13. Process Performance Measurement

### 13.1 Proposed Key Performance Indicators

The following KPIs may be used to evaluate the performance of the Enquiry Management process.

| KPI ID | KPI Name | Measurement Formula | Purpose |
|---|---|---|---|
| ENQ-KPI-001 | Enquiry Capture Completeness Rate | Complete enquiry records / Total enquiry records × 100 | Measures information completeness. |
| ENQ-KPI-002 | Enquiry Assignment Rate | Enquiries assigned / Total assignable enquiries × 100 | Measures assignment coverage. |
| ENQ-KPI-003 | Average Assignment Turnaround Time | Total time from receipt to assignment / Number of assigned enquiries | Measures assignment speed. |
| ENQ-KPI-004 | Average Acknowledgement Time | Total time from receipt to acknowledgement / Number of acknowledged enquiries | Measures response timeliness. |
| ENQ-KPI-005 | Unassigned Enquiry Aging | Current time minus receipt time for unassigned enquiries | Identifies pending assignment exposure. |
| ENQ-KPI-006 | Duplicate Enquiry Rate | Confirmed duplicate enquiries / Total recorded enquiries × 100 | Measures duplicate occurrence. |
| ENQ-KPI-007 | Enquiry Status Completeness Rate | Enquiries with valid status / Total active enquiries × 100 | Measures status-recording discipline. |
| ENQ-KPI-008 | Enquiry-to-Lead Conversion Rate | Enquiries converted into leads / Eligible enquiries × 100 | Measures progression into lead management. |
| ENQ-KPI-009 | Pending Enquiry Rate | Pending enquiries / Total active enquiries × 100 | Measures unresolved enquiry volume. |
| ENQ-KPI-010 | Enquiry Closure Reason Completeness | Closed enquiries with recorded reasons / Total closed enquiries × 100 | Measures closure-recording completeness. |

### 13.2 Baseline and Target Governance

No historical operational data has been provided for this simulated case study.

Accordingly:

- Baseline values are not established.
- Target values are not established.
- Actual enquiry volumes are unknown.
- Current response and assignment times are unknown.
- Conversion rates are unknown.
- Current process performance cannot be quantified.

Baselines and targets should be established only after suitable data is collected and reviewed.

### 13.3 Proposed Measurement Sources

Potential data sources include:

- Enquiry registers.
- Customer information records.
- Assignment records.
- Communication logs.
- Enquiry status histories.
- Lead records.
- Management reports.

The availability, reliability, and completeness of these sources require investigation.

---

## 14. Process-to-Business Objective Traceability

### 14.1 Objective Mapping

| Business Objective ID | Business Objective | Enquiry Process Contribution |
|---|---|---|
| OBJ-002 | Improve Customer Information Management | Supports customer identification and linkage to enquiries. |
| OBJ-003 | Improve Enquiry and Lead Tracking | Establishes structured enquiry registration and progression. |
| OBJ-004 | Improve Follow-up Management | Supports identification of enquiries requiring further action. |
| OBJ-005 | Improve Agent Coordination | Supports assignment visibility and ownership. |
| OBJ-008 | Improve Management Reporting | Establishes structured enquiry information for reporting. |
| OBJ-009 | Reduce Manual Operational Effort | Provides opportunities to standardize and automate repetitive enquiry activities. |

### 14.2 Business Problem Traceability

| Business Problem ID | Related Problem Area | Process Relevance |
|---|---|---|
| BP-003 | Customer information management challenges | Customer identification and enquiry linkage. |
| BP-004 | Enquiry and lead tracking challenges | Enquiry registration, status, and progression. |
| BP-005 | Follow-up management challenges | Visibility into pending enquiries and next actions. |

The relationship between these business problems and the enquiry process is analytical and should be reviewed during requirements validation.

---

## 15. Stakeholder Validation and Elicitation Plan

### 15.1 Proposed Validation Participants

| Stakeholder ID | Role | Validation Focus |
|---|---|---|
| STK-002 | Sales Manager | Enquiry allocation, monitoring, escalation, and closure. |
| STK-003 | Real Estate Agent | Enquiry receipt, customer interaction, information capture, and handling. |
| STK-004 | Operations Coordinator | Enquiry registration, record maintenance, and coordination. |
| STK-011 | Buyer | Buyer enquiry initiation and information expectations. |
| STK-012 | Tenant | Rental enquiry initiation and information expectations. |
| STK-010 | Property Owner/Seller | Owner-side enquiry initiation and handling. |

### 15.2 Proposed Elicitation Techniques

The following techniques are recommended:

**1. Semi-Structured Interviews**

Conduct role-based discussions to understand responsibilities, actual activities, handoffs, exceptions, and business rules.

**2. Process Walkthrough**

Ask relevant operational stakeholders to demonstrate how a representative enquiry is handled from receipt to disposition.

**3. Document Analysis**

Review available enquiry registers, customer records, assignment trackers, communication templates, and management reports, subject to access authorization.

**4. Observation**

Observe the enquiry handling process where permitted to identify actual work practices, informal activities, and operational dependencies.

**5. Sample Record Analysis**

Review a suitable sample of historical enquiry records to understand information completeness, status usage, assignment history, and outcomes.

**6. Process Validation Workshop**

Review the documented process with relevant stakeholders and capture corrections, exceptions, and unresolved decisions.

No such validation sessions are claimed to have occurred as part of this simulated case study.

### 15.3 Stakeholder Validation Questions

The following questions should guide future elicitation.

**A. Enquiry Receipt**

1. Through which channels are enquiries currently received?
2. Who is responsible for receiving enquiries from each channel?
3. Are all incoming enquiries recorded?
4. At what point is an interaction considered a formal enquiry?
5. Are enquiries received outside normal operating hours handled differently?

**B. Customer Identification and Registration**

6. How are existing customers identified?
7. What information is required to register a new customer?
8. How are repeat enquiries from existing customers handled?
9. Is there a unique enquiry reference?
10. Where are enquiry records currently maintained?

**C. Classification and Validation**

11. What enquiry categories are currently used?
12. How are buyer, tenant, and owner enquiries distinguished?
13. What information is mandatory for each enquiry category?
14. How are enquiries involving a specific property handled?
15. How are incomplete enquiries managed?
16. How are duplicate enquiries identified and resolved?

**D. Assignment and Ownership**

17. Who is authorized to assign enquiries?
18. What criteria determine agent assignment?
19. How is agent availability considered?
20. What happens when no agent is available?
21. Can enquiries be reassigned?
22. How is reassignment communicated and recorded?

**E. Monitoring and Disposition**

23. How are pending and unassigned enquiries monitored?
24. Are response or assignment timelines defined?
25. How are unsuccessful contact attempts recorded?
26. Under what conditions is an enquiry placed on hold?
27. What are the approved closure and rejection reasons?
28. How is an enquiry converted into a lead?
29. What reports are currently used to monitor enquiry performance?

### 15.4 Validation Evidence Requirements

| Evidence ID | Evidence Required | Purpose |
|---|---|---|
| ENQ-EVD-001 | Current enquiry register or equivalent record | Understand existing information capture. |
| ENQ-EVD-002 | Customer information record or register | Understand customer identification and linkage. |
| ENQ-EVD-003 | Agent assignment tracker, if available | Understand ownership and assignment. |
| ENQ-EVD-004 | Enquiry communication templates | Understand acknowledgement and customer communication. |
| ENQ-EVD-005 | Enquiry status or outcome records | Understand lifecycle and disposition. |
| ENQ-EVD-006 | Management enquiry reports | Understand current performance monitoring. |
| ENQ-EVD-007 | Relevant operating procedures | Understand formally defined business practices. |

Evidence should be reviewed only when made available through authorized means.

---

## 16. Open Questions and Items Requiring Validation

The following questions extend the process-specific investigation. Existing open-question references are retained where applicable.

| Open Question ID | Question / Information Gap | Related Area | Priority |
|---|---|---|---|
| OQ-092 | What are the actual business activities and responsibilities involved in enquiry handling? | Process ownership | High |
| OQ-093 | What are the actual process boundaries and handoffs between enquiry handling and lead management? | Process boundaries | High |
| OQ-109 | What information is received from each enquiry source? | Enquiry inputs | High |
| OQ-110 | Who is responsible for capturing and maintaining enquiry information? | Responsibility | High |
| OQ-111 | How are incomplete or unclear enquiries handled? | Exception handling | High |
| OQ-125 | Which enquiry channels are currently used by the organization? | Enquiry receipt | High |
| OQ-126 | Is there a centralized enquiry register or tracking mechanism? | Enquiry registration | High |
| OQ-127 | What unique identifier is used for each enquiry, if any? | Record identification | Medium |
| OQ-128 | What customer identification criteria are used to avoid duplicate customer records? | Customer identification | High |
| OQ-129 | What enquiry categories are currently recognized? | Classification | High |
| OQ-130 | What minimum information is required for each enquiry category? | Data completeness | High |
| OQ-131 | How are specific-property enquiries distinguished from general requirements? | Property linkage | Medium |
| OQ-132 | What duplicate enquiry identification and resolution practices exist? | Duplicate management | Medium |
| OQ-133 | Who has authority to assign and reassign enquiries? | Assignment governance | High |
| OQ-134 | What criteria are considered when selecting an agent? | Assignment rules | High |
| OQ-135 | How are unassigned enquiries monitored and escalated? | Operational monitoring | High |
| OQ-136 | Are response, acknowledgement, or assignment time expectations formally defined? | Performance management | High |
| OQ-137 | What status values and transition rules are currently used? | Status management | High |
| OQ-138 | What conditions lead to enquiry closure, rejection, or holding? | Disposition | Medium |
| OQ-139 | How is an enquiry transferred to Lead and Opportunity Management? | Process handoff | High |
| OQ-140 | What enquiry performance reports are currently available? | Reporting | Medium |

---

## 17. Assumptions, Constraints, Dependencies, and Risks

### 17.1 Process Analysis Assumptions

| Assumption ID | Assumption | Validation Status |
|---|---|---|
| ENQ-ASM-001 | The consultancy receives enquiries from prospective buyers, tenants, and property owners. | Hypothetical – Unvalidated |
| ENQ-ASM-002 | Enquiries may originate from more than one communication channel. | Hypothetical – Unvalidated |
| ENQ-ASM-003 | Customer information is captured or referenced during enquiry handling. | Hypothetical – Unvalidated |
| ENQ-ASM-004 | Enquiries require classification before or during assignment. | Proposed process assumption |
| ENQ-ASM-005 | A manager or authorized role is involved in assignment governance. | Hypothetical – Unvalidated |
| ENQ-ASM-006 | Some enquiries may require additional customer information. | Proposed process assumption |
| ENQ-ASM-007 | Enquiries may progress into lead and opportunity management. | Proposed process assumption |
| ENQ-ASM-008 | Enquiry status and outcome information are relevant to management reporting. | Proposed process assumption |

### 17.2 Constraints

| Constraint ID | Constraint | Impact |
|---|---|---|
| ENQ-CON-001 | Actual operating procedures have not been provided. | Prevents confirmation of current-state activities. |
| ENQ-CON-002 | No actual enquiry records are available for analysis. | Prevents data-based baseline measurement. |
| ENQ-CON-003 | Current communication channels and systems are unknown. | Limits confirmation of process automation and integration needs. |
| ENQ-CON-004 | Actual role authority and staffing arrangements are unknown. | Limits confirmation of assignment governance. |
| ENQ-CON-005 | Actual response and assignment standards are unknown. | Prevents confirmation of service-level expectations. |

### 17.3 Dependencies

| Dependency ID | Dependency | Impact |
|---|---|---|
| ENQ-DEP-001 | Customer Information Management | Required for reliable customer identification and record linkage. |
| ENQ-DEP-002 | Property Information Management | Required when enquiries concern specific properties. |
| ENQ-DEP-003 | Agent Management | Required for assignment and responsibility management. |
| ENQ-DEP-004 | Lead and Opportunity Management | Required for qualified enquiry progression. |
| ENQ-DEP-005 | Follow-up Management | Required for subsequent customer communication. |
| ENQ-DEP-006 | Management Reporting | Required for operational performance monitoring. |

### 17.4 Process Risks

| Risk ID | Risk Description | Potential Impact | Proposed Mitigation |
|---|---|---|---|
| ENQ-RSK-001 | Actual enquiry workflow differs significantly from the reference workflow. | Incorrect process documentation and requirements. | Validate through interviews, walkthroughs, and evidence review. |
| ENQ-RSK-002 | Required enquiry information is not consistently available. | Incomplete records and delayed handling. | Define information requirements by enquiry category. |
| ENQ-RSK-003 | Customer and enquiry duplication is not adequately controlled. | Fragmented records and reporting inaccuracies. | Establish identification and duplicate-review rules. |
| ENQ-RSK-004 | Assignment authority and ownership are unclear. | Delayed handling and accountability gaps. | Validate roles and establish assignment governance. |
| ENQ-RSK-005 | Process status definitions are inconsistent. | Unreliable monitoring and reporting. | Establish a standardized status model. |
| ENQ-RSK-006 | Customer information is exposed to unauthorized users. | Privacy and information security concerns. | Define role-based access and data-handling controls. |
| ENQ-RSK-007 | Enquiry-to-lead handoff is not traceable. | Loss of business context and fragmented history. | Define handoff information and record references. |

---

## 18. Entry and Exit Criteria

### 18.1 Entry Criteria

The detailed AS-IS process analysis was initiated based on the following available project artifacts:

- Business Process Inventory and Analysis Framework.
- SIPOC Analysis and Process Boundary Assessment.
- Business Problem Analysis and Statement.
- Business Objectives and Success Measures.
- Stakeholder Identification and Analysis.
- Project Scope Statement.
- Business Analysis Planning artifacts.

These artifacts establish the preliminary business context required to prepare a hypothetical reference workflow.

### 18.2 Exit Criteria

The document may be considered analytically complete for the current simulated analysis stage when:

1. The enquiry process boundaries are documented.
2. The major process activities are identified.
3. Proposed operational participants are identified.
4. Key decision points are documented.
5. Important exception scenarios are considered.
6. Preliminary business rules are documented.
7. Logical information requirements are identified.
8. Potential controls and performance measures are defined.
9. Candidate process observations are recorded.
10. Validation questions and evidence requirements are documented.
11. The textual workflow is sufficiently structured to support BPMN modeling.

**Validation status:** Analytical preparation completed for the simulated case study. Actual current-state validation remains pending.

---

## 19. Conclusion and Next Steps

### 19.1 Conclusion

This document establishes a detailed hypothetical AS-IS reference workflow for Enquiry Management within the PropConnect project.

The analysis covers enquiry receipt, classification, customer identification, registration, property reference identification, information validation, duplicate assessment, assignment, acknowledgement, monitoring, and disposition.

It also identifies candidate business rules, logical data requirements, status definitions, exception scenarios, operational controls, performance measures, and potential process gaps.

The analysis highlights several areas requiring particular attention during subsequent process validation:

- Completeness and consistency of enquiry registration.
- Customer identification and duplicate prevention.
- Enquiry classification and information requirements.
- Assignment authority and ownership.
- Monitoring of pending and unassigned enquiries.
- Standardized enquiry status and disposition.
- Traceability between enquiries and leads.
- Availability of meaningful management reporting.

These areas should guide future elicitation and requirements analysis.

The document does not establish that any identified issue currently exists at Vaishnavi Realty. All candidate observations and proposed business rules remain subject to validation.

### 19.2 Next Activities

The next planned activities are:

| Sequence | Activity | Planned Deliverable |
|---|---|---|
| 1 | Model the documented enquiry workflow using BPMN notation. | AS-IS Enquiry Management BPMN Process Diagram |
| 2 | Validate the process model against the documented workflow and identified decision points. | Process Diagram Review and Validation Notes |
| 3 | Analyze the differences between the hypothetical AS-IS reference process and the proposed future-state process. | Enquiry Management Gap Analysis |
| 4 | Develop the improved enquiry handling workflow. | TO-BE Enquiry Management Process Analysis |
| 5 | Derive business and functional requirements from validated process needs. | Enquiry Management Requirements |

### 19.3 Planned Next Document

**Document ID:** PC-PA-004

**Document Title:** AS-IS Enquiry Management BPMN Process Diagram

**Planned File Path:**

`documentation/04-Process-Analysis/Process Diagrams/01-AS-IS-Enquiry-Management-BPMN.md`

The diagram will translate the documented workflow into a visual process model, including:

- Start and end events.
- Process activities.
- Decision gateways.
- Role-based swimlanes.
- Sequence flows.
- Exception paths.
- Process handoffs.
- Enquiry disposition outcomes.

---

## 20. Document Review and Approval

| Review Role | Responsibility | Name | Status |
|---|---|---|---|
| Business Analyst | Prepared the process analysis | Rushikesh Gaikwad | Prepared |
| Business Owner / Sponsor | Validate business process assumptions | Not Assigned | Pending |
| Sales Manager | Validate enquiry handling and assignment | Not Assigned | Pending |
| Operations Coordinator | Validate enquiry registration and coordination | Not Assigned | Pending |

### Approval Statement

This document is a professionally structured process analysis deliverable prepared as part of a simulated Business Analyst portfolio project.

The process descriptions, roles, business rules, and observations are hypothetical reference models developed for analysis and demonstration purposes.

No actual stakeholder interview, operational observation, client approval, or business process sign-off is represented by this document.

Formal validation and approval would be required before treating the documented workflow as the verified current-state process of Vaishnavi Realty.

---

**End of Document**

**Document ID:** PC-PA-003  
**Version:** 1.0  
**Prepared By:** Rushikesh Gaikwad – Business Analyst  
**Project:** PropConnect – Real Estate Consultancy Operations Management Platform
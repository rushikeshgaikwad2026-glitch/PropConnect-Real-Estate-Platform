# AS-IS Agent Assignment and Coordination Process Analysis

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | AS-IS Agent Assignment and Coordination Process Analysis |
| Document ID | PC-PA-011 |
| Version | 1.0 |
| Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Process Group | PG-006 – Agent Assignment and Coordination |
| Process IDs | PR-021 to PR-024 |
| Reference Framework | PC-PA-001 |
| Related Process Documents | PC-PA-003, PC-PA-005, PC-PA-007, PC-PA-009 |
| Classification | Simulated Portfolio Case Study |

---

## 1. Purpose of the Document

The purpose of this document is to conduct a detailed analysis of the proposed AS-IS Agent Assignment and Coordination process within the PropConnect simulated business environment.

Agent Assignment and Coordination is an important operational process in a real estate consultancy because customer enquiries, qualified leads, follow-up activities, property requirements, and site visits may require ownership by one or more agents.

Effective assignment and coordination help establish accountability, ensure that business activities have responsible owners, and support continuity of customer engagement.

This analysis examines how business activities may be assigned to agents, how assignment decisions may be made, how ownership may be maintained, how agents may coordinate their activities, and how assignment changes may be handled.

The document aims to:

- Establish the proposed agent assignment lifecycle.
- Identify activities involved in assigning enquiries, leads, and related work.
- Understand potential assignment decision criteria.
- Identify responsibilities of agents and management.
- Examine assignment ownership and workload considerations.
- Analyze reassignment and escalation scenarios.
- Identify coordination and monitoring requirements.
- Highlight potential operational gaps and risks.
- Establish inputs for subsequent gap analysis and future-state design.
- Support the identification of business and functional requirements.

**Evidence classification:** This is a hypothetical AS-IS reference model developed for the PropConnect simulated portfolio case study. It is not an observed or stakeholder-validated representation of Vaishnavi Realty's actual operations. Potential issues and observations are analysis hypotheses, not confirmed operational findings.

## 2. Business Context

The project scenario represents Vaishnavi Realty as a residential real estate consultancy operating in Kharadi, Pune, and potentially serving nearby residential markets.

The business model assumes that agents interact with buyers, tenants, property owners, and sellers to facilitate residential property transactions.

During the business lifecycle, different activities may require assignment to agents, including:

- Newly received customer enquiries.
- Qualified leads.
- Sales or rental opportunities.
- Customer follow-up activities.
- Property-related coordination.
- Site visit coordination.
- Negotiation-related activities.
- Other operational tasks.

The Sales Manager is considered the proposed primary supervisory role for agent assignment and coordination. Agents are assumed to perform customer-facing activities and maintain information about assigned work.

The actual agent count, reporting structure, assignment practices, workload distribution, and decision-making authority have not been established.

## 3. Process Identification

### 3.1 Process Hierarchy

| Level | Identifier | Description |
|---|---|---|
| Level 1 | PG-006 | Agent Assignment and Coordination |
| Level 2 | PR-021 | Agent Registration and Availability Management |
| Level 2 | PR-022 | Work Assignment and Ownership Management |
| Level 2 | PR-023 | Agent Activity Coordination and Monitoring |
| Level 2 | PR-024 | Agent Reassignment and Workload Management |

### 3.2 Process Descriptions

| Process ID | Process Name | Description |
|---|---|---|
| PR-021 | Agent Registration and Availability Management | Maintain agent information, role details, operational availability, and assignment eligibility. |
| PR-022 | Work Assignment and Ownership Management | Assign enquiries, leads, follow-ups, and other activities to responsible agents. |
| PR-023 | Agent Activity Coordination and Monitoring | Coordinate assigned responsibilities and monitor activity progress. |
| PR-024 | Agent Reassignment and Workload Management | Review assignment issues, redistribute work, and manage changes in ownership. |

### 3.3 Process Objective

The primary objective is to establish an effective agent assignment and coordination process that supports clear ownership, appropriate work distribution, operational continuity, and management visibility.

Supporting objectives include:

1. Maintain relevant agent information.
2. Identify agents eligible for assignment.
3. Assign business activities to responsible agents.
4. Establish clear ownership of enquiries and leads.
5. Support coordination of customer-facing activities.
6. Monitor pending and assigned work.
7. Handle agent unavailability and reassignment.
8. Improve visibility into workload and assignment status.
9. Reduce delays caused by unclear responsibility.

## 4. Process Scope and Boundaries

### 4.1 In Scope

The analysis covers:

- Agent identification and registration.
- Agent profile information.
- Agent role and responsibility identification.
- Agent availability considerations.
- Assignment request initiation.
- Assignment of enquiries and leads.
- Assignment decision-making.
- Assignment acceptance or acknowledgement, where applicable.
- Assignment ownership maintenance.
- Agent activity coordination.
- Workload monitoring.
- Assignment progress monitoring.
- Agent unavailability scenarios.
- Reassignment and ownership transfer.
- Management escalation.
- Assignment history and reporting requirements.

### 4.2 Out of Scope

The following activities are not analyzed as primary Agent Assignment and Coordination activities:

- Employee recruitment and hiring.
- Payroll and compensation management.
- Employee attendance and leave administration as an HR function.
- Employee performance appraisal and incentive calculation.
- Customer enquiry registration.
- Lead qualification and opportunity conversion.
- Follow-up execution.
- Property acquisition and listing management.
- Site visit execution.
- Negotiation and transaction closure.

These activities may influence agent availability or workload but are covered under their respective processes.

### 4.3 Process Triggers

| Trigger ID | Trigger | Expected Process Response |
|---|---|---|
| AGT-TRG-001 | A new enquiry requires an owner. | Identify an eligible agent and assign the enquiry. |
| AGT-TRG-002 | A lead requires agent ownership. | Assign the lead to an appropriate agent. |
| AGT-TRG-003 | A customer activity requires responsibility. | Identify the responsible agent. |
| AGT-TRG-004 | A new agent becomes available for operational work. | Maintain agent profile and availability information. |
| AGT-TRG-005 | An assigned agent becomes unavailable. | Review pending responsibilities and determine next action. |
| AGT-TRG-006 | Workload imbalance is identified. | Review assignment distribution. |
| AGT-TRG-007 | An assignment requires reassignment. | Transfer ownership through an appropriate process. |
| AGT-TRG-008 | Management requires assignment visibility. | Review assignment and activity information. |

## 5. Stakeholders and Process Participants

The following roles are proposed based on the project stakeholder model. Actual role assignments and organizational structure remain unconfirmed.

| Stakeholder ID | Participant | Process Responsibility |
|---|---|---|
| STK-001 | Business Owner / Sponsor | Provides business direction and oversight. |
| STK-002 | Sales Manager | Oversees assignment decisions, workload distribution, and escalation. |
| STK-003 | Real Estate Agent | Handles assigned enquiries, leads, customer activities, and coordination. |
| STK-004 | Operations Coordinator | Supports administrative coordination and assignment information maintenance where applicable. |
| STK-010 | Property Owner / Seller | Participates in property-related activities handled by agents. |
| STK-011 | Buyer | Interacts with assigned agents regarding purchase requirements. |
| STK-012 | Tenant | Interacts with assigned agents regarding rental requirements. |
| STK-005 | Business Analyst | Analyzes and documents the process; does not perform operational assignment activities. |

## 6. Process Inputs and Outputs

### 6.1 Inputs

| Input ID | Input | Potential Source | Purpose |
|---|---|---|---|
| AGT-IN-001 | Agent reference | Agent Management | Identify the agent. |
| AGT-IN-002 | Agent profile | Agent Management | Review relevant agent information. |
| AGT-IN-003 | Agent role or responsibility | Management | Determine assignment suitability. |
| AGT-IN-004 | Agent availability | Agent / Management | Assess assignment eligibility. |
| AGT-IN-005 | New enquiry reference | Enquiry Management | Initiate enquiry assignment. |
| AGT-IN-006 | Lead reference | Lead and Opportunity Management | Initiate lead assignment. |
| AGT-IN-007 | Customer reference | Customer Management | Understand customer context. |
| AGT-IN-008 | Customer location preference | Customer / Lead Management | Support location-based assignment considerations. |
| AGT-IN-009 | Property requirement | Lead and Opportunity Management | Support assignment suitability. |
| AGT-IN-010 | Existing workload information | Activity Management | Review agent workload. |
| AGT-IN-011 | Pending activity information | Follow-up Management | Understand existing responsibilities. |
| AGT-IN-012 | Assignment change request | Agent / Management | Initiate reassignment. |
| AGT-IN-013 | Escalation information | Agent / Operations | Support management review. |

### 6.2 Outputs

| Output ID | Output | Consuming Process |
|---|---|---|
| AGT-OUT-001 | Assigned agent reference | Enquiry Management |
| AGT-OUT-002 | Lead ownership information | Lead and Opportunity Management |
| AGT-OUT-003 | Assignment confirmation or notification | Agent |
| AGT-OUT-004 | Updated assignment ownership | Related operational processes |
| AGT-OUT-005 | Agent workload information | Management Reporting |
| AGT-OUT-006 | Reassignment outcome | Enquiry and Lead Management |
| AGT-OUT-007 | Agent availability information | Work Assignment |
| AGT-OUT-008 | Assignment history | Management Reporting |
| AGT-OUT-009 | Escalation outcome | Agent / Sales Manager |
| AGT-OUT-010 | Activity responsibility information | Follow-up and Site Visit Management |

## 7. Detailed AS-IS Process Description

### 7.1 Stage 1 – Agent Identification and Profile Maintenance

The process assumes that the consultancy maintains information about agents who may be responsible for customer-facing and operational activities.

Potential agent information includes:

- Agent name.
- Agent reference.
- Contact information.
- Assigned role.
- Areas of operation.
- Relevant experience or specialization.
- Current assignment responsibilities.
- Availability information.
- Active or inactive status.

The Sales Manager or an authorized administrative user may maintain agent information.

The actual agent registration and profile maintenance practices remain unconfirmed.

### 7.2 Stage 2 – Agent Availability Assessment

Before assigning new work, management may review whether an agent is available and eligible to take additional responsibilities.

Potential considerations include:

- Current assigned workload.
- Pending enquiries.
- Active leads and opportunities.
- Outstanding follow-up activities.
- Planned site visits.
- Temporary unavailability.
- Area or property specialization.
- Existing customer commitments.

Agent availability should not be interpreted solely as a binary available/unavailable status. Workload and current commitments may also influence assignment suitability.

### 7.3 Stage 3 – Assignment Request Initiation

An assignment requirement may originate when:

- A new enquiry is registered.
- A lead requires ownership.
- A customer requires a responsible agent.
- An operational task requires assignment.
- An existing assignment must be reviewed.

The originating process provides the relevant business information to support assignment.

For example, an enquiry assignment may include:

- Enquiry reference.
- Customer reference.
- Customer contact information.
- Enquiry category.
- Customer requirement.
- Preferred property location.
- Enquiry source.
- Relevant urgency or priority.

The exact information required for assignment must be validated.

### 7.4 Stage 4 – Assignment Requirement Review

The Sales Manager or designated responsible user reviews the assignment request.

The review may consider:

1. Type of customer requirement.
2. Property location or preferred operating area.
3. Agent availability.
4. Existing workload.
5. Agent experience or specialization.
6. Existing customer relationship.
7. Operational urgency.
8. Continuity of customer engagement.

The actual assignment criteria and decision authority remain unconfirmed.

### 7.5 Stage 5 – Agent Selection

Based on available information, a suitable agent may be identified.

Potential selection approaches include:

- Manual selection by the Sales Manager.
- Assignment based on operating area.
- Assignment based on agent specialization.
- Assignment based on workload.
- Assignment based on existing customer relationship.
- A combination of the above.

The scenario assumes that management oversight may be involved in assignment decisions.

No automated assignment mechanism is assumed to exist in the current-state reference model.

### 7.6 Stage 6 – Assignment and Ownership Recording

Once an agent is selected, the business activity may be associated with that agent.

The assignment information may include:

- Assignment reference.
- Enquiry or lead reference.
- Assigned agent.
- Assigning user.
- Assignment date and time.
- Assignment reason or category.
- Priority, where applicable.
- Assignment status.

A clear ownership reference is important because multiple users may participate in customer-related activities, while accountability for the primary activity should remain identifiable.

### 7.7 Stage 7 – Assignment Communication and Acknowledgement

The assigned agent is informed about the new responsibility.

Potential communication methods may include:

- Direct communication.
- Telephone call.
- Email.
- Messaging applications.
- Internal operational communication.

The agent may review the assigned information and acknowledge the responsibility.

The actual communication method and whether formal acknowledgement is required remain to be validated.

### 7.8 Stage 8 – Agent Activity Execution and Coordination

After assignment, the agent begins handling the assigned business activity.

Depending on the assignment type, the agent may:

- Contact the customer.
- Review customer requirements.
- Qualify an enquiry.
- Progress a lead.
- Schedule follow-ups.
- Identify suitable properties.
- Coordinate site visits.
- Communicate with property owners.
- Support negotiation activities.

The agent may update the relevant business records as activities progress.

This document analyzes ownership and coordination rather than the detailed execution of each downstream process.

### 7.9 Stage 9 – Assignment Progress Monitoring

Management may periodically review assigned activities to understand their progress.

Potential monitoring considerations include:

- Number of assigned enquiries.
- Number of active leads.
- Pending customer interactions.
- Overdue follow-ups.
- Pending site visits.
- Unassigned activities.
- Activities without recent updates.
- Agent workload distribution.

The Sales Manager may identify assignments that require intervention or clarification.

The actual monitoring frequency and tools remain unconfirmed.

### 7.10 Stage 10 – Agent Unavailability or Assignment Issue

An assignment issue may arise when:

- An agent becomes temporarily unavailable.
- An agent leaves the organization.
- An agent cannot handle the assigned requirement.
- An agent has excessive pending work.
- A customer requests a different agent.
- The assignment was made incorrectly.
- The activity requires specialized knowledge.

The issue may be brought to management attention or identified through operational monitoring.

### 7.11 Stage 11 – Reassignment Assessment

The Sales Manager or designated responsible user evaluates whether reassignment is required.

Potential considerations include:

- Reason for reassignment.
- Current customer engagement stage.
- Existing agent commitments.
- Suitability of the replacement agent.
- Customer communication continuity.
- Pending activities and commitments.
- Information transfer requirements.

Where reassignment is approved, a new agent is identified.

### 7.12 Stage 12 – Ownership Transfer

The activity is transferred to the newly selected agent.

The transfer may involve:

1. Identifying the existing owner.
2. Selecting the replacement agent.
3. Reviewing outstanding activities.
4. Sharing customer and business context.
5. Updating assignment ownership.
6. Communicating the reassignment.
7. Ensuring continuity of pending responsibilities.

The previous assignment information should remain traceable where possible.

### 7.13 Stage 13 – Assignment Closure or Completion

When the assigned business activity is completed or no longer requires agent ownership, the assignment status may be updated.

Potential closure scenarios include:

- Enquiry is closed.
- Lead is disqualified.
- Opportunity is lost or completed.
- Customer activity is cancelled.
- Transaction is completed.
- Assignment is transferred.
- Business activity is otherwise discontinued.

The assignment lifecycle should remain linked to the originating business record to support historical traceability.

## 8. Process Workflow Summary

| Step | Activity | Responsible Role | Expected Output |
|---|---|---|---|
| 1 | Maintain agent profile | Sales Manager / Operations Coordinator | Agent information available |
| 2 | Review agent availability | Sales Manager | Availability assessment |
| 3 | Receive assignment request | Sales Manager / Operations Coordinator | Assignment requirement identified |
| 4 | Review business context | Sales Manager | Assignment criteria established |
| 5 | Select suitable agent | Sales Manager | Agent identified |
| 6 | Assign activity | Authorized user | Assignment ownership recorded |
| 7 | Notify assigned agent | Sales Manager / Operations Coordinator | Assignment communicated |
| 8 | Review assigned responsibility | Agent | Assignment acknowledged or clarification requested |
| 9 | Execute business activity | Agent | Activity progress |
| 10 | Monitor assignment progress | Sales Manager | Assignment status visibility |
| 11 | Identify assignment issue | Agent / Management | Issue identified |
| 12 | Assess reassignment requirement | Sales Manager | Reassignment decision |
| 13 | Transfer ownership where necessary | Authorized user | Updated assignment ownership |
| 14 | Close or retain assignment | Agent / Sales Manager | Final assignment status |

## 9. Assignment Decision Criteria

The following criteria are proposed for investigation. They are not confirmed existing assignment policies.

| Criterion ID | Assignment Criterion | Description | Potential Decision Owner |
|---|---|---|---|
| AGT-CR-001 | Agent Availability | Whether the agent can accept additional responsibility. | Sales Manager |
| AGT-CR-002 | Existing Workload | Current volume of assigned activities. | Sales Manager |
| AGT-CR-003 | Geographic Suitability | Agent familiarity with the relevant property area. | Sales Manager |
| AGT-CR-004 | Customer Continuity | Whether the agent already manages the customer relationship. | Sales Manager |
| AGT-CR-005 | Requirement Specialization | Agent experience relevant to the property or requirement type. | Sales Manager |
| AGT-CR-006 | Activity Priority | Urgency of the assignment. | Sales Manager |
| AGT-CR-007 | Pending Commitments | Existing customer commitments and deadlines. | Sales Manager |
| AGT-CR-008 | Assignment Capacity | Ability to manage the new responsibility effectively. | Sales Manager |

## 10. Proposed Assignment Status Model

The following status model is proposed for analysis.

| Status ID | Proposed Status | Description |
|---|---|---|
| AGT-STS-001 | Unassigned | Activity has no assigned agent. |
| AGT-STS-002 | Pending Assignment | Assignment request is awaiting review. |
| AGT-STS-003 | Assigned | An agent has been assigned. |
| AGT-STS-004 | Acknowledgement Pending | Assigned agent has not yet acknowledged the responsibility, where acknowledgement is applicable. |
| AGT-STS-005 | In Progress | Assigned agent is handling the activity. |
| AGT-STS-006 | Reassignment Requested | A change in ownership has been requested. |
| AGT-STS-007 | Reassignment Pending | Management review or replacement selection is in progress. |
| AGT-STS-008 | Reassigned | Ownership has been transferred to another agent. |
| AGT-STS-009 | Completed | Assignment-related responsibility is completed. |
| AGT-STS-010 | Cancelled | Assignment is no longer required. |

### 10.1 Proposed Status Transitions

| Current Status | Trigger | Next Status |
|---|---|---|
| Unassigned | Assignment request initiated | Pending Assignment |
| Pending Assignment | Agent selected | Assigned |
| Assigned | Notification issued | Acknowledgement Pending, where applicable |
| Acknowledgement Pending | Agent accepts responsibility | In Progress |
| Assigned | Agent begins activity | In Progress |
| In Progress | Reassignment requested | Reassignment Requested |
| Reassignment Requested | Management begins review | Reassignment Pending |
| Reassignment Pending | New agent selected and ownership transferred | Reassigned |
| Reassigned | New agent begins activity | In Progress |
| In Progress | Responsibility completed | Completed |
| Pending Assignment | Assignment no longer required | Cancelled |
| Assigned | Assignment no longer required | Cancelled |

These statuses are proposed analytical constructs and must be validated before future-state design.

## 11. Proposed Business Rules

| Rule ID | Business Rule | Classification |
|---|---|---|
| AGT-BR-001 | Each agent should have a unique agent reference. | Data Integrity |
| AGT-BR-002 | Agent status should be maintained to support assignment decisions. | Agent Management |
| AGT-BR-003 | New work should be assigned to an identifiable responsible agent. | Accountability |
| AGT-BR-004 | Assignment decisions should consider agent suitability and availability. | Assignment Control |
| AGT-BR-005 | Assignment ownership should be recorded against the originating business activity. | Traceability |
| AGT-BR-006 | Assignment changes should preserve the previous ownership history. | Auditability |
| AGT-BR-007 | Reassignment should be performed by an authorized user. | Access Control |
| AGT-BR-008 | Reassignment should include transfer of relevant business context. | Operational Continuity |
| AGT-BR-009 | Assigned agents should have access to the information required to handle their responsibilities. | Information Access |
| AGT-BR-010 | Activities without assigned ownership should be identifiable. | Monitoring |
| AGT-BR-011 | Management should be able to review assignment distribution. | Management Control |
| AGT-BR-012 | Agent unavailability should trigger an assessment of outstanding responsibilities. | Workload Management |
| AGT-BR-013 | Assignment status should reflect the current ownership condition. | Status Management |
| AGT-BR-014 | Assignment closure should be linked to the outcome of the originating activity. | Process Integration |
| AGT-BR-015 | Customer-facing ownership changes should preserve continuity of communication. | Customer Experience |
| AGT-BR-016 | Assignment decisions and changes should be traceable to the responsible user. | Accountability |

These are proposed business rules, not confirmed current organizational policies.

## 12. Agent and Assignment Data Requirements

The following attributes are proposed for analysis and are not a finalized data model.

| Data ID | Data Attribute | Description | Priority |
|---|---|---|---|
| AGT-D-001 | Agent ID | Unique agent reference. | Must Have |
| AGT-D-002 | Agent Name | Agent's recorded name. | Must Have |
| AGT-D-003 | Agent Contact Details | Contact information. | Must Have |
| AGT-D-004 | Agent Role | Assigned operational role. | Must Have |
| AGT-D-005 | Agent Status | Current agent status. | Must Have |
| AGT-D-006 | Operating Areas | Relevant geographical areas. | Should Have |
| AGT-D-007 | Specialization | Property or activity specialization. | Should Have |
| AGT-D-008 | Availability Status | Current availability information. | Should Have |
| AGT-D-009 | Assignment ID | Unique assignment reference. | Must Have |
| AGT-D-010 | Assigned Activity Type | Enquiry, lead, follow-up, or other activity. | Must Have |
| AGT-D-011 | Related Business Record ID | Reference to originating business record. | Must Have |
| AGT-D-012 | Assigned Agent ID | Current responsible agent. | Must Have |
| AGT-D-013 | Assigned By | User who created the assignment. | Must Have |
| AGT-D-014 | Assignment Date | Date of assignment. | Must Have |
| AGT-D-015 | Assignment Status | Current assignment status. | Must Have |
| AGT-D-016 | Assignment Priority | Business priority where applicable. | Should Have |
| AGT-D-017 | Assignment Reason | Reason for assignment. | Should Have |
| AGT-D-018 | Reassignment Reason | Reason for ownership change. | Conditional |
| AGT-D-019 | Previous Agent ID | Previous owner reference. | Conditional |
| AGT-D-020 | New Agent ID | Replacement agent reference. | Conditional |
| AGT-D-021 | Reassignment Date | Date of ownership transfer. | Conditional |
| AGT-D-022 | Acknowledgement Date | Date of agent acknowledgement, where applicable. | Conditional |
| AGT-D-023 | Completion Date | Date assignment responsibility was completed. | Conditional |
| AGT-D-024 | Assignment Notes | Relevant coordination information. | Should Have |
| AGT-D-025 | Last Updated By | User responsible for latest change. | Must Have |
| AGT-D-026 | Last Updated Date | Timestamp of latest change. | Must Have |

## 13. Exception Scenarios

| Exception ID | Scenario | Potential Impact | Proposed Handling |
|---|---|---|---|
| AGT-EX-001 | No eligible agent is available. | Assignment delay. | Retain pending assignment and escalate where required. |
| AGT-EX-002 | Agent profile information is incomplete. | Incorrect assignment decision. | Review and update agent information. |
| AGT-EX-003 | Agent is already handling excessive work. | Reduced operational capacity. | Assess workload and identify an alternative agent. |
| AGT-EX-004 | Agent does not acknowledge assignment. | Delayed activity commencement. | Follow up and review assignment status. |
| AGT-EX-005 | Assignment is made to an unsuitable agent. | Poor handling of business activity. | Review assignment and consider reassignment. |
| AGT-EX-006 | Agent becomes temporarily unavailable. | Pending work may be delayed. | Review responsibilities and determine continuity arrangements. |
| AGT-EX-007 | Agent leaves the organization. | Existing ownership becomes invalid. | Review and transfer outstanding responsibilities. |
| AGT-EX-008 | Multiple agents are involved in one customer activity. | Ownership ambiguity. | Define primary owner and supporting responsibilities. |
| AGT-EX-009 | Customer requests a different agent. | Customer relationship disruption. | Review request and determine reassignment. |
| AGT-EX-010 | Workload imbalance is identified. | Uneven work distribution. | Review assignments and redistribute where appropriate. |
| AGT-EX-011 | Assignment information is incomplete. | Agent lacks sufficient context. | Complete required assignment information. |
| AGT-EX-012 | Assignment ownership is not updated after transfer. | Incorrect responsibility tracking. | Correct ownership and preserve assignment history. |
| AGT-EX-013 | An assigned activity is cancelled. | Unnecessary agent responsibility. | Update assignment status and close the responsibility. |
| AGT-EX-014 | Agent availability information is outdated. | Unsuitable assignment. | Verify availability before assignment. |
| AGT-EX-015 | An assignment remains pending for an extended period. | Delayed customer response. | Escalate for management review. |

## 14. Potential Process Observations

The following observations are hypotheses derived from the proposed process model and require validation.

| Observation ID | Potential Observation | Possible Business Impact | Related Process Area |
|---|---|---|---|
| AGT-OBS-001 | Agent availability may not be maintained in a consistent manner. | Assignment delays. | Agent Management |
| AGT-OBS-002 | Assignment decisions may depend on manual management intervention. | Increased coordination effort. | Work Assignment |
| AGT-OBS-003 | Assignment criteria may not be standardized. | Inconsistent work distribution. | Assignment Decision |
| AGT-OBS-004 | Workload visibility may be limited. | Workload imbalance. | Workload Management |
| AGT-OBS-005 | Assignment ownership may not be updated consistently. | Accountability gaps. | Ownership Management |
| AGT-OBS-006 | Reassignment history may not be retained systematically. | Reduced traceability. | Reassignment |
| AGT-OBS-007 | Agent notifications may depend on informal communication. | Delayed activity acknowledgement. | Coordination |
| AGT-OBS-008 | Multiple agents may participate without clear primary ownership. | Responsibility ambiguity. | Activity Coordination |
| AGT-OBS-009 | Unassigned activities may not be identified promptly. | Delayed customer handling. | Monitoring |
| AGT-OBS-010 | Assignment performance information may not be readily available. | Limited management visibility. | Reporting |

## 15. Potential Root Cause Areas

| Root Cause ID | Potential Cause | Category | Related Observation |
|---|---|---|---|
| AGT-RCA-001 | Absence of standardized agent availability information. | Data / Process | AGT-OBS-001 |
| AGT-RCA-002 | Lack of defined assignment criteria. | Process / Governance | AGT-OBS-003 |
| AGT-RCA-003 | Limited visibility of assigned work. | Technology / Data | AGT-OBS-004, AGT-OBS-009 |
| AGT-RCA-004 | Inadequate ownership tracking. | Process / Data | AGT-OBS-005, AGT-OBS-008 |
| AGT-RCA-005 | Informal communication and reassignment practices. | People / Process | AGT-OBS-006, AGT-OBS-007 |
| AGT-RCA-006 | Limited assignment performance reporting. | Measurement / Management | AGT-OBS-010 |

These potential causes require validation before being treated as actual root causes.

## 16. Potential Business Impact

| Impact ID | Potential Impact | Business Area |
|---|---|---|
| AGT-IMP-001 | Unassigned enquiries may remain unattended. | Enquiry Management |
| AGT-IMP-002 | Unclear ownership may result in duplicated effort. | Agent Coordination |
| AGT-IMP-003 | Workload imbalance may affect activity completion. | Operational Efficiency |
| AGT-IMP-004 | Reassignment delays may disrupt customer engagement. | Customer Experience |
| AGT-IMP-005 | Limited availability visibility may affect assignment decisions. | Management |
| AGT-IMP-006 | Missing assignment history may reduce accountability. | Governance |
| AGT-IMP-007 | Delayed communication may affect customer response time. | Sales Operations |
| AGT-IMP-008 | Limited assignment reporting may affect resource planning. | Management Reporting |

No financial values, productivity percentages, or time savings have been assumed.

## 17. Process Performance Measures

The following measures are proposed to assess agent assignment and coordination effectiveness.

| KPI ID | KPI Name | Measurement Formula |
|---|---|---|
| AGT-KPI-001 | Assignment Coverage Rate | Assigned eligible activities ÷ Total eligible activities × 100 |
| AGT-KPI-002 | Unassigned Activity Rate | Unassigned eligible activities ÷ Total eligible activities × 100 |
| AGT-KPI-003 | Assignment Turnaround Time | Average time between assignment request and assignment completion |
| AGT-KPI-004 | Assignment Acknowledgement Rate | Acknowledged assignments ÷ Assignments requiring acknowledgement × 100 |
| AGT-KPI-005 | Reassignment Rate | Reassigned activities ÷ Total assigned activities × 100 |
| AGT-KPI-006 | Assignment Completion Rate | Completed assigned activities ÷ Total assigned activities × 100 |
| AGT-KPI-007 | Agent Workload Distribution | Distribution of active assigned activities across agents |
| AGT-KPI-008 | Overdue Assignment Rate | Overdue assigned activities ÷ Total active assigned activities × 100 |
| AGT-KPI-009 | Agent Availability Record Completeness | Agents with valid availability information ÷ Total active agents × 100 |
| AGT-KPI-010 | Assignment Ownership Completeness | Activities with a valid responsible owner ÷ Total eligible activities × 100 |

### 17.1 KPI Baseline and Target Considerations

Actual baseline values and targets are currently unavailable.

They should be established after:

1. Confirming the actual agent structure.
2. Understanding assignment decision-making practices.
3. Reviewing assignment records.
4. Defining eligible activity types.
5. Establishing workload measurement rules.
6. Confirming management expectations.
7. Defining appropriate measurement periods.

## 18. Process Dependencies and Handoffs

| Dependency ID | Related Process | Dependency Description |
|---|---|---|
| AGT-DEP-001 | Agent Registration and Profile Management | Assignment requires valid agent information. |
| AGT-DEP-002 | Enquiry Management | New enquiries may require assignment to agents. |
| AGT-DEP-003 | Customer Management | Assignment decisions may use customer information. |
| AGT-DEP-004 | Lead and Opportunity Management | Qualified leads and opportunities require clear ownership. |
| AGT-DEP-005 | Follow-up Management | Follow-up activities may require agent ownership. |
| AGT-DEP-006 | Property Search and Matching | Agent responsibilities may involve property matching. |
| AGT-DEP-007 | Site Visit Management | Assigned agents may coordinate site visits. |
| AGT-DEP-008 | Negotiation Management | Agents may support negotiation activities. |
| AGT-DEP-009 | Management Reporting | Assignment and workload information supports management visibility. |
| AGT-DEP-010 | User and Access Administration | Assignment actions require appropriate user permissions. |

## 19. Risks and Controls

| Risk ID | Risk Description | Potential Consequence | Proposed Control |
|---|---|---|---|
| AGT-RSK-001 | Work is assigned to an unavailable agent. | Delayed activity handling. | Maintain and review agent availability. |
| AGT-RSK-002 | Assignment criteria are inconsistent. | Uneven work distribution. | Establish standardized assignment guidelines. |
| AGT-RSK-003 | An activity has no clear owner. | Accountability gaps. | Require identifiable assignment ownership. |
| AGT-RSK-004 | Workload is not visible. | Agent overload or underutilization. | Provide workload visibility. |
| AGT-RSK-005 | Reassignment history is lost. | Reduced traceability. | Maintain ownership change history. |
| AGT-RSK-006 | Agent does not receive assignment information. | Delayed customer handling. | Provide assignment notification and acknowledgement where appropriate. |
| AGT-RSK-007 | Customer context is not transferred during reassignment. | Repeated communication and poor customer experience. | Define a handover process. |
| AGT-RSK-008 | Assignment changes are made without authorization. | Ownership and governance issues. | Apply role-based permissions and audit history. |

## 20. Traceability to Business Objectives

| Agent Assignment Area | Related Objective | Traceability Rationale |
|---|---|---|
| Agent profile and availability | OBJ-005 – Improve Agent Coordination | Maintain relevant agent information. |
| Enquiry assignment | OBJ-003 – Improve Enquiry and Lead Tracking | Establish enquiry ownership. |
| Lead assignment | OBJ-003 | Maintain lead responsibility. |
| Assignment monitoring | OBJ-005 | Improve visibility into assigned activities. |
| Reassignment management | OBJ-005 | Support continuity of responsibility. |
| Follow-up ownership | OBJ-004 – Improve Follow-up Management | Establish responsibility for customer follow-ups. |
| Workload visibility | OBJ-008 – Improve Management Reporting | Support management oversight. |
| Reduced manual assignment effort | OBJ-009 – Reduce Manual Operational Effort | Improve assignment coordination efficiency. |
| Customer context transfer | OBJ-002 – Improve Customer Information Management | Maintain continuity of customer information. |

## 21. Stakeholder Elicitation and Validation Questions

The following questions are prepared for future stakeholder validation. They do not imply that interviews have already taken place.

| Question ID | Question | Intended Stakeholder |
|---|---|---|
| OQ-181 | How many agents are involved in the proposed operating model? | STK-001, STK-002 |
| OQ-182 | What responsibilities are assigned to each agent role? | STK-002 |
| OQ-183 | Who is authorized to assign enquiries and leads? | STK-001, STK-002 |
| OQ-184 | How are new enquiries currently assigned to agents? | STK-002, STK-003, STK-004 |
| OQ-185 | Are assignments based on location, specialization, workload, or other criteria? | STK-002 |
| OQ-186 | How is agent availability determined? | STK-002, STK-003 |
| OQ-187 | Is agent workload currently monitored? | STK-002 |
| OQ-188 | Can an agent manage enquiries and leads belonging to another agent? | STK-002 |
| OQ-189 | How is assignment ownership communicated to agents? | STK-002, STK-003 |
| OQ-190 | Is formal assignment acknowledgement required? | STK-002 |
| OQ-191 | What happens when an assigned agent becomes unavailable? | STK-002 |
| OQ-192 | Who authorizes reassignment? | STK-001, STK-002 |
| OQ-193 | How is customer information transferred during reassignment? | STK-002, STK-003 |
| OQ-194 | Can multiple agents work on the same customer or opportunity? | STK-002 |
| OQ-195 | How is primary ownership distinguished from supporting responsibility? | STK-002 |
| OQ-196 | What happens when an agent leaves the organization? | STK-001, STK-002 |
| OQ-197 | How are overdue or unhandled assignments identified? | STK-002 |
| OQ-198 | What assignment information should be visible to management? | STK-001, STK-002 |
| OQ-199 | Are agent assignments currently recorded in a centralized location? | STK-002, STK-004 |
| OQ-200 | What information is required to assess agent workload? | STK-002 |

## 22. Assumptions

| Assumption ID | Assumption | Validation Requirement |
|---|---|---|
| AGT-ASM-001 | The business scenario includes agents responsible for customer-facing activities. | Confirm operational roles. |
| AGT-ASM-002 | The Sales Manager may oversee assignment decisions. | Confirm decision authority. |
| AGT-ASM-003 | Enquiries and leads require identifiable ownership. | Confirm ownership model. |
| AGT-ASM-004 | Agent availability influences assignment decisions. | Confirm availability practices. |
| AGT-ASM-005 | Agents may have different geographic or operational areas. | Confirm specialization model. |
| AGT-ASM-006 | Agent workload may influence assignment suitability. | Confirm workload criteria. |
| AGT-ASM-007 | Assignments may change during the business lifecycle. | Confirm reassignment scenarios. |
| AGT-ASM-008 | Customer information needs to be transferred during reassignment. | Confirm handover expectations. |
| AGT-ASM-009 | Management requires visibility into assignment progress. | Confirm reporting needs. |
| AGT-ASM-010 | Assignment history is valuable for accountability. | Confirm audit requirements. |

## 23. Constraints

| Constraint ID | Constraint | Potential Impact |
|---|---|---|
| AGT-CON-001 | Actual agent headcount is unknown. | Workload model cannot be finalized. |
| AGT-CON-002 | Actual agent roles and reporting structure are unconfirmed. | Responsibility model remains provisional. |
| AGT-CON-003 | Assignment decision criteria have not been validated. | Assignment rules cannot be finalized. |
| AGT-CON-004 | Actual agent availability information is unavailable. | Availability assessment remains hypothetical. |
| AGT-CON-005 | Existing assignment records are unavailable. | No verified assignment baseline can be established. |
| AGT-CON-006 | Existing notification mechanisms are unknown. | Communication design remains open. |
| AGT-CON-007 | Actual workload distribution is unavailable. | No quantitative workload comparison can be made. |

## 24. Dependencies

| Dependency ID | Dependency | Reason |
|---|---|---|
| AGT-DEP-011 | Stakeholder validation | Confirm roles, responsibilities, and assignment practices. |
| AGT-DEP-012 | Agent data validation | Establish relevant agent profile attributes. |
| AGT-DEP-013 | Assignment rule validation | Confirm assignment criteria and decision authority. |
| AGT-DEP-014 | Enquiry process alignment | Establish enquiry ownership requirements. |
| AGT-DEP-015 | Lead process alignment | Establish lead ownership and transfer requirements. |
| AGT-DEP-016 | Follow-up process alignment | Ensure customer follow-ups have clear responsibility. |
| AGT-DEP-017 | User access governance | Establish authorization for assignment and reassignment. |
| AGT-DEP-018 | Reporting requirements | Define workload and assignment monitoring needs. |
| AGT-DEP-019 | Future-state workflow design | Define assignment and handover controls. |

## 25. Entry and Exit Criteria

### 25.1 Entry Criteria

- Project business context is documented.
- Stakeholder categories are identified.
- Business objectives are documented.
- Process inventory is available.
- Enquiry, lead, follow-up, and customer management processes have been analyzed.
- Agent Assignment and Coordination is identified as a relevant process group.

### 25.2 Exit Criteria

- Agent assignment process scope is documented.
- Proposed process participants are identified.
- Assignment triggers, inputs, and outputs are documented.
- Agent identification and availability considerations are analyzed.
- Assignment decision criteria are identified.
- Ownership and coordination activities are documented.
- Reassignment scenarios are analyzed.
- Data requirements and business rules are proposed.
- Potential exceptions, risks, and process observations are identified.
- Process dependencies and handoffs are documented.
- Performance measures are proposed.
- Stakeholder validation questions are prepared.

**Current assessment:** The document meets the proposed analytical documentation criteria for this simulated case study. Actual AS-IS validation remains pending.

## 26. Conclusion

Agent Assignment and Coordination is a key supporting process within the PropConnect business scenario because it establishes responsibility for enquiries, leads, follow-ups, and other customer-facing activities.

The analysis establishes a proposed lifecycle covering agent profile maintenance, availability assessment, assignment request initiation, agent selection, ownership recording, communication, activity coordination, monitoring, reassignment, and closure.

The analysis also identifies areas requiring further investigation, particularly assignment criteria, workload visibility, ownership tracking, agent availability, reassignment controls, and management reporting.

The documented process provides a foundation for the corresponding AS-IS process diagram, subsequent gap analysis, future-state workflow design, and requirements development.

All process activities, roles, rules, and observations remain subject to validation. No actual stakeholder approval or operational verification is claimed.

---

**End of Document**

**Document ID:** PC-PA-011  
**Version:** 1.0  
**Prepared By:** Rushikesh Gaikwad – Business Analyst  
**Project:** PropConnect – Real Estate Consultancy Operations Management Platform
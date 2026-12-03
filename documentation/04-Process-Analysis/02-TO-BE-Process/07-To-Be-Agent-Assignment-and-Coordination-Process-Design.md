# To-Be Agent Assignment and Coordination Process Design

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-035 |
| Document Name | To-Be Agent Assignment and Coordination Process Design |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 04 December 2026 |
| Document Status | Draft – For Analysis and Validation |
| Process Group | PG-006 – Agent Assignment and Coordination |
| Related Process IDs | PR-021 to PR-024 |
| Related Documents | PC-PA-001, PC-PA-011, PC-PA-029, PC-PA-033, PC-PA-034 |

---

## 1. Purpose

This document defines the proposed future-state process for Agent Assignment and Coordination within the PropConnect platform.

The process establishes a centralized and controlled approach for maintaining agent information, assessing assignment requirements, allocating enquiries, leads and opportunities, monitoring workload, managing reassignment, and coordinating agent activities.

The objective is to ensure that operational work is assigned to appropriate agents with clear accountability and that managers have visibility into assignment status, agent workload and pending responsibilities.

The design covers:

- Agent profile and operational information management.
- Agent availability and assignment eligibility.
- Assignment of enquiries, leads and opportunities.
- Workload visibility and allocation.
- Assignment acceptance and acknowledgement, where required.
- Agent reassignment and transfer of responsibility.
- Agent activity and workload monitoring.
- Escalation of unassigned or unattended work.
- Agent status and availability management.
- Assignment history and auditability.
- Management reporting.

## 2. Process Context

### 2.1 Process Overview

Agent Assignment and Coordination provides the operational mechanism through which customer enquiries, qualified leads and opportunities are allocated to agents responsible for further engagement.

The process receives assignment requests from related business processes and ensures that each assignment is recorded against an eligible agent.

The system provides visibility into:

- Agent identity and profile.
- Assigned enquiries, leads and opportunities.
- Current workload.
- Availability status.
- Assignment history.
- Pending and overdue activities.
- Reassignment and escalation requirements.

The process supports both manual assignment by authorized managers and configurable assignment rules where approved.

Automated workload balancing is a proposed capability, but the initial implementation should not assume that all assignment decisions can be made without managerial oversight.

### 2.2 Process Group and Process Inventory

| Process Group ID | Process Group | Process ID | Process Name |
|---|---|---|---|
| PG-006 | Agent Assignment and Coordination | PR-021 | Agent Profile and Availability Management |
| PG-006 | Agent Assignment and Coordination | PR-022 | Work Allocation and Agent Assignment |
| PG-006 | Agent Assignment and Coordination | PR-023 | Agent Workload Monitoring and Coordination |
| PG-006 | Agent Assignment and Coordination | PR-024 | Agent Reassignment and Responsibility Transfer |

### 2.3 Process Triggers

The process may be triggered by:

- Creation of a new enquiry requiring agent assignment.
- Qualification of an enquiry into a lead.
- Creation of a new opportunity requiring ownership.
- Reassignment request from a manager.
- Change in agent availability.
- Agent joining or leaving the organization.
- Workload imbalance identified by management.
- An unassigned or unattended record requiring escalation.
- A change in operational responsibility.

### 2.4 Process Outcomes

The process may result in:

- Successful assignment of work to an eligible agent.
- Assignment retained with the existing agent.
- Work placed in an unassigned queue pending allocation.
- Work reassigned to another agent.
- Assignment escalated to a manager.
- Agent marked unavailable or inactive for new assignments.
- Agent profile updated.
- Assignment history and accountability records maintained.

---

## 3. To-Be Process Objectives

| Objective ID | Objective | Expected Outcome |
|---|---|---|
| TAC-OBJ-001 | Maintain centralized agent information. | Reliable agent records for operational use. |
| TAC-OBJ-002 | Establish clear agent availability status. | Better assignment eligibility decisions. |
| TAC-OBJ-003 | Standardize work allocation. | Consistent assignment practices. |
| TAC-OBJ-004 | Provide workload visibility. | Improved allocation decisions. |
| TAC-OBJ-005 | Support assignment based on relevant business criteria. | More suitable agent-to-work alignment. |
| TAC-OBJ-006 | Maintain clear ownership of enquiries, leads and opportunities. | Improved accountability. |
| TAC-OBJ-007 | Support controlled reassignment. | Continuity when responsibilities change. |
| TAC-OBJ-008 | Identify unassigned and unattended work. | Reduced risk of missed customer engagement. |
| TAC-OBJ-009 | Enable manager oversight of agent activity. | Better operational coordination. |
| TAC-OBJ-010 | Maintain assignment and reassignment history. | Improved traceability and auditability. |

## 4. Scope of the To-Be Process

### 4.1 In Scope

- Agent profile creation and maintenance.
- Agent employment or operational status tracking.
- Agent availability status.
- Assignment eligibility.
- Assignment of enquiries.
- Assignment of leads.
- Assignment of opportunities.
- Manual assignment by authorized users.
- Configurable assignment rules.
- Workload monitoring.
- Assignment acknowledgement, where configured.
- Reassignment and responsibility transfer.
- Unassigned work monitoring.
- Agent activity visibility.
- Escalation of assignment exceptions.
- Assignment history.
- Agent workload reporting.

### 4.2 Out of Scope

- Payroll and salary administration.
- Employee attendance and biometric tracking.
- Leave management and HR administration.
- Performance appraisal and compensation management.
- Commission calculation and payout.
- Recruitment and onboarding workflows.
- Agent training and certification management.
- Vehicle and travel expense management.
- Detailed GPS tracking of agents.
- Automated employee productivity surveillance.
- External workforce vendor management.

These activities may be addressed through separate organizational systems or future integrations.

---

## 5. Future-State Process Architecture

### 5.1 Subprocess 1 – Agent Profile and Availability Management

The system maintains a centralized record of agents who may receive operational assignments.

The profile includes:

- Agent identification.
- Contact information.
- Role and organizational status.
- Areas of operational familiarity.
- Property segments handled.
- Assignment eligibility.
- Availability status.
- Active and inactive status.

Authorized users maintain agent profiles and update availability when operational circumstances change.

### 5.2 Subprocess 2 – Work Allocation and Agent Assignment

When a business record requires ownership, the system identifies eligible agents.

The assignment decision considers configured criteria such as:

- Agent availability.
- Current workload.
- Location familiarity.
- Property segment experience.
- Existing customer relationship.
- Assignment restrictions.
- Managerial instructions.

The Sales Manager or authorized user confirms the assignment.

The system updates the record owner and records the assignment history.

### 5.3 Subprocess 3 – Agent Workload Monitoring and Coordination

Managers monitor assignments and active responsibilities through centralized views.

The system provides visibility into:

- Total assigned enquiries.
- Active leads.
- Active opportunities.
- Pending follow-ups.
- Overdue activities.
- Unassigned work.
- Workload distribution.
- Work requiring reassignment.

The manager may take corrective action where the distribution of work or operational status requires attention.

### 5.4 Subprocess 4 – Agent Reassignment and Responsibility Transfer

When an agent becomes unavailable, leaves the organization or is no longer responsible for a particular record, the system supports controlled reassignment.

The process ensures:

- Existing ownership is identified.
- A reassignment reason is recorded.
- The new agent is selected.
- Pending activities are reviewed.
- Relevant history is retained.
- The new owner receives the required context.
- Assignment records are updated.

---

## 6. Detailed To-Be Workflow

### 6.1 Stage 1 – Maintain Agent Profile

**Responsible Role:** System Administrator / Authorized Manager

The authorized user creates or updates the agent profile.

The profile captures:

- Agent ID.
- Agent name.
- Contact details.
- Role.
- Operational status.
- Areas of familiarity.
- Property segments handled.
- Assignment eligibility.
- Availability.
- Profile creation and update details.

The system generates a unique agent identifier.

An agent profile must be active and eligible before the agent can receive new assignments.

### 6.2 Stage 2 – Update Agent Availability

The agent or authorized manager updates availability according to the approved operating policy.

Proposed availability statuses include:

| Availability ID | Availability Status | Description |
|---|---|---|
| TAC-AVL-001 | Available | Eligible to receive new assignments. |
| TAC-AVL-002 | Busy / Limited Capacity | Can receive assignments subject to workload review. |
| TAC-AVL-003 | Temporarily Unavailable | Should not receive new assignments unless specifically authorized. |
| TAC-AVL-004 | On Leave | Not eligible for normal new assignments. |
| TAC-AVL-005 | Inactive | Not eligible for operational assignments. |

The system records the status change, responsible user and effective timestamp.

Availability status should not automatically delete or close an agent's existing assignments.

### 6.3 Stage 3 – Receive Assignment Request

The assignment request may originate from:

- Enquiry Management (PG-004).
- Lead and Opportunity Management (PG-005).
- Management-directed reassignment.
- Other authorized operational workflows.

The system receives the record requiring assignment.

The assignment request includes:

- Record type.
- Record reference ID.
- Customer reference.
- Requirement summary.
- Relevant property or location information.
- Priority.
- Assignment reason.
- Existing owner, where applicable.

### 6.4 Stage 4 – Identify Eligible Agents

The system identifies agents who meet the configured eligibility criteria.

Eligibility checks may include:

- Agent is active.
- Agent is permitted to receive the relevant assignment type.
- Agent availability permits assignment.
- Agent has relevant operational familiarity.
- Assignment restrictions are satisfied.
- Workload is within configured limits, where such limits are defined.

The system displays eligible agents to the authorized user.

Where no eligible agent is available, the record remains in the unassigned queue.

### 6.5 Stage 5 – Evaluate Workload and Suitability

The Sales Manager or authorized user reviews the available assignment options.

Proposed evaluation criteria include:

| Evaluation Factor | Description |
|---|---|
| Availability | Whether the agent can take additional work. |
| Current Workload | Number and nature of existing responsibilities. |
| Geographic Familiarity | Familiarity with the relevant property location. |
| Property Segment | Experience with the relevant residential segment. |
| Customer Continuity | Existing relationship with the customer. |
| Priority | Urgency and importance of the assignment. |
| Assignment Restrictions | Any configured restrictions or exclusions. |

The system may display workload information and suggested eligible agents.

Final assignment remains subject to the configured authorization model.

### 6.6 Stage 6 – Assign Work to Agent

The authorized user selects an eligible agent and confirms assignment.

The system records:

- Assigned record.
- Previous owner, where applicable.
- New agent.
- Assigned by.
- Assignment date and time.
- Assignment method.
- Assignment reason.
- Assignment status.

The assigned agent becomes responsible for the next required operational action.

### 6.7 Stage 7 – Notify Agent and Record Acknowledgement

The system makes the new assignment visible to the agent.

Where notification functionality is enabled, the system sends an in-platform notification.

The agent reviews the assigned record.

If assignment acknowledgement is configured, the agent may:

- Acknowledge the assignment.
- Request clarification.
- Raise an assignment conflict.
- Escalate an issue.

An acknowledgement requirement must not be assumed to be a prerequisite for every assignment until business policy is confirmed.

### 6.8 Stage 8 – Monitor Assignment Status

The Sales Manager monitors the assignment register.

Potential monitoring indicators include:

- Unassigned records.
- Recently assigned records.
- Assignments awaiting acknowledgement.
- Records with no recent activity.
- Overdue follow-ups.
- Agents approaching configured workload limits.
- Assignments requiring intervention.

The system provides filters by agent, record type, priority and assignment status.

### 6.9 Stage 9 – Review Workload Distribution

The Sales Manager reviews the distribution of active work across agents.

The review considers both record volume and work complexity.

For example, an agent handling several active opportunities with scheduled site visits and negotiations may have a different workload from an agent handling the same number of newly created enquiries.

The system should support workload visibility without relying only on raw record counts.

### 6.10 Stage 10 – Identify Reassignment Requirement

Reassignment may be required when:

- An agent becomes unavailable.
- An agent leaves the organization.
- An assignment is incorrectly allocated.
- A customer requests a different contact person and the request is approved.
- Workload exceeds the agreed capacity.
- A manager identifies a coordination issue.
- The assigned agent cannot continue the responsibility.

The user records the reason for reassignment.

### 6.11 Stage 11 – Review Pending Responsibilities

Before reassignment is completed, the current record and related activities are reviewed.

The review considers:

- Open enquiries.
- Active leads.
- Active opportunities.
- Pending follow-ups.
- Upcoming site visits.
- Negotiation activities.
- Customer communication history.
- Outstanding tasks.
- Important notes and commitments.

The purpose is to ensure that the new owner receives sufficient information to continue the work.

### 6.12 Stage 12 – Select Replacement Agent

The authorized user selects a replacement agent based on eligibility and workload.

The system validates:

- New agent status.
- Availability.
- Assignment eligibility.
- Relevant operational restrictions.

If no suitable replacement is available, the record remains unassigned or is escalated according to the approved policy.

### 6.13 Stage 13 – Complete Reassignment

The system updates the responsible agent and maintains the previous ownership history.

The new agent receives visibility into the record and its relevant activities.

The reassignment event records:

- Previous agent.
- New agent.
- Reassignment reason.
- Reassigned by.
- Reassignment date.
- Pending responsibility summary.
- Status of transferred activities.

The system must not erase historical actions performed by the previous agent.

### 6.14 Stage 14 – Review and Reporting

Management reviews assignment performance and operational coordination.

The system provides reports on:

- Assignment distribution.
- Unassigned workload.
- Agent availability.
- Workload by agent.
- Reassignment frequency.
- Pending activities.
- Overdue activities.
- Assignment turnaround time.
- Workload ageing.

---

## 7. Agent Profile and Availability Framework

### 7.1 Agent Profile Attributes

| Data ID | Attribute | Description | Requirement |
|---|---|---|---|
| TAC-D-001 | Agent ID | Unique agent reference. | Mandatory, system-generated. |
| TAC-D-002 | Agent Name | Agent's full name. | Mandatory. |
| TAC-D-003 | Contact Number | Primary contact number. | Required as per organizational policy. |
| TAC-D-004 | Email Address | Official or approved email address. | Required as per organizational policy. |
| TAC-D-005 | Role | Assigned organizational role. | Mandatory. |
| TAC-D-006 | Agent Status | Active, inactive or other approved status. | Mandatory. |
| TAC-D-007 | Availability Status | Current availability. | Mandatory. |
| TAC-D-008 | Area Familiarity | Locations the agent is familiar with. | Optional/configurable. |
| TAC-D-009 | Property Segment | Residential property segments handled. | Optional/configurable. |
| TAC-D-010 | Assignment Eligibility | Assignment categories permitted. | Mandatory. |
| TAC-D-011 | Workload Limit | Configured workload reference, if used. | Optional. |
| TAC-D-012 | Created Date | Profile creation timestamp. | System-generated. |
| TAC-D-013 | Last Updated Date | Most recent profile update. | System-generated. |
| TAC-D-014 | Profile Notes | Relevant operational notes. | Optional. |

### 7.2 Agent Operational Status

| Status ID | Agent Status | Description |
|---|---|---|
| TAC-AST-001 | Active | Agent is eligible for operational responsibilities subject to availability. |
| TAC-AST-002 | Inactive | Agent should not receive new assignments. |
| TAC-AST-003 | Pending Activation | Agent profile is created but not yet approved for operational assignment. |

### 7.3 Availability and Active Status

The system must distinguish between an agent's operational status and availability.

For example:

- An agent can be Active but Temporarily Unavailable.
- An agent can be Active and Available.
- An agent marked Inactive must not receive new assignments regardless of the availability field.

This distinction prevents inconsistent assignment decisions.

---

## 8. Assignment Framework

### 8.1 Assignment Types

| Assignment Type ID | Assignment Type | Description |
|---|---|---|
| TAC-AT-001 | Enquiry Assignment | Allocation of a new or existing enquiry. |
| TAC-AT-002 | Lead Assignment | Allocation of a qualified lead. |
| TAC-AT-003 | Opportunity Assignment | Allocation of an active opportunity. |
| TAC-AT-004 | Reassignment | Transfer of an existing responsibility. |
| TAC-AT-005 | Temporary Coverage | Temporary responsibility during agent unavailability, subject to policy. |

### 8.2 Assignment Methods

| Method ID | Assignment Method | Description |
|---|---|---|
| TAC-AM-001 | Manual Assignment | Authorized manager selects the agent. |
| TAC-AM-002 | Rule-Assisted Assignment | System suggests agents based on configured eligibility and workload criteria. |
| TAC-AM-003 | Reassignment | Existing ownership is transferred to another agent. |

Rule-assisted assignment is proposed as a capability. Fully automated assignment is not assumed for the initial release.

### 8.3 Assignment Statuses

| Status ID | Assignment Status | Description |
|---|---|---|
| TAC-ASS-001 | Unassigned | Work is awaiting agent allocation. |
| TAC-ASS-002 | Assigned | Work has been allocated to an agent. |
| TAC-ASS-003 | Acknowledgement Pending | Agent acknowledgement is required and awaited. |
| TAC-ASS-004 | Acknowledged | Agent has acknowledged the assignment. |
| TAC-ASS-005 | Reassignment Pending | Assignment change is being processed. |
| TAC-ASS-006 | Reassigned | Responsibility transferred to a new agent. |
| TAC-ASS-007 | Escalated | Assignment requires management intervention. |
| TAC-ASS-008 | Completed | Assignment responsibility has reached its defined completion point. |

Assignment status is separate from the underlying enquiry, lead or opportunity lifecycle status.

---

## 9. Workload Management

### 9.1 Workload Visibility

The system should provide a consolidated workload view for each agent.

The view may include:

- Assigned enquiries.
- Active leads.
- Active opportunities.
- Pending follow-ups.
- Overdue follow-ups.
- Upcoming site visits.
- Active negotiations.
- Records awaiting updates.
- Records requiring management attention.

### 9.2 Workload Assessment

Workload assessment should consider more than the total number of records.

The proposed model considers:

1. Record count.
2. Record type.
3. Priority.
4. Current lifecycle stage.
5. Pending activity volume.
6. Upcoming commitments.
7. Agent availability.
8. Complexity of the customer requirement.
9. Geographic distribution of work, where relevant.

### 9.3 Workload Indicators

| Indicator ID | Indicator | Description |
|---|---|---|
| TAC-WL-001 | Active Enquiry Count | Number of enquiries assigned to the agent and still requiring action. |
| TAC-WL-002 | Active Lead Count | Number of active leads owned by the agent. |
| TAC-WL-003 | Active Opportunity Count | Number of active opportunities owned by the agent. |
| TAC-WL-004 | Pending Follow-Up Count | Number of pending follow-up activities. |
| TAC-WL-005 | Overdue Activity Count | Number of activities past their due date. |
| TAC-WL-006 | Upcoming Commitment Count | Number of upcoming site visits or other scheduled activities. |
| TAC-WL-007 | Unacknowledged Assignment Count | Assignments awaiting acknowledgement where enabled. |
| TAC-WL-008 | Assignment Ageing | Time elapsed since assignment. |

These indicators provide operational visibility. They should not be treated as a definitive measure of individual performance without contextual review.

---

## 10. Decision Gateways

| Decision ID | Decision Point | Evaluation | Possible Outcomes |
|---|---|---|---|
| TAC-DEC-001 | Is the agent profile active? | Agent operational status. | Eligible / Not Eligible. |
| TAC-DEC-002 | Is the agent available? | Current availability status. | Consider for Assignment / Exclude. |
| TAC-DEC-003 | Is the agent eligible for the assignment type? | Role and assignment restrictions. | Eligible / Not Eligible. |
| TAC-DEC-004 | Is the agent's workload acceptable? | Configured workload indicators. | Consider / Review / Exclude. |
| TAC-DEC-005 | Is a suitable agent available? | Eligible agent list. | Assign / Keep Unassigned / Escalate. |
| TAC-DEC-006 | Is manager approval required? | Assignment policy and exception conditions. | Approve / Reject / Further Review. |
| TAC-DEC-007 | Is acknowledgement required? | Configured business policy. | Await Acknowledgement / Continue. |
| TAC-DEC-008 | Is reassignment necessary? | Availability, workload or operational reason. | Reassign / Retain Current Owner. |
| TAC-DEC-009 | Are pending responsibilities identified? | Review of activities and open records. | Transfer / Request Additional Review. |
| TAC-DEC-010 | Is a suitable replacement agent available? | Eligibility and workload. | Complete Reassignment / Escalate. |
| TAC-DEC-011 | Is the agent eligible for new assignments? | Agent status and availability. | Allow / Restrict. |
| TAC-DEC-012 | Does the assignment require escalation? | Unassigned ageing or unresolved conflict. | Escalate / Continue Normal Handling. |

---

## 11. Business Rules

| Rule ID | Business Rule | Enforcement |
|---|---|---|
| TAC-BR-001 | Every agent must have a unique agent ID. | System-generated identifier. |
| TAC-BR-002 | Only authorized users may create or modify agent profiles. | Role-based access. |
| TAC-BR-003 | An inactive agent must not receive new assignments. | Assignment validation. |
| TAC-BR-004 | An unavailable agent must be excluded from normal assignment recommendations. | Eligibility validation. |
| TAC-BR-005 | Existing assignments must remain visible when an agent becomes unavailable. | Record retention. |
| TAC-BR-006 | Every active enquiry, lead or opportunity requiring agent ownership must have a responsible agent or an explicit unassigned/escalated state. | Ownership validation. |
| TAC-BR-007 | Only authorized roles may assign or reassign work. | Access control. |
| TAC-BR-008 | Assignment must record the assigned user and timestamp. | Audit trail. |
| TAC-BR-009 | Assignment criteria must be applied consistently according to approved configuration. | Assignment governance. |
| TAC-BR-010 | Workload information should be considered before new assignments are made. | Manager review. |
| TAC-BR-011 | Workload limits, if configured, must be maintained by authorized users. | Configuration control. |
| TAC-BR-012 | Assignment recommendations must not override explicit assignment restrictions. | Eligibility validation. |
| TAC-BR-013 | Manual assignment must be supported for authorized exceptions. | Assignment capability. |
| TAC-BR-014 | Assignment acknowledgement must only be mandatory when enabled by business policy. | Workflow configuration. |
| TAC-BR-015 | Reassignment must include a recorded reason. | Mandatory conditional field. |
| TAC-BR-016 | Reassignment must retain previous ownership history. | Audit trail. |
| TAC-BR-017 | Pending activities must remain linked to their underlying business records during reassignment. | Relationship preservation. |
| TAC-BR-018 | Reassignment must not erase historical activities performed by the previous agent. | History protection. |
| TAC-BR-019 | A replacement agent must meet assignment eligibility criteria. | Assignment validation. |
| TAC-BR-020 | Records must remain accessible to authorized managers during reassignment. | Access control. |
| TAC-BR-021 | Unassigned work must be visible in the designated assignment queue. | Queue monitoring. |
| TAC-BR-022 | Unassigned work exceeding configured thresholds must be flagged for review. | Escalation control. |
| TAC-BR-023 | Agent availability changes must record the effective date and responsible user. | Audit trail. |
| TAC-BR-024 | Agent deactivation must trigger a review of active assignments. | Deactivation control. |
| TAC-BR-025 | Temporary coverage must not permanently replace ownership unless formally reassigned. | Ownership governance. |
| TAC-BR-026 | Assignment completion must not automatically close the underlying enquiry, lead or opportunity. | Lifecycle separation. |
| TAC-BR-027 | Managers must be able to review workload across eligible agents. | Reporting access. |
| TAC-BR-028 | Assignment history must be retained according to the approved data-retention policy. | Data governance. |
| TAC-BR-029 | The system must distinguish agent operational status from availability status. | Data validation. |
| TAC-BR-030 | Workload indicators must not be interpreted as standalone performance ratings. | Reporting governance. |

---

## 12. Data Requirements

### 12.1 Agent Data

| Data ID | Attribute | Description | Requirement |
|---|---|---|---|
| TAC-D-015 | Agent Status Updated By | User who last changed the agent's operational status. | System-generated. |
| TAC-D-016 | Availability Effective Date | Date and time availability becomes effective. | System-generated or validated. |
| TAC-D-017 | Availability Updated By | User responsible for the availability change. | System-generated. |

### 12.2 Assignment Data

| Data ID | Attribute | Description | Requirement |
|---|---|---|---|
| TAC-D-018 | Assignment ID | Unique assignment reference. | Mandatory, system-generated. |
| TAC-D-019 | Assignment Type | Enquiry, lead, opportunity or other approved type. | Mandatory. |
| TAC-D-020 | Business Record ID | Reference to the assigned record. | Mandatory. |
| TAC-D-021 | Assigned Agent ID | Current responsible agent. | Mandatory when assigned. |
| TAC-D-022 | Previous Agent ID | Previous owner where reassignment occurs. | Conditional. |
| TAC-D-023 | Assigned By | User who performed assignment. | System-generated. |
| TAC-D-024 | Assignment Date | Date and time of assignment. | System-generated. |
| TAC-D-025 | Assignment Method | Manual, rule-assisted or reassignment. | Mandatory. |
| TAC-D-026 | Assignment Status | Current assignment status. | Mandatory. |
| TAC-D-027 | Assignment Reason | Reason for assignment or reassignment. | Conditional. |
| TAC-D-028 | Acknowledgement Date | Date and time of agent acknowledgement. | Conditional. |
| TAC-D-029 | Reassignment Date | Date and time of reassignment. | Conditional. |
| TAC-D-030 | Assignment Notes | Supporting operational notes. | Optional. |

### 12.3 Workload Data

| Data ID | Attribute | Description | Requirement |
|---|---|---|---|
| TAC-D-031 | Active Enquiry Count | Current active enquiry workload. | Derived. |
| TAC-D-032 | Active Lead Count | Current active lead workload. | Derived. |
| TAC-D-033 | Active Opportunity Count | Current active opportunity workload. | Derived. |
| TAC-D-034 | Pending Follow-Up Count | Pending follow-up activity count. | Derived. |
| TAC-D-035 | Overdue Activity Count | Overdue activity count. | Derived. |
| TAC-D-036 | Upcoming Commitment Count | Upcoming scheduled activity count. | Derived. |
| TAC-D-037 | Workload Indicator | Consolidated workload information. | Derived/configurable. |
| TAC-D-038 | Last Workload Refresh | Last calculation or refresh timestamp. | System-generated. |

### 12.4 History and Audit Data

The system should maintain:

- Agent profile change history.
- Availability change history.
- Agent activation and deactivation history.
- Assignment history.
- Reassignment history.
- Assignment acknowledgement history.
- Assignment escalation history.
- Workload review history where required.
- User and timestamp for significant events.

---

## 13. Exception and Alternative Flow Management

| Exception ID | Scenario | Expected Response |
|---|---|---|
| TAC-EX-001 | No active agent profile exists. | Prevent assignment and escalate configuration issue. |
| TAC-EX-002 | No eligible agent is available. | Retain work in unassigned queue. |
| TAC-EX-003 | All eligible agents exceed configured workload limits. | Escalate for managerial decision. |
| TAC-EX-004 | Agent becomes unavailable after assignment. | Flag active responsibilities for review. |
| TAC-EX-005 | Agent is deactivated. | Identify active assignments and initiate reassignment review. |
| TAC-EX-006 | Agent does not acknowledge assignment where acknowledgement is required. | Flag pending acknowledgement and apply escalation policy. |
| TAC-EX-007 | Agent disputes an assignment. | Record issue and route to authorized manager. |
| TAC-EX-008 | Assignment is made to an ineligible agent. | Block assignment or require authorized exception handling. |
| TAC-EX-009 | Workload information is unavailable or outdated. | Display data limitation and require manager review. |
| TAC-EX-010 | Reassignment is initiated without a reason. | Prevent completion until required information is entered. |
| TAC-EX-011 | Replacement agent is not eligible. | Prevent reassignment to the selected agent. |
| TAC-EX-012 | Pending activities are not identified. | Require responsibility review before transfer. |
| TAC-EX-013 | Two managers attempt conflicting assignments. | Apply controlled update and retain audit history. |
| TAC-EX-014 | Assignment record cannot be linked to the underlying business record. | Prevent completion and flag data integrity issue. |
| TAC-EX-015 | Agent becomes unavailable during an active customer engagement. | Support continuity planning and manager-directed reassignment. |
| TAC-EX-016 | Unassigned work remains unresolved beyond the configured threshold. | Escalate to the designated manager. |

---

## 14. Functional Capabilities

| Capability ID | Functional Capability | Description |
|---|---|---|
| TAC-FC-001 | Agent Profile Management | Create, view and update agent profiles. |
| TAC-FC-002 | Agent Status Management | Maintain active, inactive and pending activation statuses. |
| TAC-FC-003 | Agent Availability Management | Record and update agent availability. |
| TAC-FC-004 | Assignment Eligibility Management | Maintain approved assignment eligibility criteria. |
| TAC-FC-005 | Assignment Request Management | Receive assignment requests from related processes. |
| TAC-FC-006 | Agent Selection | Display eligible agents for assignment. |
| TAC-FC-007 | Manual Assignment | Allow authorized users to allocate work. |
| TAC-FC-008 | Rule-Assisted Assignment | Suggest suitable agents using configured criteria. |
| TAC-FC-009 | Workload Visibility | Display current workload by agent. |
| TAC-FC-010 | Assignment Confirmation | Record confirmed assignment details. |
| TAC-FC-011 | Assignment Notification | Make new assignments visible to the responsible agent. |
| TAC-FC-012 | Assignment Acknowledgement | Capture acknowledgement where configured. |
| TAC-FC-013 | Assignment Queue | Display unassigned and pending assignments. |
| TAC-FC-014 | Assignment Monitoring | Monitor assignment ageing and pending action. |
| TAC-FC-015 | Agent Workload Dashboard | Display workload and activity indicators. |
| TAC-FC-016 | Reassignment Management | Transfer responsibility between agents. |
| TAC-FC-017 | Responsibility Transfer | Preserve activities and supporting context during reassignment. |
| TAC-FC-018 | Assignment Escalation | Escalate unresolved assignment exceptions. |
| TAC-FC-019 | Assignment History | Maintain assignment and reassignment history. |
| TAC-FC-020 | Agent Workload Reporting | Generate workload and allocation reports. |
| TAC-FC-021 | Agent Deactivation Review | Identify active responsibilities when an agent is deactivated. |

---

## 15. Process Controls

| Control ID | Control | Control Purpose |
|---|---|---|
| TAC-CTRL-001 | Agent profile validation | Prevents incomplete or invalid agent records. |
| TAC-CTRL-002 | Agent eligibility validation | Ensures assignment is restricted to eligible agents. |
| TAC-CTRL-003 | Availability validation | Prevents routine assignment to unavailable agents. |
| TAC-CTRL-004 | Assignment authorization | Restricts assignment activity to authorized users. |
| TAC-CTRL-005 | Workload visibility | Supports informed allocation decisions. |
| TAC-CTRL-006 | Assignment history | Maintains ownership traceability. |
| TAC-CTRL-007 | Unassigned queue monitoring | Prevents unassigned work from becoming invisible. |
| TAC-CTRL-008 | Acknowledgement monitoring | Highlights assignments awaiting acknowledgement where enabled. |
| TAC-CTRL-009 | Reassignment reason validation | Ensures reassignment decisions are documented. |
| TAC-CTRL-010 | Responsibility transfer review | Protects continuity of customer engagement. |
| TAC-CTRL-011 | Historical activity preservation | Retains previous agent actions. |
| TAC-CTRL-012 | Agent deactivation control | Identifies responsibilities requiring reassignment. |
| TAC-CTRL-013 | Escalation monitoring | Highlights unresolved assignment exceptions. |
| TAC-CTRL-014 | Workload data freshness | Identifies stale or unavailable workload information. |
| TAC-CTRL-015 | Access and audit control | Restricts sensitive assignment and agent data to authorized roles. |

---

## 16. Performance Measurement and KPIs

| KPI ID | KPI | Measurement Approach |
|---|---|---|
| TAC-KPI-001 | Agent Assignment Coverage | Assigned active records ÷ active records requiring assignment × 100. |
| TAC-KPI-002 | Assignment Turnaround Time | Time between assignment request creation and assignment completion. |
| TAC-KPI-003 | Unassigned Work Rate | Unassigned records requiring assignment ÷ total active records requiring assignment × 100. |
| TAC-KPI-004 | Assignment Acknowledgement Rate | Acknowledged assignments ÷ assignments requiring acknowledgement × 100. |
| TAC-KPI-005 | Average Active Workload per Agent | Total active assigned workload ÷ eligible active agents, using the agreed workload definition. |
| TAC-KPI-006 | Workload Distribution Variation | Variation in workload indicators across eligible agents. |
| TAC-KPI-007 | Reassignment Rate | Reassigned records ÷ total assigned records × 100. |
| TAC-KPI-008 | Reassignment Turnaround Time | Time between reassignment initiation and completion. |
| TAC-KPI-009 | Overdue Activity Distribution | Overdue activities by agent and reporting period. |
| TAC-KPI-010 | Agent Availability Coverage | Available eligible agents ÷ active eligible agents × 100. |
| TAC-KPI-011 | Unassigned Work Ageing | Average time records remain in the unassigned queue. |
| TAC-KPI-012 | Assignment Exception Rate | Assignment requests encountering defined exceptions ÷ total assignment requests × 100. |
| TAC-KPI-013 | Agent Workload Record Completeness | Agent profiles meeting required information standards ÷ active agent profiles × 100. |

### KPI Governance

- KPI definitions must be validated before implementation.
- Workload calculations must account for record type and complexity where appropriate.
- Agent count and availability rules must be standardized.
- Reporting must distinguish operational workload indicators from employee performance ratings.
- Baselines and targets must be established using agreed business data.

---

## 17. Integration with Other Process Groups

| Related Process Group | Integration | Information Exchanged |
|---|---|---|
| PG-004 – Enquiry Management | New enquiries may require agent assignment. | Enquiry ID, customer, priority and requirement summary. |
| PG-005 – Lead and Opportunity Management | Qualified leads and opportunities require ownership. | Lead ID, opportunity ID, customer and assignment context. |
| PG-007 – Follow-up Management | Agent responsibilities include assigned follow-up activities. | Agent ID, task owner, due date and activity status. |
| PG-009 – Site Visit Management | Agents may coordinate and attend property visits. | Assigned agent, visit schedule and property reference. |
| PG-010 – Negotiation Management | Agents may be responsible for negotiation coordination. | Opportunity reference, responsible agent and activity status. |
| PG-012 – Management Reporting | Agent workload and assignment information supports management dashboards. | Assignment counts, workload and activity indicators. |
| PG-013 – User and Access Administration | Agent system accounts and permissions are managed through access administration. | User ID, role, account status and permissions. |

### 17.1 Key Handoffs

| Handoff ID | From | To | Handoff Event | Information |
|---|---|---|---|---|
| TAC-HO-001 | PG-004 | PG-006 | Enquiry requires agent ownership. | Enquiry and customer information. |
| TAC-HO-002 | PG-005 | PG-006 | Lead or opportunity requires assignment or reassignment. | Lead/opportunity reference and assignment context. |
| TAC-HO-003 | PG-006 | PG-007 | Agent receives responsibility for follow-up activity. | Agent ID, activity and due date. |
| TAC-HO-004 | PG-006 | PG-009 | Agent responsibility is required for a site visit. | Agent ID, property and visit details. |
| TAC-HO-005 | PG-006 | PG-010 | Agent responsibility is required for negotiation coordination. | Agent ID and opportunity reference. |
| TAC-HO-006 | PG-006 | PG-012 | Assignment and workload information becomes available for reporting. | Agent and assignment information. |
| TAC-HO-007 | PG-006 | PG-013 | Agent account or access status requires administration. | Agent reference and access request. |

---

## 18. AS-IS to To-Be Improvement Mapping

| AS-IS Observation / Potential Issue | To-Be Improvement | Expected Benefit |
|---|---|---|
| Agent information may be maintained in separate records. | Introduce centralized agent profiles. | Improved agent information availability. |
| Availability may not be visible during assignment. | Maintain explicit availability statuses. | Better assignment decisions. |
| Assignment may depend on informal communication. | Centralize assignment requests and confirmations. | Improved accountability. |
| Workload may not be consistently visible. | Provide workload indicators and dashboards. | Better workload distribution. |
| Reassignment may not preserve responsibility history. | Introduce controlled reassignment and audit trail. | Better continuity and traceability. |
| Unassigned work may not be centrally monitored. | Introduce an unassigned work queue. | Improved assignment coverage. |
| Agent activity may be difficult to review across records. | Provide consolidated workload views. | Better operational coordination. |
| Deactivation may leave active work without clear ownership. | Introduce responsibility review during deactivation. | Reduced risk of abandoned work. |

---

## 19. Proposed User Experience Considerations

The following screens or interface areas should support the process:

1. **Agent Register**
   - Search and view agent records.
   - Display active status and availability.
   - Filter by role, area and assignment eligibility.

2. **Agent Profile**
   - Maintain contact and operational details.
   - Update status and availability.
   - View assigned work and history.

3. **Assignment Queue**
   - Display records awaiting assignment.
   - Filter by record type and priority.
   - Highlight ageing and escalated records.

4. **Agent Selection Screen**
   - Display eligible agents.
   - Show relevant availability and workload information.
   - Support manual selection and confirmation.

5. **Assignment Details**
   - Display assigned record and responsible agent.
   - Record assignment reason and method.
   - Maintain assignment history.

6. **Agent Workload Dashboard**
   - Display active enquiries, leads and opportunities.
   - Show pending and overdue activities.
   - Provide a workload summary.

7. **Reassignment Screen**
   - Display current ownership.
   - Capture reassignment reason.
   - Identify pending responsibilities.
   - Select replacement agent.

8. **Management Coordination Dashboard**
   - Display workload distribution.
   - Highlight unassigned records.
   - Show agent availability.
   - Identify assignment exceptions.

These interface areas are proposed functional design considerations and will be elaborated during solution design.

---

## 20. Non-Functional Considerations

| Category | Requirement Consideration |
|---|---|
| Security | Restrict agent profile and assignment operations according to user permissions. |
| Data Integrity | Maintain valid links between agents and assigned business records. |
| Auditability | Retain assignment, reassignment and availability change history. |
| Performance | Support efficient filtering and retrieval of assignment information. |
| Usability | Present agent workload and availability in a clear and actionable format. |
| Reliability | Preserve assignment records during normal system operations. |
| Maintainability | Support configurable assignment rules and workload indicators. |
| Scalability | Support an increasing number of agents and operational assignments. |
| Availability | Make assignment information accessible during agreed operating periods. |
| Privacy | Restrict access to employee-related information to authorized users. |

---

## 21. Dependencies

| Dependency ID | Dependency | Related Process / Area |
|---|---|---|
| TAC-DEP-001 | Agent records must be available and maintained. | Agent Master Data |
| TAC-DEP-002 | User accounts and role permissions must be established. | PG-013 |
| TAC-DEP-003 | Enquiry records must provide assignment context. | PG-004 |
| TAC-DEP-004 | Lead and opportunity records must support agent ownership. | PG-005 |
| TAC-DEP-005 | Follow-up activities must be associated with responsible agents. | PG-007 |
| TAC-DEP-006 | Site visit activities must support agent responsibility. | PG-009 |
| TAC-DEP-007 | Negotiation activities must support agent ownership where applicable. | PG-010 |
| TAC-DEP-008 | Workload indicators require reliable operational records. | PG-004, PG-005, PG-007, PG-009, PG-010 |
| TAC-DEP-009 | Notification functionality is required for system-generated assignment alerts. | Platform Capability |
| TAC-DEP-010 | Management reporting requires assignment and history data. | PG-012 |

---

## 22. Assumptions

| Assumption ID | Assumption | Validation Requirement |
|---|---|---|
| TAC-ASM-001 | Real estate agents are the primary operational users receiving assignments. | Confirm organizational roles. |
| TAC-ASM-002 | Sales Managers or authorized managers oversee assignment decisions. | Confirm authority structure. |
| TAC-ASM-003 | Agents may be assigned enquiries, leads and opportunities. | Confirm ownership model. |
| TAC-ASM-004 | An agent's availability can change over time. | Confirm availability management approach. |
| TAC-ASM-005 | Agent workload is a relevant factor in assignment decisions. | Validate workload calculation. |
| TAC-ASM-006 | Manual assignment is required even if rule-assisted recommendations are introduced. | Confirm operating preference. |
| TAC-ASM-007 | Reassignment should preserve historical ownership and activity information. | Confirm audit expectations. |
| TAC-ASM-008 | Some assignments may require acknowledgement. | Confirm acknowledgement policy. |
| TAC-ASM-009 | Agent operational status is separate from system user-account status. | Confirm relationship with access administration. |

---

## 23. Constraints

| Constraint ID | Constraint | Impact |
|---|---|---|
| TAC-CON-001 | Actual agent headcount and organizational structure are not confirmed. | Agent hierarchy and configuration remain provisional. |
| TAC-CON-002 | Assignment policies and workload limits are not yet approved. | Assignment logic remains configurable. |
| TAC-CON-003 | No validated workload baseline is available. | Workload targets cannot yet be defined. |
| TAC-CON-004 | External notification integrations are not established. | Initial notifications may be limited to in-platform functionality. |
| TAC-CON-005 | HR and payroll functions are outside the project scope. | Agent profiles must remain operational rather than full HR records. |
| TAC-CON-006 | Automated assignment decisions require validated business rules. | Initial release should retain authorized managerial oversight. |

---

## 24. Open Questions for Business Validation

| Question ID | Open Question | Area |
|---|---|---|
| TAC-OQ-001 | What agent roles and reporting hierarchy should be maintained? | Organization |
| TAC-OQ-002 | Who is authorized to create and deactivate agent profiles? | Governance |
| TAC-OQ-003 | Which agent availability statuses should be supported? | Availability |
| TAC-OQ-004 | How frequently should agent availability be updated? | Availability |
| TAC-OQ-005 | Should agents update their own availability? | User Responsibilities |
| TAC-OQ-006 | What assignment types require managerial approval? | Assignment |
| TAC-OQ-007 | Should new enquiries be assigned manually or through rule-assisted recommendations? | Assignment |
| TAC-OQ-008 | Which criteria should determine agent eligibility? | Assignment |
| TAC-OQ-009 | Should geographic familiarity influence agent assignment? | Assignment |
| TAC-OQ-010 | How should workload be calculated across enquiries, leads and opportunities? | Workload |
| TAC-OQ-011 | Should different record types carry different workload weights? | Workload |
| TAC-OQ-012 | Are workload limits required for individual agents? | Workload |
| TAC-OQ-013 | Should assignment acknowledgement be mandatory? | Acknowledgement |
| TAC-OQ-014 | What period should be allowed for assignment acknowledgement? | Acknowledgement |
| TAC-OQ-015 | Who can initiate and approve reassignment? | Reassignment |
| TAC-OQ-016 | Should customers be informed when their assigned agent changes? | Communication |
| TAC-OQ-017 | How should pending follow-ups and site visits be transferred? | Responsibility Transfer |
| TAC-OQ-018 | What should happen to active assignments when an agent is deactivated? | Agent Lifecycle |
| TAC-OQ-019 | What thresholds should trigger escalation of unassigned work? | Escalation |
| TAC-OQ-020 | Which workload indicators should be visible to agents versus managers? | Reporting |

---

## 25. Traceability

| Related Reference | Relationship |
|---|---|
| PC-PI-002 | Addresses potential operational coordination and responsibility visibility issues. |
| PC-PI-003 | Supports agent coordination, follow-up management and reduced manual operational effort. |
| PC-PI-005 | Aligns with the defined agent management and assignment functional scope. |
| PC-BAP-001 | Follows the approved Business Analysis Approach framework. |
| PC-BAP-005 | Applies requirements traceability and change management principles. |
| PC-PA-001 | Aligns with PG-006 and process IDs PR-021 to PR-024. |
| PC-PA-011 | Uses the AS-IS Agent Assignment and Coordination analysis as the current-state reference. |
| PC-PA-029 | Follows the To-Be process framework and future-state design principles. |
| PC-PA-033 | Supports assignment needs arising from enquiry management. |
| PC-PA-034 | Supports lead and opportunity ownership requirements. |

---

## 26. Entry and Exit Criteria

### 26.1 Process Entry Criteria

The process may begin when:

- A new enquiry requires assignment.
- A lead or opportunity requires ownership.
- An existing assignment requires review.
- Agent availability changes.
- A manager initiates reassignment.
- An agent profile requires creation, update or deactivation.

### 26.2 Assignment Exit Criteria

Assignment is completed when:

- An eligible agent is selected.
- Assignment information is recorded.
- The underlying record reflects the correct owner.
- The agent is informed through the configured mechanism.
- Required acknowledgement is recorded where applicable.

### 26.3 Reassignment Exit Criteria

Reassignment is completed when:

- The reassignment reason is recorded.
- A replacement agent is validated.
- Pending responsibilities are reviewed.
- Ownership is updated.
- Previous assignment history is preserved.
- The new agent receives the necessary information.
- Any required notification is completed.

### 26.4 Agent Deactivation Exit Criteria

Agent deactivation is operationally complete when:

- The agent is marked inactive.
- New assignments are restricted.
- Existing assignments are identified.
- Required responsibilities are transferred or otherwise addressed.
- Historical records remain accessible according to permissions.

---

## 27. Expected Business Benefits

The proposed future-state process is expected to support:

1. Centralized agent information management.
2. Better visibility into agent availability.
3. More consistent work allocation.
4. Improved ownership of customer enquiries and opportunities.
5. Better understanding of workload distribution.
6. Reduced risk of work remaining unassigned.
7. Improved continuity during agent unavailability or reassignment.
8. Better monitoring of pending operational responsibilities.
9. Improved management oversight.
10. Stronger auditability of assignment decisions.

Benefits should be evaluated after implementation using agreed baseline measures and business-approved targets.

---

## 28. Validation and Approval

### 28.1 Validation Checklist

| Validation Area | Validation Status |
|---|---|
| Agent profile attributes | Proposed – Pending validation |
| Agent operational status | Proposed – Pending validation |
| Agent availability model | Pending business validation |
| Assignment types | Proposed – Pending validation |
| Assignment authorization | Pending business validation |
| Assignment criteria | Pending business validation |
| Workload calculation | Pending business validation |
| Assignment acknowledgement | Pending business validation |
| Reassignment workflow | Proposed – Pending validation |
| Responsibility transfer | Pending business validation |
| Agent deactivation controls | Pending business validation |
| Assignment escalation thresholds | Pending business validation |
| Workload reporting | Pending business validation |
| Integration with user access administration | Pending validation |

### 28.2 Review and Approval

| Role | Name | Status | Date |
|---|---|---|---|
| Business Analyst | Rushikesh Gaikwad | Prepared | 04 December 2026 |
| Business Owner / Sponsor | To be confirmed | Pending Review | TBD |
| Sales Manager | To be confirmed | Pending Review | TBD |
| Project Manager / Delivery Lead | To be confirmed | Pending Review | TBD |

---

## 29. Conclusion

The proposed To-Be Agent Assignment and Coordination process establishes a centralized approach for maintaining agent information, allocating operational responsibilities, monitoring workload and managing changes in ownership.

The process provides the operational foundation for assigning enquiries, leads and opportunities to appropriate agents while maintaining visibility into availability, workload, pending activities and assignment history.

It also establishes the coordination and integration requirements necessary for effective collaboration across enquiry management, lead management, follow-up management, site visit management, negotiation and reporting.

The design will serve as the future-state business reference for subsequent requirements elaboration, process diagrams, user stories and solution design.

**Next Process Design:** To-Be Follow-up Management Process Design (PG-007).
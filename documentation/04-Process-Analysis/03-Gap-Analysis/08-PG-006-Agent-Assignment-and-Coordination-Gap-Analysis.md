# PG-006 – Agent Assignment and Coordination Gap Analysis

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | PG-006 – Agent Assignment and Coordination Gap Analysis |
| Document ID | PC-PA-063 |
| Process Group | PG-006 – Agent Assignment and Coordination |
| Process IDs | PR-021 to PR-024 |
| Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Creation Date | 01 January 2027 |
| Review Status | Pending Review |
| Approval Status | Pending Approval |
| Classification | Project Documentation |

---

# 1. Introduction

## 1.1 Purpose

This document presents the gap analysis for **PG-006 – Agent Assignment and Coordination** within the PropConnect project.

The purpose is to compare the AS-IS process reference model with the proposed To-Be process design and identify candidate gaps relating to agent allocation, assignment criteria, workload management, responsibility ownership, reassignment, coordination and management oversight.

The assessment considers how the business can allocate agents to customers, enquiries, leads, opportunities and related activities while maintaining accountability and continuity throughout the property consultancy lifecycle.

## 1.2 Background

Real estate consultancy operations may involve multiple agents handling different customers, property requirements, enquiries and potential transactions.

Agent assignment and coordination are important because they establish responsibility for customer engagement and ensure that business activities are performed by appropriate users.

The future-state PropConnect solution proposes structured agent profiles, assignment controls, ownership visibility, workload monitoring, reassignment history and management oversight.

The effectiveness of these capabilities depends on clearly defined roles, business rules, agent availability information and integration with related processes.

## 1.3 Objectives

The objectives of this gap analysis are to:

1. Evaluate the agent assignment approach represented in the AS-IS process.
2. Identify gaps in agent profile and operational information management.
3. Assess assignment criteria and eligibility rules.
4. Identify gaps in assignment ownership and accountability.
5. Evaluate agent availability and workload considerations.
6. Assess assignment and reassignment controls.
7. Identify gaps in agent coordination and activity visibility.
8. Evaluate escalation and exception handling.
9. Assess management reporting and agent workload monitoring.
10. Establish recommendations and closure criteria for identified gaps.

## 1.4 Analysis Approach

The assessment follows the methodology defined in:

**PC-PA-056 – Gap Analysis Framework and Assessment Methodology**

The comparison considers:

- Agent information and profile management.
- Agent eligibility and assignment criteria.
- Assignment decisions and ownership.
- Workload and availability.
- Reassignment and transfer of responsibility.
- Agent coordination and activity visibility.
- Escalation and exception handling.
- Access control and accountability.
- Operational reporting.

The identified gaps are candidate findings and remain subject to business validation.

---

# 2. Reference Documents

| Reference ID | Document | Purpose |
|---|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework | Process architecture |
| PC-PA-005 | AS-IS Lead and Opportunity Management Process Analysis | Lead ownership context |
| PC-PA-007 | AS-IS Follow-up Management Process Analysis | Activity coordination context |
| PC-PA-011 | AS-IS Agent Assignment and Coordination Process Analysis | Current-state reference |
| PC-PA-012 | AS-IS Agent Assignment and Coordination BPMN | Current-state process diagram |
| PC-PA-029 | To-Be Business Process Framework and Future-State Design Principles | Future-state principles |
| PC-PA-034 | To-Be Lead and Opportunity Management Process Design | Lead and opportunity ownership |
| PC-PA-035 | To-Be Agent Assignment and Coordination Process Design | Future-state assignment design |
| PC-PA-036 | To-Be Follow-up Management Process Design | Activity responsibility |
| PC-PA-042 | To-Be User and Access Administration Process Design | User and access controls |
| PC-PA-048 | To-Be Agent Assignment and Coordination BPMN | Future-state process diagram |
| PC-PA-049 | To-Be Follow-up Management BPMN | Follow-up coordination |
| PC-PA-056 | Gap Analysis Framework and Assessment Methodology | Gap assessment standards |
| PC-PA-057 | Consolidated Gap Register | Central gap tracking |
| PC-PA-061 | PG-004 Enquiry Management Gap Analysis | Enquiry assignment dependency |
| PC-PA-062 | PG-005 Lead and Opportunity Management Gap Analysis | Lead and opportunity ownership dependency |

---

# 3. Process Overview

## 3.1 Process Group Information

| Attribute | Details |
|---|---|
| Process Group ID | PG-006 |
| Process Group Name | Agent Assignment and Coordination |
| Process IDs | PR-021 to PR-024 |
| Business Area | Sales and Rental Operations |
| Proposed Process Owner | Sales Manager |
| Primary Participants | Sales Manager, Real Estate Agent, Operations Coordinator |
| Upstream Processes | PG-004 – Enquiry Management; PG-005 – Lead and Opportunity Management |
| Downstream Processes | PG-007 – Follow-up Management; PG-008 – Property Search and Matching; PG-009 – Site Visit Management; PG-010 – Negotiation Management |
| Primary Business Outcome | Appropriate allocation of business responsibilities to agents with clear ownership and coordination |

## 3.2 Process Scope

| Process ID | Process Name | Analysis Focus |
|---|---|---|
| PR-021 | Agent Profile and Availability Management | Agent information, skills, working availability and eligibility |
| PR-022 | Agent Assignment and Allocation | Allocation of enquiries, leads, opportunities and related work |
| PR-023 | Assignment Monitoring and Reassignment | Ownership monitoring and controlled transfer of responsibility |
| PR-024 | Agent Coordination and Performance Monitoring | Coordination, workload visibility and operational monitoring |

## 3.3 Business Participants

| Participant | Proposed Responsibility |
|---|---|
| Sales Manager | Oversees assignment decisions, workload and exceptions |
| Real Estate Agent | Handles assigned customers, leads, opportunities and activities |
| Operations Coordinator | Supports operational coordination and assignment administration |
| System Administrator | Maintains user accounts and relevant system configuration |
| Business Owner / Sponsor | Provides business direction and oversight |

The final responsibility model requires stakeholder validation.

---

# 4. AS-IS and To-Be Comparison

## 4.1 Current-State Reference

The AS-IS reference model represents agent assignment and coordination as activities involved in allocating business work to agents and maintaining responsibility for customer engagements.

The following areas require assessment and validation:

- Agent information availability.
- Assignment decision criteria.
- Agent workload and availability.
- Assignment ownership.
- Reassignment practices.
- Coordination between agents and managers.
- Monitoring of pending work.
- Assignment history and reporting.

The actual procedures, tools and level of automation in the current environment have not been established by the reference model.

## 4.2 Future-State Reference

The To-Be design defined in PC-PA-035 proposes a structured agent assignment and coordination capability.

The proposed future-state model includes:

1. Maintaining agent profiles and operational attributes.
2. Recording agent availability and eligibility.
3. Identifying work requiring assignment.
4. Evaluating assignment criteria.
5. Allocating work to an appropriate agent.
6. Recording assignment ownership and history.
7. Monitoring agent workload.
8. Supporting controlled reassignment.
9. Maintaining visibility of pending responsibilities.
10. Escalating assignment exceptions.
11. Supporting manager oversight and reporting.

## 4.3 Comparison Matrix

| Analysis Area | AS-IS Reference | To-Be Design | Identified Difference |
|---|---|---|---|
| Agent profile | Information structure requires validation | Structured agent profiles | Data management gap |
| Agent eligibility | Assignment suitability criteria require validation | Defined eligibility attributes | Assignment control gap |
| Availability | Availability handling requires validation | Availability information considered during assignment | Availability management gap |
| Assignment criteria | Decision approach requires validation | Defined allocation criteria | Standardization gap |
| Assignment ownership | Responsibility tracking requires validation | Recorded owner and assignment history | Accountability gap |
| Workload visibility | Work distribution requires validation | Workload monitoring | Management visibility gap |
| Reassignment | Transfer process requires validation | Controlled reassignment | Process control gap |
| Assignment history | Historical records require validation | Assignment history maintained | Traceability gap |
| Coordination | Coordination approach requires validation | Centralized responsibility visibility | Coordination gap |
| Pending work | Monitoring approach requires validation | Unassigned and pending work visibility | Operational monitoring gap |
| Escalation | Exception handling requires validation | Defined escalation and exception handling | Governance gap |
| Performance monitoring | Reporting capability requires validation | Structured workload and activity reporting | Reporting gap |

---

# 5. Identified Gap Register

## 5.1 Gap Summary

The following candidate gaps have been identified through comparison of the AS-IS and To-Be reference models.

| Gap ID | Gap Title | Category | Impact | Priority |
|---|---|---|---|---|
| GAP-051 | Standardized Agent Profile and Operational Information Management | Data and Information | High | P2 |
| GAP-052 | Defined Agent Eligibility and Assignment Criteria | Process | High | P2 |
| GAP-053 | Agent Availability and Capacity Management | Process | High | P2 |
| GAP-054 | Controlled Assignment and Ownership Recording | People and Responsibility | High | P2 |
| GAP-055 | Workload Distribution and Assignment Balancing | Process | High | P2 |
| GAP-056 | Controlled Assignment Reallocation and Reassignment History | Control and Governance | High | P2 |
| GAP-057 | Centralized Visibility of Assigned and Pending Responsibilities | Technology and Automation | High | P2 |
| GAP-058 | Agent Coordination and Cross-Process Responsibility Management | Integration and Dependency | High | P2 |
| GAP-059 | Assignment Exception and Escalation Management | Control and Governance | Moderate | P3 |
| GAP-060 | Agent Workload and Operational Performance Reporting | Reporting and Performance | High | P2 |

**Total candidate gaps: 10**

All priorities are preliminary and require validation.

---

# 6. Detailed Gap Analysis

## 6.1 GAP-051 – Standardized Agent Profile and Operational Information Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-051 |
| Process Group | PG-006 |
| Process ID | PR-021 |
| Gap Category | Data and Information |
| Gap Type | Data Standardization / Capability Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The AS-IS reference model includes agents participating in customer and property consultancy activities.

The completeness and consistency of agent information used for assignment decisions require validation.

### To-Be Design

The future-state design proposes structured agent profiles containing relevant operational information such as:

- Agent identifier.
- Name and contact information.
- User account relationship.
- Employment or engagement status, where applicable.
- Operational role.
- Areas or locations handled.
- Property categories handled.
- Languages or communication capabilities, where relevant.
- Skills and experience attributes, where approved.
- Availability information.
- Active and inactive status.
- Assignment history.

Sensitive employment information should be restricted to authorized users.

### Identified Gap

A structured agent information model may be required to support reliable assignment decisions, accountability and operational reporting.

### Potential Root Cause Hypotheses

- Agent information may be maintained across separate records.
- Agent profile attributes may not be standardized.
- Operational skills and location coverage may not be recorded.
- Agent and system-user information may not be consistently linked.

### Business Impact

- Difficulty identifying suitable agents.
- Inconsistent assignment decisions.
- Incomplete workload and performance reporting.
- Duplicate or outdated agent records.
- Limited visibility into agent eligibility.

### Recommendation

Establish a centralized agent profile capability with:

1. Unique agent identification.
2. Standardized operational attributes.
3. Linkage to authorized system-user accounts.
4. Active and inactive status management.
5. Controlled profile updates.
6. Assignment history.
7. Appropriate access restrictions.

### Proposed Closure Criteria

- Agent profiles follow a defined data structure.
- Each agent has a unique identifier.
- Agent status is maintained.
- Operational assignment attributes are available.
- Profile changes are traceable.
- Access to sensitive information is restricted.

### Traceability

PC-PA-035, PC-PA-042, PC-PA-048.

---

## 6.2 GAP-052 – Defined Agent Eligibility and Assignment Criteria

| Attribute | Details |
|---|---|
| Gap ID | GAP-052 |
| Process Group | PG-006 |
| Process ID | PR-022 |
| Gap Category | Process |
| Gap Type | Standardization / Decision Control |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes allocation of business responsibilities to agents.

The criteria used to determine agent suitability for a particular assignment require validation.

### To-Be Design

The future-state design proposes defined assignment criteria.

Potential criteria include:

- Agent active status.
- Relevant location coverage.
- Property type familiarity.
- Transaction type.
- Existing workload.
- Availability.
- Customer communication requirements.
- Relevant skills or experience.
- Manager-directed assignment.

### Identified Gap

Without documented assignment criteria, similar enquiries or opportunities may be allocated inconsistently.

### Potential Root Cause Hypotheses

- Assignment decisions may depend on individual judgment.
- Agent eligibility may not be formally recorded.
- Business rules may not be documented.
- Assignment criteria may differ across users.

### Business Impact

- Inconsistent allocation.
- Reduced suitability of agent assignments.
- Additional reassignment effort.
- Unclear decision accountability.
- Difficulty reviewing assignment fairness.

### Recommendation

Define an approved agent eligibility and assignment framework covering:

1. Mandatory eligibility conditions.
2. Optional suitability criteria.
3. Assignment decision hierarchy.
4. Manual override conditions.
5. Manager authorization.
6. Assignment reason recording.

The framework should distinguish mandatory eligibility rules from preferences used to improve suitability.

### Proposed Closure Criteria

- Assignment criteria are documented.
- Mandatory and optional criteria are distinguished.
- Ineligible agents cannot receive restricted assignments.
- Manual overrides are controlled.
- Assignment decisions are traceable.

### Traceability

PC-PA-035, PC-PA-048.

---

## 6.3 GAP-053 – Agent Availability and Capacity Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-053 |
| Process Group | PG-006 |
| Process ID | PR-021, PR-022 |
| Gap Category | Process |
| Gap Type | Missing Capability / Operational Control |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes agent allocation.

The way agent availability, temporary unavailability and capacity are considered during allocation requires validation.

### To-Be Design

The future-state process proposes recording relevant availability information and considering it during assignment.

Potential availability conditions include:

- Available.
- Temporarily unavailable.
- On leave.
- Inactive.
- Assignment restricted.
- Available with limited capacity.

The final availability model should be agreed with the business.

### Identified Gap

Without reliable availability information, assignments may be made to agents who cannot reasonably take responsibility for additional work.

### Potential Root Cause Hypotheses

- Availability information may not be centrally maintained.
- Temporary unavailability may not be reflected in assignment decisions.
- No standard method may exist for updating availability.
- Agent capacity may not be considered.

### Business Impact

- Assignment delays.
- Repeated reassignment.
- Increased coordination effort.
- Uneven distribution of work.
- Potential delays in customer engagement.

### Recommendation

Introduce availability management with:

1. Availability status.
2. Effective date or period, where applicable.
3. Reason or note, where appropriate.
4. Authorized update controls.
5. Assignment eligibility checks.
6. Availability history.
7. Manager override capability.

Availability information should be used as a decision input rather than an automatic guarantee of agent capacity.

### Proposed Closure Criteria

- Agent availability can be recorded.
- Ineligible availability states restrict normal assignment.
- Availability updates are traceable.
- Managers can review availability.
- Assignment exceptions can be handled through controlled overrides.

### Traceability

PC-PA-035, PC-PA-048.

---

## 6.4 GAP-054 – Controlled Assignment and Ownership Recording

| Attribute | Details |
|---|---|
| Gap ID | GAP-054 |
| Process Group | PG-006 |
| Process ID | PR-022 |
| Gap Category | People and Responsibility |
| Gap Type | Accountability / Control Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state model includes the allocation of business work to agents.

The consistency of recording assignment ownership, assignment decisions and responsible users requires validation.

### To-Be Design

The future-state design proposes recording:

- Assigned record.
- Assigned agent.
- Assignment date.
- Assigned by.
- Assignment reason.
- Assignment status.
- Relevant responsibility type.
- Assignment history.

The assignment model should distinguish ownership of a lead or opportunity from responsibility for a specific activity.

### Identified Gap

Without structured assignment ownership, accountability for customer engagement and transaction-related work may be difficult to establish.

### Potential Root Cause Hypotheses

- Assignment decisions may not be consistently recorded.
- Ownership may be communicated outside the central system.
- Assignment responsibility may not be differentiated from activity responsibility.
- Historical ownership information may not be maintained.

### Business Impact

- Unclear accountability.
- Delayed customer engagement.
- Conflicting responsibility.
- Difficulty reviewing assignment history.
- Reduced management visibility.

### Recommendation

Introduce controlled assignment records with:

1. Clear assigned user.
2. Assignment date and time.
3. Assigning user.
4. Assignment reason.
5. Current ownership status.
6. Assignment history.
7. Controlled reassignment.
8. Role-based assignment permissions.

### Proposed Closure Criteria

- Every assignable record has a clear ownership status.
- Assigned agent information is visible.
- Assignment decisions are recorded.
- Ownership changes preserve history.
- Authorized users can review assignment records.

### Traceability

PC-PA-034, PC-PA-035, PC-PA-048.

---

## 6.5 GAP-055 – Workload Distribution and Assignment Balancing

| Attribute | Details |
|---|---|
| Gap ID | GAP-055 |
| Process Group | PG-006 |
| Process ID | PR-022, PR-024 |
| Gap Category | Process |
| Gap Type | Operational Optimization / Management Control |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The AS-IS reference model includes assignment of business work to agents.

The extent to which workload, assignment volume and pending responsibilities are considered requires validation.

### To-Be Design

The future-state design proposes workload visibility to support assignment decisions.

Potential workload indicators include:

- Number of active leads.
- Number of active opportunities.
- Number of pending follow-ups.
- Number of upcoming site visits.
- Number of overdue activities.
- Number of recently assigned records.
- Current assignment capacity.

Different work items may have different levels of effort. Raw record counts should therefore not automatically be treated as a complete measure of workload.

### Identified Gap

Without structured workload visibility, assignment decisions may not adequately consider the distribution of responsibilities across agents.

### Potential Root Cause Hypotheses

- No consolidated workload view may exist.
- Different work types may not be distinguished.
- Pending activities may not be visible during allocation.
- No approved workload balancing approach may exist.

### Business Impact

- Uneven workload distribution.
- Reduced ability to identify overloaded agents.
- Delayed handling of assigned work.
- Additional reassignment effort.
- Limited management oversight.

### Recommendation

Introduce workload monitoring with:

1. Consolidated active assignment views.
2. Pending and overdue activity visibility.
3. Workload dimensions by record type.
4. Assignment volume indicators.
5. Configurable capacity information, where approved.
6. Manager review and manual allocation controls.

Workload balancing rules should be validated before automated assignment is introduced.

### Proposed Closure Criteria

- Managers can view agent workload.
- Workload can be reviewed by relevant work type.
- Pending and overdue activities are visible.
- Assignment decisions can consider workload.
- Workload reports reconcile with underlying records.

### Traceability

PC-PA-035, PC-PA-036, PC-PA-048, PC-PA-049.

---

## 6.6 GAP-056 – Controlled Assignment Reallocation and Reassignment History

| Attribute | Details |
|---|---|
| Gap ID | GAP-056 |
| Process Group | PG-006 |
| Process ID | PR-023 |
| Gap Category | Control and Governance |
| Gap Type | Process Control / Traceability Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model considers changes in agent responsibility.

The procedures for transferring an assignment and preserving previous ownership information require validation.

### To-Be Design

The future-state process proposes controlled reassignment when business circumstances require a different agent to take responsibility.

Potential reasons include:

- Agent unavailability.
- Workload considerations.
- Location or property specialization.
- Customer request.
- Manager decision.
- Change in business responsibility.
- Agent departure or role change.

### Identified Gap

Without controlled reassignment and history, ownership changes may not be sufficiently traceable.

### Potential Root Cause Hypotheses

- Reassignment conditions may not be standardized.
- Previous ownership information may not be retained.
- Responsibility handover may not be formally recorded.
- Reassignment authorization may not be defined.

### Business Impact

- Loss of responsibility history.
- Customer communication gaps.
- Confusion between previous and current owners.
- Difficulty identifying who handled earlier activities.
- Reduced auditability.

### Recommendation

Implement a controlled reassignment process covering:

1. Current assigned agent.
2. Proposed new agent.
3. Reassignment reason.
4. Reassignment initiator.
5. Approval where required.
6. Effective reassignment date.
7. Handover information.
8. Historical ownership.
9. Notification to relevant participants.

Reassignment should not automatically transfer or close every related activity without applying the appropriate activity-level rules.

### Proposed Closure Criteria

- Reassignment is restricted to authorized users.
- Previous and new ownership are recorded.
- Reassignment reason is maintained.
- Relevant history remains accessible.
- Related pending activities can be reviewed during handover.

### Traceability

PC-PA-035, PC-PA-036, PC-PA-042, PC-PA-048.

---

## 6.7 GAP-057 – Centralized Visibility of Assigned and Pending Responsibilities

| Attribute | Details |
|---|---|
| Gap ID | GAP-057 |
| Process Group | PG-006 |
| Process ID | PR-023, PR-024 |
| Gap Category | Technology and Automation |
| Gap Type | Visibility / Capability Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes monitoring of assigned work.

The availability of a consolidated view of agent responsibilities, pending actions and unassigned records requires validation.

### To-Be Design

The future-state design proposes centralized views for agents and managers.

Agent views may include:

- Assigned leads.
- Assigned opportunities.
- Pending follow-ups.
- Upcoming site visits.
- Assigned tasks.
- Items requiring attention.

Manager views may include:

- Unassigned records.
- Agent-wise active assignments.
- Pending and overdue activities.
- Reassignment requests.
- Workload distribution.
- Records requiring escalation.

### Identified Gap

A consolidated assignment and responsibility view may be required to improve visibility and reduce dependency on separate coordination methods.

### Potential Root Cause Hypotheses

- Assignment information may be distributed across records.
- Users may not have a centralized responsibility dashboard.
- Pending work may not be consolidated.
- Manager monitoring may depend on manual review.

### Business Impact

- Difficulty identifying pending responsibilities.
- Increased manual coordination.
- Delayed action on unassigned records.
- Reduced operational transparency.
- Increased risk of missed follow-ups.

### Recommendation

Introduce role-based assignment dashboards with:

1. Agent-specific work views.
2. Manager-level workload views.
3. Unassigned work indicators.
4. Pending and overdue activity visibility.
5. Assignment status filters.
6. Search and drill-down capability.
7. Appropriate access restrictions.

### Proposed Closure Criteria

- Agents can view their assigned work.
- Managers can view team assignment information.
- Unassigned work can be identified.
- Pending and overdue activities are visible.
- Dashboard information is consistent with operational records.

### Traceability

PC-PA-035, PC-PA-036, PC-PA-041, PC-PA-048.

---

## 6.8 GAP-058 – Agent Coordination and Cross-Process Responsibility Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-058 |
| Process Group | PG-006 |
| Process ID | PR-024 |
| Gap Category | Integration and Dependency |
| Gap Type | Coordination / Integration Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model involves agent participation across multiple consultancy activities.

The coordination of responsibilities across enquiry handling, lead management, follow-ups, property matching, site visits and negotiations requires validation.

### To-Be Design

The future-state process proposes consistent coordination across related process groups.

The platform should support visibility of:

- Lead and opportunity ownership.
- Follow-up responsibility.
- Property matching activities.
- Site visit assignments.
- Negotiation coordination.
- Relevant handover information.
- Pending tasks and dependencies.

### Identified Gap

Without clear cross-process responsibility relationships, an agent may have difficulty understanding the current status of related business activities and who is responsible for the next action.

### Potential Root Cause Hypotheses

- Process ownership may be defined separately across operational areas.
- Activities may not be linked to the responsible business record.
- Handoffs may not be consistently recorded.
- Responsibility for follow-on actions may be unclear.

### Business Impact

- Fragmented coordination.
- Repeated information requests.
- Delays between process stages.
- Conflicting ownership.
- Incomplete activity history.

### Recommendation

Define cross-process responsibility rules covering:

1. Record-level ownership.
2. Activity-level responsibility.
3. Process handoff conditions.
4. Handover information.
5. Relevant participant notifications.
6. Pending action ownership.
7. Escalation responsibility.

The system should preserve the distinction between the owner of a lead or opportunity and the user responsible for an individual activity.

### Proposed Closure Criteria

- Cross-process responsibility relationships are documented.
- Relevant handoffs preserve record context.
- Activity ownership is visible.
- Pending actions have identifiable responsible users.
- Responsibility changes are traceable.

### Traceability

PC-PA-034, PC-PA-035, PC-PA-036, PC-PA-037, PC-PA-038, PC-PA-039.

---

## 6.9 GAP-059 – Assignment Exception and Escalation Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-059 |
| Process Group | PG-006 |
| Process ID | PR-022, PR-023, PR-024 |
| Gap Category | Control and Governance |
| Gap Type | Exception Management Enhancement |
| Impact | Moderate |
| Priority | P3 – Medium |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes allocation and coordination activities.

The handling of assignment exceptions and escalation conditions requires validation.

### To-Be Design

The future-state design proposes structured exception handling.

Potential exceptions include:

- No eligible agent available.
- Assignment remains unaccepted.
- Agent becomes unavailable after assignment.
- Workload exceeds approved capacity.
- Customer requests a different agent.
- Assignment is disputed.
- Handover is incomplete.
- Agent account becomes inactive.

### Identified Gap

Without standardized exception handling, unresolved assignments may remain pending without clear ownership or escalation.

### Potential Root Cause Hypotheses

- Exception categories may not be documented.
- Escalation responsibility may not be clear.
- No standard mechanism may exist to identify unassigned work.
- Exception resolution may not be recorded.

### Business Impact

- Delayed assignment.
- Unresolved ownership issues.
- Increased management intervention.
- Missed customer engagement opportunities.
- Reduced operational transparency.

### Recommendation

Introduce assignment exception controls with:

1. Defined exception categories.
2. Exception status.
3. Responsible resolver.
4. Escalation path.
5. Resolution reason.
6. Exception history.
7. Manager visibility.

Escalation time limits should be established only after business validation.

### Proposed Closure Criteria

- Common assignment exceptions are defined.
- Exceptions can be recorded and monitored.
- Each open exception has an identifiable owner.
- Escalation responsibility is documented.
- Resolution history is maintained.

### Traceability

PC-PA-035, PC-PA-048.

---

## 6.10 GAP-060 – Agent Workload and Operational Performance Reporting

| Attribute | Details |
|---|---|
| Gap ID | GAP-060 |
| Process Group | PG-006 |
| Process ID | PR-024 |
| Gap Category | Reporting and Performance |
| Gap Type | Reporting / Management Visibility Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes management oversight of agent-related operations.

The availability and consistency of assignment and workload reporting require validation.

### To-Be Design

The future-state process proposes structured reporting on:

- Active assignments by agent.
- Unassigned records.
- Lead and opportunity ownership.
- Pending activities.
- Overdue activities.
- Reassignment frequency.
- Workload by activity type.
- Assignment exceptions.
- Agent activity completion.
- Assignment ageing.

Performance indicators should reflect the context and complexity of assigned work rather than relying solely on raw assignment counts.

### Identified Gap

Without reliable workload and assignment reporting, management may have limited ability to monitor work distribution, identify operational bottlenecks and review assignment effectiveness.

### Potential Root Cause Hypotheses

- Assignment data may not be consistently maintained.
- Workload dimensions may not be standardized.
- Agent-level reporting definitions may not be agreed.
- Assignment and activity records may not be consolidated.

### Business Impact

- Limited workload visibility.
- Difficulty identifying bottlenecks.
- Inconsistent management reporting.
- Reduced ability to assess assignment effectiveness.
- Delayed corrective action.

### Recommendation

Introduce operational reporting covering:

1. Agent-wise active assignments.
2. Unassigned and pending work.
3. Workload by record and activity type.
4. Assignment and reassignment trends.
5. Overdue activity indicators.
6. Assignment exception trends.
7. Data completeness indicators.
8. Role-based access to performance information.

No numerical performance targets should be configured until approved business baselines and objectives are established.

### Proposed Closure Criteria

- Reporting dimensions are defined.
- Agent workload can be reviewed.
- Assignment exceptions are visible.
- Reports reconcile with operational records.
- Performance indicators have approved definitions.
- Access restrictions are enforced.

### Traceability

PC-PA-035, PC-PA-041, PC-PA-048.

---

# 7. Root Cause Analysis

## 7.1 Potential Root Cause Summary

| Root Cause ID | Potential Root Cause | Related Gaps |
|---|---|---|
| PG006-RCA-001 | Agent profile information may not be standardized | GAP-051 |
| PG006-RCA-002 | Assignment suitability and eligibility criteria may not be formally documented | GAP-052 |
| PG006-RCA-003 | Agent availability and capacity may not be centrally maintained | GAP-053, GAP-055 |
| PG006-RCA-004 | Assignment ownership and history may not be consistently recorded | GAP-054, GAP-056 |
| PG006-RCA-005 | Agent responsibilities may not be consolidated across operational processes | GAP-057, GAP-058 |
| PG006-RCA-006 | Assignment exceptions and escalation responsibilities may not be defined | GAP-059 |
| PG006-RCA-007 | Workload and assignment reporting may not be sufficiently structured | GAP-060 |

## 7.2 Root Cause Validation

The root causes above are hypotheses requiring validation.

Validation should determine:

- What agent information is currently maintained.
- Whether agent eligibility rules already exist.
- How availability is communicated and updated.
- Who currently makes assignment decisions.
- How ownership changes are handled.
- Whether pending work is visible to agents and managers.
- How assignment exceptions are resolved.
- What reports are available to management.

---

# 8. Impact Assessment

## 8.1 Business Impact Summary

| Impact Area | Potential Effect |
|---|---|
| Operational Efficiency | Additional coordination and reassignment effort |
| Agent Accountability | Unclear responsibility for assigned work |
| Customer Experience | Delays or inconsistent communication |
| Workload Distribution | Uneven allocation of business responsibilities |
| Process Continuity | Loss of context during reassignment |
| Data Quality | Incomplete agent and assignment information |
| Management Oversight | Limited visibility into workload and pending responsibilities |
| Reporting | Reduced confidence in assignment and activity reports |
| Governance | Inconsistent exception and escalation handling |

## 8.2 Priority Distribution

| Priority | Number of Gaps | Gap IDs |
|---|---:|---|
| P2 – High | 9 | GAP-051 to GAP-058 and GAP-060 |
| P3 – Medium | 1 | GAP-059 |
| P1 – Critical | 0 | None currently identified |
| P4 – Low | 0 | None currently identified |

The priority distribution is preliminary and may change after stakeholder validation.

---

# 9. Recommended Improvement Roadmap

## 9.1 Improvement Initiatives

| Initiative ID | Improvement Initiative | Related Gaps | Proposed Priority |
|---|---|---|---|
| PG006-IMP-001 | Standardize agent profiles and operational information | GAP-051 | P2 |
| PG006-IMP-002 | Establish agent eligibility and assignment criteria | GAP-052 | P2 |
| PG006-IMP-003 | Introduce agent availability and capacity information | GAP-053 | P2 |
| PG006-IMP-004 | Establish assignment ownership and traceability | GAP-054 | P2 |
| PG006-IMP-005 | Introduce workload visibility and balancing controls | GAP-055 | P2 |
| PG006-IMP-006 | Implement controlled reassignment and handover | GAP-056 | P2 |
| PG006-IMP-007 | Introduce centralized assignment dashboards | GAP-057 | P2 |
| PG006-IMP-008 | Establish cross-process responsibility coordination | GAP-058 | P2 |
| PG006-IMP-009 | Standardize exception and escalation handling | GAP-059 | P3 |
| PG006-IMP-010 | Introduce agent workload and operational reporting | GAP-060 | P2 |

## 9.2 Recommended Implementation Sequence

| Sequence | Activity | Expected Output |
|---|---|---|
| 1 | Confirm agent roles and profile attributes | Agent profile data model |
| 2 | Define assignment eligibility criteria | Assignment rule framework |
| 3 | Define availability and capacity information | Availability management model |
| 4 | Define ownership and assignment controls | Assignment lifecycle and ownership rules |
| 5 | Define workload dimensions | Workload monitoring model |
| 6 | Define reassignment and handover | Reassignment workflow |
| 7 | Define agent and manager visibility | Assignment dashboard requirements |
| 8 | Define cross-process responsibility | Responsibility and handoff matrix |
| 9 | Define exception and escalation handling | Exception management rules |
| 10 | Define workload and performance reporting | Reporting requirements |

---

# 10. Cross-Process Dependencies

| Process Group | Dependency | Related Gaps |
|---|---|---|
| PG-003 – Customer Management | Provides customer information for assignment context | GAP-054, GAP-058 |
| PG-004 – Enquiry Management | Requires assignment of incoming enquiries where applicable | GAP-052, GAP-054 |
| PG-005 – Lead and Opportunity Management | Requires ownership of qualified leads and opportunities | GAP-054, GAP-055, GAP-058 |
| PG-007 – Follow-up Management | Uses assignment information to identify activity responsibility | GAP-055, GAP-056, GAP-058 |
| PG-008 – Property Search and Matching | May require agent responsibility for matching activities | GAP-058 |
| PG-009 – Site Visit Management | Requires coordination of agent responsibilities for visits | GAP-058 |
| PG-010 – Negotiation Management | Requires ownership and coordination of negotiation activities | GAP-058 |
| PG-012 – Management Reporting | Consumes assignment and workload information | GAP-057, GAP-060 |
| PG-013 – User and Access Administration | Provides valid user accounts and access controls | GAP-051, GAP-054, GAP-056 |

## 10.1 Important Responsibility Principles

The following principles should be maintained:

1. An agent profile and a system-user account are related but distinct business concepts.
2. Only eligible and appropriately authorized users should receive assignments.
3. Lead or opportunity ownership is different from responsibility for an individual activity.
4. Reassignment must preserve previous ownership history.
5. Agent availability should inform assignment decisions.
6. Workload indicators should consider different types of operational responsibility.
7. A reassignment should not silently remove historical responsibility.
8. Pending activities must have identifiable ownership.
9. Managers should have appropriate visibility into assignment exceptions.
10. Agent workload reporting must follow approved data definitions and access restrictions.

---

# 11. Requirement Implications

The following capability areas should be considered during requirements analysis.

Formal FR and NFR identifiers will be allocated in the requirements documentation.

| Requirement Area | Requirement Implication | Related Gaps |
|---|---|---|
| Agent Profiles | Maintain standardized agent information | GAP-051 |
| Eligibility Management | Evaluate assignment suitability and eligibility | GAP-052 |
| Availability Management | Record and consider agent availability | GAP-053 |
| Assignment Management | Assign records and maintain ownership | GAP-054 |
| Workload Management | Provide workload visibility for assignment decisions | GAP-055 |
| Reassignment Management | Support controlled ownership transfer and history | GAP-056 |
| Assignment Dashboards | Display assigned and pending responsibilities | GAP-057 |
| Coordination Management | Link responsibility across business processes | GAP-058 |
| Exception Management | Record and escalate assignment exceptions | GAP-059 |
| Operational Reporting | Provide workload and assignment reports | GAP-060 |

---

# 12. Validation Questions

## 12.1 Agent Profile and Eligibility

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG006-OQ-001 | What information should be maintained in an agent profile? | GAP-051 |
| PG006-OQ-002 | Should agents be associated with specific locations or property categories? | GAP-051 |
| PG006-OQ-003 | Which agent attributes should determine assignment eligibility? | GAP-052 |
| PG006-OQ-004 | Are there assignment restrictions based on role, experience or other business conditions? | GAP-052 |

## 12.2 Availability and Assignment

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG006-OQ-005 | How should agent availability be recorded and updated? | GAP-053 |
| PG006-OQ-006 | Should agents have configurable assignment capacity? | GAP-053, GAP-055 |
| PG006-OQ-007 | Who should be authorized to assign enquiries, leads and opportunities? | GAP-054 |
| PG006-OQ-008 | Should assignment be manual, rule-assisted or automatically allocated? | GAP-052, GAP-054 |
| PG006-OQ-009 | Should managers be allowed to override normal assignment criteria? | GAP-052, GAP-054 |

## 12.3 Workload and Reassignment

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG006-OQ-010 | Which work items should be included in agent workload calculations? | GAP-055 |
| PG006-OQ-011 | How should workload differences between leads, opportunities, visits and follow-ups be considered? | GAP-055 |
| PG006-OQ-012 | Under what conditions should an assignment be reassigned? | GAP-056 |
| PG006-OQ-013 | Should reassignment require manager approval? | GAP-056 |
| PG006-OQ-014 | What information must be included in an agent handover? | GAP-056 |

## 12.4 Coordination, Exceptions and Reporting

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG006-OQ-015 | Should agents have a consolidated dashboard for all assigned responsibilities? | GAP-057 |
| PG006-OQ-016 | Which activities should be visible to managers across different process groups? | GAP-058 |
| PG006-OQ-017 | How should assignments with no eligible agent be handled? | GAP-059 |
| PG006-OQ-018 | What conditions should trigger assignment escalation? | GAP-059 |
| PG006-OQ-019 | Which agent workload indicators should management monitor? | GAP-060 |
| PG006-OQ-020 | Should assignment and performance reports be available by agent, team and period? | GAP-060 |

---

# 13. Assumptions

| Assumption ID | Assumption Description | Validation Requirement |
|---|---|---|
| PG006-ASM-001 | Agent profiles will be maintained as structured business records | Confirm data model |
| PG006-ASM-002 | Agent profiles will be linked to authorized system-user accounts | Confirm user relationship |
| PG006-ASM-003 | Assignment decisions may consider agent location and suitability | Confirm assignment criteria |
| PG006-ASM-004 | Agent availability will influence assignment eligibility | Confirm availability rules |
| PG006-ASM-005 | Managers will have authority to review or override assignment decisions | Confirm governance |
| PG006-ASM-006 | Workload visibility will support assignment decisions | Confirm workload model |
| PG006-ASM-007 | Assignment history should be retained | Confirm audit requirements |
| PG006-ASM-008 | Agent ownership and activity responsibility may be different | Confirm responsibility model |

---

# 14. Constraints

| Constraint ID | Constraint Description |
|---|---|
| PG006-CON-001 | Assignment criteria depend on stakeholder agreement. |
| PG006-CON-002 | Agent availability information must be maintained accurately. |
| PG006-CON-003 | Workload balancing depends on reliable assignment and activity data. |
| PG006-CON-004 | Assignment permissions depend on the approved user and role model. |
| PG006-CON-005 | Agent performance reporting depends on agreed definitions and reliable records. |
| PG006-CON-006 | Automated assignment should not be introduced without approved eligibility and allocation rules. |
| PG006-CON-007 | Assignment history must be retained according to the agreed audit and data-retention approach. |

---

# 15. Risks

| Risk ID | Risk Description | Potential Impact | Proposed Mitigation |
|---|---|---|---|
| PG006-RSK-001 | Agent profiles contain incomplete information | Inconsistent assignment decisions | Define mandatory profile attributes |
| PG006-RSK-002 | Assignment criteria are unclear | Unsuitable agent allocation | Establish approved assignment rules |
| PG006-RSK-003 | Availability information is outdated | Assignment delays and reassignment | Introduce controlled availability updates |
| PG006-RSK-004 | Workload is not considered during allocation | Uneven distribution of work | Introduce workload visibility |
| PG006-RSK-005 | Reassignment history is not maintained | Loss of accountability | Maintain assignment history |
| PG006-RSK-006 | Activity and record ownership are confused | Unclear responsibility | Define separate ownership models |
| PG006-RSK-007 | Assignment exceptions remain unresolved | Operational delays | Establish exception and escalation workflows |
| PG006-RSK-008 | Reporting relies on incomplete assignment data | Unreliable management decisions | Introduce data quality controls |

---

# 16. Gap Closure Criteria

The PG-006 gap analysis should be considered ready for closure when:

1. Candidate gaps have been reviewed and validated.
2. Confirmed gaps are distinguished from rejected or deferred findings.
3. Agent profile requirements have been assessed.
4. Assignment criteria and eligibility rules have been reviewed.
5. Availability and workload considerations have been defined.
6. Ownership and reassignment controls have been validated.
7. Cross-process coordination requirements have been assessed.
8. Exception and escalation handling has been agreed.
9. Reporting requirements have been documented.
10. Requirement implications have been transferred into the requirements backlog.
11. The consolidated gap register has been updated.
12. Outstanding validation questions have assigned owners.

---

# 17. Consolidated Gap Register Update

The following entries should be added to PC-PA-057 – Consolidated Gap Register.

| Gap ID | Process Group | Gap Title | Priority | Initial Status |
|---|---|---|---|---|
| GAP-051 | PG-006 | Standardized Agent Profile and Operational Information Management | P2 | Candidate – Pending Validation |
| GAP-052 | PG-006 | Defined Agent Eligibility and Assignment Criteria | P2 | Candidate – Pending Validation |
| GAP-053 | PG-006 | Agent Availability and Capacity Management | P2 | Candidate – Pending Validation |
| GAP-054 | PG-006 | Controlled Assignment and Ownership Recording | P2 | Candidate – Pending Validation |
| GAP-055 | PG-006 | Workload Distribution and Assignment Balancing | P2 | Candidate – Pending Validation |
| GAP-056 | PG-006 | Controlled Assignment Reallocation and Reassignment History | P2 | Candidate – Pending Validation |
| GAP-057 | PG-006 | Centralized Visibility of Assigned and Pending Responsibilities | P2 | Candidate – Pending Validation |
| GAP-058 | PG-006 | Agent Coordination and Cross-Process Responsibility Management | P2 | Candidate – Pending Validation |
| GAP-059 | PG-006 | Assignment Exception and Escalation Management | P3 | Candidate – Pending Validation |
| GAP-060 | PG-006 | Agent Workload and Operational Performance Reporting | P2 | Candidate – Pending Validation |

**Process Group Coverage Update**

| Attribute | Value |
|---|---|
| Process Group | PG-006 |
| Process Group Name | Agent Assignment and Coordination |
| Candidate Gaps Identified | 10 |
| Gap ID Range | GAP-051 to GAP-060 |
| Validation Status | Pending |
| Process Analysis Status | Draft – For Analysis and Validation |

---

# 18. Conclusion

The PG-006 gap analysis identifies ten candidate improvement areas relating to agent profile management, assignment eligibility, availability, ownership, workload balancing, reassignment, centralized responsibility visibility, cross-process coordination, exception management and operational reporting.

The key improvement themes are:

- Establishing structured agent information.
- Defining consistent assignment criteria.
- Considering availability and workload during allocation.
- Maintaining clear ownership and reassignment history.
- Improving visibility of pending responsibilities.
- Coordinating agent responsibilities across business processes.
- Introducing structured exception handling and reporting.

These improvements are intended to establish a controlled and transparent assignment framework that supports the complete real estate consultancy lifecycle.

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
| Business Analyst | Rushikesh Gaikwad | Prepared | 01 January 2027 |
| Business Owner / Sponsor | To be confirmed | Pending | — |
| Sales Manager / Process Representative | To be confirmed | Pending | — |
| Project Manager / Delivery Lead | To be confirmed | Pending | — |

---

**End of Document**

*Document ID: PC-PA-063 | Version: 1.0 | Status: Draft – For Analysis and Validation*
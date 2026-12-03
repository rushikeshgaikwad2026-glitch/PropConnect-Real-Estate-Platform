# PG-011 – Transaction Management Gap Analysis

| Document Attribute | Details |
|---|---|
| Document ID | PC-PA-068 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Process Group | PG-011 – Transaction Management |
| Process IDs | PR-041 to PR-044 |
| Document Type | Process Gap Analysis |
| Version | 1.0 |
| Created Date | 06 January 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Status | Draft – For Analysis and Validation |
| Review Status | Pending Review |
| Approval Status | Pending Approval |

---

## 1. Purpose

The purpose of this document is to identify and assess the gaps between the documented reference process for Transaction Management and the proposed future-state process design for PropConnect.

The assessment evaluates the process capabilities, information requirements, responsibilities, controls, coordination activities, monitoring mechanisms and reporting capabilities required to support transaction progression from negotiation handoff through recorded transaction closure.

The findings will help translate process improvement opportunities into business and functional requirements during subsequent requirements analysis.

## 2. Objectives

The objectives are to:

1. Compare the AS-IS Transaction Management process with the proposed To-Be process.
2. Identify missing, inconsistent or insufficiently controlled process capabilities.
3. Evaluate transaction initiation and handoff from negotiation.
4. Identify gaps in milestone planning, ownership and progress monitoring.
5. Assess external-party coordination and pending-condition tracking.
6. Identify transaction delay, escalation and exception-management needs.
7. Assess transaction history, outcome recording and reporting requirements.
8. Establish improvement priorities and implementation considerations.
9. Identify dependencies on other PropConnect process groups.
10. Define validation questions and closure criteria for the identified gaps.

## 3. Scope

### 3.1 In Scope

This assessment covers:

- Transaction initiation and eligibility.
- Transaction record creation.
- Relationship between transactions, customers, properties, opportunities and negotiations.
- Accepted offer and commercial-term reference.
- Transaction type differentiation for sale and rental.
- Transaction stages and status management.
- Transaction milestones, responsibilities and due dates.
- Pending document and information reference tracking.
- External-party coordination.
- Follow-up and communication tracking.
- Outstanding conditions, issues and blockers.
- Delay identification and escalation.
- Transaction change history.
- Transaction outcome and closure.
- Transaction reporting and operational visibility.

### 3.2 Out of Scope

The following activities are outside the responsibility of PropConnect:

- Drafting or legally validating sale deeds, lease agreements or other legal documents.
- Conducting legal title verification or ownership certification.
- Providing legal, tax, financial or investment advice.
- Performing statutory registration or government approvals.
- Processing customer payments, deposits or brokerage transfers.
- Performing banking, loan or mortgage processing.
- Certifying property condition or regulatory compliance.
- Guaranteeing completion of a property transaction.
- Replacing lawyers, financial institutions, government authorities or other authorized professionals.

PropConnect may record milestone status, responsible external parties, dates, references and supporting information supplied by authorized users. It does not independently certify the validity or completion of external professional activities.

## 4. Reference Documents

| Reference | Document | Purpose |
|---|---|---|
| PC-PA-023 | AS-IS Transaction Management Process Analysis | Current-state reference model |
| PC-PA-024 | AS-IS Transaction Management BPMN | Current-state process diagram |
| PC-PA-040 | To-Be Transaction Management Process Design | Future-state process design |
| PC-PA-053 | To-Be Transaction Management BPMN | Future-state process diagram |
| PC-PA-056 | Gap Analysis Framework and Assessment Methodology | Gap assessment standards |
| PC-PA-057 | Consolidated Gap Register | Central gap tracking |
| PC-PA-062 | PG-005 Lead and Opportunity Management Gap Analysis | Opportunity handoff dependencies |
| PC-PA-064 | PG-007 Follow-up Management Gap Analysis | Follow-up and activity dependencies |
| PC-PA-066 | PG-009 Site Visit Management Gap Analysis | Site visit outcome dependencies |
| PC-PA-067 | PG-010 Negotiation Management Gap Analysis | Negotiation outcome and accepted offer dependencies |
| PC-PA-041 | To-Be Management Reporting Process Design | Reporting dependencies |
| PC-PA-042 | To-Be User and Access Administration Process Design | Access and responsibility dependencies |

## 5. Process Overview

### 5.1 Process Group

**PG-011 – Transaction Management**

The process group covers the coordination and monitoring of a potential property sale or rental transaction after the negotiation stage has reached an appropriate handoff point.

### 5.2 Process Inventory

| Process ID | Process Name | Assessment Focus |
|---|---|---|
| PR-041 | Transaction Initiation and Handoff | Transaction creation and negotiation handoff |
| PR-042 | Transaction Progress and Milestone Management | Planning, tracking and updating milestones |
| PR-043 | Transaction Coordination and Exception Management | External coordination, pending conditions and delays |
| PR-044 | Transaction Closure and Outcome Recording | Closure, outcome and reporting |

### 5.3 Process Trigger

A transaction coordination record may be initiated when a negotiation reaches an eligible handoff condition under the approved business rules.

The exact initiation condition, required evidence and authorized role require business validation.

### 5.4 Expected Process Outcome

A transaction record should provide a structured view of:

- The customer and property involved.
- The associated opportunity and negotiation.
- The commercial terms and accepted offer reference.
- Transaction type and current stage.
- Milestones, dates and assigned responsibilities.
- Outstanding conditions and dependencies.
- External-party coordination activities.
- Delays, issues and escalation history.
- Recorded transaction outcome and closure information.

## 6. Assessment Methodology

The assessment uses the following approach:

1. Review the documented AS-IS process.
2. Review the proposed To-Be process.
3. Compare process activities, information, roles, controls and outputs.
4. Identify capability differences.
5. Formulate candidate gaps.
6. Assess business impact and preliminary priority.
7. Identify possible root-cause hypotheses.
8. Map dependencies and requirement implications.
9. Define validation questions.
10. Establish candidate gap closure criteria.

### 6.1 Gap Categories

| Category | Description |
|---|---|
| Process | Missing or inconsistent process activities |
| People and Responsibility | Unclear ownership or accountability |
| Technology and Automation | Missing system capabilities |
| Data and Information | Incomplete or unstructured information |
| Control and Governance | Missing rules, approvals or audit controls |
| Reporting and Performance | Insufficient visibility and measurement |
| Integration and Dependency | Missing coordination between process groups |
| Customer Experience | Potential impact on communication and service continuity |

### 6.2 Priority Definitions

| Priority | Meaning |
|---|---|
| P1 – Critical | A gap that may prevent a core business process from functioning safely or reliably |
| P2 – High | A gap with significant operational, coordination or control impact |
| P3 – Medium | A gap that affects efficiency, consistency or visibility |
| P4 – Low | A gap representing a limited improvement opportunity |

Priorities are preliminary and should be confirmed during validation.

## 7. AS-IS and To-Be Comparison

### 7.1 Transaction Initiation

**AS-IS Reference**

The reference process includes transaction progression following negotiation activities. However, a consistently controlled handoff from negotiation to transaction management may require further definition.

**To-Be Reference**

The proposed process introduces a structured transaction initiation step connected to the relevant customer, property, opportunity and negotiation records.

**Identified Difference**

A controlled transaction initiation capability is required to ensure that a transaction record is created only when the appropriate handoff conditions are met.

### 7.2 Transaction Information

**AS-IS Reference**

Transaction-related information may be distributed across negotiation details, customer records, property information and supporting communications.

**To-Be Reference**

The future-state design proposes a centralized transaction record with structured attributes and references to related business records.

**Identified Difference**

A standardized transaction information model and reliable relationship between business records are required.

### 7.3 Transaction Type

**AS-IS Reference**

Sale and rental activities may have different commercial and coordination requirements.

**To-Be Reference**

The proposed design differentiates transaction types and supports relevant milestones and information.

**Identified Difference**

The system requires controlled transaction-type classification and appropriate process rules for each transaction type.

### 7.4 Milestone Management

**AS-IS Reference**

The reference model includes transaction progress and coordination activities, but a consistent milestone structure requires further assessment.

**To-Be Reference**

The future-state design introduces milestone planning, ownership, due dates, dependencies and status tracking.

**Identified Difference**

A centralized milestone management capability is needed to provide transaction progress visibility.

### 7.5 External Coordination

**AS-IS Reference**

Transaction progression may involve customers, property owners, representatives and external professionals.

**To-Be Reference**

The proposed process records coordination activities, responsible parties, pending items and relevant milestone updates.

**Identified Difference**

External-party coordination needs structured tracking without transferring external professional responsibilities to the platform.

### 7.6 Outstanding Conditions and Issues

**AS-IS Reference**

Pending conditions and blockers may require coordination across multiple participants.

**To-Be Reference**

The proposed process provides structured issue, condition and dependency tracking.

**Identified Difference**

The platform needs a consistent mechanism to record outstanding conditions, responsible parties, due dates and resolution status.

### 7.7 Delay and Escalation Management

**AS-IS Reference**

Transaction delays may affect the expected completion timeline.

**To-Be Reference**

The proposed process includes monitoring, delay identification and escalation.

**Identified Difference**

A standardized delay and escalation mechanism is required to identify transactions requiring management attention.

### 7.8 Transaction Closure

**AS-IS Reference**

Transaction outcomes may require consolidation of information from negotiation, coordination and external activities.

**To-Be Reference**

The proposed design provides controlled closure with an outcome, closure date, reason and supporting references.

**Identified Difference**

A consistent closure framework is required to distinguish successful, unsuccessful, withdrawn, cancelled and other applicable outcomes.

### 7.9 Reporting and Visibility

**AS-IS Reference**

Management visibility depends on the availability and consistency of transaction information.

**To-Be Reference**

The proposed design provides transaction dashboards and reports based on recorded process information.

**Identified Difference**

Structured transaction data and reporting definitions are needed to support reliable monitoring.

## 8. Identified Candidate Gap Register

The following candidate gaps are identified from the process comparison. They represent improvement opportunities requiring validation, not confirmed findings about actual operating practices.

| Gap ID | Gap Title | Category | Priority |
|---|---|---|---|
| GAP-109 | Controlled Transaction Initiation and Eligibility Validation | Process / Control | P2 |
| GAP-110 | Reliable Transaction Relationship and Reference Management | Data / Integration | P2 |
| GAP-111 | Standardized Transaction Information Capture | Data / Information | P2 |
| GAP-112 | Sale and Rental Transaction Differentiation | Process / Data | P2 |
| GAP-113 | Standardized Transaction Lifecycle and Status Management | Process / Control | P2 |
| GAP-114 | Structured Transaction Milestone and Dependency Management | Process / Technology | P2 |
| GAP-115 | Pending Document and Information Reference Tracking | Data / Coordination | P2 |
| GAP-116 | External Party and Professional Coordination Tracking | Process / Integration | P2 |
| GAP-117 | Centralized Transaction Communication and Follow-up Tracking | Process / Integration | P2 |
| GAP-118 | Outstanding Condition, Issue and Blocker Management | Process / Control | P2 |
| GAP-119 | Transaction Delay Monitoring and Escalation Management | Control / Reporting | P2 |
| GAP-120 | Transaction History and Change Traceability | Control / Data | P3 |
| GAP-121 | Standardized Transaction Outcome and Closure Management | Process / Data | P2 |
| GAP-122 | Transaction Progress and Performance Reporting | Reporting / Performance | P2 |

**Total candidate gaps: 14**

Preliminary priority distribution:

| Priority | Count |
|---|---:|
| P1 – Critical | 0 |
| P2 – High | 13 |
| P3 – Medium | 1 |
| P4 – Low | 0 |

The distribution is an initial assessment and may change following stakeholder validation.

## 9. Detailed Gap Analysis

### GAP-109 – Controlled Transaction Initiation and Eligibility Validation

**Category:** Process / Control  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

A controlled transaction initiation mechanism is required to establish when a negotiation is eligible for transaction handoff and creation of a transaction coordination record.

**AS-IS Consideration**

The reference process includes negotiation-to-transaction progression. The exact initiation criteria, required information and authorized initiation responsibility need validation.

**To-Be Expectation**

The proposed process introduces eligibility checks before transaction creation.

**Business Impact**

- Potential premature transaction creation.
- Incomplete transaction records.
- Unclear handoff responsibilities.
- Difficulty identifying the source of a transaction.

**Possible Root Cause Hypotheses**

- Undefined transaction initiation criteria.
- Inconsistent handoff practices.
- Missing mandatory information checks.
- Unclear responsibility for transaction creation.

**Recommended Improvement**

Define transaction initiation criteria, eligible negotiation outcomes, mandatory information and authorized initiation roles.

**Closure Criteria**

- Eligibility rules are documented.
- Transaction initiation conditions are approved.
- Mandatory information is defined.
- The system prevents or flags incomplete initiation.
- The source negotiation remains traceable.

### GAP-110 – Reliable Transaction Relationship and Reference Management

**Category:** Data / Integration  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

A transaction requires reliable relationships with its associated customer, property, opportunity, negotiation and relevant accepted offer version.

**AS-IS Consideration**

Related information may be maintained across different process records.

**To-Be Expectation**

A transaction record should maintain controlled references to the relevant business entities.

**Business Impact**

- Inconsistent transaction context.
- Difficulty tracing the source opportunity.
- Risk of associating the wrong commercial terms.
- Reduced reporting accuracy.

**Possible Root Cause Hypotheses**

- Fragmented information management.
- Missing relationship rules.
- Inconsistent record identifiers.
- Insufficient cross-process integration.

**Recommended Improvement**

Define transaction relationship rules, mandatory references and record-linking validations.

**Closure Criteria**

- Transaction relationships are documented.
- Unique record references are defined.
- Relevant source records can be accessed by authorized users.
- The accepted offer version is traceable.
- Invalid or inconsistent relationships can be detected.

### GAP-111 – Standardized Transaction Information Capture

**Category:** Data / Information  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

A standardized transaction information structure is needed to capture essential transaction details consistently.

**AS-IS Consideration**

The information required for a transaction may be distributed across negotiation, customer and property records.

**To-Be Expectation**

The proposed platform provides structured transaction attributes and mandatory-field validation.

**Business Impact**

- Incomplete transaction records.
- Repeated information collection.
- Difficulty monitoring transaction progress.
- Inconsistent reports.

**Possible Root Cause Hypotheses**

- No standardized transaction information model.
- Inconsistent information capture.
- Missing mandatory-field definitions.

**Recommended Improvement**

Define the transaction data dictionary, mandatory attributes, field formats and validation rules.

**Closure Criteria**

- Transaction attributes are documented.
- Mandatory and optional fields are distinguished.
- Data validation rules are defined.
- Source references and update responsibilities are established.

### GAP-112 – Sale and Rental Transaction Differentiation

**Category:** Process / Data  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

Sale and rental transactions have different commercial terms, information needs and coordination milestones. These differences should be represented in the process and data model.

**AS-IS Consideration**

The reference model covers residential sale and rental scenarios, but detailed differences require confirmation.

**To-Be Expectation**

The future-state process distinguishes transaction types and applies appropriate information and milestone requirements.

**Business Impact**

- Inappropriate milestone application.
- Incomplete transaction details.
- Confusing reports.
- Inconsistent operational handling.

**Possible Root Cause Hypotheses**

- Common transaction structure without sufficient type differentiation.
- Undefined sale and rental rules.
- Missing type-specific information requirements.

**Recommended Improvement**

Define transaction-type-specific fields, milestones, statuses and closure information.

**Closure Criteria**

- Sale and rental transaction types are defined.
- Type-specific attributes are documented.
- Relevant milestone differences are established.
- Reports distinguish transaction types accurately.

### GAP-113 – Standardized Transaction Lifecycle and Status Management

**Category:** Process / Control  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

A consistent transaction lifecycle is required to represent transaction progression and prevent ambiguous or invalid status updates.

**AS-IS Consideration**

Transaction progress may be represented through individual activities and communications.

**To-Be Expectation**

The proposed process defines controlled transaction stages and statuses.

**Business Impact**

- Inconsistent transaction status.
- Difficulty identifying stalled transactions.
- Unreliable management reporting.
- Unclear closure conditions.

**Possible Root Cause Hypotheses**

- Undefined lifecycle stages.
- Inconsistent status terminology.
- Missing status-transition rules.

**Recommended Improvement**

Establish a transaction lifecycle model with permitted transitions, status definitions and closure conditions.

**Closure Criteria**

- Lifecycle stages are documented.
- Status definitions are approved.
- Permitted transitions are established.
- Invalid transitions are prevented or flagged.
- Closure statuses have defined conditions.

### GAP-114 – Structured Transaction Milestone and Dependency Management

**Category:** Process / Technology  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

Transaction milestones require structured planning, assignment, due dates and dependency tracking.

**AS-IS Consideration**

Transaction activities may depend on several participants and external actions.

**To-Be Expectation**

The future-state process provides milestone records with owners, planned dates, status and dependencies.

**Business Impact**

- Missed milestones.
- Limited visibility of pending actions.
- Difficulty identifying dependencies.
- Delayed coordination.

**Possible Root Cause Hypotheses**

- No centralized milestone structure.
- Inconsistent responsibility assignment.
- Limited dependency tracking.
- Lack of milestone monitoring.

**Recommended Improvement**

Implement milestone templates and configurable milestone records for relevant transaction types.

**Closure Criteria**

- Milestone definitions are documented.
- Owners and due dates can be recorded.
- Dependencies are identifiable.
- Milestone status is monitored.
- Changes to milestone dates remain traceable.

### GAP-115 – Pending Document and Information Reference Tracking

**Category:** Data / Coordination  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

The platform requires a structured mechanism to track pending documents, information and external references relevant to transaction coordination.

**AS-IS Consideration**

Transaction progress may depend on information or documents supplied by customers and external professionals.

**To-Be Expectation**

The proposed system records pending items, responsible parties, due dates, receipt status and relevant references.

**Business Impact**

- Incomplete visibility of pending items.
- Repeated requests for information.
- Difficulty identifying outstanding dependencies.
- Delayed coordination.

**Possible Root Cause Hypotheses**

- No centralized pending-item register.
- Unclear responsibility for obtaining information.
- Inconsistent status tracking.

**Recommended Improvement**

Introduce a pending document and information register with clear ownership and status tracking.

**Closure Criteria**

- Pending-item categories are defined.
- Responsible parties can be recorded.
- Due dates and status are maintained.
- Relevant references can be linked.
- The platform does not represent tracking as legal validation or document certification.

### GAP-116 – External Party and Professional Coordination Tracking

**Category:** Process / Integration  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

The transaction process requires structured tracking of external participants and coordination activities.

**AS-IS Consideration**

External parties may include customers, property owners, representatives, legal professionals, banking contacts and other authorized service providers.

**To-Be Expectation**

The platform records relevant external participants, their coordination role, contact references and associated activities.

**Business Impact**

- Unclear external coordination responsibilities.
- Difficulty tracking pending responses.
- Fragmented communication history.
- Limited visibility of dependencies.

**Possible Root Cause Hypotheses**

- External parties not represented consistently in transaction records.
- Missing coordination ownership.
- Incomplete participant information.

**Recommended Improvement**

Define external-party reference records and transaction-level coordination responsibilities.

**Closure Criteria**

- Relevant external-party categories are documented.
- Coordination responsibilities are defined.
- Contact and activity references are traceable.
- Access to personal information is controlled.
- External professional decisions remain outside the platform's authority.

### GAP-117 – Centralized Transaction Communication and Follow-up Tracking

**Category:** Process / Integration  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

Transaction-related communication and follow-up activities should be associated with the relevant transaction record.

**AS-IS Consideration**

Communication may take place through different channels and may relate to multiple participants and milestones.

**To-Be Expectation**

The proposed process links follow-up activities and communication records to the transaction and relevant participants.

**Business Impact**

- Missing communication context.
- Repeated follow-ups.
- Unclear pending actions.
- Difficulty reviewing transaction history.

**Possible Root Cause Hypotheses**

- Follow-up activities maintained separately.
- No transaction-level communication history.
- Inconsistent activity linkage.

**Recommended Improvement**

Integrate transaction records with the follow-up management capability and define communication-recording standards.

**Closure Criteria**

- Transaction-related activities can be linked to transactions.
- Follow-up ownership is visible.
- Activity outcomes are recorded.
- Relevant communication references are maintained.
- Duplicate tracking is minimized.

### GAP-118 – Outstanding Condition, Issue and Blocker Management

**Category:** Process / Control  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

Outstanding transaction conditions, issues and blockers require structured tracking until resolution, withdrawal or an appropriate closure outcome.

**AS-IS Consideration**

Transaction progression may depend on pending information, participant responses and external actions.

**To-Be Expectation**

The proposed process provides a structured register of issues, conditions and blockers.

**Business Impact**

- Unresolved dependencies.
- Unclear accountability.
- Delayed transaction progression.
- Limited management visibility.

**Possible Root Cause Hypotheses**

- No structured issue register.
- Missing resolution ownership.
- Inconsistent blocker classification.
- No defined escalation criteria.

**Recommended Improvement**

Introduce transaction-level issue and condition tracking with priority, owner, due date, status and resolution details.

**Closure Criteria**

- Issue categories are defined.
- Ownership is assigned.
- Resolution status is recorded.
- Escalation rules are documented.
- Historical issue information remains available.

### GAP-119 – Transaction Delay Monitoring and Escalation Management

**Category:** Control / Reporting  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

The platform requires a consistent mechanism to identify overdue milestones, delayed transactions and issues requiring management attention.

**AS-IS Consideration**

Transaction delays may be associated with pending external actions, incomplete information or unresolved conditions.

**To-Be Expectation**

The proposed process monitors milestone due dates, identifies delays and supports escalation.

**Business Impact**

- Delays may remain unnoticed.
- Management intervention may be late.
- Customers may receive inconsistent updates.
- Transaction forecasts may become unreliable.

**Possible Root Cause Hypotheses**

- Missing due-date monitoring.
- No standardized delay classification.
- Undefined escalation responsibility.
- Limited management dashboard visibility.

**Recommended Improvement**

Define delay categories, overdue conditions, escalation levels and notification responsibilities.

**Closure Criteria**

- Delay definitions are approved.
- Overdue milestones can be identified.
- Escalation ownership is documented.
- Escalation actions are traceable.
- Reports distinguish delayed, blocked and normally progressing transactions.

### GAP-120 – Transaction History and Change Traceability

**Category:** Control / Data  
**Priority:** P3 – Medium  
**Status:** Candidate – Pending Validation

**Gap Description**

Changes to transaction information, milestones, responsibilities and statuses should remain traceable.

**AS-IS Consideration**

Transaction details may change as new information becomes available.

**To-Be Expectation**

The future-state design supports transaction history and records relevant changes.

**Business Impact**

- Difficulty understanding previous decisions.
- Limited accountability.
- Reduced auditability.
- Confusion over updated transaction information.

**Possible Root Cause Hypotheses**

- No structured change history.
- Inconsistent update practices.
- Missing user and timestamp information.

**Recommended Improvement**

Define transaction audit attributes and retain relevant change history.

**Closure Criteria**

- Important transaction changes are recorded.
- User and timestamp information is maintained.
- Previous and updated values are traceable where appropriate.
- Access to history is controlled.
- Retention requirements are established.

### GAP-121 – Standardized Transaction Outcome and Closure Management

**Category:** Process / Data  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

A standardized transaction closure process is required to record the outcome and distinguish transaction coordination closure from legal or financial completion.

**AS-IS Consideration**

Transaction outcomes may depend on negotiation decisions and external activities.

**To-Be Expectation**

The future-state process defines closure conditions, outcome categories, closure dates and relevant references.

**Business Impact**

- Ambiguous transaction outcomes.
- Incomplete historical records.
- Inaccurate success reporting.
- Difficulty distinguishing unsuccessful and completed transactions.

**Possible Root Cause Hypotheses**

- Undefined closure criteria.
- Inconsistent outcome categories.
- Missing supporting references.
- Confusion between commercial agreement and legal execution.

**Recommended Improvement**

Define transaction outcome categories and closure rules.

Potential outcomes may include:

- Completed – as recorded by an authorized user with appropriate supporting status or evidence.
- Withdrawn.
- Cancelled.
- Unsuccessful.
- On Hold.
- Other – subject to a defined reason.

The final categories and definitions require business validation.

**Closure Criteria**

- Outcome categories are approved.
- Closure conditions are documented.
- Closure date and reason are recorded.
- Relevant external milestone status is represented accurately.
- Commercial agreement, legal execution and transaction completion are not treated as interchangeable events.

### GAP-122 – Transaction Progress and Performance Reporting

**Category:** Reporting / Performance  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

Management requires structured visibility into transaction status, progress, pending milestones, delays and recorded outcomes.

**AS-IS Consideration**

Reporting quality depends on the availability and consistency of transaction information.

**To-Be Expectation**

The future-state process provides transaction dashboards and reports using standardized transaction records.

**Business Impact**

- Limited transaction pipeline visibility.
- Difficulty identifying delayed transactions.
- Inconsistent outcome reporting.
- Reduced management oversight.

**Possible Root Cause Hypotheses**

- Incomplete transaction data.
- Undefined reporting measures.
- Missing milestone status information.
- Inconsistent closure recording.

**Recommended Improvement**

Define transaction reporting requirements and connect them to the management reporting process.

**Closure Criteria**

- Transaction reporting needs are documented.
- Required dimensions and filters are defined.
- Data definitions are approved.
- Reports distinguish actual recorded results from estimates.
- Access to transaction information is role-controlled.

## 10. Root Cause Analysis

The following root causes are hypotheses for validation.

| Root Cause ID | Potential Root Cause | Related Gaps |
|---|---|---|
| PG011-RCA-001 | Transaction initiation criteria may not be sufficiently standardized | GAP-109 |
| PG011-RCA-002 | Business record relationships may lack consistent identification and linkage rules | GAP-110 |
| PG011-RCA-003 | Transaction information requirements may not be fully standardized | GAP-111, GAP-112 |
| PG011-RCA-004 | Transaction lifecycle and milestone governance may require further definition | GAP-113, GAP-114 |
| PG011-RCA-005 | Pending information and external coordination may lack centralized tracking | GAP-115, GAP-116 |
| PG011-RCA-006 | Transaction communication and follow-up information may be fragmented | GAP-117 |
| PG011-RCA-007 | Outstanding conditions and blockers may lack structured ownership and resolution tracking | GAP-118 |
| PG011-RCA-008 | Delay identification and escalation rules may not be standardized | GAP-119 |
| PG011-RCA-009 | Transaction changes may not be consistently traceable | GAP-120 |
| PG011-RCA-010 | Transaction closure and outcome definitions may be inconsistent | GAP-121 |
| PG011-RCA-011 | Reporting definitions and source information may not be sufficiently standardized | GAP-122 |

## 11. Business Impact Assessment

| Impact Area | Potential Impact | Related Gaps |
|---|---|---|
| Operational Efficiency | Repeated coordination and information collection | GAP-111, GAP-115, GAP-117 |
| Transaction Visibility | Limited understanding of current progress | GAP-113, GAP-114, GAP-122 |
| Accountability | Unclear ownership of milestones and pending activities | GAP-114, GAP-116, GAP-118 |
| Delay Management | Late identification of overdue milestones | GAP-119 |
| Data Quality | Inconsistent transaction details and relationships | GAP-110, GAP-111, GAP-112 |
| Governance | Insufficient control over initiation and closure | GAP-109, GAP-113, GAP-121 |
| Traceability | Difficulty reconstructing transaction history | GAP-120 |
| Management Decision-Making | Incomplete or inconsistent performance information | GAP-122 |
| Customer Experience | Potentially inconsistent updates and coordination | GAP-116, GAP-117, GAP-119 |

## 12. Recommended Improvement Roadmap

| Improvement ID | Improvement Area | Related Gaps | Recommended Action |
|---|---|---|---|
| PG011-IMP-001 | Transaction Initiation | GAP-109 | Define initiation and eligibility rules |
| PG011-IMP-002 | Transaction Data Model | GAP-110, GAP-111 | Define transaction attributes and record relationships |
| PG011-IMP-003 | Transaction Type Rules | GAP-112 | Define sale and rental requirements |
| PG011-IMP-004 | Lifecycle Governance | GAP-113 | Establish transaction stages and status transitions |
| PG011-IMP-005 | Milestone Management | GAP-114 | Define milestone templates, ownership and dependencies |
| PG011-IMP-006 | Pending Information Tracking | GAP-115 | Create a pending-item tracking capability |
| PG011-IMP-007 | External Coordination | GAP-116 | Define external participant and coordination tracking |
| PG011-IMP-008 | Follow-up Integration | GAP-117 | Link activities to transaction records |
| PG011-IMP-009 | Issue and Condition Management | GAP-118 | Introduce structured issue tracking |
| PG011-IMP-010 | Delay and Escalation Control | GAP-119 | Define overdue monitoring and escalation rules |
| PG011-IMP-011 | Audit and History | GAP-120 | Define change-history requirements |
| PG011-IMP-012 | Transaction Closure | GAP-121 | Standardize outcomes and closure criteria |
| PG011-IMP-013 | Transaction Reporting | GAP-122 | Define transaction dashboards and reporting measures |

### 12.1 Suggested Implementation Sequence

**Foundation**

- Transaction initiation rules.
- Transaction information model.
- Record relationships.
- Transaction types.
- Lifecycle and status definitions.

**Operational Management**

- Milestone planning.
- Pending information tracking.
- External coordination.
- Follow-up integration.
- Issue and condition management.

**Monitoring and Governance**

- Delay and escalation management.
- Transaction history.
- Closure and outcome management.
- Management reporting.

This is a proposed implementation sequence. Detailed prioritization should be finalized during requirements analysis and release planning.

## 13. Cross-Process Dependencies

Transaction Management depends on several upstream and supporting process groups.

| Process Group | Dependency | Related Transaction Gaps |
|---|---|---|
| PG-001 Property Acquisition and Management | Accurate property identity and availability information | GAP-110, GAP-111 |
| PG-002 Property Owner and Seller Management | Owner and representative information | GAP-110, GAP-116 |
| PG-003 Customer Management | Customer identity and contact information | GAP-110, GAP-111, GAP-116 |
| PG-005 Lead and Opportunity Management | Opportunity record and transaction context | GAP-109, GAP-110 |
| PG-006 Agent Assignment and Coordination | Assigned agent and coordination ownership | GAP-114, GAP-116, GAP-117 |
| PG-007 Follow-up Management | Transaction-related activities and reminders | GAP-117, GAP-119 |
| PG-009 Site Visit Management | Site visit outcomes and related coordination history | GAP-110, GAP-117 |
| PG-010 Negotiation Management | Negotiation outcome and accepted offer reference | GAP-109, GAP-110, GAP-112 |
| PG-012 Management Reporting | Reporting definitions and dashboards | GAP-122 |
| PG-013 User and Access Administration | Role-based permissions and user accountability | GAP-109, GAP-114, GAP-120 |

### 13.1 Critical Handoff Considerations

1. Negotiation Management should provide the relevant negotiation outcome and accepted offer reference.
2. Transaction Management should create a separate transaction coordination record when initiation criteria are met.
3. The transaction record should preserve links to its source opportunity and negotiation.
4. Transaction milestones should be assigned to authorized internal users or recorded external responsibilities.
5. Follow-up activities should remain linked to their relevant transaction and participants.
6. Transaction closure should update relevant operational records only through defined business rules.
7. Management reporting should use standardized transaction stages and outcomes.

A transaction handoff does not imply that a legal agreement has been executed or that funds have been transferred.

## 14. Requirement Implications

The identified gaps will influence future business and functional requirements.

| Requirement Area | Expected Requirement Implication | Related Gaps |
|---|---|---|
| Transaction Initiation | System should support controlled transaction creation | GAP-109 |
| Record Relationships | System should link transactions with relevant business records | GAP-110 |
| Transaction Data | System should capture required transaction information | GAP-111 |
| Transaction Type | System should support sale and rental classification | GAP-112 |
| Lifecycle | System should maintain controlled transaction stages and statuses | GAP-113 |
| Milestones | System should support milestone creation and monitoring | GAP-114 |
| Pending Information | System should track pending documents and information references | GAP-115 |
| External Parties | System should record external coordination participants | GAP-116 |
| Follow-ups | System should associate activities with transactions | GAP-117 |
| Issues | System should track outstanding conditions and blockers | GAP-118 |
| Escalation | System should identify overdue milestones and support escalation | GAP-119 |
| Audit History | System should maintain relevant transaction change history | GAP-120 |
| Closure | System should capture transaction outcomes and closure information | GAP-121 |
| Reporting | System should provide transaction progress and outcome reports | GAP-122 |

Formal functional requirement IDs will be assigned during requirements analysis. No FR identifiers are allocated in this document.

## 15. Business Rules Requiring Definition

| Rule Reference | Business Rule Area | Rule to Be Defined |
|---|---|---|
| PG011-BR-001 | Transaction Initiation | Conditions under which a negotiation can be handed off |
| PG011-BR-002 | Mandatory Information | Required information before transaction creation |
| PG011-BR-003 | Record Relationships | Mandatory customer, property, opportunity and negotiation references |
| PG011-BR-004 | Transaction Type | Sale and rental classification rules |
| PG011-BR-005 | Lifecycle | Permitted transaction stage transitions |
| PG011-BR-006 | Milestones | Milestone templates and applicability |
| PG011-BR-007 | Responsibility | Rules for assigning internal owners |
| PG011-BR-008 | External Coordination | Recording external participants and responsibilities |
| PG011-BR-009 | Pending Items | Rules for recording and resolving outstanding information |
| PG011-BR-010 | Delay Management | Conditions for identifying overdue milestones |
| PG011-BR-011 | Escalation | Escalation thresholds and authority |
| PG011-BR-012 | Closure | Conditions and evidence references required for closure |
| PG011-BR-013 | Outcome Recording | Standard outcome categories and reasons |
| PG011-BR-014 | Audit History | Transaction information requiring change-history retention |
| PG011-BR-015 | Access Control | Authorized roles for transaction creation, update and closure |

## 16. Data and Information Requirements

The following information groups should be evaluated during data modelling.

| Data Group | Example Attributes |
|---|---|
| Transaction Identity | Transaction ID, transaction reference, creation date |
| Transaction Classification | Sale or rental, transaction category |
| Customer Reference | Customer ID, customer role |
| Property Reference | Property ID, property reference |
| Opportunity Reference | Opportunity ID |
| Negotiation Reference | Negotiation ID, accepted offer version |
| Commercial Context | Agreed commercial terms reference, recorded agreed amount where applicable |
| Transaction Status | Current stage, status, status date |
| Milestone Information | Milestone name, owner, planned date, actual date, status |
| Pending Information | Item type, description, responsible party, due date, status |
| External Participants | Party name, role, contact reference |
| Coordination Activities | Activity ID, date, owner, outcome |
| Issue Information | Issue ID, category, priority, owner, resolution status |
| Delay Information | Delay reason, affected milestone, escalation status |
| Closure Information | Outcome, closure date, reason, supporting reference |
| Audit Information | Created by, updated by, timestamps, change history |

Data retention, privacy, mandatory attributes and access restrictions require further validation.

## 17. Validation Questions

The following questions should be addressed during stakeholder review.

### 17.1 Transaction Initiation

- PG011-OQ-001: What specific negotiation outcome permits transaction initiation?
- PG011-OQ-002: Who is authorized to initiate a transaction?
- PG011-OQ-003: Which fields must be available before transaction creation?
- PG011-OQ-004: Can a transaction be created while some commercial details remain pending?
- PG011-OQ-005: How should duplicate transaction initiation be identified?

### 17.2 Transaction Information and Relationships

- PG011-OQ-006: Which transaction attributes are mandatory?
- PG011-OQ-007: Can one opportunity result in multiple transaction records?
- PG011-OQ-008: How should the platform handle changes to the accepted offer reference?
- PG011-OQ-009: Which customer and property references must be retained?
- PG011-OQ-010: Which information should be visible to each internal role?

### 17.3 Transaction Type and Lifecycle

- PG011-OQ-011: Which transaction types are supported in the initial release?
- PG011-OQ-012: What milestone differences apply to sale and rental transactions?
- PG011-OQ-013: Which transaction stages and statuses are required?
- PG011-OQ-014: Which stage transitions require approval?
- PG011-OQ-015: Can a transaction be placed on hold and subsequently reactivated?

### 17.4 Milestone and External Coordination

- PG011-OQ-016: Which milestones should be tracked for a sale transaction?
- PG011-OQ-017: Which milestones should be tracked for a rental transaction?
- PG011-OQ-018: Who is responsible for maintaining milestone dates?
- PG011-OQ-019: How should external-party responsibilities be represented?
- PG011-OQ-020: Should document references be stored as links, attachments or metadata?
- PG011-OQ-021: What information should be recorded when an external party completes a milestone?

### 17.5 Issues and Delays

- PG011-OQ-022: Which conditions should be classified as transaction blockers?
- PG011-OQ-023: Who can resolve or close an outstanding issue?
- PG011-OQ-024: What constitutes an overdue milestone?
- PG011-OQ-025: Which delays require management escalation?
- PG011-OQ-026: Should escalation notifications be configurable?

### 17.6 Closure and Reporting

- PG011-OQ-027: What are the approved transaction outcome categories?
- PG011-OQ-028: What evidence or reference is required before recording a transaction as completed?
- PG011-OQ-029: How should unsuccessful, withdrawn and cancelled transactions be distinguished?
- PG011-OQ-030: Which transaction measures should appear on management dashboards?
- PG011-OQ-031: Should closed transaction records be editable, reopened or retained as read-only?
- PG011-OQ-032: What transaction information is required for management and audit reporting?

## 18. Assumptions

| Assumption ID | Description | Status |
|---|---|---|
| PG011-ASM-001 | PropConnect will support residential property sale and rental transaction coordination | To Be Validated |
| PG011-ASM-002 | Transaction initiation will normally follow an eligible negotiation handoff | To Be Validated |
| PG011-ASM-003 | Each transaction will have a unique system-generated identifier | Proposed |
| PG011-ASM-004 | Transactions will reference existing customer and property records | Proposed |
| PG011-ASM-005 | Transaction milestones may vary by transaction type | To Be Validated |
| PG011-ASM-006 | External professionals will continue to perform their authorized services independently | Working Boundary |
| PG011-ASM-007 | The platform will record external milestone information supplied by authorized users | Proposed |
| PG011-ASM-008 | Transaction reporting will depend on the completeness of recorded information | Working Assumption |

## 19. Constraints

| Constraint ID | Description |
|---|---|
| PG011-CON-001 | The platform will not independently verify legal ownership or property title |
| PG011-CON-002 | Legal agreements and statutory documentation remain outside platform drafting responsibilities |
| PG011-CON-003 | Banking, payment and tax activities remain external |
| PG011-CON-004 | Transaction status accuracy depends on timely updates by authorized users |
| PG011-CON-005 | External-party updates may not be available through direct system integration |
| PG011-CON-006 | Initial release scope is focused on residential property consultancy operations |
| PG011-CON-007 | Reporting quality depends on approved data definitions and consistent record maintenance |

## 20. Risks

| Risk ID | Risk Description | Potential Impact | Proposed Mitigation |
|---|---|---|---|
| PG011-RSK-001 | Transaction initiated without sufficient negotiation context | Incorrect or incomplete transaction records | Define eligibility checks and mandatory references |
| PG011-RSK-002 | Incorrect linkage between customer, property and negotiation | Data inconsistency | Apply record relationship validation |
| PG011-RSK-003 | Milestones not updated regularly | Inaccurate progress visibility | Assign owners and monitor overdue milestones |
| PG011-RSK-004 | External-party dependencies remain unresolved | Transaction delays | Track external responsibilities and pending items |
| PG011-RSK-005 | Commercial agreement is interpreted as legal completion | Incorrect closure reporting | Define distinct commercial and legal milestone statuses |
| PG011-RSK-006 | Transaction records are closed without appropriate outcome details | Incomplete historical information | Enforce closure validation |
| PG011-RSK-007 | Sensitive transaction information is exposed to unauthorized users | Privacy and confidentiality risk | Implement role-based and record-level access |
| PG011-RSK-008 | Reporting uses inconsistent transaction status definitions | Misleading management information | Establish reporting definitions and data controls |

## 21. Gap Validation and Closure Approach

Each candidate gap should be reviewed with the relevant business stakeholders and process owners.

The validation process should confirm:

1. Whether the identified capability is genuinely required.
2. Whether the proposed To-Be process addresses the business need.
3. Whether the gap is distinct from gaps in other process groups.
4. Whether the proposed priority is appropriate.
5. Whether the recommended improvement is feasible.
6. Whether additional controls or dependencies are required.
7. Whether the gap should be addressed in the initial release or a later phase.

### 21.1 Gap Status

| Status | Meaning |
|---|---|
| Candidate | Identified through process comparison |
| Pending Validation | Awaiting business review |
| Validated | Confirmed by the appropriate reviewer |
| Accepted | Accepted for solution planning |
| Deferred | Recognized but planned for a later phase |
| Rejected | Determined not to be a valid gap |
| Closed | Addressed and closure criteria satisfied |

All GAP-109 to GAP-122 records currently remain candidate gaps pending validation.

## 22. Consolidated Findings

The PG-011 assessment identifies 14 candidate gaps across transaction initiation, information management, lifecycle control, milestone coordination, external-party tracking, issue management, escalation, closure and reporting.

The most significant improvement themes are:

1. Establishing a controlled handoff from negotiation to transaction management.
2. Maintaining reliable relationships between transaction and upstream business records.
3. Introducing standardized transaction information and lifecycle management.
4. Providing structured milestone planning and progress monitoring.
5. Tracking external dependencies without assuming external professional responsibilities.
6. Improving issue, delay and escalation visibility.
7. Establishing reliable transaction outcome and closure recording.
8. Supporting management oversight through standardized reporting.

These improvements are expected to strengthen transaction coordination, accountability and operational visibility.

## 23. Traceability Summary

| Business Objective | Related Gap Areas |
|---|---|
| OBJ-001 – Centralize Property Information | GAP-110, GAP-111 |
| OBJ-002 – Improve Customer Information Management | GAP-110, GAP-111 |
| OBJ-003 – Improve Enquiry and Lead Tracking | GAP-109, GAP-110 |
| OBJ-004 – Improve Follow-up Management | GAP-117, GAP-119 |
| OBJ-005 – Improve Agent Coordination | GAP-114, GAP-116 |
| OBJ-007 – Improve Negotiation and Transaction Tracking | GAP-109 to GAP-121 |
| OBJ-008 – Improve Management Reporting | GAP-119, GAP-122 |
| OBJ-009 – Reduce Manual Operational Effort | GAP-111, GAP-114, GAP-115, GAP-117 |

## 24. Consolidated Gap Register Update

The following records should be added to the master register PC-PA-057.

| Gap ID | Process Group | Gap Title | Priority | Status |
|---|---|---|---|---|
| GAP-109 | PG-011 | Controlled Transaction Initiation and Eligibility Validation | P2 | Candidate |
| GAP-110 | PG-011 | Reliable Transaction Relationship and Reference Management | P2 | Candidate |
| GAP-111 | PG-011 | Standardized Transaction Information Capture | P2 | Candidate |
| GAP-112 | PG-011 | Sale and Rental Transaction Differentiation | P2 | Candidate |
| GAP-113 | PG-011 | Standardized Transaction Lifecycle and Status Management | P2 | Candidate |
| GAP-114 | PG-011 | Structured Transaction Milestone and Dependency Management | P2 | Candidate |
| GAP-115 | PG-011 | Pending Document and Information Reference Tracking | P2 | Candidate |
| GAP-116 | PG-011 | External Party and Professional Coordination Tracking | P2 | Candidate |
| GAP-117 | PG-011 | Centralized Transaction Communication and Follow-up Tracking | P2 | Candidate |
| GAP-118 | PG-011 | Outstanding Condition, Issue and Blocker Management | P2 | Candidate |
| GAP-119 | PG-011 | Transaction Delay Monitoring and Escalation Management | P2 | Candidate |
| GAP-120 | PG-011 | Transaction History and Change Traceability | P3 | Candidate |
| GAP-121 | PG-011 | Standardized Transaction Outcome and Closure Management | P2 | Candidate |
| GAP-122 | PG-011 | Transaction Progress and Performance Reporting | P2 | Candidate |

**Process Coverage Update**

| Process Group | Assessment Document | Coverage Status |
|---|---|---|
| PG-011 – Transaction Management | PC-PA-068 | Assessment Prepared – Validation Pending |

The master register should be updated with these records while preserving the existing gap IDs and previously recorded process assessments.

## 25. Review and Approval

| Review Role | Responsibility | Status |
|---|---|---|
| Business Analyst | Prepare and maintain gap assessment | Prepared |
| Business Owner / Sponsor | Validate business relevance and priorities | Pending |
| Sales Manager / Process Owner | Review transaction coordination requirements | Pending |
| Operations Representative | Review milestone and coordination requirements | Pending |
| Project Manager / Delivery Lead | Review delivery implications | Pending |

### Document Approval

| Approval Attribute | Details |
|---|---|
| Document ID | PC-PA-068 |
| Version | 1.0 |
| Approval Status | Pending Approval |
| Approved By | To Be Confirmed |
| Approval Date | To Be Confirmed |

---

**End of Document**
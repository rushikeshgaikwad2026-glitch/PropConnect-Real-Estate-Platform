# PG-005 – Lead and Opportunity Management Gap Analysis

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | PG-005 – Lead and Opportunity Management Gap Analysis |
| Document ID | PC-PA-062 |
| Process Group | PG-005 – Lead and Opportunity Management |
| Process IDs | PR-017 to PR-020 |
| Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Creation Date | 31 December 2026 |
| Review Status | Pending Review |
| Approval Status | Pending Approval |
| Classification | Project Documentation |

---

# 1. Introduction

## 1.1 Purpose

This document presents the gap analysis for **PG-005 – Lead and Opportunity Management** within the PropConnect project.

The purpose is to compare the proposed current-state process model (AS-IS) with the designed future-state process model (To-Be) to identify differences in business processes, responsibilities, information management, operational controls, technology capabilities and management visibility.

The analysis focuses on how prospective customers are qualified, how leads are created and managed, how specific business opportunities are established, and how potential property transactions progress through the consultancy lifecycle.

## 1.2 Background

Lead and Opportunity Management connects enquiry handling with the subsequent sales or rental transaction lifecycle.

An enquiry represents an incoming expression of interest or request. Not every enquiry necessarily represents a qualified business prospect. A lead represents a prospective customer or engagement that meets defined qualification conditions. An opportunity represents a specific potential transaction, such as a residential property purchase or rental.

These concepts must remain distinct to support accurate tracking, ownership, follow-up, conversion analysis and pipeline reporting.

The future-state PropConnect solution proposes structured lead qualification, controlled conversion, opportunity creation, lifecycle management, activity tracking and integration with downstream operational processes.

## 1.3 Objectives

The objectives of this gap analysis are to:

1. Assess the differences between the AS-IS and To-Be lead management processes.
2. Identify gaps in lead qualification and conversion.
3. Evaluate how lead ownership, assignment and reassignment should be controlled.
4. Identify gaps in opportunity creation and relationship management.
5. Assess opportunity stage definitions and progression controls.
6. Evaluate lead and opportunity lifecycle management.
7. Identify gaps in loss, disqualification and reactivation handling.
8. Assess integration with follow-ups, property matching, site visits and negotiation.
9. Identify pipeline visibility and reporting improvement opportunities.
10. Establish candidate recommendations and closure criteria for each identified gap.

## 1.4 Analysis Approach

The analysis follows the gap assessment methodology defined in:

**PC-PA-056 – Gap Analysis Framework and Assessment Methodology**

The comparison considers:

- Current-state process activities and decision points.
- Future-state process capabilities.
- Business rules and process controls.
- Information requirements and relationships.
- Roles and responsibilities.
- Operational exceptions.
- Reporting and monitoring requirements.
- Dependencies on related process groups.

All gaps in this document are candidate findings requiring validation before they are treated as confirmed business requirements or implementation commitments.

---

# 2. Reference Documents

| Reference ID | Document | Purpose |
|---|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework | Process architecture and process identification |
| PC-PA-003 | AS-IS Enquiry Management Process Analysis | Upstream enquiry process |
| PC-PA-005 | AS-IS Lead and Opportunity Management Process Analysis | Current-state reference model |
| PC-PA-006 | AS-IS Lead and Opportunity Management BPMN | Current-state process diagram |
| PC-PA-029 | To-Be Business Process Framework and Future-State Design Principles | Future-state design principles |
| PC-PA-032 | To-Be Customer Management Process Design | Customer information and identity management |
| PC-PA-033 | To-Be Enquiry Management Process Design | Enquiry qualification and handoff |
| PC-PA-034 | To-Be Lead and Opportunity Management Process Design | Future-state process design |
| PC-PA-036 | To-Be Follow-up Management Process Design | Follow-up integration |
| PC-PA-037 | To-Be Property Search and Matching Process Design | Property matching integration |
| PC-PA-038 | To-Be Site Visit Management Process Design | Site visit integration |
| PC-PA-039 | To-Be Negotiation Management Process Design | Negotiation handoff |
| PC-PA-043 | To-Be Property Acquisition and Management BPMN | Property inventory process diagram |
| PC-PA-047 | To-Be Lead and Opportunity Management BPMN | Future-state process diagram |
| PC-PA-048 | To-Be Agent Assignment and Coordination BPMN | Assignment process diagram |
| PC-PA-049 | To-Be Follow-up Management BPMN | Follow-up process diagram |
| PC-PA-050 | To-Be Property Search and Matching BPMN | Property matching process diagram |
| PC-PA-051 | To-Be Site Visit Management BPMN | Site visit process diagram |
| PC-PA-052 | To-Be Negotiation Management BPMN | Negotiation process diagram |
| PC-PA-056 | Gap Analysis Framework and Assessment Methodology | Gap assessment standards |
| PC-PA-057 | Consolidated Gap Register | Central gap tracking |
| PC-PA-060 | PG-003 Customer Management Gap Analysis | Customer identity and relationship gaps |
| PC-PA-061 | PG-004 Enquiry Management Gap Analysis | Enquiry qualification and conversion handoff |

---

# 3. Process Overview

## 3.1 Process Group Information

| Attribute | Details |
|---|---|
| Process Group ID | PG-005 |
| Process Group Name | Lead and Opportunity Management |
| Process IDs | PR-017 to PR-020 |
| Business Area | Sales and Rental Operations |
| Primary Process Owner | Proposed Sales Manager |
| Primary Participants | Sales Manager, Real Estate Agent, Operations Coordinator |
| Upstream Process | PG-004 – Enquiry Management |
| Downstream Processes | PG-006, PG-007, PG-008, PG-009, PG-010 and PG-011 |
| Primary Business Outcome | Qualified leads and traceable potential property transactions |

## 3.2 Process Scope

The gap analysis covers the following process areas:

| Process ID | Process Name | Analysis Focus |
|---|---|---|
| PR-017 | Lead Qualification and Creation | Assessment of prospective customer suitability and conversion from enquiry |
| PR-018 | Lead Assignment and Management | Lead ownership, assignment, reassignment and monitoring |
| PR-019 | Opportunity Creation and Management | Creation and management of specific potential transactions |
| PR-020 | Opportunity Progression and Closure | Stage progression, outcome recording, closure and reactivation |

## 3.3 Key Business Concepts

The following distinctions are essential to the analysis.

| Business Entity | Definition | Example |
|---|---|---|
| Customer | A person or organization represented by a customer profile | An individual looking for a residential apartment |
| Enquiry | An incoming request or expression of interest | A customer enquires about a 2 BHK apartment |
| Lead | A qualified prospective customer or engagement record | The enquiry is assessed and accepted as a qualified prospect |
| Opportunity | A specific potential business transaction | The customer is considering purchasing a particular apartment |
| Follow-up | A scheduled or completed interaction or action | The agent calls the customer regarding property options |

One customer may have multiple enquiries, multiple leads where separate qualified engagements are justified, and multiple opportunities.

A lead may result in one or more opportunities where the customer is considering distinct property transactions. These relationships must be controlled and traceable rather than assumed to be one-to-one.

---

# 4. AS-IS and To-Be Comparison

## 4.1 Current-State Reference

The AS-IS reference model describes a potential lead and opportunity management approach in which enquiry information is assessed, a prospective customer may be recognized as a lead, and potential transactions are followed through subsequent interactions.

The principal areas examined include:

- Lead identification and qualification.
- Lead creation and customer association.
- Lead assignment and ownership.
- Opportunity identification.
- Opportunity progress tracking.
- Follow-up coordination.
- Loss and closure recording.
- Management visibility.

The level of standardization, automation and control in the current environment requires validation.

## 4.2 Future-State Reference

The To-Be process defined in PC-PA-034 proposes a structured approach that includes:

1. Receiving an enquiry eligible for lead assessment.
2. Reviewing customer and enquiry information.
3. Applying defined lead qualification criteria.
4. Recording the qualification decision and supporting information.
5. Creating or associating a lead.
6. Assigning lead ownership.
7. Creating a specific opportunity when a potential transaction is identified.
8. Linking the opportunity with the relevant customer, lead, requirement and property where applicable.
9. Tracking opportunity stages and progression.
10. Coordinating follow-up activities.
11. Recording disqualification, loss, closure or reactivation outcomes.
12. Providing pipeline visibility for authorized management users.

## 4.3 Comparison Matrix

| Analysis Area | AS-IS Reference | To-Be Design | Identified Difference |
|---|---|---|---|
| Lead qualification | Qualification approach requires validation | Defined qualification criteria and decision recording | Standardization gap |
| Enquiry-to-lead conversion | Conversion handling requires validation | Controlled conversion with source linkage | Conversion control gap |
| Lead identity | Lead information handling requires validation | Structured lead records associated with customer and enquiry | Information management gap |
| Duplicate lead handling | Duplicate prevention requires validation | Duplicate identification and relationship handling | Data quality gap |
| Lead ownership | Assignment and accountability require validation | Controlled assignment and ownership tracking | Responsibility gap |
| Lead lifecycle | Lifecycle consistency requires validation | Defined lead statuses and transitions | Lifecycle control gap |
| Opportunity identification | Opportunity creation approach requires validation | Structured opportunity creation | Capability gap |
| Opportunity relationships | Relationship handling requires validation | Links to customer, lead, requirement and relevant property | Relationship management gap |
| Multiple opportunities | Handling of multiple potential transactions requires validation | Supports multiple distinct opportunities where justified | Relationship and scalability gap |
| Opportunity progression | Stage tracking requires validation | Defined stages and progression conditions | Process control gap |
| Follow-up integration | Activity linkage requires validation | Follow-ups linked to relevant lead and opportunity | Coordination gap |
| Loss and disqualification | Outcome recording requires validation | Structured reasons and closure handling | Outcome management gap |
| Reactivation | Reopening approach requires validation | Controlled reactivation with history preservation | Lifecycle gap |
| Pipeline monitoring | Management visibility requires validation | Structured pipeline views and reporting | Reporting gap |
| Downstream handoffs | Handoff consistency requires validation | Defined connections to matching, visits, negotiation and transaction processes | Integration gap |

---

# 5. Identified Gap Register

## 5.1 Gap Summary

The following candidate gaps have been identified through comparison of the AS-IS and To-Be reference models.

All gap records remain subject to validation.

| Gap ID | Gap Title | Category | Impact | Priority |
|---|---|---|---|---|
| GAP-039 | Standardized Lead Qualification Criteria and Evidence | Process | High | P2 |
| GAP-040 | Controlled Enquiry-to-Lead Conversion and Traceability | Process | High | P2 |
| GAP-041 | Lead Identity, Ownership and Duplicate Management | Data and Information | High | P2 |
| GAP-042 | Standardized Lead Lifecycle and Status Management | Process | High | P2 |
| GAP-043 | Structured Opportunity Creation and Relationship Management | Process | High | P2 |
| GAP-044 | Multiple Opportunity Management for Customers and Leads | Data and Information | High | P2 |
| GAP-045 | Standardized Opportunity Stages and Progression Controls | Process | High | P2 |
| GAP-046 | Lead and Opportunity Assignment and Ownership Control | People and Responsibility | High | P2 |
| GAP-047 | Lead and Opportunity Activity and Follow-up Linkage | Integration and Dependency | High | P2 |
| GAP-048 | Structured Disqualification, Loss and Closure Reason Management | Control and Governance | Moderate | P3 |
| GAP-049 | Controlled Lead and Opportunity Reactivation | Process | Moderate | P3 |
| GAP-050 | Pipeline Monitoring, Forecasting and Management Visibility | Reporting and Performance | High | P2 |

**Total candidate gaps: 12**

Priority and impact classifications are preliminary assessment results and must be reviewed during validation.

---

# 6. Detailed Gap Analysis

## 6.1 GAP-039 – Standardized Lead Qualification Criteria and Evidence

| Attribute | Details |
|---|---|
| Gap ID | GAP-039 |
| Process Group | PG-005 |
| Process ID | PR-017 |
| Gap Category | Process |
| Gap Type | Standardization / Missing Capability |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes the assessment of incoming enquiry information to determine whether it represents a suitable prospective business engagement.

The criteria used for qualification, the minimum information required, and the method of recording the decision require validation.

### To-Be Design

The future-state process proposes defined qualification criteria covering relevant information such as:

- Customer requirement.
- Purchase or rental intent.
- Preferred property type.
- Preferred location.
- Budget or rental range, where available.
- Expected decision timeline.
- Customer engagement and readiness.
- Requirement completeness.
- Relevant business eligibility conditions.

The qualification decision should be recorded with supporting information.

### Identified Gap

Without standardized qualification criteria and documented evidence, lead creation decisions may be inconsistent and difficult to review.

### Potential Root Cause Hypotheses

- Qualification criteria may not be formally documented.
- Different users may interpret lead readiness differently.
- Qualification information may not be captured in a structured manner.
- No common qualification checklist may exist.

### Business Impact

- Inconsistent lead quality.
- Difficulty prioritizing prospective customers.
- Increased effort in reviewing unsuitable leads.
- Reduced reliability of conversion reporting.
- Limited management visibility into qualification decisions.

### Recommendation

Introduce a configurable lead qualification framework with:

1. Defined qualification attributes.
2. Mandatory and optional information rules.
3. Qualification decision values.
4. Recorded qualification outcome.
5. Qualification date and responsible user.
6. Supporting notes or evidence.
7. Reassessment capability when information changes.

### Proposed Closure Criteria

- Approved qualification criteria are documented.
- Qualification decisions can be recorded.
- Required information is validated before lead creation.
- Authorized users can review qualification history.
- Exceptions can be recorded with an appropriate reason.

### Traceability

PC-PA-005, PC-PA-034, PC-PA-033.

---

## 6.2 GAP-040 – Controlled Enquiry-to-Lead Conversion and Traceability

| Attribute | Details |
|---|---|
| Gap ID | GAP-040 |
| Process Group | PG-005 |
| Process ID | PR-017 |
| Gap Category | Process |
| Gap Type | Control Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The AS-IS process considers the identification of potential leads from enquiries.

The consistency of conversion decisions and preservation of the original enquiry relationship require validation.

### To-Be Design

The future-state process proposes a controlled enquiry-to-lead conversion mechanism.

The conversion should preserve:

- Original enquiry identifier.
- Customer association.
- Enquiry source and channel.
- Enquiry date.
- Qualification decision.
- Conversion date.
- Converting user.
- Relevant customer requirement.
- Related notes and interaction history.

An enquiry should not disappear or lose its original identity after conversion.

### Identified Gap

A structured and traceable conversion mechanism may be required to prevent loss of enquiry context and provide reliable tracking from initial customer interest to qualified lead.

### Potential Root Cause Hypotheses

- Enquiry and lead records may not have clearly defined relationships.
- Conversion may depend on manual record creation.
- Original enquiry information may not be retained consistently.
- Conversion decisions may not be recorded in a standardized way.

### Business Impact

- Loss of enquiry history.
- Duplicate customer or lead records.
- Inaccurate conversion reporting.
- Difficulty tracing the source of a lead.
- Reduced accountability for conversion decisions.

### Recommendation

Implement a controlled conversion process that:

1. Validates enquiry eligibility.
2. Confirms the customer association.
3. Checks for an existing related lead.
4. Creates or links the appropriate lead.
5. Preserves the source enquiry.
6. Records conversion information.
7. Prevents accidental repeated conversion.
8. Maintains traceability between enquiry and lead.

### Proposed Closure Criteria

- Conversion is performed through a controlled workflow.
- Original enquiry information remains accessible.
- Lead records maintain a valid source enquiry relationship.
- Duplicate conversion is controlled.
- Conversion history is available to authorized users.

### Traceability

PC-PA-003, PC-PA-033, PC-PA-034, PC-PA-061.

---

## 6.3 GAP-041 – Lead Identity, Ownership and Duplicate Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-041 |
| Process Group | PG-005 |
| Process ID | PR-017, PR-018 |
| Gap Category | Data and Information |
| Gap Type | Data Quality / Control Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

Lead information is represented in the current-state reference model, but the consistency of unique identification, duplicate detection and relationship handling requires validation.

### To-Be Design

The future-state process proposes:

- A unique lead identifier.
- Association with an existing customer profile.
- Linkage to one or more source enquiries where justified.
- Duplicate identification.
- Lead ownership information.
- Creation and modification history.
- Controlled lead consolidation or relationship handling.

### Identified Gap

A structured approach to lead identity and duplicate management may be required to maintain reliable records and prevent fragmented lead information.

### Potential Root Cause Hypotheses

- Lead identification may depend on manually entered information.
- No consistent duplicate detection rules may exist.
- Customer identity and lead identity may be treated as the same concept.
- Ownership information may not be consistently maintained.

### Business Impact

- Multiple records representing the same engagement.
- Fragmented interaction history.
- Conflicting lead ownership.
- Inaccurate pipeline reporting.
- Difficulty identifying the responsible agent.

### Recommendation

Introduce a lead identity and data management model with:

1. Unique system-generated lead identifiers.
2. Customer-to-lead relationship controls.
3. Duplicate detection using appropriate customer and enquiry attributes.
4. Duplicate review and resolution workflow.
5. Lead owner and assignment history.
6. Controlled consolidation that preserves relevant history.

Customer identity management should continue to follow PC-PA-032. This gap addresses the lead-level relationship and record management rather than duplicating customer master data controls.

### Proposed Closure Criteria

- Every lead has a unique identifier.
- Lead ownership is recorded.
- Duplicate candidates can be identified and reviewed.
- Lead records remain linked to the correct customer.
- Historical relationships are preserved during duplicate resolution.

### Traceability

PC-PA-032, PC-PA-034, PC-PA-060.

---

## 6.4 GAP-042 – Standardized Lead Lifecycle and Status Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-042 |
| Process Group | PG-005 |
| Process ID | PR-017, PR-018 |
| Gap Category | Process |
| Gap Type | Standardization / Control Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state model includes lead progression and management activities.

Consistency of lead statuses, stage transitions and closure conditions requires validation.

### To-Be Design

The future-state design proposes a controlled lead lifecycle with defined statuses and transition conditions.

Illustrative lifecycle states include:

- New.
- Qualification Pending.
- Qualified.
- Assigned.
- In Progress.
- On Hold.
- Disqualified.
- Converted to Opportunity.
- Closed.

Final status definitions and allowed transitions should follow the approved process design and configuration decisions.

### Identified Gap

Without consistent lead lifecycle definitions, users may record different statuses for similar situations or fail to update lead progress.

### Potential Root Cause Hypotheses

- No common lifecycle model may exist.
- Status definitions may not be documented.
- Status changes may not be controlled.
- Closure and conversion conditions may be unclear.

### Business Impact

- Inconsistent operational records.
- Difficulty tracking lead progress.
- Unclear responsibility for pending leads.
- Inaccurate lead ageing and conversion reports.
- Limited management oversight.

### Recommendation

Establish a controlled lead lifecycle with:

1. Standard status definitions.
2. Entry and exit conditions.
3. Permitted status transitions.
4. Mandatory information for key transitions.
5. Reason capture for disqualification and closure.
6. Status history and timestamps.
7. Authorized reopening or reactivation controls.

### Proposed Closure Criteria

- Lead statuses are formally defined.
- Invalid status transitions are restricted.
- Status changes are recorded.
- Required information is captured during important transitions.
- Authorized users can view lead history.

### Traceability

PC-PA-034, PC-PA-047.

---

## 6.5 GAP-043 – Structured Opportunity Creation and Relationship Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-043 |
| Process Group | PG-005 |
| Process ID | PR-019 |
| Gap Category | Process |
| Gap Type | Missing Capability / Standardization |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The AS-IS reference model considers the tracking of potential property transactions.

The exact point at which an opportunity is formally created and the information associated with it require validation.

### To-Be Design

The future-state process proposes a structured opportunity record representing a specific potential transaction.

An opportunity should capture relevant information such as:

- Opportunity identifier.
- Associated customer.
- Related lead.
- Purchase or rental transaction type.
- Customer requirement.
- Related property, where identified.
- Expected transaction value or rental amount, where appropriate.
- Current opportunity stage.
- Assigned owner.
- Expected timeline, where available.
- Relevant interactions and activities.
- Outcome and closure information.

### Identified Gap

A structured opportunity creation mechanism may be required to distinguish a general qualified lead from a specific potential transaction.

### Potential Root Cause Hypotheses

- Lead and opportunity concepts may not be clearly separated.
- Opportunity creation conditions may not be documented.
- Transaction-specific information may be maintained separately.
- Customer requirements and property associations may not be linked consistently.

### Business Impact

- Difficulty tracking individual potential transactions.
- Incomplete sales and rental pipeline records.
- Limited visibility into customer-specific opportunities.
- Difficulty connecting activities to the relevant transaction.
- Inaccurate opportunity reporting.

### Recommendation

Introduce a dedicated opportunity management capability that:

1. Allows opportunity creation from an eligible lead.
2. Supports controlled manual creation where justified.
3. Associates the opportunity with the appropriate customer and lead.
4. Records purchase or rental intent.
5. Links customer requirements.
6. Associates a property when identified.
7. Maintains ownership and stage information.
8. Preserves creation and modification history.

### Proposed Closure Criteria

- Each opportunity has a unique identifier.
- Required relationships are maintained.
- Opportunity creation follows defined eligibility conditions.
- Transaction type is recorded.
- Opportunity details can be updated through controlled workflows.
- Users can distinguish lead records from opportunity records.

### Traceability

PC-PA-034, PC-PA-037.

---

## 6.6 GAP-044 – Multiple Opportunity Management for Customers and Leads

| Attribute | Details |
|---|---|
| Gap ID | GAP-044 |
| Process Group | PG-005 |
| Process ID | PR-019 |
| Gap Category | Data and Information |
| Gap Type | Relationship Management / Missing Capability |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model requires further validation regarding how multiple potential transactions for the same customer or lead are represented.

### To-Be Design

The future-state design should support multiple opportunities associated with a customer or lead when they represent distinct potential transactions.

Examples include:

- A customer considering two different residential properties.
- A customer exploring both purchase and rental alternatives.
- A customer evaluating different locations.
- A customer considering separate property transactions at different times.

Each opportunity should maintain its own stage, property association, activities, expected value and outcome where applicable.

### Identified Gap

A one-to-one relationship between customer, lead and opportunity would not adequately represent multiple independent transaction possibilities.

### Potential Root Cause Hypotheses

- Data relationships may be designed too narrowly.
- Opportunity records may not be treated as separate business entities.
- Multiple requirements may be combined into a single record.
- Reporting structures may not distinguish separate opportunities.

### Business Impact

- Loss of transaction-level visibility.
- Confusion between different property options.
- Incorrect closure of unrelated opportunities.
- Difficulty tracking different outcomes.
- Inaccurate pipeline reporting.

### Recommendation

Adopt a flexible relationship model supporting:

1. One customer to multiple leads where justified.
2. One lead to multiple opportunities where justified.
3. One opportunity to the relevant customer and lead.
4. Separate opportunity-level activities and statuses.
5. Independent closure and loss reasons.
6. Traceability between related records.

The system should prevent accidental duplication while allowing legitimate separate opportunities.

### Proposed Closure Criteria

- Multiple opportunities can be associated with the appropriate customer and lead.
- Each opportunity has an independent lifecycle.
- Closing one opportunity does not automatically close unrelated opportunities.
- Reporting can distinguish individual opportunities.
- Relationship integrity is maintained.

### Traceability

PC-PA-032, PC-PA-034, PC-PA-060.

---

## 6.7 GAP-045 – Standardized Opportunity Stages and Progression Controls

| Attribute | Details |
|---|---|
| Gap ID | GAP-045 |
| Process Group | PG-005 |
| Process ID | PR-019, PR-020 |
| Gap Category | Process |
| Gap Type | Standardization / Control Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

Opportunity progression is included in the current-state reference model.

The consistency of stage definitions, progression rules and stage completion conditions requires validation.

### To-Be Design

The future-state design proposes defined opportunity stages with controlled progression.

Illustrative stages may include:

1. Opportunity Identified.
2. Requirement Confirmed.
3. Property Search in Progress.
4. Property Shortlisted.
5. Site Visit in Progress.
6. Customer Evaluation.
7. Negotiation.
8. Transaction Coordination.
9. Won.
10. Lost.
11. On Hold.

These stages represent a proposed operational pipeline. The final stage model must be aligned with the approved process design and avoid treating every opportunity as though it must follow an identical linear path.

### Identified Gap

Without a standardized stage model and clear progression conditions, opportunity progress may be difficult to interpret and compare.

### Potential Root Cause Hypotheses

- Stage definitions may not be consistently documented.
- Stage changes may rely on individual interpretation.
- Required information may not be validated during progression.
- Downstream process handoffs may not be consistently reflected in opportunity status.

### Business Impact

- Inconsistent pipeline information.
- Unclear opportunity progress.
- Difficulty identifying stalled opportunities.
- Limited management oversight.
- Unreliable stage-based reporting.

### Recommendation

Define an opportunity stage framework including:

- Stage name and definition.
- Entry criteria.
- Exit criteria.
- Required information.
- Permitted transitions.
- Responsible role.
- Relevant downstream process handoff.
- Stage history and timestamps.

The model should support exceptions and appropriate non-linear transitions.

### Proposed Closure Criteria

- Opportunity stages are approved.
- Stage definitions and transition rules are documented.
- Invalid transitions are controlled.
- Stage history is available.
- Downstream handoffs can be traced.
- Authorized users can monitor opportunities by stage.

### Traceability

PC-PA-034, PC-PA-038, PC-PA-039, PC-PA-040.

---

## 6.8 GAP-046 – Lead and Opportunity Assignment and Ownership Control

| Attribute | Details |
|---|---|
| Gap ID | GAP-046 |
| Process Group | PG-005 |
| Process ID | PR-018, PR-019 |
| Gap Category | People and Responsibility |
| Gap Type | Control Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes lead handling by business participants.

The exact ownership model, reassignment approach and responsibility boundaries require validation.

### To-Be Design

The future-state process proposes:

- Lead ownership.
- Opportunity ownership.
- Assignment to eligible agents.
- Controlled reassignment.
- Assignment history.
- Manager oversight.
- Visibility of unassigned records.
- Clear responsibility for maintaining progress.

Lead and opportunity ownership may be related but should not automatically be assumed to be identical in every business scenario.

### Identified Gap

A structured ownership model may be required to establish accountability and provide management visibility over lead and opportunity handling.

### Potential Root Cause Hypotheses

- Responsibility boundaries may not be clearly defined.
- Assignment decisions may not be recorded consistently.
- Reassignment history may not be maintained.
- Lead ownership and opportunity ownership may be treated as interchangeable.

### Business Impact

- Unclear accountability.
- Delayed action on unassigned records.
- Conflicting ownership.
- Difficulty monitoring agent workload.
- Incomplete responsibility history.

### Recommendation

Implement ownership controls covering:

1. Lead assignment.
2. Opportunity assignment.
3. Assigned user and assignment date.
4. Assignment reason, where applicable.
5. Reassignment authorization.
6. Previous owner and new owner.
7. Assignment history.
8. Manager monitoring.

The design must align with PG-006 Agent Assignment and Coordination.

### Proposed Closure Criteria

- Lead and opportunity ownership is visible.
- Assignment and reassignment are controlled.
- Assignment history is maintained.
- Unassigned records can be identified.
- Authorized managers can review ownership and workload.

### Traceability

PC-PA-034, PC-PA-035, PC-PA-048.

---

## 6.9 GAP-047 – Lead and Opportunity Activity and Follow-up Linkage

| Attribute | Details |
|---|---|
| Gap ID | GAP-047 |
| Process Group | PG-005 |
| Process ID | PR-018, PR-019, PR-020 |
| Gap Category | Integration and Dependency |
| Gap Type | Integration / Traceability Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes follow-up and interaction activities associated with prospective customers.

The consistency of linking those activities to the relevant lead and specific opportunity requires validation.

### To-Be Design

The future-state design proposes integration between lead and opportunity records and the follow-up management process.

Relevant activities may include:

- Customer calls.
- Messages and communication attempts.
- Requirement clarification.
- Property recommendations.
- Visit coordination.
- Post-visit feedback.
- Negotiation discussions.
- Pending customer decisions.

Activities should be associated with the correct business record.

### Identified Gap

Without structured activity linkage, users may have difficulty understanding which interactions relate to a particular lead or opportunity.

### Potential Root Cause Hypotheses

- Follow-up activities may be maintained separately from lead records.
- Opportunity-level activity relationships may not be defined.
- Activity ownership may not be consistently connected to record ownership.
- Interaction history may not be available in a consolidated view.

### Business Impact

- Fragmented interaction history.
- Repeated customer questions.
- Difficulty understanding opportunity progress.
- Reduced visibility into pending actions.
- Incomplete auditability of customer engagement.

### Recommendation

Establish a structured relationship between PG-007 activities and PG-005 records.

The system should support:

1. Linking follow-ups to a lead.
2. Linking follow-ups to a specific opportunity.
3. Viewing related activity history.
4. Recording activity outcomes.
5. Tracking pending actions.
6. Identifying overdue activities.
7. Maintaining responsible user information.

An activity may relate to a lead without necessarily being associated with a specific opportunity. The system should support this distinction.

### Proposed Closure Criteria

- Activities can be linked to relevant leads and opportunities.
- Activity history is accessible from related records.
- Pending activities can be monitored.
- Completed activities retain outcomes.
- Activity relationships remain intact when records change status.

### Traceability

PC-PA-034, PC-PA-036, PC-PA-049.

---

## 6.10 GAP-048 – Structured Disqualification, Loss and Closure Reason Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-048 |
| Process Group | PG-005 |
| Process ID | PR-017, PR-020 |
| Gap Category | Control and Governance |
| Gap Type | Data Standardization / Reporting Enhancement |
| Impact | Moderate |
| Priority | P3 – Medium |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes the possibility that leads or opportunities may not progress to a successful business outcome.

The consistency of recording disqualification and loss reasons requires validation.

### To-Be Design

The future-state process proposes structured outcome recording.

Potential lead disqualification reasons may include:

- Requirement does not meet service criteria.
- Customer is not currently interested.
- Customer information is insufficient.
- Duplicate lead.
- Customer is unreachable after the defined review process.
- Customer has withdrawn the requirement.

Potential opportunity loss reasons may include:

- Customer selected another property.
- Customer selected another consultancy.
- Budget mismatch.
- Property unavailable.
- Terms not agreed.
- Customer postponed the decision.
- Customer withdrew from the transaction.

These are proposed categories and require business validation.

### Identified Gap

Unstructured or inconsistent closure reasons may reduce the usefulness of outcome reporting and prevent meaningful analysis of lost opportunities.

### Potential Root Cause Hypotheses

- Closure reasons may not be standardized.
- Users may record free-text explanations inconsistently.
- Lead disqualification and opportunity loss may not be differentiated.
- Closure conditions may not be formally defined.

### Business Impact

- Limited understanding of unsuccessful engagements.
- Inconsistent loss reporting.
- Difficulty identifying recurring business challenges.
- Reduced ability to improve qualification and service processes.

### Recommendation

Introduce separate outcome classifications for:

1. Lead disqualification.
2. Opportunity loss.
3. Opportunity cancellation.
4. Opportunity closure.
5. Customer withdrawal.

Allow additional notes where necessary.

### Proposed Closure Criteria

- Outcome categories are defined.
- Lead and opportunity outcomes are differentiated.
- Appropriate closure reasons are captured.
- Historical outcome information is retained.
- Authorized users can report on closure reasons.

### Traceability

PC-PA-034, PC-PA-041.

---

## 6.11 GAP-049 – Controlled Lead and Opportunity Reactivation

| Attribute | Details |
|---|---|
| Gap ID | GAP-049 |
| Process Group | PG-005 |
| Process ID | PR-018, PR-020 |
| Gap Category | Process |
| Gap Type | Lifecycle Control Enhancement |
| Impact | Moderate |
| Priority | P3 – Medium |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes the handling of leads and opportunities that may become inactive, disqualified, lost or closed.

The method for reopening previously closed records requires validation.

### To-Be Design

The future-state design should support controlled reactivation when a previously inactive or closed engagement becomes relevant again.

Examples include:

- A customer resumes property searching.
- A customer changes the budget.
- A previously unavailable property becomes available.
- A customer revisits a previously considered opportunity.
- A new requirement creates a separate transaction opportunity.

### Identified Gap

Without defined reactivation controls, users may create duplicate records or overwrite the history of earlier engagements.

### Potential Root Cause Hypotheses

- Reactivation conditions may not be documented.
- Closed records may not support controlled reopening.
- Historical and current engagement details may not be distinguished.
- Users may create new records to avoid lifecycle restrictions.

### Business Impact

- Duplicate leads or opportunities.
- Loss of historical information.
- Inaccurate conversion and closure reporting.
- Difficulty understanding customer engagement over time.

### Recommendation

Define controlled reactivation rules covering:

1. Eligible record statuses.
2. Authorized users.
3. Reactivation reasons.
4. Updated requirement information.
5. Preservation of previous closure details.
6. Reactivation timestamp and responsible user.
7. Decision to reopen an existing opportunity or create a separate opportunity.

Reactivation should not erase historical outcomes.

### Proposed Closure Criteria

- Reactivation eligibility is defined.
- Reactivation decisions are recorded.
- Historical status and closure information are preserved.
- Duplicate creation is controlled.
- Authorized users can review the full lifecycle history.

### Traceability

PC-PA-034, PC-PA-047.

---

## 6.12 GAP-050 – Pipeline Monitoring, Forecasting and Management Visibility

| Attribute | Details |
|---|---|
| Gap ID | GAP-050 |
| Process Group | PG-005 |
| Process ID | PR-018, PR-019, PR-020 |
| Gap Category | Reporting and Performance |
| Gap Type | Reporting / Management Visibility Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes management monitoring of business progress.

The availability, consistency and reliability of lead and opportunity pipeline information require validation.

### To-Be Design

The future-state process proposes structured pipeline information and management reporting.

Potential monitoring dimensions include:

- Leads by status.
- Leads by assigned agent.
- Leads awaiting qualification.
- Leads by source.
- Opportunities by stage.
- Opportunities by transaction type.
- Opportunities by location.
- Opportunities by assigned agent.
- Ageing of leads and opportunities.
- Pending follow-up activities.
- Won and lost outcomes.
- Closure reasons.
- Expected transaction value where recorded.

Forecasts should be distinguished from confirmed outcomes.

### Identified Gap

Without consistent pipeline data and reporting controls, management may have limited visibility into current opportunities, stalled engagements and expected business activity.

### Potential Root Cause Hypotheses

- Lead and opportunity statuses may not be standardized.
- Data may not be consistently updated.
- Opportunity values and timelines may be incomplete.
- Reporting definitions may not be agreed.
- Data ownership may not be clearly assigned.

### Business Impact

- Limited pipeline visibility.
- Difficulty identifying stalled opportunities.
- Inconsistent agent performance reporting.
- Reduced confidence in forecasts.
- Delayed management intervention.

### Recommendation

Introduce pipeline dashboards and reports with:

1. Defined lead and opportunity reporting dimensions.
2. Standardized stage and status definitions.
3. Data completeness indicators.
4. Ageing and pending-action visibility.
5. Agent-level and team-level views.
6. Recorded opportunity values and expected timelines where available.
7. Clear distinction between estimated and actual outcomes.
8. Appropriate access restrictions.

Forecasting rules, probabilities and target values should be established only after business validation and approval.

### Proposed Closure Criteria

- Pipeline reporting definitions are documented.
- Authorized users can view leads and opportunities by relevant dimensions.
- Stalled and ageing records can be identified.
- Forecast and actual values are clearly distinguished.
- Report outputs reconcile with underlying operational records.

### Traceability

PC-PA-034, PC-PA-041, PC-PA-057.

---

# 7. Root Cause Analysis

## 7.1 Potential Root Cause Summary

The following root cause hypotheses are associated with the identified gaps.

| Root Cause ID | Potential Root Cause | Related Gaps |
|---|---|---|
| PG005-RCA-001 | Lead qualification criteria may not be standardized | GAP-039, GAP-040 |
| PG005-RCA-002 | Lead and opportunity entities and relationships may not be clearly defined | GAP-041, GAP-043, GAP-044 |
| PG005-RCA-003 | Lifecycle and stage transition rules may not be consistently documented | GAP-042, GAP-045, GAP-049 |
| PG005-RCA-004 | Ownership and responsibility controls may not be sufficiently structured | GAP-046 |
| PG005-RCA-005 | Follow-up and activity information may not be fully connected with lead and opportunity records | GAP-047 |
| PG005-RCA-006 | Closure and outcome information may not be standardized | GAP-048 |
| PG005-RCA-007 | Pipeline reporting may depend on incomplete or inconsistent operational data | GAP-050 |

## 7.2 Root Cause Validation

These root causes are hypotheses, not confirmed findings.

Validation should determine:

- Whether qualification standards already exist.
- Whether lead and opportunity records are maintained separately.
- Whether assignment and ownership rules are documented.
- Whether existing tools provide lifecycle controls.
- Whether follow-up activities are linked to relevant business records.
- Whether loss reasons are consistently captured.
- Whether management reports already provide the required pipeline visibility.

---

# 8. Impact Assessment

## 8.1 Business Impact Summary

| Impact Area | Potential Effect |
|---|---|
| Lead Quality | Inconsistent qualification decisions |
| Customer Experience | Repeated information requests and fragmented engagement |
| Operational Efficiency | Additional effort in reviewing and updating records |
| Agent Accountability | Unclear ownership and responsibility |
| Opportunity Tracking | Limited visibility into transaction-level progress |
| Data Quality | Duplicate or incomplete lead and opportunity records |
| Management Oversight | Inconsistent pipeline visibility |
| Reporting | Reduced reliability of conversion and loss analysis |
| Business Continuity | Loss of historical engagement information |

## 8.2 Priority Distribution

<text weight="semibold">Candidate gap priority distribution</text>

| Priority | Number of Gaps | Gap IDs |
|---|---:|---|
| P2 – High | 10 | GAP-039 to GAP-047 and GAP-050 |
| P3 – Medium | 2 | GAP-048 and GAP-049 |
| P1 – Critical | 0 | None currently identified |
| P4 – Low | 0 | None currently identified |

The priority distribution is preliminary and may change following stakeholder validation and impact assessment.

---

# 9. Recommended Improvement Roadmap

## 9.1 Improvement Initiatives

| Initiative ID | Improvement Initiative | Related Gaps | Proposed Priority |
|---|---|---|---|
| PG005-IMP-001 | Define lead qualification and conversion standards | GAP-039, GAP-040 | P2 |
| PG005-IMP-002 | Establish lead identity and lifecycle controls | GAP-041, GAP-042 | P2 |
| PG005-IMP-003 | Establish structured opportunity management | GAP-043, GAP-044 | P2 |
| PG005-IMP-004 | Define opportunity stages and transition rules | GAP-045 | P2 |
| PG005-IMP-005 | Implement ownership and assignment controls | GAP-046 | P2 |
| PG005-IMP-006 | Integrate follow-up activities with leads and opportunities | GAP-047 | P2 |
| PG005-IMP-007 | Standardize closure, loss and reactivation handling | GAP-048, GAP-049 | P3 |
| PG005-IMP-008 | Introduce pipeline dashboards and reporting | GAP-050 | P2 |

## 9.2 Recommended Implementation Sequence

| Sequence | Activity | Expected Output |
|---|---|---|
| 1 | Confirm lead and opportunity definitions | Approved business entity definitions |
| 2 | Validate qualification criteria | Qualification rules and checklist |
| 3 | Define enquiry-to-lead conversion | Conversion workflow and traceability rules |
| 4 | Define lead lifecycle and ownership | Lead status and assignment model |
| 5 | Define opportunity relationships | Opportunity data and relationship model |
| 6 | Define opportunity stages | Stage definitions and transition rules |
| 7 | Integrate follow-up activities | Activity relationship and monitoring rules |
| 8 | Define closure and reactivation | Outcome and lifecycle control model |
| 9 | Define pipeline reporting | Reporting requirements and measures |
| 10 | Validate and prioritize requirements | Approved requirement backlog inputs |

---

# 10. Cross-Process Dependencies

Lead and Opportunity Management depends on multiple process groups.

| Process Group | Dependency | Related Gaps |
|---|---|---|
| PG-001 – Property Acquisition and Management | Provides property inventory and availability information | GAP-043, GAP-045 |
| PG-002 – Property Owner and Seller Management | Provides owner-related property information where relevant | GAP-043 |
| PG-003 – Customer Management | Provides customer identity and profile information | GAP-040, GAP-041, GAP-043, GAP-044 |
| PG-004 – Enquiry Management | Supplies incoming enquiries and qualification handoff | GAP-039, GAP-040 |
| PG-006 – Agent Assignment and Coordination | Supports agent allocation and responsibility management | GAP-046 |
| PG-007 – Follow-up Management | Supports customer interaction and pending activities | GAP-047 |
| PG-008 – Property Search and Matching | Supports identification and evaluation of relevant properties | GAP-043, GAP-045 |
| PG-009 – Site Visit Management | Supports property visit coordination and outcomes | GAP-045 |
| PG-010 – Negotiation Management | Supports progression of potential transactions into negotiation | GAP-045 |
| PG-011 – Transaction Management | Supports downstream transaction coordination | GAP-045 |
| PG-012 – Management Reporting | Provides pipeline and performance reporting | GAP-048, GAP-050 |
| PG-013 – User and Access Administration | Controls access to lead and opportunity information | GAP-046, GAP-050 |

## 10.1 Important Relationship Rules

The following relationship principles should be maintained:

1. A customer is a person or organization profile, not a lead.
2. An enquiry is an incoming request, not automatically a qualified lead.
3. A lead represents a qualified prospective engagement.
4. An opportunity represents a specific potential transaction.
5. A lead may be associated with multiple opportunities where justified.
6. An opportunity should retain its own independent lifecycle.
7. Follow-up activities may be associated with a lead or a specific opportunity.
8. A site visit may relate to a specific opportunity and property.
9. Negotiation should be associated with the relevant potential transaction.
10. Closing one opportunity should not automatically close unrelated opportunities for the same customer.

---

# 11. Requirement Implications

The following requirement areas should be considered during the detailed requirements analysis.

Formal FR and NFR identifiers will be assigned in the requirements documentation rather than prematurely assigned here.

| Requirement Area | Requirement Implication | Related Gaps |
|---|---|---|
| Lead Qualification | Configure qualification attributes and decision rules | GAP-039 |
| Lead Conversion | Support controlled enquiry-to-lead conversion | GAP-040 |
| Lead Data Management | Maintain unique lead records and duplicate controls | GAP-041 |
| Lead Lifecycle | Maintain controlled lead statuses and history | GAP-042 |
| Opportunity Management | Create and maintain transaction-specific opportunities | GAP-043 |
| Opportunity Relationships | Support multiple opportunities and independent lifecycles | GAP-044 |
| Stage Management | Configure opportunity stages and transition controls | GAP-045 |
| Assignment Management | Maintain ownership and assignment history | GAP-046 |
| Activity Integration | Link follow-ups to leads and opportunities | GAP-047 |
| Outcome Management | Capture disqualification and loss reasons | GAP-048 |
| Reactivation | Support controlled reopening and history preservation | GAP-049 |
| Pipeline Reporting | Provide pipeline dashboards and management reports | GAP-050 |

---

# 12. Validation Questions

The following questions should be addressed during stakeholder validation.

## 12.1 Lead Qualification

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG005-OQ-001 | What conditions must be satisfied before an enquiry can be considered a qualified lead? | GAP-039 |
| PG005-OQ-002 | Which lead qualification attributes are mandatory? | GAP-039 |
| PG005-OQ-003 | Who is authorized to approve or reject lead qualification? | GAP-039 |
| PG005-OQ-004 | Can a lead be created when some customer requirement details are unavailable? | GAP-039 |

## 12.2 Enquiry Conversion and Lead Identity

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG005-OQ-005 | Should every qualified lead originate from an enquiry, or can authorized users create leads independently? | GAP-040 |
| PG005-OQ-006 | How should the system handle repeated enquiries from the same customer regarding the same requirement? | GAP-040, GAP-041 |
| PG005-OQ-007 | What attributes should be considered when identifying duplicate leads? | GAP-041 |
| PG005-OQ-008 | Should a lead be allowed to reference more than one source enquiry? | GAP-040 |

## 12.3 Lead Lifecycle and Ownership

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG005-OQ-009 | Which lead statuses should be available? | GAP-042 |
| PG005-OQ-010 | Which status transitions require authorization? | GAP-042 |
| PG005-OQ-011 | Who should own a lead after qualification? | GAP-046 |
| PG005-OQ-012 | Under what circumstances can lead ownership be reassigned? | GAP-046 |

## 12.4 Opportunity Management

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG005-OQ-013 | What conditions trigger opportunity creation? | GAP-043 |
| PG005-OQ-014 | Can one lead have multiple independent opportunities? | GAP-044 |
| PG005-OQ-015 | Should an opportunity always be associated with a specific property at creation? | GAP-043 |
| PG005-OQ-016 | Which opportunity stages should be used for purchase and rental transactions? | GAP-045 |
| PG005-OQ-017 | Should purchase and rental opportunities follow the same stage model? | GAP-045 |

## 12.5 Activities, Outcomes and Reporting

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG005-OQ-018 | Should follow-up activities be associated with leads, opportunities or both? | GAP-047 |
| PG005-OQ-019 | Which lead disqualification reasons should be standardized? | GAP-048 |
| PG005-OQ-020 | Which opportunity loss reasons should be standardized? | GAP-048 |
| PG005-OQ-021 | Who can reactivate a closed or lost lead or opportunity? | GAP-049 |
| PG005-OQ-022 | Which pipeline indicators are most important for management decisions? | GAP-050 |
| PG005-OQ-023 | Should expected transaction value and expected closure date be captured? | GAP-050 |
| PG005-OQ-024 | How should estimated pipeline value be distinguished from completed transaction value? | GAP-050 |

---

# 13. Assumptions

| Assumption ID | Assumption Description | Validation Requirement |
|---|---|---|
| PG005-ASM-001 | A lead represents a qualified prospective customer or engagement | Confirm business definition |
| PG005-ASM-002 | An opportunity represents a specific potential property transaction | Confirm business definition |
| PG005-ASM-003 | One customer may have multiple independent opportunities | Validate relationship model |
| PG005-ASM-004 | A lead may have multiple opportunities where distinct transactions are being considered | Validate business scenarios |
| PG005-ASM-005 | Lead and opportunity ownership may be managed separately | Validate responsibility model |
| PG005-ASM-006 | Follow-up activities should be linked to relevant lead and opportunity records | Validate activity model |
| PG005-ASM-007 | Purchase and rental opportunities may require different attributes or progression rules | Validate transaction differences |
| PG005-ASM-008 | Pipeline reporting should be based on recorded operational information | Confirm reporting requirements |

---

# 14. Constraints

| Constraint ID | Constraint Description |
|---|---|
| PG005-CON-001 | Final qualification criteria depend on business validation. |
| PG005-CON-002 | Lead and opportunity stage definitions must align with the approved process design. |
| PG005-CON-003 | Lead and opportunity management depends on accurate customer and enquiry information. |
| PG005-CON-004 | Assignment functionality depends on the availability of valid user and agent records. |
| PG005-CON-005 | Pipeline reporting quality depends on consistent status and activity updates. |
| PG005-CON-006 | Forecasting rules and probability values must not be assumed without business approval. |
| PG005-CON-007 | The initial solution scope is focused on consultancy operations and does not replace external legal or financial processes. |

---

# 15. Risks

| Risk ID | Risk Description | Potential Impact | Proposed Mitigation |
|---|---|---|---|
| PG005-RSK-001 | Lead qualification criteria remain unclear | Inconsistent lead quality | Validate and document qualification rules |
| PG005-RSK-002 | Enquiry-to-lead conversion does not preserve source information | Loss of traceability | Establish controlled conversion and relationship rules |
| PG005-RSK-003 | Lead and opportunity concepts are confused | Inaccurate records and reporting | Establish clear business definitions |
| PG005-RSK-004 | Duplicate leads and opportunities are created | Data inconsistency | Implement duplicate identification and review controls |
| PG005-RSK-005 | Opportunity stages are not consistently maintained | Unreliable pipeline visibility | Define transition controls and monitoring |
| PG005-RSK-006 | Lead and opportunity ownership is unclear | Delayed or missed action | Establish assignment and reassignment rules |
| PG005-RSK-007 | Follow-up activities are not linked correctly | Fragmented engagement history | Integrate PG-007 activity records |
| PG005-RSK-008 | Closure reasons are not captured consistently | Reduced reporting usefulness | Standardize outcome categories |
| PG005-RSK-009 | Pipeline reports use incomplete or outdated data | Poor management decisions | Introduce data quality and reporting controls |

---

# 16. Gap Closure Criteria

The PG-005 gap analysis should be considered ready for closure when:

1. Candidate gaps have been reviewed and validated.
2. Confirmed gaps are distinguished from rejected or deferred findings.
3. Root cause hypotheses have been validated or revised.
4. Impact and priority ratings have been reviewed.
5. Improvement recommendations have been assessed.
6. Cross-process dependencies have been confirmed.
7. Requirement implications have been transferred into the requirements backlog.
8. Each accepted gap has an agreed closure criterion.
9. Relevant entries in the consolidated gap register are updated.
10. Outstanding validation questions are assigned for resolution.

---

# 17. Consolidated Gap Register Update

The following entries should be added to PC-PA-057 – Consolidated Gap Register.

| Gap ID | Process Group | Gap Title | Priority | Initial Status |
|---|---|---|---|---|
| GAP-039 | PG-005 | Standardized Lead Qualification Criteria and Evidence | P2 | Candidate – Pending Validation |
| GAP-040 | PG-005 | Controlled Enquiry-to-Lead Conversion and Traceability | P2 | Candidate – Pending Validation |
| GAP-041 | PG-005 | Lead Identity, Ownership and Duplicate Management | P2 | Candidate – Pending Validation |
| GAP-042 | PG-005 | Standardized Lead Lifecycle and Status Management | P2 | Candidate – Pending Validation |
| GAP-043 | PG-005 | Structured Opportunity Creation and Relationship Management | P2 | Candidate – Pending Validation |
| GAP-044 | PG-005 | Multiple Opportunity Management for Customers and Leads | P2 | Candidate – Pending Validation |
| GAP-045 | PG-005 | Standardized Opportunity Stages and Progression Controls | P2 | Candidate – Pending Validation |
| GAP-046 | PG-005 | Lead and Opportunity Assignment and Ownership Control | P2 | Candidate – Pending Validation |
| GAP-047 | PG-005 | Lead and Opportunity Activity and Follow-up Linkage | P2 | Candidate – Pending Validation |
| GAP-048 | PG-005 | Structured Disqualification, Loss and Closure Reason Management | P3 | Candidate – Pending Validation |
| GAP-049 | PG-005 | Controlled Lead and Opportunity Reactivation | P3 | Candidate – Pending Validation |
| GAP-050 | PG-005 | Pipeline Monitoring, Forecasting and Management Visibility | P2 | Candidate – Pending Validation |

**Process Group Coverage Update:**

| Attribute | Value |
|---|---|
| Process Group | PG-005 |
| Process Group Name | Lead and Opportunity Management |
| Candidate Gaps Identified | 12 |
| Gap ID Range | GAP-039 to GAP-050 |
| Validation Status | Pending |
| Process Analysis Status | Draft – For Analysis and Validation |

---

# 18. Conclusion

The PG-005 gap analysis identifies twelve candidate improvement areas across lead qualification, enquiry conversion, lead identity, lifecycle management, opportunity creation, relationship management, opportunity progression, ownership, follow-up integration, closure, reactivation and pipeline reporting.

The most significant improvement themes are:

- Establishing a clear distinction between customers, enquiries, leads and opportunities.
- Introducing controlled lead qualification and conversion.
- Maintaining accurate relationships between business records.
- Supporting multiple independent opportunities for a customer where justified.
- Standardizing lifecycle and stage progression.
- Establishing clear ownership and activity traceability.
- Improving pipeline visibility through reliable operational data.

These improvements are intended to establish a consistent and traceable process from qualified customer engagement through potential property transaction management.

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
| Business Analyst | Rushikesh Gaikwad | Prepared | 31 December 2026 |
| Business Owner / Sponsor | To be confirmed | Pending | — |
| Sales Manager / Process Representative | To be confirmed | Pending | — |
| Project Manager / Delivery Lead | To be confirmed | Pending | — |

---

**End of Document**

*Document ID: PC-PA-062 | Version: 1.0 | Status: Draft – For Analysis and Validation*
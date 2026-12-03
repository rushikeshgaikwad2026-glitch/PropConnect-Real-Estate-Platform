# PG-010 – Negotiation Management Gap Analysis

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | PG-010 – Negotiation Management Gap Analysis |
| Document ID | PC-PA-067 |
| Process Group | PG-010 – Negotiation Management |
| Process IDs | PR-037 to PR-040 |
| Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Creation Date | 05 January 2027 |
| Review Status | Pending Review |
| Approval Status | Pending Approval |
| Classification | Project Documentation |

---

# 1. Introduction

## 1.1 Purpose

This document presents the gap analysis for PG-010 – Negotiation Management.

It compares the AS-IS process reference model with the proposed To-Be process design to identify candidate gaps in negotiation initiation, offer capture, counteroffer management, commercial term evaluation, negotiation communication, decision tracking, negotiation closure and transaction handoff.

The objective is to establish a structured approach for recording and monitoring commercial discussions between relevant parties while maintaining a clear history of offers, responses, revisions and outcomes.

## 1.2 Background

Negotiation is a significant stage in a residential real estate consultancy lifecycle.

After a customer expresses interest in a property, the parties may discuss commercial terms such as:

- Sale price.
- Rental amount.
- Security deposit.
- Payment-related expectations.
- Possession or move-in expectations.
- Included fixtures or furnishings.
- Other commercial conditions.
- Proposed timelines.

Negotiations may involve a buyer or tenant, property owner or authorized representative, and the assigned real estate agent.

The consultancy's role is to facilitate communication, coordinate discussions, record proposals and monitor progress.

PropConnect proposes a centralized negotiation management capability to improve visibility, consistency and traceability.

The platform is intended to support consultancy coordination. It does not replace legally binding agreements, professional legal advice, statutory verification or formal transaction documentation.

## 1.3 Objectives

The objectives of this analysis are to:

1. Examine negotiation initiation criteria.
2. Identify gaps in offer information capture.
3. Assess sale and rental negotiation requirements.
4. Evaluate counteroffer and revision management.
5. Identify gaps in negotiation status and stage control.
6. Assess responsibility and approval visibility.
7. Evaluate negotiation communication and history.
8. Examine customer and owner response tracking.
9. Identify gaps in negotiation closure and outcome recording.
10. Assess integration with transaction management.
11. Establish controls, reporting and traceability requirements.
12. Recommend improvement initiatives and closure criteria.

## 1.4 Analysis Approach

The assessment follows PC-PA-056 – Gap Analysis Framework and Assessment Methodology.

The comparison considers process structure, information, responsibility, controls, technology, communication, integration and reporting.

All identified gaps are candidate findings pending validation.

---

# 2. Reference Documents

| Reference ID | Document | Purpose |
|---|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework | Process architecture |
| PC-PA-021 | AS-IS Negotiation Management Process Analysis | Current-state reference |
| PC-PA-022 | AS-IS Negotiation Management BPMN | Current-state process diagram |
| PC-PA-029 | To-Be Business Process Framework and Future-State Design Principles | Future-state principles |
| PC-PA-032 | To-Be Customer Management Process Design | Customer information |
| PC-PA-034 | To-Be Lead and Opportunity Management Process Design | Opportunity context |
| PC-PA-035 | To-Be Agent Assignment and Coordination Process Design | Agent responsibility |
| PC-PA-036 | To-Be Follow-up Management Process Design | Communication and follow-up |
| PC-PA-038 | To-Be Site Visit Management Process Design | Customer interest and visit outcomes |
| PC-PA-039 | To-Be Negotiation Management Process Design | Future-state process |
| PC-PA-040 | To-Be Transaction Management Process Design | Transaction handoff |
| PC-PA-041 | To-Be Management Reporting Process Design | Reporting |
| PC-PA-052 | To-Be Negotiation Management BPMN | Future-state process diagram |
| PC-PA-056 | Gap Analysis Framework and Assessment Methodology | Gap assessment standards |
| PC-PA-057 | Consolidated Gap Register | Central gap tracking |
| PC-PA-062 | PG-005 Lead and Opportunity Management Gap Analysis | Opportunity dependencies |
| PC-PA-064 | PG-007 Follow-up Management Gap Analysis | Follow-up dependencies |
| PC-PA-066 | PG-009 Site Visit Management Gap Analysis | Site visit outcome dependencies |

---

# 3. Process Overview

## 3.1 Process Group Information

| Attribute | Details |
|---|---|
| Process Group ID | PG-010 |
| Process Group Name | Negotiation Management |
| Process IDs | PR-037 to PR-040 |
| Business Area | Commercial Discussion and Deal Coordination |
| Proposed Process Owner | Sales Manager |
| Primary Participants | Real Estate Agent, Sales Manager, Buyer or Tenant, Property Owner or Authorized Representative |
| Upstream Processes | PG-003, PG-005, PG-006, PG-007, PG-009 |
| Downstream Processes | PG-007, PG-011, PG-012 |
| Primary Business Outcome | Structured negotiation records with traceable offers, responses, decisions and outcomes |

## 3.2 Process Scope

| Process ID | Process Name | Analysis Focus |
|---|---|---|
| PR-037 | Negotiation Initiation and Preparation | Establish negotiation context and participants |
| PR-038 | Offer and Counteroffer Management | Capture and track commercial proposals |
| PR-039 | Negotiation Review and Decision Tracking | Monitor responses, revisions and decisions |
| PR-040 | Negotiation Closure and Transaction Handoff | Record outcome and transfer relevant information |

## 3.3 Key Business Concepts

| Concept | Definition |
|---|---|
| Negotiation Record | Central record of a commercial negotiation relating to a property opportunity |
| Initial Offer | First formal commercial proposal recorded in the negotiation |
| Counteroffer | A revised proposal made in response to an earlier offer |
| Commercial Terms | Proposed price, rent, deposit and other commercial conditions |
| Offer Version | A distinct recorded version of a proposal |
| Negotiation Status | Current stage of negotiation |
| Negotiation Outcome | Result of the negotiation process |
| Accepted in Principle | Commercial terms have been indicated as acceptable, subject to applicable formalities |
| Transaction Handoff | Transfer of relevant negotiation information to transaction coordination |

## 3.4 Important Business Distinctions

1. A negotiation is associated with a specific opportunity and property context.
2. One opportunity may have multiple negotiation records where business rules permit.
3. An offer and a counteroffer must be separately identifiable.
4. Each proposal revision should retain its history.
5. A verbal indication should not automatically be treated as a formally accepted offer.
6. A negotiation marked as commercially agreed does not automatically represent a legally binding contract.
7. Acceptance in principle is distinct from formal agreement execution.
8. Negotiation closure does not mean transaction completion.
9. Transaction coordination begins only after the applicable business handoff conditions are met.
10. Legal, statutory, banking, tax and professional responsibilities remain outside the platform's consultancy coordination scope.

---

# 4. AS-IS and To-Be Comparison

## 4.1 AS-IS Reference

The AS-IS reference model represents negotiation as a series of commercial discussions following customer interest in a property.

The assessment considers the following potential activities:

1. Identify customer interest.
2. Confirm the relevant property and opportunity.
3. Initiate commercial discussions.
4. Communicate the initial offer.
5. Obtain the other party's response.
6. Discuss revised terms.
7. Record counteroffers.
8. Coordinate further discussions.
9. Determine whether the parties agree.
10. Record negotiation outcome.
11. Initiate transaction coordination where appropriate.

The actual documentation, responsibility and decision practices require validation.

## 4.2 To-Be Reference

PC-PA-039 proposes a structured negotiation lifecycle:

1. Identify an eligible opportunity.
2. Initiate a negotiation record.
3. Associate the customer, property and relevant parties.
4. Capture the initial offer.
5. Validate required commercial information.
6. Record the offer version.
7. Communicate the proposal through an approved method.
8. Capture the response.
9. Record acceptance, rejection or counteroffer.
10. Maintain revised offer versions.
11. Review negotiation progress.
12. Record approval or escalation where required.
13. Determine negotiation outcome.
14. Close the negotiation record.
15. Initiate transaction handoff when applicable.

## 4.3 Comparison Matrix

| Analysis Area | AS-IS Reference | To-Be Design | Candidate Gap |
|---|---|---|---|
| Negotiation initiation | Initiation conditions require validation | Defined eligibility and initiation | Initiation control |
| Opportunity linkage | Relationship requires validation | Opportunity-linked negotiation | Record relationship |
| Participant identification | Participant details require validation | Structured participant records | Data consistency |
| Offer capture | Offer documentation requires validation | Standardized offer records | Offer capture |
| Commercial terms | Term recording requires validation | Structured sale/rental terms | Data standardization |
| Counteroffers | Revision handling requires validation | Version-controlled proposals | Version control |
| Response tracking | Response recording requires validation | Structured response status | Decision visibility |
| Negotiation stage | Stage definitions require validation | Controlled lifecycle | Status governance |
| Approval | Authority requirements require validation | Configurable review and approval | Governance |
| Communication | Communication history requires validation | Recorded negotiation interactions | Traceability |
| Negotiation changes | Change history requires validation | Version and event history | Auditability |
| Closure | Closure method requires validation | Standard outcome and closure | Outcome management |
| Transaction handoff | Handoff requirements require validation | Structured handoff | Integration |
| Reporting | Performance visibility requires validation | Negotiation reporting | Reporting gap |

---

# 5. Identified Gap Register

## 5.1 Gap Summary

| Gap ID | Gap Title | Category | Impact | Priority |
|---|---|---|---|---|
| GAP-097 | Standardized Negotiation Initiation and Eligibility Validation | Process | High | P2 |
| GAP-098 | Reliable Negotiation Linkage to Customer, Property and Opportunity | Data and Information | High | P2 |
| GAP-099 | Standardized Offer Capture and Commercial Term Management | Data and Information | High | P2 |
| GAP-100 | Sale and Rental Negotiation Term Differentiation | Process | High | P2 |
| GAP-101 | Version-Controlled Offer and Counteroffer Management | Technology and Automation | High | P2 |
| GAP-102 | Structured Negotiation Response and Decision Tracking | Process | High | P2 |
| GAP-103 | Standardized Negotiation Lifecycle and Stage Governance | Control and Governance | High | P2 |
| GAP-104 | Negotiation Approval Authority and Escalation Management | Control and Governance | High | P2 |
| GAP-105 | Centralized Negotiation Communication and Interaction History | Process | Moderate | P3 |
| GAP-106 | Negotiation Change History and Audit Traceability | Control and Governance | High | P2 |
| GAP-107 | Standardized Negotiation Outcome and Closure Management | Data and Information | High | P2 |
| GAP-108 | Controlled Negotiation-to-Transaction Handoff and Reporting | Integration and Dependency | High | P2 |

**Total candidate gaps: 12**

The impact and priority classifications are preliminary.

---

# 6. Detailed Gap Analysis

## 6.1 GAP-097 – Standardized Negotiation Initiation and Eligibility Validation

| Attribute | Details |
|---|---|
| Gap ID | GAP-097 |
| Process | PR-037 |
| Category | Process |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state model includes initiating commercial discussions when a customer shows interest in a property.

The conditions for starting and recording a negotiation require validation.

### To-Be Design

The future-state process proposes defined negotiation initiation conditions.

Potential checks include:

- Relevant customer exists.
- Property reference is valid.
- Opportunity is active.
- Customer interest has been recorded.
- Relevant participants are identifiable.
- Assigned agent is known.
- Negotiation type is identified.
- Required initial commercial information is available.

### Identified Gap

Without defined initiation criteria, negotiations may be recorded inconsistently or without sufficient business context.

### Potential Root Cause Hypotheses

- Negotiation initiation criteria may not be documented.
- Customer interest and negotiation status may be confused.
- Negotiation records may be created independently of opportunities.
- Required information may not be standardized.

### Business Impact

- Incomplete negotiation records.
- Unclear ownership.
- Inconsistent pipeline reporting.
- Difficulty tracing negotiation origins.

### Recommendation

Introduce structured negotiation initiation rules and mandatory information.

A negotiation should be associated with the relevant opportunity and property context.

### Proposed Closure Criteria

- Initiation criteria are documented.
- Required records are validated.
- Negotiation type is identified.
- Responsible agent is recorded.
- Negotiation creation is traceable.

### Traceability

PC-PA-034, PC-PA-039.

---

## 6.2 GAP-098 – Reliable Negotiation Linkage to Customer, Property and Opportunity

| Attribute | Details |
|---|---|
| Gap ID | GAP-098 |
| Process | PR-037 |
| Category | Data and Information |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

Negotiations involve a customer, property and relevant commercial opportunity.

The consistency of linking these records requires validation.

### To-Be Design

The future-state process proposes explicit relationships between:

- Customer.
- Property.
- Lead and opportunity.
- Assigned agent.
- Property owner or authorized representative.
- Negotiation record.
- Offer and counteroffer versions.
- Transaction record, where applicable.

### Identified Gap

Without consistent record relationships, commercial discussions may be fragmented across customer, property and opportunity information.

### Potential Root Cause Hypotheses

- Negotiation information may be recorded separately.
- Multiple opportunities may exist for one customer.
- Property references may not be maintained consistently.
- Negotiation history may not be accessible from the relevant business records.

### Business Impact

- Incomplete customer history.
- Unclear property and opportunity context.
- Duplicate or disconnected negotiation records.
- Inaccurate reporting.

### Recommendation

Establish a consistent relationship model.

One customer may have multiple opportunities, and one opportunity may have multiple negotiation records where appropriate. Each offer version should belong to its relevant negotiation.

### Proposed Closure Criteria

- Negotiations reference the relevant customer and property.
- Opportunity relationships are maintained.
- Relevant participants are identifiable.
- Offer versions are associated with the correct negotiation.
- Authorized users can access related history.

### Traceability

PC-PA-032, PC-PA-034, PC-PA-039.

---

## 6.3 GAP-099 – Standardized Offer Capture and Commercial Term Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-099 |
| Process | PR-038 |
| Category | Data and Information |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state model includes recording or communicating proposed commercial terms.

The completeness and consistency of offer information require validation.

### To-Be Design

The future-state process proposes structured offer capture.

Potential information includes:

- Offer reference.
- Negotiation reference.
- Offer type.
- Proposed amount.
- Currency.
- Relevant commercial terms.
- Proposed effective date.
- Offer expiry or response date, where applicable.
- Offer source.
- Submitted by.
- Submission date.
- Offer status.
- Remarks and supporting references.

### Identified Gap

Without standardized offer information, proposals may be difficult to compare and track.

### Potential Root Cause Hypotheses

- Offer details may be recorded in free text.
- Required commercial fields may not be defined.
- Different users may capture information differently.
- Offer dates and statuses may not be maintained.

### Business Impact

- Incomplete offer history.
- Difficulty comparing proposals.
- Misunderstanding of commercial terms.
- Increased coordination effort.

### Recommendation

Introduce structured offer records with validated numeric and descriptive fields.

The system should preserve the original proposal and associate subsequent revisions with it.

### Proposed Closure Criteria

- Offer information structure is approved.
- Required commercial fields are defined.
- Amounts and currency are validated.
- Offer submission date and source are recorded.
- Each offer has a unique reference.

### Traceability

PC-PA-039.

---

## 6.4 GAP-100 – Sale and Rental Negotiation Term Differentiation

| Attribute | Details |
|---|---|
| Gap ID | GAP-100 |
| Process | PR-038 |
| Category | Process |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The business scenario includes both property sale and rental negotiations.

The extent to which commercial information differs between these transaction types requires validation.

### To-Be Design

The future-state process proposes separate commercial term structures for sale and rental negotiations.

**Sale-related information may include:**

- Proposed sale price.
- Payment-related expectations.
- Possession expectations.
- Included fixtures or furnishings.
- Other agreed commercial conditions.

**Rental-related information may include:**

- Proposed monthly rent.
- Security deposit.
- Lease duration expectations.
- Maintenance-related terms.
- Possession or move-in expectations.
- Other commercial conditions.

### Identified Gap

Using one undifferentiated offer structure may result in missing or incorrectly represented commercial terms.

### Potential Root Cause Hypotheses

- Sale and rental offers may not use separate information structures.
- Required commercial fields may differ.
- Users may rely on free-text descriptions.
- Reporting may not distinguish transaction types.

### Business Impact

- Incomplete commercial records.
- Confusion during negotiation.
- Inconsistent reporting.
- Increased clarification effort.

### Recommendation

Introduce transaction-type-specific commercial fields while retaining a common negotiation framework.

### Proposed Closure Criteria

- Sale and rental negotiation types are distinguishable.
- Relevant commercial fields are documented.
- Irrelevant fields are not incorrectly required.
- Reports can distinguish sale and rental negotiations.

### Traceability

PC-PA-039.

---

## 6.5 GAP-101 – Version-Controlled Offer and Counteroffer Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-101 |
| Process | PR-038 |
| Category | Technology and Automation |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

Negotiations may involve multiple revisions as parties respond to commercial proposals.

The consistency of maintaining these revisions requires validation.

### To-Be Design

The future-state process proposes version-controlled offer and counteroffer records.

Each version should identify:

- Version number.
- Offer amount.
- Commercial terms.
- Submitted by.
- Submitted date.
- Response reference.
- Previous version.
- Current status.
- Relevant remarks.

### Identified Gap

Without version control, revised proposals may overwrite previous terms or make the negotiation history difficult to reconstruct.

### Potential Root Cause Hypotheses

- Revisions may be recorded separately.
- Earlier offer details may be overwritten.
- Counteroffers may not reference the original offer.
- Version numbering may not be standardized.

### Business Impact

- Loss of negotiation history.
- Conflicting commercial information.
- Difficulty understanding agreed changes.
- Reduced auditability.

### Recommendation

Introduce immutable offer version history.

Each new proposal should create a new version rather than overwrite the previous one.

### Proposed Closure Criteria

- Offer revisions are versioned.
- Previous versions remain accessible.
- Counteroffers reference the relevant prior proposal.
- Version changes identify the submitting user and date.
- The active version is clearly identifiable.

### Traceability

PC-PA-039, PC-PA-052.

---

## 6.6 GAP-102 – Structured Negotiation Response and Decision Tracking

| Attribute | Details |
|---|---|
| Gap ID | GAP-102 |
| Process | PR-038, PR-039 |
| Category | Process |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The AS-IS process includes receiving responses to offers and coordinating further discussions.

The consistency of recording responses requires validation.

### To-Be Design

The future-state process proposes standardized response categories.

Illustrative response statuses include:

- Accepted.
- Rejected.
- Counteroffer Submitted.
- Revision Requested.
- Pending Response.
- Withdrawn.
- Expired.
- Under Review.

### Identified Gap

Without structured responses, it may be difficult to determine the current position of the parties.

### Potential Root Cause Hypotheses

- Responses may be communicated informally.
- Response statuses may not be standardized.
- Response dates may not be recorded.
- Responses may not be linked to specific offer versions.

### Business Impact

- Unclear negotiation progress.
- Repeated communication.
- Incorrect status reporting.
- Difficulty identifying pending decisions.

### Recommendation

Introduce response tracking at offer-version level.

Record the responding party, response date, response category and supporting remarks where applicable.

### Proposed Closure Criteria

- Response statuses are defined.
- Responses reference the relevant offer version.
- Response date and responsible party are recorded.
- Pending decisions are visible.
- Counteroffers are linked to prior proposals.

### Traceability

PC-PA-039.

---

## 6.7 GAP-103 – Standardized Negotiation Lifecycle and Stage Governance

| Attribute | Details |
|---|---|
| Gap ID | GAP-103 |
| Process | PR-039 |
| Category | Control and Governance |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state model includes negotiation discussions and eventual outcomes.

The consistency of negotiation stage management requires validation.

### To-Be Design

The future-state process proposes controlled negotiation stages.

Illustrative lifecycle stages include:

1. Initiated.
2. Offer Draft.
3. Offer Submitted.
4. Awaiting Response.
5. Counteroffer Received.
6. Under Discussion.
7. Commercially Agreed in Principle.
8. Rejected.
9. Withdrawn.
10. Expired.
11. Closed.

Final status definitions and permitted transitions require validation.

### Identified Gap

Without a controlled lifecycle, negotiation records may have inconsistent or ambiguous statuses.

### Potential Root Cause Hypotheses

- Stage definitions may not be documented.
- Users may interpret negotiation statuses differently.
- Status transitions may not have clear conditions.
- Closed and pending negotiations may not be distinguishable.

### Business Impact

- Inaccurate pipeline visibility.
- Inconsistent process execution.
- Difficulty identifying stalled negotiations.
- Unclear handoff readiness.

### Recommendation

Define a negotiation lifecycle with controlled transitions, entry conditions and exit criteria.

### Proposed Closure Criteria

- Negotiation statuses are documented.
- Valid transitions are defined.
- Closed outcomes are distinguishable.
- Reopening rules are established where applicable.
- Status changes are traceable.

### Traceability

PC-PA-039, PC-PA-041.

---

## 6.8 GAP-104 – Negotiation Approval Authority and Escalation Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-104 |
| Process | PR-039 |
| Category | Control and Governance |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

Certain commercial discussions may require management review or authorization.

The approval responsibilities and escalation thresholds require validation.

### To-Be Design

The future-state process proposes configurable approval and escalation controls where required.

Potential controls include:

- Offer review.
- Price or rent deviation review.
- Discount or concession approval.
- Escalation of unresolved discussions.
- Approval responsibility.
- Approval date.
- Decision remarks.

### Identified Gap

Without clear approval responsibilities, agents may not know when management review is required.

### Potential Root Cause Hypotheses

- Approval thresholds may not be documented.
- Approval authority may be unclear.
- Escalation rules may not be standardized.
- Approval decisions may not be recorded.

### Business Impact

- Unauthorized commitments.
- Delayed negotiations.
- Inconsistent commercial decisions.
- Reduced management visibility.

### Recommendation

Define an approval and escalation framework based on business-approved authority levels.

The system should distinguish between internal approval to proceed and acceptance by the external negotiating party.

### Proposed Closure Criteria

- Approval roles are defined.
- Approval conditions are documented.
- Escalation paths are available.
- Decisions are recorded.
- Unauthorized status changes are restricted.

### Traceability

PC-PA-039, PC-PA-042.

---

## 6.9 GAP-105 – Centralized Negotiation Communication and Interaction History

| Attribute | Details |
|---|---|
| Gap ID | GAP-105 |
| Process | PR-039 |
| Category | Process |
| Impact | Moderate |
| Priority | P3 – Medium |
| Status | Candidate – Pending Validation |

### AS-IS Reference

Negotiations may involve multiple discussions between agents, customers and property owners or representatives.

The consistency of recording these interactions requires validation.

### To-Be Design

The future-state process proposes recording relevant negotiation interactions.

Potential information includes:

- Negotiation reference.
- Related offer version.
- Interaction date.
- Participants.
- Communication method.
- Discussion summary.
- Action required.
- Responsible user.
- Follow-up date.

### Identified Gap

Without centralized communication history, the reasoning behind offer changes and decisions may be difficult to reconstruct.

### Potential Root Cause Hypotheses

- Discussions may take place across separate channels.
- Important decisions may not be summarized.
- Communication may not reference the relevant offer version.
- Follow-up responsibilities may not be assigned.

### Business Impact

- Repeated discussions.
- Incomplete negotiation history.
- Confusion about previous commitments.
- Reduced continuity when agents change.

### Recommendation

Introduce a negotiation interaction log linked to the negotiation and relevant offer version.

The system should record communication summaries without assuming automatic integration with all external channels.

### Proposed Closure Criteria

- Relevant interactions can be recorded.
- Interaction date and participants are captured.
- Interactions can reference offer versions.
- Follow-up actions can be linked.
- Authorized users can review history.

### Traceability

PC-PA-036, PC-PA-039.

---

## 6.10 GAP-106 – Negotiation Change History and Audit Traceability

| Attribute | Details |
|---|---|
| Gap ID | GAP-106 |
| Process | PR-038, PR-039 |
| Category | Control and Governance |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

Commercial terms and negotiation statuses may change during discussions.

The ability to trace these changes requires validation.

### To-Be Design

The future-state process proposes retaining a structured change history for:

- Offer amount.
- Commercial terms.
- Offer status.
- Negotiation status.
- Approval decisions.
- Assigned agent.
- Negotiation participants.
- Closure outcome.

### Identified Gap

Without reliable change history, it may be difficult to determine who changed a proposal, when it changed and what the previous value was.

### Potential Root Cause Hypotheses

- Changes may overwrite previous values.
- Audit events may not be captured.
- User attribution may be incomplete.
- Approval decisions may not be linked to revisions.

### Business Impact

- Reduced accountability.
- Disputes over recorded commercial information.
- Difficulty reviewing negotiation history.
- Inaccurate audit evidence.

### Recommendation

Introduce auditable change tracking.

Important commercial fields should preserve previous and updated values, user identity and change timestamp.

### Proposed Closure Criteria

- Relevant changes are recorded.
- User and timestamp information is available.
- Previous offer versions remain accessible.
- Approval decisions are traceable.
- Unauthorized changes are restricted.

### Traceability

PC-PA-039, PC-PA-042.

---

## 6.11 GAP-107 – Standardized Negotiation Outcome and Closure Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-107 |
| Process | PR-040 |
| Category | Data and Information |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state process includes determining whether negotiations proceed or conclude without agreement.

The consistency of recording negotiation outcomes requires validation.

### To-Be Design

The future-state process proposes standardized closure outcomes.

Illustrative outcomes include:

- Commercially Agreed in Principle.
- Rejected by Customer.
- Rejected by Property Owner.
- Withdrawn.
- Expired.
- No Agreement Reached.
- On Hold.
- Superseded by Another Negotiation.

### Identified Gap

Without structured closure outcomes, negotiation results may not be consistently recorded or available for analysis.

### Potential Root Cause Hypotheses

- Closure categories may not be standardized.
- Reasons for unsuccessful negotiations may not be captured.
- Negotiation status may remain open indefinitely.
- Commercial agreement and formal completion may be confused.

### Business Impact

- Incomplete negotiation history.
- Inaccurate pipeline information.
- Difficulty understanding failed negotiations.
- Unclear transaction handoff.

### Recommendation

Introduce standardized outcome and closure rules.

A negotiation marked commercially agreed in principle should remain distinct from formal contract execution and transaction completion.

### Proposed Closure Criteria

- Closure outcomes are documented.
- Closure reasons can be recorded.
- Final status is mandatory.
- Closure date and responsible user are captured.
- Commercial agreement and legal completion are clearly distinguished.

### Traceability

PC-PA-039, PC-PA-040.

---

## 6.12 GAP-108 – Controlled Negotiation-to-Transaction Handoff and Reporting

| Attribute | Details |
|---|---|
| Gap ID | GAP-108 |
| Process | PR-040 |
| Category | Integration and Dependency |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

Negotiations that reach an appropriate commercial outcome may require subsequent transaction coordination.

The handoff information and reporting practices require validation.

### To-Be Design

The future-state process proposes a structured handoff to PG-011 – Transaction Management.

Potential handoff information includes:

- Customer reference.
- Property reference.
- Opportunity reference.
- Negotiation reference.
- Commercially agreed terms.
- Relevant offer version.
- Parties involved.
- Recorded decision date.
- Pending actions.
- Supporting references.
- Handoff owner.

### Identified Gap

Without a controlled handoff, relevant negotiation information may not be transferred consistently into transaction coordination.

### Potential Root Cause Hypotheses

- Handoff criteria may not be documented.
- Commercial terms may be transferred manually.
- Negotiation records may not be linked to transaction records.
- Outstanding actions may not be clearly identified.

### Business Impact

- Repeated information collection.
- Incomplete transaction records.
- Delayed coordination.
- Unclear responsibility.
- Inaccurate pipeline reporting.

### Recommendation

Establish a controlled handoff with eligibility checks and traceable record relationships.

The handoff should transfer relevant commercial information without representing the negotiation as a legally executed agreement.

Reporting should distinguish negotiations in progress, commercially agreed in principle, unsuccessful and handed off.

### Proposed Closure Criteria

- Handoff conditions are documented.
- Required negotiation information is transferred.
- Transaction records reference the source negotiation.
- Outstanding actions are identifiable.
- Negotiation and transaction statuses remain separate.
- Reporting distinguishes commercial agreement from transaction completion.

### Traceability

PC-PA-039, PC-PA-040, PC-PA-041.

---

# 7. Root Cause Analysis

## 7.1 Potential Root Cause Summary

| Root Cause ID | Potential Root Cause | Related Gaps |
|---|---|---|
| PG010-RCA-001 | Negotiation initiation conditions may not be standardized | GAP-097 |
| PG010-RCA-002 | Negotiation records may not be consistently linked to relevant business entities | GAP-098 |
| PG010-RCA-003 | Offer information may not use a standard data structure | GAP-099 |
| PG010-RCA-004 | Sale and rental commercial terms may not be differentiated | GAP-100 |
| PG010-RCA-005 | Offer revisions may not be maintained as separate versions | GAP-101 |
| PG010-RCA-006 | Responses may not be recorded against specific proposals | GAP-102 |
| PG010-RCA-007 | Negotiation stages and transitions may not be formally governed | GAP-103 |
| PG010-RCA-008 | Approval authority and escalation rules may not be defined | GAP-104 |
| PG010-RCA-009 | Negotiation communication may not be centrally recorded | GAP-105 |
| PG010-RCA-010 | Commercial changes may not have complete audit history | GAP-106 |
| PG010-RCA-011 | Negotiation closure outcomes may not be standardized | GAP-107 |
| PG010-RCA-012 | Transaction handoff information may not be structured | GAP-108 |

## 7.2 Root Cause Validation

Validation should establish:

- How negotiations are initiated.
- What information is recorded for an offer.
- How counteroffers are maintained.
- Which commercial terms apply to sale and rental.
- How responses are communicated.
- Which internal approvals are required.
- How negotiation status is determined.
- How unsuccessful negotiations are closed.
- What information is handed over to transaction coordination.

These root causes remain hypotheses until validated.

---

# 8. Impact Assessment

## 8.1 Business Impact Summary

| Impact Area | Potential Effect |
|---|---|
| Customer Experience | Confusion about current commercial proposals |
| Agent Productivity | Repeated coordination and clarification |
| Commercial Governance | Unclear approval authority |
| Data Quality | Incomplete or inconsistent offer records |
| Traceability | Loss of previous offer and counteroffer details |
| Decision Management | Unclear response and approval status |
| Process Continuity | Fragmented negotiation history |
| Transaction Coordination | Incomplete handoff information |
| Management Oversight | Limited visibility into negotiation progress |
| Reporting | Inaccurate negotiation outcome information |

## 8.2 Priority Distribution

| Priority | Number of Gaps | Gap IDs |
|---|---:|---|
| P2 – High | 11 | GAP-097, GAP-098, GAP-099, GAP-100, GAP-101, GAP-102, GAP-103, GAP-104, GAP-106, GAP-107, GAP-108 |
| P3 – Medium | 1 | GAP-105 |
| P1 – Critical | 0 | None currently identified |
| P4 – Low | 0 | None currently identified |

The classifications are preliminary and subject to validation.

---

# 9. Recommended Improvement Roadmap

## 9.1 Improvement Initiatives

| Initiative ID | Improvement Initiative | Related Gaps | Priority |
|---|---|---|---|
| PG010-IMP-001 | Define negotiation initiation and eligibility rules | GAP-097 | P2 |
| PG010-IMP-002 | Establish negotiation entity relationships | GAP-098 | P2 |
| PG010-IMP-003 | Standardize offer information capture | GAP-099 | P2 |
| PG010-IMP-004 | Differentiate sale and rental commercial terms | GAP-100 | P2 |
| PG010-IMP-005 | Introduce offer and counteroffer version control | GAP-101 | P2 |
| PG010-IMP-006 | Standardize negotiation response tracking | GAP-102 | P2 |
| PG010-IMP-007 | Establish negotiation lifecycle governance | GAP-103 | P2 |
| PG010-IMP-008 | Define approval and escalation controls | GAP-104 | P2 |
| PG010-IMP-009 | Maintain negotiation interaction history | GAP-105 | P3 |
| PG010-IMP-010 | Introduce negotiation audit and change tracking | GAP-106 | P2 |
| PG010-IMP-011 | Standardize negotiation outcomes and closure | GAP-107 | P2 |
| PG010-IMP-012 | Establish transaction handoff and reporting | GAP-108 | P2 |

## 9.2 Recommended Implementation Sequence

| Sequence | Activity | Expected Output |
|---|---|---|
| 1 | Define negotiation initiation criteria | Initiation rules |
| 2 | Define negotiation record relationships | Data relationship model |
| 3 | Define offer information structure | Offer data model |
| 4 | Define sale and rental term requirements | Commercial term catalogue |
| 5 | Define offer versioning | Version control rules |
| 6 | Define response and counteroffer handling | Response model |
| 7 | Define negotiation lifecycle | Status and transition model |
| 8 | Define approval and escalation | Governance framework |
| 9 | Define communication history | Interaction log requirements |
| 10 | Define audit requirements | Change history controls |
| 11 | Define negotiation closure | Outcome catalogue |
| 12 | Define transaction handoff | Handoff requirements |

---

# 10. Cross-Process Dependencies

| Process Group | Dependency | Related Gaps |
|---|---|---|
| PG-003 – Customer Management | Provides customer and participant information | GAP-098 |
| PG-005 – Lead and Opportunity Management | Provides the relevant commercial opportunity | GAP-097, GAP-098 |
| PG-006 – Agent Assignment and Coordination | Provides negotiation responsibility | GAP-097, GAP-104 |
| PG-007 – Follow-up Management | Supports communication and pending negotiation actions | GAP-102, GAP-105 |
| PG-009 – Site Visit Management | Provides property interest and visit outcome context | GAP-097 |
| PG-011 – Transaction Management | Receives commercially agreed negotiation information | GAP-108 |
| PG-012 – Management Reporting | Consumes negotiation stages and outcomes | GAP-103, GAP-107, GAP-108 |
| PG-013 – User and Access Administration | Controls access and authorized changes | GAP-104, GAP-106 |

## 10.1 Important Business Rules

1. Every negotiation should have a clear customer and property context.
2. Negotiations should be associated with the relevant opportunity.
3. Each offer must have a distinct reference.
4. Counteroffers must reference the relevant previous offer or version.
5. Previous offer versions must remain available.
6. Sale and rental commercial terms must be distinguishable.
7. Offer responses must be recorded against the relevant proposal.
8. Negotiation status changes must follow approved transition rules.
9. Internal approval must be distinguished from external party acceptance.
10. Only authorized users should perform controlled approval actions.
11. Important commercial changes must be traceable.
12. Negotiation closure must include an appropriate outcome.
13. Unsuccessful negotiations should retain their closure reason where available.
14. Commercial agreement in principle must not be treated as formal legal execution.
15. Transaction handoff should occur only when approved business conditions are satisfied.
16. Transaction completion must remain separate from negotiation closure.
17. The platform must not represent itself as providing legal, tax, banking or statutory advice.

---

# 11. Requirement Implications

Formal requirement identifiers will be allocated during requirements analysis.

| Requirement Area | Requirement Implication | Related Gaps |
|---|---|---|
| Initiation | Define negotiation creation conditions | GAP-097 |
| Record Relationships | Link negotiation to customer, property and opportunity | GAP-098 |
| Offer Management | Capture structured commercial proposals | GAP-099 |
| Transaction Type | Support sale and rental commercial term differences | GAP-100 |
| Version Control | Preserve offer and counteroffer history | GAP-101 |
| Response Tracking | Record responses against proposals | GAP-102 |
| Lifecycle Management | Control negotiation stages and transitions | GAP-103 |
| Approval | Support authorized review and escalation | GAP-104 |
| Communication | Maintain negotiation interaction history | GAP-105 |
| Auditability | Record relevant changes and user attribution | GAP-106 |
| Closure | Capture standardized negotiation outcomes | GAP-107 |
| Integration | Transfer relevant information to transaction management | GAP-108 |

---

# 12. Validation Questions

## 12.1 Negotiation Initiation

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG010-OQ-001 | What conditions must be met before a negotiation can be initiated? | GAP-097 |
| PG010-OQ-002 | Must every negotiation be linked to an active opportunity? | GAP-097 |
| PG010-OQ-003 | Who can create a negotiation record? | GAP-097 |
| PG010-OQ-004 | Can one opportunity have multiple negotiation records? | GAP-098 |

## 12.2 Offer and Counteroffer Management

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG010-OQ-005 | Which fields are mandatory when recording an offer? | GAP-099 |
| PG010-OQ-006 | Which commercial terms are required for sale negotiations? | GAP-100 |
| PG010-OQ-007 | Which commercial terms are required for rental negotiations? | GAP-100 |
| PG010-OQ-008 | Should each counteroffer create a new offer version? | GAP-101 |
| PG010-OQ-009 | Should previous offer versions be immutable? | GAP-101 |
| PG010-OQ-010 | Which response statuses should be supported? | GAP-102 |
| PG010-OQ-011 | How should verbal responses be recorded and distinguished from documented acceptance? | GAP-102 |

## 12.3 Lifecycle and Governance

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG010-OQ-012 | Which negotiation stages should be mandatory? | GAP-103 |
| PG010-OQ-013 | Which stage transitions require authorization? | GAP-103 |
| PG010-OQ-014 | Which commercial deviations require management approval? | GAP-104 |
| PG010-OQ-015 | Who has authority to approve internal commercial exceptions? | GAP-104 |
| PG010-OQ-016 | Which communication methods should be recorded? | GAP-105 |
| PG010-OQ-017 | Which commercial fields require detailed change history? | GAP-106 |

## 12.4 Closure and Transaction Handoff

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG010-OQ-018 | Which negotiation closure outcomes should be supported? | GAP-107 |
| PG010-OQ-019 | Should unsuccessful negotiations require a closure reason? | GAP-107 |
| PG010-OQ-020 | What conditions qualify a negotiation for transaction handoff? | GAP-108 |
| PG010-OQ-021 | Which commercial details must be transferred to transaction management? | GAP-108 |
| PG010-OQ-022 | How should the platform distinguish commercial agreement from formal contract execution? | GAP-107, GAP-108 |

## 12.5 Reporting and Governance

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG010-OQ-023 | Which negotiation indicators should management monitor? | GAP-108 |
| PG010-OQ-024 | Should reports distinguish sale and rental negotiations? | GAP-100 |
| PG010-OQ-025 | Which users can view or modify negotiation records? | GAP-104, GAP-106 |

---

# 13. Assumptions

| Assumption ID | Assumption Description | Validation Requirement |
|---|---|---|
| PG010-ASM-001 | Negotiations generally follow recorded customer interest in a property | Confirm initiation trigger |
| PG010-ASM-002 | A negotiation is associated with a customer and property | Confirm relationship model |
| PG010-ASM-003 | Negotiations are associated with relevant opportunities | Confirm opportunity linkage |
| PG010-ASM-004 | A negotiation may contain multiple offers and counteroffers | Confirm version model |
| PG010-ASM-005 | Sale and rental negotiations require different commercial information | Confirm term catalogue |
| PG010-ASM-006 | Internal approval may be required for certain commercial exceptions | Confirm authority model |
| PG010-ASM-007 | Negotiation interactions may occur through multiple communication methods | Confirm communication process |
| PG010-ASM-008 | Commercially agreed negotiations may proceed to transaction coordination | Confirm handoff conditions |
| PG010-ASM-009 | Unsuccessful negotiations should retain closure information | Confirm closure rules |
| PG010-ASM-010 | Legal execution and statutory compliance remain outside the platform's consultancy coordination responsibilities | Confirm organizational boundary |

---

# 14. Constraints

| Constraint ID | Constraint Description |
|---|---|
| PG010-CON-001 | Negotiation records depend on accurate customer and property information. |
| PG010-CON-002 | Commercial terms depend on the type of transaction. |
| PG010-CON-003 | Approval thresholds depend on business-approved authority rules. |
| PG010-CON-004 | Communication history depends on information recorded by authorized users. |
| PG010-CON-005 | External communication integration requires separate technical assessment. |
| PG010-CON-006 | The platform cannot independently validate verbal commitments. |
| PG010-CON-007 | Commercial agreement in principle does not establish legal contract execution. |
| PG010-CON-008 | Formal agreements and legal due diligence remain subject to relevant professionals and external parties. |
| PG010-CON-009 | Transaction handoff depends on approved business conditions. |

---

# 15. Risks

| Risk ID | Risk Description | Potential Impact | Proposed Mitigation |
|---|---|---|---|
| PG010-RSK-001 | Negotiations initiated without sufficient context | Incomplete records | Define initiation criteria |
| PG010-RSK-002 | Negotiation records are not linked correctly | Fragmented history | Validate relationships |
| PG010-RSK-003 | Offer information is incomplete | Commercial confusion | Standardize offer fields |
| PG010-RSK-004 | Sale and rental terms are mixed | Incorrect commercial records | Differentiate term structures |
| PG010-RSK-005 | Previous offers are overwritten | Loss of history | Introduce version control |
| PG010-RSK-006 | Responses are not recorded | Unclear negotiation status | Standardize response capture |
| PG010-RSK-007 | Negotiation stages are inconsistently used | Inaccurate reporting | Define lifecycle governance |
| PG010-RSK-008 | Approval authority is unclear | Unauthorized commitments | Define approval rules |
| PG010-RSK-009 | Communication history is fragmented | Reduced continuity | Maintain interaction records |
| PG010-RSK-010 | Commercial changes are not traceable | Accountability concerns | Introduce audit history |
| PG010-RSK-011 | Negotiation outcomes are not recorded | Incomplete pipeline data | Standardize closure outcomes |
| PG010-RSK-012 | Transaction handoff is incomplete | Delayed coordination | Define handoff checklist |

---

# 16. Gap Closure Criteria

The PG-010 gap analysis should be considered ready for closure when:

1. Candidate gaps have been reviewed and validated.
2. Confirmed gaps are distinguished from rejected or deferred findings.
3. Negotiation initiation conditions are documented.
4. Customer, property and opportunity relationships are agreed.
5. Offer information requirements are defined.
6. Sale and rental term structures are differentiated.
7. Offer versioning and counteroffer rules are agreed.
8. Response statuses are approved.
9. Negotiation lifecycle and transition rules are documented.
10. Approval authority and escalation responsibilities are confirmed.
11. Communication history requirements are documented.
12. Audit and change history controls are agreed.
13. Negotiation closure outcomes are standardized.
14. Transaction handoff conditions are defined.
15. Reporting implications are documented.
16. Requirement implications are transferred to the requirements backlog.
17. The consolidated gap register is updated.
18. Outstanding validation questions have assigned owners.

---

# 17. Consolidated Gap Register Update

The following entries should be added to PC-PA-057 – Consolidated Gap Register.

| Gap ID | Process Group | Gap Title | Priority | Initial Status |
|---|---|---|---|---|
| GAP-097 | PG-010 | Standardized Negotiation Initiation and Eligibility Validation | P2 | Candidate – Pending Validation |
| GAP-098 | PG-010 | Reliable Negotiation Linkage to Customer, Property and Opportunity | P2 | Candidate – Pending Validation |
| GAP-099 | PG-010 | Standardized Offer Capture and Commercial Term Management | P2 | Candidate – Pending Validation |
| GAP-100 | PG-010 | Sale and Rental Negotiation Term Differentiation | P2 | Candidate – Pending Validation |
| GAP-101 | PG-010 | Version-Controlled Offer and Counteroffer Management | P2 | Candidate – Pending Validation |
| GAP-102 | PG-010 | Structured Negotiation Response and Decision Tracking | P2 | Candidate – Pending Validation |
| GAP-103 | PG-010 | Standardized Negotiation Lifecycle and Stage Governance | P2 | Candidate – Pending Validation |
| GAP-104 | PG-010 | Negotiation Approval Authority and Escalation Management | P2 | Candidate – Pending Validation |
| GAP-105 | PG-010 | Centralized Negotiation Communication and Interaction History | P3 | Candidate – Pending Validation |
| GAP-106 | PG-010 | Negotiation Change History and Audit Traceability | P2 | Candidate – Pending Validation |
| GAP-107 | PG-010 | Standardized Negotiation Outcome and Closure Management | P2 | Candidate – Pending Validation |
| GAP-108 | PG-010 | Controlled Negotiation-to-Transaction Handoff and Reporting | P2 | Candidate – Pending Validation |

## 17.1 Process Group Coverage Update

| Attribute | Value |
|---|---|
| Process Group | PG-010 |
| Process Group Name | Negotiation Management |
| Candidate Gaps Identified | 12 |
| Gap ID Range | GAP-097 to GAP-108 |
| Validation Status | Pending |
| Process Analysis Status | Draft – For Analysis and Validation |

---

# 18. Conclusion

The PG-010 gap analysis identifies twelve candidate improvement areas covering negotiation initiation, record linkage, offer capture, sale and rental term differentiation, version control, response tracking, lifecycle governance, approval management, communication history, auditability, closure and transaction handoff.

The most significant improvement themes are:

- Standardized negotiation initiation.
- Reliable linkage to customer, property and opportunity records.
- Structured commercial offer information.
- Separate handling of sale and rental terms.
- Version-controlled offers and counteroffers.
- Clear negotiation status and decision tracking.
- Defined internal approval and escalation responsibilities.
- Complete negotiation history.
- Standardized closure outcomes.
- Controlled transaction handoff.

The proposed improvements are intended to improve negotiation transparency, accountability and continuity across the consultancy lifecycle.

All candidate gaps and root cause hypotheses remain subject to validation before conversion into approved solution requirements.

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
| Business Analyst | Rushikesh Gaikwad | Prepared | 05 January 2027 |
| Business Owner / Sponsor | To be confirmed | Pending | — |
| Sales Manager / Process Representative | To be confirmed | Pending | — |
| Project Manager / Delivery Lead | To be confirmed | Pending | — |

---

**End of Document**

*Document ID: PC-PA-067 | Version: 1.0 | Status: Draft – For Analysis and Validation*
# PG-004 – Enquiry Management Gap Analysis

## Document Control

| Field | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | PG-004 – Enquiry Management Gap Analysis |
| Document ID | PC-PA-061 |
| Document Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Process Group | PG-004 – Enquiry Management |
| Process IDs | PR-013 to PR-016 |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Creation Date | 30 December 2026 |
| Review Status | Pending Review |
| Approval Status | Pending Stakeholder Validation |

---

## 1. Purpose

The purpose of this document is to identify and assess potential gaps between the AS-IS reference process and the proposed To-Be design for **Enquiry Management (PG-004)**.

Enquiry Management is an important entry point into the real estate consultancy's customer engagement lifecycle. It captures incoming expressions of interest, establishes the context of the enquiry, links the enquiry to the appropriate customer and property where possible, and supports its progression toward qualification and lead management.

This assessment aims to:

- Compare the AS-IS enquiry process with the proposed future-state process.
- Identify potential gaps in enquiry capture and information completeness.
- Assess enquiry source tracking and classification.
- Evaluate prioritization and assignment capabilities.
- Examine enquiry ownership, response tracking, and status management.
- Identify duplicate enquiry handling requirements.
- Assess the conversion and handoff from enquiries to qualified leads.
- Define improvement recommendations and preliminary priorities.
- Establish validation questions and closure criteria.
- Provide inputs to requirements analysis and solution design.

The identified gaps are candidate findings requiring validation before being treated as confirmed operational deficiencies.

## 2. Scope of Gap Analysis

### 2.1 In Scope

This assessment covers:

1. Enquiry creation and information capture.
2. Enquiry source and channel tracking.
3. Enquiry classification and categorization.
4. Enquiry priority assessment.
5. Customer and property association.
6. Enquiry ownership and assignment.
7. Enquiry acknowledgement and response tracking.
8. Enquiry status and lifecycle management.
9. Duplicate enquiry identification and handling.
10. Enquiry review and qualification.
11. Conversion from enquiry to lead.
12. Enquiry closure and closure-reason management.
13. Enquiry-related operational visibility and reporting.
14. Integration with customer, agent, follow-up, and lead management.

### 2.2 Out of Scope

The following are assessed separately:

- Customer profile creation and maintenance under PG-003.
- Detailed lead qualification and opportunity management under PG-005.
- Agent workload and assignment governance under PG-006.
- Follow-up scheduling and execution under PG-007.
- Property matching and recommendation logic under PG-008.
- Site visit coordination under PG-009.
- Negotiation and transaction management.
- External advertising campaign management.
- Third-party marketplace integration unless separately approved.
- Automated conversational AI or chatbot functionality unless approved as a future enhancement.

Enquiry Management may use information from these processes but does not replace their individual responsibilities.

## 3. Reference Documents

| Reference ID | Document | Purpose |
|---|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework | Defines PG-004 and process boundaries |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment | Defines process inputs, outputs, suppliers, and customers |
| PC-PA-003 | AS-IS Enquiry Management Process Analysis | AS-IS process reference |
| PC-PA-004 | AS-IS Enquiry Management BPMN | AS-IS process diagram |
| PC-PA-033 | To-Be Enquiry Management Process Design | Future-state process reference |
| PC-PA-046 | To-Be Enquiry Management BPMN | To-Be process diagram |
| PC-PA-056 | Gap Analysis Framework and Assessment Methodology | Gap classification and assessment standards |
| PC-PA-057 | Consolidated Gap Register | Central gap tracking register |
| PC-PA-060 | PG-003 Customer Management Gap Analysis | Related customer-management assessment |

## 4. Process Overview

### 4.1 Process Group Description

PG-004 manages incoming property-related enquiries received by the consultancy.

An enquiry may originate from different channels, such as:

- Telephone calls.
- Direct office visits.
- Website enquiry forms.
- Property listing portals.
- Referrals.
- Messaging channels.
- Other approved sources.

The enquiry process should capture the customer's initial interest, associate relevant customer and property information, classify the request, establish responsibility, track response and progress, and determine whether the enquiry should progress to lead qualification.

An enquiry is not automatically a qualified lead. The distinction between an incoming enquiry and a qualified prospect must be maintained.

### 4.2 Process Inventory

| Process ID | Process Name | Primary Purpose |
|---|---|---|
| PR-013 | Enquiry Capture and Registration | Record incoming customer enquiries |
| PR-014 | Enquiry Classification and Prioritization | Categorize and assess enquiries |
| PR-015 | Enquiry Assignment and Response Management | Assign responsibility and monitor initial response |
| PR-016 | Enquiry Review, Qualification Handoff and Closure | Review outcomes and determine progression or closure |

### 4.3 Key Process Participants

| Participant | Proposed Responsibility |
|---|---|
| Customer | Submits an enquiry and provides relevant information |
| Real Estate Agent | Reviews and responds to assigned enquiries |
| Operations Coordinator | Supports enquiry registration and monitoring |
| Sales Manager | Oversees enquiry allocation and operational performance |
| System Administrator | Maintains system configuration and access controls |
| Business Owner/Sponsor | Provides business-level direction and policy decisions |

Participant responsibilities require confirmation during stakeholder validation.

## 5. Gap Assessment Approach

The assessment compares PC-PA-003 and PC-PA-004 with the future-state process defined in PC-PA-033 and PC-PA-046.

Each candidate gap is evaluated using:

1. AS-IS capability.
2. To-Be expectation.
3. Identified difference.
4. Potential root cause.
5. Potential business impact.
6. Recommended improvement.
7. Preliminary priority.
8. Closure criteria.
9. Traceability to related process documents.

### 5.1 Gap Classification

| Category | Description |
|---|---|
| Process | Missing or insufficient process steps and controls |
| People and Responsibility | Unclear responsibility or accountability |
| Technology and Automation | Missing system functionality or automation |
| Data and Information | Incomplete, inconsistent, duplicated, or poorly structured data |
| Control and Governance | Missing oversight, audit, or operational controls |
| Reporting and Performance | Insufficient visibility into enquiry performance |
| Integration and Dependency | Weak coordination between related processes |
| Customer Experience | Potentially inconsistent or delayed enquiry handling |

### 5.2 Priority Definitions

| Priority | Meaning |
|---|---|
| P1 – Critical | Significant business or control exposure requiring immediate attention |
| P2 – High | Important capability affecting operational reliability or effectiveness |
| P3 – Medium | Meaningful improvement that can be planned after higher-priority gaps |
| P4 – Low | Lower-impact enhancement or optimization |

All priorities are preliminary and should be reassessed after validation.

---

## 6. AS-IS vs To-Be Comparison

| Assessment Area | AS-IS Reference Model | To-Be Design Expectation | Potential Gap |
|---|---|---|---|
| Enquiry capture | Incoming enquiries are captured through operational interactions | Centralized enquiry registration with standardized fields | Need for consistent enquiry capture |
| Source tracking | Enquiry source may be recorded during initial interaction | Defined source and channel classification | Need for reliable source attribution |
| Enquiry classification | Enquiries are reviewed according to their nature | Standardized categories and enquiry types | Need for consistent classification |
| Priority assessment | Enquiries are reviewed and handled according to perceived urgency | Defined priority rules and configurable criteria | Need for consistent prioritization |
| Customer association | Enquiry information is linked to customer details | Enquiries reference a central customer identity | Need for reliable customer linkage |
| Property association | Property details may be recorded where available | Enquiries can be linked to one or more relevant property references where applicable | Need for structured property association |
| Assignment | Enquiries are directed to responsible personnel | Controlled assignment with ownership visibility | Need for assignment accountability |
| Response tracking | Enquiry response forms part of operational handling | Response timestamps and outcome tracking | Need for response monitoring |
| Status management | Enquiries progress through operational stages | Standardized enquiry statuses and transition rules | Need for consistent lifecycle control |
| Duplicate handling | Similar enquiries may be reviewed during processing | Duplicate identification and controlled linking | Need for duplicate enquiry management |
| Qualification | Enquiries are reviewed for potential progression | Explicit qualification decision and handoff to PG-005 | Need for controlled lead conversion |
| Closure | Enquiries may be closed after operational review | Standardized closure reasons and outcome history | Need for closure governance |
| Reporting | Enquiry information supports operational review | Defined enquiry performance and source reports | Need for reliable reporting data |

---

## 7. Detailed Gap Register

### 7.1 GAP-027 – Standardized Enquiry Capture and Mandatory Information Validation

| Attribute | Details |
|---|---|
| Gap ID | GAP-027 |
| Process Group | PG-004 |
| Process IDs | PR-013 |
| Gap Category | Data and Information |
| Gap Type | Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference process describes recording incoming enquiries from different sources. However, a complete standardized enquiry data structure and field-level validation model requires further definition.

**To-Be Expectation**

The To-Be design proposes a centralized enquiry record with defined information attributes and validation rules.

**Identified Gap**

A consistent enquiry capture structure is required to ensure that incoming enquiries contain sufficient information for review, classification, assignment, and response.

**Potential Root Cause Hypothesis**

- Enquiry details may be collected differently across channels.
- Mandatory enquiry information may not be formally defined.
- Manual registration may lead to inconsistent information.

**Potential Business Impact**

- Incomplete enquiry records.
- Repeated clarification with customers.
- Delayed assignment.
- Difficulty assessing enquiry suitability.
- Reduced reliability of enquiry reporting.

**Recommendation**

Define a standardized enquiry record containing:

- Enquiry ID.
- Customer ID or provisional customer reference.
- Enquiry date and time.
- Enquiry source.
- Enquiry channel.
- Enquiry type.
- Customer requirement summary.
- Property reference, where applicable.
- Preferred contact method.
- Enquiry priority.
- Assigned user.
- Enquiry status.
- Next action, where applicable.

Define mandatory and conditional fields based on the enquiry channel and type.

**Closure Criteria**

- Enquiry field catalogue approved.
- Mandatory and optional fields defined.
- Channel-specific validation rules documented.
- Enquiry registration requirements identified.
- Data-quality test scenarios prepared.

**Traceability**

PC-PA-003, PC-PA-033, PC-PA-046.

---

### 7.2 GAP-028 – Enquiry Source and Channel Attribution

| Attribute | Details |
|---|---|
| Gap ID | GAP-028 |
| Process Group | PG-004 |
| Process IDs | PR-013, PR-014 |
| Gap Category | Data and Information / Reporting and Performance |
| Gap Type | Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS process includes enquiries originating from different channels. A consistent source and channel classification structure requires further definition.

**To-Be Expectation**

The To-Be design proposes capturing enquiry source and channel separately so that the business can understand where enquiries originate and how they are received.

**Identified Gap**

Without standardized source attribution, enquiry reporting and channel-level analysis may be inconsistent.

**Potential Root Cause Hypothesis**

- Source values may be recorded as free text.
- Source and communication channel may be treated as the same attribute.
- Source categories may not be centrally maintained.

**Potential Business Impact**

- Inconsistent source reporting.
- Difficulty comparing enquiry channels.
- Reduced visibility into referral and marketing sources.
- Inaccurate business-development analysis.

**Recommendation**

Define two distinct attributes:

**Enquiry Source**

Examples:

- Property portal.
- Company website.
- Referral.
- Direct office enquiry.
- Existing customer.
- Advertisement.
- Other approved source.

**Enquiry Channel**

Examples:

- Telephone.
- Web form.
- Email.
- Messaging application.
- Walk-in.
- Other approved communication method.

Introduce configurable source and channel master values.

Where the exact source is unknown, support an explicit Unknown or Not Captured value rather than inventing an attribution.

**Closure Criteria**

- Source catalogue defined.
- Channel catalogue defined.
- Source and channel fields separated.
- Unknown and other values handled consistently.
- Reporting requirements documented.

**Traceability**

PC-PA-003, PC-PA-033, PC-PA-041, PC-PA-046.

---

### 7.3 GAP-029 – Standardized Enquiry Classification and Categorization

| Attribute | Details |
|---|---|
| Gap ID | GAP-029 |
| Process Group | PG-004 |
| Process IDs | PR-014 |
| Gap Category | Process / Data and Information |
| Gap Type | Enhancement |
| Preliminary Impact | 2 – Moderate |
| Preliminary Priority | P3 – Medium |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference process includes reviewing enquiries according to their nature. A standardized classification model requires further definition.

**To-Be Expectation**

The To-Be design proposes consistent enquiry categories and types.

**Identified Gap**

A formal classification structure is needed to distinguish different enquiry purposes and support suitable routing and review.

**Potential Root Cause Hypothesis**

- Enquiry types may not be formally standardized.
- Users may classify enquiries differently.
- Buying and rental enquiries may not be consistently distinguished.

**Potential Business Impact**

- Inconsistent enquiry categorization.
- Difficulty routing enquiries.
- Reduced reporting accuracy.
- Confusion between different customer requirements.

**Recommendation**

Define enquiry classification attributes such as:

- Transaction purpose: purchase or rental.
- Enquiry category.
- Property type, where known.
- New or existing customer indicator.
- Property-specific or general requirement.
- Enquiry nature: information request, availability enquiry, viewing request, or other approved type.

Classification should be configurable and should not replace the separate customer role or lead qualification model.

**Closure Criteria**

- Enquiry classification catalogue documented.
- Classification rules defined.
- Relationship with customer role and lead qualification clarified.
- Reporting implications documented.

**Traceability**

PC-PA-033, PC-PA-034, PC-PA-046, PC-PA-047.

---

### 7.4 GAP-030 – Consistent Enquiry Priority Assessment

| Attribute | Details |
|---|---|
| Gap ID | GAP-030 |
| Process Group | PG-004 |
| Process IDs | PR-014, PR-015 |
| Gap Category | Process / Control and Governance |
| Gap Type | Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference process describes review and handling of enquiries. A consistent and documented priority assessment model requires further definition.

**To-Be Expectation**

The To-Be process proposes assigning priority based on defined business criteria and enabling authorized users to review or adjust priority where justified.

**Identified Gap**

Without defined priority criteria, enquiries may be handled inconsistently or according to individual interpretation.

**Potential Root Cause Hypothesis**

- Priority levels may not be formally defined.
- Different users may interpret urgency differently.
- Priority decisions may not be recorded consistently.

**Potential Business Impact**

- Delayed handling of important enquiries.
- Inconsistent workload allocation.
- Difficulty monitoring urgent enquiries.
- Reduced management visibility.

**Recommendation**

Define a configurable enquiry priority model, for example:

- High.
- Medium.
- Low.

Potential assessment criteria may include:

- Customer's stated urgency.
- Requested response timeframe.
- Property availability context.
- Requested transaction timeline.
- Management-approved business rules.

Do not automatically equate high priority with high customer value or a guaranteed likelihood of conversion.

Record priority changes, reasons, and responsible users where appropriate.

**Closure Criteria**

- Priority levels approved.
- Priority assessment criteria documented.
- Authorized override rules defined.
- Priority change history specified.
- Enquiry monitoring requirements documented.

**Traceability**

PC-PA-033, PC-PA-034, PC-PA-046.

---

### 7.5 GAP-031 – Reliable Customer and Property Association

| Attribute | Details |
|---|---|
| Gap ID | GAP-031 |
| Process Group | PG-004 |
| Process IDs | PR-013, PR-014 |
| Gap Category | Data and Information / Integration and Dependency |
| Gap Type | Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference process captures customer and property-related enquiry information. The relationship structure between an enquiry, customer, and relevant property records requires further definition.

**To-Be Expectation**

The To-Be design proposes linking enquiries to a central customer identity and relevant property references where available.

**Identified Gap**

A consistent relationship model is needed to prevent enquiry records from becoming disconnected from the relevant customer or property context.

**Potential Root Cause Hypothesis**

- Customer and enquiry details may be recorded together.
- Property references may be entered inconsistently.
- General property requirements may not be distinguished from property-specific enquiries.

**Potential Business Impact**

- Difficulty identifying the correct customer.
- Fragmented enquiry history.
- Inaccurate property-related communication.
- Reduced ability to trace enquiry progression.

**Recommendation**

Establish explicit relationships:

- One customer may have multiple enquiries.
- One enquiry must reference the relevant customer or a provisional customer record.
- An enquiry may relate to one specific property.
- An enquiry may be general and not yet associated with a specific property.
- An enquiry may reference multiple properties only where the business scenario requires it.

Use system identifiers rather than relying exclusively on names or free-text descriptions.

**Closure Criteria**

- Customer-enquiry relationship rules documented.
- Property-enquiry relationship rules defined.
- General and property-specific enquiries distinguished.
- Provisional customer handling specified.
- Cross-process integration requirements documented.

**Traceability**

PC-PA-032, PC-PA-033, PC-PA-037, PC-PA-045, PC-PA-050.

---

### 7.6 GAP-032 – Controlled Enquiry Assignment and Ownership Visibility

| Attribute | Details |
|---|---|
| Gap ID | GAP-032 |
| Process Group | PG-004 |
| Process IDs | PR-015 |
| Gap Category | Process / People and Responsibility |
| Gap Type | Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS process includes directing enquiries to responsible personnel. A standardized assignment and ownership visibility model requires further definition.

**To-Be Expectation**

The To-Be design proposes controlled enquiry assignment, visible ownership, and appropriate reassignment handling.

**Identified Gap**

The process needs explicit assignment rules so that responsibility for reviewing and responding to an enquiry is visible and traceable.

**Potential Root Cause Hypothesis**

- Assignment responsibilities may not be consistently recorded.
- Enquiries may be handled through informal communication.
- Reassignment history may not be retained.

**Potential Business Impact**

- Unclear responsibility for enquiry handling.
- Delayed responses.
- Duplicate work by multiple users.
- Difficulty monitoring unassigned enquiries.

**Recommendation**

Define assignment capabilities covering:

- Assigned user or agent.
- Assigned date and time.
- Assignment status.
- Assignment source or reason.
- Reassignment history.
- Assigning user.
- Unassigned enquiry monitoring.
- Escalation or review where required.

Detailed workload balancing and agent capacity rules remain under PG-006. Enquiry Management should consume the approved assignment capability rather than independently duplicate it.

**Closure Criteria**

- Enquiry assignment fields defined.
- Assignment and reassignment rules documented.
- Unassigned enquiry visibility specified.
- Assignment history requirements defined.
- PG-006 integration documented.

**Traceability**

PC-PA-033, PC-PA-035, PC-PA-046, PC-PA-048.

---

### 7.7 GAP-033 – Enquiry Response and Acknowledgement Tracking

| Attribute | Details |
|---|---|
| Gap ID | GAP-033 |
| Process Group | PG-004 |
| Process IDs | PR-015 |
| Gap Category | Process / Customer Experience |
| Gap Type | Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference process includes responding to incoming enquiries. A structured response monitoring mechanism and response history require further definition.

**To-Be Expectation**

The To-Be process proposes tracking initial response activities and maintaining response timestamps and outcomes where relevant.

**Identified Gap**

Without explicit response tracking, the business may have limited visibility into whether an enquiry has been acknowledged or whether an initial response is pending.

**Potential Root Cause Hypothesis**

- Response activities may be recorded outside a centralized system.
- Response timestamps may not be captured consistently.
- Initial acknowledgement may not be distinguished from substantive enquiry handling.

**Potential Business Impact**

- Difficulty monitoring unresponded enquiries.
- Delayed customer communication.
- Limited visibility into enquiry handling.
- Incomplete operational performance reporting.

**Recommendation**

Define response tracking attributes:

- Enquiry ID.
- Response required indicator.
- Acknowledgement status.
- Initial response date and time.
- Responding user.
- Response channel.
- Response outcome.
- Next action, where applicable.

Where an enquiry arrives through a channel that already provides an automatic acknowledgement, distinguish system-generated acknowledgement from a substantive response by an authorized user.

Any response-time targets should be established through business validation rather than assumed.

**Closure Criteria**

- Response tracking attributes defined.
- Acknowledgement and substantive response distinguished.
- Response timestamps specified.
- Response ownership documented.
- Relevant reporting measures identified.

**Traceability**

PC-PA-033, PC-PA-036, PC-PA-046, PC-PA-049.

---

### 7.8 GAP-034 – Standardized Enquiry Status and Lifecycle Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-034 |
| Process Group | PG-004 |
| Process IDs | PR-013, PR-014, PR-015, PR-016 |
| Gap Category | Process |
| Gap Type | Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS process describes enquiry handling and progression. A standardized enquiry lifecycle and controlled status-transition model require further definition.

**To-Be Expectation**

The To-Be design proposes defined enquiry statuses, transition rules, and controlled closure conditions.

**Identified Gap**

A consistent lifecycle model is needed to distinguish newly received, assigned, actively handled, qualified, and closed enquiries.

**Potential Root Cause Hypothesis**

- Status values may not be formally standardized.
- Status changes may depend on individual user interpretation.
- Enquiry and lead statuses may be confused.

**Potential Business Impact**

- Inconsistent enquiry tracking.
- Difficulty identifying pending work.
- Inaccurate enquiry reporting.
- Confusion during conversion into lead management.

**Recommendation**

Define an enquiry lifecycle with proposed statuses such as:

- New.
- Under Review.
- Assigned.
- In Progress.
- Awaiting Customer Response.
- Qualified.
- Not Qualified.
- Closed.

The final status catalogue must be validated.

Define permitted transitions and associated conditions.

Enquiry status must remain separate from customer profile status and lead or opportunity status.

**Closure Criteria**

- Enquiry status catalogue approved.
- Transition rules documented.
- Authorized status-change roles defined.
- Closure and conversion conditions established.
- Lifecycle test scenarios prepared.

**Traceability**

PC-PA-033, PC-PA-034, PC-PA-046, PC-PA-047.

---

### 7.9 GAP-035 – Duplicate Enquiry Identification and Relationship Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-035 |
| Process Group | PG-004 |
| Process IDs | PR-013, PR-014 |
| Gap Category | Data and Information / Technology and Automation |
| Gap Type | Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference model describes enquiry registration and review. A formal duplicate enquiry identification and handling mechanism requires further definition.

**To-Be Expectation**

The To-Be design proposes identifying possible duplicate enquiries while preserving legitimate separate enquiries from the same customer.

**Identified Gap**

A controlled mechanism is needed to distinguish duplicate submissions from genuinely separate customer requirements or repeated interactions.

**Potential Root Cause Hypothesis**

- Duplicate detection rules may not be defined.
- Enquiries from different channels may not be compared.
- The same customer may submit multiple requests without a clear relationship model.

**Potential Business Impact**

- Duplicate enquiry records.
- Repeated responses to the same request.
- Fragmented customer communication.
- Inaccurate enquiry counts and reporting.

**Recommendation**

Introduce possible duplicate detection using relevant attributes such as:

- Customer identity or contact reference.
- Property reference, where available.
- Enquiry purpose.
- Requirement similarity.
- Submission date and time.

Provide an authorized review process.

Do not automatically merge enquiries merely because they belong to the same customer. A customer may legitimately enquire about multiple properties or submit separate requirements.

Where appropriate, support linking related enquiries while preserving their individual history.

**Closure Criteria**

- Duplicate enquiry matching rules defined.
- Review and resolution workflow documented.
- Related-enquiry linking rules established.
- Legitimate separate enquiry scenarios covered.
- Audit and reporting requirements documented.

**Traceability**

PC-PA-033, PC-PA-032, PC-PA-046, PC-PA-045.

---

### 7.10 GAP-036 – Structured Enquiry Qualification and Lead Handoff

| Attribute | Details |
|---|---|
| Gap ID | GAP-036 |
| Process Group | PG-004 |
| Process IDs | PR-016 |
| Gap Category | Process / Integration and Dependency |
| Gap Type | Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS process includes reviewing enquiries and determining their subsequent handling. A structured qualification decision and formal handoff to lead management require further definition.

**To-Be Expectation**

The To-Be design proposes an explicit decision point for determining whether an enquiry should progress to lead qualification.

**Identified Gap**

The boundary between an incoming enquiry and a qualified lead needs clear rules, decision ownership, and traceable handoff.

**Potential Root Cause Hypothesis**

- Enquiry and lead concepts may be used interchangeably.
- Qualification criteria may not be formally documented.
- Handoff responsibilities may not be clearly assigned.

**Potential Business Impact**

- Unqualified enquiries may be treated as active leads.
- Potentially valuable enquiries may not progress.
- Duplicate customer and lead information.
- Inconsistent lead conversion reporting.

**Recommendation**

Define a controlled qualification and handoff process.

The proposed model should include:

1. Enquiry review.
2. Customer requirement clarification.
3. Assessment against approved qualification criteria.
4. Qualification decision.
5. Reason for non-qualification, where applicable.
6. Creation or association of a lead record where qualified.
7. Reference back to the originating enquiry.
8. Handoff to PG-005 Lead and Opportunity Management.

A qualified enquiry should not lose its original enquiry history. The lead should be a distinct business record linked to the originating enquiry and customer.

**Closure Criteria**

- Qualification criteria documented.
- Qualification decision authority defined.
- Qualified and non-qualified outcomes established.
- Lead creation and linkage rules documented.
- Handoff responsibilities agreed.
- Cross-process test scenarios prepared.

**Traceability**

PC-PA-033, PC-PA-034, PC-PA-046, PC-PA-047.

---

### 7.11 GAP-037 – Standardized Enquiry Closure and Outcome Recording

| Attribute | Details |
|---|---|
| Gap ID | GAP-037 |
| Process Group | PG-004 |
| Process IDs | PR-016 |
| Gap Category | Process / Data and Information |
| Gap Type | Enhancement |
| Preliminary Impact | 2 – Moderate |
| Preliminary Priority | P3 – Medium |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference process describes closure of enquiries that do not progress or no longer require active handling. A standardized closure reason and outcome structure requires further definition.

**To-Be Expectation**

The To-Be design proposes recording enquiry closure outcomes and reasons.

**Identified Gap**

Without consistent closure categories, enquiry outcomes may be recorded inconsistently or left unexplained.

**Potential Root Cause Hypothesis**

- Closure reasons may not be standardized.
- Users may close enquiries without recording an outcome.
- Qualified and non-qualified enquiries may not have clearly differentiated closure paths.

**Potential Business Impact**

- Inaccurate enquiry outcome reporting.
- Limited understanding of unsuccessful enquiries.
- Difficulty identifying improvement opportunities.
- Inconsistent operational records.

**Recommendation**

Define closure reasons such as:

- Converted to Lead.
- Customer No Longer Interested.
- Requirement Not Suitable.
- Duplicate Enquiry.
- Unable to Contact.
- Customer Withdrew Request.
- Other Approved Reason.

Support a closure note where additional context is required.

Closure reasons should be configurable and should not imply that a lead or opportunity has been closed merely because an originating enquiry has been completed.

**Closure Criteria**

- Closure reason catalogue defined.
- Required closure fields specified.
- Qualification and closure outcomes distinguished.
- Closure permissions and rules documented.
- Enquiry outcome reporting requirements established.

**Traceability**

PC-PA-033, PC-PA-034, PC-PA-041, PC-PA-046.

---

### 7.12 GAP-038 – Enquiry Monitoring, Escalation, and Operational Reporting

| Attribute | Details |
|---|---|
| Gap ID | GAP-038 |
| Process Group | PG-004 |
| Process IDs | PR-014, PR-015, PR-016 |
| Gap Category | Reporting and Performance / Control and Governance |
| Gap Type | Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS process includes operational review and handling of enquiries. The level of centralized monitoring and performance reporting requires further definition.

**To-Be Expectation**

The To-Be design proposes enquiry monitoring capabilities and management visibility into enquiry volume, assignment, response, status, and outcomes.

**Identified Gap**

A consistent reporting and monitoring model is needed to identify unassigned, pending, overdue, and closed enquiries and to understand enquiry performance.

**Potential Root Cause Hypothesis**

- Enquiry status and response information may not be consistently captured.
- Management reporting requirements may not be fully defined.
- Operational review may rely on individual information sources.

**Potential Business Impact**

- Limited visibility into pending enquiries.
- Difficulty identifying enquiries requiring attention.
- Inconsistent performance reporting.
- Reduced ability to identify process bottlenecks.

**Recommendation**

Define enquiry monitoring and reporting requirements covering:

- Total enquiries received.
- Enquiries by source and channel.
- Enquiries by category and priority.
- Assigned and unassigned enquiries.
- Enquiries awaiting response.
- Enquiries by status.
- Enquiry ageing.
- Qualified and non-qualified enquiries.
- Enquiry conversion to leads.
- Closure reasons.
- Assignment and response performance.

Define appropriate access and reporting periods.

Any response-time or conversion targets must be approved using business evidence and should not be invented during solution design.

**Closure Criteria**

- Enquiry report catalogue defined.
- Required data attributes identified.
- Monitoring and escalation conditions documented.
- Role-based reporting access specified.
- KPI formulas and definitions aligned with PC-PA-041.

**Traceability**

PC-PA-033, PC-PA-041, PC-PA-046, PC-PA-054.

---

## 8. Consolidated Gap Summary

### 8.1 Gap Register Summary

| Gap ID | Gap Title | Category | Impact | Priority |
|---|---|---|---|---|
| GAP-027 | Standardized Enquiry Capture and Mandatory Information Validation | Data and Information | High | P2 |
| GAP-028 | Enquiry Source and Channel Attribution | Data / Reporting | High | P2 |
| GAP-029 | Standardized Enquiry Classification and Categorization | Process / Data | Moderate | P3 |
| GAP-030 | Consistent Enquiry Priority Assessment | Process / Governance | High | P2 |
| GAP-031 | Reliable Customer and Property Association | Data / Integration | High | P2 |
| GAP-032 | Controlled Enquiry Assignment and Ownership Visibility | Process / Responsibility | High | P2 |
| GAP-033 | Enquiry Response and Acknowledgement Tracking | Process / Customer Experience | High | P2 |
| GAP-034 | Standardized Enquiry Status and Lifecycle Management | Process | High | P2 |
| GAP-035 | Duplicate Enquiry Identification and Relationship Management | Data / Technology | High | P2 |
| GAP-036 | Structured Enquiry Qualification and Lead Handoff | Process / Integration | High | P2 |
| GAP-037 | Standardized Enquiry Closure and Outcome Recording | Process / Data | Moderate | P3 |
| GAP-038 | Enquiry Monitoring, Escalation, and Operational Reporting | Reporting / Governance | High | P2 |

### 8.2 Priority Distribution

| Priority | Number of Gaps |
|---|---:|
| P1 – Critical | 0 |
| P2 – High | 10 |
| P3 – Medium | 2 |
| P4 – Low | 0 |
| **Total** | **12** |

### 8.3 Category Distribution

| Gap Category | Related Gaps |
|---|---|
| Data and Information | GAP-027, GAP-028, GAP-029, GAP-031, GAP-035, GAP-037 |
| Process | GAP-029, GAP-030, GAP-032, GAP-033, GAP-034, GAP-036, GAP-037 |
| People and Responsibility | GAP-032 |
| Technology and Automation | GAP-035 |
| Control and Governance | GAP-030, GAP-038 |
| Reporting and Performance | GAP-028, GAP-038 |
| Integration and Dependency | GAP-031, GAP-036 |
| Customer Experience | GAP-033 |

Some gaps affect more than one category.

## 9. Root Cause Analysis

The following root causes are hypotheses derived from the comparison and require validation.

| Root Cause ID | Potential Root Cause | Related Gaps |
|---|---|---|
| PG004-RCA-001 | Enquiry information and registration standards may not be sufficiently defined | GAP-027, GAP-028 |
| PG004-RCA-002 | Enquiry classification and priority rules may not be consistently standardized | GAP-029, GAP-030 |
| PG004-RCA-003 | Customer and property relationships may not be sufficiently structured | GAP-031 |
| PG004-RCA-004 | Assignment and response accountability may not be consistently recorded | GAP-032, GAP-033 |
| PG004-RCA-005 | Enquiry lifecycle and duplicate handling rules may require formalization | GAP-034, GAP-035 |
| PG004-RCA-006 | Qualification and closure outcomes may not be sufficiently standardized | GAP-036, GAP-037 |
| PG004-RCA-007 | Enquiry monitoring and performance reporting may require a common information model | GAP-038 |

### 9.1 Root Cause Themes

**Enquiry Data Standardization**

A consistent enquiry record and source classification model are required to support downstream activities.

**Operational Accountability**

Assignment, response, and status information should make responsibility visible and traceable.

**Lifecycle Governance**

The distinction between enquiries, leads, and opportunities must be maintained.

**Process Integration**

Enquiry information must connect reliably with customer, agent, follow-up, and lead-management records.

**Management Visibility**

Enquiry reporting should be based on consistent, sufficiently complete operational data.

## 10. Business Impact Assessment

| Impact Area | Potential Consequence | Related Gaps |
|---|---|---|
| Data Quality | Incomplete enquiry records | GAP-027 |
| Source Attribution | Inaccurate enquiry source reporting | GAP-028 |
| Classification | Inconsistent enquiry categorization | GAP-029 |
| Prioritization | Inconsistent handling of urgent enquiries | GAP-030 |
| Relationship Management | Incorrect or missing customer/property references | GAP-031 |
| Accountability | Unclear enquiry ownership | GAP-032 |
| Customer Experience | Limited response visibility | GAP-033 |
| Operational Control | Inconsistent enquiry status | GAP-034 |
| Data Integrity | Duplicate enquiry records | GAP-035 |
| Lead Conversion | Inconsistent qualification and lead creation | GAP-036 |
| Outcome Reporting | Incomplete closure reasons | GAP-037 |
| Management Oversight | Limited enquiry performance visibility | GAP-038 |

These are potential impacts and should be assessed against validated business scenarios.

## 11. Recommended Improvement Roadmap

### 11.1 Priority 1 – Establish Enquiry Registration and Data Standards

**Related Gaps:** GAP-027, GAP-028, GAP-029

Recommended activities:

- Define enquiry fields and mandatory information.
- Establish source and channel catalogues.
- Define enquiry classification categories.
- Standardize registration validation.
- Define how provisional customer references are handled.

Expected outcome: consistent enquiry information suitable for downstream processing and reporting.

### 11.2 Priority 2 – Establish Operational Ownership and Response Control

**Related Gaps:** GAP-030, GAP-032, GAP-033

Recommended activities:

- Define enquiry priority rules.
- Establish assignment and reassignment controls.
- Record response and acknowledgement information.
- Define responsibility for monitoring pending enquiries.
- Align assignment with PG-006.

Expected outcome: improved accountability and visibility into enquiry handling.

### 11.3 Priority 3 – Establish Enquiry Lifecycle and Conversion Governance

**Related Gaps:** GAP-034, GAP-035, GAP-036, GAP-037

Recommended activities:

- Define enquiry status transitions.
- Establish duplicate enquiry review.
- Define qualification criteria and lead handoff.
- Standardize closure reasons.
- Preserve enquiry history during conversion.

Expected outcome: consistent enquiry progression and controlled lead conversion.

### 11.4 Priority 4 – Establish Monitoring and Reporting

**Related Gap:** GAP-038

Recommended activities:

- Define enquiry dashboards.
- Establish enquiry ageing and pending-work indicators.
- Define source and channel reporting.
- Establish conversion and closure reporting.
- Align reporting requirements with PG-012.

Expected outcome: improved operational and management visibility.

The roadmap is a proposed sequencing approach. Final implementation order should consider validated business priorities, technical dependencies, effort, and release planning.

## 12. Cross-Process Dependencies

| Related Process Group | Dependency | Relevant Gaps |
|---|---|---|
| PG-003 – Customer Management | Enquiries must reference a consistent customer identity | GAP-027, GAP-031, GAP-035 |
| PG-005 – Lead and Opportunity Management | Qualified enquiries must be handed off to lead management | GAP-036 |
| PG-006 – Agent Assignment and Coordination | Enquiry ownership and assignment should follow approved assignment rules | GAP-032 |
| PG-007 – Follow-up Management | Enquiry response and subsequent actions should be linked with follow-up activities | GAP-033 |
| PG-008 – Property Search and Matching | Property-related enquiry information may initiate matching activities | GAP-031 |
| PG-009 – Site Visit Management | Property-specific enquiries may progress to site visit coordination | GAP-031, GAP-036 |
| PG-012 – Management Reporting | Enquiry source, status, response, and conversion information supports management reports | GAP-028, GAP-038 |
| PG-013 – User and Access Administration | Enquiry assignment and customer information require controlled access | GAP-032, GAP-038 |

## 13. Requirement Implications

Formal requirement IDs will be assigned during Requirements Analysis after the business rules and process requirements have been consolidated.

| Requirement Area | Potential Requirement |
|---|---|
| Enquiry Registration | The system should allow authorized users to register incoming enquiries |
| Enquiry Data Validation | The system should validate mandatory enquiry information |
| Source Tracking | The system should capture enquiry source and communication channel separately |
| Classification | The system should support configurable enquiry categories and types |
| Priority Management | The system should support enquiry priority assignment and authorized changes |
| Customer Association | The system should link enquiries to customer records |
| Property Association | The system should support optional property references for relevant enquiries |
| Assignment | The system should support enquiry assignment and reassignment with history |
| Response Tracking | The system should record relevant enquiry acknowledgement and response details |
| Lifecycle Management | The system should support defined enquiry statuses and permitted transitions |
| Duplicate Detection | The system should identify possible duplicate enquiries for review |
| Qualification | The system should support controlled qualification and lead handoff |
| Closure | The system should record enquiry closure reasons and outcomes |
| Reporting | The system should provide enquiry monitoring and performance reports |
| Access Control | The system should restrict enquiry information according to authorized roles |

## 14. Validation Questions

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG004-OQ-001 | Which channels currently generate enquiries or should be supported in the initial release? | GAP-027, GAP-028 |
| PG004-OQ-002 | Which enquiry fields are mandatory at initial registration? | GAP-027 |
| PG004-OQ-003 | Should source and communication channel be maintained as separate attributes? | GAP-028 |
| PG004-OQ-004 | Which enquiry categories and types are required? | GAP-029 |
| PG004-OQ-005 | Which criteria should determine enquiry priority? | GAP-030 |
| PG004-OQ-006 | Can an enquiry exist before a complete customer profile is available? | GAP-031 |
| PG004-OQ-007 | Can an enquiry be associated with multiple properties? | GAP-031 |
| PG004-OQ-008 | Who is authorized to assign and reassign enquiries? | GAP-032 |
| PG004-OQ-009 | Should initial acknowledgement and substantive response be tracked separately? | GAP-033 |
| PG004-OQ-010 | Which enquiry statuses are required? | GAP-034 |
| PG004-OQ-011 | What attributes should be used to identify possible duplicate enquiries? | GAP-035 |
| PG004-OQ-012 | What conditions qualify an enquiry for conversion into a lead? | GAP-036 |
| PG004-OQ-013 | Who is responsible for approving or recording the qualification decision? | GAP-036 |
| PG004-OQ-014 | Which closure reasons should be supported? | GAP-037 |
| PG004-OQ-015 | Which enquiry metrics should be visible to agents and managers? | GAP-038 |
| PG004-OQ-016 | Should the platform support automatic acknowledgement for selected enquiry channels in the initial release? | GAP-033 |
| PG004-OQ-017 | What response-time expectations, if any, should be established? | GAP-033, GAP-038 |

## 15. Assumptions

| Assumption ID | Description | Status |
|---|---|---|
| PG004-ASM-001 | The consultancy receives enquiries through multiple communication channels | To Be Validated |
| PG004-ASM-002 | Enquiries may relate to a specific property or a general customer requirement | To Be Validated |
| PG004-ASM-003 | One customer may submit multiple enquiries over time | To Be Validated |
| PG004-ASM-004 | Not every enquiry will qualify as a lead | Proposed Process Principle |
| PG004-ASM-005 | Qualified enquiries should retain a reference to their originating enquiry | Proposed Process Principle |
| PG004-ASM-006 | Enquiry assignment should follow the approved agent assignment model | To Be Validated |
| PG004-ASM-007 | Enquiry priority criteria and response expectations require business approval | To Be Validated |
| PG004-ASM-008 | Enquiry source and communication channel should be recorded separately | Proposed Design Principle |

## 16. Constraints

| Constraint ID | Description |
|---|---|
| PG004-CON-001 | Enquiry records must remain distinct from customer, lead, and opportunity records |
| PG004-CON-002 | Enquiry conversion must preserve the originating enquiry reference |
| PG004-CON-003 | Assignment rules must align with PG-006 |
| PG004-CON-004 | Follow-up scheduling and execution remain under PG-007 |
| PG004-CON-005 | Enquiry priority must not automatically be treated as a lead-conversion probability |
| PG004-CON-006 | The initial release should not assume integrations with every external property portal or communication channel |
| PG004-CON-007 | Response-time targets must not be introduced without business validation |

## 17. Risks and Considerations

| Risk ID | Risk Description | Potential Impact | Mitigation |
|---|---|---|---|
| PG004-RSK-001 | Enquiry records may be incomplete | Delayed processing and clarification | Define mandatory fields and validation rules |
| PG004-RSK-002 | Enquiry sources may be recorded inconsistently | Inaccurate reporting | Establish controlled source and channel catalogues |
| PG004-RSK-003 | Priority may be assigned inconsistently | Unbalanced enquiry handling | Define and document priority criteria |
| PG004-RSK-004 | Enquiries may remain unassigned | Unclear responsibility | Introduce assignment monitoring |
| PG004-RSK-005 | Response activity may not be recorded | Limited visibility into customer handling | Introduce response tracking |
| PG004-RSK-006 | Duplicate enquiries may be incorrectly merged | Loss of separate customer requirements | Require authorized duplicate review |
| PG004-RSK-007 | Enquiry and lead records may be confused | Inaccurate conversion reporting | Define clear qualification and handoff rules |
| PG004-RSK-008 | Enquiry reports may rely on incomplete information | Poor management decisions | Establish data-quality and reporting controls |

## 18. Gap Closure Criteria

The PG-004 gap assessment should be considered ready for closure when:

1. All twelve candidate gaps have been reviewed.
2. Enquiry information and source requirements have been validated.
3. Enquiry classification and priority rules have been confirmed.
4. Customer and property association rules have been defined.
5. Assignment and response responsibilities have been clarified.
6. Enquiry lifecycle statuses and transitions have been approved.
7. Duplicate enquiry handling rules have been documented.
8. Lead qualification and handoff criteria have been agreed.
9. Closure outcomes and reporting requirements have been validated.
10. Confirmed gaps have been reflected in the consolidated gap register.
11. Requirement implications have been transferred into Requirements Analysis.
12. Remaining open questions and unresolved decisions have assigned ownership.

## 19. Conclusion

The PG-004 assessment identifies twelve candidate gaps covering enquiry registration, source attribution, classification, prioritization, customer and property relationships, assignment, response tracking, lifecycle management, duplicate handling, qualification, closure, and operational reporting.

The most important improvement areas are establishing a consistent enquiry record, making enquiry ownership and response visible, and defining a clear transition from incoming enquiry to qualified lead.

Enquiry Management should act as the controlled entry point into the customer engagement lifecycle. It should maintain the original enquiry history while handing qualified prospects to PG-005 Lead and Opportunity Management.

The process must also remain integrated with PG-003 Customer Management, PG-006 Agent Assignment, and PG-007 Follow-up Management without duplicating their responsibilities.

The final gap status, priority, and implementation requirements must be confirmed through stakeholder validation and solution analysis.

## 20. Review and Approval

| Role | Responsibility | Name | Status |
|---|---|---|---|
| Business Analyst | Prepare and maintain gap assessment | Rushikesh Gaikwad | Prepared |
| Business Owner/Sponsor | Validate business relevance and priority | To Be Confirmed | Pending |
| Sales Manager | Review enquiry-management requirements | To Be Confirmed | Pending |
| Operations Representative | Validate enquiry-handling scenarios | To Be Confirmed | Pending |
| Project/Delivery Lead | Review solution and delivery implications | To Be Confirmed | Pending |

**Document Status:** Draft – For Analysis and Validation

**Approval Status:** Pending Stakeholder Validation

---

## 21. Next Activity

Proceed with:

**PC-PA-062 – PG-005 Lead and Opportunity Management Gap Analysis**

Proposed file name:

`07-PG-005-Lead-and-Opportunity-Management-Gap-Analysis.md`

This assessment will examine lead qualification, lead creation, opportunity identification, pipeline stages, ownership, conversion, loss reasons, and the relationship between enquiries, leads, and specific property opportunities.
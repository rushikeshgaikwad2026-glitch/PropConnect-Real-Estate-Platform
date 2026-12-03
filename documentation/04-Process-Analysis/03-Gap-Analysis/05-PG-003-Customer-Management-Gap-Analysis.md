# PG-003 – Customer Management Gap Analysis

## Document Control

| Field | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | PG-003 – Customer Management Gap Analysis |
| Document ID | PC-PA-060 |
| Document Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Process Group | PG-003 – Customer Management |
| Process IDs | PR-009 to PR-012 |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Creation Date | 29 December 2026 |
| Review Status | Pending Review |
| Approval Status | Pending Stakeholder Validation |

---

## 1. Purpose

The purpose of this document is to identify and assess potential gaps between the AS-IS reference process and the proposed To-Be design for **Customer Management (PG-003)**.

Customer Management provides the foundation for maintaining customer information and supporting the complete customer engagement lifecycle. It ensures that customer profiles can be created, maintained, associated with property requirements, and referenced consistently by downstream processes.

This assessment aims to:

- Compare current-state reference capabilities with future-state expectations.
- Identify potential weaknesses in customer data capture and maintenance.
- Evaluate customer identity and duplicate management needs.
- Assess the management of buyer and tenant requirements.
- Identify gaps in customer preferences, lifecycle management, and communication history.
- Examine relationships between customers, enquiries, leads, opportunities, and follow-ups.
- Define improvement recommendations and preliminary priorities.
- Establish validation questions and closure criteria.
- Provide inputs to requirements analysis and solution design.

The identified gaps are candidate findings requiring business validation before being treated as confirmed operational deficiencies.

## 2. Scope of Gap Analysis

### 2.1 In Scope

This assessment covers:

1. Customer profile creation and information capture.
2. Customer identity and duplicate detection.
3. Buyer and tenant customer classification.
4. Customer contact information management.
5. Customer property requirements and preferences.
6. Customer profile lifecycle and status management.
7. Customer information updates and history.
8. Customer communication preferences.
9. Customer-to-enquiry relationships.
10. Customer-to-lead and opportunity relationships.
11. Customer-to-follow-up and site visit relationships.
12. Shared identity management where a customer also participates as a property owner or representative.

### 2.2 Out of Scope

The following are outside this process assessment:

- Property inventory management.
- Owner-specific profile management, except where shared identity is relevant.
- Enquiry assignment and detailed enquiry lifecycle.
- Lead qualification and opportunity progression.
- Property matching algorithms and ranking logic.
- Site visit scheduling and execution.
- Negotiation and transaction coordination.
- Financial assessment, loan processing, or payment processing.
- Credit checks or financial eligibility verification.
- External identity verification unless separately approved.
- Automated marketing campaigns and third-party advertising integrations.

These processes may consume or update customer information but are assessed separately under their respective process groups.

## 3. Reference Documents

| Reference ID | Document | Purpose |
|---|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework | Defines PG-003 and its process boundaries |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment | Defines suppliers, inputs, outputs, and process interfaces |
| PC-PA-009 | AS-IS Customer Management Process Analysis | AS-IS process reference |
| PC-PA-010 | AS-IS Customer Management BPMN | AS-IS process diagram |
| PC-PA-032 | To-Be Customer Management Process Design | Future-state process reference |
| PC-PA-045 | To-Be Customer Management BPMN | To-Be process diagram |
| PC-PA-056 | Gap Analysis Framework and Assessment Methodology | Gap classification and assessment standards |
| PC-PA-057 | Consolidated Gap Register | Central gap tracking register |
| PC-PA-059 | PG-002 Property Owner and Seller Management Gap Analysis | Related identity and owner-management assessment |

## 4. Process Overview

### 4.1 Process Group Description

PG-003 manages information about individuals or organizations interested in purchasing or renting residential properties through the consultancy.

The customer profile acts as a central reference for customer identity, contact details, preferences, property requirements, and related engagement history.

A customer may participate in different business activities over time. For example, an individual may initially enquire about renting a property and later enquire about purchasing one.

The platform should therefore preserve a consistent customer identity while allowing multiple requirements and engagement records to exist independently.

### 4.2 Process Inventory

| Process ID | Process Name | Primary Purpose |
|---|---|---|
| PR-009 | Customer Information Capture | Capture customer identity and contact information |
| PR-010 | Customer Profile Creation and Maintenance | Create, review, and maintain customer profiles |
| PR-011 | Customer Requirement and Preference Management | Capture buying or rental requirements and preferences |
| PR-012 | Customer Information Update and Lifecycle Management | Maintain customer information and manage profile status |

### 4.3 Key Process Participants

| Participant | Proposed Responsibility |
|---|---|
| Real Estate Agent | Collects customer information and maintains engagement details |
| Operations Coordinator | Supports customer record creation and data quality |
| Sales Manager | Oversees customer-related operational activities |
| Property Buyer | Provides purchase-related requirements and preferences |
| Tenant | Provides rental-related requirements and preferences |
| System Administrator | Maintains system configuration and access controls |
| Business Owner/Sponsor | Provides business-level direction and policy decisions |

Participant responsibilities require confirmation during stakeholder validation.

## 5. Gap Assessment Approach

The assessment compares the AS-IS process described in PC-PA-009 and PC-PA-010 with the proposed future-state process defined in PC-PA-032 and PC-PA-045.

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
| Control and Governance | Missing security, consent, audit, or oversight controls |
| Reporting and Performance | Insufficient visibility into process performance |
| Integration and Dependency | Weak coordination between related processes |
| Customer Experience | Potentially inconsistent or unsuitable customer engagement |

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
| Customer information capture | Customer details are captured during customer interactions | Standardized customer profile with defined mandatory and optional attributes | Need for consistent customer data standards |
| Customer identity | Customer records are maintained for operational use | Unique customer identity and duplicate detection | Need for systematic duplicate identification |
| Customer classification | Customer information supports property-related interactions | Buyer, tenant, and other relevant customer roles are distinguishable | Need for structured customer role classification |
| Requirement management | Customer requirements are collected during engagement | Structured requirements linked to the customer and relevant opportunity | Need for reusable, structured requirement records |
| Customer preferences | Preferences are captured during customer interactions | Searchable and maintainable preference attributes | Need for standardized preference management |
| Customer lifecycle | Customer information is maintained as interactions progress | Defined profile lifecycle and status transitions | Need for standardized status control |
| Information updates | Customer details may be updated during interactions | Controlled updates and change history | Need for information traceability |
| Communication preferences | Communication takes place during customer engagement | Explicit channel preferences and communication restrictions | Need for communication governance |
| Engagement relationships | Customer information is used in enquiry and lead activities | One customer can be associated with multiple enquiries and opportunities | Need for clear relationship cardinality and history |
| Shared identity | Customer and owner information are handled in separate process groups | Reusable identity across customer and owner roles | Need for cross-process identity consistency |

---

## 7. Detailed Gap Register

### 7.1 GAP-017 – Standardized Customer Information Capture

| Attribute | Details |
|---|---|
| Gap ID | GAP-017 |
| Process Group | PG-003 |
| Process IDs | PR-009, PR-010 |
| Gap Category | Data and Information |
| Gap Type | Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference process includes capturing customer details during enquiries and customer interactions. However, field-level standards and mandatory information requirements require further definition.

**To-Be Expectation**

The To-Be process proposes a structured customer profile with standardized attributes, validation rules, and data-quality expectations.

**Identified Gap**

A consistent customer information structure is required to reduce incomplete records and improve the reliability of customer data across downstream processes.

**Potential Root Cause Hypothesis**

- Customer information requirements may not be formally standardized.
- Different users may collect different levels of customer detail.
- Mandatory and optional fields may not be consistently defined.

**Potential Business Impact**

- Incomplete customer profiles.
- Repeated requests for customer information.
- Difficulty contacting customers.
- Reduced reliability of customer-related reporting.
- Additional administrative effort.

**Recommendation**

Define a customer profile data standard covering:

- Customer ID.
- Customer type or role.
- Full name or organization name.
- Primary contact number.
- Email address, where available.
- Preferred communication channel.
- Preferred language, where required.
- Customer location, where relevant.
- Profile status.
- Information source.
- Created date and last updated date.
- Assigned responsible user.

Apply field-level validation and distinguish mandatory, optional, and conditionally mandatory attributes.

**Closure Criteria**

- Customer profile field catalogue approved.
- Mandatory and optional attributes defined.
- Validation rules documented.
- Data-quality criteria established.
- Functional and data requirements identified.

**Traceability**

PC-PA-009, PC-PA-032, PC-PA-045.

---

### 7.2 GAP-018 – Unique Customer Identity and Duplicate Customer Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-018 |
| Process Group | PG-003 |
| Process IDs | PR-009, PR-010 |
| Gap Category | Data and Information |
| Gap Type | Missing Capability / Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference model describes customer profile creation and maintenance but does not establish a complete duplicate detection and resolution mechanism.

**To-Be Expectation**

The To-Be design proposes a unique customer identity and controlled duplicate identification process.

**Identified Gap**

A reliable approach is needed to identify existing customer profiles and prevent the unnecessary creation of duplicate records.

**Potential Root Cause Hypothesis**

- Customer search may not follow a consistent procedure.
- Matching rules may not be defined.
- Similar customer names and contact details may not be compared systematically.

**Potential Business Impact**

- Multiple records for the same customer.
- Fragmented customer interaction history.
- Duplicate follow-ups.
- Inconsistent customer reporting.
- Confusion during assignment and communication.

**Recommendation**

Introduce:

1. System-generated unique Customer ID.
2. Search-before-create functionality.
3. Duplicate detection using relevant matching attributes.
4. Possible duplicate alerts.
5. Controlled duplicate review.
6. Authorized merge or consolidation.
7. Preservation of enquiry, lead, opportunity, and interaction references during consolidation.

The system should not automatically merge customer records based only on similar names or contact details.

**Closure Criteria**

- Unique Customer ID defined.
- Matching attributes documented.
- Duplicate review workflow specified.
- Merge permissions and audit requirements defined.
- Duplicate detection test scenarios prepared.

**Traceability**

PC-PA-009, PC-PA-032, PC-PA-045.

---

### 7.3 GAP-019 – Structured Customer Role and Classification Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-019 |
| Process Group | PG-003 |
| Process IDs | PR-009, PR-010 |
| Gap Category | Data and Information / Process |
| Gap Type | Enhancement |
| Preliminary Impact | 2 – Moderate |
| Preliminary Priority | P3 – Medium |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference process supports customer interactions related to property buying and renting. The classification structure for different customer roles requires further definition.

**To-Be Expectation**

The To-Be design proposes distinguishing relevant customer roles, including:

- Buyer.
- Tenant.
- Prospective buyer.
- Prospective tenant.
- Other relevant customer categories, if approved.

A customer may hold more than one role over time.

**Identified Gap**

A consistent classification model is needed to distinguish customer roles without creating separate identity records for the same individual.

**Potential Root Cause Hypothesis**

- Customer classification may be informal.
- Buyer and tenant requirements may be stored together without clear role context.
- Role changes may not be represented consistently.

**Potential Business Impact**

- Difficulty filtering customers by relevant business activity.
- Inaccurate customer segmentation.
- Confusion between buying and rental requirements.
- Reduced usefulness of management reports.

**Recommendation**

Introduce customer-role relationships that support:

- Customer ID.
- Role type.
- Role status.
- Effective date.
- Relevant requirement references.
- Role-specific history.

Do not treat a customer's role as permanently fixed. A person may be a buyer, tenant, or both depending on their current activities.

**Closure Criteria**

- Customer role catalogue defined.
- Multiple-role scenarios addressed.
- Role creation and update rules documented.
- Reporting implications identified.
- Customer role test scenarios prepared.

**Traceability**

PC-PA-032, PC-PA-045, and PC-PA-031.

---

### 7.4 GAP-020 – Structured Customer Property Requirement Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-020 |
| Process Group | PG-003 |
| Process IDs | PR-011 |
| Gap Category | Data and Information / Process |
| Gap Type | Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference process includes capturing customer property requirements during customer interactions. A structured and reusable requirement model requires further definition.

**To-Be Expectation**

The To-Be design proposes maintaining customer requirements in structured records that can support property search, matching, and opportunity management.

**Identified Gap**

Free-form or inconsistent requirement capture may not adequately support reliable filtering, matching, comparison, and updates.

**Potential Root Cause Hypothesis**

- Customer requirements may be recorded in different formats.
- Buying and rental requirements may not be sufficiently distinguished.
- Requirement attributes may not be consistently defined.

**Potential Business Impact**

- Difficulty identifying suitable properties.
- Repeated clarification with customers.
- Incorrect or incomplete property recommendations.
- Reduced efficiency in property matching.
- Conflicting requirements across customer interactions.

**Recommendation**

Introduce a structured customer requirement record with relevant attributes, such as:

**Common attributes**

- Requirement ID.
- Customer ID.
- Requirement purpose.
- Preferred location or locality.
- Property type.
- Preferred configuration.
- Budget range.
- Required possession or availability period.
- Requirement priority.
- Requirement status.
- Created and updated dates.

**Purchase-specific attributes**

- Preferred purchase budget.
- Financing preference, if voluntarily provided and relevant.
- Purchase timeline.
- Other approved buying criteria.

**Rental-specific attributes**

- Monthly rent range.
- Deposit preference, where applicable.
- Expected rental duration.
- Move-in timeline.
- Other approved rental criteria.

The system should allow multiple requirement records for one customer where separate property searches or opportunities exist.

**Closure Criteria**

- Requirement data model documented.
- Buyer and tenant requirement attributes distinguished.
- Mandatory and optional fields defined.
- Requirement update and status rules established.
- Integration with property search and matching documented.

**Traceability**

PC-PA-032, PC-PA-037, PC-PA-045, and PC-PA-050.

---

### 7.5 GAP-021 – Customer Requirement History and Version Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-021 |
| Process Group | PG-003 |
| Process IDs | PR-011, PR-012 |
| Gap Category | Data and Information / Control and Governance |
| Gap Type | Enhancement |
| Preliminary Impact | 2 – Moderate |
| Preliminary Priority | P3 – Medium |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference process allows customer requirements to be collected and updated as engagement progresses. A structured method for retaining previous requirements and changes requires further definition.

**To-Be Expectation**

The To-Be design proposes maintaining requirement history so that changes to budget, location, property type, or timeline can be understood.

**Identified Gap**

A requirement update may overwrite previously recorded preferences without preserving sufficient historical context.

**Potential Root Cause Hypothesis**

- Requirement changes may be recorded as updates to a single profile.
- There may be no distinction between a new requirement and a modification to an existing one.
- Previous requirement versions may not be retained.

**Potential Business Impact**

- Loss of historical customer preferences.
- Difficulty understanding why earlier property recommendations were made.
- Confusion when multiple property searches are active.
- Reduced traceability of requirement changes.

**Recommendation**

Introduce controlled requirement history supporting:

- Requirement ID.
- Version number or revision history.
- Previous and updated values.
- Change date and time.
- Updated-by user.
- Change reason, where provided.
- Requirement status.
- Related enquiry or opportunity, where applicable.

The design should distinguish a changed requirement from a genuinely new property requirement.

**Closure Criteria**

- Requirement update and versioning rules defined.
- History attributes documented.
- Requirement-to-enquiry and requirement-to-opportunity relationships clarified.
- Audit and access rules specified.
- Change-history test scenarios prepared.

**Traceability**

PC-PA-032, PC-PA-034, PC-PA-037, and PC-PA-045.

---

### 7.6 GAP-022 – Customer Profile Lifecycle and Status Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-022 |
| Process Group | PG-003 |
| Process IDs | PR-010, PR-012 |
| Gap Category | Process |
| Gap Type | Enhancement |
| Preliminary Impact | 2 – Moderate |
| Preliminary Priority | P3 – Medium |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference model describes customer profile creation and ongoing maintenance. Standardized lifecycle stages and transition controls require further definition.

**To-Be Expectation**

The To-Be design proposes a controlled customer profile lifecycle to distinguish new, active, inactive, and archived records.

**Identified Gap**

Without defined customer profile statuses, users may interpret profile conditions differently and may not be able to identify which records are suitable for current operational use.

**Potential Root Cause Hypothesis**

- Customer lifecycle stages may not be formally defined.
- Profile status and enquiry or opportunity status may be treated as interchangeable.
- Inactive customer information may not have a clear maintenance policy.

**Potential Business Impact**

- Confusion when identifying active customers.
- Difficulty managing inactive or outdated profiles.
- Inconsistent reporting.
- Unclear treatment of customers with no current opportunity but a valid historical relationship.

**Recommendation**

Define a customer profile lifecycle with proposed statuses such as:

- Draft.
- Active.
- Inactive.
- Archived.

The final status catalogue should be validated.

Define transition rules for:

- Customer profile creation.
- Profile activation.
- Inactivity.
- Reactivation.
- Archival.

Customer profile status must remain separate from enquiry, lead, opportunity, and requirement statuses.

A customer may remain active even when a particular enquiry or opportunity has been closed.

**Closure Criteria**

- Customer lifecycle statuses approved.
- Status-transition rules documented.
- Permissions for status changes defined.
- Relationship with enquiry and opportunity statuses clarified.
- Lifecycle scenarios included in testing.

**Traceability**

PC-PA-032, PC-PA-034, and PC-PA-045.

---

### 7.7 GAP-023 – Customer Communication Preferences and Contact History

| Attribute | Details |
|---|---|
| Gap ID | GAP-023 |
| Process Group | PG-003 |
| Process IDs | PR-009, PR-012 |
| Gap Category | Customer Experience / Control and Governance |
| Gap Type | Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference process includes customer communication as part of ongoing interactions. A complete structure for communication preferences and customer contact history requires further definition.

**To-Be Expectation**

The To-Be design proposes maintaining communication preferences and relevant customer interaction information.

**Identified Gap**

Customer contact details and communication preferences need to be maintained separately from individual follow-up activities to provide a consistent communication reference.

**Potential Root Cause Hypothesis**

- Communication preferences may be captured informally.
- Customer contact details may be updated without clear source information.
- Interaction history may be fragmented across operational activities.

**Potential Business Impact**

- Repeated clarification of customer communication preferences.
- Communication through unsuitable channels.
- Fragmented customer interaction history.
- Difficulty understanding previous customer interactions.

**Recommendation**

Introduce customer communication preference attributes covering:

- Preferred communication channel.
- Preferred contact time, where provided.
- Preferred language, where required.
- Communication purpose.
- Consent or restriction status, where applicable.
- Preference source.
- Last updated date.

Ensure that communication history is linked to the relevant customer and, where applicable, the enquiry, lead, opportunity, or follow-up.

Do not duplicate the complete follow-up activity management mechanism within Customer Management. Follow-up scheduling, execution, and outcome tracking remain under PG-007.

**Closure Criteria**

- Customer communication preferences defined.
- Contact history requirements documented.
- Communication restrictions incorporated into relevant workflows.
- PG-007 integration documented.
- Access and retention requirements established.

**Traceability**

PC-PA-032, PC-PA-036, PC-PA-045, and PC-PA-049.

---

### 7.8 GAP-024 – Customer Information Change History and Source Traceability

| Attribute | Details |
|---|---|
| Gap ID | GAP-024 |
| Process Group | PG-003 |
| Process IDs | PR-010, PR-012 |
| Gap Category | Control and Governance |
| Gap Type | Enhancement |
| Preliminary Impact | 2 – Moderate |
| Preliminary Priority | P3 – Medium |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference process includes maintaining customer information. The detailed requirements for recording changes, update sources, and historical values require further definition.

**To-Be Expectation**

The To-Be design proposes controlled customer profile maintenance and traceability of relevant information changes.

**Identified Gap**

A consistent change-history mechanism is needed to understand who changed customer information, when it changed, and what source informed the update.

**Potential Root Cause Hypothesis**

- Customer profile updates may not have standardized audit requirements.
- Information sources may not be consistently recorded.
- Previous values may not be retained for important changes.

**Potential Business Impact**

- Difficulty resolving conflicting information.
- Reduced accountability.
- Limited ability to investigate incorrect customer details.
- Reduced confidence in customer data.

**Recommendation**

Maintain a customer profile change history containing:

- Customer ID.
- Attribute changed.
- Previous value, where appropriate.
- Updated value.
- Change date and time.
- Updated-by user.
- Change source or reason.
- Supporting reference, where applicable.

Apply suitable access restrictions to sensitive personal information and historical records.

**Closure Criteria**

- Customer audit scope defined.
- Required history attributes documented.
- Access permissions specified.
- Update source and reason rules established.
- Audit scenarios included in testing.

**Traceability**

PC-PA-032, PC-PA-042, and PC-PA-045.

---

### 7.9 GAP-025 – Customer-to-Enquiry, Lead, and Opportunity Relationship Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-025 |
| Process Group | PG-003 |
| Process IDs | PR-010, PR-011, PR-012 |
| Gap Category | Integration and Dependency / Data and Information |
| Gap Type | Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference process maintains customer information used during enquiry and lead-related activities. A complete relationship structure between customers and downstream business records requires further definition.

**To-Be Expectation**

The To-Be design proposes maintaining customer relationships with multiple enquiries, leads, opportunities, and related activities.

The design recognizes that:

- One customer may submit multiple enquiries.
- One customer may have multiple property requirements.
- A customer may have multiple opportunities over time.
- An enquiry may progress into a lead and a specific opportunity.
- Historical relationships should remain traceable.

**Identified Gap**

Customer records need a consistent relationship model that supports multiple business engagements without duplicating the customer identity or overwriting previous engagement information.

**Potential Root Cause Hypothesis**

- Customer and enquiry information may be maintained as a single combined record.
- The relationship between customer identity and business engagement may not be clearly defined.
- Historical customer engagements may not be consistently retained.

**Potential Business Impact**

- Fragmented customer engagement history.
- Difficulty distinguishing separate property requirements.
- Incorrect association of enquiries or opportunities.
- Inconsistent customer reporting.
- Reduced visibility of customer engagement over time.

**Recommendation**

Define explicit relationships between:

- Customer.
- Customer requirement.
- Enquiry.
- Lead.
- Opportunity.
- Follow-up activity.
- Site visit.

The customer profile should act as the central identity reference. Enquiries, leads, opportunities, and requirements should remain separate business records with their own identifiers, statuses, and lifecycle rules.

**Closure Criteria**

- Relationship model documented.
- One-to-many and applicable many-to-many relationships defined.
- Historical relationships preserved.
- Customer and enquiry ownership rules clarified.
- Integration requirements documented across PG-003, PG-004, and PG-005.

**Traceability**

PC-PA-032, PC-PA-033, PC-PA-034, PC-PA-045, PC-PA-046, and PC-PA-047.

---

### 7.10 GAP-026 – Shared Identity Across Customer and Owner Roles

| Attribute | Details |
|---|---|
| Gap ID | GAP-026 |
| Process Group | PG-003 |
| Process IDs | PR-009, PR-010 |
| Gap Category | Data and Information / Integration and Dependency |
| Gap Type | Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

Customer and owner management are represented as separate process groups. The AS-IS reference model does not establish a complete common identity model across both processes.

**To-Be Expectation**

The To-Be design proposes reusable identity information with separate role-specific relationships.

For example, an individual may:

- Own a property listed with the consultancy.
- Enquire about purchasing another property.
- Seek rental accommodation.
- Act as a representative for another owner.

**Identified Gap**

A consistent cross-process identity model is required to reduce duplicate person records while preserving distinct customer and owner roles.

**Potential Root Cause Hypothesis**

- Customer and owner profiles may be created independently.
- Shared identity rules may not be formally established.
- Role-specific information may be stored without a common identity reference.

**Potential Business Impact**

- Duplicate records for the same individual.
- Fragmented interaction history.
- Conflicting contact information.
- Inconsistent customer and owner reporting.
- Unclear access boundaries across roles.

**Recommendation**

Evaluate a shared Party or Person identity model.

The proposed structure should distinguish:

1. Core identity information.
2. Customer role and customer-specific information.
3. Owner role and owner-specific information.
4. Representative role and authorization information.
5. Related enquiries, opportunities, and property relationships.

The same person should be represented through a reusable identity where appropriate, while each business role retains its own status, relationship, history, and access rules.

**Closure Criteria**

- Shared identity model documented.
- Customer and owner role boundaries defined.
- Cross-process duplicate handling rules established.
- Role-specific access controls defined.
- Integration requirements documented.

**Traceability**

PC-PA-031, PC-PA-032, PC-PA-045, PC-PA-044, and PC-PA-059.

**Relationship with GAP-016**

GAP-016 was identified in the PG-002 assessment from the owner-management perspective. GAP-026 assesses the same broader identity requirement from the customer-management perspective.

These should be treated as one cross-process solution capability during consolidated gap review, not implemented as two independent identity mechanisms.

---

## 8. Consolidated Gap Summary

### 8.1 Gap Register Summary

| Gap ID | Gap Title | Category | Impact | Priority |
|---|---|---|---|---|
| GAP-017 | Standardized Customer Information Capture | Data and Information | High | P2 |
| GAP-018 | Unique Customer Identity and Duplicate Customer Management | Data and Information | High | P2 |
| GAP-019 | Structured Customer Role and Classification Management | Data / Process | Moderate | P3 |
| GAP-020 | Structured Customer Property Requirement Management | Data / Process | High | P2 |
| GAP-021 | Customer Requirement History and Version Management | Data / Governance | Moderate | P3 |
| GAP-022 | Customer Profile Lifecycle and Status Management | Process | Moderate | P3 |
| GAP-023 | Customer Communication Preferences and Contact History | Customer Experience / Governance | High | P2 |
| GAP-024 | Customer Information Change History and Source Traceability | Control and Governance | Moderate | P3 |
| GAP-025 | Customer-to-Enquiry, Lead, and Opportunity Relationship Management | Integration / Data | High | P2 |
| GAP-026 | Shared Identity Across Customer and Owner Roles | Data / Integration | High | P2 |

### 8.2 Priority Distribution

| Priority | Number of Gaps |
|---|---:|
| P1 – Critical | 0 |
| P2 – High | 6 |
| P3 – Medium | 4 |
| P4 – Low | 0 |
| **Total** | **10** |

### 8.3 Category Distribution

| Gap Category | Related Gaps |
|---|---|
| Data and Information | GAP-017, GAP-018, GAP-020, GAP-021, GAP-025, GAP-026 |
| Process | GAP-019, GAP-020, GAP-022 |
| Control and Governance | GAP-021, GAP-023, GAP-024 |
| Customer Experience | GAP-023 |
| Integration and Dependency | GAP-025, GAP-026 |

Some gaps affect multiple categories.

## 9. Root Cause Analysis

The following root causes are hypotheses derived from the comparison and require validation.

| Root Cause ID | Potential Root Cause | Related Gaps |
|---|---|---|
| PG003-RCA-001 | Customer information standards may not be sufficiently defined | GAP-017 |
| PG003-RCA-002 | Customer identity and duplicate handling rules may be incomplete | GAP-018, GAP-026 |
| PG003-RCA-003 | Customer roles and property requirements may not be consistently structured | GAP-019, GAP-020, GAP-021 |
| PG003-RCA-004 | Customer profile lifecycle and maintenance controls may require formalization | GAP-022, GAP-024 |
| PG003-RCA-005 | Communication preferences and contact history may not be managed through a consistent framework | GAP-023 |
| PG003-RCA-006 | Customer identity may not be sufficiently linked with downstream business engagement records | GAP-025 |

### 9.1 Root Cause Themes

**Data Governance**

Customer identity, profile completeness, and duplicate handling need standardized rules.

**Requirement Management**

Buying and rental requirements should be represented as structured records that can evolve without losing historical context.

**Lifecycle Management**

Customer profile status must remain distinct from individual enquiry, lead, opportunity, and requirement statuses.

**Cross-Process Integration**

Customer identity should remain consistent across owner, enquiry, lead, opportunity, follow-up, and site visit activities.

## 10. Business Impact Assessment

| Impact Area | Potential Consequence | Related Gaps |
|---|---|---|
| Customer Data Quality | Incomplete or inconsistent customer profiles | GAP-017 |
| Identity Management | Duplicate customer records | GAP-018, GAP-026 |
| Customer Classification | Difficulty distinguishing buyer and tenant roles | GAP-019 |
| Property Matching | Incomplete or inconsistent property requirements | GAP-020, GAP-021 |
| Customer Lifecycle | Unclear treatment of inactive customers | GAP-022 |
| Communication | Inconsistent contact preferences and history | GAP-023 |
| Auditability | Limited traceability of customer information changes | GAP-024 |
| Engagement Management | Fragmented enquiry and opportunity history | GAP-025 |
| Reporting | Inconsistent customer counts and engagement information | GAP-017, GAP-018, GAP-019, GAP-025 |

These are potential impacts and should be assessed against validated business scenarios.

## 11. Recommended Improvement Roadmap

### 11.1 Priority 1 – Establish Customer Data and Identity Foundations

**Related Gaps:** GAP-017, GAP-018

Recommended activities:

- Define customer profile attributes.
- Establish unique Customer IDs.
- Define duplicate detection rules.
- Establish mandatory and optional information requirements.
- Define data-quality controls.

Expected outcome: reliable customer identity and profile information.

### 11.2 Priority 2 – Establish Structured Customer Requirements

**Related Gaps:** GAP-019, GAP-020, GAP-021

Recommended activities:

- Define customer role classification.
- Separate buyer and tenant requirement attributes.
- Introduce structured customer requirement records.
- Support multiple requirements per customer.
- Preserve requirement history and changes.

Expected outcome: consistent customer requirements that can support property matching and opportunity management.

### 11.3 Priority 3 – Strengthen Customer Engagement and Communication

**Related Gaps:** GAP-023, GAP-025

Recommended activities:

- Define communication preferences.
- Establish contact history requirements.
- Link customer records with enquiries and opportunities.
- Preserve historical customer engagement relationships.
- Align follow-up and site visit integrations.

Expected outcome: better visibility of customer interactions and more consistent engagement.

### 11.4 Priority 4 – Strengthen Lifecycle and Governance Controls

**Related Gaps:** GAP-022, GAP-024, GAP-026

Recommended activities:

- Define customer lifecycle statuses.
- Establish information change history.
- Define shared identity across customer and owner roles.
- Establish role-specific data access.
- Align customer and owner information governance.

Expected outcome: stronger information governance and cross-process consistency.

The roadmap is proposed sequencing, not an approved implementation commitment.

## 12. Cross-Process Dependencies

| Related Process Group | Dependency | Relevant Gaps |
|---|---|---|
| PG-001 – Property Acquisition and Management | Customer requirements must be compared with available property information | GAP-020 |
| PG-002 – Property Owner and Seller Management | Shared identity may be required when a customer is also an owner | GAP-026 |
| PG-004 – Enquiry Management | Enquiries must be associated with the correct customer identity | GAP-025 |
| PG-005 – Lead and Opportunity Management | Customer requirements and identity must remain linked to qualified opportunities | GAP-020, GAP-025 |
| PG-006 – Agent Assignment and Coordination | Assigned agents need access to relevant customer information | GAP-017, GAP-023 |
| PG-007 – Follow-up Management | Communication preferences and customer engagement history must support follow-up activities | GAP-023 |
| PG-008 – Property Search and Matching | Structured requirements are required for property filtering and matching | GAP-020, GAP-021 |
| PG-009 – Site Visit Management | Customer and requirement references must be associated with relevant site visits | GAP-025 |
| PG-013 – User and Access Administration | Customer information and history require appropriate access controls | GAP-024, GAP-026 |

## 13. Requirement Implications

Formal requirement IDs will be assigned during Requirements Analysis after the business rules and process requirements have been consolidated.

| Requirement Area | Potential Requirement |
|---|---|
| Customer Profile Management | The system should allow authorized users to create and maintain structured customer profiles |
| Customer Identification | The system should assign a unique identifier to each customer |
| Duplicate Detection | The system should identify possible duplicate customer records |
| Customer Classification | The system should support multiple customer roles where applicable |
| Requirement Management | The system should maintain structured property requirements linked to customers |
| Requirement History | The system should preserve relevant changes to customer property requirements |
| Lifecycle Management | The system should support controlled customer profile statuses |
| Communication Preferences | The system should maintain customer communication preferences and restrictions |
| Change History | The system should retain relevant customer profile change history |
| Engagement Relationships | The system should link customers with multiple enquiries, leads, opportunities, and activities |
| Shared Identity | The system should support reusable identity information across owner and customer roles |
| Access Control | The system should restrict customer information according to authorized user roles |

## 14. Validation Questions

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG003-OQ-001 | What information is mandatory when creating a customer profile? | GAP-017 |
| PG003-OQ-002 | Should the system support both individual and organization customer profiles? | GAP-017 |
| PG003-OQ-003 | Which attributes should be used to identify possible duplicate customers? | GAP-018 |
| PG003-OQ-004 | Can a customer act as both a buyer and tenant? | GAP-019 |
| PG003-OQ-005 | Which customer classifications are required for the initial release? | GAP-019 |
| PG003-OQ-006 | Which property requirement attributes are mandatory for buyers? | GAP-020 |
| PG003-OQ-007 | Which property requirement attributes are mandatory for tenants? | GAP-020 |
| PG003-OQ-008 | Should a customer be allowed to maintain multiple active property requirements? | GAP-020 |
| PG003-OQ-009 | Should requirement changes overwrite previous values or create a new requirement version? | GAP-021 |
| PG003-OQ-010 | Which customer profile statuses are required? | GAP-022 |
| PG003-OQ-011 | Which communication channels should be supported? | GAP-023 |
| PG003-OQ-012 | What customer contact and interaction history should be retained? | GAP-023 |
| PG003-OQ-013 | Which customer profile changes must be recorded in the audit history? | GAP-024 |
| PG003-OQ-014 | Can one customer have multiple enquiries and opportunities at the same time? | GAP-025 |
| PG003-OQ-015 | Should a customer and owner share one identity record when they are the same individual? | GAP-026 |
| PG003-OQ-016 | Which customer information should be accessible to agents, coordinators, managers, and administrators? | GAP-024, GAP-026 |

## 15. Assumptions

| Assumption ID | Description | Status |
|---|---|---|
| PG003-ASM-001 | The consultancy maintains customer information for prospective property buyers and tenants | To Be Validated |
| PG003-ASM-002 | A customer may have multiple property requirements | To Be Validated |
| PG003-ASM-003 | A customer may submit multiple enquiries over time | To Be Validated |
| PG003-ASM-004 | A customer may participate as both a buyer and tenant | To Be Validated |
| PG003-ASM-005 | Customer requirements should be maintained separately from the customer identity profile | Proposed Design Principle |
| PG003-ASM-006 | Customer communication preferences should be available to authorized users | To Be Validated |
| PG003-ASM-007 | A person may participate as both a customer and property owner | To Be Validated |
| PG003-ASM-008 | Customer information may be updated by authorized internal users | To Be Validated |

## 16. Constraints

| Constraint ID | Description |
|---|---|
| PG003-CON-001 | Customer identity must remain distinct from individual enquiry and opportunity records |
| PG003-CON-002 | Customer property requirements must be maintained separately from the core customer profile |
| PG003-CON-003 | Customer information access must follow approved security and access policies |
| PG003-CON-004 | Sensitive personal and financial information must be handled according to applicable privacy requirements |
| PG003-CON-005 | Customer role classification must not create unnecessary duplicate identity records |
| PG003-CON-006 | The initial solution should not assume advanced AI-based customer profiling or recommendations |

## 17. Risks and Considerations

| Risk ID | Risk Description | Potential Impact | Mitigation |
|---|---|---|---|
| PG003-RSK-001 | Customer profiles may be created without sufficient information | Incomplete customer records | Define mandatory fields and validation rules |
| PG003-RSK-002 | Duplicate detection may incorrectly identify different people as the same customer | Incorrect record consolidation | Require authorized review before merging |
| PG003-RSK-003 | Buyer and tenant requirements may not be adequately distinguished | Incorrect property recommendations | Define separate requirement attributes |
| PG003-RSK-004 | Requirement updates may overwrite important historical information | Loss of requirement history | Introduce versioning and change history |
| PG003-RSK-005 | Customer communication preferences may not be applied consistently | Poor customer experience | Integrate communication controls with follow-up workflows |
| PG003-RSK-006 | Customer relationships may be duplicated across enquiries and opportunities | Fragmented engagement history | Establish a central customer identity and relationship model |
| PG003-RSK-007 | Shared identity may expose information across business roles | Privacy and access-control concerns | Apply role-based and record-level access controls |

## 18. Gap Closure Criteria

The PG-003 gap assessment should be considered ready for closure when:

1. All ten candidate gaps have been reviewed.
2. Customer information requirements have been validated.
3. Customer identity and duplicate handling rules have been agreed.
4. Buyer and tenant requirement scenarios have been reviewed.
5. Customer profile and requirement lifecycle rules have been clarified.
6. Customer communication and contact history requirements have been validated.
7. Customer-to-enquiry and opportunity relationships have been confirmed.
8. Shared identity requirements have been aligned with PG-002.
9. Confirmed gaps have been reflected in the consolidated gap register.
10. Requirement implications have been transferred into Requirements Analysis.
11. Remaining open questions and unresolved decisions have assigned ownership.

## 19. Conclusion

The PG-003 assessment identifies ten candidate gaps relating to customer information capture, identity management, customer classification, property requirement management, requirement history, profile lifecycle, communication preferences, change traceability, engagement relationships, and shared identity.

The most important improvement areas are establishing a reliable customer identity, maintaining structured buyer and tenant requirements, and ensuring that customer engagement information remains connected across enquiries, leads, opportunities, follow-ups, and site visits.

Customer Management should function as the central customer identity and profile capability. It should not absorb the independent lifecycle responsibilities of enquiry, lead, opportunity, or follow-up management.

The assessment also identifies an important cross-process dependency with PG-002. A consistent identity approach is needed where the same individual participates as both a customer and a property owner.

The final gap status, priority, and implementation requirements must be confirmed through stakeholder validation and solution analysis.

## 20. Review and Approval

| Role | Responsibility | Name | Status |
|---|---|---|---|
| Business Analyst | Prepare and maintain gap assessment | Rushikesh Gaikwad | Prepared |
| Business Owner/Sponsor | Validate business relevance and priority | To Be Confirmed | Pending |
| Sales Manager | Review customer-management requirements | To Be Confirmed | Pending |
| Operations Representative | Validate customer-management scenarios | To Be Confirmed | Pending |
| Project/Delivery Lead | Review solution and delivery implications | To Be Confirmed | Pending |

**Document Status:** Draft – For Analysis and Validation

**Approval Status:** Pending Stakeholder Validation

---

## 21. Next Activity

Proceed with:

**PC-PA-061 – PG-004 Enquiry Management Gap Analysis**

Proposed file name:

`06-PG-004-Enquiry-Management-Gap-Analysis.md`

This assessment will examine enquiry capture, source tracking, classification, prioritization, assignment, status management, duplicate enquiries, and conversion into qualified leads.
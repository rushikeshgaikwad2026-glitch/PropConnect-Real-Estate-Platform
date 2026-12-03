# PG-002 – Property Owner and Seller Management Gap Analysis

## Document Control

| Field | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | PG-002 – Property Owner and Seller Management Gap Analysis |
| Document ID | PC-PA-059 |
| Document Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Process Group | PG-002 – Property Owner and Seller Management |
| Process IDs | PR-005 to PR-008 |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Creation Date | 28 December 2026 |
| Review Status | Pending Review |
| Approval Status | Pending Stakeholder Validation |

---

## 1. Purpose

The purpose of this document is to identify and assess potential gaps between the proposed current-state reference model and the designed future-state process for **Property Owner and Seller Management (PG-002)**.

The assessment examines how owner and seller information may be captured, maintained, associated with properties, updated, and made available to authorized internal users.

The analysis aims to:

- Identify missing, incomplete, or insufficiently controlled owner-management capabilities.
- Compare the AS-IS reference process with the proposed To-Be process.
- Assess potential operational, data-quality, governance, and coordination impacts.
- Identify improvement opportunities and potential root causes.
- Establish preliminary priorities for addressing identified gaps.
- Define validation questions and closure criteria.
- Provide inputs for functional requirements, data requirements, business rules, and solution design.

The gaps recorded in this document are candidate gaps requiring validation against the intended business operating model.

## 2. Scope of Gap Analysis

### 2.1 In Scope

This assessment covers:

1. Owner and seller profile creation.
2. Owner information completeness and standardization.
3. Owner identity and duplicate profile management.
4. Owner-to-property relationship management.
5. Owner representative and authorization information.
6. Owner communication preferences and consent.
7. Owner profile lifecycle and status management.
8. Owner information updates and change history.
9. Owner identity reuse when the same person participates in other business roles.
10. Coordination with property, customer, enquiry, follow-up, and transaction processes.

### 2.2 Out of Scope

The following are outside the scope of this process gap assessment:

- Property inventory attributes and property lifecycle controls, except where they depend on owner relationships.
- Legal verification of property ownership or title.
- Legal certification of ownership documents.
- Drafting or execution of legal agreements.
- Financial transactions and payment processing.
- External identity verification services unless separately approved.
- Automated marketing campaigns.
- Advanced AI-based owner profiling.

The platform may record owner-provided information, representative details, authorization references, and supporting evidence metadata. It must not be treated as a substitute for legal due diligence or professional verification.

## 3. Reference Documents

| Reference ID | Document | Purpose |
|---|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework | Defines PG-002 and its process boundaries |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment | Defines suppliers, inputs, outputs, and process interfaces |
| PC-PA-013 | AS-IS Property Owner and Seller Management Process Analysis | AS-IS process reference |
| PC-PA-014 | AS-IS Property Owner and Seller Management BPMN | AS-IS process diagram |
| PC-PA-031 | To-Be Property Owner and Seller Management Process Design | Future-state process reference |
| PC-PA-044 | To-Be Property Owner and Seller Management BPMN | To-Be process diagram |
| PC-PA-056 | Gap Analysis Framework and Assessment Methodology | Gap classification and assessment standards |
| PC-PA-057 | Consolidated Gap Register | Central gap tracking register |
| PC-PA-058 | PG-001 Property Acquisition and Management Gap Analysis | Related property-side gap assessment |

## 4. Process Overview

### 4.1 Process Group Description

PG-002 manages the information and relationships associated with individuals or entities who own, sell, or represent properties listed with the consultancy.

The process is intended to establish a reliable owner profile that can be associated with one or more property records.

An owner profile may contain:

- Individual or organization identification details.
- Contact information.
- Preferred communication channels.
- Ownership or seller relationship information as provided to the consultancy.
- Associated properties.
- Authorized representatives.
- Communication preferences and consent records.
- Profile status and change history.
- Supporting information references.

### 4.2 Process Inventory

| Process ID | Process Name | Primary Purpose |
|---|---|---|
| PR-005 | Owner and Seller Information Capture | Capture owner identity and contact information |
| PR-006 | Owner Profile Verification and Maintenance | Review information for completeness and maintain profile quality |
| PR-007 | Owner-Property Relationship Management | Associate owners and representatives with property records |
| PR-008 | Owner Information Update and Communication Management | Maintain owner details, preferences, and communication information |

### 4.3 Key Process Participants

| Participant | Proposed Responsibility |
|---|---|
| Real Estate Agent | Collects owner information and communicates with owners |
| Operations Coordinator | Supports profile creation, data completeness, and updates |
| Sales Manager | Oversees owner-related operational activities |
| System Administrator | Maintains system configuration and access controls |
| Property Owner/Seller | Provides and updates relevant information |
| Authorized Representative | Communicates on behalf of an owner where appropriately authorized |
| Business Owner/Sponsor | Provides business-level direction and resolves policy decisions |

Participant responsibilities require confirmation during stakeholder validation.

## 5. Gap Assessment Approach

The assessment compares the process capabilities described in PC-PA-013 and PC-PA-014 with the future-state capabilities defined in PC-PA-031 and PC-PA-044.

Each candidate gap is evaluated using:

1. AS-IS capability – what the reference process describes.
2. To-Be expectation – what the future-state process proposes.
3. Identified difference – what capability appears missing or requires improvement.
4. Potential root cause – a hypothesis requiring validation.
5. Business impact – the possible consequence if the gap remains unresolved.
6. Recommendation – the proposed improvement direction.
7. Priority – preliminary assessment based on potential impact and importance.
8. Closure criteria – evidence needed to consider the gap addressed.

### 5.1 Gap Classification

| Category | Description |
|---|---|
| Process | Missing or insufficient process steps and controls |
| People and Responsibility | Unclear ownership, responsibility, or accountability |
| Technology and Automation | Missing system functionality or automation |
| Data and Information | Incomplete, inconsistent, duplicated, or poorly structured data |
| Control and Governance | Missing authorization, consent, audit, or oversight controls |
| Reporting and Performance | Insufficient visibility into process performance |
| Integration and Dependency | Weak coordination between related processes |
| Customer Experience | Potentially inconsistent owner communication or information handling |

### 5.2 Priority Definitions

| Priority | Meaning |
|---|---|
| P1 – Critical | Significant business or control exposure requiring immediate attention |
| P2 – High | Important capability affecting process reliability or operational effectiveness |
| P3 – Medium | Meaningful improvement that can be planned after higher-priority gaps |
| P4 – Low | Lower-impact enhancement or optimization |

Priorities are preliminary and should be reassessed after business validation and solution feasibility review.

---

## 6. AS-IS vs To-Be Comparison

| Assessment Area | AS-IS Reference Model | To-Be Design Expectation | Potential Gap |
|---|---|---|---|
| Owner information capture | Owner details are captured as part of the owner-management workflow | Standardized owner profile with defined mandatory and optional attributes | Need for consistent field definitions and validation |
| Owner identity | Owner information is recorded for operational use | Unique owner identity with duplicate detection | Need for reliable identification and duplicate handling |
| Owner-property relationship | Owner information is associated with property-related activities | Structured relationship supporting multiple properties and multiple owners or representatives | Need for flexible relationship management |
| Representative management | Representative details may be captured during owner interactions | Explicit representative records and relationship details | Need for structured representation and authorization metadata |
| Communication preferences | Communication information is maintained during owner interactions | Explicit communication preferences and consent records | Need for controlled preference and consent management |
| Owner profile lifecycle | Owner information is maintained during operational activities | Defined owner profile statuses and lifecycle transitions | Need for standardized lifecycle control |
| Information changes | Owner information may be updated when changes are communicated | Change history and source traceability | Need for auditable update history |
| Cross-role identity | Owner details may overlap with customer information | Reusable identity with separate business-role relationships | Need to prevent unnecessary duplicate identities while preserving role-specific information |

---

## 7. Detailed Gap Register

The following candidate gaps continue the identifiers used in the consolidated gap register.

### 7.1 GAP-009 – Standardized Owner and Seller Information Capture

| Attribute | Details |
|---|---|
| Gap ID | GAP-009 |
| Process Group | PG-002 |
| Process IDs | PR-005, PR-006 |
| Gap Category | Data and Information |
| Gap Type | Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference process includes capturing owner and seller information during the owner-management lifecycle. However, the information structure and field-level standards require further definition.

**To-Be Expectation**

The To-Be process proposes a standardized owner profile with defined attributes, validation rules, and data-quality expectations.

The profile should distinguish mandatory information from optional information and support individual as well as organization-level owner records where applicable.

**Identified Gap**

A formally defined and consistently enforced owner information structure is required to ensure that profiles contain sufficient, meaningful, and consistently formatted information.

**Potential Root Cause Hypothesis**

- Owner information requirements may not be formally standardized.
- Different users may collect information according to individual working practices.
- Field-level validation rules may not be consistently defined.

**Potential Business Impact**

- Incomplete owner profiles.
- Difficulty contacting owners.
- Repeated requests for information.
- Reduced reliability of property-owner associations.
- Additional administrative effort.

**Recommendation**

Define an owner profile data standard covering:

- Owner type: individual or organization.
- Owner display name.
- Primary contact person, where applicable.
- Primary contact number.
- Email address, where available.
- Preferred communication channel.
- Address or location information, where required.
- Profile status.
- Information source.
- Date of last update.
- Responsible internal user.

Apply field-level validation and distinguish mandatory, conditionally mandatory, and optional attributes.

**Closure Criteria**

- Approved owner profile field catalogue.
- Mandatory and optional fields defined.
- Validation rules documented.
- Data-quality acceptance criteria established.
- Corresponding functional and data requirements documented.

**Traceability**

PC-PA-013, PC-PA-031, PC-PA-044.

---

### 7.2 GAP-010 – Unique Owner Identity and Duplicate Profile Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-010 |
| Process Group | PG-002 |
| Process IDs | PR-005, PR-006 |
| Gap Category | Data and Information |
| Gap Type | Missing Capability / Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference model describes owner profile creation and maintenance. It does not establish a complete system-level duplicate detection and resolution approach.

**To-Be Expectation**

The To-Be design proposes a unique owner identity and duplicate identification controls.

The system should help users identify possible duplicate profiles before creating a new owner record.

**Identified Gap**

A consistent method is required to identify owners who may already exist in the system and prevent unnecessary duplicate profiles.

**Potential Root Cause Hypothesis**

- No defined owner identity matching standard.
- Similar owner names or contact details may not be systematically compared.
- Existing owner records may be searched inconsistently.

**Potential Business Impact**

- Multiple profiles for the same owner.
- Fragmented contact history.
- Conflicting owner information.
- Incorrect owner-property associations.
- Inconsistent reporting and communication.

**Recommendation**

Introduce:

1. A system-generated unique Owner ID.
2. Search-before-create functionality.
3. Duplicate detection using relevant matching attributes.
4. Possible duplicate alerts.
5. Controlled duplicate review.
6. Authorized merge or consolidation where appropriate.
7. Preservation of historical relationships and references during consolidation.

Duplicate detection should not rely on name matching alone. Similar names must not automatically result in records being merged.

**Closure Criteria**

- Unique Owner ID defined.
- Duplicate matching criteria documented.
- Duplicate review workflow specified.
- Merge permissions and audit requirements defined.
- Test scenarios cover exact and possible duplicates.

**Traceability**

PC-PA-013, PC-PA-031, PC-PA-044.

---

### 7.3 GAP-011 – Structured Owner-to-Property Relationship Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-011 |
| Process Group | PG-002 |
| Process IDs | PR-007 |
| Gap Category | Process / Data and Information |
| Gap Type | Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS process connects owner information with property-related activities. The relationship structure requires clearer definition for situations involving multiple properties, multiple owners, and representatives.

**To-Be Expectation**

The To-Be design proposes a structured relationship model that supports:

- One owner associated with multiple properties.
- Multiple owners associated with one property.
- An owner associated with a property through a defined relationship.
- Authorized representatives associated with an owner or property context.
- Effective relationship status and history.

**Identified Gap**

A simple owner-to-property association may not adequately represent more complex ownership and representation relationships.

**Potential Root Cause Hypothesis**

- Owner and property information may be treated as a single combined record.
- Relationship types may not be explicitly defined.
- Multiple-owner and representative scenarios may not be consistently represented.

**Potential Business Impact**

- Incorrect owner attribution.
- Difficulty identifying the relevant contact for a property.
- Confusion when several owners or representatives are involved.
- Inaccurate property-related communication.
- Difficulty maintaining relationship history.

**Recommendation**

Introduce a structured Owner-Property Relationship record containing:

- Relationship ID.
- Owner ID.
- Property ID.
- Relationship type.
- Primary contact indicator, where applicable.
- Relationship status.
- Effective start date.
- Effective end date, where applicable.
- Information source.
- Created by and updated by.
- Relevant supporting reference.

The design should distinguish an operational relationship recorded by the consultancy from legally verified ownership.

**Closure Criteria**

- Relationship entity and attributes defined.
- Supported relationship types documented.
- Multiple-owner and multiple-property scenarios addressed.
- Relationship creation, modification, and termination rules defined.
- Property and owner process integration documented.

**Traceability**

PC-PA-030, PC-PA-031, PC-PA-043, PC-PA-044, and GAP-004.

**Relationship with GAP-004**

GAP-004 addresses the property-side requirement to maintain owner-property relationships within property acquisition and management. GAP-011 addresses the owner-side relationship model and its operational management. The solution should implement a consistent shared relationship capability rather than create two independent relationship mechanisms.

---

### 7.4 GAP-012 – Representative and Authorization Information Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-012 |
| Process Group | PG-002 |
| Process IDs | PR-005, PR-006, PR-007 |
| Gap Category | Control and Governance |
| Gap Type | Missing Capability / Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference process allows owner-related information to be captured during interactions. A structured approach for recording representatives and their authority requires further definition.

**To-Be Expectation**

The To-Be design proposes recording representative details and relevant authorization information when a person communicates or acts on behalf of an owner.

**Identified Gap**

The process needs a controlled method to distinguish an owner from a representative and record the basis and status of the representative relationship.

**Potential Root Cause Hypothesis**

- Representative details may be recorded as ordinary contact information.
- The distinction between owner and representative may not be consistently maintained.
- Authorization evidence and its source may not be systematically recorded.

**Potential Business Impact**

- Communication with an inappropriate contact.
- Unclear responsibility for providing information.
- Confusion about who is permitted to communicate or coordinate on behalf of an owner.
- Incomplete audit trail for representative-related interactions.

**Recommendation**

Introduce representative management with:

- Representative ID.
- Linked Owner ID.
- Representative name and contact details.
- Relationship to owner.
- Authorized activity or communication scope, where provided.
- Authorization source or evidence reference.
- Authorization status.
- Effective date and expiry or review date, where applicable.
- Recorded-by and last-updated details.

Where evidence is collected, the platform should record its reference and review status without claiming that the platform performs legal validation or certifies ownership rights.

**Closure Criteria**

- Representative relationship model defined.
- Authorization information fields specified.
- Representative status and review controls documented.
- User permissions for recording and updating authorization information defined.
- Clear disclaimer and process boundary established between information recording and legal verification.

**Traceability**

PC-PA-031, PC-PA-044, and related owner-property relationship requirements.

---

### 7.5 GAP-013 – Owner Communication Preferences and Consent Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-013 |
| Process Group | PG-002 |
| Process IDs | PR-005, PR-008 |
| Gap Category | Control and Governance / Customer Experience |
| Gap Type | Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference process includes owner communication as part of ongoing property and owner-related activities. A complete preference and consent management structure requires further definition.

**To-Be Expectation**

The To-Be process proposes capturing owner communication preferences and maintaining relevant consent information.

**Identified Gap**

A controlled method is needed to record how owners prefer to be contacted and whether specific communication activities are permitted.

**Potential Root Cause Hypothesis**

- Communication preferences may be maintained informally.
- Different communication channels may not have clearly recorded preferences.
- Consent records may not be linked to the relevant communication purpose.

**Potential Business Impact**

- Communication through an unsuitable channel.
- Repeated or unwanted communication.
- Inconsistent handling of communication restrictions.
- Difficulty demonstrating the recorded basis for a communication preference.

**Recommendation**

Introduce communication preference and consent attributes covering:

- Preferred communication channel.
- Preferred contact time, where provided.
- Communication language, where required.
- Communication purpose.
- Consent or permission status, where applicable.
- Consent source.
- Date and time recorded.
- Last updated date.
- Withdrawal or restriction status.
- Recorded-by user.

The system should distinguish operational contact preferences from legally required consent. Applicable privacy and communication policies must be confirmed before implementation.

**Closure Criteria**

- Communication preference catalogue defined.
- Consent and restriction fields specified.
- Recording and update controls documented.
- Communication restrictions incorporated into relevant workflows.
- Applicable policy and compliance requirements validated.

**Traceability**

PC-PA-031, PC-PA-036, PC-PA-044, and related communication requirements.

---

### 7.6 GAP-014 – Owner Profile Lifecycle and Status Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-014 |
| Process Group | PG-002 |
| Process IDs | PR-006, PR-008 |
| Gap Category | Process |
| Gap Type | Enhancement |
| Preliminary Impact | 2 – Moderate |
| Preliminary Priority | P3 – Medium |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference process describes owner profile creation and ongoing maintenance. A standardized lifecycle and status-transition model requires further definition.

**To-Be Expectation**

The To-Be design proposes controlled owner profile statuses to distinguish active, incomplete, inactive, and other relevant profile conditions.

**Identified Gap**

Without standardized profile statuses and transition rules, users may interpret owner record conditions differently.

**Potential Root Cause Hypothesis**

- Owner profile lifecycle stages may not be explicitly documented.
- Incomplete and inactive profiles may not be distinguished.
- Profile status changes may depend on individual working practices.

**Potential Business Impact**

- Difficulty identifying current and usable owner profiles.
- Inconsistent operational filtering.
- Unclear treatment of owners who are no longer actively associated with properties.
- Potential use of outdated information.

**Recommendation**

Define an owner profile lifecycle with proposed statuses such as:

- Draft.
- Incomplete.
- Active.
- Inactive.
- Archived.

The final status catalogue should be confirmed with the business.

Define transition rules for:

- Profile creation.
- Completion of mandatory information.
- Activation.
- Temporary inactivity.
- Reactivation.
- Archival.

Owner profile status must remain distinct from property listing status. An inactive owner profile should not automatically determine whether an associated property is available or unavailable.

**Closure Criteria**

- Owner profile statuses approved.
- Transition rules documented.
- Status permissions defined.
- Owner and property status dependencies clarified.
- Lifecycle test scenarios prepared.

**Traceability**

PC-PA-031 and PC-PA-044.

---

### 7.7 GAP-015 – Owner Information Change History and Source Traceability

| Attribute | Details |
|---|---|
| Gap ID | GAP-015 |
| Process Group | PG-002 |
| Process IDs | PR-006, PR-008 |
| Gap Category | Control and Governance |
| Gap Type | Enhancement |
| Preliminary Impact | 2 – Moderate |
| Preliminary Priority | P3 – Medium |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference process includes owner information updates. A complete audit and source-tracking mechanism requires further definition.

**To-Be Expectation**

The To-Be design proposes controlled owner profile updates and traceability of relevant changes.

**Identified Gap**

A structured history is required to understand what owner information changed, when it changed, who changed it, and what source informed the update.

**Potential Root Cause Hypothesis**

- Profile updates may not have defined audit requirements.
- Source information may not be consistently captured.
- Previous values may not be retained for important attributes.

**Potential Business Impact**

- Difficulty resolving conflicting information.
- Reduced accountability for profile updates.
- Limited ability to investigate incorrect contact or relationship information.
- Reduced confidence in owner data.

**Recommendation**

Implement an owner profile change history covering relevant changes:

- Owner ID.
- Field or attribute changed.
- Previous value, where appropriate.
- Updated value.
- Change date and time.
- Updated-by user.
- Update source or reason.
- Supporting reference, where applicable.

Sensitive personal information should be protected through appropriate access and retention controls. Audit history should not expose restricted information to unauthorized users.

**Closure Criteria**

- Audit scope defined.
- Required change-history attributes documented.
- User access to audit information specified.
- Update source and reason rules documented.
- Audit scenarios included in testing.

**Traceability**

PC-PA-031, PC-PA-042, PC-PA-044.

---

### 7.8 GAP-016 – Shared Identity and Cross-Role Owner/Customer Management

| Attribute | Details |
|---|---|
| Gap ID | GAP-016 |
| Process Group | PG-002 |
| Process IDs | PR-005, PR-006, PR-007 |
| Gap Category | Data and Information / Integration and Dependency |
| Gap Type | Enhancement |
| Preliminary Impact | 3 – High |
| Preliminary Priority | P2 – High |
| Validation Status | Pending Validation |
| Gap Status | Identified – Candidate |

**AS-IS Reference State**

The AS-IS reference model separates owner and customer management activities. It does not establish a complete shared-identity approach for individuals who participate in multiple business roles.

**To-Be Expectation**

The To-Be design proposes maintaining a reusable identity while preserving distinct business-role relationships.

For example, one individual may:

- Own a property listed with the consultancy.
- Enquire about purchasing another property.
- Seek rental accommodation.
- Act as a representative for another owner.

**Identified Gap**

A consistent cross-role identity model is needed to avoid unnecessary duplicate person records without merging distinct business relationships and responsibilities.

**Potential Root Cause Hypothesis**

- Owner and customer records may be created independently.
- Shared identity rules may not be formally established.
- Role-specific information may be stored without a common identity reference.

**Potential Business Impact**

- Duplicate individual records.
- Fragmented interaction history.
- Conflicting contact information.
- Difficulty understanding the person's different business relationships.
- Inconsistent customer and owner reporting.

**Recommendation**

Evaluate a shared Party or Person identity model.

The proposed structure should distinguish:

1. Core identity information.
2. Owner role and owner-specific information.
3. Customer role and customer-specific information.
4. Representative role and authorization information.
5. Property, enquiry, and opportunity relationships.

The same person should be represented through a reusable identity where appropriate, while each role retains its own status, relationship, history, and permissions.

Role overlap should not automatically grant access to all information associated with that person.

**Closure Criteria**

- Cross-role identity model documented.
- Owner and customer role boundaries defined.
- Duplicate identity handling rules established.
- Role-specific access and information controls defined.
- Cross-process integration requirements documented.

**Traceability**

PC-PA-031, PC-PA-032, PC-PA-044, PC-PA-045, and related customer-management requirements.

---

## 8. Consolidated Gap Summary

### 8.1 Gap Register Summary

| Gap ID | Gap Title | Category | Impact | Priority |
|---|---|---|---|---|
| GAP-009 | Standardized Owner and Seller Information Capture | Data and Information | High | P2 |
| GAP-010 | Unique Owner Identity and Duplicate Profile Management | Data and Information | High | P2 |
| GAP-011 | Structured Owner-to-Property Relationship Management | Process / Data | High | P2 |
| GAP-012 | Representative and Authorization Information Management | Control and Governance | High | P2 |
| GAP-013 | Owner Communication Preferences and Consent Management | Governance / Customer Experience | High | P2 |
| GAP-014 | Owner Profile Lifecycle and Status Management | Process | Moderate | P3 |
| GAP-015 | Owner Information Change History and Source Traceability | Control and Governance | Moderate | P3 |
| GAP-016 | Shared Identity and Cross-Role Owner/Customer Management | Data / Integration | High | P2 |

### 8.2 Priority Distribution

| Priority | Number of Gaps |
|---|---:|
| P1 – Critical | 0 |
| P2 – High | 6 |
| P3 – Medium | 2 |
| P4 – Low | 0 |
| **Total** | **8** |

### 8.3 Category Distribution

| Gap Category | Related Gaps |
|---|---|
| Data and Information | GAP-009, GAP-010, GAP-011, GAP-016 |
| Process | GAP-011, GAP-014 |
| Control and Governance | GAP-012, GAP-013, GAP-015 |
| Customer Experience | GAP-013 |
| Integration and Dependency | GAP-016 |

Some gaps affect more than one category.

## 9. Root Cause Analysis

The following root causes are hypotheses derived from the comparison and require validation.

| Root Cause ID | Potential Root Cause | Related Gaps |
|---|---|---|
| PG002-RCA-001 | Owner information standards may not be sufficiently defined | GAP-009 |
| PG002-RCA-002 | Owner identity and duplicate management rules may be incomplete | GAP-010, GAP-016 |
| PG002-RCA-003 | Owner-property and representative relationships may not be fully structured | GAP-011, GAP-012 |
| PG002-RCA-004 | Communication preference and consent controls may require formalization | GAP-013 |
| PG002-RCA-005 | Owner profile lifecycle and information maintenance controls may be insufficiently standardized | GAP-014, GAP-015 |
| PG002-RCA-006 | Owner and customer identity management may be designed as separate records without shared identity governance | GAP-016 |

### 9.1 Root Cause Themes

**Data Governance**

A consistent data model, unique identification approach, and clear ownership of information quality are important to reliable owner management.

**Relationship Management**

Owner, property, and representative relationships need explicit definitions so that the platform can represent operational relationships accurately.

**Operational Control**

Profile lifecycle, communication restrictions, and information updates require clear rules and responsibilities.

**Cross-Process Consistency**

Owner and customer information should work together without creating unnecessary duplication or weakening role-specific access controls.

## 10. Business Impact Assessment

| Impact Area | Potential Consequence | Related Gaps |
|---|---|---|
| Data Quality | Incomplete or duplicated owner profiles | GAP-009, GAP-010 |
| Property Coordination | Incorrect or unclear owner-property relationships | GAP-011 |
| Operational Accountability | Unclear representative authority information | GAP-012 |
| Communication Management | Inconsistent handling of preferences and restrictions | GAP-013 |
| Process Visibility | Unclear owner profile status | GAP-014 |
| Auditability | Limited traceability of owner information changes | GAP-015 |
| Customer and Owner Experience | Duplicate identities and fragmented interactions | GAP-016 |
| Management Reporting | Inconsistent owner-related information and counts | GAP-009, GAP-010, GAP-016 |

These are potential impacts and should be assessed against validated business scenarios.

## 11. Recommended Improvement Roadmap

### 11.1 Priority 1 – Establish Reliable Owner Data

**Related Gaps:** GAP-009, GAP-010

Recommended activities:

- Define owner profile fields.
- Establish unique owner identification.
- Define duplicate detection and review rules.
- Specify mandatory and optional information.
- Establish data-quality controls.

Expected outcome: a consistent and reliable owner information foundation.

### 11.2 Priority 2 – Establish Relationship and Representative Controls

**Related Gaps:** GAP-011, GAP-012

Recommended activities:

- Define owner-property relationship structures.
- Support multiple owners and multiple properties.
- Define representative records and authorization metadata.
- Establish relationship lifecycle controls.
- Align owner-side and property-side relationship handling.

Expected outcome: clearer ownership-related operational information and relationship traceability.

### 11.3 Priority 3 – Establish Communication Governance

**Related Gap:** GAP-013

Recommended activities:

- Define communication preferences.
- Record relevant consent and restriction information.
- Establish update and withdrawal handling.
- Align communication controls with follow-up activities.

Expected outcome: more consistent and controlled owner communication.

### 11.4 Priority 4 – Strengthen Profile Maintenance and Identity Reuse

**Related Gaps:** GAP-014, GAP-015, GAP-016

Recommended activities:

- Define owner profile lifecycle statuses.
- Establish change history and source tracking.
- Define shared identity and role-specific information.
- Align owner and customer records.
- Establish role-based access rules.

Expected outcome: stronger data governance and more consistent cross-process information.

The roadmap is a proposed sequencing approach. Final implementation order should consider business validation, technical dependencies, effort, and release priorities.

## 12. Cross-Process Dependencies

| Related Process Group | Dependency | Relevant Gaps |
|---|---|---|
| PG-001 – Property Acquisition and Management | Owner profiles must be associated with property records | GAP-011 |
| PG-003 – Customer Management | Shared identity may be required where an owner also acts as a customer | GAP-016 |
| PG-004 – Enquiry Management | Owner information may be relevant to property-related enquiry coordination | GAP-009, GAP-011 |
| PG-006 – Agent Assignment and Coordination | Assigned agents may need access to relevant owner and representative details | GAP-012, GAP-013 |
| PG-007 – Follow-up Management | Owner communication and follow-up activities should respect recorded preferences | GAP-013, GAP-014 |
| PG-010 – Negotiation Management | Correct owner and representative relationships may be required during negotiations | GAP-011, GAP-012 |
| PG-011 – Transaction Management | Relevant owner information may be required for transaction coordination | GAP-011, GAP-012 |
| PG-013 – User and Access Administration | Owner information and audit history require appropriate access controls | GAP-015, GAP-016 |

## 13. Requirement Implications

The identified gaps may result in the following requirement areas.

Formal requirement IDs will be assigned during Requirements Analysis after the business rules and process needs have been consolidated.

| Requirement Area | Potential Requirement |
|---|---|
| Owner Profile Management | The system should allow authorized users to create and maintain structured owner profiles |
| Owner Identification | The system should assign a unique identifier to each owner profile |
| Duplicate Detection | The system should identify possible duplicate owner profiles before creation |
| Relationship Management | The system should support structured owner-to-property relationships |
| Multiple Owners | The system should support multiple owner relationships for a property where applicable |
| Representative Management | The system should record representative details and associated authorization information |
| Communication Preferences | The system should maintain owner communication preferences and applicable restrictions |
| Profile Lifecycle | The system should support controlled owner profile statuses and transitions |
| Audit History | The system should retain relevant owner profile change history |
| Shared Identity | The system should support reusable identity information with separate owner and customer role relationships |
| Access Control | The system should restrict owner information according to authorized user roles |

## 14. Validation Questions

The following questions should be resolved during stakeholder validation.

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG002-OQ-001 | What information is mandatory when creating an owner profile? | GAP-009 |
| PG002-OQ-002 | Can an owner be an individual, organization, or both? | GAP-009 |
| PG002-OQ-003 | Which attributes should be used to identify possible duplicate owners? | GAP-010 |
| PG002-OQ-004 | Can a property have multiple owners in the business operating model? | GAP-011 |
| PG002-OQ-005 | Can one owner have multiple properties associated with the consultancy? | GAP-011 |
| PG002-OQ-006 | Which representative types should the platform support? | GAP-012 |
| PG002-OQ-007 | What authorization information or supporting evidence should be recorded for representatives? | GAP-012 |
| PG002-OQ-008 | Which communication channels and preferences should be maintained? | GAP-013 |
| PG002-OQ-009 | What consent, communication restriction, or withdrawal information must be recorded? | GAP-013 |
| PG002-OQ-010 | Which owner profile statuses are required? | GAP-014 |
| PG002-OQ-011 | Which owner information changes must be recorded in the audit history? | GAP-015 |
| PG002-OQ-012 | Should owner and customer records share a common person or identity record? | GAP-016 |
| PG002-OQ-013 | Who is authorized to create, update, merge, deactivate, or archive owner profiles? | GAP-010, GAP-014 |
| PG002-OQ-014 | What owner information should be visible to agents, coordinators, managers, and administrators? | GAP-012, GAP-015, GAP-016 |

## 15. Assumptions

| Assumption ID | Description | Status |
|---|---|---|
| PG002-ASM-001 | The consultancy maintains owner or seller information for properties it handles | To Be Validated |
| PG002-ASM-002 | One owner may be associated with multiple properties | To Be Validated |
| PG002-ASM-003 | A property may have multiple owners or representatives | To Be Validated |
| PG002-ASM-004 | The same individual may participate as both an owner and a customer | To Be Validated |
| PG002-ASM-005 | Owner communication preferences should be maintained as part of the owner profile | To Be Validated |
| PG002-ASM-006 | The platform records authorization information but does not perform legal certification of ownership | Design Boundary |
| PG002-ASM-007 | Owner profile information may be updated by authorized internal users | To Be Validated |

## 16. Constraints

| Constraint ID | Description |
|---|---|
| PG002-CON-001 | The design must preserve the distinction between an owner profile and a property record |
| PG002-CON-002 | Owner information access must follow the approved security and access model |
| PG002-CON-003 | Legal ownership verification and title certification remain outside the platform's responsibility |
| PG002-CON-004 | The platform must not treat a representative record as automatic proof of legal authority |
| PG002-CON-005 | Personal information must be handled according to applicable privacy and data protection requirements |
| PG002-CON-006 | Shared identity design must preserve role-specific relationships and access restrictions |

## 17. Risks and Considerations

| Risk ID | Risk Description | Potential Impact | Mitigation |
|---|---|---|---|
| PG002-RSK-001 | Owner profiles may be created without sufficient information | Incomplete records and repeated follow-ups | Define mandatory fields and data-quality rules |
| PG002-RSK-002 | Duplicate detection may incorrectly identify different individuals as the same owner | Incorrect data consolidation | Require user review before merging records |
| PG002-RSK-003 | Multiple-owner relationships may be represented incorrectly | Confusion in property coordination | Define relationship types and validation scenarios |
| PG002-RSK-004 | Representative authorization information may be misunderstood as legal verification | Operational and legal exposure | Clearly define recording and verification boundaries |
| PG002-RSK-005 | Communication restrictions may not be applied consistently | Unwanted or inappropriate communication | Integrate preferences and restrictions with communication workflows |
| PG002-RSK-006 | Shared identity may expose information across business roles | Privacy and access-control concerns | Apply role-based and record-level access controls |

## 18. Gap Closure Criteria

The PG-002 gap assessment should be considered ready for closure when:

1. All eight candidate gaps have been reviewed.
2. Relevant stakeholders have validated the business scenarios.
3. Confirmed gaps have been distinguished from non-applicable or duplicate concerns.
4. Gap priorities have been reviewed.
5. Owner profile and relationship requirements have been defined.
6. Representative and communication governance rules have been clarified.
7. Cross-process dependencies have been addressed.
8. Confirmed gaps have been reflected in the consolidated gap register.
9. Related requirements have been identified for Requirements Analysis.
10. Remaining open questions and unresolved decisions have assigned ownership.

## 19. Conclusion

The PG-002 assessment identifies eight candidate gaps relating to owner information capture, identity management, owner-property relationships, representative information, communication governance, profile lifecycle, change traceability, and shared identity across business roles.

The most important improvement areas are establishing a reliable owner data foundation, maintaining accurate relationships, and ensuring that owner and representative information can be managed consistently across the consultancy lifecycle.

The proposed To-Be process provides a direction for addressing these areas. However, the final gap status, business priority, and implementation requirements must be confirmed through stakeholder validation and solution analysis.

The owner-management process should remain closely aligned with PG-001 Property Acquisition and Management and PG-003 Customer Management to ensure that the platform maintains consistent identities and relationships across the business.

## 20. Review and Approval

| Role | Responsibility | Name | Status |
|---|---|---|---|
| Business Analyst | Prepare and maintain gap assessment | Rushikesh Gaikwad | Prepared |
| Business Owner/Sponsor | Validate business relevance and priority | To Be Confirmed | Pending |
| Sales Manager | Review owner-management requirements | To Be Confirmed | Pending |
| Operations Representative | Validate operational scenarios | To Be Confirmed | Pending |
| Project/Delivery Lead | Review solution and delivery implications | To Be Confirmed | Pending |

**Document Status:** Draft – For Analysis and Validation

**Approval Status:** Pending Stakeholder Validation

---

## 21. Next Activity

Proceed with:

**PC-PA-060 – PG-003 Customer Management Gap Analysis**

Proposed file name:

`05-PG-003-Customer-Management-Gap-Analysis.md`

This assessment will examine customer profile management, customer identity, buyer and tenant requirements, customer lifecycle, duplicate handling, preferences, and the relationship between customers, enquiries, leads, and opportunities.
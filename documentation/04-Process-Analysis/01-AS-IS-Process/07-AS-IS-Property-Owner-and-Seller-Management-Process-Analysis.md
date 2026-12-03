# AS-IS Property Owner and Seller Management – Process Analysis

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | AS-IS Property Owner and Seller Management Process Analysis |
| Document ID | PC-PA-013 |
| Version | 1.0 |
| Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Process Group | PG-002 – Property Owner and Seller Management |
| Process IDs | PR-005 to PR-008 |
| Reference Framework | PC-PA-001 |
| Related SIPOC | SIPOC-002 |
| Classification | Simulated Portfolio Case Study |

---

## 1. Purpose

The purpose of this document is to analyze the proposed current-state reference process for managing property owners and sellers within the Vaishnavi Realty business scenario.

Property owner and seller management is an important operational capability in a real estate consultancy. Before a property can be actively promoted, matched with potential customers, or progressed toward a transaction, the consultancy needs to understand who is providing the property, capture relevant ownership and contact information, understand the owner's expectations, and establish whether the property is authorized for consultancy activities.

This analysis examines the activities, participants, information requirements, decision points, business rules, exceptions, controls, dependencies, and potential performance measures associated with owner and seller management.

The document is intended to support subsequent process validation, gap analysis, future-state design, and requirements development.

**Evidence classification:** This document describes a hypothetical AS-IS reference model for a simulated portfolio project. It does not represent verified operational practices of Vaishnavi Realty.

## 2. Business Context

For the purpose of this case study, Vaishnavi Realty is considered a residential real estate consultancy operating in Kharadi, Pune, and potentially nearby locations.

The business scenario assumes that property owners and sellers approach the consultancy to obtain assistance with selling or renting residential properties.

The consultancy may need to:

- Identify and register property owners and sellers.
- Capture owner contact information.
- Understand property ownership and representation.
- Record property availability and transaction preferences.
- Capture expected selling price or rental expectations.
- Obtain relevant property information and supporting documents.
- Establish permission to market or facilitate enquiries for a property.
- Maintain owner communication history.
- Update property availability and owner preferences.
- Manage owner withdrawal, changes, and inactive relationships.

These activities are proposed for analytical purposes and require validation against actual stakeholder practices.

## 3. Process Identification

| Attribute | Details |
|---|---|
| Process Group ID | PG-002 |
| Process Group Name | Property Owner and Seller Management |
| Process ID PR-005 | Owner and Seller Identification and Registration |
| Process ID PR-006 | Ownership and Representation Information Management |
| Process ID PR-007 | Owner Requirement and Property Instruction Management |
| Process ID PR-008 | Owner Relationship and Communication Management |
| Process Owner (Proposed) | Sales Manager |
| Operational Participants | Real Estate Agent, Operations Coordinator, Property Owner/Seller |
| Process Type | Operational / Relationship Management |
| Priority | High |
| Process Classification | Proposed AS-IS reference model |

### 3.1 Process Objectives

The proposed process is intended to:

1. Maintain identifiable and retrievable owner and seller information.
2. Establish the relationship between an owner and the property being offered.
3. Capture ownership and representation information.
4. Record owner expectations and property-related instructions.
5. Maintain relevant communication and interaction history.
6. Support accurate property acquisition and listing activities.
7. Reduce the risk of incomplete, duplicated, or inconsistent owner information.
8. Provide traceability for changes to owner instructions and property availability.

## 4. Process Scope and Boundaries

### 4.1 In Scope

- Owner and seller enquiry receipt.
- Owner identification.
- Owner record creation and retrieval.
- Duplicate owner assessment.
- Owner contact information capture.
- Ownership and representative information capture.
- Property-owner relationship recording.
- Owner expectations and preferences capture.
- Selling or rental instruction recording.
- Authorization and supporting information tracking.
- Owner profile maintenance.
- Owner communication and interaction history.
- Owner relationship status management.
- Owner withdrawal or relationship closure.

### 4.2 Out of Scope

- Detailed property inspection and acquisition assessment.
- Property listing publication and marketing execution.
- Customer and buyer registration.
- Enquiry qualification.
- Lead conversion.
- Negotiation and transaction execution.
- Legal verification or professional certification of property title.
- Drafting or execution of legal agreements.
- Financial settlement and payment processing.

These activities may be handled by other process groups or external professionals.

### 4.3 Process Triggers

| Trigger ID | Trigger | Description |
|---|---|---|
| OWN-TRG-001 | Owner approaches consultancy | An owner expresses interest in selling or renting a property. |
| OWN-TRG-002 | Agent identifies potential owner | An agent identifies a prospective property owner or seller. |
| OWN-TRG-003 | Existing owner offers another property | An existing owner provides details of an additional property. |
| OWN-TRG-004 | Owner information changes | Existing contact, preference, or relationship information requires updating. |
| OWN-TRG-005 | Owner requests instruction change | Owner changes price expectations, availability, or marketing instructions. |
| OWN-TRG-006 | Owner withdraws property | Owner requests that the property no longer be offered through the consultancy. |

### 4.4 Process End Conditions

The process may reach one of the following outcomes:

- Owner information is registered and available for operational use.
- Existing owner information is updated.
- Ownership or representation information is recorded for further assessment.
- Property-related instructions are captured.
- Information remains pending due to incomplete details or unresolved authorization.
- Owner relationship or property instruction is marked inactive or withdrawn.
- Relevant information is handed over to the property acquisition and management process.

## 5. Stakeholder and Role Analysis

| Stakeholder ID | Role | Responsibility |
|---|---|---|
| STK-001 | Business Owner / Sponsor | Provides business direction and oversight. |
| STK-002 | Sales Manager | Oversees owner relationships and operational decisions. |
| STK-003 | Real Estate Agent | Identifies prospective owners and gathers information. |
| STK-004 | Operations Coordinator | Supports owner registration and information maintenance. |
| STK-010 | Property Owner / Seller | Provides property information, instructions, and relevant authorization. |
| STK-005 | Business Analyst | Analyzes the process and documents business requirements; not an operational process participant. |

The roles above are proposed for the simulated scenario and do not confirm actual staffing or reporting relationships.

## 6. Process Inputs and Outputs

### 6.1 Inputs

| Input ID | Input | Source |
|---|---|---|
| OWN-IN-001 | Owner name and identification information | Property Owner / Seller |
| OWN-IN-002 | Contact information | Property Owner / Seller |
| OWN-IN-003 | Property details | Property Owner / Seller |
| OWN-IN-004 | Ownership information | Property Owner / Seller |
| OWN-IN-005 | Representative or authorization details, where applicable | Property Owner / Representative |
| OWN-IN-006 | Selling or rental preference | Property Owner / Seller |
| OWN-IN-007 | Expected selling price or rental amount | Property Owner / Seller |
| OWN-IN-008 | Property availability information | Property Owner / Seller |
| OWN-IN-009 | Supporting property information or documents | Property Owner / Seller |
| OWN-IN-010 | Existing owner record | Internal business records |
| OWN-IN-011 | Previous communication history | Agent / Internal business records |

### 6.2 Outputs

| Output ID | Output | Receiving Process / Stakeholder |
|---|---|---|
| OWN-OUT-001 | Owner profile | Internal business records |
| OWN-OUT-002 | Owner contact information | Agent / Operations Coordinator |
| OWN-OUT-003 | Owner-property relationship record | Property Acquisition and Management |
| OWN-OUT-004 | Ownership or representation information | Property Acquisition and Management |
| OWN-OUT-005 | Owner instructions and preferences | Property Acquisition and Management |
| OWN-OUT-006 | Owner communication history | Sales Manager / Agent |
| OWN-OUT-007 | Pending information or authorization status | Sales Manager / Operations Coordinator |
| OWN-OUT-008 | Owner relationship status | Internal business records |
| OWN-OUT-009 | Owner withdrawal or instruction-change record | Property Acquisition and Management |

## 7. Detailed AS-IS Process Workflow

The following workflow represents a proposed reference sequence for owner and seller management.

### 7.1 Stage 1 – Owner Identification and Initial Contact

1. A prospective property owner or seller approaches the consultancy.
2. An agent or operations representative receives the initial information.
3. The purpose of the interaction is identified.
4. The representative determines whether the person is:
   - The property owner.
   - A joint owner.
   - An authorized representative.
   - A broker or intermediary.
   - Another person providing property information.
5. Initial contact information is collected.
6. The representative identifies whether the person already exists in the business records.

**Expected outcome:** The individual or representative is identified for registration or existing-record retrieval.

### 7.2 Stage 2 – Owner Record Search and Registration

1. Existing owner records are searched using available identifying information.
2. The representative reviews potential matching records.
3. A duplicate assessment is performed.
4. If a suitable existing record is identified, it is retrieved.
5. If no suitable record exists, a new owner profile is created.
6. Available contact details are recorded.
7. The source of the owner information may be recorded.
8. The owner record is assigned an appropriate proposed status.

**Decision:** Does an existing owner record exist?

- Yes: Retrieve and review the existing record.
- No: Create a new owner record.

**Expected outcome:** An identifiable owner profile is available for further processing.

### 7.3 Stage 3 – Ownership and Representation Information

1. The representative identifies the property associated with the owner.
2. Ownership information is requested.
3. The relationship between the individual and the property is recorded.
4. Where multiple owners exist, relevant ownership participants are identified.
5. If an authorized representative is involved, representative details are captured.
6. Supporting information or documents are requested where applicable.
7. The information received is recorded as provided, pending, or requiring further review.
8. Any unresolved ownership or representation concern is flagged for appropriate review.

**Decision:** Is the ownership or representation information sufficiently available for the next business activity?

- Yes: Continue to instruction capture and property acquisition assessment.
- No: Retain the relevant information as pending and request clarification or supporting information.

**Important distinction:** Recording ownership information does not constitute legal verification of property title or proof of authority to transact.

### 7.4 Stage 4 – Owner Requirements and Property Instructions

1. The representative discusses the owner's intended transaction.
2. The property is identified as being offered for sale, rent, or potentially both, subject to the owner's instructions.
3. The owner communicates expectations.
4. Expected selling price or rental amount is recorded where applicable.
5. Availability and preferred transaction timelines are captured.
6. The owner communicates any conditions or restrictions.
7. The representative records the owner's preferences and instructions.
8. The recorded information is reviewed for completeness.
9. Missing or conflicting details are referred for clarification.

**Expected outcome:** Owner instructions and property-related expectations are available for subsequent property acquisition activities.

### 7.5 Stage 5 – Authorization and Supporting Information Tracking

1. The representative identifies whether authorization or supporting information is required for the intended consultancy activity.
2. Relevant information or documents are requested.
3. The received information is associated with the owner and property records.
4. The information's receipt status is updated.
5. Missing information is identified.
6. Where applicable, the matter is referred for further review.
7. The record is not represented as legally verified merely because information has been received.

**Decision:** Is the required authorization information available for the intended next activity?

- Yes: Record the received information and its review status.
- No: Retain the outstanding item and follow up.

**Expected outcome:** Authorization-related information is traceable without implying legal certification.

### 7.6 Stage 6 – Owner Profile and Relationship Maintenance

1. The owner profile is retrieved when an update is required.
2. Updated contact or preference information is collected.
3. The representative reviews the information being changed.
4. Relevant owner and property records are updated.
5. Changes to instructions are recorded with an effective date where appropriate.
6. Previous information is retained where an audit history is available.
7. Relevant internal participants are informed of material changes.

Potential changes include:

- Contact details.
- Communication preferences.
- Expected selling price.
- Expected rental amount.
- Property availability.
- Transaction preference.
- Authorized representative information.
- Marketing or consultancy instructions.

### 7.7 Stage 7 – Owner Communication and Relationship Closure

1. Owner interactions are recorded where relevant.
2. Outstanding information or commitments are reviewed.
3. Follow-up requirements are identified.
4. The owner may continue the relationship, pause activity, or withdraw the property.
5. The representative records the owner's instruction.
6. The relevant property and operational records are updated.
7. Where required, the owner relationship or associated property instruction is marked inactive or withdrawn.
8. Relevant downstream activities are informed.

**Expected outcome:** The owner's relationship and instructions remain traceable through the applicable business lifecycle.

## 8. Proposed Process Status Model

The following status model is proposed for analytical consistency. It is not a confirmed existing status configuration.

### 8.1 Owner Profile Status

| Status ID | Status | Description |
|---|---|---|
| OWN-STS-001 | Identified | Owner or prospective seller has been identified. |
| OWN-STS-002 | Registration Pending | Owner information has been received but registration is incomplete. |
| OWN-STS-003 | Active | Owner profile is available for operational use. |
| OWN-STS-004 | Information Incomplete | Required information is outstanding. |
| OWN-STS-005 | Under Review | Owner information requires further review. |
| OWN-STS-006 | Inactive | Owner relationship is not currently active. |
| OWN-STS-007 | Withdrawn | Owner has withdrawn the relevant property instruction or relationship. |
| OWN-STS-008 | Archived | Record is retained for historical reference. |

### 8.2 Ownership / Representation Information Status

| Status ID | Status | Description |
|---|---|---|
| OWN-VER-001 | Not Requested | Supporting information has not yet been requested. |
| OWN-VER-002 | Requested | Information has been requested. |
| OWN-VER-003 | Received | Information has been received. |
| OWN-VER-004 | Pending Review | Information requires further assessment. |
| OWN-VER-005 | Clarification Required | Additional information is required. |
| OWN-VER-006 | Review Recorded | The applicable internal review outcome has been recorded. |

These statuses describe information-handling progress, not a legal determination of ownership.

### 8.3 Status Management Considerations

- Owner profile status should be distinct from property listing status.
- An active owner profile does not automatically mean that every associated property is available.
- A property may have multiple owners or representatives.
- Withdrawal of one property instruction should not automatically deactivate an owner's entire profile.
- Changes to ownership or representation information should be traceable.
- Status changes should be associated with an authorized business role.

## 9. Decision Points and Business Rules

### 9.1 Decision Gateway Register

| Gateway ID | Decision | Possible Outcomes |
|---|---|---|
| OWN-DEC-001 | Does an existing owner record exist? | Retrieve existing record / Create new record |
| OWN-DEC-002 | Is the person the owner or an authorized representative? | Record ownership relationship / Capture representation details / Request clarification |
| OWN-DEC-003 | Is ownership information available? | Record information / Request additional information |
| OWN-DEC-004 | Are multiple owners involved? | Capture applicable owner relationships / Continue single-owner assessment |
| OWN-DEC-005 | Are owner instructions sufficiently complete? | Continue / Request clarification |
| OWN-DEC-006 | Is supporting authorization information available? | Record receipt and review status / Retain pending item |
| OWN-DEC-007 | Does the owner request a change to existing instructions? | Update instruction record / Retain existing instruction |
| OWN-DEC-008 | Has the owner withdrawn the property instruction? | Record withdrawal / Continue active instruction |
| OWN-DEC-009 | Is the owner relationship still active? | Continue relationship management / Mark inactive where appropriate |

### 9.2 Proposed Business Rules

| Rule ID | Business Rule | Rationale |
|---|---|---|
| OWN-BR-001 | An owner profile should be identifiable through a unique internal reference. | Supports record retrieval and traceability. |
| OWN-BR-002 | Potential duplicate owner records should be assessed before creating a new record. | Reduces duplication. |
| OWN-BR-003 | Contact information should be captured before operational communication is initiated. | Supports communication. |
| OWN-BR-004 | The owner-property relationship should be explicitly recorded. | Establishes the relationship between people and properties. |
| OWN-BR-005 | A representative should not automatically be treated as the legal owner. | Prevents incorrect ownership classification. |
| OWN-BR-006 | Multiple owners should be represented where applicable. | Supports joint ownership scenarios. |
| OWN-BR-007 | Ownership and authorization information should have a recorded information status. | Improves transparency. |
| OWN-BR-008 | Receipt of a document should not automatically imply legal verification. | Prevents misleading verification claims. |
| OWN-BR-009 | Owner instructions should be associated with the relevant property. | Avoids ambiguity across multiple properties. |
| OWN-BR-010 | Selling and rental instructions should be distinguishable. | Supports correct transaction handling. |
| OWN-BR-011 | Material changes to owner instructions should be recorded. | Maintains traceability. |
| OWN-BR-012 | A withdrawn property instruction should not automatically delete the owner profile. | Preserves historical information. |
| OWN-BR-013 | Owner communication history should be associated with the relevant owner record. | Supports relationship continuity. |
| OWN-BR-014 | Access to owner information should follow applicable business permissions. | Supports information security. |
| OWN-BR-015 | Incomplete information should be distinguishable from reviewed information. | Prevents premature progression. |
| OWN-BR-016 | Changes to ownership or representation details should be handled through an appropriate review process. | Reduces operational risk. |

## 10. Data and Information Requirements

### 10.1 Owner Profile Data

| Data ID | Attribute | Description | Mandatory Status |
|---|---|---|---|
| OWN-D-001 | Owner ID | Unique internal owner reference | Proposed mandatory |
| OWN-D-002 | Owner Name | Full name of owner | Proposed mandatory |
| OWN-D-003 | Contact Number | Primary contact number | Proposed mandatory |
| OWN-D-004 | Email Address | Owner email address | Conditional |
| OWN-D-005 | Preferred Contact Method | Preferred communication channel | Proposed |
| OWN-D-006 | Owner Category | Individual, joint owner, representative, or other category | Proposed mandatory |
| OWN-D-007 | Owner Address | Contact or correspondence address | Conditional |
| OWN-D-008 | Owner Source | How the owner was identified | Proposed |
| OWN-D-009 | Owner Profile Status | Current profile status | Proposed mandatory |
| OWN-D-010 | Assigned Agent | Responsible agent, where applicable | Conditional |
| OWN-D-011 | Created Date | Record creation timestamp | Proposed mandatory |
| OWN-D-012 | Last Updated Date | Latest modification timestamp | Proposed mandatory |

### 10.2 Ownership and Representation Data

| Data ID | Attribute | Description |
|---|---|---|
| OWN-D-013 | Property Reference | Internal property identifier |
| OWN-D-014 | Owner Reference | Associated owner identifier |
| OWN-D-015 | Ownership Relationship | Nature of relationship to property |
| OWN-D-016 | Joint Owner Information | Additional owner references where applicable |
| OWN-D-017 | Representative Name | Name of representative where applicable |
| OWN-D-018 | Representative Contact | Contact information of representative |
| OWN-D-019 | Representation Type | Nature of representation |
| OWN-D-020 | Supporting Information Status | Receipt and review status |
| OWN-D-021 | Authorization Information | Relevant authorization details |
| OWN-D-022 | Review Outcome | Recorded internal review outcome |
| OWN-D-023 | Review Date | Date of review |
| OWN-D-024 | Reviewed By | Responsible reviewer |

### 10.3 Owner Instruction Data

| Data ID | Attribute | Description |
|---|---|---|
| OWN-D-025 | Instruction ID | Unique instruction reference |
| OWN-D-026 | Transaction Type | Sale, rental, or other approved instruction |
| OWN-D-027 | Expected Selling Price | Owner's expected selling amount |
| OWN-D-028 | Expected Rental Amount | Owner's expected rental amount |
| OWN-D-029 | Availability Date | Date from which property is available |
| OWN-D-030 | Preferred Transaction Timeline | Owner's preferred timeline |
| OWN-D-031 | Property Conditions | Relevant owner-provided conditions |
| OWN-D-032 | Marketing Instructions | Owner's instructions relating to property promotion |
| OWN-D-033 | Instruction Status | Current instruction status |
| OWN-D-034 | Effective Date | Date from which the instruction applies |
| OWN-D-035 | Withdrawal Date | Date of withdrawal where applicable |
| OWN-D-036 | Withdrawal Reason | Recorded reason for withdrawal |

### 10.4 Communication History Data

| Data ID | Attribute | Description |
|---|---|---|
| OWN-D-037 | Interaction ID | Unique communication reference |
| OWN-D-038 | Owner ID | Associated owner reference |
| OWN-D-039 | Property ID | Associated property reference, where applicable |
| OWN-D-040 | Interaction Date | Date and time of interaction |
| OWN-D-041 | Interaction Channel | Phone, email, in-person, or other channel |
| OWN-D-042 | Interaction Summary | Summary of communication |
| OWN-D-043 | Action Required | Follow-up or next action |
| OWN-D-044 | Responsible Person | Person responsible for the action |
| OWN-D-045 | Interaction Outcome | Result of the interaction |

### 10.5 Data Quality Considerations

- Owner records should avoid unnecessary duplication.
- Contact details should be maintained accurately.
- Owner and property relationships should be distinguishable.
- Multiple owners should be supported where applicable.
- Owner instructions should be time-sensitive and traceable.
- Supporting information should have a clear receipt and review status.
- Sensitive personal information should be protected.
- Historical owner information should be retained according to approved retention policies.

## 11. Exception and Scenario Analysis

| Exception ID | Scenario | Potential Business Impact | Proposed Handling |
|---|---|---|---|
| OWN-EX-001 | Owner provides incomplete contact information. | Communication difficulty. | Request missing information. |
| OWN-EX-002 | Potential duplicate owner record is identified. | Duplicate records. | Review and determine whether an existing record should be reused. |
| OWN-EX-003 | Person providing information is not the owner. | Incorrect owner classification. | Capture representative or intermediary details. |
| OWN-EX-004 | Multiple owners are involved. | Incomplete ownership relationship information. | Capture applicable ownership participants. |
| OWN-EX-005 | Ownership information is unavailable. | Delayed property acquisition activity. | Retain pending and request supporting information. |
| OWN-EX-006 | Authorization information is incomplete. | Risk of proceeding without sufficient authority information. | Escalate for review and retain pending status. |
| OWN-EX-007 | Owner changes expected selling price. | Inconsistent property information. | Update instruction and communicate the change. |
| OWN-EX-008 | Owner changes rental expectations. | Incorrect property matching. | Update rental instruction. |
| OWN-EX-009 | Owner provides conflicting instructions. | Incorrect operational action. | Seek clarification before updating active instructions. |
| OWN-EX-010 | Owner becomes unreachable. | Delayed follow-up and uncertainty. | Record communication attempts and follow-up status. |
| OWN-EX-011 | Owner withdraws property instruction. | Outdated availability information. | Record withdrawal and inform downstream processes. |
| OWN-EX-012 | Owner contact information changes. | Communication failure. | Update owner profile and preserve history where available. |
| OWN-EX-013 | Representative authority changes. | Incorrect representation information. | Review and update representation details. |
| OWN-EX-014 | Owner offers multiple properties. | Incorrect association of instructions and property records. | Maintain separate property relationships and instructions. |
| OWN-EX-015 | Owner relationship becomes inactive. | Unnecessary follow-up or outdated records. | Update relationship status without deleting required history. |

## 12. Process Controls and Governance

The following controls are proposed for evaluation during stakeholder validation.

| Control ID | Control | Purpose | Proposed Responsibility |
|---|---|---|---|
| OWN-CTRL-001 | Duplicate owner assessment | Reduce duplicate owner records. | Operations Coordinator |
| OWN-CTRL-002 | Owner contact completeness review | Improve communication reliability. | Operations Coordinator |
| OWN-CTRL-003 | Owner-property relationship check | Maintain correct association. | Agent |
| OWN-CTRL-004 | Ownership information status tracking | Improve information transparency. | Operations Coordinator |
| OWN-CTRL-005 | Authorization information review | Reduce risk of unsupported representation. | Sales Manager / Authorized Reviewer |
| OWN-CTRL-006 | Instruction completeness review | Ensure key owner expectations are captured. | Agent |
| OWN-CTRL-007 | Instruction change history | Preserve changes and effective dates. | System / Authorized User |
| OWN-CTRL-008 | Owner withdrawal confirmation | Prevent continued use of withdrawn instructions. | Agent / Sales Manager |
| OWN-CTRL-009 | Owner communication history | Support relationship continuity. | Agent |
| OWN-CTRL-010 | Role-based information access | Protect owner information. | System Administrator |
| OWN-CTRL-011 | Inactive relationship review | Maintain current operational records. | Sales Manager |
| OWN-CTRL-012 | Property instruction consistency check | Reduce conflicting information. | Agent / Operations Coordinator |

## 13. Potential Process Observations

The following are analytical hypotheses, not confirmed findings.

| Observation ID | Potential Observation | Possible Impact | Validation Required |
|---|---|---|---|
| OWN-OBS-001 | Owner information may be captured through different channels. | Inconsistent information. | Yes |
| OWN-OBS-002 | Owner records may be duplicated. | Fragmented relationship history. | Yes |
| OWN-OBS-003 | Ownership and representative details may not be clearly distinguished. | Incorrect ownership understanding. | Yes |
| OWN-OBS-004 | Owner instructions may not be maintained with sufficient history. | Outdated property information. | Yes |
| OWN-OBS-005 | Authorization-related information may be tracked separately. | Delayed operational assessment. | Yes |
| OWN-OBS-006 | Multiple property relationships may be difficult to track. | Incorrect property association. | Yes |
| OWN-OBS-007 | Owner communication history may be fragmented. | Repeated clarification and missed follow-ups. | Yes |
| OWN-OBS-008 | Withdrawal information may not reach all downstream participants promptly. | Continued use of outdated instructions. | Yes |
| OWN-OBS-009 | Owner expectations may not be consistently captured. | Inaccurate property matching. | Yes |
| OWN-OBS-010 | Changes to owner contact details may not be communicated promptly. | Communication delays. | Yes |

## 14. Potential Root Cause Analysis

| Root Cause ID | Potential Root Cause | Category | Related Observations |
|---|---|---|---|
| OWN-RCA-001 | Absence of a centralized owner information repository. | Technology / Data | OWN-OBS-001, OWN-OBS-002 |
| OWN-RCA-002 | Lack of standardized owner registration procedures. | Process | OWN-OBS-001, OWN-OBS-003 |
| OWN-RCA-003 | Lack of defined information ownership and maintenance responsibility. | People / Governance | OWN-OBS-004, OWN-OBS-007 |
| OWN-RCA-004 | Lack of standardized instruction change controls. | Process / Governance | OWN-OBS-004, OWN-OBS-008 |
| OWN-RCA-005 | Inconsistent information capture and validation. | Data / Process | OWN-OBS-005, OWN-OBS-009 |
| OWN-RCA-006 | Limited visibility across owner and property relationships. | Technology / Data | OWN-OBS-006, OWN-OBS-008 |

These root causes are hypotheses to be tested through elicitation and process validation.

## 15. Business Impact Analysis

| Impact ID | Potential Business Impact | Related Process Issue |
|---|---|---|
| OWN-IMP-001 | Increased effort to retrieve owner information. | Fragmented owner records. |
| OWN-IMP-002 | Inconsistent owner communication. | Incomplete contact information. |
| OWN-IMP-003 | Incorrect property-owner association. | Weak relationship tracking. |
| OWN-IMP-004 | Delayed property onboarding. | Missing ownership or supporting information. |
| OWN-IMP-005 | Incorrect property expectations being communicated. | Outdated owner instructions. |
| OWN-IMP-006 | Risk of acting on outdated or withdrawn instructions. | Weak instruction change tracking. |
| OWN-IMP-007 | Reduced management visibility. | Incomplete owner relationship history. |
| OWN-IMP-008 | Rework during property acquisition and matching. | Inconsistent owner and property information. |

## 16. Process Performance Measures

The following KPIs are proposed for future measurement. Baselines and targets have not been established.

| KPI ID | KPI Name | Measurement Formula | Business Purpose |
|---|---|---|---|
| OWN-KPI-001 | Owner Record Completeness Rate | Complete owner records ÷ Total owner records × 100 | Measure owner information quality. |
| OWN-KPI-002 | Duplicate Owner Record Rate | Identified duplicate owner records ÷ Total owner records × 100 | Assess duplication. |
| OWN-KPI-003 | Owner Registration Processing Time | Average time between initial receipt and registration completion | Assess registration efficiency. |
| OWN-KPI-004 | Ownership Information Completion Rate | Records with required ownership information ÷ Records requiring such information × 100 | Assess information completeness. |
| OWN-KPI-005 | Authorization Information Receipt Rate | Records with required supporting information received ÷ Records requiring such information × 100 | Monitor outstanding information. |
| OWN-KPI-006 | Owner Instruction Completeness Rate | Complete instruction records ÷ Total active instruction records × 100 | Assess instruction quality. |
| OWN-KPI-007 | Owner Information Update Time | Average time between receipt of change and record update | Measure update efficiency. |
| OWN-KPI-008 | Owner Instruction Change Recording Rate | Recorded material instruction changes ÷ Total identified material instruction changes × 100 | Measure traceability. |
| OWN-KPI-009 | Owner Withdrawal Update Time | Average time between withdrawal communication and record update | Monitor withdrawal handling. |
| OWN-KPI-010 | Owner Communication History Coverage | Owner records with relevant communication history ÷ Total active owner records × 100 | Assess relationship visibility. |
| OWN-KPI-011 | Pending Owner Information Rate | Owner records with outstanding required information ÷ Total owner records requiring that information × 100 | Monitor pending information. |
| OWN-KPI-012 | Owner Record Retrieval Time | Average time required to retrieve an owner record | Assess information accessibility. |

### 16.1 KPI Governance

- KPI definitions require business-owner validation.
- Baseline values must be established through actual operational data.
- Targets should be approved by the relevant business stakeholders.
- Measurement periods and reporting frequency remain to be defined.
- KPI calculations should use consistent record definitions and reporting rules.

## 17. Process Dependencies and Handoffs

| Dependency ID | Dependent Process | Dependency Description |
|---|---|---|
| OWN-DEP-001 | Property Acquisition and Management | Requires owner and property relationship information. |
| OWN-DEP-002 | Customer Management | May require identification of individuals who participate in multiple business relationships. |
| OWN-DEP-003 | Enquiry Management | May receive property-related enquiries originating from owner interactions. |
| OWN-DEP-004 | Agent Assignment and Coordination | Requires relevant owner and property context for assigned activities. |
| OWN-DEP-005 | Follow-up Management | Requires owner communication and outstanding action information. |
| OWN-DEP-006 | Property Search and Matching | Requires accurate owner instructions and property availability information. |
| OWN-DEP-007 | Site Visit Management | May require owner coordination and property access information. |
| OWN-DEP-008 | Negotiation Management | Requires relevant owner expectations and authorized communication arrangements. |
| OWN-DEP-009 | Transaction Management | Requires accurate owner and property relationship information. |
| OWN-DEP-010 | Management Reporting | Requires reliable owner relationship and property instruction records. |

## 18. Risk Analysis

| Risk ID | Risk Description | Potential Impact | Proposed Mitigation |
|---|---|---|---|
| OWN-RSK-001 | Incorrect owner information is recorded. | Communication and operational errors. | Introduce information review and correction controls. |
| OWN-RSK-002 | Duplicate owner profiles are created. | Fragmented information. | Implement duplicate identification and review. |
| OWN-RSK-003 | Ownership and representation are incorrectly classified. | Incorrect business decisions. | Distinguish owner and representative roles. |
| OWN-RSK-004 | Incomplete authorization information is treated as sufficient. | Operational and legal exposure. | Record receipt and review status separately. |
| OWN-RSK-005 | Outdated instructions remain active. | Incorrect property availability or expectations. | Maintain instruction history and change controls. |
| OWN-RSK-006 | Owner withdrawal is not communicated downstream. | Continued activity on withdrawn instructions. | Introduce withdrawal notification and confirmation. |
| OWN-RSK-007 | Sensitive owner information is accessed inappropriately. | Privacy and security exposure. | Apply access restrictions and auditability. |
| OWN-RSK-008 | Multiple property relationships are incorrectly associated. | Inaccurate records and rework. | Maintain distinct property-owner relationships. |

## 19. Traceability to Business Objectives

| Business Objective | Objective Description | Process Contribution |
|---|---|---|
| OBJ-001 | Centralize Property Information | Provides accurate owner-property relationships. |
| OBJ-002 | Improve Customer Information Management | Supports consistent individual and contact information. |
| OBJ-003 | Improve Enquiry and Lead Tracking | Provides property-owner context for relevant enquiries. |
| OBJ-004 | Improve Follow-up Management | Supports owner communication and outstanding actions. |
| OBJ-005 | Improve Agent Coordination | Provides ownership and instruction information for agent activities. |
| OBJ-008 | Improve Management Reporting | Supports owner relationship and property instruction reporting. |
| OBJ-009 | Reduce Manual Operational Effort | Provides opportunities to standardize owner information management. |

## 20. Elicitation and Validation Questions

The following questions are intended for future stakeholder elicitation. They are not represented as questions already asked or answered.

### 20.1 Owner Identification and Registration

| Question ID | Question | Intended Stakeholder |
|---|---|---|
| OQ-201 | Through which channels do property owners typically approach the consultancy? | STK-002, STK-003 |
| OQ-202 | Who is responsible for registering a new owner? | STK-002, STK-004 |
| OQ-203 | What information is required to create an owner record? | STK-002, STK-004 |
| OQ-204 | How are duplicate owner records currently identified? | STK-002, STK-004 |
| OQ-205 | Can the same person be both a property owner and a customer? | STK-002, STK-003 |

### 20.2 Ownership and Representation

| Question ID | Question | Intended Stakeholder |
|---|---|---|
| OQ-206 | How is ownership information currently collected? | STK-002, STK-003 |
| OQ-207 | How are joint owners represented in the current process? | STK-002, STK-003 |
| OQ-208 | How are brokers or authorized representatives distinguished from owners? | STK-002, STK-003 |
| OQ-209 | What supporting information is required before proceeding with property onboarding? | STK-002 |
| OQ-210 | Who reviews ownership or representation information? | STK-001, STK-002 |

### 20.3 Owner Instructions and Communication

| Question ID | Question | Intended Stakeholder |
|---|---|---|
| OQ-211 | How are selling and rental expectations recorded? | STK-002, STK-003 |
| OQ-212 | How are owner instructions updated when expectations change? | STK-002, STK-003 |
| OQ-213 | How are owner communication records maintained? | STK-003, STK-004 |
| OQ-214 | How are outstanding owner commitments tracked? | STK-002, STK-003 |
| OQ-215 | How is owner withdrawal communicated to other operational participants? | STK-002, STK-003 |

### 20.4 Process Governance and Reporting

| Question ID | Question | Intended Stakeholder |
|---|---|---|
| OQ-216 | Who owns the overall owner management process? | STK-001, STK-002 |
| OQ-217 | What approval controls apply to owner information changes? | STK-001, STK-002 |
| OQ-218 | What owner-related information is required in management reports? | STK-001, STK-002 |
| OQ-219 | What recurring issues occur during owner registration and information maintenance? | STK-002, STK-003, STK-004 |
| OQ-220 | What retention and access rules apply to owner information? | STK-001, STK-002, STK-009 |

## 21. Assumptions

| Assumption ID | Assumption | Validation Status |
|---|---|---|
| OWN-ASM-001 | Property owners and sellers are relevant participants in the consultancy's business model. | Pending |
| OWN-ASM-002 | Owner information is captured before or during property onboarding. | Pending |
| OWN-ASM-003 | One owner may be associated with multiple properties. | Pending |
| OWN-ASM-004 | A property may have multiple owners. | Pending |
| OWN-ASM-005 | A person providing property information may be an authorized representative rather than the owner. | Pending |
| OWN-ASM-006 | Owners may provide both sale and rental instructions. | Pending |
| OWN-ASM-007 | Owner instructions may change over time. | Pending |
| OWN-ASM-008 | Owner communication history is relevant to operational continuity. | Pending |
| OWN-ASM-009 | Supporting information may be requested before certain property activities proceed. | Pending |
| OWN-ASM-010 | Owner withdrawal should be reflected in relevant downstream records. | Pending |

## 22. Constraints

| Constraint ID | Constraint | Implication |
|---|---|---|
| OWN-CON-001 | Actual owner registration procedures are unknown. | Current-state workflow requires validation. |
| OWN-CON-002 | Existing data repositories are not confirmed. | Data migration and integration cannot yet be assessed. |
| OWN-CON-003 | Actual ownership verification practices are unknown. | Legal and operational controls remain subject to review. |
| OWN-CON-004 | Organizational responsibilities are not confirmed. | Role assignments are provisional. |
| OWN-CON-005 | Existing owner communication channels are unknown. | Communication workflow remains indicative. |
| OWN-CON-006 | Data retention requirements are not confirmed. | Archival and deletion rules remain undefined. |
| OWN-CON-007 | Applicable privacy and access policies require stakeholder and legal review. | Final controls cannot yet be specified. |

## 23. Dependencies

| Dependency ID | Dependency | Description |
|---|---|---|
| OWN-DEP-011 | Stakeholder availability | Required to validate the actual owner management process. |
| OWN-DEP-012 | Existing owner records | Required to assess current data quality and duplication. |
| OWN-DEP-013 | Property information | Required to understand owner-property relationships. |
| OWN-DEP-014 | Business rules | Required to establish actual registration and instruction controls. |
| OWN-DEP-015 | Supporting document requirements | Required to understand authorization-related information handling. |
| OWN-DEP-016 | Privacy and retention policies | Required to establish data governance requirements. |
| OWN-DEP-017 | Downstream process validation | Required to confirm property acquisition and operational handoffs. |
| OWN-DEP-018 | Management reporting expectations | Required to validate owner-related performance measures. |

## 24. Entry and Exit Criteria

### 24.1 Entry Criteria

- Business context and scope have been established.
- Owner and seller management has been identified as a relevant process group.
- Relevant stakeholders have been provisionally identified.
- Related process boundaries have been documented.
- Process analysis framework is available.

### 24.2 Exit Criteria

- Owner identification and registration activities are documented.
- Ownership and representation handling is analyzed.
- Owner instruction management is documented.
- Owner relationship maintenance is considered.
- Decision points and exceptions are identified.
- Information requirements are documented.
- Proposed controls and KPIs are identified.
- Dependencies and handoffs are documented.
- Elicitation questions are prepared.
- Assumptions and validation needs are recorded.
- The process is ready for diagram development and subsequent validation.

## 25. Conclusion

This document establishes a structured analytical view of Property Owner and Seller Management for the PropConnect simulated portfolio project.

The analysis covers owner identification, registration, ownership and representation information, property-related instructions, authorization information tracking, owner relationship maintenance, and communication history.

The process is an important upstream dependency for property acquisition and management. Reliable owner information and clearly recorded instructions can support property onboarding, agent coordination, property matching, and downstream transaction activities.

The documented process, rules, controls, data requirements, and performance measures are proposed analytical constructs. They must be validated before being treated as actual business practices or approved requirements.

**Recommended next activity:** Develop the corresponding AS-IS Property Owner and Seller Management Process Diagram and then continue with the Property Acquisition and Management process analysis.

---

## 26. Document Review and Approval

| Review Role | Name | Status |
|---|---|---|
| Prepared By – Business Analyst | Rushikesh Gaikwad | Prepared |
| Business Owner / Sponsor | To Be Confirmed | Pending |
| Sales Manager | To Be Confirmed | Pending |
| Operations Representative | To Be Confirmed | Pending |

**Approval Note:** This document is part of a simulated portfolio case study. No actual stakeholder review, client approval, or operational validation is claimed.

---

**End of Document**

**Document ID:** PC-PA-013  
**Version:** 1.0  
**Prepared By:** Rushikesh Gaikwad – Business Analyst  
**Project:** PropConnect – Real Estate Consultancy Operations Management Platform
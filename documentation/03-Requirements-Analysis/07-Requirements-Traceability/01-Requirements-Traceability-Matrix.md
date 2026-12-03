

# Requirements Traceability Matrix (RTM)

## PropConnect – Real Estate Consultancy Operations Management Platform

---

## 1. Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-RA-008 |
| Document Name | Requirements Traceability Matrix |
| Project Name | PropConnect |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 18 January 2027 |
| Last Updated | 18 January 2027 |
| Document Status | Draft – For Analysis and Validation |
| Review Status | Pending Review |
| Approval Status | Pending Business Validation |
| Classification | Project Documentation |

### 1.1 Version History

| Version | Date | Author | Description |
|---|---|---|---|
| 1.0 | 18 January 2027 | Rushikesh Gaikwad | Initial requirements traceability matrix and governance framework. |

---

## 2. Purpose

The purpose of this document is to establish end-to-end traceability across the PropConnect requirements lifecycle.

The Requirements Traceability Matrix (RTM) connects business objectives and identified business needs with requirements, business rules, user stories, use cases, process gaps and future testing activities.

It will help ensure that:

- Every requirement has a clear business justification.
- Every requirement is associated with an appropriate business objective.
- Functional requirements are represented in relevant user stories and use cases.
- Business rules are reflected in solution behaviour.
- Requirements can be traced to their originating process gaps.
- Requirements can be verified through test scenarios.
- Changes can be assessed for downstream impact.
- Unnecessary or unsupported functionality can be identified.
- Requirements coverage can be monitored throughout Agile delivery.

## 3. Scope

This RTM covers the following project documentation:

| Document ID | Document Name | Traceability Contribution |
|---|---|---|
| PC-PI-003 | Business Objectives and Success Measures | Business objectives and expected outcomes |
| PC-PI-005 | Project Scope Statement | Scope boundaries and deliverables |
| PC-PI-006 | Project Charter | Project objectives and authorization context |
| PC-BAP-005 | Requirements Management Plan | Requirements identification and traceability standards |
| PC-PA-057 | Consolidated Gap Register | Candidate process gaps |
| PC-PA-072 | Consolidated Gap Prioritization and Improvement Roadmap | Improvement initiatives |
| PC-RA-001 | Requirements Derivation and Traceability Framework | Requirement identification and traceability rules |
| PC-RA-002 | Business Requirements Document | Business requirements |
| PC-RA-003 | Functional Requirements Specification | Functional requirements |
| PC-RA-004 | Non-Functional Requirements Specification | Non-functional requirements |
| PC-RA-005 | Business Rules Catalogue | Business rules |
| PC-RA-006 | User Stories Catalogue | User stories and acceptance criteria |
| PC-RA-007 | Use Case Catalogue and Specifications | Use cases and interaction flows |

The RTM will be maintained as the project evolves.

---

## 4. Traceability Framework

### 4.1 Traceability Hierarchy

The proposed requirements traceability hierarchy is:

1. Business Objectives
2. Business Requirements
3. Process Gaps and Improvement Initiatives
4. Functional and Non-Functional Requirements
5. Business Rules
6. User Stories
7. Acceptance Criteria
8. Use Cases
9. Solution Design Components
10. Test Scenarios and Test Cases

The hierarchy supports both forward and backward traceability.

### 4.2 Forward Traceability

Forward traceability confirms that business needs are translated into implementable and testable solution capabilities.

Example:

Business Objective → Business Requirement → Functional Requirement → User Story → Use Case → Test Case

### 4.3 Backward Traceability

Backward traceability confirms that every proposed solution capability has a valid business justification.

Example:

Functional Requirement → Business Requirement → Business Objective

A requirement without a valid business justification must be reviewed before being accepted into the delivery backlog.

### 4.4 Horizontal Traceability

Horizontal traceability identifies relationships between requirements at the same level or across related business modules.

Examples:

- Customer management and enquiry management.
- Lead management and opportunity management.
- Property matching and site visit management.
- Negotiation management and transaction coordination.
- User access management and reporting visibility.

---

## 5. Identifier Standards

The following identifier standards are used across project documentation.

| Requirement Type | Prefix | Example |
|---|---|---|
| Business Requirement | BR | BR-001 |
| Strategic Requirement | STR | STR-001 |
| Functional Requirement | FR | FR-001 |
| Non-Functional Requirement | NFR | NFR-001 |
| Business Rule | BRL | BRL-001 |
| User Story | US | US-001 |
| Acceptance Criterion | AC | AC-001 |
| Test Requirement | TR | TR-001 |
| Process Gap | GAP | GAP-001 |
| Improvement Initiative | IMP | IMP-001 |
| Use Case | UC | UC-001 |
| Business Objective | OBJ | OBJ-001 |
| Process Group | PG | PG-001 |

Identifiers must remain unique and must not be reused after a requirement is withdrawn.

### 5.1 Relationship Between Identifiers

One business requirement may be supported by multiple functional requirements.

One functional requirement may be implemented through multiple user stories.

One user story may be supported by multiple acceptance criteria.

One use case may realize multiple functional requirements.

One test case may verify multiple related requirements, provided that the test coverage is clearly recorded.

---

## 6. Traceability Status Definitions

| Status | Description |
|---|---|
| Draft | Requirement or relationship is being prepared. |
| Under Analysis | Requirement is being examined for completeness and feasibility. |
| Pending Validation | Relationship or requirement requires business validation. |
| Validated | Requirement or relationship has been reviewed and accepted by the appropriate authority. |
| Approved | Formal authorization has been obtained. |
| In Backlog | Requirement has been included in the delivery backlog. |
| In Development | Implementation is in progress. |
| Implemented | Functionality has been developed. |
| Under Testing | Verification is in progress. |
| Passed | Applicable verification has passed. |
| Failed | Verification has identified an issue. |
| Deferred | Requirement is intentionally postponed. |
| Rejected | Requirement has been formally rejected. |
| Withdrawn | Requirement is no longer applicable. |

The status of a traceability relationship must not be confused with the status of the requirement itself.

---

## 7. Business Objective Register

The following objectives are the foundation of the traceability model.

| Objective ID | Business Objective | Description |
|---|---|---|
| OBJ-001 | Centralize Property Information | Maintain structured property records and improve information accessibility. |
| OBJ-002 | Improve Customer Information Management | Maintain consistent customer profiles and related information. |
| OBJ-003 | Improve Enquiry and Lead Tracking | Provide visibility into enquiries, qualification and potential business. |
| OBJ-004 | Improve Follow-up Management | Support structured scheduling, execution and monitoring of activities. |
| OBJ-005 | Improve Agent Coordination | Improve assignment visibility, responsibility and operational coordination. |
| OBJ-006 | Standardize Site Visit Coordination | Support structured scheduling and outcome tracking. |
| OBJ-007 | Improve Negotiation and Transaction Tracking | Improve visibility into commercial discussions and transaction progress. |
| OBJ-008 | Improve Management Reporting | Provide consistent operational and management information. |
| OBJ-009 | Reduce Manual Operational Effort | Reduce avoidable manual coordination and improve process consistency. |

---

## 8. Business Requirement Traceability

### 8.1 Business Requirements to Objectives

The following matrix provides a high-level mapping of business requirements to their supporting objectives.

| Business Requirement Area | Supporting Objective | Source Document |
|---|---|---|
| Property information centralization | OBJ-001 | PC-RA-002 |
| Property owner information management | OBJ-001, OBJ-009 | PC-RA-002 |
| Customer information management | OBJ-002 | PC-RA-002 |
| Enquiry management | OBJ-003 | PC-RA-002 |
| Lead and opportunity tracking | OBJ-003, OBJ-007 | PC-RA-002 |
| Agent coordination | OBJ-005 | PC-RA-002 |
| Follow-up tracking | OBJ-004 | PC-RA-002 |
| Property search and matching | OBJ-001, OBJ-007 | PC-RA-002 |
| Site visit coordination | OBJ-006 | PC-RA-002 |
| Negotiation tracking | OBJ-007 | PC-RA-002 |
| Transaction coordination | OBJ-007 | PC-RA-002 |
| Management reporting | OBJ-008 | PC-RA-002 |
| User and access administration | OBJ-009 | PC-RA-002 |
| Auditability and data governance | OBJ-008, OBJ-009 | PC-RA-002 |

**Note:** This is an area-level mapping. Exact individual BR identifiers must be maintained in the detailed requirement-level register as the BRD is refined.

---

## 9. Process Gap to Improvement Initiative Traceability

The consolidated gap register contains 150 candidate process gaps.

The following table establishes the relationship between process groups and improvement initiatives.

| Process Group | Process Area | Gap ID Range | Primary Improvement Theme |
|---|---|---|---|
| PG-001 | Property Acquisition and Management | GAP-001–008 | Property data and lifecycle control |
| PG-002 | Property Owner and Seller Management | GAP-009–017 | Owner profile and relationship governance |
| PG-003 | Customer Management | GAP-018–026 | Customer identity and information management |
| PG-004 | Enquiry Management | GAP-027–038 | Enquiry capture, ownership and lifecycle |
| PG-005 | Lead and Opportunity Management | GAP-039–050 | Qualification and pipeline governance |
| PG-006 | Agent Assignment and Coordination | GAP-051–060 | Assignment and responsibility management |
| PG-007 | Follow-up Management | GAP-061–072 | Activity scheduling and monitoring |
| PG-008 | Property Search and Matching | GAP-073–084 | Requirement-based property discovery |
| PG-009 | Site Visit Management | GAP-085–096 | Visit scheduling and outcome tracking |
| PG-010 | Negotiation Management | GAP-097–108 | Offer and negotiation governance |
| PG-011 | Transaction Management | GAP-109–122 | Transaction milestone coordination |
| PG-012 | Management Reporting | GAP-123–136 | Reporting and performance visibility |
| PG-013 | User and Access Administration | GAP-137–150 | Identity, authorization and audit governance |

### 9.1 Improvement Initiative Mapping

| Initiative ID | Improvement Initiative | Related Process Groups |
|---|---|---|
| IMP-001 | Centralized Identity and Access Governance | PG-013 |
| IMP-002 | Standardized Property and Owner Information Management | PG-001, PG-002 |
| IMP-003 | Centralized Customer Information Management | PG-003 |
| IMP-004 | Standardized Enquiry and Lead Lifecycle Management | PG-004, PG-005 |
| IMP-005 | Agent Assignment and Responsibility Management | PG-006 |
| IMP-006 | Centralized Follow-up and Activity Management | PG-007 |
| IMP-007 | Structured Property Search and Matching | PG-001, PG-003, PG-008 |
| IMP-008 | Standardized Site Visit Coordination | PG-009 |
| IMP-009 | Negotiation and Offer Governance | PG-010 |
| IMP-010 | Transaction Coordination and Milestone Tracking | PG-011 |
| IMP-011 | Management Reporting and Business Intelligence | PG-012 |
| IMP-012 | Cross-Process Data Governance and Auditability | PG-001 to PG-013 |

Detailed gap-to-initiative mappings must be maintained against the individual gap records in PC-PA-058 to PC-PA-070 and the consolidated register PC-PA-057.

---

## 10. Functional Requirement Traceability

### 10.1 Functional Module Mapping

| Functional Module | Related Process Groups | Primary Use Cases |
|---|---|---|
| Authentication and Access Management | PG-013 | UC-001, UC-002 |
| Dashboard and Overview | PG-012 | UC-003 |
| Property Management | PG-001 | UC-004 |
| Property Owner Management | PG-002 | UC-005 |
| Customer Management | PG-003 | UC-006 |
| Enquiry Management | PG-004 | UC-007 |
| Lead and Opportunity Management | PG-005 | UC-008, UC-009 |
| Agent Assignment and Coordination | PG-006 | UC-010 |
| Follow-up Management | PG-007 | UC-011 |
| Property Search and Matching | PG-008 | UC-012 |
| Site Visit Management | PG-009 | UC-013 |
| Negotiation Management | PG-010 | UC-014 |
| Transaction Management | PG-011 | UC-015 |
| Reports and Analytics | PG-012 | UC-003, UC-016 |
| Administrative Configuration | PG-013 | UC-002, UC-017, UC-018 |

### 10.2 Functional Requirement Coverage Register

| Requirement Area | FRD Reference | User Story Reference | Use Case Reference | Coverage Status |
|---|---|---|---|---|
| User authentication | PC-RA-003 – Authentication section | US-001 | UC-001 | Mapped |
| User administration | PC-RA-003 – User administration section | US-002 to US-004 | UC-002 | Mapped |
| Dashboard | PC-RA-003 – Dashboard section | US-005 to US-007 | UC-003 | Mapped |
| Property management | PC-RA-003 – Property section | US-008 to US-011 | UC-004 | Mapped |
| Owner management | PC-RA-003 – Owner section | US-012 to US-014 | UC-005 | Mapped |
| Customer management | PC-RA-003 – Customer section | US-015 to US-017 | UC-006 | Mapped |
| Enquiry management | PC-RA-003 – Enquiry section | US-018 to US-020 | UC-007 | Mapped |
| Lead management | PC-RA-003 – Lead section | US-021 to US-023 | UC-008 | Mapped |
| Opportunity management | PC-RA-003 – Opportunity section | US-024 to US-025 | UC-009 | Mapped |
| Agent assignment | PC-RA-003 – Agent section | US-026 to US-028 | UC-010 | Mapped |
| Follow-up management | PC-RA-003 – Follow-up section | US-029 to US-032 | UC-011 | Mapped |
| Property matching | PC-RA-003 – Matching section | US-033 to US-036 | UC-012 | Mapped |
| Site visits | PC-RA-003 – Site visit section | US-037 to US-040 | UC-013 | Mapped |
| Negotiation | PC-RA-003 – Negotiation section | US-041 to US-044 | UC-014 | Mapped |
| Transaction management | PC-RA-003 – Transaction section | US-045 to US-048 | UC-015 | Mapped |
| Reporting | PC-RA-003 – Reporting section | US-049 to US-052 | UC-016 | Mapped |
| Configuration | PC-RA-003 – Administration section | US-053, US-054 | UC-017 | Mapped |
| Audit history | PC-RA-003 – Audit section | US-055 | UC-018 | Mapped |

**Traceability note:** The table maps functional requirement areas to corresponding FRD sections rather than inventing individual FR identifiers. Exact FR identifiers must be populated from PC-RA-003 during detailed requirement-level reconciliation.

---

## 11. Business Rule Traceability

Business rules govern the expected behaviour of the solution and must be linked to the functional capabilities they constrain.

| Business Rule Range | Business Area | Primary Use Cases |
|---|---|---|
| BRL-001–012 | User and Access Administration | UC-001, UC-002, UC-018 |
| BRL-013–026 | Property Acquisition and Management | UC-004 |
| BRL-027–036 | Property Owner and Seller Management | UC-005 |
| BRL-037–047 | Customer Management | UC-006 |
| BRL-048–061 | Enquiry Management | UC-007, UC-008 |
| BRL-062–077 | Lead and Opportunity Management | UC-008, UC-009 |
| BRL-078–086 | Agent Assignment and Coordination | UC-010 |
| BRL-087–098 | Follow-up Management | UC-011 |
| BRL-099–109 | Property Search and Matching | UC-012 |
| BRL-110–121 | Site Visit Management | UC-013 |
| BRL-122–133 | Negotiation Management | UC-014 |
| BRL-134–146 | Transaction Management | UC-015 |
| BRL-147–156 | Management Reporting | UC-003, UC-016 |
| BRL-157–166 | Cross-Process Data Governance | UC-001 to UC-018, where applicable |

Individual rule-to-requirement mappings must be maintained as detailed functional requirements are reconciled.

---

## 12. Non-Functional Requirement Traceability

| NFR Category | Applicable Business Areas | Related Use Cases |
|---|---|---|
| Security and Authentication | All protected modules | UC-001 to UC-018 |
| Privacy and Data Protection | Customer, owner and business records | UC-004 to UC-016 |
| Performance | Search, dashboards and reporting | UC-003, UC-012, UC-016 |
| Availability | Overall platform | UC-001 to UC-018 |
| Reliability | Record creation and updates | UC-004 to UC-017 |
| Usability and Accessibility | User interfaces and workflows | UC-001 to UC-018 |
| Data Integrity | Business records and relationships | UC-004 to UC-015 |
| Auditability | Business and administrative changes | UC-002, UC-004 to UC-018 |
| Maintainability | Application configuration and modules | UC-002, UC-017 |
| Compatibility | Supported browsers and devices | UC-001 to UC-018 |
| Backup and Recovery | Platform data | All data-related use cases |
| Logging and Monitoring | Security and application operations | UC-001 to UC-018 |

Exact NFR identifiers and test mappings must be maintained using PC-RA-004.

---

## 13. User Story and Acceptance Criteria Traceability

Each user story must have measurable acceptance criteria.

The following mapping provides the initial coverage structure.

| User Story Range | Functional Area | Primary Use Cases |
|---|---|---|
| US-001–004 | Authentication and User Administration | UC-001, UC-002 |
| US-005–007 | Dashboard | UC-003 |
| US-008–011 | Property Management | UC-004 |
| US-012–014 | Owner Management | UC-005 |
| US-015–017 | Customer Management | UC-006 |
| US-018–020 | Enquiry Management | UC-007 |
| US-021–023 | Lead Qualification | UC-008 |
| US-024–025 | Opportunity Management | UC-009 |
| US-026–028 | Agent Assignment | UC-010 |
| US-029–032 | Follow-up Management | UC-011 |
| US-033–036 | Property Search and Matching | UC-012 |
| US-037–040 | Site Visit Management | UC-013 |
| US-041–044 | Negotiation Management | UC-014 |
| US-045–048 | Transaction Management | UC-015 |
| US-049–052 | Reporting | UC-016 |
| US-053–054 | Configuration | UC-017 |
| US-055 | Audit History | UC-018 |

Acceptance criteria must be linked to their parent user story using the AC identifier assigned in PC-RA-006.

---

## 14. Test Traceability Framework

Testing traceability will be expanded when the test design stage begins.

### 14.1 Test Requirement Structure

The following identifiers will be used:

| Test Artifact | Identifier | Example |
|---|---|---|
| Test Requirement | TR | TR-001 |
| Test Scenario | TS | TS-001 |
| Test Case | TC | TC-001 |
| Defect | DEF | DEF-001 |
| Test Execution | TE | TE-001 |

### 14.2 Test Coverage Expectations

Every approved functional requirement should have at least one applicable verification scenario.

Testing should cover:

- Positive scenarios.
- Negative scenarios.
- Alternative workflows.
- Exception handling.
- Role and permission restrictions.
- Data validation.
- Business rule enforcement.
- Audit history.
- Cross-module relationships.
- Relevant non-functional requirements.

### 14.3 Example Test Traceability

| Business Capability | Use Case | Example Test Scenario | Expected Verification |
|---|---|---|---|
| User authentication | UC-001 | Valid user login | Authorized session is established. |
| Property creation | UC-004 | Create property with valid information | Property record is created. |
| Duplicate detection | UC-004 | Submit a potentially duplicate property | Potential duplicate is identified. |
| Customer management | UC-006 | Create customer profile | Customer profile is saved. |
| Enquiry conversion | UC-008 | Convert eligible enquiry into lead | Lead is created and source enquiry remains traceable. |
| Opportunity management | UC-009 | Create multiple opportunities for a customer | Distinct opportunities are maintained. |
| Follow-up management | UC-011 | Complete a failed contact attempt | Activity is completed with the correct outcome. |
| Property matching | UC-012 | Search properties using customer requirements | Eligible matching records are returned. |
| Site visit management | UC-013 | Reschedule a visit | New schedule is saved and previous schedule is retained. |
| Negotiation | UC-014 | Record a counteroffer | New offer version is maintained. |
| Transaction management | UC-015 | Record a delayed milestone | Delay is recorded and visible to authorized users. |
| Reporting | UC-016 | Generate an operational report | Report reflects authorized recorded data. |
| Access administration | UC-002 | Deactivate an internal account | Access is revoked while historical records remain preserved. |

These are proposed test scenarios, not executed test results.

---

## 15. Detailed RTM Maintenance Structure

As detailed requirement-level mapping is reconciled, the following columns will be maintained in the master RTM.

| Column | Description |
|---|---|
| RTM ID | Unique traceability row identifier |
| Objective ID | Supporting business objective |
| Business Requirement ID | Parent business requirement |
| Process Gap ID | Originating process gap |
| Improvement Initiative ID | Related improvement initiative |
| Functional Requirement ID | Related functional requirement |
| NFR ID | Applicable non-functional requirement |
| Business Rule ID | Applicable business rule |
| User Story ID | Related Agile backlog item |
| Acceptance Criterion ID | Verifiable acceptance condition |
| Use Case ID | Relevant system interaction |
| Test Scenario ID | Verification scenario |
| Test Case ID | Detailed test case |
| Priority | Requirement priority |
| Requirement Status | Current requirement lifecycle status |
| Validation Status | Business validation status |
| Implementation Status | Development status |
| Test Status | Verification status |
| Comments | Additional clarification |

### 15.1 Sample RTM Rows

| RTM ID | Objective | Business Area | Process Gap | Improvement Initiative | Use Case | Status |
|---|---|---|---|---|---|---|
| RTM-001 | OBJ-001 | Property Management | GAP-001 | IMP-002 | UC-004 | Pending Validation |
| RTM-002 | OBJ-001 | Owner Management | GAP-009 | IMP-002 | UC-005 | Pending Validation |
| RTM-003 | OBJ-002 | Customer Management | GAP-018 | IMP-003 | UC-006 | Pending Validation |
| RTM-004 | OBJ-003 | Enquiry Management | GAP-027 | IMP-004 | UC-007 | Pending Validation |
| RTM-005 | OBJ-003 | Lead Management | GAP-039 | IMP-004 | UC-008 | Pending Validation |
| RTM-006 | OBJ-005 | Agent Assignment | GAP-051 | IMP-005 | UC-010 | Pending Validation |
| RTM-007 | OBJ-004 | Follow-up Management | GAP-061 | IMP-006 | UC-011 | Pending Validation |
| RTM-008 | OBJ-007 | Property Matching | GAP-073 | IMP-007 | UC-012 | Pending Validation |
| RTM-009 | OBJ-006 | Site Visit Management | GAP-085 | IMP-008 | UC-013 | Pending Validation |
| RTM-010 | OBJ-007 | Negotiation Management | GAP-097 | IMP-009 | UC-014 | Pending Validation |
| RTM-011 | OBJ-007 | Transaction Management | GAP-109 | IMP-010 | UC-015 | Pending Validation |
| RTM-012 | OBJ-008 | Management Reporting | GAP-123 | IMP-011 | UC-016 | Pending Validation |
| RTM-013 | OBJ-009 | User and Access Administration | GAP-137 | IMP-001 | UC-002 | Pending Validation |

These sample rows demonstrate the traceability structure. They do not replace the detailed requirement-level matrix.

---

## 16. Traceability Quality Controls

The following controls will be applied during requirements refinement.

| Control ID | Quality Control | Expected Result |
|---|---|---|
| TCQ-001 | Every business requirement must link to at least one business objective. | Business justification established. |
| TCQ-002 | Every functional requirement must link to an appropriate business or strategic requirement. | Requirement origin is identifiable. |
| TCQ-003 | Every functional requirement must have an implementation or design mapping. | Solution coverage is visible. |
| TCQ-004 | Applicable business rules must be linked to affected functionality. | Business behaviour remains consistent. |
| TCQ-005 | User stories must have testable acceptance criteria. | Backlog items are verifiable. |
| TCQ-006 | Use cases must support relevant functional requirements. | User-system interactions are covered. |
| TCQ-007 | Approved requirements must have test coverage. | Verification can be planned. |
| TCQ-008 | Every change must be assessed for downstream impact. | Traceability remains consistent. |
| TCQ-009 | Duplicate requirements must be identified. | Avoid unnecessary scope duplication. |
| TCQ-010 | Orphan requirements must be reviewed. | Unsupported requirements are identified. |
| TCQ-011 | Deferred and withdrawn requirements must retain their history. | Requirement decisions remain traceable. |
| TCQ-012 | Requirement versions must be controlled. | Changes can be reviewed and compared. |

---

## 17. Orphan and Coverage Analysis

### 17.1 Orphan Requirement Types

An orphan requirement is a requirement without an appropriate relationship to another relevant project artifact.

Examples include:

- Business requirement without an objective.
- Functional requirement without a business justification.
- User story without a supporting requirement.
- Business rule without an affected business process.
- Use case without a supporting functional requirement.
- Test case without a requirement or acceptance criterion.

### 17.2 Coverage Measures

The following measures will be used to monitor traceability quality.

| Metric | Calculation |
|---|---|
| Business Requirement Traceability Coverage | Business requirements linked to objectives / Total business requirements × 100 |
| Functional Requirement Traceability Coverage | Functional requirements linked to business requirements / Total functional requirements × 100 |
| User Story Coverage | User stories linked to requirements / Total user stories × 100 |
| Use Case Coverage | Use cases linked to functional requirements / Total use cases × 100 |
| Test Coverage | Approved requirements with test coverage / Total approved testable requirements × 100 |
| Orphan Requirement Count | Number of requirements without required traceability relationships |

Baseline values and targets will be established after the detailed RTM is populated and reviewed.

---

## 18. Change Impact Assessment

Any proposed requirement change must be assessed against its traceability relationships.

### 18.1 Impact Assessment Dimensions

1. Business objective impact.
2. Business requirement impact.
3. Process gap and improvement initiative impact.
4. Functional requirement impact.
5. Non-functional requirement impact.
6. Business rule impact.
7. User story and acceptance criteria impact.
8. Use case and process flow impact.
9. Data model impact.
10. Wireframe and interface impact.
11. Technical architecture impact.
12. Test coverage impact.
13. Delivery scope and priority impact.

### 18.2 Change Impact Example

**Example:** A change is proposed to restrict property record visibility by assigned agent.

| Impact Area | Potential Impact |
|---|---|
| Business Objective | OBJ-009 |
| Business Requirements | Property and access governance requirements |
| Functional Requirements | Property access and authorization functionality |
| Business Rules | Relevant property access and user permission rules |
| User Stories | Property access-related stories |
| Use Cases | UC-002, UC-004 |
| NFR | Security and privacy requirements |
| UI Design | Property list and record visibility |
| Data Design | Assignment and access relationship |
| Testing | Authorized and unauthorized access scenarios |

This example illustrates the assessment method and does not represent an approved change.

---

## 19. Agile Requirements Traceability Governance

Traceability will be maintained throughout Agile delivery.

| Agile Activity | Traceability Responsibility |
|---|---|
| Backlog Creation | Link stories to originating requirements. |
| Backlog Refinement | Validate story completeness and dependencies. |
| Sprint Planning | Confirm selected stories have clear acceptance criteria. |
| Development | Maintain links between stories and solution components. |
| Code Review | Confirm implementation aligns with approved requirements. |
| Testing | Link test cases to requirements and acceptance criteria. |
| Sprint Review | Demonstrate implemented functionality against expected outcomes. |
| Change Management | Update affected traceability relationships. |
| Release Planning | Confirm required scope and verification coverage. |
| Retrospective | Identify improvements to requirements and traceability practices. |

### 19.1 Roles and Responsibilities

| Role | Responsibility |
|---|---|
| Business Analyst | Owns requirements traceability and relationship maintenance. |
| Product Owner / Business Representative | Validates business priority and requirement value. |
| Project Manager / Delivery Lead | Monitors scope, dependencies and delivery impacts. |
| Development Team | Maintains solution implementation references. |
| QA Team | Maintains test traceability and verification status. |
| System Administrator | Supports access to controlled project records where applicable. |

---

## 20. Assumptions

| ID | Assumption | Validation Required |
|---|---|---|
| ASM-RTM-001 | Existing project objectives remain the source of business justification. | Confirm objectives. |
| ASM-RTM-002 | Requirement identifiers remain consistent across documents. | Validate identifier registers. |
| ASM-RTM-003 | The FRD remains the primary source of detailed functional requirements. | Confirm requirement catalogue. |
| ASM-RTM-004 | User stories will be refined during Agile backlog development. | Confirm backlog governance. |
| ASM-RTM-005 | Use cases will be updated as solution behaviour is refined. | Confirm use case validation. |
| ASM-RTM-006 | Test cases will be linked to approved requirements. | Confirm QA traceability approach. |
| ASM-RTM-007 | Process gaps remain candidate items until validated. | Confirm process analysis findings. |
| ASM-RTM-008 | Requirement relationships may change during refinement. | Maintain version control. |

---

## 21. Constraints and Dependencies

### 21.1 Constraints

- Detailed requirement-level mapping depends on reconciliation of individual requirement identifiers.
- Some process gaps remain unvalidated.
- Business approval is pending.
- Numeric performance targets are not yet established.
- Implementation and test traceability will be expanded during solution delivery.

### 21.2 Dependencies

| Dependency ID | Dependency | Impact |
|---|---|---|
| DEP-RTM-001 | PC-RA-002 – BRD | Business requirement source |
| DEP-RTM-002 | PC-RA-003 – FRD | Functional requirement source |
| DEP-RTM-003 | PC-RA-004 – NFR Specification | Non-functional requirement source |
| DEP-RTM-004 | PC-RA-005 – Business Rules Catalogue | Business rule relationships |
| DEP-RTM-005 | PC-RA-006 – User Stories Catalogue | Story and acceptance criteria mapping |
| DEP-RTM-006 | PC-RA-007 – Use Case Catalogue | Use case relationships |
| DEP-RTM-007 | PC-PA-057 – Consolidated Gap Register | Process gap origin |
| DEP-RTM-008 | PC-PA-072 – Improvement Roadmap | Improvement initiative relationships |
| DEP-RTM-009 | Solution Design Documents | Implementation traceability |
| DEP-RTM-010 | Test Strategy and Test Cases | Verification traceability |

---

## 22. Open Questions

| Question ID | Open Question | Impact |
|---|---|---|
| OQ-RTM-001 | Are all business requirement identifiers finalized? | BR traceability |
| OQ-RTM-002 | Are all functional requirement identifiers reconciled? | FR traceability |
| OQ-RTM-003 | Are all user story identifiers and acceptance criteria consistent? | Agile traceability |
| OQ-RTM-004 | Are all use cases mapped to detailed functional requirements? | Use case coverage |
| OQ-RTM-005 | Which process gaps will be accepted into the initial release? | Scope and backlog |
| OQ-RTM-006 | What test management structure will be used? | Test traceability |
| OQ-RTM-007 | Will a spreadsheet or requirements management tool maintain the detailed RTM? | Traceability administration |
| OQ-RTM-008 | What approval authority will govern requirement changes? | Change control |
| OQ-RTM-009 | What traceability coverage threshold will be adopted? | Quality governance |
| OQ-RTM-010 | What evidence will be required to close a requirement? | Verification and acceptance |

---

## 23. Review and Validation Checklist

| Review Item | Status |
|---|---|
| Traceability framework defined | Completed |
| Identifier standards documented | Completed |
| Business objectives mapped | Completed |
| Process gap relationships established at process-group level | Completed |
| Improvement initiative relationships established | Completed |
| Functional module mapping documented | Completed |
| Business rule mapping documented at range level | Completed |
| User story mapping documented | Completed |
| Use case mapping documented | Completed |
| Test traceability framework established | Completed |
| Individual requirement-level reconciliation | Pending |
| Exact BR, FR and NFR identifier reconciliation | Pending |
| Acceptance criterion identifier reconciliation | Pending |
| Business validation | Pending |
| Formal approval | Pending |

---

## 24. Approval Record

| Role | Name | Decision | Date |
|---|---|---|---|
| Business Owner / Sponsor | To be confirmed | Pending | Pending |
| Business Analyst | Rushikesh Gaikwad | Prepared | 18 January 2027 |
| Sales Manager | To be confirmed | Pending | Pending |
| Development Lead | To be confirmed | Pending | Pending |
| QA Lead | To be confirmed | Pending | Pending |

---

## 25. Conclusion

This Requirements Traceability Matrix establishes the governance structure for tracking requirements from business objectives through analysis, solution design, implementation and testing.

It provides a foundation for:

- Requirements completeness and coverage analysis.
- Business justification and scope control.
- Agile backlog management.
- Change impact assessment.
- Solution design traceability.
- Test planning and verification.
- Requirements governance and quality assurance.

The matrix will be progressively expanded from the current high-level mappings into a detailed requirement-by-requirement register as the source identifiers are reconciled.

**Document Status: Draft – For Analysis and Validation**

**End of Document**


# Requirements-to-Screen Traceability and Coverage Matrix

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-034 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Requirements Traceability and UI Coverage Specification |
| Prepared By | Business Analyst |
| Version | 1.0 |
| Date | 22 February 2027 |
| Status | Draft – For Analysis and Validation |
| Related Documents | PC-RA-003, PC-RA-006, PC-RA-007, PC-RA-008, PC-SD-027, PC-SD-029 |

---

## 1. Purpose

This document establishes the requirements-to-screen traceability approach for the PropConnect application.

It defines how functional requirements, user stories, use cases, application screens, data entities, and test scenarios will be linked to demonstrate that each approved requirement is supported by an appropriate solution design.

The matrix will help identify:

- Requirements without corresponding screens.
- Screens without an identified business or functional requirement.
- Requirements supported by multiple screens.
- Screens supporting multiple requirements.
- Missing user interaction coverage.
- Missing data mapping.
- Requirements that cannot yet be traced to test scenarios.
- Functional areas requiring further design clarification.

The matrix is intended to become a detailed traceability artefact maintained throughout solution design, development, and testing.

## 2. Objectives

The objectives are to:

1. Establish a consistent relationship between functional requirements and application screens.
2. Maintain traceability from business needs to user-facing solution components.
3. Verify that each functional requirement has an identifiable design implementation.
4. Identify gaps and unnecessary duplication in screen coverage.
5. Connect screen specifications with user stories and use cases.
6. Link screen behaviour with relevant data entities and permission requirements.
7. Support test case preparation and requirements coverage reporting.
8. Provide evidence for design review and implementation readiness.

## 3. Source Documents

| Document ID | Source Document | Traceability Purpose |
|---|---|---|
| PC-RA-002 | Business Requirements Document | Business objectives and requirements |
| PC-RA-003 | Functional Requirements Specification | Functional requirement identifiers and descriptions |
| PC-RA-004 | Non-Functional Requirements Specification | Quality and technical constraints |
| PC-RA-005 | Business Rules Catalogue | Business constraints and validation rules |
| PC-RA-006 | User Stories Catalogue | User-oriented functionality |
| PC-RA-007 | Use Case Catalogue and Specifications | Actor interactions and system behaviour |
| PC-RA-008 | Requirements Traceability Matrix | Existing high-level traceability |
| PC-SD-027 | Consolidated Master Screen Inventory | Screen identifiers and ownership |
| PC-SD-028 | Navigation Hierarchy and Role-Based Navigation Reconciliation | Screen navigation |
| PC-SD-029 | UI-to-Data Mapping Register | Screen-to-data relationships |
| PC-SD-030 | Role-Based Access Control and Permission Matrix | Access and action permissions |
| PC-SD-031 | Business Workflow Status and Transition Matrix | Workflow behaviour |

## 4. Traceability Model

The proposed traceability chain is:

**Business Objective → Business Requirement → Functional Requirement → User Story → Use Case → Application Screen → Data Entity → Acceptance Criteria → Test Case**

Not every relationship is strictly one-to-one.

For example:

- One functional requirement may be supported by several screens.
- One screen may support multiple functional requirements.
- One use case may involve several screens.
- One screen may use multiple data entities.
- One requirement may require multiple test cases.
- A business rule may constrain several requirements and screens.

The matrix must therefore support many-to-many relationships where appropriate.

## 5. Traceability Identifier Standards

The following identifier types are used in the project documentation.

| Identifier | Description | Example Format |
|---|---|---|
| OBJ | Business Objective | OBJ-001 |
| BR | Business Requirement | BR-XXX |
| FR | Functional Requirement | FR-XXX |
| NFR | Non-Functional Requirement | NFR-XXX |
| BRL | Business Rule | BRL-001 |
| US | User Story | US-XXX |
| UC | Use Case | UC-001 |
| SCR | Application Screen | SCR-001 |
| TR | Acceptance Criteria / Test Reference | TR-XXX |
| TC | Test Case | TC-XXX |
| DCR | Design Consistency Issue | DCR-UI-001 |

Existing identifiers must be retained. New identifiers must only be created through the relevant controlled source document.

The example identifiers in this document illustrate the format and are not additional approved requirements.

## 6. Master Requirements-to-Screen Traceability Matrix

The following is the required structure for the detailed traceability register.

| Traceability ID | Functional Requirement ID | Requirement Description | User Story ID | Use Case ID | Screen ID | Screen Name | Primary User Role | Coverage Status |
|---|---|---|---|---|---|---|---|---|
| RTS-001 | Pending source verification | User authentication | Pending | UC-001 | Pending verification | Authentication screen | All authorized users | Pending |
| RTS-002 | Pending source verification | User administration | Pending | UC-002 | Pending verification | User administration screens | System Administrator | Pending |
| RTS-003 | Pending source verification | Dashboard and overview | Pending | UC-003 | Pending verification | Dashboard screens | Authorized internal users | Pending |
| RTS-004 | Pending source verification | Property management | Pending | UC-004 | Pending verification | Property management screens | Authorized users | Pending |
| RTS-005 | Pending source verification | Owner management | Pending | UC-005 | Pending verification | Owner management screens | Authorized users | Pending |
| RTS-006 | Pending source verification | Customer management | Pending | UC-006 | Pending verification | Customer management screens | Authorized users | Pending |
| RTS-007 | Pending source verification | Enquiry management | Pending | UC-007 | Pending verification | Enquiry management screens | Authorized users | Pending |
| RTS-008 | Pending source verification | Lead qualification | Pending | UC-008 | Pending verification | Lead management screens | Authorized users | Pending |
| RTS-009 | Pending source verification | Opportunity management | Pending | UC-009 | Pending verification | Opportunity management screens | Authorized users | Pending |
| RTS-010 | Pending source verification | Agent assignment | Pending | UC-010 | Pending verification | Agent assignment screens | Authorized managers | Pending |
| RTS-011 | Pending source verification | Follow-up management | Pending | UC-011 | Pending verification | Follow-up screens | Authorized users | Pending |
| RTS-012 | Pending source verification | Property search and matching | Pending | UC-012 | Pending verification | Property search screens | Authorized users | Pending |
| RTS-013 | Pending source verification | Site visit management | Pending | UC-013 | Pending verification | Site visit screens | Authorized users | Pending |
| RTS-014 | Pending source verification | Negotiation management | Pending | UC-014 | Pending verification | Negotiation screens | Authorized users | Pending |
| RTS-015 | Pending source verification | Transaction management | Pending | UC-015 | Pending verification | Transaction screens | Authorized users | Pending |
| RTS-016 | Pending source verification | Management reporting | Pending | UC-016 | Pending verification | Reporting screens | Authorized managers | Pending |
| RTS-017 | Pending source verification | Administrative configuration | Pending | UC-017 | Pending verification | Configuration screens | System Administrator | Pending |
| RTS-018 | Pending source verification | Audit history | Pending | UC-018 | Pending verification | Audit history views | Authorized users | Pending |

**Important:** These entries establish module-level coverage checkpoints. They are not a completed requirement-level mapping. Exact FR, US, SCR and source descriptions must be verified against the corresponding source documents before the matrix is treated as complete.

## 7. Screen-to-Requirement Coverage Register

This register provides the reverse traceability direction.

| Screen ID | Screen Name | Functional Module | Related Requirement IDs | Related Use Cases | Coverage Assessment |
|---|---|---|---|---|---|
| SCR-001 to SCR-010 | To be verified against source | Application Shell and Dashboard | Pending | UC-001 to UC-003, where applicable | Pending |
| SCR-011 onward | Refer to master screen inventory | Property Management | Pending | UC-004 | Pending |
| Relevant source IDs | Refer to master screen inventory | Owner Management | Pending | UC-005 | Pending |
| Relevant source IDs | Refer to master screen inventory | Customer Management | Pending | UC-006 | Pending |
| Relevant source IDs | Refer to master screen inventory | Enquiry Management | Pending | UC-007 | Pending |
| Relevant source IDs | Refer to master screen inventory | Lead and Opportunity Management | Pending | UC-008, UC-009 | Pending |
| Relevant source IDs | Refer to master screen inventory | Agent Management | Pending | UC-010 | Pending |
| Relevant source IDs | Refer to master screen inventory | Follow-up Management | Pending | UC-011 | Pending |
| Relevant source IDs | Refer to master screen inventory | Property Search and Matching | Pending | UC-012 | Pending |
| Relevant source IDs | Refer to master screen inventory | Site Visit Management | Pending | UC-013 | Pending |
| Relevant source IDs | Refer to master screen inventory | Negotiation Management | Pending | UC-014 | Pending |
| Relevant source IDs | Refer to master screen inventory | Transaction Management | Pending | UC-015 | Pending |
| Relevant source IDs | Refer to master screen inventory | Reporting and Analytics | Pending | UC-016 | Pending |
| Relevant source IDs | Refer to master screen inventory | Administrative Configuration | Pending | UC-002, UC-017, UC-018 | Pending |

This reverse register must be populated with exact screen identifiers only after PC-SD-027 has been reconciled.

## 8. Requirement Coverage Classification

Each requirement-to-screen relationship must use one of the following statuses.

| Status | Definition |
|---|---|
| Not Mapped | No screen or interaction has been identified |
| Partially Mapped | Some required behaviour is represented, but coverage is incomplete |
| Design Mapped | A relevant screen specification has been identified |
| Data Mapping Pending | Screen identified, but data relationships remain unresolved |
| Permission Mapping Pending | Screen identified, but access and action permissions remain unresolved |
| Validation Pending | Mapping exists but requires review |
| Verified | Mapping has been reviewed and confirmed against source documents |
| Not Applicable | Requirement does not require a user-facing screen, with rationale recorded |

A requirement must not be marked Verified solely because a screen with a similar name exists.

## 9. Traceability Validation Rules

The following rules apply when completing the matrix.

### 9.1 Functional Requirement Validation

- Use the exact FR identifier from PC-RA-003.
- Retain the original requirement description.
- Do not create a new requirement merely to fill a missing mapping.
- Identify whether the requirement is functional, workflow-related, administrative, or system-controlled.
- Record unresolved requirement definitions separately.

### 9.2 User Story and Use Case Validation

- Use existing user story identifiers from PC-RA-006.
- Use existing use case identifiers from PC-RA-007.
- Confirm that the actor and interaction are consistent with the relevant screen.
- Identify user stories or use cases that do not have adequate screen coverage.

### 9.3 Screen Validation

- Use the exact screen identifier from the reconciled master inventory.
- Confirm the screen's functional module.
- Verify the relevant screen actions and user roles.
- Distinguish primary screens from contextual screens and modal interactions.
- Do not treat a shared component as a separate screen without justification.

### 9.4 Data Validation

- Reference the data entities documented in PC-SD-029.
- Verify attributes against PC-SD-006.
- Check relationship consistency against the reconciled ERD and physical schema.
- Identify missing or unresolved data mappings.

### 9.5 Permission Validation

- Reference PC-SD-030.
- Check view, create, update, assign, cancel, close and administrative actions where applicable.
- Identify record-level access requirements.
- Do not infer permissions from navigation visibility alone.

### 9.6 Test Traceability

- Link each requirement to appropriate acceptance criteria.
- Identify test scenarios for positive, negative, boundary and authorization behaviour where applicable.
- Ensure that workflow transitions have corresponding test coverage.
- Record test identifiers only when they have been established in the testing documentation.

## 10. Coverage Gap Register

The following categories must be used to identify traceability gaps.

| Gap Category | Description | Example |
|---|---|---|
| Unmapped Requirement | Functional requirement without a screen or documented system interaction | Requirement has no identified design |
| Orphan Screen | Screen has no identifiable requirement or use case | Screen exists without documented business justification |
| Incomplete Screen Coverage | Screen supports only part of a requirement | Missing required action |
| Missing Data Mapping | Screen field has no confirmed data source | Field not aligned with data dictionary |
| Permission Gap | Screen action has no corresponding permission | Unauthorized update risk |
| Workflow Gap | Required status transition is not represented | Missing transition or action |
| Acceptance Criteria Gap | Requirement lacks testable acceptance criteria | Behaviour cannot be verified |
| Duplicate Coverage | Multiple screens perform the same function without documented rationale | Conflicting user journeys |
| Traceability Conflict | Different documents reference inconsistent identifiers | Screen or requirement ID mismatch |

All identified gaps should be assigned a unique reference in the requirements or design issue register as appropriate.

## 11. Traceability Completion and Review Process

The recommended completion process is:

1. Obtain the exact functional requirements from PC-RA-003.
2. Verify user story identifiers against PC-RA-006.
3. Verify use case identifiers against PC-RA-007.
4. Use the reconciled screen register from PC-SD-027.
5. Map each requirement to its supporting screens.
6. Record the purpose of each relationship.
7. Validate the screen's data mapping against PC-SD-029.
8. Validate access permissions against PC-SD-030.
9. Validate workflow requirements against PC-SD-031.
10. Record uncovered requirements and orphan screens.
11. Link acceptance criteria and test scenarios as they become available.
12. Review the matrix for completeness and consistency.
13. Update the matrix whenever an affected requirement, screen, workflow, or permission changes.

The matrix should be maintained iteratively rather than completed only at the end of the project.

## 12. Traceability Quality Metrics

The following measures are proposed for monitoring traceability completeness.

| Metric ID | Metric | Calculation |
|---|---|---|
| RTM-KPI-001 | Requirements with screen mapping | Requirements mapped to screens ÷ Total applicable functional requirements × 100 |
| RTM-KPI-002 | Screen traceability coverage | Screens linked to requirements or use cases ÷ Total applicable screens × 100 |
| RTM-KPI-003 | Requirements with use case mapping | Requirements linked to use cases ÷ Total applicable requirements × 100 |
| RTM-KPI-004 | Requirements with acceptance criteria | Requirements with defined acceptance criteria ÷ Total applicable requirements × 100 |
| RTM-KPI-005 | Requirements with test coverage | Requirements linked to test cases ÷ Total testable requirements × 100 |
| RTM-KPI-006 | Unmapped requirement count | Count of applicable requirements with no mapped solution interaction |
| RTM-KPI-007 | Orphan screen count | Count of screens with no identified requirement or use case |

These metrics should be calculated only after the relevant source inventories have been reconciled. No current coverage percentages are asserted in this document.

## 13. Governance and Maintenance

The Business Analyst is responsible for maintaining the requirements-to-screen mapping as part of requirements and solution design management.

The following controls apply:

- Changes to functional requirements must trigger an impact review of associated screens.
- Changes to screens must trigger an impact review of associated requirements and use cases.
- Changes to business rules must be checked against affected screen behaviour.
- Changes to data entities must be checked against UI-to-data mappings.
- Changes to permissions must be checked against screen actions.
- Changes to workflow statuses must be checked against use cases, screens, and test scenarios.
- The matrix version and update history must be maintained.
- Unresolved mappings must remain visible and must not be reported as completed coverage.

## 14. Current Assessment

The project currently has the foundational documents required to establish detailed traceability:

- Functional requirements specification.
- User story catalogue.
- Use case catalogue.
- High-level requirements traceability matrix.
- Consolidated screen inventory.
- UI-to-data mapping register.
- Role-based access control matrix.
- Business workflow status and transition matrix.

However, the exact requirement-level identifiers and relationships have not yet been fully reconciled in this document.

**Current status: Traceability framework established; detailed requirement-to-screen mapping pending source verification and reconciliation.**

The next stage should populate this matrix using the exact source identifiers rather than relying on assumed relationships.

## 15. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 22 February 2027 | Initial requirements-to-screen traceability and coverage matrix framework | Draft – For Analysis and Validation |

**End of Document**
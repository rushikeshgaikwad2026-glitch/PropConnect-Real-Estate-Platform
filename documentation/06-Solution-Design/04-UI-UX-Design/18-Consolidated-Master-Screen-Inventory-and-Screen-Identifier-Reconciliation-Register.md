# Consolidated Master Screen Inventory and Screen Identifier Reconciliation Register

## Document Control

| Attribute | Details |
|---|---|
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Document ID | PC-SD-027 |
| Document Name | Consolidated Master Screen Inventory and Screen Identifier Reconciliation Register |
| Version | 1.0 |
| Date | 15 February 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Document Status | Draft – For Design Review |
| Source Document | PC-SD-010 – Application Navigation and Screen Inventory |
| Related Documents | PC-SD-011 to PC-SD-026 |

---

## 1. Purpose

This document establishes a consolidated master screen inventory for the PropConnect application.

It brings together the screen identifiers and module-level screen specifications developed across the UI/UX design stage.

The register serves as the central reference for:

- Screen identification and naming.
- Module ownership.
- Screen-level design planning.
- Navigation reconciliation.
- Requirements traceability.
- Wireframe and prototype development.
- UI testing and validation.
- Change management for screen additions and modifications.

## 2. Inventory Management Principles

The following principles govern this register:

1. Every application screen must have a unique screen identifier.
2. Screen identifiers must remain stable after formal approval.
3. Screen names should be descriptive and consistent with business terminology.
4. Every screen must belong to an identified application module.
5. New screens must be added through controlled change management.
6. Retired screens must not have their identifiers reassigned.
7. Screen-level requirements must be traceable to relevant use cases and functional requirements.
8. Detailed screen specifications remain the source for field-level and interaction-level design.
9. This master register does not replace the individual screen specification documents.
10. Proposed entries must be verified against their source specifications before being treated as approved.

## 3. Screen Identifier Convention

The project uses the following identifier format:

`SCR-NNN`

Where:

- `SCR` identifies an application screen.
- `NNN` is a three-digit sequential number.

Examples:

- SCR-001
- SCR-025
- SCR-096
- SCR-127

Identifiers are intended to be unique across the complete application rather than restarting for each module.

## 4. Consolidated Screen Inventory

### 4.1 Application Foundation and Initial Screens

| Screen ID | Screen Name | Module | Source |
|---|---|---|---|
| SCR-001 | Source inventory entry 001 – verification required | Application Foundation | PC-SD-010 |
| SCR-002 | Source inventory entry 002 – verification required | Application Foundation | PC-SD-010 |
| SCR-003 | Source inventory entry 003 – verification required | Application Foundation | PC-SD-010 |
| SCR-004 | Source inventory entry 004 – verification required | Application Foundation | PC-SD-010 |
| SCR-005 | Source inventory entry 005 – verification required | Application Foundation | PC-SD-010 |
| SCR-006 | Source inventory entry 006 – verification required | Application Foundation | PC-SD-010 |
| SCR-007 | Source inventory entry 007 – verification required | Application Foundation | PC-SD-010 |
| SCR-008 | Source inventory entry 008 – verification required | Application Foundation | PC-SD-010 |
| SCR-009 | Source inventory entry 009 – verification required | Application Foundation | PC-SD-010 |
| SCR-010 | Source inventory entry 010 – verification required | Application Foundation | PC-SD-010 |

**Reconciliation note:** The original PC-SD-010 document contains the initial inventory, but its complete screen-by-screen entries have not yet been transcribed into this consolidated register. The ten entries above are placeholders for source verification, not approved screen names. They must be reconciled against PC-SD-010 before finalizing the register.

### 4.2 Property Management

Source: PC-SD-013 – Property Management Screen Specifications.

| Screen ID | Screen Name | Screen Type |
|---|---|---|
| SCR-011 | Property List | List |
| SCR-012 | Create Property | Form |
| SCR-013 | Property Details | Detail |
| SCR-014 | Edit Property | Form |
| SCR-015 | Property Images and Media Management | Management |

### 4.3 Owner and Seller Management

Source: PC-SD-014 – Owner and Seller Management Screen Specifications.

| Screen ID | Screen Name | Screen Type |
|---|---|---|
| SCR-016 | Owner List | List |
| SCR-017 | Create Owner | Form |
| SCR-018 | Owner Details | Detail |
| SCR-019 | Edit Owner | Form |

### 4.4 Customer Management

Source: PC-SD-015 – Customer Management Screen Specifications.

| Screen ID | Screen Name | Screen Type |
|---|---|---|
| SCR-020 | Customer List | List |
| SCR-021 | Create Customer | Form |
| SCR-022 | Customer Details | Detail |
| SCR-023 | Edit Customer | Form |
| SCR-024 | Customer Preferences | Management |

### 4.5 Enquiry Management

Source: PC-SD-016 – Enquiry Management Screen Specifications.

| Screen ID | Screen Name | Screen Type |
|---|---|---|
| SCR-025 | Enquiry List | List |
| SCR-026 | Create Enquiry | Form |
| SCR-027 | Enquiry Details | Detail |
| SCR-028 | Edit Enquiry | Form |
| SCR-029 | Enquiry Assignment and Status Management | Management |

### 4.6 Lead and Opportunity Management

Source: PC-SD-017 – Lead and Opportunity Management Screen Specifications.

| Screen ID | Screen Name | Screen Type |
|---|---|---|
| SCR-030 | Lead List | List |
| SCR-031 | Lead Details | Detail |
| SCR-032 | Lead Qualification | Form / Workflow |
| SCR-033 | Edit Lead | Form |
| SCR-034 | Opportunity Pipeline | Workspace |
| SCR-035 | Opportunity List | List |
| SCR-036 | Create Opportunity | Form |
| SCR-037 | Opportunity Details | Detail |
| SCR-038 | Edit Opportunity | Form |

### 4.7 Agent Management and Assignment

Source: PC-SD-018 – Agent Management and Assignment Screen Specifications.

| Screen ID | Screen Name | Screen Type |
|---|---|---|
| SCR-039 | Agent List | List |
| SCR-040 | Create Agent Profile | Form |
| SCR-041 | Agent Details | Detail |
| SCR-042 | Edit Agent Profile | Form |
| SCR-043 | Agent Assignment Workspace | Workspace |
| SCR-044 | Create Agent Assignment | Form |
| SCR-045 | Assignment Details | Detail |
| SCR-046 | Assignment History | History |

### 4.8 Follow-up Management

Source: PC-SD-019 – Follow-up Management Screen Specifications.

| Screen ID | Screen Name | Screen Type |
|---|---|---|
| SCR-047 | Follow-up Dashboard | Dashboard |
| SCR-048 | Follow-up Activity List | List |
| SCR-049 | Create Follow-up Activity | Form |
| SCR-050 | Follow-up Activity Details | Detail |
| SCR-051 | Edit Follow-up Activity | Form |
| SCR-052 | Follow-up Calendar | Calendar |
| SCR-053 | Overdue Follow-up View | List |
| SCR-054 | Follow-up History | History |

### 4.9 Property Search and Matching

Source: PC-SD-020 – Property Search and Matching Screen Specifications.

| Screen ID | Screen Name | Screen Type |
|---|---|---|
| SCR-055 | Property Search Workspace | Workspace |
| SCR-056 | Advanced Property Filters | Search |
| SCR-057 | Property Search Results | List |
| SCR-058 | Property Match Details | Detail |
| SCR-059 | Customer Search Criteria | Form |
| SCR-060 | Property Matching Results | List |
| SCR-061 | Property Shortlist | List |
| SCR-062 | Shortlisted Property Details | Detail |
| SCR-063 | Matching History | History |

### 4.10 Site Visit Management

Source: PC-SD-021 – Site Visit Management Screen Specifications.

| Screen ID | Screen Name | Screen Type |
|---|---|---|
| SCR-064 | Site Visit Dashboard | Dashboard |
| SCR-065 | Site Visit List | List |
| SCR-066 | Schedule Site Visit | Form |
| SCR-067 | Site Visit Details | Detail |
| SCR-068 | Edit or Reschedule Site Visit | Form |
| SCR-069 | Site Visit Calendar | Calendar |
| SCR-070 | Site Visit Feedback | Form |
| SCR-071 | Site Visit History | History |
| SCR-072 | Site Visit Participant Management | Management |

### 4.11 Negotiation Management

Source: PC-SD-022 – Negotiation Management Screen Specifications.

| Screen ID | Screen Name | Screen Type |
|---|---|---|
| SCR-073 | Negotiation Dashboard | Dashboard |
| SCR-074 | Negotiation List | List |
| SCR-075 | Create Negotiation | Form |
| SCR-076 | Negotiation Details | Detail |
| SCR-077 | Edit Negotiation | Form |
| SCR-078 | Offer Management | Management |
| SCR-079 | Create Offer or Counteroffer | Form |
| SCR-080 | Offer Details | Detail |
| SCR-081 | Negotiation Outcome Management | Management |
| SCR-082 | Negotiation History | History |

### 4.12 Transaction Management

Source: PC-SD-023 – Transaction Management Screen Specifications.

| Screen ID | Screen Name | Screen Type |
|---|---|---|
| SCR-083 | Transaction Dashboard | Dashboard |
| SCR-084 | Transaction List | List |
| SCR-085 | Create Transaction | Form |
| SCR-086 | Transaction Details | Detail |
| SCR-087 | Edit Transaction | Form |
| SCR-088 | Transaction Milestone List | List |
| SCR-089 | Create Transaction Milestone | Form |
| SCR-090 | Milestone Details | Detail |
| SCR-091 | Edit Transaction Milestone | Form |
| SCR-092 | Transaction Blocker List | List |
| SCR-093 | Create Transaction Blocker | Form |
| SCR-094 | Blocker Details and Resolution | Detail / Workflow |
| SCR-095 | Transaction History | History |

### 4.13 Management Reporting and Analytics

Source: PC-SD-024 – Management Reporting and Analytics Screen Specifications.

| Screen ID | Screen Name | Screen Type |
|---|---|---|
| SCR-096 | Management Dashboard | Dashboard |
| SCR-097 | Reporting Workspace | Workspace |
| SCR-098 | Property Inventory Report | Report |
| SCR-099 | Customer Report | Report |
| SCR-100 | Enquiry and Lead Report | Report |
| SCR-101 | Opportunity Pipeline Report | Report |
| SCR-102 | Agent Performance Report | Report |
| SCR-103 | Follow-up Activity Report | Report |
| SCR-104 | Property Matching Report | Report |
| SCR-105 | Site Visit Report | Report |
| SCR-106 | Negotiation Report | Report |
| SCR-107 | Transaction Report | Report |
| SCR-108 | Milestone and Blocker Report | Report |
| SCR-109 | Report Details and Drill-down | Detail |
| SCR-110 | Export Report | Action / Workspace |

### 4.14 Administrative Configuration and User Management

Source: PC-SD-025 – Administrative Configuration and User Management Screen Specifications.

| Screen ID | Screen Name | Screen Type |
|---|---|---|
| SCR-111 | Administration Dashboard | Dashboard |
| SCR-112 | User Management List | List |
| SCR-113 | Create User | Form |
| SCR-114 | User Details | Detail |
| SCR-115 | Edit User | Form |
| SCR-116 | User Role Assignment | Management |
| SCR-117 | Role Management List | List |
| SCR-118 | Create Role | Form |
| SCR-119 | Role Details | Detail |
| SCR-120 | Edit Role | Form |
| SCR-121 | Permission Catalogue | Catalogue |
| SCR-122 | Role-Permission Management | Management |
| SCR-123 | Reference Data Management | Management |
| SCR-124 | Create Reference Value | Form |
| SCR-125 | Edit Reference Value | Form |
| SCR-126 | Application Settings | Configuration |
| SCR-127 | Administrative Audit History | History |

## 5. Inventory Summary

| Module | Screen Range | Screen Count |
|---|---|---:|
| Application Foundation | SCR-001 to SCR-010 | 10 |
| Property Management | SCR-011 to SCR-015 | 5 |
| Owner and Seller Management | SCR-016 to SCR-019 | 4 |
| Customer Management | SCR-020 to SCR-024 | 5 |
| Enquiry Management | SCR-025 to SCR-029 | 5 |
| Lead and Opportunity Management | SCR-030 to SCR-038 | 9 |
| Agent Management and Assignment | SCR-039 to SCR-046 | 8 |
| Follow-up Management | SCR-047 to SCR-054 | 8 |
| Property Search and Matching | SCR-055 to SCR-063 | 9 |
| Site Visit Management | SCR-064 to SCR-072 | 9 |
| Negotiation Management | SCR-073 to SCR-082 | 10 |
| Transaction Management | SCR-083 to SCR-095 | 13 |
| Management Reporting and Analytics | SCR-096 to SCR-110 | 15 |
| Administration and User Management | SCR-111 to SCR-127 | 17 |
| **Total** | **SCR-001 to SCR-127** | **127** |

The total represents the currently allocated identifier range. The first ten entries remain placeholders pending source verification.

## 6. Screen Identifier Reconciliation

### 6.1 Reconciliation Findings

| Reconciliation ID | Finding | Required Action | Status |
|---|---|---|---|
| SIR-001 | Initial inventory contains SCR-001 to SCR-071 | Verify original screen names and ownership | Open |
| SIR-002 | Detailed module specifications extend through SCR-127 | Include all detailed screens in the master inventory | Consolidated |
| SIR-003 | Initial inventory predates later module specifications | Reconcile the original inventory against detailed specifications | Open |
| SIR-004 | SCR-064 to SCR-071 are within the initial range and also detailed in Site Visit specifications | Verify the original allocation and confirm the detailed module ownership | Open |
| SIR-005 | SCR-072 to SCR-127 extend the original allocation | Confirm these identifiers in the authoritative register | Review Required |
| SIR-006 | Screen names may differ between original and detailed documents | Standardize approved names | Open |
| SIR-007 | Some screens may be implemented as tabs, modals or drawers rather than independent pages | Validate screen-versus-component classification during wireframing | Open |
| SIR-008 | Navigation and screen ownership require full reconciliation | Update the application navigation structure | Open |

### 6.2 Identifier Change Policy

Screen identifiers must not be changed merely to improve naming or ordering.

If an identifier correction is required:

1. Record the current identifier.
2. Record the proposed identifier.
3. Explain the reason for the change.
4. Identify all affected documents.
5. Update traceability references.
6. Review wireframe and prototype references.
7. Record the decision in the design decision register.

Retired identifiers must not be reused.

## 7. Screen Classification Standards

Each screen should be classified using one of the following types.

| Screen Type | Definition |
|---|---|
| Dashboard | Consolidated operational indicators |
| List | Collection of business records |
| Form | Data entry or editing interface |
| Detail | Individual record information |
| Workspace | Combined controls and information for a business task |
| Calendar | Date-based scheduling view |
| Report | Structured reporting output |
| History | Historical activity and change information |
| Catalogue | Reference or definition listing |
| Management | Administrative or workflow control interface |
| Configuration | Application setting management |
| Action | Dedicated action interface, such as report export |

A screen type describes its primary purpose. A screen may contain additional reusable components.

## 8. Screen Register Governance

### 8.1 Ownership

The Business Analyst maintains the logical screen inventory and its business traceability.

UI/UX designers maintain the visual design and prototype references.

Developers maintain implementation references and route/component mappings.

Changes should be coordinated through the project's design and requirements change process.

### 8.2 New Screen Requests

A new screen request should include:

- Business reason.
- Proposed screen name.
- Owning module.
- Intended user roles.
- Related use case.
- Related requirements.
- Expected user actions.
- Data dependencies.
- Navigation location.
- Impact on existing screens.

### 8.3 Screen Retirement

A screen may be retired when:

- Its business function is no longer required.
- Its functionality is merged into another screen.
- A replacement screen is approved.
- The relevant requirements are changed.

Retirement must be traceable and must not result in identifier reuse.

## 9. Traceability Requirements

The master screen register should ultimately link each screen to:

1. Business objective.
2. Business requirement.
3. Functional requirement.
4. Non-functional requirement, where relevant.
5. Business rule.
6. User story.
7. Use case.
8. Data entities.
9. Acceptance criteria.
10. Test cases.
11. Wireframe or prototype reference.

The current register provides the consolidated screen-level foundation. Detailed traceability remains subject to reconciliation with the requirements catalogue and RTM.

## 10. Wireframe Readiness Assessment

| Readiness Area | Current Status |
|---|---|
| Detailed module screen specifications | Prepared |
| Consolidated identifier range | Established through SCR-127 |
| First ten original screen names | Pending source verification |
| Original inventory reconciliation | Pending |
| Navigation reconciliation | Pending |
| Screen-to-use-case mapping | Partially established |
| UI-to-data mapping | Pending detailed reconciliation |
| Role-permission matrix | Pending |
| Common component standards | Proposed |
| Wireframe references | Not yet created |
| Prototype references | Not yet created |

### 10.1 Readiness Decision

The register is suitable as a working master inventory for design planning.

It is not yet a formally approved screen baseline because the original SCR-001 to SCR-010 entries and the initial inventory reconciliation remain open.

## 11. Next Actions

| Action ID | Activity | Expected Output | Priority |
|---|---|---|---|
| SIR-ACT-001 | Verify SCR-001 to SCR-010 against PC-SD-010 | Verified initial screen entries | High |
| SIR-ACT-002 | Reconcile original SCR-001 to SCR-071 allocation | Updated master inventory | High |
| SIR-ACT-003 | Verify detailed screen names against PC-SD-013 to PC-SD-025 | Validated screen register | High |
| SIR-ACT-004 | Reconcile navigation hierarchy | Updated navigation structure | High |
| SIR-ACT-005 | Complete screen-to-use-case mapping | Screen traceability register | High |
| SIR-ACT-006 | Complete UI-to-data mapping | UI-to-data mapping register | High |
| SIR-ACT-007 | Complete role-permission reconciliation | Role-permission matrix | High |
| SIR-ACT-008 | Establish wireframe priorities | Wireframe plan | High |

## 12. Conclusion

This document establishes the consolidated working inventory for PropConnect, covering the identifier range SCR-001 through SCR-127.

The detailed module specifications have been consolidated into a common register, while unresolved entries from the original application inventory have been explicitly retained for verification.

The register will serve as the central screen reference for subsequent UI/UX design, traceability, wireframing, prototyping and implementation planning.

The next activity will focus on reconciling the application navigation hierarchy against this master screen inventory.

---

**End of Document**
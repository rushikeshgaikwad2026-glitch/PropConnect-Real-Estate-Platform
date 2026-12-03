# Screen Inventory Reconciliation and Baseline Control

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-033 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | UI/UX Design Reconciliation and Control |
| Prepared By | Rushikesh Gaikwad - Business Analyst |
| Version | 1.0 |
| Date | 21 February 2027 |
| Status | Draft – For Design Review and Validation |
| Related Document | PC-SD-027 – Consolidated Master Screen Inventory and Screen Identifier Reconciliation Register |

---

## 1. Purpose

This document establishes the reconciliation procedure and control standards for the PropConnect application screen inventory.

PC-SD-027 provides a consolidated working inventory of screen identifiers and screen names. However, the inventory contains items requiring verification against the original navigation and module-level screen specifications.

The purpose of this document is to establish one controlled source of truth for:

- Screen identifiers.
- Exact screen names.
- Functional module ownership.
- Screen purpose.
- User roles and access expectations.
- Navigation classification.
- Source specification references.
- Screen design and validation status.

This document governs how the existing inventory is reconciled and maintained. It does not independently approve or replace the screen specifications.

## 2. Reconciliation Objectives

The reconciliation exercise aims to:

1. Verify that every screen identifier is unique.
2. Confirm that every screen name matches its source specification.
3. Identify missing, duplicated, or conflicting identifiers.
4. Confirm that each screen belongs to the correct functional module.
5. Verify navigation and contextual screen relationships.
6. Identify screens that are inaccessible through the documented navigation but remain available through contextual actions.
7. Confirm that each screen has an appropriate role and permission reference.
8. Establish a controlled process for future screen additions and modifications.

## 3. Source Documents

The following documents form the source set for the reconciliation exercise.

| Document ID | Document Name | Reconciliation Purpose |
|---|---|---|
| PC-SD-010 | Application Navigation and Screen Inventory | Original navigation and initial screen inventory |
| PC-SD-012 | Application Shell and Dashboard Screen Specifications | Shell, dashboard and common navigation screens |
| PC-SD-013 | Property Management Screen Specifications | Property module screens |
| PC-SD-014 | Owner and Seller Management Screen Specifications | Owner module screens |
| PC-SD-015 | Customer Management Screen Specifications | Customer module screens |
| PC-SD-016 | Enquiry Management Screen Specifications | Enquiry module screens |
| PC-SD-017 | Lead and Opportunity Management Screen Specifications | Lead and opportunity screens |
| PC-SD-018 | Agent Management and Assignment Screen Specifications | Agent and assignment screens |
| PC-SD-019 | Follow-up Management Screen Specifications | Follow-up screens |
| PC-SD-020 | Property Search and Matching Screen Specifications | Search and matching screens |
| PC-SD-021 | Site Visit Management Screen Specifications | Site visit screens |
| PC-SD-022 | Negotiation Management Screen Specifications | Negotiation screens |
| PC-SD-023 | Transaction Management Screen Specifications | Transaction screens |
| PC-SD-024 | Management Reporting and Analytics Screen Specifications | Reporting screens |
| PC-SD-025 | Administrative Configuration and User Management Screen Specifications | Administration screens |
| PC-SD-027 | Consolidated Master Screen Inventory | Working consolidated register |
| PC-SD-028 | Application Navigation Hierarchy and Role-Based Navigation Reconciliation | Navigation and role visibility |

## 4. Current Inventory Position

PC-SD-027 records a consolidated screen identifier range of SCR-001 through SCR-127.

This range is treated as a working inventory pending source-level verification.

The following reconciliation concerns must be addressed:

| Area | Current Concern | Required Action |
|---|---|---|
| SCR-001 to SCR-010 | Exact screen names and source alignment require verification | Compare each entry with PC-SD-010 and PC-SD-012 |
| SCR-011 onward | Module-level identifiers require source verification | Compare against individual module specifications |
| SCR-064 to SCR-071 | Potential overlap with the original PC-SD-010 inventory | Verify exact identifiers and screen ownership |
| SCR-072 onward | Later module specifications extend the inventory | Verify all identifiers and exact screen names |
| SCR-096 to SCR-110 | Reporting screen coverage | Verify against PC-SD-024 |
| SCR-111 to SCR-127 | Administrative screen coverage | Verify against PC-SD-025 |

No screen identifier should be renumbered merely to make the register appear sequential. Any proposed change must include an impact assessment because other documents may already reference the existing identifier.

## 5. Screen Classification Standards

Each screen must be assigned one of the following classifications.

| Classification | Definition | Example |
|---|---|---|
| Primary Navigation Screen | Accessible through the main application navigation | Property List |
| Secondary Navigation Screen | Accessible through a module submenu | Customer Preferences |
| Contextual Screen | Opened through an action from another screen | Property Details from a search result |
| Modal or Dialog | An overlay used to complete a focused action | Confirmation Dialog |
| Embedded View | A view displayed within another screen | Activity History Panel |
| Authentication Screen | Used for login or access-related operations | Login Screen |

A modal, dialog, or embedded view should not automatically receive an independent screen identifier. It should receive one only when it represents a separately specified and independently controlled user interface.

## 6. Mandatory Master Screen Register Structure

The master screen inventory must maintain the following attributes.

| Attribute | Description |
|---|---|
| Screen ID | Unique identifier in the SCR-XXX format |
| Screen Name | Exact approved screen name |
| Functional Module | Owning business module |
| Screen Classification | Primary, secondary, contextual, modal or embedded |
| Screen Purpose | Business purpose of the screen |
| Primary User Role | Main intended user |
| Additional Roles | Other roles with permitted access |
| Navigation Parent | Parent module or navigation location |
| Source Document | Document containing the detailed screen specification |
| Related Use Case | Applicable use case identifier |
| Related Functional Requirement | Applicable functional requirement identifier |
| Permission Reference | Applicable permission or action reference |
| Data Entities | Principal data entities used |
| Design Status | Current design maturity |
| Reconciliation Status | Source verification status |
| Remarks | Open issues or dependencies |

## 7. Reconciliation Status Definitions

Each screen must have a clearly recorded reconciliation status.

| Status | Meaning |
|---|---|
| Pending Verification | Screen has been listed but not checked against the source specification |
| Source Verified | Screen ID and name match the source specification |
| Conflict Identified | Screen ID, name, module or ownership conflicts with another document |
| Resolution Proposed | A correction has been proposed but not validated |
| Reconciled | The conflict has been resolved and cross-document references updated |
| Baseline Candidate | Screen has completed the required reconciliation checks and is ready for baseline consideration |

A screen must not be marked Reconciled simply because it appears in the consolidated inventory.

## 8. Reconciliation Procedure

### Step 1 – Establish the Working Register

Use PC-SD-027 as the starting register.

Do not create a second independent screen list.

### Step 2 – Verify Original Navigation Screens

Compare SCR-001 to SCR-010 with PC-SD-010 and PC-SD-012.

Confirm exact screen names, purposes, and navigation classification.

### Step 3 – Verify Module-Level Screens

Compare each module's entries against its detailed specification:

- Property Management.
- Owner and Seller Management.
- Customer Management.
- Enquiry Management.
- Lead and Opportunity Management.
- Agent Management and Assignment.
- Follow-up Management.
- Property Search and Matching.
- Site Visit Management.
- Negotiation Management.
- Transaction Management.
- Reporting and Analytics.
- Administrative Configuration and User Management.

### Step 4 – Detect Identifier Conflicts

Check for:

- Duplicate screen IDs.
- Duplicate screen names with different IDs.
- Different names using the same ID.
- Missing identifiers.
- Unexplained identifier gaps.
- Screens assigned to the wrong module.

### Step 5 – Validate Navigation

Compare the reconciled screen register with PC-SD-028.

Confirm whether each screen is available through primary navigation, secondary navigation, contextual actions, or another documented access route.

### Step 6 – Validate Role and Permission References

Compare each screen with PC-SD-030.

Confirm screen access and permitted actions separately. Navigation visibility must not be treated as a substitute for authorization.

### Step 7 – Validate Traceability

Where available, link screens to relevant use cases, functional requirements, data entities, and permission references.

Do not invent missing requirement or use case identifiers. Mark unresolved mappings as Pending Traceability.

### Step 8 – Record and Resolve Conflicts

Record each conflict, its source documents, proposed resolution, impact, and final disposition.

### Step 9 – Establish the Controlled Inventory

After source verification and conflict resolution, update PC-SD-027 as the authoritative master screen register.

Record the revised version and change history.

## 9. Screen Inventory Reconciliation Checklist

| Check ID | Validation Check | Expected Result |
|---|---|---|
| SIR-001 | Screen identifiers are unique | No duplicate IDs |
| SIR-002 | Screen names match source documents | Exact source alignment |
| SIR-003 | Each screen has a functional module | No unassigned screens |
| SIR-004 | Screen classification is recorded | Each screen has a defined type |
| SIR-005 | Navigation parent is documented | Navigation relationship is clear |
| SIR-006 | User roles are identified | Access expectations are documented |
| SIR-007 | Permission references are available | Screen access can be reconciled |
| SIR-008 | Source document is referenced | Every screen has a traceable source |
| SIR-009 | Related use cases are identified | Interaction traceability is established |
| SIR-010 | Functional requirements are mapped | Requirement coverage can be verified |
| SIR-011 | Principal data entities are identified | Data mapping can be checked |
| SIR-012 | Identifier conflicts are resolved | No unresolved critical conflicts |
| SIR-013 | Contextual screens are classified | No unexplained navigation omissions |
| SIR-014 | Change history is maintained | Inventory updates are traceable |

## 10. Conflict Management Rules

The following rules apply when an inconsistency is identified.

1. The detailed screen specification is the primary source for its screen-level behaviour and exact screen definition.
2. PC-SD-010 is the original navigation and inventory reference, but it must be reconciled with later detailed specifications.
3. PC-SD-027 is the consolidated working register and will become the authoritative register after verification.
4. PC-SD-028 is the navigation hierarchy reference.
5. PC-SD-030 is the proposed access-control reference.
6. A conflict must not be resolved solely by selecting the newest document.
7. Any identifier change must be reflected in every affected document.
8. Existing references must be checked before retiring or replacing an identifier.
9. Unresolved conflicts must remain visible in the issue register.
10. Final approval must follow the project's applicable review and governance process.

## 11. Baseline Acceptance Criteria

The screen inventory may be proposed for baseline approval when:

- Every listed screen has been checked against its source specification.
- Screen identifiers are unique.
- Screen names are consistent.
- Module ownership is clear.
- Navigation classification is documented.
- User-role expectations are recorded.
- Permission references are available or explicitly tracked as unresolved.
- Requirement and use case traceability is established or documented as pending.
- Data entity references are available or explicitly tracked as pending.
- Identifier conflicts have been resolved or formally dispositioned.
- Change history is recorded.

Until these criteria are met, the register remains a working design artefact rather than an approved baseline.

## 12. Expected Outputs

The reconciliation activity is expected to produce:

1. An updated PC-SD-027 master screen inventory.
2. A resolved screen identifier register.
3. A list of missing or duplicated screen definitions, if any.
4. Updated navigation and screen references where required.
5. A record of unresolved traceability dependencies.
6. A documented screen inventory baseline recommendation.

## 13. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 21 February 2027 | Initial screen inventory reconciliation and baseline control procedure | Draft – For Design Review and Validation |

**End of Document**
# To-Be Property Acquisition and Management – Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-043 |
| Document Name | To-Be Property Acquisition and Management BPMN |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 12 December 2026 |
| Status | Draft – For Analysis and Validation |
| Process Group | PG-001 – Property Acquisition and Management |
| Related Process IDs | PR-001 to PR-004 |
| Related Analysis | PC-PA-030 – To-Be Property Acquisition and Management Process Design |

---

## 1. Purpose

This diagram represents the proposed future-state workflow for Property Acquisition and Management in PropConnect.

It illustrates how a property moves from initial identification and submission through information capture, validation, approval, registration, publication readiness, availability maintenance and eventual withdrawal or closure.

The proposed workflow emphasizes centralized property records, controlled status transitions, ownership association, data completeness, duplicate checks and traceability.

## 2. Process Participants

- Property Owner / Seller
- Real Estate Agent
- Operations Coordinator
- Sales Manager
- PropConnect Platform

## 3. To-Be Process Flow

```mermaid
flowchart TD
    A([Start: Property Identified]) --> B[Agent or Operations Team Captures Property Details]
    B --> C[Create Property Acquisition Request]
    C --> D[Enter Property Information and Owner Association]
    D --> E[Submit Property Record for Validation]

    E --> F[PropConnect Checks Mandatory Fields]
    F --> G{Mandatory Information Complete?}

    G -- No --> H[Return Record for Missing Information]
    H --> I[Agent or Operations Team Updates Information]
    I --> E

    G -- Yes --> J[Check Existing Property Records]
    J --> K{Potential Duplicate Found?}

    K -- Yes --> L[Review Existing Property Record]
    L --> M{Same Property?}
    M -- Yes --> N[Link to Existing Record or Update Existing Record]
    M -- No --> O[Continue with New Property Registration]

    K -- No --> O
    O --> P[Validate Owner Association and Available Supporting Information]
    P --> Q{Information Acceptable for Registration?}

    Q -- No --> R[Place Record on Hold and Request Clarification]
    R --> S[Receive Additional Information]
    S --> P

    Q -- Yes --> T[Sales Manager or Authorized User Reviews Property]
    T --> U{Property Accepted for Inventory?}

    U -- No --> V[Record Rejection or Non-Acceptance Reason]
    V --> W[Close Acquisition Request]
    W --> X([End: Not Added to Inventory])

    U -- Yes --> Y[Register Property in Centralized Inventory]
    Y --> Z[Generate Unique Property ID]
    Z --> AA[Set Initial Property Status]
    AA --> AB[Record Property Source and Validation Status]
    AB --> AC[Associate Owner and Relevant Documents or References]
    AC --> AD[Assess Listing Readiness]

    AD --> AE{Ready for Customer Matching?}
    AE -- No --> AF[Mark as Not Ready or Pending Information]
    AF --> AG[Create Follow-up Activity]
    AG --> AH[Update Property Information]
    AH --> AD

    AE -- Yes --> AI[Mark Property as Available for Matching]
    AI --> AJ[Make Property Visible to Authorized Internal Users]
    AJ --> AK[Property Becomes Eligible for Search and Matching]

    AK --> AL[Monitor Property Status and Information]
    AL --> AM{Change or Update Required?}

    AM -- Yes --> AN[Submit Property Update]
    AN --> AO[Validate and Save Changes]
    AO --> AL

    AM -- No --> AP{Property Availability Changed?}
    AP -- Yes --> AQ[Update Availability Status]
    AQ --> AR{Property Still Available?}
    AR -- Yes --> AL
    AR -- No --> AS[Restrict New Matching and Recommendation]
    AS --> AT[Record Status Change and Reason]
    AT --> AU([End: Property Not Available])

    AP -- No --> AV{Property Withdrawn or Record Closed?}
    AV -- Yes --> AW[Record Withdrawal or Closure Reason]
    AW --> AX[Update Property Status]
    AX --> AY[Retain Historical Property Record]
    AY --> AZ([End: Property Closed])

    AV -- No --> AL
```

## 4. Key Process Decisions

| Decision | Description |
|---|---|
| Mandatory Information Complete? | Checks whether the required property information has been captured. |
| Potential Duplicate Found? | Determines whether an existing property record may represent the same property. |
| Same Property? | Determines whether the existing record should be reused or a new record created. |
| Information Acceptable for Registration? | Checks whether the available information is sufficient for registration. |
| Property Accepted for Inventory? | Represents the authorized business decision to add the property to the inventory. |
| Ready for Customer Matching? | Determines whether the property meets internal readiness criteria for customer matching. |
| Change or Update Required? | Identifies whether property information requires maintenance. |
| Property Availability Changed? | Determines whether the property's availability status has changed. |
| Property Still Available? | Determines whether the property remains eligible for new matching activities. |
| Property Withdrawn or Record Closed? | Determines whether the property should leave the active inventory workflow. |

## 5. Important Process Controls

1. Every registered property receives a unique Property ID.
2. Potential duplicate records must be reviewed before creating another property record.
3. Property records must be associated with the relevant owner profile.
4. Incomplete information must be identified and tracked.
5. Property readiness and availability must be maintained as separate business attributes.
6. Only authorized users may perform designated approval and status-change actions.
7. Property availability changes must be reflected in matching activities.
8. Historical property information must remain traceable after withdrawal or closure.
9. Property information and supporting references must not be treated as proof of legal title or statutory compliance.
10. Property publication or customer-facing marketing is subject to the separately approved business workflow and scope.

## 6. Process Boundaries

**Start:** A property is identified as a potential addition to the consultancy's inventory.

**End:** The property is registered and maintained in the inventory, or the acquisition request is rejected, withdrawn or closed.

The process covers consultancy-side information capture and inventory administration. It does not represent legal title verification, statutory due diligence or certification of property claims.

## 7. Related Process Groups

| Process Group | Relationship |
|---|---|
| PG-002 – Property Owner and Seller Management | Provides owner information and association. |
| PG-006 – Agent Assignment and Coordination | Supports responsibility assignment. |
| PG-007 – Follow-up Management | Supports pending information and update activities. |
| PG-008 – Property Search and Matching | Uses eligible property inventory. |
| PG-009 – Site Visit Management | Uses property availability and readiness information. |
| PG-012 – Management Reporting | Uses property inventory and status information. |
| PG-013 – User and Access Administration | Controls access to property information and actions. |

## 8. Diagram Interpretation

The diagram represents the proposed future-state business workflow rather than a technical system architecture.

The platform supports information validation, record management, status tracking and workflow visibility. Business decisions, such as accepting a property into inventory, remain with authorized business participants.

The diagram should be read together with PC-PA-030 for detailed business rules, data attributes, exception handling, roles, controls and process requirements.
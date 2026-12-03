# To-Be Property Owner and Seller Management – Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-044 |
| Document Name | To-Be Property Owner and Seller Management BPMN |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 13 December 2026 |
| Status | Draft – For Analysis and Validation |
| Process Group | PG-002 – Property Owner and Seller Management |
| Related Process IDs | PR-005 to PR-008 |
| Related Analysis | PC-PA-031 – To-Be Property Owner and Seller Management Process Design |

---

## 1. Purpose

This document represents the proposed future-state workflow for Property Owner and Seller Management within PropConnect.

It illustrates how owner information is captured, validated, registered, associated with property records, maintained and eventually marked inactive or archived.

The workflow establishes a centralized owner profile while maintaining a clear distinction between an owner record and an individual property record.

## 2. Process Participants

- Property Owner / Seller
- Real Estate Agent
- Operations Coordinator
- Sales Manager
- PropConnect Platform

## 3. To-Be Process Flow

```mermaid
flowchart TD
    A([Start: Owner or Seller Identified]) --> B[Capture Initial Owner Information]
    B --> C[Create Owner Registration Request]
    C --> D[Enter Contact and Relationship Details]
    D --> E[Record Owner Type and Communication Preferences]
    E --> F[Submit Owner Information]

    F --> G[Validate Mandatory Owner Information]
    G --> H{Information Complete?}

    H -- No --> I[Request Missing Information]
    I --> J[Receive Corrected Information]
    J --> F

    H -- Yes --> K[Search Existing Owner Records]
    K --> L{Potential Duplicate Found?}

    L -- Yes --> M[Review Existing Owner Profile]
    M --> N{Same Owner or Entity?}
    N -- Yes --> O[Update Existing Profile or Link New Information]
    N -- No --> P[Proceed with New Owner Profile]

    L -- No --> P
    P --> Q[Review Contact and Available Supporting Information]
    Q --> R{Information Suitable for Registration?}

    R -- No --> S[Place Request on Hold]
    S --> T[Request Clarification or Supporting Information]
    T --> Q

    R -- Yes --> U[Register Owner Profile]
    U --> V[Generate Unique Owner ID]
    V --> W[Record Owner Category and Contact Details]
    W --> X[Record Communication Preferences and Consent Information]
    X --> Y[Set Owner Profile Status]

    Y --> Z{Property Association Required?}

    Z -- Yes --> AA[Identify Existing or Proposed Property Record]
    AA --> AB[Select or Create Property Association Request]
    AB --> AC[Record Owner to Property Relationship]
    AC --> AD[Record Ownership or Representative Relationship Type]
    AD --> AE[Capture Available Authorization Evidence and Source]
    AE --> AF[Review Relationship Information]

    AF --> AG{Relationship Information Acceptable?}
    AG -- No --> AH[Flag Relationship for Clarification]
    AH --> AI[Request Additional Information]
    AI --> AF

    AG -- Yes --> AJ[Confirm Business Record Association]
    AJ --> AK[Update Owner and Property Relationship History]

    Z -- No --> AL[Retain Owner Profile Without Property Association]
    AK --> AM[Make Owner Profile Available to Authorized Users]
    AL --> AM

    AM --> AN[Monitor Owner Information and Relationships]
    AN --> AO{Owner Information Change Required?}

    AO -- Yes --> AP[Submit Owner Profile Update]
    AP --> AQ[Validate Proposed Changes]
    AQ --> AR{Update Authorized and Valid?}
    AR -- No --> AS[Return Update for Correction or Review]
    AS --> AP
    AR -- Yes --> AT[Save Updated Owner Information]
    AT --> AU[Record Change History]
    AU --> AN

    AO -- No --> AV{New Property Relationship?}
    AV -- Yes --> AA

    AV -- No --> AW{Owner Profile Inactive or Closed?}
    AW -- No --> AN

    AW -- Yes --> AX[Review Active Property Associations and Pending Activities]
    AX --> AY{Outstanding Dependencies Exist?}

    AY -- Yes --> AZ[Resolve or Reassign Pending Activities]
    AZ --> BA[Review Profile Closure]
    AY -- No --> BA

    BA --> BB[Update Owner Profile Status]
    BB --> BC[Retain Required Historical Information]
    BC --> BD([End: Owner Profile Inactive or Archived])
```

## 4. Key Process Decisions

| Decision | Description |
|---|---|
| Information Complete? | Checks whether mandatory owner information has been captured. |
| Potential Duplicate Found? | Identifies a possible existing owner profile. |
| Same Owner or Entity? | Determines whether the existing profile should be reused or a new profile created. |
| Information Suitable for Registration? | Checks whether available information is sufficient for business registration. |
| Property Association Required? | Determines whether the owner must be associated with an existing or proposed property. |
| Relationship Information Acceptable? | Checks whether the recorded relationship and available supporting information are adequate for the intended business use. |
| Owner Information Change Required? | Identifies whether contact, preference or relationship information requires an update. |
| Update Authorized and Valid? | Checks whether the proposed profile change is permitted and sufficiently supported. |
| New Property Relationship? | Determines whether an additional property association is required. |
| Owner Profile Inactive or Closed? | Determines whether the profile should move out of active use. |
| Outstanding Dependencies Exist? | Identifies active property associations, enquiries, negotiations, transactions or other activities requiring review before closure. |

## 5. Important Process Controls

1. Every owner profile must have a unique Owner ID.
2. Duplicate owner profiles must be reviewed before a new profile is registered.
3. Owner profiles and property records must remain separate business entities.
4. A single owner may be associated with multiple properties.
5. A property may be associated with multiple owners or authorized representatives where applicable.
6. Each owner-property association must identify the relationship type.
7. Available authorization evidence and its source should be recorded where relevant.
8. Changes to owner contact information and relationship details must be traceable.
9. Communication preferences and consent information must be maintained appropriately.
10. Sensitive owner information must only be accessible to authorized users.
11. Owner profile deactivation must not automatically deactivate associated property records.
12. Historical owner and property relationship information must be retained according to approved retention rules.
13. Registration of an owner or recording of an association does not establish legal ownership.
14. The consultancy's information capture process must not be represented as legal title verification or statutory due diligence.

## 6. Process Boundaries

**Start:** A property owner, seller or authorized representative is identified as a potential business contact.

**End:** The owner profile and relevant relationships are registered and maintained, or the profile is marked inactive or archived.

The process covers business information management and relationship tracking. Legal ownership determination, title verification, legal authorization certification and statutory due diligence remain outside the platform's responsibility.

## 7. Related Process Groups

| Process Group | Relationship |
|---|---|
| PG-001 – Property Acquisition and Management | Uses owner information when registering properties. |
| PG-003 – Customer Management | Supports identification and management of individuals who may participate in multiple business relationships. |
| PG-004 – Enquiry Management | May use owner information when enquiries relate to property availability or ownership contacts. |
| PG-006 – Agent Assignment and Coordination | Supports assignment of owner-related activities. |
| PG-007 – Follow-up Management | Tracks owner communication and pending information activities. |
| PG-009 – Site Visit Management | Uses relevant owner or representative contact information for coordination. |
| PG-010 – Negotiation Management | Uses authorized owner and seller contact information. |
| PG-011 – Transaction Management | Supports owner-related transaction coordination records. |
| PG-012 – Management Reporting | Provides owner and property relationship information for authorized reporting. |
| PG-013 – User and Access Administration | Controls access to owner information. |

## 8. Diagram Interpretation

The diagram represents the proposed future-state business workflow rather than a technical architecture.

PropConnect provides centralized owner profiles, duplicate identification, relationship tracking, information maintenance and status visibility.

The owner profile is maintained independently from the property record. This supports multiple-property relationships, multiple owners and authorized representatives without creating unnecessary duplicate property or owner records.

Business users remain responsible for evaluating the information and supporting evidence required for their operational activities. Recording an owner-property relationship does not constitute legal verification of ownership or authority to sell.

The diagram should be read together with PC-PA-031 for detailed business rules, data requirements, exceptions, roles, controls, KPIs and validation criteria.
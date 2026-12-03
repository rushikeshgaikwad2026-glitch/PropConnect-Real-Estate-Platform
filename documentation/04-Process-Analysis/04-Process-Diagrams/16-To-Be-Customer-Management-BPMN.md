# To-Be Customer Management – Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-045 |
| Document Name | To-Be Customer Management BPMN |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 14 December 2026 |
| Status | Draft – For Analysis and Validation |
| Process Group | PG-003 – Customer Management |
| Related Process IDs | PR-009 to PR-012 |
| Related Analysis | PC-PA-032 – To-Be Customer Management Process Design |

---

## 1. Purpose

This document represents the proposed future-state Customer Management workflow within PropConnect.

It illustrates how customer information is captured, validated, registered, maintained and connected to customer requirements and related business activities.

The workflow emphasizes centralized customer profiles, duplicate identification, structured requirement capture, communication preferences, data accuracy and controlled access.

## 2. Process Participants

- Buyer / Tenant / Prospective Customer
- Real Estate Agent
- Operations Coordinator
- Sales Manager
- PropConnect Platform

## 3. To-Be Process Flow

```mermaid
flowchart TD
    A([Start: Customer Identified]) --> B[Receive Customer Information]
    B --> C[Capture Contact and Basic Profile Details]
    C --> D[Record Customer Category and Preferred Contact Method]
    D --> E[Submit Customer Registration Information]

    E --> F[Validate Mandatory Customer Information]
    F --> G{Mandatory Information Complete?}

    G -- No --> H[Request Missing or Corrected Information]
    H --> I[Receive Updated Information]
    I --> E

    G -- Yes --> J[Search Existing Customer Profiles]
    J --> K{Potential Duplicate Found?}

    K -- Yes --> L[Review Existing Customer Profile]
    L --> M{Same Customer?}

    M -- Yes --> N[Review Existing Customer Information]
    M -- No --> O[Proceed with New Customer Registration]

    K -- No --> O

    N --> P{Existing Profile Suitable for Reuse?}
    P -- No --> Q[Resolve Duplicate or Data Conflict]
    Q --> R[Review Customer Records]
    R --> N

    P -- Yes --> S[Update Existing Profile Where Authorized]
    O --> T[Create New Customer Profile]
    S --> U[Maintain Customer Contact and Profile Information]
    T --> U

    U --> V[Generate or Confirm Unique Customer ID]
    V --> W[Record Communication Preferences and Consent Information]
    W --> X[Set Customer Profile Status]
    X --> Y{Customer Requirement Available?}

    Y -- Yes --> Z[Capture Buying or Rental Requirement]
    Z --> AA[Record Location, Budget and Property Preferences]
    AA --> AB[Validate Requirement Information]
    AB --> AC{Requirement Information Complete?}

    AC -- No --> AD[Request Additional Requirement Details]
    AD --> AE[Update Customer Requirement]
    AE --> AB

    AC -- Yes --> AF[Save Customer Requirement]
    Y -- No --> AG[Retain Customer Profile Without Active Requirement]

    AF --> AH[Associate Requirement with Customer Profile]
    AG --> AI[Make Customer Profile Available to Authorized Users]
    AH --> AI

    AI --> AJ[Associate Enquiries and Related Business Activities]
    AJ --> AK[Monitor Customer Interactions and Profile Changes]
    AK --> AL{Customer Information Change Required?}

    AL -- Yes --> AM[Submit Customer Profile Update]
    AM --> AN[Validate Update Request]
    AN --> AO{Update Valid and Authorized?}

    AO -- No --> AP[Return Update for Correction or Review]
    AP --> AM

    AO -- Yes --> AQ[Save Updated Customer Information]
    AQ --> AR[Record Change History]
    AR --> AK

    AL -- No --> AS{New Customer Requirement?}
    AS -- Yes --> Z

    AS -- No --> AT{Customer Requests Inactivation or Closure?}
    AT -- No --> AK

    AT -- Yes --> AU[Review Active Enquiries, Leads and Opportunities]
    AU --> AV{Open Business Activities Exist?}

    AV -- Yes --> AW[Resolve or Reassign Pending Activities]
    AW --> AX[Review Customer Profile Closure]

    AV -- No --> AX

    AX --> AY[Update Customer Profile Status]
    AY --> AZ[Retain Required Historical Records]
    AZ --> BA([End: Customer Profile Inactive or Closed])
```

## 4. Key Process Decisions

| Decision | Description |
|---|---|
| Mandatory Information Complete? | Checks whether required customer information has been captured. |
| Potential Duplicate Found? | Identifies a possible existing customer profile. |
| Same Customer? | Determines whether the existing record represents the same customer. |
| Existing Profile Suitable for Reuse? | Checks whether the existing profile can be reused or requires data correction. |
| Customer Requirement Available? | Determines whether a buying or rental requirement has been captured. |
| Requirement Information Complete? | Checks whether the information required for property matching is available. |
| Update Valid and Authorized? | Checks whether a profile modification is permitted and sufficiently supported. |
| New Customer Requirement? | Determines whether the customer has a new or revised property requirement. |
| Customer Requests Inactivation or Closure? | Identifies whether the customer profile should move out of active use. |
| Open Business Activities Exist? | Identifies enquiries, leads, opportunities, follow-ups, negotiations or transactions requiring review. |

## 5. Important Process Controls

1. Every customer must have a unique Customer ID.
2. Potential duplicate profiles must be reviewed before creating a new customer record.
3. Customer contact details must be validated before use in operational activities.
4. Customer requirements must be stored separately from general customer profile information.
5. A customer may have multiple enquiries and multiple property requirements.
6. Buying and rental requirements must be distinguishable.
7. Customer communication preferences must be recorded and respected.
8. Consent information must be maintained where applicable.
9. Customer profile changes must be traceable.
10. Customer information must only be accessible to authorized users.
11. Customer profile inactivation must not automatically close enquiries, leads or opportunities.
12. Historical customer information must be retained according to approved data retention rules.
13. Customer data must not be exposed through unauthorized reports or exports.
14. Customer requirements must be reviewed for accuracy before being used for property matching.

## 6. Process Boundaries

**Start:** A prospective buyer, tenant or other customer is identified and customer information is received.

**End:** The customer profile and related requirements are maintained for operational use, or the profile is marked inactive or closed.

The process covers customer information and requirement management. It does not include external financial eligibility verification, identity certification or legal validation unless separately approved as an external process.

## 7. Related Process Groups

| Process Group | Relationship |
|---|---|
| PG-002 – Property Owner and Seller Management | Supports individuals who may participate in multiple business relationships. |
| PG-004 – Enquiry Management | Uses customer profiles to register incoming enquiries. |
| PG-005 – Lead and Opportunity Management | Uses customer information for qualified prospects and potential transactions. |
| PG-006 – Agent Assignment and Coordination | Supports assignment of customer-related responsibilities. |
| PG-007 – Follow-up Management | Tracks customer communication and follow-up activities. |
| PG-008 – Property Search and Matching | Uses customer requirements to identify suitable properties. |
| PG-009 – Site Visit Management | Uses customer and requirement information to coordinate visits. |
| PG-010 – Negotiation Management | Uses customer and opportunity information during negotiations. |
| PG-011 – Transaction Management | Supports transaction-related customer records. |
| PG-012 – Management Reporting | Provides authorized customer and requirement reporting. |
| PG-013 – User and Access Administration | Controls access to customer information. |

## 8. Diagram Interpretation

The diagram represents the proposed future-state business workflow rather than a technical system architecture.

PropConnect provides centralized customer profiles, duplicate identification, structured requirement capture, customer information maintenance and relationship tracking.

A customer profile represents the individual or business contact, while an enquiry represents a specific incoming request and a lead represents a qualified prospect. These records should remain distinct while maintaining appropriate relationships.

Customer profile inactivation does not automatically close associated enquiries, leads or opportunities. Open business activities must be reviewed before the profile is closed.

The diagram should be read together with PC-PA-032 for detailed business rules, data requirements, exceptions, roles, controls, KPIs and validation criteria.
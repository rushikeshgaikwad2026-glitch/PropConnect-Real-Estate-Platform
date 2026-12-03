# To-Be Property Search and Matching – Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-050 |
| Document Name | To-Be Property Search and Matching BPMN |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 19 December 2026 |
| Status | Draft – For Analysis and Validation |
| Process Group | PG-008 – Property Search and Matching |
| Related Process IDs | PR-029 to PR-032 |
| Related Analysis | PC-PA-037 – To-Be Property Search and Matching Process Design |

---

## 1. Purpose

This document represents the proposed future-state Property Search and Matching workflow within PropConnect.

It illustrates how customer requirements are captured or retrieved, how available property inventory is searched using defined criteria, how candidate properties are evaluated and shortlisted, and how suitable options are reviewed and shared with customers.

The workflow aims to improve property discovery, reduce repetitive manual searching, maintain property availability awareness and provide traceable matching outcomes.

## 2. Process Participants

- Buyer / Tenant
- Real Estate Agent
- Sales Manager
- Operations Coordinator
- Property Owner / Authorized Representative
- PropConnect Platform

## 3. To-Be Process Flow

```mermaid id="p7x4qk"
flowchart TD
    A([Start: Property Search Requirement Identified]) --> B[Receive Customer Property Requirement]
    B --> C[Retrieve Customer Profile]
    C --> D[Retrieve or Create Requirement Record]
    D --> E[Capture Transaction Type and Property Preferences]
    E --> F[Capture Location Budget Property Type and Other Criteria]
    F --> G[Validate Requirement Information]
    G --> H{Requirement Information Sufficient?}

    H -- No --> I[Request Missing Requirement Details]
    I --> J[Update Customer Requirement]
    J --> G

    H -- Yes --> K[Identify Search Criteria and Mandatory Constraints]
    K --> L[Retrieve Eligible Property Inventory]
    L --> M[Apply Property Type and Transaction Type Filters]
    M --> N[Apply Location and Budget Filters]
    N --> O[Apply Additional Property Preferences]
    O --> P[Check Property Status and Availability Information]
    P --> Q{Candidate Properties Found?}

    Q -- No --> R[Record No Match Outcome]
    R --> S[Review Search Criteria]
    S --> T{Criteria Can Be Revised?}
    T -- Yes --> U[Discuss Alternative Requirements with Customer]
    U --> V[Update Search Criteria]
    V --> K
    T -- No --> W[Record Search Outcome and Customer Preference]
    W --> X[Schedule Future Search or Follow-up]
    X --> Y([End: No Suitable Property Identified])

    Q -- Yes --> Z[Create Candidate Property List]
    Z --> AA[Evaluate Candidate Properties Against Requirements]
    AA --> AB[Identify Missing or Unverified Property Information]
    AB --> AC{Candidate Information Sufficient?}

    AC -- No --> AD[Request Property Information Update]
    AD --> AE[Coordinate with Owner or Authorized Representative]
    AE --> AF[Update Property Record Where Information Is Available]
    AF --> AA

    AC -- Yes --> AG[Compare Property Attributes and Preferences]
    AG --> AH[Prepare Property Shortlist]
    AH --> AI[Agent Reviews Shortlisted Properties]
    AI --> AJ{Properties Suitable for Customer Review?}

    AJ -- No --> AK[Remove Unsuitable Candidates]
    AK --> AL{Any Suitable Candidate Remaining?}
    AL -- No --> R
    AL -- Yes --> AH

    AJ -- Yes --> AM[Validate Current Property Status Before Recommendation]
    AM --> AN{Property Available for Consideration?}

    AN -- No --> AO[Remove or Flag Unavailable Property]
    AO --> AL

    AN -- Yes --> AP[Record Matching Rationale and Relevant Limitations]
    AP --> AQ[Prepare Property Recommendations]
    AQ --> AR[Share Approved Property Options with Customer]
    AR --> AS[Record Customer Response and Feedback]
    AS --> AT{Customer Interested in Any Property?}

    AT -- No --> AU[Capture Reason for Rejection or Preference Change]
    AU --> AV{Further Search Required?}
    AV -- Yes --> AW[Update Customer Requirement or Search Criteria]
    AW --> K
    AV -- No --> AX[Create Follow-up Activity if Required]
    AX --> AY([End: Search Closed or Deferred])

    AT -- Yes --> AZ[Select Customer-Preferred Property]
    AZ --> BA[Confirm Property Status and Visit Readiness]
    BA --> BB{Customer Wants Site Visit?}

    BB -- Yes --> BC[Create Site Visit Request]
    BC --> BD[Transfer Customer Property and Agent Context]
    BD --> BE[Initiate Site Visit Management Process]
    BE --> BF[Receive Site Visit Outcome]
    BF --> BG{Customer Continues Interest?}

    BG -- Yes --> BH[Update Customer and Opportunity Records]
    BH --> BI([End: Property Interest Progressed])

    BG -- No --> AU

    BB -- No --> BJ[Record Customer Decision and Next Action]
    BJ --> BK{Further Discussion or Follow-up Required?}
    BK -- Yes --> BL[Create Follow-up Activity]
    BL --> BM[Monitor Customer Response]
    BM --> BK
    BK -- No --> BN([End: Property Search Outcome Recorded])
```

## 4. Key Process Decisions

| Decision | Description |
|---|---|
| Requirement Information Sufficient? | Checks whether the customer requirement contains enough information for a meaningful search. |
| Candidate Properties Found? | Determines whether available inventory contains properties matching the search constraints. |
| Criteria Can Be Revised? | Determines whether the customer is willing to consider alternative requirements. |
| Candidate Information Sufficient? | Checks whether candidate property information is sufficiently complete for evaluation. |
| Properties Suitable for Customer Review? | Determines whether the shortlisted properties meet the agent's review criteria. |
| Any Suitable Candidate Remaining? | Checks whether at least one candidate remains after removing unsuitable properties. |
| Property Available for Consideration? | Checks the recorded property status and latest available information before recommendation. |
| Customer Interested in Any Property? | Determines whether the customer wishes to proceed with one or more recommended options. |
| Further Search Required? | Determines whether the search should continue with revised criteria. |
| Customer Wants Site Visit? | Determines whether the customer requests a physical property visit. |
| Customer Continues Interest? | Uses site visit feedback to determine whether the customer wishes to proceed. |
| Further Discussion or Follow-up Required? | Determines whether another customer interaction is needed after recommendations. |

## 5. Important Process Controls

1. Property search must be linked to a customer or identifiable customer requirement.
2. Buying and rental requirements must be distinguishable.
3. Search criteria must be recorded and maintainable.
4. Mandatory customer constraints must be distinguishable from preferences.
5. Only eligible property records should be included in candidate search results.
6. Property status and availability information must be checked before recommendations are shared.
7. Candidate property information must retain its source and recorded verification status.
8. Incomplete or unverified property attributes must not be presented as confirmed facts.
9. Agents must review shortlisted properties before recommending them.
10. Matching criteria and recommendation rationale must be traceable where supported.
11. Customer feedback and rejection reasons should be recorded.
12. Revised search criteria must not erase earlier requirement history.
13. Unavailable properties must be removed or clearly flagged before further coordination.
14. Site visit requests must retain links to the customer, requirement and selected property.
15. Property matching must not imply legal title verification, physical inspection certification or guaranteed availability.
16. Access to customer requirements and property information must follow authorized role permissions.
17. Search results must reflect the latest available information recorded in PropConnect.

## 6. Process Boundaries

**Start:** A customer requirement is received or an existing requirement is identified for property search.

**End:** Suitable property recommendations are shared and recorded, a site visit is initiated, or the search is closed or deferred with an appropriate outcome.

The process covers requirement-based property discovery, filtering, evaluation, shortlisting, recommendation and customer feedback.

Physical property visits are governed by PG-009. Negotiation and transaction activities are governed by PG-010 and PG-011 respectively.

## 7. Related Process Groups

| Process Group | Relationship |
|---|---|
| PG-001 – Property Acquisition and Management | Provides the available property inventory. |
| PG-002 – Property Owner and Seller Management | Provides owner and authorized representative information for property coordination. |
| PG-003 – Customer Management | Provides customer profiles and property requirements. |
| PG-004 – Enquiry Management | Supplies initial customer interest and property enquiry information. |
| PG-005 – Lead and Opportunity Management | Provides qualified customer and opportunity context. |
| PG-007 – Follow-up Management | Supports recommendation follow-ups and customer feedback. |
| PG-009 – Site Visit Management | Receives requests for visits to selected properties. |
| PG-010 – Negotiation Management | Receives customer interest progressing toward commercial discussion. |
| PG-012 – Management Reporting | Uses search, matching and recommendation outcome information. |
| PG-013 – User and Access Administration | Controls access to customer and property information. |

## 8. Diagram Interpretation

The diagram represents the proposed future-state business workflow rather than a technical system architecture.

PropConnect supports rule-based property discovery by comparing customer requirements with recorded property attributes and availability information.

The search process distinguishes mandatory constraints from optional preferences. A candidate property is not automatically a recommendation; it must be reviewed for information completeness, suitability and recorded availability status.

Advanced AI-driven recommendations are not assumed as part of the initial release. The initial approach focuses on configurable search filters, structured property data and transparent matching criteria.

A property recommendation does not guarantee physical condition, legal status, continued availability or owner authorization. Such matters remain subject to the relevant verification and coordination activities.

The diagram should be read together with PC-PA-037 for detailed business rules, data requirements, exceptions, roles, controls, KPIs and validation criteria.
# To-Be Negotiation Management – Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-052 |
| Document Name | To-Be Negotiation Management BPMN |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 21 December 2026 |
| Status | Draft – For Analysis and Validation |
| Process Group | PG-010 – Negotiation Management |
| Related Process IDs | PR-037 to PR-040 |
| Related Analysis | PC-PA-039 – To-Be Negotiation Management Process Design |

---

## 1. Purpose

This document represents the proposed future-state Negotiation Management workflow within PropConnect.

It illustrates how negotiation activities are initiated, how initial offers and counteroffers are recorded, how commercial terms are reviewed and communicated, and how negotiation outcomes are captured.

The workflow establishes version-controlled offer history, approval controls, clear responsibility, negotiation status visibility and structured handoffs to Transaction Management.

## 2. Process Participants

- Buyer / Tenant
- Property Owner / Seller / Authorized Representative
- Real Estate Agent
- Sales Manager
- Operations Coordinator
- PropConnect Platform

## 3. To-Be Process Flow

```mermaid id="n5v8qx"
flowchart TD
    A([Start: Negotiation Requirement Identified]) --> B[Receive Negotiation Request]
    B --> C[Retrieve Customer and Opportunity Details]
    C --> D[Retrieve Relevant Property and Visit Information]
    D --> E[Validate Negotiation Readiness]
    E --> F{Required Information Available?}

    F -- No --> G[Request Missing Information]
    G --> H[Update Negotiation Context]
    H --> E

    F -- Yes --> I[Create Negotiation Record]
    I --> J[Generate Unique Negotiation ID]
    J --> K[Link Customer Property Opportunity and Responsible Agent]
    K --> L[Capture Transaction Type and Negotiation Context]
    L --> M[Set Initial Negotiation Status]
    M --> N[Identify Authorized Negotiation Participants]

    N --> O[Capture Initial Offer or Proposed Terms]
    O --> P[Record Offer Amount and Relevant Conditions]
    P --> Q[Validate Offer Information]
    Q --> R{Offer Information Complete?}

    R -- No --> S[Request Offer Clarification]
    S --> T[Update Offer Details]
    T --> Q

    R -- Yes --> U[Check Approval Requirements]
    U --> V{Internal Approval Required?}

    V -- Yes --> W[Submit Offer for Authorized Review]
    W --> X{Offer Approved Internally?}
    X -- No --> Y[Record Rejection or Revision Reason]
    Y --> Z{Offer Can Be Revised?}
    Z -- No --> ZA[Close or Hold Negotiation]
    ZA --> ZB([End: Negotiation Not Progressed])
    Z -- Yes --> O

    X -- Yes --> AA[Create Offer Version]
    V -- No --> AA

    AA --> AB[Record Offer Version and Submission Date]
    AB --> AC[Communicate Offer Through Responsible Agent]
    AC --> AD[Record Offer Communication]
    AD --> AE[Wait for Counterparty Response]
    AE --> AF{Response Received?}

    AF -- No --> AG[Create Follow-up Activity]
    AG --> AH[Monitor Response Due Date]
    AH --> AI{Response Received After Follow-up?}
    AI -- No --> AJ{Negotiation Still Active?}
    AJ -- Yes --> AG
    AJ -- No --> ZA
    AI -- Yes --> AK[Record Counterparty Response]

    AF -- Yes --> AK

    AK --> AL{Counterparty Response Type}

    AL -- Accepted --> AM[Record Acceptance in Principle]
    AM --> AN[Validate Agreed Commercial Terms]
    AN --> AO{Terms Consistent and Complete?}
    AO -- No --> AP[Resolve Outstanding Term Clarifications]
    AP --> AN

    AO -- Yes --> AQ[Record Negotiation Outcome]
    AQ --> AR[Prepare Transaction Handoff]
    AR --> AS[Transfer Customer Property Opportunity and Offer History]
    AS --> AT[Initiate Transaction Management Process]
    AT --> AU[Update Opportunity and Negotiation Status]
    AU --> AV([End: Negotiation Progressed to Transaction Coordination])

    AL -- Counteroffer --> AW[Capture Counteroffer Details]
    AW --> AX[Create New Offer Version]
    AX --> AY[Compare Revised Terms with Previous Offer]
    AY --> AZ[Review Approval Requirements]
    AZ --> BA{Additional Approval Required?}
    BA -- Yes --> BB[Submit Revised Offer for Approval]
    BB --> BC{Revised Offer Approved?}
    BC -- No --> BD[Record Approval Rejection]
    BD --> BE{Further Revision Possible?}
    BE -- Yes --> AW
    BE -- No --> ZA
    BC -- Yes --> BF[Communicate Revised Offer]
    BA -- No --> BF
    BF --> AE

    AL -- Rejected --> BG[Record Rejection and Reason]
    BG --> BH{Further Negotiation Possible?}
    BH -- Yes --> BI[Review Alternative Commercial Terms]
    BI --> AW
    BH -- No --> BJ[Close Negotiation as Unsuccessful]
    BJ --> BK[Update Opportunity Outcome]
    BK --> BL([End: Negotiation Closed])

    AL -- Clarification Required --> BM[Record Clarification Request]
    BM --> BN[Coordinate with Relevant Party]
    BN --> BO[Update Negotiation Information]
    BO --> AE

    AL -- Withdrawn --> BP[Record Withdrawal Reason]
    BP --> BQ[Update Negotiation Status]
    BQ --> BR[Review Opportunity Continuation]
    BR --> BS{Opportunity Can Continue?}
    BS -- Yes --> BT[Return Opportunity for Further Development]
    BT --> BU([End: Negotiation Withdrawn and Opportunity Retained])
    BS -- No --> BJ
```

## 4. Key Process Decisions

| Decision | Description |
|---|---|
| Required Information Available? | Checks whether customer, property, opportunity and negotiation context is sufficient. |
| Offer Information Complete? | Validates the proposed offer and commercial terms. |
| Internal Approval Required? | Determines whether the offer requires authorized internal review. |
| Offer Approved Internally? | Records the approval decision for the submitted offer. |
| Offer Can Be Revised? | Determines whether a rejected offer can be corrected or resubmitted. |
| Response Received? | Checks whether the counterparty has responded to the submitted offer. |
| Response Received After Follow-up? | Checks whether a response was received following a follow-up activity. |
| Negotiation Still Active? | Determines whether the negotiation should remain open. |
| Counterparty Response Type | Classifies the response as accepted, counteroffer, rejected, clarification required or withdrawn. |
| Terms Consistent and Complete? | Checks whether the proposed agreed terms are sufficiently clear for handoff. |
| Additional Approval Required? | Determines whether a revised offer requires another approval. |
| Revised Offer Approved? | Records the approval outcome for a revised offer. |
| Further Revision Possible? | Determines whether another counteroffer or revision can be attempted. |
| Further Negotiation Possible? | Determines whether an alternative commercial proposal is appropriate. |
| Opportunity Can Continue? | Determines whether the opportunity remains active after negotiation withdrawal. |

## 5. Important Process Controls

1. Every negotiation must have a unique Negotiation ID.
2. Negotiation records must be linked to the relevant customer, property and opportunity.
3. The responsible agent or authorized owner must be identifiable.
4. Offers and counteroffers must be recorded as separate versions.
5. Previous offer versions must remain available for historical review.
6. Offer amounts and commercial terms must be recorded accurately.
7. Internal approval requirements must follow approved authority rules.
8. Approval decisions must be traceable to the authorized decision-maker.
9. Counterparty responses must be recorded with dates and relevant communication details.
10. Rejected, withdrawn, pending and accepted-in-principle outcomes must remain distinguishable.
11. Follow-up activities must be created where responses are pending.
12. Agreed commercial terms must be reviewed before transaction handoff.
13. Transaction handoff must preserve negotiation and offer history.
14. Negotiation acceptance in principle must not be represented as a legally executed contract.
15. Negotiation closure must include an appropriate outcome and reason.
16. Closing a negotiation must not automatically delete the associated opportunity.
17. Access to commercial and customer information must follow authorized role permissions.
18. External legal, banking, tax and statutory responsibilities must remain outside the platform's consultancy coordination boundary.

## 6. Process Boundaries

**Start:** A specific opportunity requires commercial discussion or negotiation.

**End:** Negotiation is recorded as accepted in principle and handed to Transaction Management, or closed as unsuccessful, withdrawn or otherwise discontinued.

The process covers offer and counteroffer tracking, commercial discussion coordination, internal approvals, outcome recording and transaction handoff.

Formal agreement preparation, legal advice, title verification, statutory compliance, payment processing and other external professional services are outside this process.

## 7. Related Process Groups

| Process Group | Relationship |
|---|---|
| PG-002 – Property Owner and Seller Management | Provides owner and authorized representative information. |
| PG-003 – Customer Management | Provides customer information and communication preferences. |
| PG-005 – Lead and Opportunity Management | Supplies the opportunity requiring negotiation and receives negotiation outcomes. |
| PG-006 – Agent Assignment and Coordination | Supports assignment of negotiation responsibilities. |
| PG-007 – Follow-up Management | Supports pending responses and negotiation follow-ups. |
| PG-009 – Site Visit Management | Provides visit outcomes and customer interest context. |
| PG-011 – Transaction Management | Receives accepted-in-principle negotiations for transaction coordination. |
| PG-012 – Management Reporting | Uses negotiation status, duration and outcome information. |
| PG-013 – User and Access Administration | Controls access to commercial and customer records. |

## 8. Diagram Interpretation

The diagram represents the proposed future-state business workflow rather than a technical system architecture.

PropConnect provides centralized negotiation records, offer versioning, approval tracking, communication history, follow-up visibility and outcome reporting.

Each offer or counteroffer must retain its own version and relevant decision history. This enables authorized users to understand how commercial terms changed over time.

Acceptance in principle represents a recorded commercial outcome for consultancy coordination. It does not independently establish a legally binding contract, complete statutory formalities or guarantee successful transaction closure.

The diagram should be read together with PC-PA-039 for detailed business rules, data requirements, exceptions, roles, controls, KPIs and validation criteria.

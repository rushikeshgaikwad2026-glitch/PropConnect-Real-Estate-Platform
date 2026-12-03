# To-Be Transaction Management – Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-053 |
| Document Name | To-Be Transaction Management BPMN |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 22 December 2026 |
| Status | Draft – For Analysis and Validation |
| Process Group | PG-011 – Transaction Management |
| Related Process IDs | PR-041 to PR-044 |
| Related Analysis | PC-PA-040 – To-Be Transaction Management Process Design |

---

## 1. Purpose

This document represents the proposed future-state Transaction Management workflow within PropConnect.

It illustrates how a negotiation outcome accepted in principle is handed over for transaction coordination, how transaction records are established, how milestones and pending actions are tracked, and how transaction outcomes are recorded.

The workflow establishes transaction ownership, milestone visibility, coordination of relevant parties, issue escalation and traceable closure.

## 2. Process Participants

- Buyer / Tenant
- Property Owner / Seller / Authorized Representative
- Real Estate Agent
- Sales Manager
- Operations Coordinator
- External Legal / Financial / Professional Representatives
- PropConnect Platform

## 3. To-Be Process Flow

```mermaid id="t8q5vx"
flowchart TD
    A([Start: Negotiation Accepted in Principle]) --> B[Receive Transaction Handoff]
    B --> C[Retrieve Customer Property and Opportunity Details]
    C --> D[Retrieve Negotiation and Agreed Commercial Terms]
    D --> E[Validate Handoff Information]
    E --> F{Handoff Information Complete?}

    F -- No --> G[Request Missing Information]
    G --> H[Coordinate with Negotiation Owner]
    H --> I[Update Handoff Details]
    I --> E

    F -- Yes --> J[Create Transaction Record]
    J --> K[Generate Unique Transaction ID]
    K --> L[Link Customer Property Opportunity and Negotiation]
    L --> M[Record Transaction Type Sale or Rental]
    M --> N[Assign Transaction Coordinator]
    N --> O[Define Transaction Milestones]
    O --> P[Record Expected Dates and Responsible Parties]
    P --> Q[Set Initial Transaction Status]
    Q --> R[Notify Relevant Participants]

    R --> S[Review Transaction Readiness]
    S --> T{Coordination Readiness Confirmed?}

    T -- No --> U[Identify Outstanding Information or Dependencies]
    U --> V[Create Follow-up or Pending Action]
    V --> W[Assign Responsible Party]
    W --> X[Monitor Outstanding Action]
    X --> Y{Action Resolved?}
    Y -- No --> Z[Review Delay or Escalation Requirement]
    Z --> AA{Escalation Required?}
    AA -- Yes --> AB[Notify Authorized Manager]
    AB --> AC[Review Resolution Options]
    AC --> X
    AA -- No --> X
    Y -- Yes --> S

    T -- Yes --> AD[Coordinate Next Transaction Milestone]
    AD --> AE[Identify Required External Activities]
    AE --> AF[Record External Party and Activity Status]
    AF --> AG[Track Relevant Documentation Coordination]
    AG --> AH[Record Communication and Progress]
    AH --> AI{Milestone Completed or Updated?}

    AI -- No --> AJ[Monitor Pending Milestone]
    AJ --> AK{Milestone Overdue?}
    AK -- Yes --> AL[Flag Delay and Create Follow-up]
    AL --> AM[Notify Responsible Coordinator]
    AM --> AN[Review Delay and Required Action]
    AN --> AD
    AK -- No --> AD

    AI -- Yes --> AO[Record Milestone Outcome and Date]
    AO --> AP[Update Transaction Progress]
    AP --> AQ{More Milestones Pending?}

    AQ -- Yes --> AD
    AQ -- No --> AR[Review Transaction Completion Information]

    AR --> AS{Required Completion Evidence or Confirmation Available?}
    AS -- No --> AT[Identify Missing Completion Information]
    AT --> AU[Request Confirmation from Relevant Party]
    AU --> AV[Update Completion Information]
    AV --> AR

    AS -- Yes --> AW[Perform Internal Transaction Coordination Review]
    AW --> AX{Internal Closure Criteria Satisfied?}

    AX -- No --> AY[Record Outstanding Items]
    AY --> AZ[Create Resolution Actions]
    AZ --> BA[Assign and Monitor Resolution]
    BA --> AW

    AX -- Yes --> BB[Record Transaction Outcome]
    BB --> BC{Transaction Outcome}

    BC -- Completed --> BD[Mark Transaction as Completed]
    BD --> BE[Update Related Opportunity Outcome]
    BE --> BF[Record Completion Date and Summary]
    BF --> BG[Close Transaction Coordination Activities]
    BG --> BH([End: Transaction Completed])

    BC -- Not Completed --> BI[Record Failed or Discontinued Outcome]
    BI --> BJ[Capture Closure Reason]
    BJ --> BK[Update Related Opportunity Status]
    BK --> BL[Close Transaction Record with Outcome]
    BL --> BM([End: Transaction Not Completed])

    BC -- On Hold --> BN[Record Hold Reason and Review Date]
    BN --> BO[Set Transaction Status to On Hold]
    BO --> BP[Monitor Conditions for Resumption]
    BP --> BQ{Resume Transaction?}
    BQ -- Yes --> AD
    BQ -- No --> BR{Close or Continue Hold?}
    BR -- Close --> BI
    BR -- Continue Hold --> BP
```

## 4. Key Process Decisions

| Decision | Description |
|---|---|
| Handoff Information Complete? | Checks whether the negotiation handoff contains sufficient customer, property and commercial context. |
| Coordination Readiness Confirmed? | Determines whether the transaction can proceed with its initial coordination activities. |
| Action Resolved? | Checks whether an outstanding transaction action has been completed. |
| Escalation Required? | Determines whether a pending issue requires management intervention. |
| Milestone Completed or Updated? | Checks whether the current milestone has a recorded progress update or completion outcome. |
| Milestone Overdue? | Identifies milestones that have passed their expected dates without the required update. |
| More Milestones Pending? | Determines whether further transaction coordination activities remain. |
| Required Completion Evidence or Confirmation Available? | Checks whether the information needed for internal closure assessment has been recorded. |
| Internal Closure Criteria Satisfied? | Determines whether the consultancy's approved transaction tracking and closure criteria are met. |
| Transaction Outcome | Classifies the recorded result as completed, not completed or on hold. |
| Resume Transaction? | Determines whether an on-hold transaction can return to active coordination. |
| Close or Continue Hold? | Determines whether the transaction should remain on hold or be closed. |

## 5. Important Process Controls

1. Every transaction must have a unique Transaction ID.
2. A transaction must be linked to the relevant customer, property, opportunity and negotiation records.
3. Transaction type must distinguish sale and rental transactions.
4. A responsible transaction coordinator must be identifiable.
5. Transaction milestones, expected dates and responsible parties must be recorded.
6. Pending actions must have identifiable owners and statuses.
7. External dependencies must be recorded without representing them as activities performed by PropConnect.
8. Relevant communication and milestone history must be retained.
9. Delayed milestones must be visible to authorized users.
10. Escalation decisions must be traceable.
11. Transaction status changes must be recorded with appropriate history.
12. On-hold transactions must include a reason and review approach.
13. Completion must follow approved internal closure criteria.
14. Failed, discontinued, on-hold and completed outcomes must remain distinguishable.
15. Opportunity records must be updated consistently with transaction outcomes.
16. Transaction closure must not erase related customer, property or negotiation history.
17. Access to commercial and personal information must follow authorized role permissions.
18. The platform must not represent transaction coordination as legal, financial or statutory certification.

## 6. Process Boundaries

**Start:** A negotiation outcome accepted in principle is handed over for transaction coordination.

**End:** The transaction is recorded as completed, not completed or on hold, with appropriate history and closure information.

The process covers transaction record creation, milestone tracking, coordination, pending action monitoring, issue escalation and outcome recording.

The following remain outside the platform's direct responsibility:

- Legal agreement drafting or execution.
- Property title verification and legal due diligence.
- Statutory registration and government approvals.
- Tax, banking, mortgage and financial processing.
- Collection or transfer of transaction payments.
- Independent professional certification or legal advice.

PropConnect records coordination status and information supplied by relevant parties; it does not certify that external activities have been legally completed.

## 7. Related Process Groups

| Process Group | Relationship |
|---|---|
| PG-002 – Property Owner and Seller Management | Provides owner and authorized representative information. |
| PG-003 – Customer Management | Provides customer profile information. |
| PG-005 – Lead and Opportunity Management | Supplies the opportunity progressing toward transaction coordination and receives the final outcome. |
| PG-006 – Agent Assignment and Coordination | Supports assignment of transaction responsibilities. |
| PG-007 – Follow-up Management | Tracks pending milestone and stakeholder follow-up activities. |
| PG-009 – Site Visit Management | Provides relevant property visit outcomes. |
| PG-010 – Negotiation Management | Supplies the accepted-in-principle negotiation and commercial context. |
| PG-012 – Management Reporting | Uses transaction status, milestone and outcome information. |
| PG-013 – User and Access Administration | Controls access to transaction and commercial information. |

## 8. Diagram Interpretation

The diagram represents the proposed future-state business workflow rather than a technical system architecture.

PropConnect provides centralized transaction tracking, milestone visibility, coordination ownership, pending action management, delay monitoring and outcome reporting.

The platform maintains traceability from negotiation through transaction coordination. Each transaction milestone must have an identifiable status and relevant responsible party.

Transaction completion in PropConnect represents the recorded outcome under approved consultancy coordination criteria. It does not independently certify legal transfer, registration, payment settlement or fulfilment of statutory obligations.

The diagram should be read together with PC-PA-040 for detailed business rules, data requirements, exceptions, roles, controls, KPIs and validation criteria.
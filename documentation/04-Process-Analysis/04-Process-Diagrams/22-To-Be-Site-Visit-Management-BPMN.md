# To-Be Site Visit Management – Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-051 |
| Document Name | To-Be Site Visit Management BPMN |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 20 December 2026 |
| Status | Draft – For Analysis and Validation |
| Process Group | PG-009 – Site Visit Management |
| Related Process IDs | PR-033 to PR-036 |
| Related Analysis | PC-PA-038 – To-Be Site Visit Management Process Design |

---

## 1. Purpose

This document represents the proposed future-state Site Visit Management workflow within PropConnect.

It illustrates how site visit requests are received, validated, coordinated, scheduled, confirmed, executed and closed with recorded outcomes.

The workflow establishes visibility into visit schedules, customer participation, agent responsibility, property availability, owner coordination, reminders and post-visit actions.

## 2. Process Participants

- Buyer / Tenant / Prospective Customer
- Real Estate Agent
- Sales Manager
- Operations Coordinator
- Property Owner / Authorized Representative
- PropConnect Platform

## 3. To-Be Process Flow

```mermaid id="v6q9kx"
flowchart TD
    A([Start: Site Visit Requirement Identified]) --> B[Receive Site Visit Request]
    B --> C[Retrieve Customer and Requirement Details]
    C --> D[Retrieve Selected Property Information]
    D --> E[Identify Responsible Agent]
    E --> F[Validate Visit Request Details]
    F --> G{Mandatory Information Complete?}

    G -- No --> H[Request Missing Information]
    H --> I[Update Visit Request]
    I --> F

    G -- Yes --> J[Check Customer Availability]
    J --> K[Check Property Status and Recorded Availability]
    K --> L{Property Available for Visit Coordination?}

    L -- No --> M[Notify Responsible Agent]
    M --> N[Discuss Alternative Property or Date]
    N --> O{Alternative Visit Option Available?}
    O -- No --> P[Record Visit Request as Pending or Cancelled]
    P --> PA([End: Visit Not Scheduled])
    O -- Yes --> Q[Select Alternative Visit Option]

    L -- Yes --> R[Check Agent Availability]
    R --> S{Agent Available?}

    S -- No --> T[Review Alternative Agent or Schedule]
    T --> U{Alternative Agent Available?}
    U -- No --> V[Keep Request Pending]
    V --> W[Notify Customer or Responsible Coordinator]
    W --> X[Review Scheduling Options]
    X --> T
    U -- Yes --> Y[Confirm Responsible Agent]

    S -- Yes --> Y

    Q --> Z[Coordinate with Property Owner or Authorized Representative]
    Y --> Z
    Z --> AA[Request Property Access Confirmation]
    AA --> AB{Access Coordination Confirmed?}

    AB -- No --> AC[Record Access Issue]
    AC --> AD[Request Alternative Date or Coordination]
    AD --> AE{Alternative Coordination Possible?}
    AE -- No --> P
    AE -- Yes --> Z

    AB -- Yes --> AF[Propose Visit Date and Time]
    AF --> AG[Confirm Customer Availability]
    AG --> AH{Customer Accepts Proposed Schedule?}

    AH -- No --> AI[Capture Scheduling Constraint]
    AI --> AJ[Propose Revised Date and Time]
    AJ --> AF

    AH -- Yes --> AK[Create Site Visit Record]
    AK --> AL[Generate Unique Visit ID]
    AL --> AM[Link Customer Property and Agent]
    AM --> AN[Record Owner or Representative Coordination]
    AN --> AO[Save Visit Date Time and Location]
    AO --> AP[Set Visit Status to Scheduled]
    AP --> AQ[Send Visit Confirmation]
    AQ --> AR[Generate Configured Reminder]
    AR --> AS[Notify Relevant Participants]
    AS --> AT[Wait Until Scheduled Visit]

    AT --> AU{Cancellation or Rescheduling Request?}
    AU -- Yes --> AV[Record Request and Reason]
    AV --> AW{Reschedule or Cancel?}

    AW -- Cancel --> AX[Update Visit Status to Cancelled]
    AX --> AY[Notify Customer Agent and Relevant Representative]
    AY --> AZ[Record Cancellation Outcome]
    AZ --> BA([End: Visit Cancelled])

    AW -- Reschedule --> BB[Review Revised Availability]
    BB --> R

    AU -- No --> BC[Perform Pre-Visit Readiness Check]
    BC --> BD{Visit Ready to Proceed?}

    BD -- No --> BE[Record Readiness Issue]
    BE --> BF{Issue Can Be Resolved?}
    BF -- Yes --> BB
    BF -- No --> AX

    BD -- Yes --> BG[Agent Coordinates Visit]
    BG --> BH[Conduct Physical Site Visit]
    BH --> BI[Record Visit Attendance and Outcome]
    BI --> BJ{Visit Successfully Conducted?}

    BJ -- No --> BK[Record Failed or Incomplete Visit Reason]
    BK --> BL{Further Visit Required?}
    BL -- Yes --> BM[Create Reschedule or New Visit Request]
    BM --> B
    BL -- No --> BN[Close Visit with Appropriate Outcome]
    BN --> BO([End: Visit Closed Without Successful Completion])

    BJ -- Yes --> BP[Capture Customer Feedback]
    BP --> BQ[Record Property Observations and Customer Response]
    BQ --> BR{Customer Interested in Property?}

    BR -- Yes --> BS[Update Customer Requirement and Opportunity Context]
    BS --> BT{Negotiation or Further Discussion Required?}
    BT -- Yes --> BU[Initiate Negotiation Handoff]
    BU --> BV[Transfer Visit and Property Context]
    BV --> BW[Initiate Negotiation Management Process]
    BW --> BX[Close Site Visit Record]
    BX --> BY([End: Visit Completed and Progressed])

    BT -- No --> BZ[Create Appropriate Follow-up Activity]
    BZ --> BX

    BR -- No --> CA[Record Rejection Reason and Feedback]
    CA --> CB{Another Property Search Required?}
    CB -- Yes --> CC[Update Search Requirement]
    CC --> CD[Initiate Property Search and Matching]
    CD --> BX
    CB -- No --> CE[Create Follow-up if Required]
    CE --> BX
```

## 4. Key Process Decisions

| Decision | Description |
|---|---|
| Mandatory Information Complete? | Checks whether customer, property, agent and scheduling details are sufficient. |
| Property Available for Visit Coordination? | Checks the latest recorded property status and availability information. |
| Alternative Visit Option Available? | Determines whether another property or visit date can be proposed. |
| Agent Available? | Checks whether the assigned agent can coordinate and attend the visit. |
| Alternative Agent Available? | Determines whether another suitable agent can be assigned. |
| Access Coordination Confirmed? | Checks whether the owner or authorized representative has confirmed arrangements for access. |
| Customer Accepts Proposed Schedule? | Confirms whether the customer agrees to the proposed visit date and time. |
| Cancellation or Rescheduling Request? | Identifies changes requested before the scheduled visit. |
| Reschedule or Cancel? | Determines how a schedule change should be handled. |
| Visit Ready to Proceed? | Checks whether the required coordination and readiness conditions are satisfied. |
| Issue Can Be Resolved? | Determines whether the visit can proceed after corrective coordination. |
| Visit Successfully Conducted? | Determines whether the physical visit took place as intended. |
| Further Visit Required? | Determines whether another visit should be scheduled. |
| Customer Interested in Property? | Records the customer's interest following the visit. |
| Negotiation or Further Discussion Required? | Determines whether the customer's interest should be handed to Negotiation Management. |
| Another Property Search Required? | Determines whether the customer's requirement should return to Property Search and Matching. |

## 5. Important Process Controls

1. Every scheduled site visit must have a unique Visit ID.
2. A visit must be linked to the relevant customer and property.
3. The responsible agent must be identifiable.
4. Visit date, time and location must be recorded.
5. Property status and recorded availability must be checked before scheduling.
6. Owner or authorized representative coordination must be recorded where applicable.
7. Customer confirmation and relevant participant notifications must be traceable.
8. Rescheduling must retain the previous schedule history.
9. Cancellation must include an appropriate reason.
10. Visit readiness issues must be recorded before proceeding.
11. Visit attendance and outcomes must be captured.
12. Customer feedback must be linked to the relevant property and requirement.
13. An unsuccessful or incomplete visit must not be recorded as successfully conducted.
14. Visit completion must not automatically close the customer, lead or opportunity.
15. Negotiation handoff must preserve the relevant customer, property and visit context.
16. Customer personal information must only be accessible to authorized users.
17. The platform must not represent a scheduled visit as a guarantee of physical access.
18. Property condition, legal status and physical characteristics remain subject to appropriate external verification.

## 6. Process Boundaries

**Start:** A customer or agent identifies the need to arrange a physical property visit.

**End:** The visit is completed, cancelled, closed without successful completion, rescheduled, or progressed through a recorded handoff to another process.

The process covers visit request handling, availability coordination, scheduling, confirmation, execution tracking, feedback and outcome management.

Property discovery remains under PG-008. Commercial negotiation remains under PG-010.

## 7. Related Process Groups

| Process Group | Relationship |
|---|---|
| PG-001 – Property Acquisition and Management | Provides property inventory and recorded property status. |
| PG-002 – Property Owner and Seller Management | Provides owner and authorized representative contact information. |
| PG-003 – Customer Management | Provides customer profile and requirement information. |
| PG-005 – Lead and Opportunity Management | Provides lead and opportunity context for the visit. |
| PG-006 – Agent Assignment and Coordination | Supports assignment and availability of responsible agents. |
| PG-007 – Follow-up Management | Supports visit reminders, confirmations and post-visit activities. |
| PG-008 – Property Search and Matching | Supplies selected properties and receives revised search requirements. |
| PG-010 – Negotiation Management | Receives customer interest requiring commercial discussion. |
| PG-012 – Management Reporting | Uses visit schedules, attendance and outcomes. |
| PG-013 – User and Access Administration | Controls access to visit and customer information. |

## 8. Diagram Interpretation

The diagram represents the proposed future-state business workflow rather than a technical system architecture.

PropConnect supports centralized visit scheduling, participant coordination, reminders, status tracking, outcome recording and follow-up creation.

The platform coordinates the business activity but does not guarantee property access, certify physical property condition or establish legal ownership or title status.

A completed site visit is a recorded operational outcome. It does not automatically indicate that the customer has accepted the property or that a transaction has progressed.

The diagram should be read together with PC-PA-038 for detailed business rules, data requirements, exceptions, roles, controls, KPIs and validation criteria.
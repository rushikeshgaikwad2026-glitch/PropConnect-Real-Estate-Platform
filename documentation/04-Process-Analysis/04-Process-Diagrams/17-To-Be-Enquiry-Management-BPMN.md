# To-Be Enquiry Management – Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-046 |
| Document Name | To-Be Enquiry Management BPMN |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 15 December 2026 |
| Status | Draft – For Analysis and Validation |
| Process Group | PG-004 – Enquiry Management |
| Related Process IDs | PR-013 to PR-016 |
| Related Analysis | PC-PA-033 – To-Be Enquiry Management Process Design |

---

## 1. Purpose

This document represents the proposed future-state Enquiry Management workflow within PropConnect.

It illustrates how incoming enquiries are captured, registered, validated, classified, prioritized, assigned, responded to, monitored, qualified and either converted into leads or closed.

The workflow establishes centralized enquiry tracking, clear ownership, response monitoring, follow-up coordination and controlled handoffs to Lead and Opportunity Management.

## 2. Process Participants

- Prospective Buyer / Tenant
- Real Estate Agent
- Operations Coordinator
- Sales Manager
- PropConnect Platform

## 3. To-Be Process Flow

```mermaid id="a6q9xs"
flowchart TD
    A([Start: New Enquiry Received]) --> B[Receive Enquiry Through Available Channel]
    B --> C[Capture Enquiry Details]
    C --> D[Identify or Search Existing Customer]
    D --> E{Existing Customer Found?}

    E -- Yes --> F[Associate Enquiry with Existing Customer]
    E -- No --> G[Create or Initiate Customer Registration]
    G --> H[Validate Customer Information]
    H --> I{Customer Information Sufficient?}
    I -- No --> J[Request or Record Missing Information]
    J --> H
    I -- Yes --> K[Create Customer Profile]
    K --> L[Generate Customer ID]
    L --> M[Associate Enquiry with New Customer]
    F --> N[Create Enquiry Record]
    M --> N

    N --> O[Generate Unique Enquiry ID]
    O --> P[Record Enquiry Source and Received Date]
    P --> Q[Capture Property Interest and Requirement Details]
    Q --> R[Validate Mandatory Enquiry Information]
    R --> S{Enquiry Information Complete?}

    S -- No --> T[Mark Information as Incomplete]
    T --> U[Request Missing Information]
    U --> V[Update Enquiry Details]
    V --> R

    S -- Yes --> W[Classify Enquiry Type]
    W --> X[Set Enquiry Priority]
    X --> Y[Check Duplicate or Related Enquiries]
    Y --> Z{Duplicate or Related Enquiry?}

    Z -- Yes --> AA[Review Existing Enquiry]
    AA --> AB{Same Enquiry?}
    AB -- Yes --> AC[Link or Update Existing Enquiry]
    AB -- No --> AD[Register as Separate Enquiry]
    Z -- No --> AD

    AC --> AE[Determine Assignment Requirement]
    AD --> AE

    AE --> AF[Identify Suitable Agent]
    AF --> AG[Check Agent Availability and Workload]
    AG --> AH{Suitable Agent Available?}

    AH -- No --> AI[Place in Unassigned Queue]
    AI --> AJ[Notify Sales Manager]
    AJ --> AK[Manager Reviews Assignment]
    AK --> AL{Assignment Possible?}
    AL -- No --> AM[Keep Enquiry Pending Assignment]
    AM --> AK
    AL -- Yes --> AN[Assign Enquiry to Agent]

    AH -- Yes --> AN

    AN --> AO[Notify Assigned Agent]
    AO --> AP[Agent Reviews Enquiry]
    AP --> AQ[Initiate Customer Contact]
    AQ --> AR[Record Contact Attempt and Response]
    AR --> AS{Customer Contact Successful?}

    AS -- No --> AT[Create Follow-up Activity]
    AT --> AU[Schedule Next Contact]
    AU --> AV[Monitor Follow-up Status]
    AV --> AW{Customer Responds?}
    AW -- No --> AX{Follow-up Limit or Closure Condition Reached?}
    AX -- No --> AT
    AX -- Yes --> AY[Review Enquiry for Closure or Continued Nurturing]
    AY --> AZ{Continue Enquiry?}
    AZ -- Yes --> AT
    AZ -- No --> BA[Record Closure Reason]
    BA --> BB[Close Enquiry]
    BB --> BC([End: Enquiry Closed])

    AS -- Yes --> BD[Discuss Customer Requirement]
    BD --> BE[Update Requirement and Interaction Details]
    BE --> BF[Assess Customer Interest and Qualification]
    BF --> BG{Qualified Prospect?}

    BG -- No --> BH[Record Unqualified or Not Ready Reason]
    BH --> BI{Further Follow-up Required?}
    BI -- Yes --> AT
    BI -- No --> BJ[Close or Mark Enquiry as Not Qualified]
    BJ --> BC

    BG -- Yes --> BK[Prepare Lead Conversion Information]
    BK --> BL[Create Lead Record]
    BL --> BM[Link Lead to Customer and Source Enquiry]
    BM --> BN[Transfer Relevant Requirement and Interaction History]
    BN --> BO[Notify Responsible Sales User]
    BO --> BP[Update Enquiry Conversion Status]
    BP --> BQ([End: Enquiry Converted to Lead])
```

## 4. Key Process Decisions

| Decision | Description |
|---|---|
| Existing Customer Found? | Determines whether the enquiry should be linked to an existing customer or a new customer profile initiated. |
| Customer Information Sufficient? | Checks whether enough information exists to establish a customer profile. |
| Enquiry Information Complete? | Validates mandatory enquiry information. |
| Duplicate or Related Enquiry? | Identifies possible duplicate or related enquiries. |
| Same Enquiry? | Determines whether an existing enquiry should be reused or a separate enquiry created. |
| Suitable Agent Available? | Checks whether an appropriate agent can accept the assignment. |
| Assignment Possible? | Determines whether management can assign the enquiry. |
| Customer Contact Successful? | Determines whether the assigned agent has established communication. |
| Customer Responds? | Determines whether further contact has been established during follow-up. |
| Follow-up Limit or Closure Condition Reached? | Evaluates whether the enquiry should continue through follow-up or be reviewed for closure. |
| Continue Enquiry? | Determines whether the enquiry remains active for further nurturing. |
| Qualified Prospect? | Determines whether the enquiry meets the agreed lead qualification criteria. |
| Further Follow-up Required? | Determines whether an unqualified or not-ready enquiry should remain open for future contact. |

## 5. Important Process Controls

1. Every registered enquiry must have a unique Enquiry ID.
2. Every enquiry should be linked to a customer profile where sufficient customer identification information exists.
3. Customer records and enquiry records must remain separate.
4. Multiple enquiries from the same customer must be supported.
5. Duplicate enquiries must be reviewed before separate records are created.
6. Enquiry source, received date, type and status must be recorded.
7. Priority and assignment decisions must follow approved business rules.
8. Assigned agents must be identifiable.
9. Unassigned enquiries must remain visible for management review.
10. Contact attempts and responses must be recorded.
11. Required follow-up activities must be traceable.
12. Qualification decisions must use agreed business criteria.
13. Conversion to a lead must preserve the source enquiry relationship.
14. Closing an enquiry must require an appropriate closure status and reason.
15. An enquiry is not automatically an opportunity; opportunity creation follows the Lead and Opportunity Management process.
16. Enquiry information must only be accessible to authorized users.

## 6. Process Boundaries

**Start:** An incoming request or expression of interest is received from a prospective buyer, tenant or other customer.

**End:** The enquiry is converted into a qualified lead, remains under approved follow-up, or is closed with an appropriate outcome.

The process covers enquiry registration, assignment, response tracking and qualification. Detailed lead qualification and opportunity management continue under PG-005.

## 7. Related Process Groups

| Process Group | Relationship |
|---|---|
| PG-003 – Customer Management | Provides the customer profile associated with the enquiry. |
| PG-005 – Lead and Opportunity Management | Receives qualified prospects from enquiry conversion. |
| PG-006 – Agent Assignment and Coordination | Supports enquiry assignment and agent ownership. |
| PG-007 – Follow-up Management | Manages scheduled customer contact activities. |
| PG-008 – Property Search and Matching | Supports identification of suitable properties after requirements are captured. |
| PG-009 – Site Visit Management | Supports subsequent visit requests where appropriate. |
| PG-012 – Management Reporting | Uses enquiry volume, source, status and conversion information. |
| PG-013 – User and Access Administration | Controls access to enquiry and customer records. |

## 8. Diagram Interpretation

The diagram represents the proposed future-state business workflow rather than a technical system architecture.

PropConnect provides enquiry registration, customer association, classification, assignment tracking, follow-up visibility, qualification status and conversion traceability.

The following business entities remain distinct:

- **Customer:** The individual or organization interacting with the consultancy.
- **Enquiry:** A specific incoming request or expression of interest.
- **Lead:** A prospect that meets the agreed qualification criteria.
- **Opportunity:** A specific potential transaction managed through the subsequent opportunity process.

An enquiry may result in a lead, but conversion is not automatic. The qualification decision must be recorded and supported by the agreed business rules.

The diagram should be read together with PC-PA-033 for detailed business rules, data requirements, exceptions, roles, controls, KPIs and validation criteria.
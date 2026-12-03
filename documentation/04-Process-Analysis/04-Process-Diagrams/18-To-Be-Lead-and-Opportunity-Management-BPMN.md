# To-Be Lead and Opportunity Management – Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-047 |
| Document Name | To-Be Lead and Opportunity Management BPMN |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 16 December 2026 |
| Status | Draft – For Analysis and Validation |
| Process Group | PG-005 – Lead and Opportunity Management |
| Related Process IDs | PR-017 to PR-020 |
| Related Analysis | PC-PA-034 – To-Be Lead and Opportunity Management Process Design |

---

## 1. Purpose

This document represents the proposed future-state Lead and Opportunity Management workflow within PropConnect.

It illustrates how qualified enquiries are converted into leads, how leads are assessed and managed, how specific potential transactions are registered as opportunities, and how opportunities progress through defined business stages until they are won, lost, discontinued or otherwise closed.

The workflow establishes clear lead ownership, opportunity traceability, stage governance, follow-up integration and controlled handoffs to Negotiation Management.

## 2. Process Participants

- Prospective Buyer / Tenant
- Real Estate Agent
- Sales Manager
- Operations Coordinator
- PropConnect Platform

## 3. To-Be Process Flow

```mermaid id="m8v4qx"
flowchart TD
    A([Start: Qualified Enquiry Received]) --> B[Receive Lead Conversion Information]
    B --> C[Validate Source Enquiry and Customer Relationship]
    C --> D{Valid Conversion Information?}

    D -- No --> E[Return for Correction or Qualification Review]
    E --> F[Update Enquiry or Customer Information]
    F --> C

    D -- Yes --> G[Search Existing Leads for Customer and Requirement]
    G --> H{Existing Related Lead Found?}

    H -- Yes --> I[Review Existing Lead]
    I --> J{Same Business Requirement?}
    J -- Yes --> K[Associate Source Enquiry with Existing Lead]
    J -- No --> L[Create New Lead Record]

    H -- No --> L

    K --> M[Update Lead Information and Interaction History]
    L --> N[Generate Unique Lead ID]
    N --> O[Associate Lead with Customer and Source Enquiry]
    O --> P[Capture Requirement and Qualification Information]
    M --> P

    P --> Q[Validate Lead Information]
    Q --> R{Lead Information Complete?}

    R -- No --> S[Request Missing Information]
    S --> T[Update Lead Record]
    T --> Q

    R -- Yes --> U[Evaluate Lead Qualification Criteria]
    U --> V{Lead Meets Qualification Criteria?}

    V -- No --> W[Record Qualification Outcome and Reason]
    W --> X{Further Nurturing Required?}
    X -- Yes --> Y[Set Lead to Nurturing or Follow-up Status]
    Y --> Z[Create or Update Follow-up Activities]
    Z --> AA[Monitor Lead Engagement]
    AA --> AB{Lead Qualification Changed?}
    AB -- Yes --> U
    AB -- No --> AC{Continue Nurturing?}
    AC -- Yes --> Z
    AC -- No --> AD[Close Lead with Appropriate Reason]
    AD --> AE([End: Lead Closed])

    V -- Yes --> AF[Confirm Lead Ownership]
    AF --> AG{Agent Assigned?}

    AG -- No --> AH[Request Agent Assignment]
    AH --> AI[Coordinate with Agent Assignment Process]
    AI --> AJ[Confirm Lead Owner]
    AG -- Yes --> AJ

    AJ --> AK[Review Customer Requirement and Readiness]
    AK --> AL{Specific Transaction Opportunity Identified?}

    AL -- No --> AM[Continue Lead Development]
    AM --> AN[Update Customer Requirement and Interactions]
    AN --> AO[Schedule Follow-up]
    AO --> AP[Monitor Lead Progress]
    AP --> AL

    AL -- Yes --> AQ[Create Opportunity Record]
    AQ --> AR[Generate Unique Opportunity ID]
    AR --> AS[Link Opportunity to Customer and Lead]
    AS --> AT[Link Relevant Property or Requirement]
    AT --> AU[Capture Transaction Type and Opportunity Details]
    AU --> AV[Set Initial Opportunity Stage]
    AV --> AW[Assign Opportunity Owner]

    AW --> AX[Review Opportunity Information]
    AX --> AY{Opportunity Ready for Active Management?}

    AY -- No --> AZ[Record Pending Information or Readiness Gap]
    AZ --> BA[Create Required Follow-up Activities]
    BA --> AX

    AY -- Yes --> BB[Monitor Opportunity Stage and Progress]
    BB --> BC[Record Customer Interactions and Activities]
    BC --> BD[Update Opportunity Stage]
    BD --> BE{Stage or Outcome Decision}

    BE -- Further Development --> BF[Continue Requirement and Property Coordination]
    BF --> BG[Update Opportunity Information]
    BG --> BB

    BE -- Negotiation Required --> BH[Prepare Negotiation Handoff]
    BH --> BI[Transfer Opportunity and Relevant Context]
    BI --> BJ[Initiate Negotiation Management Process]
    BJ --> BK{Negotiation Outcome Received?}

    BK -- Pending --> BL[Keep Opportunity in Negotiation Progress]
    BL --> BM[Monitor Negotiation Updates]
    BM --> BK

    BK -- Accepted in Principle --> BN[Record Commercial Progress]
    BN --> BO[Update Opportunity Outcome and Stage]
    BO --> BP[Continue Toward Transaction Coordination]
    BP --> BQ[Track Transaction Handoff]
    BQ --> BR{Transaction Outcome Recorded?}

    BR -- Completed --> BS[Mark Opportunity as Won]
    BS --> BT[Record Win Details and Outcome]
    BT --> BU([End: Opportunity Won])

    BR -- Not Completed --> BV[Review Transaction Outcome]
    BV --> BW{Opportunity Can Continue?}
    BW -- Yes --> BB
    BW -- No --> BX[Mark Opportunity as Lost or Discontinued]
    BX --> BY[Record Closure Reason]
    BY --> BZ([End: Opportunity Closed])

    BE -- Lost or Discontinued --> CA[Record Loss or Discontinuation Reason]
    CA --> CB[Review Related Activities and Records]
    CB --> CC[Close Opportunity]
    CC --> BZ
```

## 4. Key Process Decisions

| Decision | Description |
|---|---|
| Valid Conversion Information? | Checks whether the source enquiry and customer information are sufficient for lead creation. |
| Existing Related Lead Found? | Identifies a lead already associated with the customer or requirement. |
| Same Business Requirement? | Determines whether a new enquiry belongs to an existing lead or represents a separate requirement. |
| Lead Information Complete? | Checks whether required lead attributes have been captured. |
| Lead Meets Qualification Criteria? | Evaluates the lead against approved qualification rules. |
| Further Nurturing Required? | Determines whether a lead that is not currently qualified should remain under follow-up. |
| Lead Qualification Changed? | Checks whether new information changes the lead qualification outcome. |
| Agent Assigned? | Determines whether the lead has an accountable owner. |
| Specific Transaction Opportunity Identified? | Determines whether a distinct potential transaction exists. |
| Opportunity Ready for Active Management? | Checks whether the opportunity contains sufficient information for progression. |
| Stage or Outcome Decision | Determines the next appropriate opportunity stage or outcome. |
| Negotiation Outcome Received? | Checks whether the negotiation process has returned an outcome. |
| Transaction Outcome Recorded? | Determines whether the linked transaction has a recorded outcome. |
| Opportunity Can Continue? | Determines whether an unsuccessful transaction can be pursued further or should be closed. |

## 5. Important Process Controls

1. Every lead must have a unique Lead ID.
2. Every opportunity must have a unique Opportunity ID.
3. A lead must retain its source enquiry relationship.
4. Customer, enquiry, lead and opportunity records must remain distinct.
5. Multiple leads and opportunities for the same customer must be supported where they represent different requirements or potential transactions.
6. Duplicate lead and opportunity creation must be controlled.
7. Lead qualification decisions must use approved criteria.
8. Qualification outcomes and reasons must be recorded.
9. Every active lead and opportunity must have an accountable owner.
10. Opportunity creation must be linked to a specific potential transaction.
11. Opportunity stage changes must be recorded with appropriate history.
12. Follow-up activities must be linked to the relevant lead or opportunity.
13. Negotiation handoffs must preserve customer, property, requirement and opportunity context.
14. A negotiation outcome accepted in principle must not automatically be treated as a completed transaction.
15. Opportunity closure must include an appropriate outcome and reason.
16. Won and lost outcomes must be distinguishable in reports.
17. Closing an opportunity must not automatically delete or close the underlying customer, enquiry or lead records.
18. Access to lead and opportunity information must follow authorized role permissions.

## 6. Process Boundaries

**Start:** A qualified enquiry is received for lead conversion.

**End:** The lead is closed without an opportunity, or a specific opportunity reaches a recorded outcome such as won, lost or discontinued.

The process covers lead creation, qualification, nurturing, opportunity registration, ownership and stage monitoring.

Detailed customer follow-up activities are managed through PG-007. Negotiation activities are managed through PG-010, and transaction coordination is managed through PG-011.

An opportunity marked as won represents the recorded business outcome in the consultancy workflow. It does not independently establish legal completion or guarantee that all external transaction formalities have been fulfilled.

## 7. Related Process Groups

| Process Group | Relationship |
|---|---|
| PG-003 – Customer Management | Supplies customer profiles and requirement information. |
| PG-004 – Enquiry Management | Supplies qualified enquiries for lead conversion. |
| PG-006 – Agent Assignment and Coordination | Supports lead and opportunity ownership. |
| PG-007 – Follow-up Management | Manages lead nurturing and opportunity follow-up activities. |
| PG-008 – Property Search and Matching | Supports property identification for a customer requirement. |
| PG-009 – Site Visit Management | Provides visit outcomes that may influence opportunity progression. |
| PG-010 – Negotiation Management | Receives opportunities requiring commercial negotiation. |
| PG-011 – Transaction Management | Receives opportunities progressing toward transaction coordination. |
| PG-012 – Management Reporting | Uses lead conversion, opportunity stage and outcome information. |
| PG-013 – User and Access Administration | Controls authorized access to lead and opportunity records. |

## 8. Diagram Interpretation

The diagram represents the proposed future-state business workflow rather than a technical system architecture.

PropConnect maintains traceability from the original enquiry through lead qualification and opportunity progression.

The core entities have separate business meanings:

- **Customer:** The individual or organization interacting with the consultancy.
- **Enquiry:** A specific incoming request.
- **Lead:** A prospect that meets the agreed qualification criteria.
- **Opportunity:** A distinct potential transaction associated with a customer requirement.

One customer may have multiple leads and opportunities. A lead may exist without an active opportunity while the customer requirement is still being developed.

Opportunity stages provide visibility into business progress. Negotiation and transaction outcomes are received through their respective process groups and must be reflected accurately in the opportunity record.

The diagram should be read together with PC-PA-034 for detailed business rules, data requirements, exceptions, roles, controls, KPIs and validation criteria.
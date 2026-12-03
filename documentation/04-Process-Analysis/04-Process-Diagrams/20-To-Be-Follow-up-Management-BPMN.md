# To-Be Follow-up Management – Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-049 |
| Document Name | To-Be Follow-up Management BPMN |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 18 December 2026 |
| Status | Draft – For Analysis and Validation |
| Process Group | PG-007 – Follow-up Management |
| Related Process IDs | PR-025 to PR-028 |
| Related Analysis | PC-PA-036 – To-Be Follow-up Management Process Design |

---

## 1. Purpose

This document represents the proposed future-state Follow-up Management workflow within PropConnect.

It illustrates how follow-up activities are identified, created, linked to business records, assigned, scheduled, communicated, executed, monitored and closed.

The workflow establishes structured follow-up ownership, due-date visibility, reminders, activity outcomes, rescheduling and escalation to improve customer communication and operational accountability.

## 2. Process Participants

- Real Estate Agent
- Sales Manager
- Operations Coordinator
- Customer / Property Owner / Relevant Contact
- PropConnect Platform

## 3. To-Be Process Flow

```mermaid id="f8k2qx"
flowchart TD
    A([Start: Follow-up Requirement Identified]) --> B[Identify Related Business Activity]
    B --> C[Determine Follow-up Purpose and Type]
    C --> D[Select Related Customer Enquiry Lead Opportunity or Other Record]
    D --> E[Capture Follow-up Details]
    E --> F[Set Priority and Due Date]
    F --> G[Identify Responsible User]
    G --> H{Responsible User Available?}

    H -- No --> I[Request Assignment or Reassignment]
    I --> J[Coordinate with Agent Assignment Process]
    J --> K[Confirm Responsible User]

    H -- Yes --> K

    K --> L[Validate Follow-up Information]
    L --> M{Mandatory Information Complete?}

    M -- No --> N[Request Missing Information]
    N --> O[Update Follow-up Details]
    O --> L

    M -- Yes --> P[Create Follow-up Activity]
    P --> Q[Generate Unique Follow-up ID]
    Q --> R[Link Follow-up to Related Business Record]
    R --> S[Save Follow-up Schedule and Ownership]
    S --> T[Set Follow-up Status to Scheduled]
    T --> U[Generate Reminder Based on Configured Rules]
    U --> V[Notify Responsible User]
    V --> W[Wait Until Scheduled Due Date or Trigger]

    W --> X{Follow-up Still Required?}
    X -- No --> Y[Record Cancellation or Closure Reason]
    Y --> Z[Update Follow-up Status]
    Z --> ZA([End: Follow-up Cancelled or Closed])

    X -- Yes --> AB[Responsible User Reviews Follow-up]
    AB --> AC{User Ready to Execute?}

    AC -- No --> AD[Review Availability or Scheduling Conflict]
    AD --> AE{Rescheduling Appropriate?}
    AE -- Yes --> AF[Enter Revised Date and Reason]
    AF --> AG[Validate Revised Schedule]
    AG --> AH[Update Follow-up Schedule]
    AH --> AI[Notify Relevant User]
    AI --> W

    AE -- No --> AJ[Escalate or Request Reassignment]
    AJ --> AK[Manager Reviews Pending Activity]
    AK --> AL{Reassignment Approved?}
    AL -- No --> AM[Retain Current Ownership and Escalate]
    AM --> AK
    AL -- Yes --> AN[Assign New Responsible User]
    AN --> AO[Transfer Follow-up Context]
    AO --> AP[Notify New Responsible User]
    AP --> AB

    AC -- Yes --> AQ[Execute Customer or Stakeholder Contact]
    AQ --> AR[Record Contact Attempt and Interaction Details]
    AR --> AS[Record Follow-up Outcome]
    AS --> AT{Contact Successful?}

    AT -- No --> AU[Record Unsuccessful Contact Outcome]
    AU --> AV{Further Contact Required?}
    AV -- Yes --> AW[Determine Next Follow-up Action]
    AW --> AX[Schedule Next Follow-up]
    AX --> AY[Update Activity History]
    AY --> W

    AV -- No --> AZ[Record No Further Contact Required]
    AZ --> BA[Close Follow-up Activity]
    BA --> ZA

    AT -- Yes --> BB[Record Customer Response and Discussion]
    BB --> BC[Identify Next Business Action]
    BC --> BD{Further Action Required?}

    BD -- Yes --> BE[Create New Follow-up or Related Activity]
    BE --> BF[Link New Activity to Relevant Business Record]
    BF --> BG[Update Current Follow-up Outcome]
    BG --> BA

    BD -- No --> BH[Record Completed Outcome]
    BH --> BI[Update Related Business Record Where Applicable]
    BI --> BJ[Close Follow-up Activity]
    BJ --> BK([End: Follow-up Completed])

    W --> BL{Overdue Condition Detected?}
    BL -- Yes --> BM[Mark Follow-up as Overdue]
    BM --> BN[Notify Responsible User]
    BN --> BO{Escalation Threshold Reached?}
    BO -- Yes --> BP[Notify Manager or Authorized Supervisor]
    BP --> BQ[Review Overdue Activity]
    BQ --> BR{Recovery Action Required?}
    BR -- Yes --> AD
    BR -- No --> AB
    BO -- No --> AB
    BL -- No --> AB
```

## 4. Key Process Decisions

| Decision | Description |
|---|---|
| Responsible User Available? | Checks whether the identified owner can take responsibility for the follow-up. |
| Mandatory Information Complete? | Validates the follow-up details before scheduling. |
| Follow-up Still Required? | Checks whether the business activity remains necessary. |
| User Ready to Execute? | Determines whether the responsible user can perform the scheduled activity. |
| Rescheduling Appropriate? | Determines whether a revised date is suitable instead of reassignment or cancellation. |
| Reassignment Approved? | Records the authorized decision to transfer ownership. |
| Contact Successful? | Determines whether the intended contact was established. |
| Further Contact Required? | Determines whether another follow-up should be scheduled. |
| Further Action Required? | Checks whether the interaction resulted in another business action. |
| Overdue Condition Detected? | Identifies activities that have passed their due date without an appropriate completion outcome. |
| Escalation Threshold Reached? | Evaluates whether an overdue activity requires management attention. |
| Recovery Action Required? | Determines whether the activity needs rescheduling, reassignment or another intervention. |

## 5. Important Process Controls

1. Every follow-up activity must have a unique Follow-up ID.
2. Follow-ups must be linked to the relevant customer or business record wherever applicable.
3. Each active follow-up must have an accountable responsible user.
4. Follow-up type, purpose, priority and due date must be recorded.
5. Scheduled follow-ups must have a valid status.
6. Reminders must follow configurable business rules.
7. Contact attempts and outcomes must be recorded.
8. Unsuccessful contact attempts must not automatically be treated as completed customer engagement.
9. Rescheduling must retain the original and revised schedule history.
10. Reassignment must retain previous ownership information.
11. Overdue follow-ups must remain visible to authorized users.
12. Escalation rules must be configurable and approved.
13. Closing a follow-up must require an appropriate outcome or closure reason.
14. Creating a new follow-up must not overwrite the history of a previous activity.
15. Follow-up completion must not automatically close the associated enquiry, lead or opportunity.
16. Customer communication preferences must be respected.
17. Access to customer interaction information must follow authorized role permissions.
18. Follow-up reporting must distinguish scheduled, completed, overdue, cancelled and rescheduled activities.

## 6. Process Boundaries

**Start:** A customer interaction, business event or operational requirement identifies the need for a follow-up activity.

**End:** The follow-up is completed, cancelled, closed, rescheduled for future execution or transferred to another responsible user.

The process covers activity scheduling, assignment, reminders, execution, outcome recording, monitoring and escalation.

The actual business process that generated the follow-up remains governed by its respective process group.

## 7. Related Process Groups

| Process Group | Relationship |
|---|---|
| PG-003 – Customer Management | Provides customer profile and communication preference information. |
| PG-004 – Enquiry Management | Generates follow-ups for enquiry response and qualification. |
| PG-005 – Lead and Opportunity Management | Generates nurturing and opportunity progression activities. |
| PG-006 – Agent Assignment and Coordination | Supports follow-up ownership and reassignment. |
| PG-008 – Property Search and Matching | May generate follow-ups for property recommendations and customer feedback. |
| PG-009 – Site Visit Management | Generates follow-ups for visit confirmation, feedback and next actions. |
| PG-010 – Negotiation Management | Generates follow-ups for offers, counteroffers and negotiation updates. |
| PG-011 – Transaction Management | Generates follow-ups for transaction coordination milestones. |
| PG-012 – Management Reporting | Uses follow-up completion, overdue and workload information. |
| PG-013 – User and Access Administration | Controls access to follow-up activities and customer information. |

## 8. Diagram Interpretation

The diagram represents the proposed future-state business workflow rather than a technical system architecture.

PropConnect provides centralized follow-up scheduling, ownership, reminders, activity history, outcome recording, overdue monitoring and escalation visibility.

A follow-up is an activity linked to a business record. It is not a replacement for the enquiry, lead, opportunity, site visit, negotiation or transaction record.

The process supports repeated follow-up activities while preserving the history of each completed, cancelled or rescheduled activity.

The diagram should be read together with PC-PA-036 for detailed business rules, data requirements, exceptions, roles, controls, KPIs and validation criteria.
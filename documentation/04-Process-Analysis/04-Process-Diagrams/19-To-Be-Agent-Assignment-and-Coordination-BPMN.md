# To-Be Agent Assignment and Coordination – Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-048 |
| Document Name | To-Be Agent Assignment and Coordination BPMN |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 17 December 2026 |
| Status | Draft – For Analysis and Validation |
| Process Group | PG-006 – Agent Assignment and Coordination |
| Related Process IDs | PR-021 to PR-024 |
| Related Analysis | PC-PA-035 – To-Be Agent Assignment and Coordination Process Design |

---

## 1. Purpose

This document represents the proposed future-state Agent Assignment and Coordination workflow within PropConnect.

It illustrates how operational work is assigned to agents, how agent availability and workload are considered, how assignments are communicated and acknowledged, and how reassignment and workload monitoring are controlled.

The workflow aims to establish clear accountability, improve workload visibility, reduce unassigned work and support management oversight across customer-facing business processes.

## 2. Process Participants

- Sales Manager
- Operations Coordinator
- Real Estate Agent
- PropConnect Platform
- Business Owner / Authorized Manager

## 3. To-Be Process Flow

```mermaid id="a9v6qx"
flowchart TD
    A([Start: Assignment Requirement Identified]) --> B[Receive Assignment Request]
    B --> C[Identify Related Business Record]
    C --> D[Determine Assignment Type and Required Responsibility]
    D --> E[Validate Assignment Information]
    E --> F{Assignment Information Complete?}

    F -- No --> G[Request Missing Information]
    G --> H[Update Assignment Request]
    H --> E

    F -- Yes --> I[Retrieve Eligible Agent List]
    I --> J[Check Agent Account and Employment Status]
    J --> K{Eligible Agents Available?}

    K -- No --> L[Place Work in Unassigned Queue]
    L --> M[Notify Sales Manager or Coordinator]
    M --> N[Review Staffing or Assignment Options]
    N --> O{Assignment Can Be Resolved?}

    O -- No --> P[Keep Assignment Pending]
    P --> Q[Monitor Pending Assignment]
    Q --> N

    O -- Yes --> R[Select Candidate Agent]

    K -- Yes --> S[Evaluate Agent Availability]
    S --> T[Review Agent Workload]
    T --> U[Evaluate Relevant Skills and Business Experience]
    U --> V[Check Existing Assignment Conflicts]
    V --> W[Prepare Assignment Recommendation]
    W --> X[Review Recommendation]

    X --> Y{Manager Approval Required?}
    Y -- Yes --> Z[Submit Assignment for Approval]
    Z --> AA{Assignment Approved?}
    AA -- No --> AB[Review Rejection Reason]
    AB --> AC[Revise Assignment Recommendation]
    AC --> X
    AA -- Yes --> R

    Y -- No --> R

    R --> AD[Create Assignment Record]
    AD --> AE[Link Agent to Enquiry Lead Opportunity or Activity]
    AE --> AF[Record Assignment Date and Responsibility]
    AF --> AG[Notify Assigned Agent]
    AG --> AH[Agent Reviews Assignment]
    AH --> AI{Agent Accepts Assignment?}

    AI -- No --> AJ[Record Rejection or Unavailability Reason]
    AJ --> AK[Notify Manager or Coordinator]
    AK --> AL[Review Alternative Agent]
    AL --> AM{Alternative Assignment Available?}
    AM -- No --> AN[Return Work to Unassigned Queue]
    AN --> N
    AM -- Yes --> R

    AI -- Yes --> AO[Confirm Assignment Ownership]
    AO --> AP[Update Assigned Work Status]
    AP --> AQ[Agent Executes Assigned Responsibilities]
    AQ --> AR[Record Activities and Progress]
    AR --> AS[Monitor Workload and Assignment Status]
    AS --> AT{Reassignment or Escalation Required?}

    AT -- No --> AU{Assignment Completed?}
    AU -- No --> AQ
    AU -- Yes --> AV[Record Completion and Outcome]
    AV --> AW[Close Assignment Record]
    AW --> AX([End: Assignment Completed])

    AT -- Yes --> AY[Review Reassignment or Escalation Reason]
    AY --> AZ{Reassignment Approved or Authorized?}
    AZ -- No --> BA[Retain Current Assignment]
    BA --> AQ

    AZ -- Yes --> BB[Identify Replacement Agent]
    BB --> BC[Check Availability and Workload]
    BC --> BD{Replacement Agent Suitable?}
    BD -- No --> BE[Review Other Assignment Options]
    BE --> BB

    BD -- Yes --> BF[Record Reassignment Decision]
    BF --> BG[Notify Current and Replacement Agents]
    BG --> BH[Transfer Relevant Business Context]
    BH --> BI[Update Assignment Ownership]
    BI --> BJ[Confirm New Agent Acknowledgement]
    BJ --> BK{New Agent Acknowledges?}

    BK -- No --> BL[Escalate Assignment Issue]
    BL --> BE

    BK -- Yes --> BM[Resume Work Under New Ownership]
    BM --> AQ
```

## 4. Key Process Decisions

| Decision | Description |
|---|---|
| Assignment Information Complete? | Checks whether the assignment request contains sufficient business context. |
| Eligible Agents Available? | Identifies whether active and eligible agents can be considered. |
| Assignment Can Be Resolved? | Determines whether management can identify a suitable assignment option. |
| Manager Approval Required? | Determines whether the proposed assignment requires management authorization. |
| Assignment Approved? | Records the manager's approval decision where applicable. |
| Agent Accepts Assignment? | Determines whether the selected agent can take responsibility. |
| Alternative Assignment Available? | Checks whether another suitable agent can be assigned. |
| Reassignment or Escalation Required? | Identifies workload, availability, performance or operational issues requiring intervention. |
| Assignment Completed? | Determines whether the assigned responsibility has been fulfilled. |
| Reassignment Approved or Authorized? | Confirms whether the assignment can be transferred under the applicable authority rules. |
| Replacement Agent Suitable? | Checks the replacement agent's eligibility, availability and workload. |
| New Agent Acknowledges? | Confirms that the replacement agent has accepted the transferred responsibility. |

## 5. Important Process Controls

1. Every active assignment must have a traceable assignment record.
2. Assignment records must reference the relevant business entity or activity.
3. Only eligible active agents may receive new assignments.
4. Agent availability and workload must be considered before assignment.
5. Assignment recommendations must follow approved business rules.
6. Approval requirements must be configurable according to business authority.
7. Assignment acceptance or rejection must be recorded.
8. Unassigned work must remain visible to authorized managers.
9. Reassignment must retain the previous ownership history.
10. Relevant customer, enquiry, property and opportunity context must be transferred during reassignment.
11. Assignment notifications must be recorded where supported.
12. An agent's departure or account deactivation must trigger a review of their open assignments.
13. Managers must have visibility into assignment workload and pending work.
14. Assignment completion must not automatically close the underlying enquiry, lead or opportunity.
15. Access to assignment and workload information must follow role permissions.
16. Workload balancing rules must not override business priority or customer service requirements without authorized review.

## 6. Process Boundaries

**Start:** A new business activity or existing work item requires an accountable agent.

**End:** The assignment is completed, or responsibility is transferred to another agent with the required acknowledgement and record updates.

The process covers assignment selection, workload review, acceptance, monitoring, reassignment and coordination.

The detailed customer interaction, follow-up, property matching, site visit and negotiation activities remain governed by their respective process groups.

## 7. Related Process Groups

| Process Group | Relationship |
|---|---|
| PG-003 – Customer Management | Provides customer-related activities requiring ownership. |
| PG-004 – Enquiry Management | Requests assignment of incoming enquiries. |
| PG-005 – Lead and Opportunity Management | Requires accountable owners for qualified leads and opportunities. |
| PG-007 – Follow-up Management | Uses agent ownership for scheduled follow-up activities. |
| PG-008 – Property Search and Matching | Supports assignment of property search and matching responsibilities. |
| PG-009 – Site Visit Management | Coordinates agents responsible for site visits. |
| PG-010 – Negotiation Management | Supports assignment of negotiation-related responsibilities. |
| PG-011 – Transaction Management | Supports assignment of transaction coordination activities. |
| PG-012 – Management Reporting | Provides workload, assignment and agent activity reporting. |
| PG-013 – User and Access Administration | Supplies agent account status and role information. |

## 8. Diagram Interpretation

The diagram represents the proposed future-state business workflow rather than a technical system architecture.

PropConnect provides a centralized mechanism for assigning work, monitoring agent ownership, recording acceptance, managing reassignment and maintaining assignment history.

The assignment process should support both initial assignment and reassignment of existing work. An agent's workload, availability, eligibility and relevant business experience should inform assignment decisions.

Assignment ownership must remain distinct from the status of the underlying business record. Reassigning an enquiry, lead or opportunity does not create a new business record or erase its history.

The diagram should be read together with PC-PA-035 for detailed business rules, data requirements, exceptions, roles, controls, KPIs and validation criteria.
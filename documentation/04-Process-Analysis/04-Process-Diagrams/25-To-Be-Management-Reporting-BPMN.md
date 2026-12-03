# To-Be Management Reporting – Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-054 |
| Document Name | To-Be Management Reporting BPMN |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 23 December 2026 |
| Status | Draft – For Analysis and Validation |
| Process Group | PG-012 – Management Reporting |
| Related Process IDs | PR-045 to PR-048 |
| Related Analysis | PC-PA-041 – To-Be Management Reporting Process Design |

---

## 1. Purpose

This document illustrates the proposed future-state Management Reporting workflow within PropConnect.

The process describes how operational information is collected from relevant business process groups, checked for completeness and consistency, transformed into reporting outputs, and presented to authorized users.

It also demonstrates how management can review business performance, identify operational exceptions, investigate trends and initiate corrective actions.

## 2. Process Participants

- Business Owner / Management
- Sales Manager
- Operations Coordinator
- Real Estate Agent
- System Administrator
- PropConnect Platform

## 3. To-Be Process Flow

```mermaid
flowchart TD
    A([Start: Reporting Requirement or Scheduled Reporting Cycle]) --> B[Identify Reporting Requirement]
    B --> C{Reporting Request Type}

    C -- Scheduled --> D[Retrieve Configured Reporting Schedule]
    C -- On Demand --> E[Capture User Reporting Request]
    C -- Management Review --> F[Select Management Dashboard]
    
    D --> G[Identify Required Report or Dashboard]
    E --> H[Validate User Access and Request]
    F --> I[Validate Dashboard Access]

    H --> J{Authorized User?}
    I --> J
    J -- No --> K[Reject Unauthorized Request]
    K --> L[Record Access Attempt]
    L --> Z([End: Access Not Granted])

    J -- Yes --> G
    G --> M[Identify Required Data Sources]
    M --> N[Retrieve Operational Data]

    N --> O[Collect Data from Relevant Process Groups]
    O --> P[Check Data Availability]
    P --> Q{Required Data Available?}

    Q -- No --> R[Identify Missing or Unavailable Data]
    R --> S[Record Data Availability Issue]
    S --> T[Notify Authorized Administrator or Responsible User]
    T --> U[Determine Whether Partial Reporting Is Permitted]
    U --> V{Partial Report Permitted?}

    V -- No --> W[Mark Report as Delayed or Unavailable]
    W --> X[Notify Requesting User]
    X --> Z

    V -- Yes --> AA[Prepare Report with Data Limitations]
    Q -- Yes --> AB[Perform Data Quality Checks]
    AB --> AC{Data Quality Acceptable?}

    AC -- No --> AD[Identify Incomplete or Inconsistent Records]
    AD --> AE[Classify Data Quality Issues]
    AE --> AF[Notify Responsible Process Owner]
    AF --> AG[Request Data Correction]
    AG --> AH[Update Source Records]
    AH --> AI[Recheck Data Quality]
    AI --> AC

    AC -- Yes --> AJ[Apply Approved Reporting Rules]
    AJ --> AK[Calculate Approved KPIs and Measures]
    AK --> AL[Apply Filters and Reporting Dimensions]
    AL --> AM[Generate Report or Dashboard]

    AA --> AN[Display Partial Data and Limitations]
    AN --> AO[Apply Approved Reporting Rules]
    AM --> AP[Review Generated Reporting Output]
    AO --> AP

    AP --> AQ{Reporting Output Valid?}
    AQ -- No --> AR[Identify Calculation or Presentation Issue]
    AR --> AS[Investigate Data and Reporting Rules]
    AS --> AT[Correct Reporting Configuration or Source Data]
    AT --> AB

    AQ -- Yes --> AU[Apply Role-Based Data Visibility]
    AU --> AV[Present Report or Dashboard]
    AV --> AW[Authorized User Reviews Results]

    AW --> AX{Management Action Required?}
    AX -- No --> AY[Record Review or Access Activity]
    AY --> AZ{Further Reporting Needed?}
    AZ -- Yes --> B
    AZ -- No --> BA([End: Reporting Review Completed])

    AX -- Yes --> BB[Identify Performance Issue or Opportunity]
    BB --> BC[Record Management Observation]
    BC --> BD[Create Action or Improvement Item]
    BD --> BE[Assign Responsible Owner]
    BE --> BF[Set Target Date and Priority]
    BF --> BG[Monitor Action Progress]
    BG --> BH{Action Completed?}

    BH -- No --> BI[Review Pending or Overdue Action]
    BI --> BJ{Escalation Required?}
    BJ -- Yes --> BK[Escalate to Authorized Management]
    BK --> BG
    BJ -- No --> BG

    BH -- Yes --> BL[Record Action Outcome]
    BL --> BM[Review Updated Operational Performance]
    BM --> BN{Further Reporting Needed?}
    BN -- Yes --> B
    BN -- No --> BO([End: Management Action Recorded])
```

## 4. Key Process Decisions

| Decision | Description |
|---|---|
| Reporting Request Type | Determines whether reporting is triggered by a schedule, an individual request or management dashboard review. |
| Authorized User? | Checks whether the requesting user has permission to access the requested reporting information. |
| Required Data Available? | Determines whether the data needed for the requested report can be retrieved. |
| Partial Report Permitted? | Determines whether a report can be generated with clearly identified data limitations. |
| Data Quality Acceptable? | Checks whether retrieved information satisfies the applicable reporting completeness and consistency rules. |
| Reporting Output Valid? | Checks the generated report for calculation, configuration and presentation issues. |
| Management Action Required? | Determines whether the results require investigation, intervention or an improvement activity. |
| Action Completed? | Checks whether an assigned management action has been completed and recorded. |
| Escalation Required? | Determines whether an overdue or unresolved action needs management attention. |
| Further Reporting Needed? | Determines whether another reporting cycle or review is required. |

## 5. Reporting Data Sources

The proposed reporting process uses operational information from the following process groups:

| Process Group | Reporting Information |
|---|---|
| PG-001 – Property Acquisition and Management | Property inventory, listing status, availability and property record completeness. |
| PG-002 – Property Owner and Seller Management | Owner profiles, property associations and owner information completeness. |
| PG-003 – Customer Management | Customer profiles, customer categories and record completeness. |
| PG-004 – Enquiry Management | Enquiry volumes, sources, priorities, statuses and assignment information. |
| PG-005 – Lead and Opportunity Management | Lead qualification, opportunity stages and recorded outcomes. |
| PG-006 – Agent Assignment and Coordination | Agent assignments, workload and allocation coverage. |
| PG-007 – Follow-up Management | Follow-up schedules, completion, overdue activities and outcomes. |
| PG-008 – Property Search and Matching | Search activity, matching outcomes and recorded recommendations. |
| PG-009 – Site Visit Management | Visit schedules, confirmation, completion and feedback. |
| PG-010 – Negotiation Management | Negotiation stages, offer outcomes and pending negotiations. |
| PG-011 – Transaction Management | Transaction stages, milestone progress and recorded outcomes. |
| PG-013 – User and Access Administration | User status, role assignments and access-related information. |

Reporting must respect the source records, their definitions and the user's access permissions.

## 6. Key Process Controls

1. Reporting requests must be associated with an identifiable user or configured schedule.
2. User authorization must be checked before restricted reporting data is displayed.
3. Reports must use approved data definitions and calculation rules.
4. Data availability limitations must be identified rather than silently ignored.
5. Partial reports must clearly disclose missing or incomplete data.
6. Data quality issues must be traceable to their relevant source records or process owners where possible.
7. Corrective data changes must be made through the relevant operational process, not by silently altering reporting outputs.
8. KPI calculations must use documented formulas and approved definitions.
9. Reporting filters and dimensions must be applied consistently.
10. Reports must distinguish actual recorded results from estimates and forecasts.
11. Role-based visibility must be applied to sensitive business information.
12. Report generation and relevant access activity should be auditable.
13. Management observations must be distinguishable from verified operational records.
14. Management actions must have a responsible owner and target date where applicable.
15. Overdue management actions must be visible for review and escalation.
16. Historical reporting periods should preserve the meaning of their underlying definitions.
17. Changes to KPI formulas and report configurations must follow controlled change management.
18. Baselines and targets must not be treated as approved until formally established.

## 7. Process Boundaries

**Start:** A reporting requirement, scheduled reporting cycle or management dashboard review is initiated.

**End:** The requested reporting output is presented and reviewed, with any resulting management actions recorded and assigned.

The process includes:

- Reporting request identification.
- Access authorization.
- Operational data retrieval.
- Data availability and quality assessment.
- KPI calculation and report generation.
- Role-based report presentation.
- Management review.
- Action assignment and monitoring.

The process does not independently guarantee the accuracy of information entered into operational records. Data quality depends on the relevant source processes, controls and authorized users.

## 8. Related Process Groups

| Process Group | Relationship |
|---|---|
| PG-001 to PG-011 | Supply operational information used for reporting and performance measurement. |
| PG-013 – User and Access Administration | Controls user permissions and access to reporting information. |

## 9. Diagram Interpretation

The diagram represents the proposed future-state reporting workflow, not a technical data architecture.

PropConnect is expected to provide centralized reporting capabilities by using operational information generated through the platform's business processes.

Reporting outputs should support operational monitoring, management oversight, performance analysis and evidence-based improvement decisions.

A report may be generated only with available data and approved calculation rules. Where data is incomplete, the system must communicate the limitation rather than presenting incomplete information as fully reliable.

Management actions arising from reporting should be recorded and monitored so that reporting becomes part of an ongoing improvement cycle rather than a passive display of operational figures.

This diagram should be read together with PC-PA-041 for detailed business rules, reporting requirements, data attributes, KPIs, exceptions, controls, dependencies and validation criteria.
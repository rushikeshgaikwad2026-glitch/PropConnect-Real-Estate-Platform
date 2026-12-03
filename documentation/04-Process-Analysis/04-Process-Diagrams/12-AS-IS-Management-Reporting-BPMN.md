# AS-IS Management Reporting – BPMN Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | AS-IS Management Reporting – BPMN Process Diagram |
| Document ID | PC-PA-026 |
| Document Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Process Group | PG-012 – Management Reporting |
| Primary Process IDs | PR-045 to PR-048 |
| Related SIPOC | SIPOC-012 |
| Created Date | 01 December 2026 |
| Review Status | Pending Review |
| Approval Status | Pending Approval |

---

## 1. Purpose

This document presents the proposed AS-IS process flow for Management Reporting at Vaishnavi Realty.

The diagram translates the activities identified in **PC-PA-025 – AS-IS Management Reporting Process Analysis** into a visual workflow. It illustrates the movement of operational information from source processes through data consolidation, report preparation, KPI monitoring, management review, distribution and action tracking.

The diagram is intended to:

- Visualize the management reporting lifecycle.
- Identify the responsibilities of participating business roles.
- Illustrate operational data handoffs between process groups.
- Highlight decision points, exceptions and potential control gaps.
- Establish a baseline for To-Be process design and gap analysis.

## 2. Process Overview

| Attribute | Description |
|---|---|
| Process Group | PG-012 – Management Reporting |
| Process ID | PR-045 to PR-048 |
| Process Name | Management Reporting |
| Process Trigger | Scheduled reporting cycle, management request or operational review requirement |
| Primary Participants | Real Estate Agent, Operations Coordinator, Sales Manager, Business Owner |
| Supporting Participants | System Administrator and relevant operational users |
| Primary Inputs | Property, customer, enquiry, lead, follow-up, agent, site visit, negotiation and transaction information |
| Primary Outputs | Operational reports, KPI summaries, management insights and action items |
| Process Completion | Reports are reviewed and distributed, and identified actions are recorded for follow-up |

## 3. Process Participants and Responsibilities

| Participant | Responsibilities |
|---|---|
| Real Estate Agent | Records operational activities and updates relevant business information. |
| Operations Coordinator | Collects operational information, consolidates available records and supports report preparation. |
| Sales Manager | Reviews operational performance, identifies exceptions and evaluates business progress. |
| Business Owner | Reviews management-level information and makes business decisions. |
| System Administrator | Supports access to reporting information and addresses relevant system-related issues. |
| Relevant Operational Users | Provide missing information or clarification when required. |

## 4. AS-IS Process Flow Diagram

The following diagram represents the proposed management reporting workflow.

```mermaid
flowchart TD

    START([Reporting Cycle or Management Reporting Request])

    subgraph SOURCE["Operational Information Sources"]
        S01["Property Records"]
        S02["Customer Records"]
        S03["Enquiry and Lead Records"]
        S04["Follow-up and Agent Activity Records"]
        S05["Site Visit Records"]
        S06["Negotiation and Transaction Records"]
    end

    subgraph OPERATIONS["Operations Coordinator"]
        O01["Identify Reporting Requirement"]
        O02["Determine Reporting Period and Scope"]
        O03["Collect Available Operational Information"]
        O04["Consolidate Information from Source Records"]
        O05{"Is Required Information Available?"}
        O06["Identify Missing or Incomplete Information"]
        O07["Request Clarification or Record Updates"]
        O08["Validate Consolidated Information"]
        O09{"Is Information Sufficient for Reporting?"}
        O10["Prepare Operational Report"]
        O11["Prepare KPI Summary"]
        O12["Compile Reporting Pack"]
        O13["Submit Reporting Pack for Management Review"]
        O14["Record Reporting Exceptions"]
    end

    subgraph AGENTS["Real Estate Agents and Operational Users"]
        A01["Receive Information Update Request"]
        A02["Review Relevant Operational Records"]
        A03["Update Missing or Incorrect Information"]
        A04["Provide Clarification"]
    end

    subgraph MANAGER["Sales Manager"]
        M01["Receive Reporting Pack"]
        M02["Review Operational Performance"]
        M03["Review KPI Results and Trends"]
        M04{"Are Performance Issues or Exceptions Identified?"}
        M05["Identify Operational Issues"]
        M06["Determine Corrective or Follow-up Actions"]
        M07["Record Management Observations"]
        M08["Submit Management Review Findings"]
    end

    subgraph OWNER["Business Owner"]
        B01["Receive Management Review Summary"]
        B02["Evaluate Business Performance"]
        B03{"Is Management Intervention Required?"}
        B04["Make Management Decision"]
        B05["Provide Direction or Business Instructions"]
        B06["Acknowledge Reporting Outcome"]
    end

    subgraph RECORDS["Reporting and Action Records"]
        R01["Maintain Report Records"]
        R02["Record KPI Results"]
        R03["Record Management Observations"]
        R04["Create and Assign Action Items"]
        R05["Track Action Status"]
        R06{"Are Actions Completed?"}
        R07["Update Action Completion Details"]
        R08["Carry Forward Pending Actions"]
        R09["Retain Reporting History"]
    end

    END([Reporting Cycle Completed])

    START --> O01
    O01 --> O02
    O02 --> S01
    O02 --> S02
    O02 --> S03
    O02 --> S04
    O02 --> S05
    O02 --> S06

    S01 --> O03
    S02 --> O03
    S03 --> O03
    S04 --> O03
    S05 --> O03
    S06 --> O03

    O03 --> O04
    O04 --> O05

    O05 -->|No| O06
    O06 --> O07
    O07 --> A01
    A01 --> A02
    A02 --> A03
    A03 --> A04
    A04 --> O04

    O05 -->|Yes| O08
    O08 --> O09

    O09 -->|No| O14
    O14 --> O07

    O09 -->|Yes| O10
    O10 --> O11
    O11 --> O12
    O12 --> O13
    O13 --> M01

    M01 --> M02
    M02 --> M03
    M03 --> M04

    M04 -->|Yes| M05
    M05 --> M06
    M06 --> M07

    M04 -->|No| M07

    M07 --> M08
    M08 --> B01

    B01 --> B02
    B02 --> B03

    B03 -->|Yes| B04
    B04 --> B05
    B05 --> R04

    B03 -->|No| B06
    B06 --> R01

    R04 --> R03
    R03 --> R02
    R02 --> R01

    R01 --> R05
    R05 --> R06

    R06 -->|No| R08
    R08 --> R05

    R06 -->|Yes| R07
    R07 --> R09
    R09 --> END
```

## 5. Process Stage Description

| Stage | Process Activity | Responsible Role | Expected Outcome |
|---|---|---|---|
| 1 | Identify reporting requirement | Operations Coordinator | Reporting requirement identified |
| 2 | Determine reporting period and scope | Operations Coordinator | Reporting parameters established |
| 3 | Collect operational information | Operations Coordinator | Source information gathered |
| 4 | Consolidate operational records | Operations Coordinator | Consolidated reporting information prepared |
| 5 | Check information availability | Operations Coordinator | Missing information identified |
| 6 | Request missing information | Operations Coordinator | Information update request communicated |
| 7 | Update operational records | Agents / Operational Users | Missing or incorrect information addressed |
| 8 | Validate consolidated information | Operations Coordinator | Information assessed for reporting suitability |
| 9 | Prepare operational reports | Operations Coordinator | Operational report prepared |
| 10 | Prepare KPI summary | Operations Coordinator | KPI information compiled |
| 11 | Submit reporting pack | Operations Coordinator | Reporting pack submitted for review |
| 12 | Review operational performance | Sales Manager | Operational performance assessed |
| 13 | Identify issues and exceptions | Sales Manager | Management observations identified |
| 14 | Evaluate business performance | Business Owner | Business-level assessment completed |
| 15 | Determine management intervention | Business Owner | Required management action determined |
| 16 | Record actions and observations | Relevant Management / Operations Role | Actions and observations documented |
| 17 | Track action progress | Operations Coordinator / Assigned User | Action status monitored |
| 18 | Retain reporting history | Operations Coordinator | Reporting records retained |

## 6. Gateway and Decision Register

| Gateway ID | Decision Point | Condition | Yes Path | No Path |
|---|---|---|---|---|
| MR-DEC-001 | Is required information available? | Required source information is available for the reporting period. | Proceed to information validation. | Identify missing information and request updates. |
| MR-DEC-002 | Is information sufficient for reporting? | Consolidated information meets reporting requirements. | Prepare operational reports and KPI summaries. | Record reporting exceptions and request clarification or updates. |
| MR-DEC-003 | Are performance issues or exceptions identified? | Management review identifies issues requiring attention. | Identify issues and determine corrective or follow-up actions. | Record management review observations. |
| MR-DEC-004 | Is management intervention required? | Business-level review indicates a decision or direction is required. | Record management decision and create action items. | Acknowledge reporting outcome and retain report records. |
| MR-DEC-005 | Are actions completed? | Recorded management actions have been completed. | Update completion details and retain reporting history. | Carry forward pending actions for continued monitoring. |

## 7. Process Handoff Register

| Handoff ID | From | To | Information / Handoff | Purpose |
|---|---|---|---|---|
| MR-HO-001 | Property Management | Operations Coordinator | Property information | Include property inventory information in reports. |
| MR-HO-002 | Customer Management | Operations Coordinator | Customer information | Include customer-related operational information. |
| MR-HO-003 | Enquiry and Lead Management | Operations Coordinator | Enquiry and lead records | Report enquiry and opportunity activity. |
| MR-HO-004 | Follow-up Management | Operations Coordinator | Follow-up records | Report follow-up completion and pending activities. |
| MR-HO-005 | Agent Assignment and Coordination | Operations Coordinator | Agent assignment and activity information | Report agent workload and operational activity. |
| MR-HO-006 | Site Visit Management | Operations Coordinator | Site visit records and outcomes | Report site visit activity and outcomes. |
| MR-HO-007 | Negotiation Management | Operations Coordinator | Negotiation records and outcomes | Report negotiation progress and outcomes. |
| MR-HO-008 | Transaction Management | Operations Coordinator | Transaction progress and closure information | Report transaction status and outcomes. |
| MR-HO-009 | Operations Coordinator | Sales Manager | Reporting pack and KPI summary | Enable operational performance review. |
| MR-HO-010 | Sales Manager | Business Owner | Management review findings | Enable business-level review and decisions. |
| MR-HO-011 | Business Owner | Operations Coordinator / Assigned User | Management decisions and action instructions | Initiate management-directed follow-up actions. |

## 8. Exception and Alternative Flow Register

| Exception ID | Scenario | Expected Process Handling | Potential Impact |
|---|---|---|---|
| MR-EX-001 | Source information is unavailable | Identify the unavailable information and request clarification. | Reporting delay. |
| MR-EX-002 | Operational records are incomplete | Request updates from responsible users. | Reduced reporting completeness. |
| MR-EX-003 | Duplicate records are identified | Flag duplicates and request appropriate record verification. | Inaccurate reporting results. |
| MR-EX-004 | Conflicting information is identified | Refer the discrepancy to the relevant operational owner. | Delayed report preparation. |
| MR-EX-005 | Information is not updated within the expected reporting cycle | Record the exception and assess whether reporting can proceed with limitations. | Incomplete reporting. |
| MR-EX-006 | KPI calculation information is insufficient | Flag the KPI as unavailable or requiring validation. | Incomplete performance assessment. |
| MR-EX-007 | Report preparation is delayed | Communicate the delay and revised reporting expectation. | Delayed management review. |
| MR-EX-008 | Management identifies an unexplained performance variation | Request additional information or investigation. | Additional analysis effort. |
| MR-EX-009 | Management decision is pending | Record the pending decision and maintain the item for follow-up. | Delayed corrective action. |
| MR-EX-010 | Assigned action remains incomplete | Carry forward the action and monitor its status. | Repeated operational issues. |
| MR-EX-011 | Required management participant is unavailable | Reschedule the review or communicate the reporting pack through an agreed alternative. | Delayed review. |
| MR-EX-012 | Historical reporting information cannot be retrieved | Identify the missing history and assess the impact on trend analysis. | Reduced historical visibility. |

## 9. Potential Process Observations

The following are candidate observations to be assessed during process validation.

| Observation ID | Potential Observation | Related Process Stage | Potential Business Impact |
|---|---|---|---|
| MR-OBS-001 | Operational information may be distributed across multiple process records. | Data collection | Consolidation effort may increase. |
| MR-OBS-002 | Report preparation may require manual compilation. | Report preparation | Increased preparation time. |
| MR-OBS-003 | Incomplete operational records may affect report reliability. | Data validation | Reduced information accuracy. |
| MR-OBS-004 | KPI definitions and calculation methods may require standardization. | KPI monitoring | Inconsistent performance interpretation. |
| MR-OBS-005 | Management reporting may depend on timely updates from operational users. | Data collection | Reporting delays. |
| MR-OBS-006 | Management actions may require separate tracking. | Management review | Reduced action visibility. |
| MR-OBS-007 | Historical reports may not be consistently maintained. | Reporting history | Limited trend analysis. |
| MR-OBS-008 | Reporting access may vary according to user responsibilities. | Report distribution | Delayed access to required information. |

## 10. Potential Process Control Points

| Control ID | Control Point | Responsible Role | Control Objective |
|---|---|---|---|
| MR-CTRL-001 | Confirm reporting period and scope | Operations Coordinator | Ensure reports cover the intended period. |
| MR-CTRL-002 | Verify source information availability | Operations Coordinator | Identify missing source records. |
| MR-CTRL-003 | Check completeness of consolidated information | Operations Coordinator | Improve reporting completeness. |
| MR-CTRL-004 | Validate inconsistent or duplicate information | Relevant Operational User / Operations Coordinator | Reduce data quality issues. |
| MR-CTRL-005 | Confirm KPI calculation inputs | Operations Coordinator | Support consistent KPI preparation. |
| MR-CTRL-006 | Review reporting pack before submission | Operations Coordinator | Reduce report preparation errors. |
| MR-CTRL-007 | Review operational performance | Sales Manager | Identify operational issues. |
| MR-CTRL-008 | Record management observations | Sales Manager | Maintain review accountability. |
| MR-CTRL-009 | Record management decisions | Business Owner / Assigned Role | Maintain decision traceability. |
| MR-CTRL-010 | Assign ownership to management actions | Sales Manager / Operations Coordinator | Establish action accountability. |
| MR-CTRL-011 | Monitor pending actions | Operations Coordinator | Improve follow-up visibility. |
| MR-CTRL-012 | Retain reporting history | Operations Coordinator | Support historical reference and analysis. |

## 11. Potential Performance Measures

| KPI ID | KPI Name | Measurement Purpose |
|---|---|---|
| MR-KPI-001 | Report Preparation Time | Measures time required to prepare reports. |
| MR-KPI-002 | Reporting Data Completeness Rate | Measures completeness of information used for reporting. |
| MR-KPI-003 | Reporting Data Accuracy Rate | Measures accuracy of consolidated reporting information. |
| MR-KPI-004 | Scheduled Report Completion Rate | Measures completion of reports within the agreed reporting schedule. |
| MR-KPI-005 | KPI Availability Rate | Measures availability of required KPI information. |
| MR-KPI-006 | Management Review Completion Rate | Measures completion of planned management reviews. |
| MR-KPI-007 | Management Action Assignment Rate | Measures the proportion of identified actions assigned to an owner. |
| MR-KPI-008 | Management Action Completion Rate | Measures completion of assigned management actions. |
| MR-KPI-009 | Overdue Management Action Rate | Measures the proportion of actions remaining incomplete beyond their due dates. |
| MR-KPI-010 | Historical Report Availability Rate | Measures availability of historical reporting records. |

*Calculation formulas, baseline values, target values and reporting frequencies are to be finalized during KPI definition and stakeholder validation.*

## 12. Key Process Dependencies

| Dependency ID | Dependency | Related Process Group |
|---|---|---|
| MR-DEP-001 | Availability of accurate property information | PG-001 – Property Acquisition and Management |
| MR-DEP-002 | Availability of customer information | PG-003 – Customer Management |
| MR-DEP-003 | Availability of enquiry and lead information | PG-004 and PG-005 |
| MR-DEP-004 | Availability of follow-up records | PG-007 – Follow-up Management |
| MR-DEP-005 | Availability of agent activity information | PG-006 – Agent Assignment and Coordination |
| MR-DEP-006 | Availability of site visit outcomes | PG-009 – Site Visit Management |
| MR-DEP-007 | Availability of negotiation outcomes | PG-010 – Negotiation Management |
| MR-DEP-008 | Availability of transaction information | PG-011 – Transaction Management |
| MR-DEP-009 | Availability of appropriate reporting access | PG-013 – User and Access Administration |

## 13. Potential Improvement Areas for To-Be Design

| Improvement ID | Potential Improvement | Expected Benefit |
|---|---|---|
| MR-IO-001 | Centralized operational reporting data | Reduced manual consolidation. |
| MR-IO-002 | Standardized report templates | Consistent report structure. |
| MR-IO-003 | Defined KPI catalogue and calculation rules | Consistent performance measurement. |
| MR-IO-004 | Automated operational dashboards | Improved management visibility. |
| MR-IO-005 | Role-based reporting access | Appropriate information access. |
| MR-IO-006 | Data completeness indicators | Earlier identification of missing information. |
| MR-IO-007 | Historical reporting repository | Improved trend analysis. |
| MR-IO-008 | Management action tracking | Improved accountability and follow-up. |
| MR-IO-009 | Scheduled report generation | Reduced recurring manual effort. |
| MR-IO-010 | Reporting exception notifications | Improved visibility of reporting issues. |

## 14. Diagram Interpretation and Modelling Notes

1. The diagram represents a proposed AS-IS reference workflow and requires validation against actual operating practices.
2. The workflow begins with a scheduled reporting cycle or management reporting request.
3. Operational information is sourced from the relevant business process groups.
4. The Operations Coordinator is represented as the primary role responsible for consolidating information and preparing reports.
5. Real Estate Agents and other operational users may be requested to update or clarify source information.
6. The Sales Manager reviews operational performance and identifies issues requiring attention.
7. The Business Owner evaluates the management review findings and determines whether intervention is required.
8. Management actions are recorded and monitored until completion or carried forward.
9. The diagram focuses on consultancy reporting and management coordination. It does not represent statutory accounting, tax reporting, financial auditing or other specialist reporting responsibilities.
10. The diagram uses Mermaid flowchart notation to represent BPMN-inspired activities, decisions and handoffs. It is not a formal BPMN 2.0 XML model.

## 15. Process Validation Checklist

| Validation ID | Validation Item | Status |
|---|---|---|
| MR-VAL-001 | Confirm reporting triggers and reporting frequency. | Pending Validation |
| MR-VAL-002 | Confirm operational data sources. | Pending Validation |
| MR-VAL-003 | Confirm reporting responsibilities. | Pending Validation |
| MR-VAL-004 | Confirm the process for requesting missing information. | Pending Validation |
| MR-VAL-005 | Confirm report preparation and review activities. | Pending Validation |
| MR-VAL-006 | Validate KPI definitions and calculation methods. | Pending Validation |
| MR-VAL-007 | Confirm management review and decision-making responsibilities. | Pending Validation |
| MR-VAL-008 | Confirm management action ownership and tracking. | Pending Validation |
| MR-VAL-009 | Confirm report distribution and access requirements. | Pending Validation |
| MR-VAL-010 | Confirm reporting history and retention requirements. | Pending Validation |

## 16. Related Documents

| Document ID | Document Name | Relationship |
|---|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework | Defines the process inventory and analysis approach. |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment | Defines the Management Reporting SIPOC. |
| PC-PA-025 | AS-IS Management Reporting Process Analysis | Provides the detailed process analysis supporting this diagram. |
| PC-PA-023 | AS-IS Transaction Management Process Analysis | Defines a key upstream source of operational information. |
| PC-PA-024 | AS-IS Transaction Management BPMN Process Diagram | Visualizes the upstream transaction process. |
| PC-PI-003 | Business Objectives and Success Measures | Defines business objectives and candidate success measures. |
| PC-PI-005 | Project Scope Statement | Defines the project scope and boundaries. |
| PC-BAP-005 | Requirements Management Plan | Defines requirements traceability and change management approach. |

## 17. Review and Approval

| Review Role | Reviewer | Status | Date |
|---|---|---|---|
| Business Analyst | Rushikesh Gaikwad | Prepared | 01 December 2026 |
| Sales Manager | To be confirmed | Pending Review | TBD |
| Business Owner | To be confirmed | Pending Approval | TBD |

## 18. Conclusion

The AS-IS Management Reporting process diagram provides a structured visual representation of how operational information may be collected, consolidated, reviewed and translated into management decisions and follow-up actions.

It highlights the dependencies between operational process groups and management reporting, along with potential information quality issues, manual reporting activities and action-tracking requirements.

The diagram will serve as an input to the To-Be Management Reporting process design and subsequent gap analysis.

**Document End**
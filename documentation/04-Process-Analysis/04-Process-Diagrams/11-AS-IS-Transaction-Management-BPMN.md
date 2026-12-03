# AS-IS Transaction Management – BPMN Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | AS-IS Transaction Management – BPMN Process Diagram |
| Document ID | PC-PA-024 |
| Document Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Process Group | PG-011 – Transaction Management |
| Process IDs | PR-041 to PR-044 |
| Related SIPOC | SIPOC-011 |
| Created Date | 01 December 2026 |
| Review Status | Pending Review |
| Approval Status | Pending Approval |

---

## 1. Purpose

This document presents the proposed AS-IS process flow for Transaction Management at Vaishnavi Realty.

It translates the detailed process analysis documented in **PC-PA-023 – AS-IS Transaction Management Process Analysis** into a visual workflow covering transaction initiation, documentation coordination, progress monitoring, completion and closure.

The diagram is intended to:

- Illustrate the transaction lifecycle and its key activities.
- Identify the responsibilities of internal and external participants.
- Show the information handoffs between negotiation, transaction and reporting processes.
- Identify decision points, exceptions and potential process-control gaps.
- Establish a visual baseline for To-Be process design and gap analysis.

## 2. Process Overview

| Attribute | Description |
|---|---|
| Process Group | PG-011 – Transaction Management |
| Process IDs | PR-041 to PR-044 |
| Process Name | Transaction Management |
| Trigger | Successful negotiation outcome and confirmation of intent to proceed |
| Primary Participants | Real Estate Agent, Operations Coordinator, Sales Manager |
| External Participants | Buyer, Property Owner/Seller, External Representatives |
| Primary Inputs | Negotiation outcome, customer information, property information and agreed commercial terms |
| Primary Outputs | Transaction record, progress updates, completion information and closure status |
| Process Completion | Transaction is recorded as completed, unsuccessful, cancelled or otherwise closed with an appropriate outcome |

## 3. Process Participants and Responsibilities

| Participant | Responsibilities |
|---|---|
| Real Estate Agent | Initiates transaction coordination, communicates with parties and follows up on progress. |
| Operations Coordinator | Registers transaction information, coordinates records and monitors administrative progress. |
| Sales Manager | Reviews transaction progress, addresses escalations and supports operational decisions. |
| Buyer | Provides required information and coordinates with relevant parties. |
| Property Owner/Seller | Provides required information and coordinates with relevant parties. |
| External Representatives | Support relevant documentation, legal, financial or other professional activities within their respective responsibilities. |
| Business Owner | Reviews significant business outcomes and escalated matters where required. |

## 4. AS-IS Process Flow Diagram

```mermaid
flowchart TD

    START([Successful Negotiation Outcome])

    subgraph NEGOTIATION["Upstream - Negotiation Management"]
        N01["Confirm Negotiation Outcome"]
        N02["Communicate Agreed Commercial Terms"]
    end

    subgraph AGENT["Real Estate Agent"]
        A01["Receive Successful Negotiation Outcome"]
        A02["Review Agreed Terms and Party Details"]
        A03["Initiate Transaction Coordination"]
        A04["Confirm Transaction Intent with Parties"]
        A05{"Do Parties Intend to Proceed?"}
        A06["Coordinate Required Information"]
        A07["Communicate Progress to Parties"]
        A08["Follow Up on Pending Activities"]
        A09["Escalate Delays or Issues"]
        A10["Confirm Transaction Outcome"]
    end

    subgraph CUSTOMER["Buyer"]
        C01["Review Agreed Terms"]
        C02["Provide Required Information"]
        C03["Coordinate with Relevant Representatives"]
        C04["Respond to Transaction Requirements"]
    end

    subgraph OWNER["Property Owner or Seller"]
        O01["Review Agreed Terms"]
        O02["Provide Required Information"]
        O03["Coordinate with Relevant Representatives"]
        O04["Respond to Transaction Requirements"]
    end

    subgraph OPERATIONS["Operations Coordinator"]
        OP01["Receive Transaction Initiation Details"]
        OP02["Create Transaction Record"]
        OP03["Associate Customer and Property Records"]
        OP04["Record Agreed Terms"]
        OP05["Identify Required Information and Documents"]
        OP06["Coordinate Information Collection"]
        OP07["Check Administrative Completeness"]
        OP08{"Is Required Information Available?"}
        OP09["Identify Pending Information"]
        OP10["Update Transaction Progress"]
        OP11["Maintain Transaction Records"]
        OP12["Prepare Closure Information"]
    end

    subgraph EXTERNAL["External Representatives"]
        E01["Receive Relevant Coordination Request"]
        E02["Perform Activities Within Professional Responsibility"]
        E03["Communicate Relevant Progress or Outcome"]
    end

    subgraph MANAGER["Sales Manager"]
        M01["Review Transaction Progress"]
        M02{"Is Escalation or Intervention Required?"}
        M03["Review Issue or Delay"]
        M04["Provide Operational Direction"]
    end

    subgraph RECORDS["Transaction Records"]
        R01["Maintain Transaction Status"]
        R02["Record Pending Activities"]
        R03["Record Relevant Updates"]
        R04["Record Transaction Outcome"]
        R05["Retain Transaction History"]
    end

    subgraph DOWNSTREAM["Downstream - Management Reporting"]
        D01["Provide Transaction Outcome Information"]
        D02["Include Transaction Information in Reporting"]
    end

    END_SUCCESS([Transaction Completed])
    END_UNSUCCESS([Transaction Unsuccessful or Not Proceeding])
    END_CANCEL([Transaction Cancelled or Closed])

    START --> N01
    N01 --> N02
    N02 --> A01

    A01 --> A02
    A02 --> A03
    A03 --> A04
    A04 --> C01
    A04 --> O01

    C01 --> A05
    O01 --> A05

    A05 -->|No| A10
    A10 --> R04
    R04 --> R05
    R05 --> END_UNSUCCESS

    A05 -->|Yes| OP01
    OP01 --> OP02
    OP02 --> OP03
    OP03 --> OP04
    OP04 --> OP05
    OP05 --> OP06

    OP06 --> C02
    OP06 --> O02
    C02 --> C03
    O02 --> O03
    C03 --> C04
    O03 --> O04

    C04 --> OP07
    O04 --> OP07

    OP07 --> OP08

    OP08 -->|No| OP09
    OP09 --> R02
    R02 --> A08
    A08 --> A06
    A06 --> OP06

    OP08 -->|Yes| OP10
    OP10 --> OP11
    OP11 --> A07

    A07 --> E01
    E01 --> E02
    E02 --> E03
    E03 --> OP10

    OP10 --> M01
    M01 --> M02

    M02 -->|Yes| M03
    M03 --> M04
    M04 --> A09
    A09 --> A08

    M02 -->|No| A10

    A10 --> OP12
    OP12 --> R04
    R04 --> R05

    R05 -->|Successful outcome| END_SUCCESS
    R05 -->|Cancelled outcome| END_CANCEL

    R05 --> D01
    D01 --> D02
```

## 5. Process Stage Description

| Stage | Process Activity | Responsible Role | Expected Outcome |
|---|---|---|---|
| 1 | Confirm successful negotiation outcome | Real Estate Agent | Agreed terms received |
| 2 | Review agreed terms and party details | Real Estate Agent | Transaction initiation information assessed |
| 3 | Confirm intent to proceed | Real Estate Agent / Parties | Proceeding decision established |
| 4 | Register transaction | Operations Coordinator | Transaction record created |
| 5 | Associate customer and property records | Operations Coordinator | Relevant business records linked |
| 6 | Record agreed commercial terms | Operations Coordinator | Key agreed information recorded |
| 7 | Identify required information and documents | Operations Coordinator | Information requirements identified |
| 8 | Coordinate information collection | Agent / Operations Coordinator | Required information requested |
| 9 | Check administrative completeness | Operations Coordinator | Completeness assessed |
| 10 | Coordinate external activities | Relevant Parties / External Representatives | Relevant transaction activities progressed |
| 11 | Update transaction progress | Operations Coordinator / Agent | Transaction status maintained |
| 12 | Review transaction progress | Sales Manager | Progress and exceptions assessed |
| 13 | Resolve or escalate issues | Relevant Internal Participants | Operational issues addressed or escalated |
| 14 | Confirm transaction outcome | Real Estate Agent / Relevant Participants | Outcome established |
| 15 | Complete transaction record | Operations Coordinator | Closure information recorded |
| 16 | Retain transaction history | Operations Coordinator | Transaction history maintained |
| 17 | Provide outcome information for reporting | Operations Coordinator | Downstream reporting information available |

## 6. Gateway and Decision Register

| Gateway ID | Decision Point | Condition | Yes Path | No Path |
|---|---|---|---|---|
| TMG-DEC-001 | Do parties intend to proceed? | Buyer and owner/seller indicate willingness to proceed based on agreed terms. | Initiate transaction registration and coordination. | Record unsuccessful or discontinued outcome. |
| TMG-DEC-002 | Is required information available? | Required information is available for the relevant coordination activities. | Update transaction progress. | Identify pending information and initiate follow-up. |
| TMG-DEC-003 | Is escalation or intervention required? | A delay, issue or exception requires management attention. | Escalate for review and direction. | Continue routine transaction coordination. |
| TMG-DEC-004 | Has the transaction reached a successful outcome? | Relevant parties confirm completion of the transaction outcome being tracked. | Record successful completion. | Maintain an appropriate pending, cancelled or unsuccessful status. |

## 7. Transaction Status Flow

The following status sequence represents candidate transaction statuses for process modelling. Final status definitions and permitted transitions require validation.

| Status | Description | Potential Next Status |
|---|---|---|
| Initiated | Transaction coordination has started. | Information Pending, In Progress, Cancelled |
| Information Pending | Required information is awaited. | In Progress, On Hold, Cancelled |
| In Progress | Transaction activities are being coordinated. | Under Review, On Hold, Completed, Cancelled |
| Under Review | Progress or an issue is being reviewed. | In Progress, On Hold, Completed, Cancelled |
| On Hold | Transaction progression is temporarily paused. | In Progress, Cancelled |
| Completed | Transaction outcome is recorded as successful. | Closed |
| Unsuccessful | Transaction did not proceed successfully. | Closed |
| Cancelled | Transaction has been discontinued. | Closed |
| Closed | Transaction record has reached its closure state. | No further routine transition |

## 8. Process Handoff Register

| Handoff ID | From | To | Information / Handoff | Purpose |
|---|---|---|---|---|
| TMG-HO-001 | Negotiation Management | Real Estate Agent | Agreed negotiation outcome | Initiate transaction coordination. |
| TMG-HO-002 | Real Estate Agent | Operations Coordinator | Transaction initiation details | Create transaction record. |
| TMG-HO-003 | Operations Coordinator | Buyer | Information or document requirements | Obtain required buyer information. |
| TMG-HO-004 | Operations Coordinator | Property Owner/Seller | Information or document requirements | Obtain required owner/seller information. |
| TMG-HO-005 | Buyer / Owner | Relevant Internal Participants | Required information and responses | Support transaction coordination. |
| TMG-HO-006 | Internal Participants | External Representatives | Relevant coordination request | Support activities within external professional responsibilities. |
| TMG-HO-007 | External Representatives | Relevant Internal Participants | Progress updates or relevant outcomes | Maintain coordination visibility. |
| TMG-HO-008 | Operations Coordinator | Sales Manager | Transaction progress and exceptions | Enable management review. |
| TMG-HO-009 | Sales Manager | Agent / Operations Coordinator | Management direction or escalation outcome | Address operational issues. |
| TMG-HO-010 | Operations Coordinator | Management Reporting | Transaction outcome and status information | Support management reporting. |

## 9. Exception and Alternative Flow Register

| Exception ID | Scenario | Expected Process Handling | Potential Impact |
|---|---|---|---|
| TMG-EX-001 | Parties do not intend to proceed | Record the outcome and close the unsuccessful transaction record. | Lost transaction opportunity. |
| TMG-EX-002 | Buyer information is incomplete | Request missing information and monitor the pending activity. | Transaction delay. |
| TMG-EX-003 | Owner/seller information is incomplete | Request clarification or missing information. | Transaction delay. |
| TMG-EX-004 | Agreed terms are unclear or disputed | Refer the matter to negotiation coordination. | Delayed transaction initiation. |
| TMG-EX-005 | Required documentation is unavailable | Record the pending requirement and coordinate follow-up. | Delayed progression. |
| TMG-EX-006 | Information provided by parties is inconsistent | Seek clarification from the relevant party. | Record inconsistency and delay. |
| TMG-EX-007 | External representative activity is delayed | Record the delay and communicate with the relevant parties. | Delayed transaction progress. |
| TMG-EX-008 | Transaction is placed on hold | Record the reason and monitor the pending status. | Extended transaction lifecycle. |
| TMG-EX-009 | Management intervention is required | Escalate the issue to the Sales Manager. | Additional resolution effort. |
| TMG-EX-010 | Transaction is cancelled | Record the cancellation reason and update the transaction status. | Unsuccessful transaction outcome. |
| TMG-EX-011 | Transaction progress information is not updated | Request an update from the responsible participant. | Reduced status visibility. |
| TMG-EX-012 | Transaction record is incomplete at closure | Identify missing closure information and request completion. | Incomplete transaction history. |
| TMG-EX-013 | Transaction outcome cannot be confirmed | Retain an appropriate pending status until confirmation is obtained. | Delayed closure. |
| TMG-EX-014 | Transaction information cannot be retrieved | Investigate the relevant record and document the exception. | Reporting and coordination impact. |

## 10. Potential Process Observations

| Observation ID | Potential Observation | Related Stage | Potential Business Impact |
|---|---|---|---|
| TMG-OBS-001 | Transaction information may require collection from multiple participants. | Initiation | Increased coordination effort. |
| TMG-OBS-002 | Transaction records may depend on upstream customer and property information. | Registration | Incomplete transaction records. |
| TMG-OBS-003 | Documentation requirements may vary by transaction circumstances. | Information coordination | Inconsistent tracking. |
| TMG-OBS-004 | Progress updates may depend on manual communication. | Progress monitoring | Reduced visibility. |
| TMG-OBS-005 | Pending activities may require separate follow-up. | Coordination | Delayed resolution. |
| TMG-OBS-006 | Transaction status definitions may require standardization. | Status management | Inconsistent reporting. |
| TMG-OBS-007 | External professional activities may be outside the consultancy's direct control. | External coordination | Unpredictable timelines. |
| TMG-OBS-008 | Transaction closure information may require additional verification. | Closure | Incomplete transaction history. |

## 11. Potential Process Controls

| Control ID | Control Point | Responsible Role | Control Objective |
|---|---|---|---|
| TMG-CTRL-001 | Verify negotiation outcome before initiation | Real Estate Agent | Ensure valid transaction initiation. |
| TMG-CTRL-002 | Validate transaction initiation information | Operations Coordinator | Improve record completeness. |
| TMG-CTRL-003 | Link transaction with relevant customer and property records | Operations Coordinator | Maintain record relationships. |
| TMG-CTRL-004 | Record agreed commercial terms | Operations Coordinator | Preserve transaction context. |
| TMG-CTRL-005 | Track information and documentation requirements | Operations Coordinator | Improve pending-item visibility. |
| TMG-CTRL-006 | Record transaction progress | Operations Coordinator | Maintain status visibility. |
| TMG-CTRL-007 | Monitor overdue or pending activities | Agent / Operations Coordinator | Improve follow-up. |
| TMG-CTRL-008 | Review significant delays and exceptions | Sales Manager | Support timely intervention. |
| TMG-CTRL-009 | Record escalation outcomes | Sales Manager / Operations Coordinator | Maintain accountability. |
| TMG-CTRL-010 | Confirm transaction outcome before closure | Relevant Internal Participants | Support accurate closure. |
| TMG-CTRL-011 | Record unsuccessful or cancelled reasons | Operations Coordinator | Support outcome analysis. |
| TMG-CTRL-012 | Retain transaction history | Operations Coordinator | Support traceability. |
| TMG-CTRL-013 | Restrict access to transaction information according to responsibility | System Administrator | Protect business information. |
| TMG-CTRL-014 | Provide closure information to reporting | Operations Coordinator | Support management reporting. |

## 12. Potential Performance Measures

| KPI ID | KPI Name | Measurement Purpose |
|---|---|---|
| TMG-KPI-001 | Transaction Registration Completeness Rate | Measures completeness of transaction records. |
| TMG-KPI-002 | Transaction Initiation Time | Measures time between successful negotiation and transaction registration. |
| TMG-KPI-003 | Transaction Information Completeness Rate | Measures availability of required transaction information. |
| TMG-KPI-004 | Pending Information Resolution Time | Measures time taken to resolve pending information requirements. |
| TMG-KPI-005 | Transaction Progress Update Rate | Measures consistency of progress updates. |
| TMG-KPI-006 | Transaction On-Hold Rate | Measures transactions placed on hold. |
| TMG-KPI-007 | Transaction Completion Rate | Measures transactions recorded as completed. |
| TMG-KPI-008 | Transaction Cancellation Rate | Measures transactions recorded as cancelled. |
| TMG-KPI-009 | Average Transaction Processing Duration | Measures the average duration of tracked transactions. |
| TMG-KPI-010 | Transaction Closure Completeness Rate | Measures completeness of closure information. |
| TMG-KPI-011 | Transaction Escalation Rate | Measures transactions requiring management escalation. |
| TMG-KPI-012 | Transaction Outcome Recording Rate | Measures completeness of recorded transaction outcomes. |

*Baseline values, target values, calculation rules and reporting frequency are to be established during KPI definition and stakeholder validation.*

## 13. Key Process Dependencies

| Dependency ID | Dependency | Related Process Group |
|---|---|---|
| TMG-DEP-001 | Successful negotiation outcome | PG-010 – Negotiation Management |
| TMG-DEP-002 | Availability of customer information | PG-003 – Customer Management |
| TMG-DEP-003 | Availability of property information | PG-001 – Property Acquisition and Management |
| TMG-DEP-004 | Availability of owner/seller information | PG-002 – Property Owner and Seller Management |
| TMG-DEP-005 | Availability of agent assignment and coordination information | PG-006 – Agent Assignment and Coordination |
| TMG-DEP-006 | Availability of follow-up capabilities | PG-007 – Follow-up Management |
| TMG-DEP-007 | Availability of site visit outcomes where relevant | PG-009 – Site Visit Management |
| TMG-DEP-008 | Availability of external representative inputs | External Participants |
| TMG-DEP-009 | Availability of user access and transaction record permissions | PG-013 – User and Access Administration |
| TMG-DEP-010 | Availability of management reporting capabilities | PG-012 – Management Reporting |

## 14. Potential Improvement Areas for To-Be Design

| Improvement ID | Potential Improvement | Expected Benefit |
|---|---|---|
| TMG-IO-001 | Centralized transaction register | Improved transaction visibility. |
| TMG-IO-002 | Structured transaction initiation form | More consistent information capture. |
| TMG-IO-003 | Standardized transaction status model | Consistent status tracking. |
| TMG-IO-004 | Transaction-document checklist | Improved information completeness. |
| TMG-IO-005 | Pending activity and due-date tracking | Improved follow-up visibility. |
| TMG-IO-006 | Transaction progress dashboard | Better operational monitoring. |
| TMG-IO-007 | Escalation and exception tracking | Improved issue management. |
| TMG-IO-008 | Structured transaction closure process | More complete outcome recording. |
| TMG-IO-009 | Transaction history and audit trail | Improved traceability. |
| TMG-IO-010 | Integration with management reporting | Better management visibility. |

## 15. Diagram Interpretation and Modelling Notes

1. The diagram represents a proposed AS-IS reference workflow and requires validation against actual operating practices.
2. The process begins when a successful negotiation outcome is communicated.
3. Transaction registration and coordination are performed by the internal consultancy participants.
4. Buyers, owners/sellers and external representatives participate in providing information and coordinating relevant activities.
5. External representatives remain responsible for activities within their respective professional and statutory responsibilities.
6. Vaishnavi Realty's transaction management process focuses on consultancy coordination, progress visibility and record management. It does not assume that the consultancy performs legal verification, banking approvals, tax assessment, statutory registration or other specialist professional services.
7. The process ends when the transaction outcome is recorded and relevant closure information is made available for management reporting.
8. The diagram uses Mermaid flowchart notation to represent BPMN-inspired activities, decisions and handoffs. It is not a formal BPMN 2.0 XML model.

## 16. Process Validation Checklist

| Validation ID | Validation Item | Status |
|---|---|---|
| TMG-VAL-001 | Confirm transaction initiation trigger. | Pending Validation |
| TMG-VAL-002 | Confirm information required for transaction registration. | Pending Validation |
| TMG-VAL-003 | Confirm roles responsible for transaction coordination. | Pending Validation |
| TMG-VAL-004 | Confirm transaction status definitions and transitions. | Pending Validation |
| TMG-VAL-005 | Confirm documentation coordination responsibilities. | Pending Validation |
| TMG-VAL-006 | Confirm external representative handoffs. | Pending Validation |
| TMG-VAL-007 | Confirm transaction progress monitoring activities. | Pending Validation |
| TMG-VAL-008 | Confirm escalation and intervention procedures. | Pending Validation |
| TMG-VAL-009 | Confirm completion, cancellation and closure conditions. | Pending Validation |
| TMG-VAL-010 | Confirm transaction history and reporting requirements. | Pending Validation |

## 17. Related Documents

| Document ID | Document Name | Relationship |
|---|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework | Defines the process inventory and analysis approach. |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment | Defines the Transaction Management SIPOC. |
| PC-PA-021 | AS-IS Negotiation Management Process Analysis | Defines the upstream negotiation process. |
| PC-PA-022 | AS-IS Negotiation Management BPMN Process Diagram | Visualizes the upstream negotiation process. |
| PC-PA-023 | AS-IS Transaction Management Process Analysis | Provides the detailed process analysis supporting this diagram. |
| PC-PA-025 | AS-IS Management Reporting Process Analysis | Defines the downstream reporting process. |
| PC-PI-003 | Business Objectives and Success Measures | Defines business objectives and candidate success measures. |
| PC-PI-005 | Project Scope Statement | Defines project scope and boundaries. |

## 18. Review and Approval

| Review Role | Reviewer | Status | Date |
|---|---|---|---|
| Business Analyst | Rushikesh Gaikwad | Prepared | 01 December 2026 |
| Sales Manager | To be confirmed | Pending Review | TBD |
| Business Owner | To be confirmed | Pending Approval | TBD |

## 19. Conclusion

The AS-IS Transaction Management process diagram provides a visual representation of the transaction lifecycle, from successful negotiation through transaction registration, information coordination, progress monitoring, escalation, completion and closure.

It highlights the involvement of internal consultancy participants, external parties and upstream and downstream process dependencies.

The diagram provides a foundation for identifying process improvement opportunities and designing a structured To-Be transaction management workflow.

**Document End**
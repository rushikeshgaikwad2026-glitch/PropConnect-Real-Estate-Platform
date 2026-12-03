# AS-IS Follow-up Management – Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | AS-IS Follow-up Management Process Diagram |
| Document ID | PC-PA-008 |
| Version | 1.0 |
| Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Process Group | PG-007 – Follow-up Management |
| Process IDs | PR-025 to PR-028 |
| Reference Analysis | PC-PA-007 |
| Classification | Simulated Portfolio Case Study |

---

## 1. Purpose

The purpose of this document is to provide a visual representation of the proposed AS-IS Follow-up Management workflow.

The diagram translates the detailed process analysis in PC-PA-007 into a visual sequence of activities, decision gateways, exception paths, and process handoffs.

The diagram covers:

- Identification of follow-up requirements.
- Creation and scheduling of activities.
- Follow-up ownership assignment.
- Customer communication.
- Recording interaction outcomes.
- Rescheduling and pending activity management.
- Overdue monitoring and escalation.
- Follow-up completion and closure.
- Handoffs to related business processes.

**Evidence classification:** This is a hypothetical AS-IS reference model developed for the PropConnect simulated portfolio case study. It is not an observed or stakeholder-validated representation of Vaishnavi Realty's actual operations.

## 2. Process Scope

| Attribute | Details |
|---|---|
| Process Start | A business event or customer interaction creates a need for further communication. |
| Process End | Follow-up is completed, rescheduled, escalated, reassigned, cancelled, or closed. |
| Primary Actor | Real Estate Agent |
| Supporting Actors | Sales Manager, Operations Coordinator |
| Customer Participants | Buyer, Tenant, Property Owner/Seller |
| Upstream Processes | Enquiry Management, Lead and Opportunity Management, Customer Management |
| Downstream Processes | Lead and Opportunity Management, Site Visit Management, Negotiation Management, Management Reporting |
| Reference Document | PC-PA-007 |

## 3. Participants and Responsibilities

| Participant | Responsibility |
|---|---|
| Real Estate Agent | Identifies, schedules, executes, and records follow-ups. |
| Sales Manager | Monitors activities and handles escalations. |
| Operations Coordinator | Supports administrative coordination where required. |
| Buyer / Tenant | Responds to customer communication and provides information. |
| Property Owner / Seller | Participates in relevant property-related discussions. |
| Customer Management | Provides customer profile and interaction information. |
| Lead and Opportunity Management | Provides business context and receives follow-up outcomes. |

## 4. Diagram Conventions

The diagram uses Mermaid flowchart syntax with BPMN-inspired conventions.

| Visual Element | Meaning |
|---|---|
| Rounded rectangle | Start or end event |
| Rectangle | Process activity |
| Diamond | Decision gateway |
| Cylinder | Data or record store |
| Arrow | Process sequence flow |
| Subgraph | Participant or functional responsibility area |

**Modeling limitation:** This is a BPMN-inspired Mermaid flowchart, not a standards-compliant BPMN 2.0 XML model. It does not implement all formal BPMN constructs.

## 5. AS-IS Process Flow Diagram

### 5.1 End-to-End Follow-up Management Workflow

```mermaid id="fup8m2"
flowchart TD

    A([Start: Follow-up Requirement Identified])

    A --> B[Review Customer or Business Activity]

    B --> C{Is Further Customer Interaction Required?}

    C -- No --> D[No Follow-up Activity Required]
    D --> Z1([End: No Follow-up])

    C -- Yes --> E[Establish Follow-up Purpose]

    E --> F[Identify Customer and Related Business Record]

    F --> G[Determine Next Action]

    G --> H[Create Follow-up Activity]

    H --> I[Record Follow-up Purpose and Activity Type]

    I --> J[Determine Due Date and Time]

    J --> K[Assign Follow-up Owner]

    K --> L[Associate Customer and Related Records]

    L --> M{Follow-up Information Complete?}

    M -- No --> N[Complete Missing Activity Information]
    N --> M

    M -- Yes --> O[Save Follow-up Activity]

    O --> P[(Follow-up Activity Register)]

    P --> Q[Review Upcoming Follow-ups]

    Q --> R{Is Follow-up Due?}

    R -- No --> S[Retain as Scheduled]
    S --> Q

    R -- Yes --> T[Review Customer Interaction History]

    T --> U[Initiate Customer Communication]

    U --> V{Customer Successfully Contacted?}

    V -- No --> W[Record Unsuccessful Contact Attempt]

    W --> X{Should Another Attempt Be Scheduled?}

    X -- Yes --> Y[Determine Revised Follow-up Schedule]
    Y --> AA[Update Activity as Rescheduled]
    AA --> AB[(Updated Follow-up Register)]
    AB --> Q

    X -- No --> AC[Review Whether Activity Remains Required]

    V -- Yes --> AD[Conduct Customer Discussion]

    AD --> AE[Record Interaction Details]

    AE --> AF[Determine Follow-up Outcome]

    AF --> AG{Is Another Follow-up Required?}

    AG -- Yes --> AH[Identify Next Action]

    AH --> AI[Create Subsequent Follow-up Activity]

    AI --> AJ[(Customer Interaction History)]

    AJ --> Q

    AG -- No --> AK[Update Related Business Record]

    AK --> AL[Confirm Follow-up Completion]

    AL --> AM[Update Follow-up Status: Completed]

    AM --> AN[(Follow-up History)]

    AN --> Z2([End: Follow-up Completed])

    AC --> AO{Activity Still Required?}

    AO -- Yes --> AP[Reschedule Follow-up]
    AP --> AB

    AO -- No --> AQ[Record Cancellation or Closure Reason]

    AQ --> AR[Update Activity Status: Cancelled]

    AR --> Z3([End: Follow-up Closed])

    Q --> AS[Review Pending Follow-ups]

    AS --> AT{Has Due Date Passed Without Completion?}

    AT -- No --> Q

    AT -- Yes --> AU[Identify Overdue Follow-up]

    AU --> AV[Assess Reason for Delay]

    AV --> AW{Can Assigned Agent Resolve?}

    AW -- Yes --> AX[Resume Follow-up Activity]

    AX --> U

    AW -- No --> AY{Management Escalation Required?}

    AY -- Yes --> AZ[Escalate to Sales Manager]

    AZ --> BA[Review Escalated Activity]

    BA --> BB{Reassignment Required?}

    BB -- Yes --> BC[Assign New Follow-up Owner]

    BC --> BD[Record Reassignment]

    BD --> BE[Notify Responsible User]

    BE --> Q

    BB -- No --> BF[Provide Corrective Direction]

    BF --> BG[Update Follow-up Plan]

    BG --> Q

    AY -- No --> BH[Record Revised Action or Schedule]

    BH --> AB
```

## 6. Decision Gateway Register

| Gateway ID | Decision | Yes / Positive Path | No / Alternative Path |
|---|---|---|---|
| FUP-DIAG-DEC-001 | Is further customer interaction required? | Create follow-up activity. | End without creating follow-up. |
| FUP-DIAG-DEC-002 | Is follow-up information complete? | Save activity. | Complete missing information. |
| FUP-DIAG-DEC-003 | Is follow-up due? | Begin execution. | Retain scheduled activity. |
| FUP-DIAG-DEC-004 | Was customer successfully contacted? | Conduct discussion and record outcome. | Record unsuccessful attempt. |
| FUP-DIAG-DEC-005 | Should another contact attempt be scheduled? | Reschedule activity. | Review whether activity remains required. |
| FUP-DIAG-DEC-006 | Is another follow-up required? | Create subsequent follow-up. | Complete current activity. |
| FUP-DIAG-DEC-007 | Is the activity still required? | Reschedule. | Cancel or close activity. |
| FUP-DIAG-DEC-008 | Has the due date passed without completion? | Identify overdue activity. | Continue normal monitoring. |
| FUP-DIAG-DEC-009 | Can the assigned agent resolve the overdue activity? | Resume execution. | Evaluate escalation. |
| FUP-DIAG-DEC-010 | Is management escalation required? | Escalate to Sales Manager. | Record revised action or schedule. |
| FUP-DIAG-DEC-011 | Is reassignment required? | Assign a new owner. | Provide corrective direction to existing owner. |

## 7. Process Handoff Register

| Handoff ID | From Process | To Process | Information Transferred |
|---|---|---|---|
| FUP-DIAG-HO-001 | Enquiry Management | Follow-up Management | Customer and enquiry information requiring further interaction. |
| FUP-DIAG-HO-002 | Lead and Opportunity Management | Follow-up Management | Lead or opportunity reference and next action. |
| FUP-DIAG-HO-003 | Customer Management | Follow-up Management | Customer profile and communication preferences. |
| FUP-DIAG-HO-004 | Follow-up Management | Customer Management | Updated customer interaction information. |
| FUP-DIAG-HO-005 | Follow-up Management | Lead and Opportunity Management | Customer response and lead or opportunity progression information. |
| FUP-DIAG-HO-006 | Follow-up Management | Site Visit Management | Customer requirement or request requiring a site visit. |
| FUP-DIAG-HO-007 | Follow-up Management | Negotiation Management | Customer interest and next-stage information. |
| FUP-DIAG-HO-008 | Follow-up Management | Management Reporting | Completion, pending, overdue, and escalation information. |

## 8. Exception and Alternative Flow Register

| Exception ID | Scenario | Diagram Reference | Proposed Handling |
|---|---|---|---|
| FUP-DIAG-EX-001 | No follow-up is required. | FUP-DIAG-DEC-001 | End without creating an activity. |
| FUP-DIAG-EX-002 | Follow-up information is incomplete. | FUP-DIAG-DEC-002 | Complete missing information before saving. |
| FUP-DIAG-EX-003 | Follow-up is not yet due. | FUP-DIAG-DEC-003 | Retain as scheduled. |
| FUP-DIAG-EX-004 | Customer does not respond. | FUP-DIAG-DEC-004 | Record unsuccessful attempt and assess rescheduling. |
| FUP-DIAG-EX-005 | Customer requests a callback. | FUP-DIAG-DEC-005 | Schedule another contact attempt. |
| FUP-DIAG-EX-006 | No subsequent interaction is required. | FUP-DIAG-DEC-006 | Complete the activity. |
| FUP-DIAG-EX-007 | Follow-up becomes unnecessary. | FUP-DIAG-DEC-007 | Record cancellation or closure reason. |
| FUP-DIAG-EX-008 | Activity becomes overdue. | FUP-DIAG-DEC-008 | Identify and assess the overdue activity. |
| FUP-DIAG-EX-009 | Agent cannot resolve overdue activity. | FUP-DIAG-DEC-009 | Evaluate management escalation. |
| FUP-DIAG-EX-010 | Activity requires reassignment. | FUP-DIAG-DEC-011 | Assign and communicate new ownership. |

## 9. Potential Process Improvement Areas

| Improvement ID | Potential Improvement | Expected Benefit |
|---|---|---|
| FUP-DIAG-IMP-001 | Centralized follow-up register | Improved visibility of planned activities. |
| FUP-DIAG-IMP-002 | Automated reminders | Reduced dependence on manual reminders. |
| FUP-DIAG-IMP-003 | Mandatory follow-up ownership | Improved accountability. |
| FUP-DIAG-IMP-004 | Standardized interaction outcomes | Consistent recording and reporting. |
| FUP-DIAG-IMP-005 | Overdue activity dashboard | Better management monitoring. |
| FUP-DIAG-IMP-006 | Controlled rescheduling | Improved schedule traceability. |
| FUP-DIAG-IMP-007 | Customer interaction timeline | Better customer engagement visibility. |
| FUP-DIAG-IMP-008 | Follow-up reassignment workflow | Clear responsibility transfer. |
| FUP-DIAG-IMP-009 | Linked customer and opportunity records | Reduced information fragmentation. |
| FUP-DIAG-IMP-010 | Follow-up performance reporting | Better operational decision-making. |

## 10. Diagram Review Checklist

| Review ID | Validation Check | Status |
|---|---|---|
| FUP-REV-001 | Follow-up initiation is represented. | Pending |
| FUP-REV-002 | Follow-up activity creation is represented. | Pending |
| FUP-REV-003 | Activity scheduling and ownership are represented. | Pending |
| FUP-REV-004 | Information completeness is checked. | Pending |
| FUP-REV-005 | Customer communication is represented. | Pending |
| FUP-REV-006 | Successful and unsuccessful contact paths are represented. | Pending |
| FUP-REV-007 | Interaction outcomes are recorded. | Pending |
| FUP-REV-008 | Rescheduling and pending activity handling are represented. | Pending |
| FUP-REV-009 | Overdue activity monitoring is represented. | Pending |
| FUP-REV-010 | Escalation and reassignment are represented. | Pending |
| FUP-REV-011 | Completion and cancellation paths are represented. | Pending |
| FUP-REV-012 | Process handoffs align with PC-PA-007. | Pending |
| FUP-REV-013 | Stakeholder validation has been completed. | Pending |

## 11. Assumptions and Limitations

1. The workflow represents a hypothetical AS-IS reference process.
2. The actual follow-up scheduling practices of Vaishnavi Realty are unknown.
3. Actual communication channels have not been confirmed.
4. Existing reminder and escalation mechanisms have not been established.
5. The proposed status transitions require validation.
6. Actual responsibility for reassignment and escalation remains unconfirmed.
7. The diagram assumes customer interactions may generate subsequent follow-up activities.
8. The workflow does not establish that automated reminders or notifications currently exist.
9. The diagram does not establish that all follow-up activities are currently recorded in a centralized system.
10. Mermaid syntax is used for visual representation and is not formal BPMN 2.0 XML.

## 12. Related Documents

| Document ID | Document Name | Relationship |
|---|---|---|
| PC-PI-002 | Business Problem Analysis and Statement | Establishes potential business problems. |
| PC-PI-003 | Business Objectives and Success Measures | Defines objectives and KPIs. |
| PC-PI-004 | Stakeholder Identification and Analysis | Identifies proposed process participants. |
| PC-PI-005 | Project Scope Statement | Defines process capabilities within project scope. |
| PC-BAP-005 | Requirements Management Plan | Establishes requirements governance and traceability. |
| PC-PA-001 | Business Process Inventory and Analysis Framework | Establishes process hierarchy. |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment | Defines process boundaries and handoffs. |
| PC-PA-003 | Detailed AS-IS Enquiry Management Process Analysis | Documents upstream enquiry activities. |
| PC-PA-005 | Detailed AS-IS Lead and Opportunity Management Process Analysis | Documents lead and opportunity activities. |
| PC-PA-006 | AS-IS Lead and Opportunity Management Process Diagram | Visualizes the related lead and opportunity workflow. |
| PC-PA-007 | Detailed AS-IS Process Analysis – Follow-up Management | Provides detailed analysis supporting this diagram. |

## 13. Conclusion

This diagram provides a visual representation of the proposed Follow-up Management workflow, from identifying a customer interaction requirement through scheduling, execution, outcome recording, monitoring, and closure.

It highlights the major decision points, exceptions, and business process handoffs that must be considered when evaluating the current-state reference model.

The diagram provides a foundation for identifying process gaps and developing a future-state Follow-up Management workflow.

All activities, roles, and decisions remain subject to stakeholder validation. No actual operational verification or client approval is claimed.

---

**End of Document**

**Document ID:** PC-PA-008  
**Version:** 1.0  
**Prepared By:** Rushikesh Gaikwad – Business Analyst  
**Project:** PropConnect – Real Estate Consultancy Operations Management Platform
# AS-IS Agent Assignment and Coordination – Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | AS-IS Agent Assignment and Coordination Process Diagram |
| Document ID | PC-PA-012 |
| Version | 1.0 |
| Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Process Group | PG-006 – Agent Assignment and Coordination |
| Process IDs | PR-021 to PR-024 |
| Reference Analysis | PC-PA-011 |
| Classification | Simulated Portfolio Case Study |

---

## 1. Purpose

The purpose of this document is to visually represent the proposed AS-IS Agent Assignment and Coordination process.

The diagram translates the detailed analysis documented in PC-PA-011 into a structured workflow covering agent identification, availability assessment, assignment request processing, agent selection, ownership recording, activity coordination, monitoring, reassignment, and closure.

The diagram is intended to:

- Illustrate the sequence of assignment activities.
- Identify key assignment decision points.
- Represent agent availability and workload considerations.
- Show assignment ownership and communication.
- Represent reassignment and handover scenarios.
- Identify dependencies on related business processes.
- Provide a foundation for subsequent gap analysis and future-state design.

**Evidence classification:** This is a hypothetical AS-IS reference model developed for the PropConnect simulated portfolio case study. It is not an observed or stakeholder-validated representation of Vaishnavi Realty's actual operations.

## 2. Process Scope

| Attribute | Details |
|---|---|
| Process Start | A new assignment requirement is identified or an existing assignment requires review. |
| Process End | Work is assigned, transferred, completed, cancelled, or retained for further management action. |
| Primary Actor | Sales Manager |
| Supporting Actors | Real Estate Agent, Operations Coordinator |
| Upstream Processes | Enquiry Management, Lead and Opportunity Management, Customer Management |
| Downstream Processes | Follow-up Management, Property Search and Matching, Site Visit Management, Negotiation Management |
| Reference Document | PC-PA-011 |

## 3. Process Participants

| Participant | Responsibility |
|---|---|
| Sales Manager | Reviews assignment requests, selects agents, monitors workload, and oversees reassignment. |
| Real Estate Agent | Handles assigned responsibilities and communicates availability or assignment issues. |
| Operations Coordinator | Supports assignment administration and coordination where applicable. |
| Enquiry Management | Provides newly registered enquiries requiring ownership. |
| Lead and Opportunity Management | Provides qualified leads and opportunities requiring ownership. |
| Customer Management | Provides relevant customer information. |
| Related Operational Processes | Consume assignment ownership information. |

## 4. Diagram Conventions

The diagram uses Mermaid flowchart syntax with BPMN-inspired conventions.

| Visual Element | Meaning |
|---|---|
| Rounded rectangle | Start or end event |
| Rectangle | Process activity |
| Diamond | Decision gateway |
| Cylinder | Data store |
| Arrow | Sequence flow |
| Subgraph | Functional responsibility area |

**Modeling limitation:** This is a BPMN-inspired Mermaid flowchart, not a standards-compliant BPMN 2.0 XML model. Formal BPMN message flows, data associations, and executable process definitions are not fully represented.

## 5. AS-IS Agent Assignment and Coordination Process Flow

### 5.1 End-to-End Workflow

```mermaid
flowchart TD

    A([Start: Assignment Requirement Identified])

    A --> B[Receive Assignment Request]

    B --> C[Identify Assignment Type]

    C --> D[Retrieve Related Business Information]

    D --> E[(Business Activity Records)]

    E --> F[Review Customer and Activity Context]

    F --> G[Review Agent Information]

    G --> H[(Agent Information Repository)]

    H --> I[Review Agent Availability]

    I --> J[Review Current Agent Workload]

    J --> K{Is an Eligible Agent Available?}

    K -- No --> L[Retain Request as Pending Assignment]

    L --> M[Notify Sales Manager of Assignment Constraint]

    M --> N{Can Availability Be Resolved?}

    N -- No --> O[Escalate or Defer Assignment]

    O --> P([End: Assignment Pending Management Action])

    N -- Yes --> Q[Identify Available Agent]

    K -- Yes --> Q

    Q --> R[Evaluate Assignment Suitability]

    R --> S{Does Agent Meet Assignment Criteria?}

    S -- No --> T[Review Alternative Agent]

    T --> U{Alternative Agent Available?}

    U -- Yes --> Q

    U -- No --> L

    S -- Yes --> V[Select Responsible Agent]

    V --> W[Record Assignment Details]

    W --> X[(Assignment Records)]

    X --> Y[Communicate Assignment to Agent]

    Y --> Z{Does Agent Accept Responsibility?}

    Z -- No --> AA[Review Assignment Concern]

    AA --> AB{Is Reassignment Required?}

    AB -- Yes --> AC[Initiate Reassignment Review]

    AB -- No --> AD[Clarify Assignment Expectations]

    AD --> Y

    AC --> AE[Identify Replacement Agent]

    AE --> AF{Replacement Agent Available?}

    AF -- No --> L

    AF -- Yes --> AG[Transfer Assignment Context]

    AG --> AH[Update Assignment Ownership]

    AH --> AI[(Assignment History)]

    AI --> Y

    Z -- Yes --> AJ[Agent Begins Assigned Activity]

    AJ --> AK[Update Activity Progress]

    AK --> AL[Monitor Assignment Status]

    AL --> AM{Is Assignment Progress Acceptable?}

    AM -- Yes --> AN{Is Assigned Responsibility Completed?}

    AN -- No --> AK

    AN -- Yes --> AO[Update Assignment Completion Status]

    AO --> AP[(Assignment Records)]

    AP --> AQ([End: Assignment Completed])

    AM -- No --> AR[Identify Delay or Assignment Issue]

    AR --> AS[Review Agent Workload and Availability]

    AS --> AT{Is Reassignment Required?}

    AT -- Yes --> AC

    AT -- No --> AU[Agree Corrective Action with Agent]

    AU --> AK
```

## 6. Workflow Explanation

| Stage | Activity | Expected Outcome |
|---|---|---|
| 1 | Assignment requirement identified | Work requiring ownership is recognized. |
| 2 | Assignment request received | Assignment request is available for review. |
| 3 | Business context retrieved | Relevant customer and activity information is available. |
| 4 | Agent information reviewed | Potential agents are identified. |
| 5 | Availability and workload reviewed | Assignment capacity is assessed. |
| 6 | Assignment suitability evaluated | Appropriate agent is identified. |
| 7 | Assignment ownership recorded | Assignment is associated with the selected agent. |
| 8 | Agent notified | Responsibility is communicated. |
| 9 | Agent acknowledgement reviewed | Assignment acceptance or concern is identified. |
| 10 | Assigned activity handled | Agent performs the required operational activity. |
| 11 | Progress monitored | Assignment status is reviewed. |
| 12 | Assignment issue assessed | Delays or workload concerns are identified. |
| 13 | Reassignment performed where required | Ownership is transferred to a replacement agent. |
| 14 | Assignment completed or retained | Assignment reaches an appropriate outcome. |

## 7. Decision Gateway Register

| Gateway ID | Decision | Positive Path | Alternative Path |
|---|---|---|---|
| AGT-DIAG-DEC-001 | Is an eligible agent available? | Evaluate assignment suitability. | Retain request pending and escalate or defer. |
| AGT-DIAG-DEC-002 | Can agent availability be resolved? | Identify an available agent. | Escalate or defer assignment. |
| AGT-DIAG-DEC-003 | Does the agent meet assignment criteria? | Select responsible agent. | Review an alternative agent. |
| AGT-DIAG-DEC-004 | Is an alternative agent available? | Evaluate alternative agent. | Retain assignment pending. |
| AGT-DIAG-DEC-005 | Does the agent accept responsibility? | Begin assigned activity. | Review assignment concern. |
| AGT-DIAG-DEC-006 | Is reassignment required following an assignment concern? | Initiate reassignment review. | Clarify assignment expectations. |
| AGT-DIAG-DEC-007 | Is a replacement agent available? | Transfer assignment context and ownership. | Retain assignment pending. |
| AGT-DIAG-DEC-008 | Is assignment progress acceptable? | Continue normal progress monitoring. | Review delay or assignment issue. |
| AGT-DIAG-DEC-009 | Is the assigned responsibility completed? | Update completion status. | Continue assigned activity. |
| AGT-DIAG-DEC-010 | Is reassignment required following progress review? | Initiate reassignment. | Agree corrective action with the current agent. |

## 8. Reassignment and Ownership Transfer Flow

The following focused workflow provides additional detail on the reassignment process.

```mermaid
flowchart TD

    A([Start: Reassignment Trigger])

    A --> B[Identify Current Assignment]

    B --> C[Review Reassignment Reason]

    C --> D[Review Existing Agent Responsibilities]

    D --> E[Review Customer and Activity Context]

    E --> F{Is Reassignment Authorized?}

    F -- No --> G[Retain Existing Assignment]

    G --> H[Communicate Decision]

    H --> I([End: Existing Ownership Retained])

    F -- Yes --> J[Identify Replacement Agent]

    J --> K[Assess Replacement Agent Availability]

    K --> L{Replacement Agent Suitable?}

    L -- No --> M[Review Alternative Agent]

    M --> J

    L -- Yes --> N[Transfer Relevant Customer and Activity Information]

    N --> O[Update Assignment Ownership]

    O --> P[Preserve Previous Assignment History]

    P --> Q[Notify Previous and New Agent]

    Q --> R[Confirm Responsibility Transfer]

    R --> S([End: Ownership Transferred])
```

## 9. Process Handoff Register

| Handoff ID | Source Process | Receiving Process | Information Transferred |
|---|---|---|---|
| AGT-DIAG-HO-001 | Enquiry Management | Agent Assignment | Enquiry reference, customer reference, enquiry details. |
| AGT-DIAG-HO-002 | Lead and Opportunity Management | Agent Assignment | Lead reference, opportunity information, customer requirements. |
| AGT-DIAG-HO-003 | Customer Management | Agent Assignment | Customer profile and relevant contact information. |
| AGT-DIAG-HO-004 | Agent Assignment | Enquiry Management | Assigned agent reference and ownership status. |
| AGT-DIAG-HO-005 | Agent Assignment | Lead and Opportunity Management | Lead ownership and assignment information. |
| AGT-DIAG-HO-006 | Agent Assignment | Follow-up Management | Responsible agent and activity ownership. |
| AGT-DIAG-HO-007 | Agent Assignment | Site Visit Management | Assigned agent and coordination responsibility. |
| AGT-DIAG-HO-008 | Agent Assignment | Management Reporting | Assignment, workload, and ownership history. |
| AGT-DIAG-HO-009 | Agent Assignment | Negotiation Management | Responsible agent and relevant assignment context. |

## 10. Exception and Alternative Flow Register

| Exception ID | Scenario | Potential Handling |
|---|---|---|
| AGT-DIAG-EX-001 | No eligible agent is available. | Retain assignment pending and escalate. |
| AGT-DIAG-EX-002 | Agent availability information is outdated. | Verify availability before selection. |
| AGT-DIAG-EX-003 | No suitable agent meets assignment criteria. | Review alternative agents or defer assignment. |
| AGT-DIAG-EX-004 | Agent does not accept assignment responsibility. | Review concern and determine whether reassignment is required. |
| AGT-DIAG-EX-005 | Agent becomes unavailable after assignment. | Review outstanding activities and initiate reassignment where appropriate. |
| AGT-DIAG-EX-006 | Replacement agent is unavailable. | Retain pending assignment and escalate. |
| AGT-DIAG-EX-007 | Assignment progress is delayed. | Review workload and determine corrective action. |
| AGT-DIAG-EX-008 | Reassignment is not authorized. | Retain current ownership and communicate the decision. |
| AGT-DIAG-EX-009 | Customer or activity context is incomplete during transfer. | Complete the information handover before responsibility transfer. |
| AGT-DIAG-EX-010 | Assignment ownership is not updated after transfer. | Correct the assignment record and preserve history. |
| AGT-DIAG-EX-011 | Multiple agents participate in the same activity. | Clarify primary ownership and supporting responsibilities. |
| AGT-DIAG-EX-012 | Assignment is no longer required. | Close or cancel the assignment with an appropriate reason. |

## 11. Potential Process Improvement Areas

| Improvement ID | Improvement Opportunity | Expected Benefit |
|---|---|---|
| AGT-DIAG-IMP-001 | Centralized agent profile management | Better availability of agent information. |
| AGT-DIAG-IMP-002 | Standardized assignment criteria | More consistent assignment decisions. |
| AGT-DIAG-IMP-003 | Assignment ownership tracking | Clear accountability. |
| AGT-DIAG-IMP-004 | Workload visibility | Better distribution of responsibilities. |
| AGT-DIAG-IMP-005 | Assignment notification mechanism | Improved communication. |
| AGT-DIAG-IMP-006 | Reassignment approval and handover controls | Better operational continuity. |
| AGT-DIAG-IMP-007 | Assignment history maintenance | Improved traceability. |
| AGT-DIAG-IMP-008 | Unassigned work monitoring | Reduced risk of unattended activities. |
| AGT-DIAG-IMP-009 | Assignment progress reporting | Better management oversight. |
| AGT-DIAG-IMP-010 | Role-based assignment permissions | Improved governance. |

## 12. Diagram Review Checklist

| Review ID | Validation Check | Status |
|---|---|---|
| AGT-REV-001 | Assignment request initiation is represented. | Pending |
| AGT-REV-002 | Relevant business context retrieval is represented. | Pending |
| AGT-REV-003 | Agent information and availability review is represented. | Pending |
| AGT-REV-004 | Workload assessment is represented. | Pending |
| AGT-REV-005 | Assignment suitability evaluation is represented. | Pending |
| AGT-REV-006 | Assignment ownership recording is represented. | Pending |
| AGT-REV-007 | Agent communication and acknowledgement are represented. | Pending |
| AGT-REV-008 | Agent activity monitoring is represented. | Pending |
| AGT-REV-009 | Assignment issue handling is represented. | Pending |
| AGT-REV-010 | Reassignment and ownership transfer are represented. | Pending |
| AGT-REV-011 | Assignment completion is represented. | Pending |
| AGT-REV-012 | Related process handoffs are represented. | Pending |
| AGT-REV-013 | Exception paths are represented. | Pending |
| AGT-REV-014 | Stakeholder validation has been completed. | Pending |

## 13. Assumptions and Limitations

1. The diagram represents a hypothetical AS-IS reference model.
2. Actual agent assignment practices have not been verified.
3. The Sales Manager is treated as the proposed assignment decision owner.
4. Agent availability and workload information are assumed to influence assignment decisions.
5. Formal agent acknowledgement is included as a proposed process consideration and is not a confirmed current practice.
6. Actual assignment communication channels are unknown.
7. Reassignment authorization rules remain unconfirmed.
8. The diagram does not assume automated agent allocation.
9. Assignment status values are proposed analytical constructs.
10. Workload calculations and assignment performance baselines remain undefined.
11. The diagram does not establish the actual organizational hierarchy.
12. Mermaid syntax is used for visualization; the document is not a formal BPMN 2.0 model.

## 14. Related Documents

| Document ID | Document Name | Relationship |
|---|---|---|
| PC-PI-002 | Business Problem Analysis and Statement | Establishes potential operational problems. |
| PC-PI-003 | Business Objectives and Success Measures | Defines agent coordination objectives. |
| PC-PI-004 | Stakeholder Identification and Analysis | Identifies proposed assignment participants. |
| PC-PI-005 | Project Scope Statement | Establishes agent management scope. |
| PC-PA-001 | Business Process Inventory and Analysis Framework | Establishes the process hierarchy. |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment | Establishes process boundaries and dependencies. |
| PC-PA-003 | AS-IS Enquiry Management Process Analysis | Defines enquiry ownership requirements. |
| PC-PA-005 | AS-IS Lead and Opportunity Management Process Analysis | Defines lead ownership requirements. |
| PC-PA-007 | AS-IS Follow-up Management Process Analysis | Defines follow-up ownership requirements. |
| PC-PA-009 | AS-IS Customer Management Process Analysis | Defines customer information dependencies. |
| PC-PA-011 | AS-IS Agent Assignment and Coordination Process Analysis | Provides the detailed analysis supporting this diagram. |

## 15. Conclusion

This diagram presents the proposed Agent Assignment and Coordination workflow, covering assignment initiation, agent availability assessment, agent selection, ownership recording, communication, activity monitoring, reassignment, and closure.

It identifies key decision points and exception scenarios that need to be considered when assessing the assignment and coordination activities within the simulated business environment.

The diagram provides a foundation for subsequent AS-IS validation, gap analysis, future-state workflow design, and requirements development.

All process activities, decision rules, roles, and handoffs remain subject to stakeholder validation. No actual operational verification or client approval is claimed.

---

**End of Document**

**Document ID:** PC-PA-012  
**Version:** 1.0  
**Prepared By:** Rushikesh Gaikwad – Business Analyst  
**Project:** PropConnect – Real Estate Consultancy Operations Management Platform
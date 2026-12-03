# AS-IS Site Visit Management – BPMN Process Diagram

## 1. Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-020 |
| Document Name | AS-IS Site Visit Management – BPMN Process Diagram |
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Business Location | Kharadi, Pune, Maharashtra, India |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.1 |
| Document Status | Draft – For Analysis and Validation |
| Document Classification | Business Analysis – Process Modelling |
| Process Group | PG-009 – Site Visit Management |
| Related Process IDs | PR-033, PR-034, PR-035, PR-036 |
| Related Analysis Document | PC-PA-019 – AS-IS Site Visit Management Process Analysis |
| Created Date | 01 December 2026 |
| Approval Status | Pending |

### Version History

| Version | Date | Author | Description |
|---|---|---|---|
| 1.0 | 01 December 2026 | Rushikesh Gaikwad | Initial AS-IS process diagram |
| 1.1 | 01 December 2026 | Rushikesh Gaikwad | Revised Mermaid flowchart syntax, simplified workflow connections and corrected diagram logic |

---

## 2. Purpose of the Document

This document presents the proposed AS-IS process flow for Site Visit Management within the simulated Vaishnavi Realty business scenario.

The diagram illustrates how a site visit may be initiated, registered, coordinated, scheduled, confirmed, executed and closed.

It also represents the potential interactions between customers, real estate agents, property owners or representatives, operations coordinators and sales management.

The purpose is to:

- Establish a visual representation of the proposed current-state process.
- Identify key activities, responsibilities and decision points.
- Illustrate information handoffs between participants.
- Identify possible process exceptions and coordination challenges.
- Establish a baseline for subsequent To-Be process design and gap analysis.

**Important:** This is a simulated portfolio case study. The workflow is a hypothetical AS-IS reference model developed for analysis purposes. It has not been confirmed through actual stakeholder interviews, operational observations or client approval.

---

## 3. Process Overview

| Attribute | Description |
|---|---|
| Process Group | PG-009 – Site Visit Management |
| Process Name | Site Visit Management |
| Process IDs | PR-033 to PR-036 |
| Process Owner | Proposed: Sales Manager |
| Primary Participants | Real Estate Agent, Customer, Property Owner/Representative, Operations Coordinator |
| Process Trigger | Customer expresses interest in visiting a property |
| Process Input | Customer requirement, property information, availability information and visit request |
| Process Output | Completed site visit record, attendance information, customer feedback and next-action decision |
| Upstream Process | Property Search and Matching |
| Downstream Processes | Negotiation Management, Follow-up Management and Property Search and Matching |

### 3.1 Related Processes

| Process ID | Process Name |
|---|---|
| PR-033 | Site Visit Request Initiation and Registration |
| PR-034 | Site Visit Scheduling and Coordination |
| PR-035 | Site Visit Execution and Attendance Management |
| PR-036 | Site Visit Outcome and Follow-up Management |

---

## 4. Process Participants and Responsibilities

| Participant | Responsibility |
|---|---|
| Customer – Buyer/Tenant | Initiates or accepts a site visit request, confirms availability, attends the visit and provides feedback |
| Real Estate Agent | Coordinates the visit, communicates with participants, conducts the visit and records outcomes |
| Property Owner/Representative | Confirms property access and supports visit arrangements |
| Operations Coordinator | Registers visit requests, maintains schedules, sends confirmations and monitors pending visits |
| Sales Manager | Handles escalations, resolves coordination issues and supports reassignment where necessary |
| Property Record | Provides property information and availability details |
| Customer Record | Provides customer contact and requirement information |
| Site Visit Record | Maintains visit schedule, status, attendance and outcome information |

---

## 5. AS-IS Process Flow Diagram

The following Mermaid flowchart represents the proposed end-to-end site visit management workflow.

```mermaid
flowchart TD

    subgraph CUSTOMER["CUSTOMER - BUYER / TENANT"]
        C01([Site visit required])
        C02[Submit site visit request]
        C03[Provide preferred date and time]
        C04{Schedule acceptable?}
        C05[Confirm availability]
        C06[Request reschedule]
        C07[Attend scheduled site visit]
        C08[Provide visit feedback]
        C09{Interested in property?}
        C10[Request additional information]
        C11[Decline property]
    end

    subgraph AGENT["REAL ESTATE AGENT"]
        A01[Receive site visit request]
        A02[Review customer and property details]
        A03[Check customer availability]
        A04[Coordinate with property owner]
        A05[Propose visit schedule]
        A06[Share schedule with customer]
        A07[Confirm visit arrangements]
        A08[Prepare for site visit]
        A09[Conduct site visit]
        A10[Record attendance and visit outcome]
        A11[Review customer feedback]
        A12{Determine next action}
        A13[Initiate negotiation]
        A14[Schedule follow-up]
        A15[Search for alternative properties]
        A16[Record customer decision]
        A17([Close site visit activity])
    end

    subgraph OWNER["PROPERTY OWNER / REPRESENTATIVE"]
        O01[Receive property access request]
        O02{Access available?}
        O03[Confirm property access]
        O04[Suggest alternative availability]
        O05[Provide property access]
    end

    subgraph OPERATIONS["OPERATIONS COORDINATOR"]
        OP01[Register site visit request]
        OP02[Check scheduling conflicts]
        OP03[Record confirmed schedule]
        OP04[Send visit confirmation]
        OP05[Send visit reminder]
        OP06[Update schedule changes]
        OP07[Monitor pending site visits]
        OP08[Maintain site visit records]
    end

    subgraph MANAGER["SALES MANAGER"]
        M01[Review scheduling or coordination issue]
        M02{Intervention required?}
        M03[Resolve issue or reassign responsibility]
        M04[Communicate decision]
    end

    subgraph RECORDS["PROPERTY AND SITE VISIT RECORDS"]
        R01[(Customer record)]
        R02[(Property record)]
        R03[(Site visit record)]
        R04[(Visit history and feedback)]
    end

    subgraph DOWNSTREAM["DOWNSTREAM BUSINESS PROCESSES"]
        D01[Negotiation Management]
        D02[Follow-up Management]
        D03[Property Search and Matching]
    end

    %% REQUEST INITIATION AND REGISTRATION
    C01 --> C02
    C02 --> A01
    A01 --> OP01
    OP01 --> R03
    OP01 --> A02
    A02 --> R01
    A02 --> R02
    A02 --> A03

    %% AVAILABILITY AND SCHEDULING
    A03 --> C03
    C03 --> A04
    A04 --> O01
    O01 --> O02

    O02 -- Yes --> O03
    O02 -- No --> O04
    O04 --> A05
    O03 --> A05

    A05 --> A06
    A06 --> C04

    C04 -- Yes --> C05
    C05 --> A07
    A07 --> OP03
    OP03 --> R03
    OP03 --> OP04
    OP04 --> OP05
    OP05 --> A08

    C04 -- No --> C06
    C06 --> OP06
    OP06 --> OP02
    OP02 --> A05

    %% PROPERTY ACCESS AND VISIT PREPARATION
    O03 --> O05
    O05 --> A08

    %% PRE-VISIT MONITORING
    OP05 --> OP07
    OP07 --> A08

    %% SITE VISIT EXECUTION
    A08 --> A09
    A09 --> O05
    O05 --> C07
    C07 --> A10
    A10 --> R03
    A10 --> C08
    C08 --> A11
    A11 --> R04
    A11 --> C09

    %% CUSTOMER FEEDBACK AND NEXT ACTION
    C09 -- Yes --> C10
    C10 --> A12

    C09 -- No --> C11
    C11 --> A12

    A12 -- Negotiation --> A13
    A12 -- Follow-up --> A14
    A12 -- Alternative property --> A15
    A12 -- No further action --> A16

    %% DOWNSTREAM HANDOFFS
    A13 --> D01
    A14 --> D02
    A15 --> D03

    D01 --> A16
    D02 --> A16
    D03 --> A16

    %% RECORD COMPLETION
    A16 --> OP08
    OP08 --> R03
    OP08 --> R04
    OP08 --> A17

    %% EXCEPTION AND ESCALATION
    OP02 --> M01
    A04 --> M01
    M01 --> M02

    M02 -- Yes --> M03
    M03 --> M04
    M04 --> A05

    M02 -- No --> A05

    %% OPTIONAL MONITORING AND RECORD UPDATES
    OP07 --> M01
    M03 --> OP08

    %% STYLING
    classDef customer fill:#E3F2FD,stroke:#1565C0,color:#000
    classDef agent fill:#E8F5E9,stroke:#2E7D32,color:#000
    classDef owner fill:#FFF3E0,stroke:#EF6C00,color:#000
    classDef operations fill:#F3E5F5,stroke:#7B1FA2,color:#000
    classDef manager fill:#FCE4EC,stroke:#C2185B,color:#000
    classDef records fill:#ECEFF1,stroke:#455A64,color:#000
    classDef downstream fill:#FFFDE7,stroke:#F9A825,color:#000

    class C01,C02,C03,C04,C05,C06,C07,C08,C09,C10,C11 customer
    class A01,A02,A03,A04,A05,A06,A07,A08,A09,A10,A11,A12,A13,A14,A15,A16,A17 agent
    class O01,O02,O03,O04,O05 owner
    class OP01,OP02,OP03,OP04,OP05,OP06,OP07,OP08 operations
    class M01,M02,M03,M04 manager
    class R01,R02,R03,R04 records
    class D01,D02,D03 downstream
```

---

## 6. Process Stage Description

| Stage | Activity | Responsible Participant | Expected Result |
|---|---|---|---|
| 1 | Customer expresses interest in visiting a property | Customer | Site visit request initiated |
| 2 | Receive and register request | Agent / Operations Coordinator | Visit request recorded |
| 3 | Review customer and property details | Real Estate Agent | Required information identified |
| 4 | Check customer and property owner availability | Agent / Property Owner | Potential visit availability established |
| 5 | Propose and confirm schedule | Agent / Customer | Visit schedule agreed |
| 6 | Record schedule and send confirmation | Operations Coordinator | Confirmed visit details maintained |
| 7 | Send visit reminder and monitor schedule | Operations Coordinator | Customer and agent informed |
| 8 | Prepare for visit | Real Estate Agent | Visit readiness established |
| 9 | Conduct site visit | Agent / Customer / Property Representative | Property visit completed |
| 10 | Record attendance and feedback | Real Estate Agent | Visit outcome documented |
| 11 | Determine customer interest and next action | Real Estate Agent | Follow-up, negotiation, alternative search or closure identified |
| 12 | Update visit records | Operations Coordinator | Visit history maintained |
| 13 | Close visit activity | Real Estate Agent | Site visit activity resolved |

---

## 7. Decision Gateway Register

| Gateway ID | Decision Point | Possible Outcomes | Business Significance |
|---|---|---|---|
| SVM-DEC-001 | Is property access available? | Yes / No | Determines whether proposed schedule can proceed |
| SVM-DEC-002 | Is the proposed schedule acceptable to the customer? | Yes / No | Determines confirmation or rescheduling |
| SVM-DEC-003 | Is customer availability confirmed? | Yes / No | Supports schedule coordination |
| SVM-DEC-004 | Is the visit ready to proceed? | Yes / No | Supports pre-visit readiness |
| SVM-DEC-005 | Did the customer attend the visit? | Attended / Not attended | Determines attendance outcome |
| SVM-DEC-006 | Is the customer interested in the property? | Yes / No | Determines post-visit action |
| SVM-DEC-007 | Is additional information required? | Yes / No | Determines follow-up requirement |
| SVM-DEC-008 | Is negotiation appropriate? | Yes / No | Initiates negotiation handoff where applicable |
| SVM-DEC-009 | Is another property required? | Yes / No | Initiates alternative property matching |
| SVM-DEC-010 | Is management intervention required? | Yes / No | Supports escalation and resolution |

*Note: The gateway register identifies business decision points. The Mermaid diagram presents a simplified operational representation and does not model every possible exception as a separate gateway.*

---

## 8. Process Handoff Register

| Handoff ID | From Process / Participant | To Process / Participant | Information Transferred |
|---|---|---|---|
| SVM-HO-001 | Property Search and Matching | Site Visit Management | Customer requirement, selected property and interest |
| SVM-HO-002 | Customer | Real Estate Agent | Visit request and preferred schedule |
| SVM-HO-003 | Real Estate Agent | Operations Coordinator | Visit registration and scheduling details |
| SVM-HO-004 | Real Estate Agent | Property Owner/Representative | Property access request and proposed schedule |
| SVM-HO-005 | Operations Coordinator | Customer | Confirmed schedule and visit reminder |
| SVM-HO-006 | Site Visit Management | Negotiation Management | Customer interest and negotiation requirement |
| SVM-HO-007 | Site Visit Management | Follow-up Management | Customer feedback and follow-up action |
| SVM-HO-008 | Site Visit Management | Property Search and Matching | Requirement for alternative properties |

---

## 9. Exception and Alternative Scenario Register

| Exception ID | Scenario | Potential Handling |
|---|---|---|
| SVM-EX-001 | Customer does not provide sufficient visit information | Agent requests clarification |
| SVM-EX-002 | Property is unavailable for the requested schedule | Alternative date or time proposed |
| SVM-EX-003 | Property owner does not confirm access | Pending status or escalation |
| SVM-EX-004 | Customer rejects the proposed schedule | Rescheduling initiated |
| SVM-EX-005 | Agent becomes unavailable | Reassignment may be considered |
| SVM-EX-006 | Customer cancels the visit | Cancellation recorded |
| SVM-EX-007 | Property becomes unavailable before the visit | Customer informed and alternatives considered |
| SVM-EX-008 | Customer does not attend | No-show outcome recorded |
| SVM-EX-009 | Agent cannot attend | Rescheduling or reassignment considered |
| SVM-EX-010 | Property access is delayed | Visit schedule reviewed |
| SVM-EX-011 | Customer requests another property | Alternative property search initiated |
| SVM-EX-012 | Customer requires additional information | Follow-up activity initiated |
| SVM-EX-013 | Customer is interested in the property | Negotiation handoff considered |
| SVM-EX-014 | Customer is not interested | Feedback recorded and alternative search or closure considered |
| SVM-EX-015 | Scheduling conflict occurs | Operations Coordinator reviews and coordinates resolution |
| SVM-EX-016 | Visit outcome is not recorded | Pending record identified for completion |

---

## 10. Potential Process Observations and Improvement Areas

The following observations are analytical hypotheses, not verified findings from actual business operations.

| Observation ID | Potential Observation | Possible Business Impact | Improvement Opportunity |
|---|---|---|---|
| SVM-OBS-001 | Visit requests may be received through multiple communication channels | Incomplete or inconsistent records | Centralized visit registration |
| SVM-OBS-002 | Customer and property availability may require repeated coordination | Scheduling delays | Centralized availability management |
| SVM-OBS-003 | Visit confirmation may depend on manual communication | Missed or delayed confirmations | Automated notifications |
| SVM-OBS-004 | Visit reminders may not follow a standardized schedule | Increased no-show risk | Configurable reminders |
| SVM-OBS-005 | Schedule changes may not be consistently recorded | Conflicting schedules | Centralized schedule updates |
| SVM-OBS-006 | Visit attendance may not be systematically tracked | Incomplete operational visibility | Structured attendance tracking |
| SVM-OBS-007 | Customer feedback may be captured in unstructured formats | Difficult follow-up and reporting | Standardized feedback capture |
| SVM-OBS-008 | Post-visit actions may not be consistently assigned | Delayed customer engagement | Action ownership and due dates |
| SVM-OBS-009 | Management may have limited visibility into pending visits | Coordination challenges | Site visit monitoring dashboard |
| SVM-OBS-010 | Visit history may be distributed across different records | Incomplete customer interaction history | Centralized visit history |

---

## 11. Process Controls and Information Requirements

| Control ID | Control Description | Expected Purpose |
|---|---|---|
| SVM-CTRL-001 | Mandatory customer identification | Ensure visit is linked to a valid customer |
| SVM-CTRL-002 | Mandatory property identification | Ensure visit relates to a valid property |
| SVM-CTRL-003 | Schedule validation | Reduce scheduling conflicts |
| SVM-CTRL-004 | Property access confirmation | Ensure access arrangements are established |
| SVM-CTRL-005 | Visit status maintenance | Maintain accurate process visibility |
| SVM-CTRL-006 | Attendance recording | Capture visit completion status |
| SVM-CTRL-007 | Outcome recording | Maintain customer feedback and interest |
| SVM-CTRL-008 | Follow-up ownership | Ensure post-visit actions have responsibility |
| SVM-CTRL-009 | Schedule change history | Maintain visibility of rescheduling |
| SVM-CTRL-010 | Role-based record access | Protect business and customer information |

### Key Information Elements

- Site Visit ID
- Customer ID
- Property ID
- Assigned Agent ID
- Visit Date
- Visit Start Time
- Visit End Time
- Customer Availability
- Property Access Confirmation
- Property Representative Details
- Visit Status
- Attendance Status
- Cancellation Reason
- Rescheduling Reason
- Customer Feedback
- Interest Outcome
- Next Action
- Follow-up Due Date
- Created By
- Last Updated By
- Created Date and Time
- Updated Date and Time

---

## 12. Potential Performance Measures

The following measures are proposed for evaluating site visit process performance. Baselines and targets must be established through actual business data or stakeholder validation.

| KPI ID | KPI Name | Measurement Approach |
|---|---|---|
| SVM-KPI-001 | Site Visit Request Registration Rate | Registered site visit requests / Total site visit requests × 100 |
| SVM-KPI-002 | Schedule Confirmation Rate | Confirmed site visits / Total site visit requests × 100 |
| SVM-KPI-003 | Site Visit Completion Rate | Completed site visits / Confirmed site visits × 100 |
| SVM-KPI-004 | Site Visit Cancellation Rate | Cancelled site visits / Confirmed site visits × 100 |
| SVM-KPI-005 | Customer No-Show Rate | Customer no-shows / Confirmed site visits × 100 |
| SVM-KPI-006 | Rescheduling Rate | Rescheduled visits / Total scheduled visits × 100 |
| SVM-KPI-007 | Visit Outcome Recording Rate | Visits with recorded outcomes / Completed visits × 100 |
| SVM-KPI-008 | Post-Visit Follow-up Initiation Rate | Visits with required follow-up initiated / Visits requiring follow-up × 100 |
| SVM-KPI-009 | Property Access Confirmation Rate | Visits with confirmed property access / Visits requiring property access × 100 |
| SVM-KPI-010 | Average Scheduling Lead Time | Average time between request registration and confirmed visit |
| SVM-KPI-011 | Customer Interest Conversion Rate | Visits resulting in recorded property interest / Completed visits × 100 |
| SVM-KPI-012 | Pending Visit Record Rate | Pending visit records / Total active visit records × 100 |

---

## 13. Assumptions and Validation Considerations

The diagram is based on the following working assumptions:

1. Site visits are generally initiated after a customer expresses interest in a property.
2. A real estate agent coordinates customer and property availability.
3. An operations coordinator may support visit registration and scheduling.
4. Property owners or their representatives may be required to confirm access.
5. Site visit outcomes should be recorded for subsequent business activities.
6. A completed visit may lead to negotiation, follow-up, alternative property search or closure.
7. Management intervention may be required for scheduling or coordination issues.

These assumptions require validation.

### 13.1 Items Requiring Stakeholder Validation

- Actual channels through which visit requests are received.
- Whether site visit scheduling is managed by agents or a dedicated coordinator.
- Whether property owner confirmation is mandatory.
- Whether visit reminders are currently sent.
- How cancellations and no-shows are recorded.
- Whether attendance is formally tracked.
- How customer feedback is documented.
- How post-visit actions are assigned and monitored.
- Whether management escalation is part of the existing process.
- Whether multiple visits for the same customer and property are supported.

---

## 14. Diagram Modelling Standards and Limitations

The diagram uses Mermaid flowchart syntax with subgraphs to represent participant responsibilities.

It is a BPMN-inspired process representation intended for portfolio analysis and process communication.

It is not a formal BPMN 2.0 XML model.

The diagram uses:

| Visual Element | Meaning |
|---|---|
| Rounded rectangle | Start or end event |
| Rectangle | Process activity |
| Diamond | Business decision |
| Cylinder | Business information record |
| Subgraph | Participant or responsibility group |
| Arrow | Process sequence or information handoff |

The diagram simplifies certain exception paths to maintain readability. A formal BPMN 2.0 model may require additional event types, message flows, boundary events and explicit gateway semantics.

---

## 15. Review and Validation Checklist

| Review Item | Status |
|---|---|
| Process scope identified | Drafted |
| Process participants identified | Drafted |
| Start and end conditions identified | Drafted |
| Main workflow represented | Drafted |
| Decision gateways identified | Drafted |
| Process handoffs documented | Drafted |
| Exception scenarios documented | Drafted |
| Potential improvement areas identified | Drafted |
| Information requirements identified | Drafted |
| Performance measures proposed | Drafted |
| Stakeholder validation completed | Pending |
| Actual current-state process confirmed | Pending |
| Formal process approval | Pending |

---

## 16. Related Documents

| Document ID | Document Name | Relationship |
|---|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework | Defines process hierarchy and analysis standards |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment | Defines high-level process boundaries |
| PC-PA-017 | AS-IS Property Search and Matching Process Analysis | Defines upstream customer-property matching process |
| PC-PA-018 | AS-IS Property Search and Matching Process Diagram | Visualizes upstream property matching |
| PC-PA-019 | AS-IS Site Visit Management Process Analysis | Provides detailed analysis supporting this diagram |
| PC-PA-020 | AS-IS Site Visit Management – BPMN Process Diagram | Current document |
| PC-PI-003 | Business Objectives and Success Measures | Defines relevant business objectives and KPIs |
| PC-PI-005 | Project Scope Statement | Defines approved-for-analysis scope boundaries |

---

## 17. Conclusion

This document establishes a proposed visual representation of the Site Visit Management process for the PropConnect simulated case study.

The process model covers request initiation, registration, scheduling, property access coordination, visit confirmation, execution, attendance recording, customer feedback and subsequent business handoffs.

The model provides a foundation for identifying process inefficiencies and designing future-state improvements.

The next analysis activity will focus on the To-Be Site Visit Management process and the corresponding gap assessment after the remaining AS-IS process groups have been documented.

**Document Status:** Draft – For Analysis and Validation

**Prepared By:** Rushikesh Gaikwad – Business Analyst

**Approval Status:** Pending stakeholder validation.
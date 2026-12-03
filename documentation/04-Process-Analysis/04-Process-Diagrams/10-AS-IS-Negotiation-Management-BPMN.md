# AS-IS Negotiation Management – BPMN Process Diagram

## 1. Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-022 |
| Document Name | AS-IS Negotiation Management – BPMN Process Diagram |
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Business Location | Kharadi, Pune, Maharashtra, India |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Document Classification | Business Analysis – Process Modelling |
| Process Group | PG-010 – Negotiation Management |
| Related Process IDs | PR-037, PR-038, PR-039, PR-040 |
| Related Analysis Document | PC-PA-021 – AS-IS Negotiation Management Process Analysis |
| Created Date | 01 December 2026 |
| Approval Status | Pending |

### 1.1 Version History

| Version | Date | Author | Description |
|---|---|---|---|
| 1.0 | 01 December 2026 | Rushikesh Gaikwad | Initial AS-IS negotiation management process diagram |

---

## 2. Purpose of the Document

This document provides a visual representation of the proposed AS-IS Negotiation Management process for the PropConnect simulated business case study.

The diagram illustrates the activities and interactions involved in:

- Identifying a negotiation opportunity.
- Initiating a negotiation record.
- Collecting initial commercial offers.
- Communicating offers between customers and property owners.
- Managing counter-offers and revised terms.
- Coordinating negotiation discussions.
- Monitoring pending responses.
- Escalating negotiation issues.
- Recording successful or unsuccessful outcomes.
- Handing over successful negotiations to Transaction Management.

The diagram is intended to support process understanding, stakeholder discussion, future-state process design and gap analysis.

**Case study qualification:** This is a hypothetical AS-IS reference model developed for a simulated BA portfolio project. It does not represent verified operational practices or approved procedures of Vaishnavi Realty.

---

## 3. Process Overview

| Attribute | Description |
|---|---|
| Process Group | PG-010 – Negotiation Management |
| Process IDs | PR-037 to PR-040 |
| Process Owner | Proposed: Sales Manager |
| Primary Operational Participant | Real Estate Agent |
| Supporting Participants | Customer, Property Owner/Seller, Operations Coordinator |
| Process Trigger | Customer and property owner/seller are ready to discuss commercial terms |
| Process Input | Customer interest, property information, commercial expectations and opportunity details |
| Process Output | Successful negotiation agreement or documented unsuccessful outcome |
| Upstream Processes | Lead and Opportunity Management, Property Search and Matching, Site Visit Management |
| Downstream Processes | Transaction Management, Follow-up Management, Property Search and Matching |

### 3.1 Related Process Identification

| Process ID | Process Name |
|---|---|
| PR-037 | Negotiation Initiation and Opportunity Assessment |
| PR-038 | Offer and Counter-Offer Management |
| PR-039 | Negotiation Coordination and Decision Management |
| PR-040 | Negotiation Outcome and Closure Management |

---

## 4. Process Participants and Responsibilities

| Participant | Responsibility |
|---|---|
| Buyer / Tenant | Provides initial offer, evaluates counter-offers and confirms commercial decisions |
| Real Estate Agent | Initiates and coordinates negotiation, communicates offers and records outcomes |
| Property Owner / Seller | Reviews offers and accepts, rejects or proposes revised commercial terms |
| Operations Coordinator | Supports negotiation record maintenance and information updates |
| Sales Manager | Reviews escalations and supports management intervention |
| Customer Record | Provides customer identification and contact information |
| Property Record | Provides property details and availability information |
| Negotiation Record | Maintains negotiation status, offers, responses and outcomes |
| Transaction Management | Receives successful negotiation handoff |

---

## 5. AS-IS Negotiation Management Process Flow

The following Mermaid flowchart represents the proposed negotiation workflow.

```mermaid
flowchart TD

    subgraph CUSTOMER["CUSTOMER - BUYER / TENANT"]
        C01([Customer expresses negotiation interest])
        C02[Provide initial commercial offer]
        C03{Accept owner counter-offer?}
        C04[Accept revised terms]
        C05[Reject revised terms]
        C06[Submit revised offer]
        C07[Withdraw from negotiation]
        C08[Confirm willingness to proceed]
    end

    subgraph AGENT["REAL ESTATE AGENT"]
        A01[Review customer and property details]
        A02{Customer ready for negotiation?}
        A03[Verify property availability]
        A04{Property available?}
        A05[Initiate negotiation]
        A06[Create negotiation record]
        A07[Capture initial commercial expectations]
        A08[Review offer completeness]
        A09{Offer information complete?}
        A10[Request missing information]
        A11[Communicate offer to owner or seller]
        A12[Receive owner or seller response]
        A13{Owner or seller decision?}
        A14[Record accepted offer]
        A15[Record counter-offer]
        A16[Communicate counter-offer to customer]
        A17[Record customer response]
        A18{Continue negotiation?}
        A19[Coordinate further discussion]
        A20[Monitor pending responses]
        A21{Management intervention required?}
        A22[Escalate negotiation]
        A23[Apply management guidance]
        A24[Confirm final commercial terms]
        A25{Both parties agree?}
        A26[Record successful negotiation]
        A27[Record unsuccessful reason]
        A28[Update negotiation closure]
        A29([Negotiation activity completed])
    end

    subgraph OWNER["PROPERTY OWNER / SELLER"]
        O01[Review customer offer]
        O02{Owner or seller decision?}
        O03[Accept customer offer]
        O04[Reject customer offer]
        O05[Propose counter-offer]
        O06[Confirm final commercial terms]
    end

    subgraph OPERATIONS["OPERATIONS COORDINATOR"]
        OP01[Maintain negotiation record]
        OP02[Update negotiation status]
        OP03[Monitor pending negotiation activities]
        OP04[Maintain offer and response history]
        OP05[Record closure information]
    end

    subgraph MANAGER["SALES MANAGER"]
        M01[Review escalated negotiation]
        M02[Assess negotiation issue]
        M03[Provide management guidance]
        M04[Communicate management decision]
    end

    subgraph RECORDS["BUSINESS RECORDS"]
        R01[(Customer Record)]
        R02[(Property Record)]
        R03[(Opportunity Record)]
        R04[(Negotiation Record)]
        R05[(Offer and Counter-offer History)]
    end

    subgraph DOWNSTREAM["DOWNSTREAM BUSINESS PROCESSES"]
        D01[Transaction Management]
        D02[Follow-up Management]
        D03[Property Search and Matching]
        D04[Management Reporting]
    end

    %% OPPORTUNITY REVIEW
    C01 --> A01
    A01 --> R01
    A01 --> R02
    A01 --> R03
    A01 --> A02

    A02 -- Yes --> A03
    A02 -- No --> D02

    A03 --> A04
    A04 -- Yes --> A05
    A04 -- No --> A27

    %% NEGOTIATION INITIATION
    A05 --> A06
    A06 --> R04
    A06 --> OP01
    OP01 --> A07
    A07 --> C02

    %% INITIAL OFFER
    C02 --> A08
    A08 --> A09

    A09 -- No --> A10
    A10 --> C02

    A09 -- Yes --> R05
    R05 --> A11
    A11 --> O01

    %% OWNER RESPONSE
    O01 --> O02

    O02 -- Accept --> O03
    O02 -- Reject --> O04
    O02 -- Counter-offer --> O05

    O03 --> A14
    O04 --> A27
    O05 --> A15

    %% COUNTER-OFFER CYCLE
    A15 --> R05
    A15 --> A16
    A16 --> C03

    C03 -- Yes --> C04
    C03 -- No --> C05

    C05 --> A17
    C04 --> A17

    A17 --> R05
    A17 --> A18

    A18 -- Revise offer --> C06
    C06 --> A08

    A18 -- Continue discussion --> A19
    A19 --> A20
    A20 --> O01

    A18 -- Withdraw --> C07
    C07 --> A27

    %% ACCEPTED OFFER
    A14 --> A24
    A24 --> O06
    O06 --> A25

    %% CUSTOMER ACCEPTS COUNTER-OFFER
    C04 --> C08
    C08 --> A24

    %% NEGOTIATION COORDINATION
    A20 --> OP03
    OP03 --> OP02
    OP02 --> R04
    OP02 --> A21

    A21 -- Yes --> A22
    A22 --> M01
    M01 --> M02
    M02 --> M03
    M03 --> M04
    M04 --> A23
    A23 --> A19

    A21 -- No --> A19

    %% FINAL AGREEMENT
    A25 -- Yes --> A26
    A25 -- No --> A18

    A26 --> R04
    A26 --> OP04
    OP04 --> OP02

    %% UNSUCCESSFUL NEGOTIATION
    A27 --> OP05
    OP05 --> R04
    OP05 --> A28

    %% SUCCESSFUL CLOSURE
    A28 --> A29
    A26 --> A29

    %% DOWNSTREAM HANDOFFS
    A26 --> D01
    A27 --> D02
    A27 --> D03
    A26 --> D04
    A27 --> D04

    %% RECORD MAINTENANCE
    OP02 --> R04
    OP04 --> R05

    %% STYLING
    classDef customer fill:#E3F2FD,stroke:#1565C0,color:#000
    classDef agent fill:#E8F5E9,stroke:#2E7D32,color:#000
    classDef owner fill:#FFF3E0,stroke:#EF6C00,color:#000
    classDef operations fill:#F3E5F5,stroke:#7B1FA2,color:#000
    classDef manager fill:#FCE4EC,stroke:#C2185B,color:#000
    classDef records fill:#ECEFF1,stroke:#455A64,color:#000
    classDef downstream fill:#FFFDE7,stroke:#F9A825,color:#000

    class C01,C02,C03,C04,C05,C06,C07,C08 customer
    class A01,A02,A03,A04,A05,A06,A07,A08,A09,A10,A11,A12,A13,A14,A15,A16,A17,A18,A19,A20,A21,A22,A23,A24,A25,A26,A27,A28,A29 agent
    class O01,O02,O03,O04,O05,O06 owner
    class OP01,OP02,OP03,OP04,OP05 operations
    class M01,M02,M03,M04 manager
    class R01,R02,R03,R04,R05 records
    class D01,D02,D03,D04 downstream
```

---

## 6. Process Stage Description

| Stage | Activity | Responsible Participant | Expected Result |
|---|---|---|---|
| 1 | Customer expresses negotiation interest | Customer | Negotiation opportunity identified |
| 2 | Review customer, property and opportunity details | Real Estate Agent | Opportunity assessed |
| 3 | Verify property availability | Real Estate Agent | Property availability confirmed |
| 4 | Initiate negotiation and create record | Real Estate Agent | Negotiation record established |
| 5 | Capture initial offer | Customer / Agent | Initial commercial offer received |
| 6 | Validate offer information | Real Estate Agent | Offer completeness assessed |
| 7 | Communicate offer | Real Estate Agent | Offer shared with owner/seller |
| 8 | Review offer and respond | Property Owner / Seller | Acceptance, rejection or counter-offer |
| 9 | Manage counter-offer | Agent / Customer | Revised commercial terms evaluated |
| 10 | Coordinate ongoing discussion | Real Estate Agent | Negotiation progression maintained |
| 11 | Monitor pending responses | Agent / Operations Coordinator | Pending decisions visible |
| 12 | Escalate where required | Sales Manager | Management guidance provided |
| 13 | Confirm final commercial terms | Customer / Owner / Agent | Agreement assessment completed |
| 14 | Record negotiation outcome | Real Estate Agent / Operations Coordinator | Successful or unsuccessful outcome documented |
| 15 | Initiate downstream handoff | Relevant Business Participants | Subsequent business activity initiated |

---

## 7. Decision Gateway Register

| Gateway ID | Decision Point | Possible Outcomes | Business Significance |
|---|---|---|---|
| NEG-DEC-001 | Is customer ready for negotiation? | Yes / No | Determines whether negotiation can begin |
| NEG-DEC-002 | Is property available? | Yes / No | Confirms whether opportunity remains valid |
| NEG-DEC-003 | Is offer information complete? | Yes / No | Ensures offer can be evaluated |
| NEG-DEC-004 | What is the owner/seller response? | Accept / Reject / Counter-offer | Determines next negotiation action |
| NEG-DEC-005 | Does customer accept counter-offer? | Yes / No | Determines continuation or agreement |
| NEG-DEC-006 | Should another offer be submitted? | Yes / No | Supports repeated negotiation cycles |
| NEG-DEC-007 | Is management intervention required? | Yes / No | Determines escalation |
| NEG-DEC-008 | Do both parties agree on final terms? | Yes / No | Determines successful negotiation |
| NEG-DEC-009 | Should negotiation continue? | Continue / Withdraw / Revise | Determines negotiation progression |
| NEG-DEC-010 | Is negotiation ready for closure? | Yes / No | Ensures closure information is available |

---

## 8. Process Handoff Register

| Handoff ID | From | To | Information Transferred |
|---|---|---|---|
| NEG-HO-001 | Lead and Opportunity Management | Negotiation Management | Qualified opportunity and customer interest |
| NEG-HO-002 | Site Visit Management | Negotiation Management | Visit outcome and property interest |
| NEG-HO-003 | Customer | Real Estate Agent | Initial offer and revised commercial expectations |
| NEG-HO-004 | Real Estate Agent | Property Owner / Seller | Customer offer and relevant terms |
| NEG-HO-005 | Property Owner / Seller | Real Estate Agent | Acceptance, rejection or counter-offer |
| NEG-HO-006 | Real Estate Agent | Customer | Owner/seller response and counter-offer |
| NEG-HO-007 | Negotiation Management | Sales Manager | Escalation details and pending decisions |
| NEG-HO-008 | Negotiation Management | Transaction Management | Final agreed commercial terms |
| NEG-HO-009 | Negotiation Management | Follow-up Management | Pending communication and follow-up requirements |
| NEG-HO-010 | Negotiation Management | Property Search and Matching | Unsuccessful outcome and alternative property requirement |
| NEG-HO-011 | Negotiation Management | Management Reporting | Negotiation outcome and performance information |

---

## 9. Exception and Alternative Scenario Register

| Exception ID | Scenario | Potential Handling |
|---|---|---|
| NEG-EX-001 | Customer is not ready to negotiate | Return opportunity to follow-up |
| NEG-EX-002 | Property becomes unavailable | Discontinue negotiation and assess alternatives |
| NEG-EX-003 | Offer information is incomplete | Request missing details |
| NEG-EX-004 | Owner/seller does not respond | Monitor pending response and initiate follow-up |
| NEG-EX-005 | Customer does not respond to counter-offer | Record pending status and follow-up |
| NEG-EX-006 | Multiple counter-offers occur | Maintain chronological offer history |
| NEG-EX-007 | Commercial expectations differ significantly | Continue discussion or close unsuccessfully |
| NEG-EX-008 | Agent becomes unavailable | Consider agent reassignment |
| NEG-EX-009 | Offer validity expires | Request updated confirmation |
| NEG-EX-010 | Owner/seller withdraws property | Update property and negotiation status |
| NEG-EX-011 | Customer withdraws interest | Record withdrawal |
| NEG-EX-012 | Management intervention is required | Escalate to Sales Manager |
| NEG-EX-013 | Final terms are incomplete | Request clarification |
| NEG-EX-014 | Conflicting commercial terms exist | Reconcile latest confirmed terms |
| NEG-EX-015 | Negotiation record is duplicated | Review and consolidate records |
| NEG-EX-016 | Negotiation is reopened | Follow controlled reopening procedure |
| NEG-EX-017 | Successful negotiation is not handed off | Identify and resolve pending handoff |
| NEG-EX-018 | Unsuccessful reason is missing | Capture reason where available |

---

## 10. Potential Process Observations and Improvement Areas

These observations are analytical hypotheses and require validation.

| Observation ID | Potential Observation | Improvement Opportunity |
|---|---|---|
| NEG-OBS-001 | Offers may be communicated through multiple channels | Centralized offer capture |
| NEG-OBS-002 | Previous offer history may be difficult to retrieve | Chronological negotiation history |
| NEG-OBS-003 | Counter-offer responses may not be consistently tracked | Structured response statuses |
| NEG-OBS-004 | Agents may follow different negotiation practices | Standardized negotiation workflow |
| NEG-OBS-005 | Pending negotiations may have limited management visibility | Negotiation dashboard |
| NEG-OBS-006 | Final commercial terms may not be consistently captured | Final agreement validation |
| NEG-OBS-007 | Negotiation follow-up may lack clear ownership | Assigned activity ownership |
| NEG-OBS-008 | Unsuccessful negotiation reasons may not be recorded | Structured closure reasons |
| NEG-OBS-009 | Successful negotiations may experience delayed handoffs | Controlled transaction handoff |
| NEG-OBS-010 | Commercial discussion history may be fragmented | Centralized negotiation record |

---

## 11. Process Controls

| Control ID | Control | Purpose |
|---|---|---|
| NEG-CTRL-001 | Validate customer and property association | Ensure record integrity |
| NEG-CTRL-002 | Assign responsible agent | Establish ownership |
| NEG-CTRL-003 | Validate offer completeness | Reduce incomplete records |
| NEG-CTRL-004 | Preserve offer and counter-offer history | Maintain traceability |
| NEG-CTRL-005 | Update negotiation status | Maintain visibility |
| NEG-CTRL-006 | Monitor pending responses | Identify delays |
| NEG-CTRL-007 | Record management intervention | Maintain decision history |
| NEG-CTRL-008 | Confirm final commercial terms | Prevent premature agreement recording |
| NEG-CTRL-009 | Capture unsuccessful outcome reason | Support reporting |
| NEG-CTRL-010 | Validate transaction handoff | Support downstream processing |
| NEG-CTRL-011 | Apply role-based record access | Protect commercial information |

---

## 12. Potential Performance Measures

| KPI ID | KPI Name | Measurement |
|---|---|---|
| NEG-KPI-001 | Negotiation Initiation Rate | Negotiations initiated / Eligible opportunities × 100 |
| NEG-KPI-002 | Offer Recording Rate | Recorded offers / Offers received × 100 |
| NEG-KPI-003 | Counter-Offer Recording Rate | Recorded counter-offers / Counter-offers received × 100 |
| NEG-KPI-004 | Offer Acceptance Rate | Accepted offers / Total offers submitted × 100 |
| NEG-KPI-005 | Negotiation Success Rate | Successful negotiations / Closed negotiations × 100 |
| NEG-KPI-006 | Negotiation Failure Rate | Unsuccessful negotiations / Closed negotiations × 100 |
| NEG-KPI-007 | Average Negotiation Cycle Time | Average time from initiation to closure |
| NEG-KPI-008 | Pending Negotiation Rate | Pending active negotiations / Active negotiations × 100 |
| NEG-KPI-009 | Offer Response Time | Average time between offer and response |
| NEG-KPI-010 | Counter-Offer Cycle Count | Average number of counter-offer cycles |
| NEG-KPI-011 | Final Terms Completeness Rate | Complete final terms / Successful negotiations × 100 |
| NEG-KPI-012 | Transaction Handoff Rate | Successful handoffs / Successful negotiations × 100 |

Baselines and targets remain to be established through validation and actual business data.

---

## 13. Assumptions and Validation Considerations

The diagram is based on the following working assumptions:

1. Negotiation begins after the customer demonstrates sufficient property interest.
2. The agent coordinates discussions between the customer and property owner/seller.
3. Negotiation applies to both sale and rental scenarios.
4. Offers and counter-offers may occur in multiple cycles.
5. The Sales Manager may intervene in complex or escalated negotiations.
6. Final commercial terms should be recorded before transaction handoff.
7. Unsuccessful negotiations may return to follow-up or alternative property matching.
8. The negotiation record should maintain a history of offers and decisions.

### 13.1 Items Requiring Stakeholder Validation

- Actual negotiation initiation criteria.
- Whether negotiations require a site visit first.
- Current offer submission and communication channels.
- Approval authority for commercial terms.
- Treatment of sale and rental negotiations.
- Rules for offer validity.
- Management escalation criteria.
- Definition of successful negotiation.
- Mandatory information for transaction handoff.
- Closure and reopening procedures.

---

## 14. Diagram Modelling Standards and Limitations

The diagram uses Mermaid flowchart syntax with subgraphs representing the responsibilities of business participants and information records.

It is a BPMN-inspired representation and not a formally validated BPMN 2.0 XML model.

| Diagram Element | Meaning |
|---|---|
| Rounded rectangle | Start or end event |
| Rectangle | Process activity |
| Diamond | Business decision |
| Cylinder | Business record or information store |
| Subgraph | Participant or responsibility group |
| Arrow | Sequence flow or simplified information handoff |

The flowchart simplifies certain communication and exception paths to maintain readability.

In a formal BPMN model, some interactions may be represented using separate pools, message flows, event-based gateways, timer events and explicit end events.

---

## 15. Review and Validation Checklist

| Review Item | Status |
|---|---|
| Process scope identified | Drafted |
| Process participants identified | Drafted |
| Start and end conditions identified | Drafted |
| Negotiation initiation represented | Drafted |
| Offer and counter-offer cycles represented | Drafted |
| Customer and owner decisions represented | Drafted |
| Management escalation represented | Drafted |
| Successful and unsuccessful outcomes represented | Drafted |
| Downstream handoffs represented | Drafted |
| Exception scenarios documented | Drafted |
| Potential improvement areas identified | Drafted |
| Stakeholder validation completed | Pending |
| Actual current-state process confirmed | Pending |
| Formal process approval | Pending |

---

## 16. Related Documents

| Document ID | Document Name | Relationship |
|---|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework | Defines process hierarchy and analysis standards |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment | Defines high-level process boundaries |
| PC-PA-017 | AS-IS Property Search and Matching Process Analysis | Provides upstream property matching context |
| PC-PA-019 | AS-IS Site Visit Management Process Analysis | Provides potential negotiation trigger context |
| PC-PA-021 | AS-IS Negotiation Management Process Analysis | Detailed analysis supporting this diagram |
| PC-PA-022 | AS-IS Negotiation Management BPMN Process Diagram | Current document |
| PC-PI-003 | Business Objectives and Success Measures | Defines relevant business objectives |
| PC-PI-005 | Project Scope Statement | Defines project scope boundaries |

---

## 17. Conclusion

This document establishes a visual representation of the proposed AS-IS Negotiation Management process.

The diagram covers negotiation initiation, offer submission, owner/seller responses, counter-offer cycles, negotiation coordination, management escalation, agreement assessment and negotiation closure.

It also illustrates the relationship between Negotiation Management and downstream Transaction Management, Follow-up Management, Property Search and Matching and Management Reporting.

The diagram provides a foundation for identifying process inefficiencies and developing future-state improvements within the PropConnect simulated portfolio project.

**Document Status:** Draft – For Analysis and Validation

**Prepared By:** Rushikesh Gaikwad – Business Analyst

**Approval Status:** Pending stakeholder validation. No actual client approval is claimed.
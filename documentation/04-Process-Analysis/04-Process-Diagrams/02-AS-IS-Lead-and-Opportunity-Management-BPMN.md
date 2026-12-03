# AS-IS Lead and Opportunity Management – Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | AS-IS Lead and Opportunity Management Process Diagram |
| Document ID | PC-PA-006 |
| Version | 1.0 |
| Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Process Group | PG-005 – Lead and Opportunity Management |
| Process IDs | PR-017 to PR-020 |
| Reference Analysis | PC-PA-005 |
| Classification | Simulated Portfolio Case Study |

---

## 1. Purpose

The purpose of this document is to provide a visual representation of the proposed AS-IS Lead and Opportunity Management workflow.

The diagram translates the detailed process analysis documented in PC-PA-005 into a structured visual flow, illustrating:

- Lead identification and creation.
- Existing lead and duplicate verification.
- Customer requirement discovery.
- Lead qualification and prioritization.
- Opportunity identification and creation.
- Opportunity progression.
- Lead conversion, disqualification, and closure.
- Key decision gateways and exception paths.
- Handoffs to supporting business processes.

The diagram is intended to support process understanding, stakeholder discussions, gap identification, and subsequent TO-BE process design.

**Evidence classification:** This is a hypothetical AS-IS reference model developed for the PropConnect simulated portfolio case study. It does not represent an observed or stakeholder-validated workflow of Vaishnavi Realty.

## 2. Process Scope

| Attribute | Details |
|---|---|
| Process Start | An enquiry is identified for further qualification or a new potential customer requirement is received. |
| Process End | Lead is converted, disqualified, closed, or placed on hold; an opportunity is handed over to a downstream process or closed. |
| Primary Actor | Real Estate Agent |
| Supporting Actors | Sales Manager, Operations Coordinator |
| Customer Participants | Buyer, Tenant, Property Owner/Seller, where applicable |
| Upstream Process | Enquiry Management |
| Supporting Processes | Customer Management, Agent Management, Follow-up Management, Property Search and Matching |
| Downstream Processes | Site Visit Management, Negotiation Management, Transaction Management |
| Reference Document | PC-PA-005 |

## 3. Participants and Responsibilities

| Participant | Process Responsibility |
|---|---|
| Enquiry Management | Provides the originating enquiry and relevant customer information. |
| Operations Coordinator | May support lead registration, information completeness, and administrative updates. |
| Real Estate Agent | Reviews leads, gathers customer requirements, qualifies leads, and progresses opportunities. |
| Sales Manager | Oversees lead progression, reviews exceptions, and monitors pipeline status. |
| Buyer / Tenant | Provides property requirements and relevant information. |
| Property Owner / Seller | Provides property-related information where applicable. |
| Property Search and Matching | Supports identification of potentially suitable properties. |
| Follow-up Management | Supports planned customer follow-up activities. |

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

**Modeling limitation:** This is a BPMN-inspired Mermaid process flowchart, not a standards-compliant BPMN 2.0 XML model. It provides a readable process representation but does not implement all BPMN constructs such as formal pools, message flows, event definitions, and executable process semantics.

## 5. AS-IS Process Flow Diagram

### 5.1 End-to-End Lead and Opportunity Management Workflow

```mermaid
flowchart TD

    A([Start: Qualified or Potentially Qualified Enquiry Received])

    A --> B[Review Enquiry and Customer Information]

    B --> C{Should Enquiry Progress to Lead?}

    C -- No --> D[Retain in Enquiry Management]
    D --> Z1([End: No Lead Created])

    C -- Yes --> E[Check Existing Lead Records]

    E --> F{Existing Lead Found?}

    F -- Yes --> G[Review Existing Lead]
    G --> H[Update Existing Lead Information]

    F -- No --> I[Create New Lead Record]
    I --> J[Link Customer and Originating Enquiry]

    H --> K[Establish Lead Ownership]
    J --> K

    K --> L[Review Customer Requirement]

    L --> M{Requirement Information Complete?}

    M -- No --> N[Request Missing Customer Information]
    N --> O{Information Received?}

    O -- No --> P[Keep Lead Awaiting Information]
    P --> Q{Continue Pursuing Lead?}

    Q -- No --> R[Record Closure or Disqualification Reason]
    R --> S[Update Lead Status]
    S --> Z2([End: Lead Closed])

    Q -- Yes --> L

    O -- Yes --> L

    M -- Yes --> T[Assess Customer Intent and Requirement]

    T --> U[Evaluate Lead Suitability]

    U --> V{Lead Qualified?}

    V -- No --> W[Record Disqualification Reason]
    W --> X[Update Lead Status: Disqualified]
    X --> Z3([End: Lead Disqualified])

    V -- Yes --> Y[Update Lead Status: Qualified]

    Y --> AA[Assess Lead Priority]

    AA --> AB[Review Potential Property Requirement]

    AB --> AC{Specific Opportunity Identified?}

    AC -- No --> AD[Retain Qualified Lead]
    AD --> AE[Record Next Action or Follow-up Requirement]

    AE --> AF{Continue Active Engagement?}

    AF -- No --> AG[Place Lead On Hold or Close]
    AG --> AH[Record Reason and Update Status]
    AH --> Z4([End: Lead On Hold or Closed])

    AF -- Yes --> AB

    AC -- Yes --> AI[Create Opportunity Record]

    AI --> AJ[Link Opportunity to Lead and Customer]

    AJ --> AK[Record Transaction and Property Details]

    AK --> AL[Update Opportunity Stage]

    AL --> AM[Coordinate Property Search and Matching]

    AM --> AN{Suitable Property Identified?}

    AN -- No --> AO[Review Requirement or Maintain Opportunity On Hold]

    AO --> AP{Continue Opportunity?}

    AP -- No --> AQ[Record Opportunity Loss or Closure Reason]
    AQ --> AR[Update Opportunity Status: Lost or Closed]
    AR --> Z5([End: Opportunity Closed])

    AP -- Yes --> AM

    AN -- Yes --> AS[Share Potential Property Options with Customer]

    AS --> AT[Coordinate Customer Follow-up]

    AT --> AU{Customer Interested in Proceeding?}

    AU -- No --> AV[Review Alternative Options or Close Opportunity]

    AV --> AW{Alternative Opportunity Required?}

    AW -- Yes --> AB
    AW -- No --> AQ

    AU -- Yes --> AX[Update Opportunity Progression]

    AX --> AY{Next Business Stage?}

    AY -- Site Visit --> AZ[Handoff to Site Visit Management]
    AY -- Negotiation --> BA[Handoff to Negotiation Management]
    AY -- Continue Evaluation --> AB

    AZ --> BB[Receive Site Visit Outcome]

    BB --> BC{Continue Opportunity?}

    BC -- Yes --> AX
    BC -- No --> AQ

    BA --> BD[Receive Negotiation Outcome]

    BD --> BE{Successful Outcome?}

    BE -- Yes --> BF[Handoff to Transaction Management]
    BF --> BG[Record Opportunity Outcome: Won]
    BG --> BH[Update Lead Conversion and Opportunity Records]
    BH --> Z6([End: Opportunity Won / Transaction Handoff])

    BE -- No --> BI[Review Negotiation Outcome]

    BI --> BJ{Further Negotiation Possible?}

    BJ -- Yes --> BA
    BJ -- No --> AQ
```

## 6. Decision Gateway Register

| Gateway ID | Decision | Positive / Yes Path | Negative / No Path |
|---|---|---|---|
| LDO-DEC-001 | Should the enquiry progress to a lead? | Lead creation or existing lead review. | Retain in Enquiry Management. |
| LDO-DEC-002 | Does an existing lead exist? | Review and update existing lead. | Create a new lead. |
| LDO-DEC-003 | Is requirement information complete? | Continue qualification. | Request additional information. |
| LDO-DEC-004 | Has the requested information been received? | Resume assessment. | Retain lead as awaiting information. |
| LDO-DEC-005 | Should the lead continue to be pursued? | Continue requirement assessment. | Close or disqualify according to approved rules. |
| LDO-DEC-006 | Is the lead qualified? | Update status to Qualified. | Record disqualification reason. |
| LDO-DEC-007 | Is a specific opportunity identifiable? | Create opportunity. | Retain qualified lead. |
| LDO-DEC-008 | Should active engagement continue? | Continue property assessment. | Hold or close the lead. |
| LDO-DEC-009 | Is a suitable property identified? | Share property options with customer. | Reassess or hold the opportunity. |
| LDO-DEC-010 | Is the customer interested in proceeding? | Progress the opportunity. | Review alternatives or close. |
| LDO-DEC-011 | What is the next business stage? | Handoff to relevant downstream process or continue evaluation. | Not applicable. |
| LDO-DEC-012 | Should the opportunity continue after a site visit? | Continue opportunity progression. | Close or mark as lost. |
| LDO-DEC-013 | Was the negotiation successful? | Handoff to Transaction Management. | Review further negotiation or close. |

## 7. Process Handoff Register

| Handoff ID | From | To | Information Transferred |
|---|---|---|---|
| LDO-HO-001 | Enquiry Management | Lead Management | Enquiry reference and customer information. |
| LDO-HO-002 | Customer Management | Lead Management | Customer profile and interaction information. |
| LDO-HO-003 | Lead Management | Follow-up Management | Lead reference, owner, and next action. |
| LDO-HO-004 | Lead Management | Property Search and Matching | Customer requirement profile. |
| LDO-HO-005 | Property Search and Matching | Opportunity Management | Potentially suitable property information. |
| LDO-HO-006 | Opportunity Management | Site Visit Management | Customer, property, and opportunity references. |
| LDO-HO-007 | Opportunity Management | Negotiation Management | Opportunity and relevant transaction context. |
| LDO-HO-008 | Negotiation Management | Transaction Management | Successful negotiation outcome and transaction context. |

## 8. Exception and Alternative Flow Register

| Exception ID | Exception Scenario | Diagram Reference | Proposed Handling |
|---|---|---|---|
| LDO-EX-001 | Enquiry does not qualify for lead creation. | LDO-DEC-001 | Retain in Enquiry Management. |
| LDO-EX-002 | Duplicate lead found. | LDO-DEC-002 | Review and update existing lead. |
| LDO-EX-003 | Customer information incomplete. | LDO-DEC-003 | Request missing information. |
| LDO-EX-004 | Customer does not provide required information. | LDO-DEC-004 | Keep pending or close based on approved policy. |
| LDO-EX-005 | Lead does not meet qualification criteria. | LDO-DEC-006 | Record disqualification reason. |
| LDO-EX-006 | No specific opportunity is identifiable. | LDO-DEC-007 | Retain as qualified lead. |
| LDO-EX-007 | No suitable property identified. | LDO-DEC-009 | Reassess requirement or hold opportunity. |
| LDO-EX-008 | Customer declines proposed property options. | LDO-DEC-010 | Review alternatives or close opportunity. |
| LDO-EX-009 | Site visit does not result in further interest. | LDO-DEC-012 | Record outcome and close or revise opportunity. |
| LDO-EX-010 | Negotiation unsuccessful. | LDO-DEC-013 | Review possibility of further negotiation or close opportunity. |

## 9. Potential Process Improvement Areas

The following improvement areas are hypotheses for subsequent gap analysis.

| Improvement ID | Potential Improvement | Expected Benefit |
|---|---|---|
| LDO-IMP-001 | Centralized lead registration | Better visibility into potential customers. |
| LDO-IMP-002 | Automated duplicate detection | Reduced duplicate lead records. |
| LDO-IMP-003 | Standardized lead qualification criteria | More consistent qualification decisions. |
| LDO-IMP-004 | Structured customer requirement capture | Improved property suitability assessment. |
| LDO-IMP-005 | Lead ownership tracking | Improved accountability. |
| LDO-IMP-006 | Controlled lead and opportunity status transitions | Better lifecycle consistency. |
| LDO-IMP-007 | Opportunity pipeline dashboard | Improved management visibility. |
| LDO-IMP-008 | Stale lead and opportunity indicators | Earlier identification of inactive records. |
| LDO-IMP-009 | Standardized closure reason capture | Better understanding of unsuccessful outcomes. |
| LDO-IMP-010 | Integrated process handoffs | Reduced repeated information entry. |

## 10. Diagram Review and Validation Checklist

| Review ID | Validation Check | Status |
|---|---|---|
| REV-001 | Lead creation begins from an appropriate enquiry or prospect trigger. | Pending |
| REV-002 | Duplicate lead handling is represented. | Pending |
| REV-003 | Customer requirement discovery is included. | Pending |
| REV-004 | Qualification and disqualification paths are represented. | Pending |
| REV-005 | Lead prioritization is included. | Pending |
| REV-006 | Opportunity creation and linkage are represented. | Pending |
| REV-007 | Property search and matching handoff is represented. | Pending |
| REV-008 | Site visit and negotiation handoffs are represented. | Pending |
| REV-009 | Lead and opportunity closure paths are represented. | Pending |
| REV-010 | All decision gateways have identifiable outcomes. | Pending |
| REV-011 | Process boundaries align with PC-PA-005. | Pending |
| REV-012 | Stakeholder validation has been completed. | Pending |

## 11. Assumptions and Limitations

1. The process represents a simulated AS-IS reference workflow.
2. The actual lead qualification method used by Vaishnavi Realty is unknown.
3. The actual opportunity creation criteria are unknown.
4. The exact relationship between leads and opportunities remains subject to validation.
5. The proposed status transitions are not confirmed business rules.
6. The diagram assumes that property search, site visit, negotiation, and transaction activities are managed through related processes.
7. Actual decision authority and role assignments remain unconfirmed.
8. The Mermaid diagram is a BPMN-inspired representation and is not a formal BPMN 2.0 executable model.
9. The workflow does not represent confirmed system automation or existing software capabilities.

## 12. Related Documents

| Document ID | Document Name | Relationship |
|---|---|---|
| PC-PI-001 | Business Context and Organizational Understanding | Establishes business context. |
| PC-PI-002 | Business Problem Analysis and Statement | Establishes potential business problems. |
| PC-PI-003 | Business Objectives and Success Measures | Defines business objectives and performance measures. |
| PC-PI-004 | Stakeholder Identification and Analysis | Identifies proposed process participants. |
| PC-PI-005 | Project Scope Statement | Establishes project boundaries. |
| PC-BAP-005 | Requirements Management Plan | Defines requirements traceability and governance. |
| PC-PA-001 | Business Process Inventory and Analysis Framework | Establishes process hierarchy. |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment | Establishes process inputs, outputs, and boundaries. |
| PC-PA-003 | Detailed AS-IS Enquiry Management Process Analysis | Documents the upstream process. |
| PC-PA-004 | AS-IS Enquiry Management BPMN Process Diagram | Visualizes the upstream enquiry process. |
| PC-PA-005 | Detailed AS-IS Process Analysis – Lead and Opportunity Management | Provides the detailed analysis supporting this diagram. |

## 13. Conclusion

This diagram provides a visual representation of the proposed Lead and Opportunity Management workflow, from initial lead identification through qualification, opportunity progression, and final outcome.

It establishes the major activities, decisions, exceptions, and process handoffs required for subsequent process evaluation.

The diagram will serve as a reference for identifying gaps between the proposed AS-IS process and the future TO-BE operating model.

The process remains subject to stakeholder validation and must not be interpreted as a verified representation of actual Vaishnavi Realty operations.

---

**End of Document**

**Document ID:** PC-PA-006  
**Version:** 1.0  
**Prepared By:** Rushikesh Gaikwad – Business Analyst  
**Project:** PropConnect – Real Estate Consultancy Operations Management Platform
# AS-IS Customer Management – Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | AS-IS Customer Management Process Diagram |
| Document ID | PC-PA-010 |
| Version | 1.0 |
| Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Process Group | PG-003 – Customer Management |
| Process IDs | PR-009 to PR-012 |
| Reference Analysis | PC-PA-009 |
| Classification | Simulated Portfolio Case Study |

---

## 1. Purpose

The purpose of this document is to visually represent the proposed AS-IS Customer Management workflow.

The diagram translates the detailed process analysis documented in PC-PA-009 into a structured process flow containing activities, decision gateways, exception paths, and business process handoffs.

The diagram covers:

- Customer information receipt.
- Customer identification and existing record search.
- New customer registration.
- Existing customer record retrieval.
- Duplicate customer assessment.
- Customer classification.
- Customer requirement and preference capture.
- Information verification and profile maintenance.
- Customer record retrieval and interaction history.
- Customer record status management.
- Handoffs to related business processes.

**Evidence classification:** This is a hypothetical AS-IS reference model developed for the PropConnect simulated portfolio case study. It is not an observed or stakeholder-validated representation of Vaishnavi Realty's actual operations.

## 2. Process Scope

| Attribute | Details |
|---|---|
| Process Start | Customer information is received through a business interaction or an existing customer requests an update. |
| Process End | Customer information is registered, updated, retrieved, maintained, or made available to related processes. |
| Primary Actor | Real Estate Agent |
| Supporting Actors | Sales Manager, Operations Coordinator |
| Customer Participants | Buyer, Tenant, Property Owner/Seller |
| Upstream Processes | Enquiry Management, external customer interactions |
| Downstream Processes | Lead and Opportunity Management, Follow-up Management, Property Search and Matching, Site Visit Management, Negotiation Management |
| Reference Document | PC-PA-009 |

## 3. Process Participants

| Participant | Responsibility |
|---|---|
| Real Estate Agent | Captures customer information, identifies existing records, and maintains customer profiles. |
| Sales Manager | Oversees customer information practices and resolves business-level issues. |
| Operations Coordinator | Supports customer record administration and information maintenance. |
| Buyer / Tenant | Provides personal information and property requirements. |
| Property Owner / Seller | Provides relevant personal and property-related information. |
| Related Business Processes | Consume customer information for operational activities. |

## 4. Diagram Conventions

The diagram uses Mermaid flowchart syntax with BPMN-inspired conventions.

| Visual Element | Meaning |
|---|---|
| Rounded rectangle | Start or end event |
| Rectangle | Process activity |
| Diamond | Decision gateway |
| Cylinder | Data store or customer record repository |
| Arrow | Sequence flow |
| Subgraph | Functional responsibility area |

**Modeling limitation:** This is a BPMN-inspired Mermaid flowchart, not a standards-compliant BPMN 2.0 XML model. Formal BPMN elements such as message flows, data associations, and executable process definitions are not fully represented.

## 5. AS-IS Customer Management Process Flow

### 5.1 End-to-End Workflow

```mermaid
flowchart TD

    A([Start: Customer Information Received])

    A --> B[Capture Available Customer Information]

    B --> C[Identify Customer and Business Context]

    C --> D[Search Existing Customer Records]

    D --> E[(Customer Record Repository)]

    E --> F{Potential Existing Match Found?}

    F -- No --> G[Initiate New Customer Registration]

    G --> H[Capture Customer Identity and Contact Details]

    H --> I[Assign Customer Reference]

    I --> J[Create Customer Record]

    J --> K[(Customer Record Repository)]

    F -- Yes --> L[Retrieve Potential Matching Records]

    L --> M{Multiple Possible Matches?}

    M -- Yes --> N[Review Available Identification Details]

    N --> O{Can Customer Identity Be Confirmed?}

    O -- No --> P[Seek Customer Clarification]

    P --> N

    O -- Yes --> Q[Select Confirmed Customer Record]

    M -- No --> Q

    Q --> R[Review Existing Customer Profile]

    R --> S{Profile Information Accurate and Current?}

    S -- Yes --> T[Retain Existing Profile Information]

    S -- No --> U[Identify Required Profile Updates]

    U --> V[Update Customer Information]

    T --> W[Review Customer Category]

    V --> W

    K --> W

    W --> X{Customer Category Identified?}

    X -- No --> Y[Seek Classification Clarification]

    Y --> W

    X -- Yes --> Z[Record Customer Category]

    Z --> AA{Customer Has Property Requirements?}

    AA -- Yes --> AB[Capture or Review Property Requirements]

    AB --> AC[Record Budget and Location Preferences]

    AC --> AD[Record Property Type and Other Preferences]

    AD --> AE[Associate Requirements with Customer]

    AA -- No --> AF[Continue Without Property Requirement Details]

    AE --> AG[Review Customer Information]

    AF --> AG

    AG --> AH{Mandatory Information Available?}

    AH -- No --> AI[Request Missing Customer Information]

    AI --> AJ{Information Received?}

    AJ -- Yes --> AG

    AJ -- No --> AK[Retain Record as Pending Verification]

    AK --> AL[(Customer Record Repository)]

    AH -- Yes --> AM[Verify Information and Record Consistency]

    AM --> AN{Duplicate or Conflicting Record Suspected?}

    AN -- Yes --> AO[Initiate Duplicate or Data Conflict Review]

    AO --> AP{Duplicate Confirmed?}

    AP -- Yes --> AQ[Resolve Record Association Using Approved Process]

    AQ --> AR[Preserve Relevant Customer References and History]

    AR --> AS[(Updated Customer Record Repository)]

    AP -- No --> AT[Retain Separate Customer Records]

    AT --> AS

    AN -- No --> AS

    AS --> AU[Review Customer Record Status]

    AU --> AV{Record Requires Status Change?}

    AV -- Yes --> AW[Update Customer Record Status]

    AV -- No --> AX[Retain Current Status]

    AW --> AY[(Customer Record Repository)]

    AX --> AY

    AY --> AZ[Make Customer Information Available to Authorized Users]

    AL --> BA[Review Pending Verification When Information Becomes Available]

    BA --> AG

    AZ --> BB[Retrieve Customer Profile and Interaction History]

    BB --> BC{Which Business Activity Requires Customer Information?}

    BC -- Enquiry --> BD[Provide Customer Information to Enquiry Management]

    BC -- Lead / Opportunity --> BE[Provide Customer Information to Lead and Opportunity Management]

    BC -- Follow-up --> BF[Provide Customer Information to Follow-up Management]

    BC -- Property Matching --> BG[Provide Customer Requirements to Property Search and Matching]

    BC -- Site Visit --> BH[Provide Customer Information to Site Visit Management]

    BC -- Negotiation --> BI[Provide Relevant Customer Information to Negotiation Management]

    BC -- Reporting --> BJ[Provide Appropriate Customer Information for Reporting]

    BD --> BK([End: Customer Information Available])

    BE --> BK

    BF --> BK

    BG --> BK

    BH --> BK

    BI --> BK

    BJ --> BK
```

## 6. Decision Gateway Register

| Gateway ID | Decision | Positive Path | Alternative Path |
|---|---|---|---|
| CUS-DIAG-DEC-001 | Is a potential existing customer match found? | Retrieve matching records. | Initiate new registration. |
| CUS-DIAG-DEC-002 | Are multiple possible matches found? | Review identification details. | Continue with the identified record. |
| CUS-DIAG-DEC-003 | Can customer identity be confirmed? | Select the confirmed record. | Seek additional clarification. |
| CUS-DIAG-DEC-004 | Is the existing profile accurate and current? | Retain existing information. | Update relevant information. |
| CUS-DIAG-DEC-005 | Is customer category identifiable? | Record classification. | Seek clarification. |
| CUS-DIAG-DEC-006 | Does the customer have property requirements? | Capture or review requirements. | Continue without property requirement details. |
| CUS-DIAG-DEC-007 | Is mandatory information available? | Verify information. | Request missing information. |
| CUS-DIAG-DEC-008 | Is a duplicate or conflicting record suspected? | Initiate review. | Continue with normal record processing. |
| CUS-DIAG-DEC-009 | Is the duplicate confirmed? | Resolve association under approved policy. | Retain separate records. |
| CUS-DIAG-DEC-010 | Does the record require a status change? | Update status. | Retain current status. |
| CUS-DIAG-DEC-011 | Which business activity requires customer information? | Provide relevant information to the selected process. | Not applicable within this model. |

## 7. Process Handoff Register

| Handoff ID | Source Process | Receiving Process | Information Transferred |
|---|---|---|---|
| CUS-DIAG-HO-001 | Customer Management | Enquiry Management | Customer identity, contact details, and customer reference. |
| CUS-DIAG-HO-002 | Customer Management | Lead and Opportunity Management | Customer profile, requirements, and relationship history. |
| CUS-DIAG-HO-003 | Customer Management | Follow-up Management | Customer contact information and communication preferences. |
| CUS-DIAG-HO-004 | Customer Management | Property Search and Matching | Property requirements, budget, and location preferences. |
| CUS-DIAG-HO-005 | Customer Management | Site Visit Management | Customer identity and relevant property requirements. |
| CUS-DIAG-HO-006 | Customer Management | Negotiation Management | Customer reference and relevant business context. |
| CUS-DIAG-HO-007 | Customer Management | Management Reporting | Appropriate customer classification and record status information. |
| CUS-DIAG-HO-008 | Related Business Processes | Customer Management | Updated customer details and interaction information, where applicable. |

## 8. Exception and Alternative Flow Register

| Exception ID | Scenario | Diagram Reference | Proposed Handling |
|---|---|---|---|
| CUS-DIAG-EX-001 | No existing customer record is identified. | CUS-DIAG-DEC-001 | Initiate new registration. |
| CUS-DIAG-EX-002 | Multiple possible matching records are identified. | CUS-DIAG-DEC-002 | Review identification information. |
| CUS-DIAG-EX-003 | Customer identity cannot be confirmed. | CUS-DIAG-DEC-003 | Seek additional clarification. |
| CUS-DIAG-EX-004 | Existing profile information is outdated. | CUS-DIAG-DEC-004 | Update relevant customer information. |
| CUS-DIAG-EX-005 | Customer category is unclear. | CUS-DIAG-DEC-005 | Retain pending classification or seek clarification. |
| CUS-DIAG-EX-006 | Customer has no current property requirement. | CUS-DIAG-DEC-006 | Continue with available profile information. |
| CUS-DIAG-EX-007 | Mandatory customer information is missing. | CUS-DIAG-DEC-007 | Request missing information and retain pending status where appropriate. |
| CUS-DIAG-EX-008 | Potential duplicate or data conflict is identified. | CUS-DIAG-DEC-008 | Initiate review. |
| CUS-DIAG-EX-009 | Duplicate is confirmed. | CUS-DIAG-DEC-009 | Resolve association through an approved process while preserving relevant history. |
| CUS-DIAG-EX-010 | Duplicate is not confirmed. | CUS-DIAG-DEC-009 | Retain separate records. |
| CUS-DIAG-EX-011 | Customer record requires status change. | CUS-DIAG-DEC-010 | Update record status. |
| CUS-DIAG-EX-012 | Customer information is unavailable to an unauthorized user. | Access control boundary | Follow the authorized access request or support process. |

## 9. Potential Process Improvement Areas

| Improvement ID | Potential Improvement | Expected Benefit |
|---|---|---|
| CUS-DIAG-IMP-001 | Centralized customer repository | Improved customer information availability. |
| CUS-DIAG-IMP-002 | Customer duplicate identification controls | Reduced duplicate record creation. |
| CUS-DIAG-IMP-003 | Standardized customer profile fields | Improved data completeness. |
| CUS-DIAG-IMP-004 | Structured customer requirement capture | Improved property matching. |
| CUS-DIAG-IMP-005 | Customer interaction history linkage | Better relationship continuity. |
| CUS-DIAG-IMP-006 | Controlled customer profile updates | Improved information accuracy. |
| CUS-DIAG-IMP-007 | Customer status management | Better record lifecycle visibility. |
| CUS-DIAG-IMP-008 | Role-based information access | Improved data protection. |
| CUS-DIAG-IMP-009 | Customer record audit history | Improved accountability. |
| CUS-DIAG-IMP-010 | Standardized customer references across processes | Reduced information fragmentation. |

## 10. Diagram Review Checklist

| Review ID | Validation Check | Status |
|---|---|---|
| CUS-REV-001 | Customer information receipt is represented. | Pending |
| CUS-REV-002 | Existing customer search is represented. | Pending |
| CUS-REV-003 | New customer registration is represented. | Pending |
| CUS-REV-004 | Multiple-match handling is represented. | Pending |
| CUS-REV-005 | Existing customer profile review is represented. | Pending |
| CUS-REV-006 | Customer classification is represented. | Pending |
| CUS-REV-007 | Customer property requirements are represented. | Pending |
| CUS-REV-008 | Information verification is represented. | Pending |
| CUS-REV-009 | Duplicate and data conflict handling is represented. | Pending |
| CUS-REV-010 | Customer record status management is represented. | Pending |
| CUS-REV-011 | Customer information retrieval is represented. | Pending |
| CUS-REV-012 | Customer history is considered. | Pending |
| CUS-REV-013 | Related process handoffs are represented. | Pending |
| CUS-REV-014 | Stakeholder validation has been completed. | Pending |

## 11. Assumptions and Limitations

1. The diagram represents a hypothetical AS-IS reference process.
2. Actual customer registration practices have not been verified.
3. Existing customer identification methods have not been confirmed.
4. Existing customer record repositories and systems are unknown.
5. The customer category model is proposed.
6. Duplicate resolution practices require stakeholder validation.
7. Customer information verification rules are not confirmed.
8. The actual customer record lifecycle remains unknown.
9. Customer information access permissions have not been established.
10. The diagram does not imply that all customer information is currently maintained in a centralized repository.
11. The diagram does not establish that automated duplicate detection or record consolidation exists.
12. Mermaid syntax is used for visualization; the document is not a formal BPMN 2.0 model.

## 12. Related Documents

| Document ID | Document Name | Relationship |
|---|---|---|
| PC-PI-002 | Business Problem Analysis and Statement | Establishes potential customer information problems. |
| PC-PI-003 | Business Objectives and Success Measures | Defines customer management objectives and performance measures. |
| PC-PI-004 | Stakeholder Identification and Analysis | Identifies proposed customer management participants. |
| PC-PI-005 | Project Scope Statement | Establishes customer management scope. |
| PC-BAP-005 | Requirements Management Plan | Defines requirements governance and traceability. |
| PC-PA-001 | Business Process Inventory and Analysis Framework | Establishes process hierarchy. |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment | Defines customer process boundaries and dependencies. |
| PC-PA-003 | AS-IS Enquiry Management Process Analysis | Documents customer identification during enquiry handling. |
| PC-PA-005 | AS-IS Lead and Opportunity Management Process Analysis | Documents customer information usage in lead management. |
| PC-PA-007 | AS-IS Follow-up Management Process Analysis | Documents customer information usage in follow-ups. |
| PC-PA-009 | AS-IS Customer Management Process Analysis | Provides the detailed analysis supporting this diagram. |

## 13. Conclusion

This diagram provides a visual representation of the proposed Customer Management workflow, covering customer information receipt, identification, registration, profile management, information verification, record maintenance, retrieval, and process handoffs.

It highlights the major decision points and exception scenarios that need to be considered when evaluating customer information management within the simulated business environment.

The diagram provides a foundation for subsequent AS-IS process validation, gap analysis, future-state process design, and requirements development.

All process activities, roles, and decisions remain subject to stakeholder validation. No actual operational verification or client approval is claimed.

---

**End of Document**

**Document ID:** PC-PA-010  
**Version:** 1.0  
**Prepared By:** Rushikesh Gaikwad – Business Analyst  
**Project:** PropConnect – Real Estate Consultancy Operations Management Platform
# AS-IS Property Owner and Seller Management – Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | AS-IS Property Owner and Seller Management Process Diagram |
| Document ID | PC-PA-014 |
| Version | 1.0 |
| Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Process Group | PG-002 – Property Owner and Seller Management |
| Process IDs | PR-005 to PR-008 |
| Reference Analysis | PC-PA-013 |
| Classification | Simulated Portfolio Case Study |

---

## 1. Purpose

The purpose of this document is to visually represent the proposed AS-IS Property Owner and Seller Management process.

The diagram translates the detailed analysis documented in PC-PA-013 into a structured workflow covering:

- Owner identification and initial contact.
- Existing owner record retrieval and duplicate assessment.
- Owner registration.
- Ownership and representative information capture.
- Owner instructions and property expectations.
- Authorization and supporting information tracking.
- Owner profile and instruction maintenance.
- Owner communication and relationship closure.

The diagram provides a foundation for process validation, gap analysis, future-state design, and requirements development.

**Evidence classification:** This is a hypothetical AS-IS reference model developed for the PropConnect simulated portfolio case study. It is not an observed or stakeholder-validated representation of Vaishnavi Realty's actual operations.

## 2. Process Scope

| Attribute | Details |
|---|---|
| Process Start | A prospective owner or seller approaches the consultancy, or an existing owner requires an update. |
| Process End | Owner information and instructions are recorded, maintained, placed on hold, or withdrawn. |
| Primary Actor | Real Estate Agent |
| Supporting Actors | Sales Manager, Operations Coordinator, Property Owner / Seller |
| Upstream Inputs | Owner enquiry, property information, existing owner records |
| Downstream Processes | Property Acquisition and Management, Agent Assignment, Property Search and Matching, Follow-up Management |
| Reference Document | PC-PA-013 |

## 3. Process Participants

| Participant | Responsibility |
|---|---|
| Property Owner / Seller | Provides personal details, property information, and relevant instructions. |
| Real Estate Agent | Identifies owners, collects information, and manages communication. |
| Operations Coordinator | Supports owner registration and information maintenance. |
| Sales Manager | Oversees owner relationships and escalated matters. |
| Authorized Reviewer | Reviews relevant ownership or authorization information where applicable. |

These roles are proposed for the simulated scenario and do not confirm actual staffing or reporting relationships.

## 4. Diagram Conventions

| Visual Element | Meaning |
|---|---|
| Rounded rectangle | Start or end event |
| Rectangle | Process activity |
| Diamond | Decision gateway |
| Cylinder | Data store |
| Arrow | Sequence flow |
| Subgraph | Functional responsibility area |

**Modeling limitation:** The diagrams use Mermaid flowchart syntax with BPMN-inspired conventions. They are not standards-compliant BPMN 2.0 XML models.

## 5. AS-IS Property Owner and Seller Management Process Flow

### 5.1 Owner Identification and Registration

```mermaid
flowchart TD

    A([Start: Owner or Seller Identified])

    A --> B[Receive Initial Owner Information]

    B --> C[Identify Person Providing Information]

    C --> D{Is Person the Property Owner?}

    D -- Yes --> E[Capture Owner Details]

    D -- No --> F[Capture Representative or Intermediary Details]

    F --> G[Identify Nature of Representation]

    G --> H[Request Relevant Supporting Information]

    H --> I[Record Representation Information]

    E --> J[Search Existing Owner Records]

    I --> J

    J --> K[(Owner Information Repository)]

    K --> L{Does an Existing Owner Record Exist?}

    L -- Yes --> M[Retrieve Existing Owner Record]

    L -- No --> N[Create New Owner Profile]

    M --> O[Review Existing Owner Information]

    N --> P[Record Available Contact Information]

    O --> Q[Assess Potential Duplicate or Conflicting Information]

    P --> Q

    Q --> R{Is Owner Information Consistent?}

    R -- No --> S[Resolve Duplicate or Information Conflict]

    S --> T[Update or Consolidate Owner Information]

    R -- Yes --> U[Confirm Owner Profile Information]

    T --> U

    U --> V[Associate Owner with Relevant Property]

    V --> W[Record Ownership or Representation Relationship]

    W --> X{Is Ownership Information Available?}

    X -- No --> Y[Request Additional Ownership Information]

    Y --> Z[Record Pending Information Status]

    Z --> AA{Can Required Information Be Obtained?}

    AA -- No --> AB[Escalate or Retain Pending Record]

    AB --> AC([End: Ownership Information Pending])

    AA -- Yes --> AD[Update Ownership Information]

    X -- Yes --> AD

    AD --> AE[Record Supporting Information Status]

    AE --> AF([Continue to Owner Instruction Management])
```

### 5.2 Owner Instruction and Authorization Information Flow

```mermaid
flowchart TD

    A([Start: Owner and Property Relationship Identified])

    A --> B[Discuss Owner Requirements]

    B --> C[Identify Intended Transaction Type]

    C --> D{Sale, Rental, or Both?}

    D -- Sale --> E[Capture Expected Selling Price]

    D -- Rental --> F[Capture Expected Rental Amount]

    D -- Both --> G[Capture Sale and Rental Expectations]

    E --> H[Capture Property Availability and Timeline]

    F --> H

    G --> H

    H --> I[Capture Owner Conditions and Instructions]

    I --> J[Review Instruction Completeness]

    J --> K{Are Instructions Complete?}

    K -- No --> L[Request Clarification]

    L --> I

    K -- Yes --> M[Identify Required Supporting Information]

    M --> N{Is Supporting Authorization Information Required?}

    N -- No --> O[Record Instruction Information]

    N -- Yes --> P[Request Supporting Information]

    P --> Q[Record Receipt Status]

    Q --> R{Has Required Information Been Received?}

    R -- No --> S[Retain Outstanding Information]

    S --> T[Create Follow-up Requirement]

    T --> U([End: Supporting Information Pending])

    R -- Yes --> V[Record Review Status]

    V --> W[Refer for Applicable Review]

    W --> X[Record Review Outcome]

    X --> Y[Record Owner Instructions]

    O --> Y

    Y --> Z[(Owner and Instruction Records)]

    Z --> AA[Provide Information to Property Acquisition Process]

    AA --> AB([End: Owner Instructions Recorded])
```

### 5.3 Owner Profile Maintenance and Withdrawal

```mermaid
flowchart TD

    A([Start: Owner Update or Instruction Change])

    A --> B[Retrieve Existing Owner and Property Records]

    B --> C{What Information Requires Change?}

    C -- Contact Details --> D[Collect Updated Contact Information]

    C -- Owner Preferences --> E[Collect Updated Owner Preferences]

    C -- Property Instructions --> F[Collect Revised Property Instructions]

    C -- Representation Details --> G[Collect Revised Representation Information]

    C -- Withdrawal --> H[Confirm Owner Withdrawal Instruction]

    D --> I[Review Proposed Changes]

    E --> I

    F --> I

    G --> I

    I --> J{Are Changes Sufficiently Clear?}

    J -- No --> K[Request Clarification]

    K --> I

    J -- Yes --> L[Update Relevant Owner or Instruction Records]

    L --> M[Record Change Details and Effective Date]

    M --> N[(Owner and Instruction History)]

    N --> O[Notify Relevant Internal Participants]

    O --> P([End: Owner Information Updated])

    H --> Q{Is Withdrawal Confirmed?}

    Q -- No --> R[Retain Existing Instruction]

    R --> S([End: Existing Instruction Retained])

    Q -- Yes --> T[Record Withdrawal Date and Reason]

    T --> U[Update Relevant Property Instruction Status]

    U --> V[Notify Downstream Processes]

    V --> W[Review Other Active Property Instructions]

    W --> X{Does Owner Have Other Active Instructions?}

    X -- Yes --> Y[Retain Owner Profile as Active]

    X -- No --> Z[Review Owner Relationship Status]

    Y --> AA[(Owner and Instruction History)]

    Z --> AB[Update Owner Relationship Status Where Appropriate]

    AB --> AA

    AA --> AC([End: Withdrawal Recorded])
```

## 6. Workflow Explanation

| Stage | Activity | Expected Outcome |
|---|---|---|
| 1 | Receive owner information | Initial owner details are available. |
| 2 | Identify owner or representative | Person's relationship with the property is understood. |
| 3 | Search existing records | Potential existing owner profile is identified. |
| 4 | Register or retrieve owner | Owner profile is available for processing. |
| 5 | Review ownership information | Owner-property relationship is recorded. |
| 6 | Capture owner instructions | Sale or rental expectations are documented. |
| 7 | Assess supporting information needs | Outstanding information is identified. |
| 8 | Record authorization information status | Information receipt and review are traceable. |
| 9 | Maintain owner profile | Contact and preference information remains current. |
| 10 | Maintain property instructions | Changes are recorded against the relevant property. |
| 11 | Manage withdrawal | Withdrawn instructions are reflected in relevant records. |
| 12 | Communicate changes | Downstream processes receive relevant updates. |

## 7. Decision Gateway Register

| Gateway ID | Decision | Positive Path | Alternative Path |
|---|---|---|---|
| OWN-DIAG-DEC-001 | Is the person the property owner? | Capture owner details. | Capture representative information. |
| OWN-DIAG-DEC-002 | Does an existing owner record exist? | Retrieve existing owner record. | Create new owner profile. |
| OWN-DIAG-DEC-003 | Is owner information consistent? | Confirm owner profile information. | Resolve duplicate or conflicting information. |
| OWN-DIAG-DEC-004 | Is ownership information available? | Record supporting information status. | Request additional information. |
| OWN-DIAG-DEC-005 | Can required information be obtained? | Update ownership information. | Escalate or retain pending record. |
| OWN-DIAG-DEC-006 | What transaction type does the owner intend? | Capture relevant sale, rental, or combined expectations. | Not applicable; transaction type must be clarified. |
| OWN-DIAG-DEC-007 | Are owner instructions complete? | Record owner instructions. | Request clarification. |
| OWN-DIAG-DEC-008 | Is supporting authorization information required? | Request and track information. | Record instruction information. |
| OWN-DIAG-DEC-009 | Has required information been received? | Record review status. | Retain outstanding information. |
| OWN-DIAG-DEC-010 | Are proposed changes sufficiently clear? | Update relevant records. | Request clarification. |
| OWN-DIAG-DEC-011 | Is withdrawal confirmed? | Record withdrawal and update relevant instructions. | Retain existing instruction. |
| OWN-DIAG-DEC-012 | Does the owner have other active instructions? | Retain owner profile as active. | Review owner relationship status. |

## 8. Process Handoff Register

| Handoff ID | Source Process | Receiving Process | Information Transferred |
|---|---|---|---|
| OWN-DIAG-HO-001 | Owner and Seller Management | Property Acquisition and Management | Owner profile, property relationship, ownership information, and instructions. |
| OWN-DIAG-HO-002 | Owner and Seller Management | Agent Assignment and Coordination | Owner reference and relevant property activity context. |
| OWN-DIAG-HO-003 | Owner and Seller Management | Follow-up Management | Outstanding owner communication and information requests. |
| OWN-DIAG-HO-004 | Owner and Seller Management | Property Search and Matching | Owner-approved property instructions and availability information. |
| OWN-DIAG-HO-005 | Owner and Seller Management | Site Visit Management | Relevant owner coordination and property access information. |
| OWN-DIAG-HO-006 | Owner and Seller Management | Negotiation Management | Owner expectations and relevant transaction instructions. |
| OWN-DIAG-HO-007 | Owner and Seller Management | Management Reporting | Owner profile and instruction status information. |
| OWN-DIAG-HO-008 | Owner and Seller Management | Property Acquisition and Management | Owner withdrawal or instruction change. |

## 9. Exception and Alternative Flow Register

| Exception ID | Scenario | Potential Handling |
|---|---|---|
| OWN-DIAG-EX-001 | Owner information is incomplete. | Request missing details and retain pending status. |
| OWN-DIAG-EX-002 | Potential duplicate owner is identified. | Review existing records before registration. |
| OWN-DIAG-EX-003 | Person is an intermediary rather than owner. | Capture representation information separately. |
| OWN-DIAG-EX-004 | Multiple owners are involved. | Record applicable owner-property relationships. |
| OWN-DIAG-EX-005 | Ownership information is unavailable. | Retain pending status and request information. |
| OWN-DIAG-EX-006 | Supporting authorization information is outstanding. | Record the outstanding item and initiate follow-up. |
| OWN-DIAG-EX-007 | Owner instructions conflict. | Request clarification before updating active instructions. |
| OWN-DIAG-EX-008 | Owner changes expected price or rental amount. | Update the relevant property instruction and retain history. |
| OWN-DIAG-EX-009 | Owner becomes unreachable. | Record communication attempts and outstanding actions. |
| OWN-DIAG-EX-010 | Owner withdraws one property instruction. | Update that instruction without automatically deactivating the owner profile. |
| OWN-DIAG-EX-011 | Owner has several properties. | Maintain separate owner-property relationships. |
| OWN-DIAG-EX-012 | Representation information changes. | Review and update the relevant relationship information. |
| OWN-DIAG-EX-013 | Downstream process does not receive an update. | Review handoff and communication status. |

## 10. Potential Process Improvement Areas

| Improvement ID | Improvement Opportunity | Expected Benefit |
|---|---|---|
| OWN-DIAG-IMP-001 | Centralized owner profile management | Better information availability. |
| OWN-DIAG-IMP-002 | Duplicate owner detection | Reduced duplicate records. |
| OWN-DIAG-IMP-003 | Owner and representative classification | Clearer relationship information. |
| OWN-DIAG-IMP-004 | Structured owner-property relationships | Improved property traceability. |
| OWN-DIAG-IMP-005 | Standardized owner instruction capture | More consistent information. |
| OWN-DIAG-IMP-006 | Supporting information status tracking | Improved visibility of outstanding items. |
| OWN-DIAG-IMP-007 | Owner instruction change history | Better change traceability. |
| OWN-DIAG-IMP-008 | Owner withdrawal notification | Reduced risk of outdated property instructions. |
| OWN-DIAG-IMP-009 | Owner communication history | Improved relationship continuity. |
| OWN-DIAG-IMP-010 | Role-based owner information access | Better governance and security. |

## 11. Diagram Review Checklist

| Review ID | Validation Check | Status |
|---|---|---|
| OWN-REV-001 | Owner identification and initial contact are represented. | Pending |
| OWN-REV-002 | Owner and representative classification is represented. | Pending |
| OWN-REV-003 | Existing owner record retrieval is represented. | Pending |
| OWN-REV-004 | Duplicate assessment is represented. | Pending |
| OWN-REV-005 | Owner registration is represented. | Pending |
| OWN-REV-006 | Ownership and property relationship information is represented. | Pending |
| OWN-REV-007 | Pending ownership information is represented. | Pending |
| OWN-REV-008 | Sale and rental instructions are represented. | Pending |
| OWN-REV-009 | Supporting information tracking is represented. | Pending |
| OWN-REV-010 | Owner profile maintenance is represented. | Pending |
| OWN-REV-011 | Instruction changes and withdrawal are represented. | Pending |
| OWN-REV-012 | Downstream process handoffs are identified. | Pending |
| OWN-REV-013 | Exception paths are represented. | Pending |
| OWN-REV-014 | Stakeholder validation has been completed. | Pending |

## 12. Assumptions and Limitations

1. This diagram represents a hypothetical AS-IS reference model.
2. Actual owner registration practices have not been verified.
3. Owner and representative classification is a proposed analytical consideration.
4. Ownership and authorization information handling is not a legal verification process.
5. Actual approval responsibilities remain unconfirmed.
6. Owner instruction changes are assumed to require traceability.
7. Property withdrawal is treated separately from owner profile deactivation.
8. Communication channels are not specified because actual practices are unknown.
9. The diagram does not assume that authorization tracking is automated.
10. The diagram does not establish actual data retention or privacy policies.
11. Mermaid is used for visualization and does not constitute formal BPMN 2.0 XML.

## 13. Related Documents

| Document ID | Document Name | Relationship |
|---|---|---|
| PC-PI-002 | Business Problem Analysis and Statement | Establishes potential business problems. |
| PC-PI-003 | Business Objectives and Success Measures | Establishes business objectives. |
| PC-PI-004 | Stakeholder Identification and Analysis | Identifies proposed participants. |
| PC-PA-001 | Business Process Inventory and Analysis Framework | Defines the process hierarchy. |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment | Defines process boundaries and dependencies. |
| PC-PA-009 | AS-IS Customer Management Process Analysis | Provides related individual and contact information context. |
| PC-PA-011 | AS-IS Agent Assignment and Coordination Process Analysis | Defines assignment dependencies. |
| PC-PA-013 | AS-IS Property Owner and Seller Management Process Analysis | Provides detailed analysis supporting this diagram. |

## 14. Conclusion

This diagram provides a visual representation of the proposed Property Owner and Seller Management workflow.

It covers owner identification, registration, ownership and representation information, owner instructions, supporting information tracking, profile maintenance, and withdrawal handling.

The diagram highlights the importance of accurate owner-property relationships and controlled changes to property instructions. These capabilities form an important foundation for property acquisition, property matching, and downstream consultancy activities.

All activities, roles, decision rules, and handoffs remain subject to stakeholder validation. No actual operational verification or client approval is claimed.

---

## 15. Document Review and Approval

| Review Role | Name | Status |
|---|---|---|
| Prepared By – Business Analyst | Rushikesh Gaikwad | Prepared |
| Business Owner / Sponsor | To Be Confirmed | Pending |
| Sales Manager | To Be Confirmed | Pending |
| Operations Representative | To Be Confirmed | Pending |

**Approval Note:** This document is part of a simulated portfolio case study. No actual stakeholder review, client approval, or operational validation is claimed.

---

**End of Document**

**Document ID:** PC-PA-014  
**Version:** 1.0  
**Prepared By:** Rushikesh Gaikwad – Business Analyst  
**Project:** PropConnect – Real Estate Consultancy Operations Management Platform
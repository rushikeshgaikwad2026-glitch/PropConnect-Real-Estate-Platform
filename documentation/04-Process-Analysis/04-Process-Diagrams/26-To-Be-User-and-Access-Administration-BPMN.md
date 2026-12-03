# To-Be User and Access Administration – Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-055 |
| Document Name | To-Be User and Access Administration BPMN |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 24 December 2026 |
| Status | Draft – For Analysis and Validation |
| Process Group | PG-013 – User and Access Administration |
| Related Process IDs | PR-049 to PR-052 |
| Related Analysis | PC-PA-042 – To-Be User and Access Administration Process Design |

---

## 1. Purpose

This document illustrates the proposed future-state User and Access Administration workflow within PropConnect.

The process defines how user accounts are requested, reviewed, created, assigned roles, activated, monitored, modified, suspended and deactivated.

It also illustrates access request validation, role-based permission assignment, access review, exception handling and account lifecycle controls.

The objective is to ensure that users receive appropriate access to the platform according to their responsibilities and approved authorization.

## 2. Process Participants

- Business Owner / Authorized Management
- System Administrator
- Sales Manager
- Operations Coordinator
- Real Estate Agent
- PropConnect Platform
- Internal User

## 3. To-Be Process Flow

```mermaid id="7m2q9k"
flowchart TD
    A([Start: User Access Requirement Identified]) --> B{Access Activity Type}

    B -- New Account --> C[Submit New User Account Request]
    B -- Access Modification --> D[Submit Role or Permission Change Request]
    B -- Temporary Suspension --> E[Submit Account Suspension Request]
    B -- Account Deactivation --> F[Submit Account Deactivation Request]
    B -- Access Review --> G[Initiate Periodic Access Review]

    C --> H[Capture User Details and Business Role]
    D --> I[Capture Existing Account and Requested Changes]
    E --> J[Identify Account and Suspension Reason]
    F --> K[Identify Account and Deactivation Reason]
    G --> L[Retrieve Existing User Accounts and Permissions]

    H --> M[Validate Request Information]
    I --> M
    J --> M
    K --> M
    L --> N[Review Existing Access Configuration]

    M --> O{Request Information Complete?}
    O -- No --> P[Request Missing Information]
    P --> Q[Update Access Request]
    Q --> M

    O -- Yes --> R[Check Requester Authorization]
    R --> S{Requester Authorized?}

    S -- No --> T[Reject Request]
    T --> U[Record Rejection Reason]
    U --> V([End: Request Rejected])

    S -- Yes --> W{Access Activity Type}

    W -- New Account --> X[Check Existing User Account]
    X --> Y{Duplicate Account Identified?}
    Y -- Yes --> Z[Review Existing Account]
    Z --> AA{Existing Account Suitable?}
    AA -- Yes --> AB[Update Existing Account Request or Reject Duplicate]
    AB --> AC([End: Duplicate Request Resolved])
    AA -- No --> AD[Proceed with Controlled Account Creation]

    Y -- No --> AD
    AD --> AE[Determine Appropriate Business Role]
    AE --> AF[Review Role and Permission Requirements]
    AF --> AG[Obtain Required Account Approval]
    AG --> AH{Account Approved?}

    AH -- No --> AI[Record Approval Rejection]
    AI --> V

    AH -- Yes --> AJ[Create User Account]
    AJ --> AK[Generate Unique User ID]
    AK --> AL[Assign Approved Role]
    AL --> AM[Apply Role-Based Permissions]
    AM --> AN[Apply Record-Level Access Restrictions]
    AN --> AO[Configure Secure Authentication]
    AO --> AP[Set Initial Account Status]
    AP --> AQ[Notify User and Authorized Administrator]
    AQ --> AR[Activate Account When Activation Conditions Are Met]
    AR --> AS([End: User Account Created and Activated])

    W -- Access Modification --> AT[Retrieve Existing Role and Permissions]
    AT --> AU[Assess Requested Access Changes]
    AU --> AV{Changes Authorized?}
    AV -- No --> AW[Reject Modification Request]
    AW --> U

    AV -- Yes --> AX[Update Approved Role or Permissions]
    AX --> AY[Revalidate Record-Level Access]
    AY --> AZ[Record Permission Change History]
    AZ --> BA[Notify Relevant User and Administrator]
    BA --> BB([End: Access Modified])

    W -- Temporary Suspension --> BC[Review Suspension Request]
    BC --> BD{Suspension Authorized?}
    BD -- No --> BE[Reject Suspension Request]
    BE --> U

    BD -- Yes --> BF[Change Account Status to Suspended]
    BF --> BG[Restrict Account Access]
    BG --> BH[Preserve Account and Business Record History]
    BH --> BI[Record Suspension Reason and Date]
    BI --> BJ([End: Account Suspended])

    W -- Account Deactivation --> BK[Review Deactivation Request]
    BK --> BL[Check Active Assignments and Pending Activities]
    BL --> BM{Outstanding Activities Identified?}
    BM -- Yes --> BN[Transfer or Reassign Pending Responsibilities]
    BN --> BO[Review Reassignment Completion]
    BO --> BP{Responsibilities Resolved?}
    BP -- No --> BQ[Escalate Outstanding Responsibilities]
    BQ --> BN
    BP -- Yes --> BR[Obtain Deactivation Approval]

    BM -- No --> BR
    BR --> BS{Deactivation Approved?}
    BS -- No --> BT[Reject Deactivation Request]
    BT --> U

    BS -- Yes --> BU[Deactivate User Account]
    BU --> BV[Revoke Active Access]
    BV --> BW[Preserve Historical Business Records and Audit History]
    BW --> BX[Record Deactivation Details]
    BX --> BY([End: Account Deactivated])

    N --> BZ[Compare Current Access with Role Requirements]
    BZ --> CA{Access Still Appropriate?}
    CA -- Yes --> CB[Record Access Review Outcome]
    CB --> CC([End: Access Review Completed])

    CA -- No --> CD[Identify Excessive or Outdated Permissions]
    CD --> CE[Raise Access Correction Request]
    CE --> CF[Obtain Authorized Review Decision]
    CF --> CG{Correction Approved?}
    CG -- No --> CH[Record Review Exception]
    CH --> CC
    CG -- Yes --> CI[Update or Revoke Permissions]
    CI --> CJ[Record Access Review Changes]
    CJ --> CC
```

## 4. Key Process Decisions

| Decision | Description |
|---|---|
| Access Activity Type | Determines whether the request relates to account creation, modification, suspension, deactivation or periodic access review. |
| Request Information Complete? | Checks whether the submitted request contains sufficient information for processing. |
| Requester Authorized? | Confirms that the person submitting the request has the appropriate authority. |
| Duplicate Account Identified? | Checks whether an existing user account may already represent the requested user. |
| Existing Account Suitable? | Determines whether an existing account can be reused or updated instead of creating another account. |
| Account Approved? | Determines whether the proposed account creation has received the required authorization. |
| Changes Authorized? | Checks whether the requested permission or role modification is approved. |
| Suspension Authorized? | Determines whether temporary access suspension is approved. |
| Outstanding Activities Identified? | Checks whether the user has active assignments, pending tasks or responsibilities requiring reassignment. |
| Responsibilities Resolved? | Confirms that required responsibility transfers have been addressed. |
| Deactivation Approved? | Determines whether permanent account deactivation is authorized. |
| Access Still Appropriate? | Checks whether current permissions remain aligned with the user's responsibilities. |
| Correction Approved? | Determines whether identified access changes can be implemented. |

## 5. Key Process Controls

1. Every user account must have a unique User ID.
2. User accounts must be created only through an authorized process.
3. Role assignment must follow approved business responsibilities.
4. Access permissions must follow role-based access control principles.
5. Record-level restrictions must be applied where required.
6. Users must receive only the permissions necessary to perform their assigned responsibilities.
7. Passwords must never be stored in plaintext.
8. Authentication credentials must be protected using secure implementation practices.
9. Account status must be identifiable and maintained throughout its lifecycle.
10. Permission changes must be authorized and recorded.
11. Suspended and deactivated accounts must not retain normal active access.
12. Historical business records must remain available according to retention and access policies.
13. Account deactivation must consider active assignments and pending responsibilities.
14. Reassignment of business activities must be traceable.
15. Periodic access reviews must identify outdated or excessive permissions.
16. Administrative actions must be auditable.
17. Sensitive information must not be exposed to unauthorized users.
18. Privileged administrative access must be restricted and monitored.
19. Temporary suspension must remain distinguishable from permanent deactivation.
20. Changes to role definitions and permission configurations must follow controlled governance.

## 6. Process Boundaries

**Start:** A new user access requirement, account change request, suspension request, deactivation request or periodic access review is initiated.

**End:** The account or permission change is completed, the account is suspended or deactivated, or the access review outcome is recorded.

The process includes:

- User account request handling.
- Account validation and approval.
- Role and permission assignment.
- Authentication configuration.
- Account activation.
- Access modification.
- Temporary suspension.
- Permanent deactivation.
- Responsibility reassignment.
- Periodic access review.
- Audit and access history maintenance.

External customer, buyer, tenant and property owner accounts are not assumed to be included in the initial release unless separately approved through scope management.

## 7. Related Process Groups

| Process Group | Relationship |
|---|---|
| PG-001 – Property Acquisition and Management | Controls access to property inventory and associated information. |
| PG-002 – Property Owner and Seller Management | Protects owner and seller information. |
| PG-003 – Customer Management | Protects customer personal and contact information. |
| PG-004 – Enquiry Management | Controls enquiry visibility and assignment access. |
| PG-005 – Lead and Opportunity Management | Controls opportunity and commercial pipeline access. |
| PG-006 – Agent Assignment and Coordination | Supports authorized agent and manager responsibilities. |
| PG-007 – Follow-up Management | Controls access to assigned follow-up activities. |
| PG-008 – Property Search and Matching | Controls access to property matching and customer requirement information. |
| PG-009 – Site Visit Management | Protects visit schedules and related information. |
| PG-010 – Negotiation Management | Restricts access to sensitive negotiation information. |
| PG-011 – Transaction Management | Protects transaction milestones and commercial details. |
| PG-012 – Management Reporting | Controls reporting visibility and management information access. |

## 8. Diagram Interpretation

The diagram represents the proposed future-state User and Access Administration workflow.

PropConnect is expected to provide centralized user account administration, role-based permissions, access restrictions, account lifecycle management and auditability.

Access should be aligned with approved business responsibilities. A user account being active does not automatically imply unrestricted access to every business record or administrative function.

The process also ensures that user departure or access changes do not cause the loss of historical business records, transaction history or audit information.

This diagram should be read together with PC-PA-042 for detailed role-permission definitions, business rules, data attributes, exceptions, security controls, dependencies and validation criteria.
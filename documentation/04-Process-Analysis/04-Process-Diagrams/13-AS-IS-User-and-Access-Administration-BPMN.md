# AS-IS User and Access Administration – BPMN Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | AS-IS User and Access Administration – BPMN Process Diagram |
| Document ID | PC-PA-028 |
| Document Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Process Group | PG-013 – User and Access Administration |
| Process IDs | PR-049 to PR-052 |
| Related SIPOC | SIPOC-013 |
| Created Date | 01 December 2026 |
| Review Status | Pending Review |
| Approval Status | Pending Approval |

---

## 1. Purpose

This document presents the proposed AS-IS process flow for User and Access Administration at Vaishnavi Realty.

It translates the detailed process analysis documented in PC-PA-027 into a visual workflow covering:

- User registration and account creation.
- User authentication and access management.
- Role and permission administration.
- User account maintenance and deactivation.

The diagram illustrates the interaction between internal users, management, the System Administrator and application support participants.

It also identifies decision points, information handoffs, exceptions and potential control gaps.

## 2. Process Overview

| Attribute | Description |
|---|---|
| Process Group | PG-013 – User and Access Administration |
| Process IDs | PR-049 to PR-052 |
| Process Trigger | New account requirement, login attempt, access change request or account maintenance requirement |
| Primary Participants | Business Owner, Sales Manager, System Administrator, Internal Users |
| Supporting Participants | Operations Coordinator and Application Support Team |
| Primary Inputs | User information, access requests, role requirements and account maintenance instructions |
| Primary Outputs | Active user accounts, authentication results, role assignments, permission updates and account status changes |
| Process Completion | User access is established, maintained, modified or withdrawn as appropriate |

## 3. Process Participants and Responsibilities

| Participant | Responsibilities |
|---|---|
| Business Owner | Provides business-level oversight and authorization for relevant access decisions. |
| Sales Manager | Identifies user access requirements and communicates responsibility changes. |
| System Administrator | Creates accounts, manages roles and permissions, and maintains account status. |
| Operations Coordinator | Supports user information collection and administrative coordination. |
| Internal User | Requests access, authenticates and reports access-related issues. |
| Application Support Team | Investigates technical authentication and access-related issues. |

## 4. AS-IS Process Flow Diagram

The following diagram represents the proposed user and access administration workflow.

```mermaid
flowchart TD

    START([User Access or Account Administration Requirement])

    subgraph MANAGEMENT["Business Owner and Sales Manager"]
        M01["Identify User Access Requirement"]
        M02["Review Business Responsibilities"]
        M03{"Is Access Request Authorized?"}
        M04["Identify Required Role or Permission"]
        M05["Communicate Role or Access Change"]
        M06["Identify Account Suspension or Deactivation Requirement"]
    end

    subgraph USER["Internal User"]
        U01["Provide User Information"]
        U02["Receive Account Activation Information"]
        U03["Open Application"]
        U04["Enter Authentication Credentials"]
        U05["Submit Login Request"]
        U06{"Are Credentials Valid?"}
        U07["Access Permitted Application Functions"]
        U08["Receive Authentication Failure Message"]
        U09["Request Access Assistance"]
        U10["Submit Profile Update Information"]
    end

    subgraph OPERATIONS["Operations Coordinator"]
        O01["Collect Required User Information"]
        O02["Coordinate Missing Information"]
        O03["Communicate User or Responsibility Changes"]
        O04["Review Operational Record Ownership"]
        O05["Coordinate Record Reassignment Where Required"]
    end

    subgraph ADMIN["System Administrator"]
        A01["Receive Account Request"]
        A02["Verify User Information"]
        A03{"Is User Information Complete?"}
        A04["Request Missing Information"]
        A05["Check for Existing Account"]
        A06{"Does Account Already Exist?"}
        A07["Review Existing Account"]
        A08["Create User Account"]
        A09["Determine User Role"]
        A10["Configure Initial Permissions"]
        A11["Activate User Account"]
        A12["Communicate Account Activation"]
        A13["Check Account Status"]
        A14{"Is Account Active?"}
        A15["Grant Authentication Access"]
        A16["Deny Application Access"]
        A17["Receive Role or Permission Change Request"]
        A18["Review Role and Permission Requirements"]
        A19{"Is Role Change Authorized?"}
        A20["Update User Role and Permissions"]
        A21["Validate Access Configuration"]
        A22["Record Administrative Changes"]
        A23["Update User Profile"]
        A24["Review Account Deactivation Requirement"]
        A25["Suspend or Deactivate User Account"]
        A26["Record Account Status Change"]
        A27["Notify Relevant Participants"]
    end

    subgraph SUPPORT["Application Support Team"]
        S01["Receive Authentication or Access Issue"]
        S02["Investigate Technical Issue"]
        S03{"Can Issue Be Resolved?"}
        S04["Apply Appropriate Resolution"]
        S05["Escalate Unresolved Issue"]
    end

    subgraph RECORDS["User and Access Records"]
        R01["Maintain User Account Record"]
        R02["Maintain Role and Permission History"]
        R03["Maintain Account Status History"]
        R04["Retain Relevant Administrative History"]
    end

    END_ACTIVE([User Access Established])
    END_DENIED([Access Request Denied or Held])
    END_UPDATED([User Account or Permissions Updated])
    END_DEACTIVATED([Account Access Withdrawn])
    END_SUPPORT([Access Issue Referred for Further Support])

    START --> M01
    M01 --> O01
    O01 --> U01
    U01 --> O02
    O02 --> A01

    A01 --> A02
    A02 --> A03

    A03 -->|No| A04
    A04 --> O02

    A03 -->|Yes| A05
    A05 --> A06

    A06 -->|Yes| A07
    A07 --> A13

    A06 -->|No| M02
    M02 --> M03

    M03 -->|No| END_DENIED
    M03 -->|Yes| M04
    M04 --> A09

    A09 --> A08
    A08 --> A10
    A10 --> A11
    A11 --> R01
    R01 --> A12
    A12 --> U02

    U02 --> U03
    U03 --> U04
    U04 --> U05
    U05 --> U06

    U06 -->|No| U08
    U08 --> U09
    U09 --> S01
    S01 --> S02
    S02 --> S03

    S03 -->|Yes| S04
    S04 --> U03

    S03 -->|No| S05
    S05 --> END_SUPPORT

    U06 -->|Yes| A13
    A13 --> A14

    A14 -->|No| A16
    A16 --> END_DENIED

    A14 -->|Yes| A15
    A15 --> U07
    U07 --> END_ACTIVE

    START --> M05
    M05 --> A17
    A17 --> A18
    A18 --> A19

    A19 -->|No| END_DENIED
    A19 -->|Yes| A20
    A20 --> A21
    A21 --> R02
    R02 --> A22
    A22 --> END_UPDATED

    START --> U10
    U10 --> A23
    A23 --> R01
    R01 --> END_UPDATED

    START --> M06
    M06 --> A24
    A24 --> A25
    A25 --> A26
    A26 --> R03
    R03 --> O04
    O04 --> O05
    O05 --> A27
    A27 --> R04
    R04 --> END_DEACTIVATED

    A22 --> R04
    A26 --> R04
```

## 5. Process Stage Description

| Stage | Process Activity | Responsible Role | Expected Outcome |
|---|---|---|---|
| 1 | Identify user access requirement | Business Owner / Sales Manager | Access requirement identified |
| 2 | Collect user information | Operations Coordinator / Internal User | Required user information obtained |
| 3 | Verify user information | System Administrator | User information checked |
| 4 | Check for existing account | System Administrator | Existing account identified or new account confirmed |
| 5 | Review access authorization | Business Owner / Sales Manager | Access request assessed |
| 6 | Determine user role | System Administrator / Management | Appropriate role identified |
| 7 | Create user account | System Administrator | Account registered |
| 8 | Configure permissions | System Administrator | Initial permissions configured |
| 9 | Activate account | System Administrator | Account activated |
| 10 | Authenticate user | Internal User / Application | Authentication result established |
| 11 | Grant or deny access | Application | Access decision applied |
| 12 | Handle access issues | System Administrator / Support Team | Access issue investigated |
| 13 | Review role change requests | System Administrator / Management | Requested access change assessed |
| 14 | Update role and permissions | System Administrator | Access configuration modified |
| 15 | Maintain user profile | System Administrator | User information updated |
| 16 | Suspend or deactivate account | System Administrator | Access withdrawn |
| 17 | Review operational record ownership | Operations Coordinator | Pending assignments identified |
| 18 | Retain administrative history | System Administrator | Account and access history maintained |

## 6. Gateway and Decision Register

| Gateway ID | Decision Point | Condition | Yes Path | No Path |
|---|---|---|---|---|
| UAM-DEC-001 | Is user information complete? | Required user information is available. | Continue account verification. | Request missing information. |
| UAM-DEC-002 | Does an account already exist? | A matching user account is identified. | Review the existing account. | Continue account creation. |
| UAM-DEC-003 | Is access request authorized? | Required access authorization is available. | Determine role and create account. | Hold or reject the request. |
| UAM-DEC-004 | Are credentials valid? | Submitted credentials pass authentication. | Check account status. | Deny authentication and initiate issue handling. |
| UAM-DEC-005 | Is account active? | Account status permits authentication. | Grant application access. | Deny access. |
| UAM-DEC-006 | Can the authentication issue be resolved? | Issue can be resolved through available support. | Apply resolution and retry. | Escalate for further support. |
| UAM-DEC-007 | Is role change authorized? | Requested role or permission modification is approved. | Update permissions. | Hold or reject the change. |
| UAM-DEC-008 | Is account deactivation required? | An authorized instruction or applicable condition requires access withdrawal. | Suspend or deactivate account. | Retain the current account status. |

## 7. User Account Lifecycle

| Account Status | Description | Potential Transition |
|---|---|---|
| Requested | Access request initiated. | Under Review, Rejected |
| Under Review | User information and access requirement assessed. | Approved, Rejected |
| Approved | Access request authorized. | Created |
| Created | User account registered. | Activation Pending, Active |
| Activation Pending | Account requires activation. | Active, Suspended |
| Active | Account permits authentication. | Suspended, Deactivated |
| Suspended | Account access temporarily restricted. | Active, Deactivated |
| Deactivated | Account access withdrawn. | Reactivation Review |
| Rejected | Access request not approved. | New Request |
| Reactivation Review | Previous account is being reviewed for possible reactivation. | Active, Rejected |

*Final account states and permitted transitions require validation.*

## 8. Candidate Role and Permission Structure

### 8.1 Candidate Roles

| Role ID | Role | Primary Responsibility |
|---|---|---|
| UROLE-R01 | Business Owner | Business oversight and management decisions |
| UROLE-R02 | Sales Manager | Sales operations and team performance |
| UROLE-R03 | Real Estate Agent | Customer and property-related operational activities |
| UROLE-R04 | Operations Coordinator | Operational administration and coordination |
| UROLE-R05 | System Administrator | User and application administration |

### 8.2 Candidate Permission Categories

| Permission | Description |
|---|---|
| View | View permitted records |
| Create | Create new records |
| Update | Modify permitted records |
| Delete | Delete records where authorized |
| Assign | Assign users and operational activities |
| Approve | Perform designated approval actions |
| Export | Export permitted information |
| Manage Users | Administer user accounts |
| Manage Roles | Configure roles and permissions |
| View Reports | Access authorized reports |
| Manage Configuration | Maintain authorized system configuration |

*The final role-permission matrix will be established during solution design and requirements validation.*

## 9. Process Handoff Register

| Handoff ID | From | To | Information / Handoff | Purpose |
|---|---|---|---|---|
| UAM-HO-001 | Business Owner / Sales Manager | System Administrator | User access requirement | Initiate account creation. |
| UAM-HO-002 | New Internal User | Operations Coordinator / System Administrator | User identity and contact information | Support account registration. |
| UAM-HO-003 | Sales Manager | System Administrator | User responsibilities and role requirement | Determine suitable access. |
| UAM-HO-004 | System Administrator | New Internal User | Account activation information | Enable initial access. |
| UAM-HO-005 | Internal User | Application | Authentication credentials | Authenticate user. |
| UAM-HO-006 | Internal User | Support Team | Authentication or access issue | Resolve access problems. |
| UAM-HO-007 | Sales Manager | System Administrator | Role or permission change request | Modify user access. |
| UAM-HO-008 | System Administrator | Internal User | Access configuration update notification | Communicate access changes. |
| UAM-HO-009 | Management | System Administrator | Account suspension or deactivation instruction | Withdraw access where required. |
| UAM-HO-010 | System Administrator | Operations Coordinator | Account status change information | Support operational continuity. |
| UAM-HO-011 | System Administrator | Management Reporting | User and access administration information | Support management oversight. |

## 10. Exception and Alternative Flow Register

| Exception ID | Scenario | Expected Handling | Potential Impact |
|---|---|---|---|
| UAM-EX-001 | User information is incomplete. | Request missing information. | Account creation delay. |
| UAM-EX-002 | Duplicate account identified. | Review existing account. | Duplicate records. |
| UAM-EX-003 | Access request is not authorized. | Hold or reject request. | Delayed access. |
| UAM-EX-004 | Account creation fails. | Investigate administrative or technical issue. | User onboarding delay. |
| UAM-EX-005 | Account activation fails. | Review activation issue. | User cannot access application. |
| UAM-EX-006 | Incorrect authentication credentials. | Display appropriate authentication failure message. | Access disruption. |
| UAM-EX-007 | Account is suspended or deactivated. | Deny application access. | User cannot perform assigned activities. |
| UAM-EX-008 | Authentication service unavailable. | Refer issue for technical support. | Application access disruption. |
| UAM-EX-009 | Role requirement is unclear. | Seek clarification from management. | Delayed permission configuration. |
| UAM-EX-010 | Incorrect permission assigned. | Review and correct configuration. | Unauthorized or restricted access. |
| UAM-EX-011 | Role change not communicated. | Initiate access review. | Outdated permissions. |
| UAM-EX-012 | Deactivation instruction is delayed. | Escalate for appropriate administrative action. | Continued access risk. |
| UAM-EX-013 | Deactivation fails. | Initiate technical or administrative investigation. | Continued access risk. |
| UAM-EX-014 | User has pending operational assignments. | Coordinate record reassignment. | Operational disruption. |
| UAM-EX-015 | Administrative change history is unavailable. | Investigate and restore traceability where possible. | Reduced accountability. |

## 11. Potential Process Observations

| Observation ID | Potential Observation | Related Process Stage | Potential Business Impact |
|---|---|---|---|
| UAM-OBS-001 | Account creation may depend on manual access requests. | Registration | Delayed provisioning. |
| UAM-OBS-002 | User information may be collected through multiple channels. | Registration | Inconsistent records. |
| UAM-OBS-003 | Role definitions may require standardization. | Role administration | Inconsistent access. |
| UAM-OBS-004 | Authentication issues may require manual support. | Authentication | Access disruption. |
| UAM-OBS-005 | Permissions may not be reviewed regularly. | Permission management | Excessive access risk. |
| UAM-OBS-006 | Responsibility changes may not trigger timely access updates. | Account maintenance | Outdated permissions. |
| UAM-OBS-007 | Account deactivation may depend on manual communication. | Deactivation | Continued access risk. |
| UAM-OBS-008 | Operational assignments may require separate reassignment. | Deactivation | Operational disruption. |
| UAM-OBS-009 | Administrative changes may not have consistently accessible history. | Administration | Reduced accountability. |
| UAM-OBS-010 | Management may have limited visibility into account status. | Monitoring | Reduced oversight. |

## 12. Potential Process Controls

| Control ID | Control Point | Responsible Role | Control Objective |
|---|---|---|---|
| UAM-CTRL-001 | Verify user identity and information | System Administrator | Maintain accurate account records. |
| UAM-CTRL-002 | Check for existing accounts | System Administrator | Prevent unnecessary duplication. |
| UAM-CTRL-003 | Verify access authorization | Authorized Management | Prevent unauthorized account creation. |
| UAM-CTRL-004 | Assign roles based on responsibilities | System Administrator | Support appropriate access. |
| UAM-CTRL-005 | Validate permission configuration | System Administrator | Reduce incorrect access assignment. |
| UAM-CTRL-006 | Enforce authentication | Application | Restrict access to authenticated users. |
| UAM-CTRL-007 | Enforce account status restrictions | Application | Prevent inactive accounts from accessing the system. |
| UAM-CTRL-008 | Review role and permission changes | Authorized Management / System Administrator | Maintain appropriate access. |
| UAM-CTRL-009 | Record administrative changes | System Administrator | Maintain accountability. |
| UAM-CTRL-010 | Review account status during user exit | System Administrator | Ensure timely access withdrawal. |
| UAM-CTRL-011 | Review operational record ownership | Operations Coordinator | Maintain business continuity. |
| UAM-CTRL-012 | Retain relevant account history | System Administrator | Support traceability. |

## 13. Potential Performance Measures

| KPI ID | KPI Name | Measurement Purpose |
|---|---|---|
| UAM-KPI-001 | User Account Creation Time | Measures time required to create an account. |
| UAM-KPI-002 | User Account Creation Completion Rate | Measures completion of valid account requests. |
| UAM-KPI-003 | User Profile Completeness Rate | Measures completeness of user information. |
| UAM-KPI-004 | Role Assignment Accuracy Rate | Measures accuracy of role assignments. |
| UAM-KPI-005 | Access Change Processing Time | Measures time required to process access changes. |
| UAM-KPI-006 | Authentication Success Rate | Measures successful authentication attempts. |
| UAM-KPI-007 | Authentication Failure Rate | Measures failed authentication attempts. |
| UAM-KPI-008 | Access Review Completion Rate | Measures completion of planned access reviews. |
| UAM-KPI-009 | Timely Account Deactivation Rate | Measures timely withdrawal of access. |
| UAM-KPI-010 | Inactive Account Review Rate | Measures review of inactive accounts. |
| UAM-KPI-011 | Unauthorized Access Exception Rate | Measures recorded access-control exceptions. |
| UAM-KPI-012 | Administrative Change Traceability Rate | Measures traceability of administrative changes. |

## 14. Potential Improvement Areas for To-Be Design

| Improvement ID | Potential Improvement | Expected Benefit |
|---|---|---|
| UAM-IO-001 | Standardized user-access request workflow | Consistent account provisioning. |
| UAM-IO-002 | Centralized user account register | Improved account visibility. |
| UAM-IO-003 | Standardized role catalogue | Consistent access assignment. |
| UAM-IO-004 | Role-permission matrix | Clear access boundaries. |
| UAM-IO-005 | Centralized account administration | Reduced administrative fragmentation. |
| UAM-IO-006 | Secure authentication and recovery workflow | Improved security and usability. |
| UAM-IO-007 | Role-change review workflow | More appropriate permissions. |
| UAM-IO-008 | Structured account deactivation procedure | Timely access withdrawal. |
| UAM-IO-009 | User access review capability | Improved access oversight. |
| UAM-IO-010 | Administrative audit trail | Improved accountability. |
| UAM-IO-011 | Operational record reassignment during user exit | Improved continuity. |
| UAM-IO-012 | User and access administration dashboard | Improved management visibility. |

## 15. Diagram Interpretation and Modelling Notes

1. The diagram represents a proposed AS-IS reference workflow and requires validation against actual operating practices.
2. Account creation begins with an identified business access requirement.
3. User information is collected and verified before account creation.
4. Roles and permissions are determined according to business responsibilities and applicable authorization.
5. Authentication is performed when a registered user attempts to access the application.
6. Account status is checked before access is granted.
7. Role and permission changes are processed through an administrative review.
8. User profile information may be updated when relevant details change.
9. Account suspension and deactivation require appropriate administrative handling.
10. Operational record ownership should be reviewed when user responsibilities change or access is withdrawn.
11. Historical business records should not automatically be deleted when an account is deactivated.
12. The diagram uses Mermaid flowchart notation to represent BPMN-inspired activities, decisions and handoffs. It is not a formal BPMN 2.0 XML model.

## 16. Process Validation Checklist

| Validation ID | Validation Item | Status |
|---|---|---|
| UAM-VAL-001 | Confirm user registration and account creation procedure. | Pending Validation |
| UAM-VAL-002 | Confirm account authorization responsibilities. | Pending Validation |
| UAM-VAL-003 | Confirm user identity and information requirements. | Pending Validation |
| UAM-VAL-004 | Confirm authentication and recovery procedures. | Pending Validation |
| UAM-VAL-005 | Confirm user roles and permission boundaries. | Pending Validation |
| UAM-VAL-006 | Confirm role and permission change authorization. | Pending Validation |
| UAM-VAL-007 | Confirm user profile maintenance responsibilities. | Pending Validation |
| UAM-VAL-008 | Confirm account suspension and deactivation procedures. | Pending Validation |
| UAM-VAL-009 | Confirm operational record reassignment requirements. | Pending Validation |
| UAM-VAL-010 | Confirm administrative history and access-review requirements. | Pending Validation |

## 17. Related Documents

| Document ID | Document Name | Relationship |
|---|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework | Defines the process inventory and analysis approach. |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment | Defines the User and Access Administration SIPOC. |
| PC-PA-027 | AS-IS User and Access Administration Process Analysis | Provides the detailed analysis supporting this diagram. |
| PC-PA-025 | AS-IS Management Reporting Process Analysis | Defines downstream management reporting dependencies. |
| PC-PI-004 | Stakeholder Identification and Analysis | Identifies proposed business and technical participants. |
| PC-PI-005 | Project Scope Statement | Defines project scope and boundaries. |
| PC-BAP-005 | Requirements Management Plan | Defines requirements traceability and management. |

## 18. Review and Approval

| Review Role | Reviewer | Status | Date |
|---|---|---|---|
| Business Analyst | Rushikesh Gaikwad | Prepared | 01 December 2026 |
| System Administrator | To be confirmed | Pending Review | TBD |
| Sales Manager | To be confirmed | Pending Review | TBD |
| Business Owner | To be confirmed | Pending Approval | TBD |

## 19. Conclusion

The AS-IS User and Access Administration process diagram provides a visual representation of how internal application accounts may be created, authenticated, assigned roles, maintained and deactivated.

It highlights the importance of controlled access, appropriate authorization, role-based permissions, account lifecycle management and administrative traceability.

With this diagram, the AS-IS process analysis coverage across all 13 identified process groups is complete.

The completed AS-IS process documentation will serve as the foundation for To-Be process modelling, gap analysis and subsequent requirements definition.

**Document End**
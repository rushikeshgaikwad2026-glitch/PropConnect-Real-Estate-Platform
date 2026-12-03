# AS-IS User and Access Administration Process Analysis

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | AS-IS User and Access Administration Process Analysis |
| Document ID | PC-PA-027 |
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

## 1. Purpose of the Document

The purpose of this document is to analyse the proposed AS-IS User and Access Administration processes within Vaishnavi Realty.

User and Access Administration governs how internal users obtain access to business systems, how their identities and roles are maintained, how permissions are assigned, and how access is modified or withdrawn when responsibilities change or users leave the organization.

For the PropConnect platform, this process group is particularly important because the application is expected to maintain business information relating to properties, property owners, customers, enquiries, leads, follow-ups, site visits, negotiations and transactions.

The analysis aims to:

- Understand the user lifecycle from account creation to deactivation.
- Identify the responsibilities involved in user registration and access administration.
- Examine how user roles and permissions may be assigned and maintained.
- Identify authentication and access-control requirements.
- Understand how access changes and user exit scenarios may be handled.
- Identify potential security, accountability and operational control gaps.
- Establish the foundation for To-Be process design and access-management requirements.

## 2. Business Context

Vaishnavi Realty requires internal users to access operational information and perform activities according to their responsibilities.

Different business participants may require different levels of access.

For example:

- Real Estate Agents may need access to their assigned customers, enquiries, follow-ups and property information.
- Operations Coordinators may require access to operational records and coordination activities.
- Sales Managers may require broader visibility into agent activities, leads, performance and transactions.
- Business Owners may require management-level access to reports and business information.
- System Administrators may require administrative capabilities to manage user accounts and system configurations.

Without a defined user and access administration process, there may be a risk of inconsistent account creation, excessive permissions, unauthorized access, inactive accounts remaining accessible and inadequate accountability for changes.

The process analysis therefore considers four connected processes:

| Process ID | Process Name | Description |
|---|---|---|
| PR-049 | User Registration and Account Creation | Covers identification of user access requirements, account creation and initial account activation. |
| PR-050 | User Authentication and Access Management | Covers user login, identity verification, access requests and access-related issues. |
| PR-051 | Role and Permission Administration | Covers role definition, permission assignment, access modification and role-based access administration. |
| PR-052 | User Account Maintenance and Deactivation | Covers user profile updates, account status changes, access review and account deactivation. |

## 3. Process Objectives

The objectives of the User and Access Administration process group are:

1. Ensure that authorized users can obtain access to the business application.
2. Maintain identifiable user accounts for internal business participants.
3. Assign system access according to defined job responsibilities.
4. Restrict access to functions and information that users are not authorized to use.
5. Maintain appropriate authentication and account-security controls.
6. Support changes in user roles, responsibilities and organizational status.
7. Ensure that access is withdrawn when it is no longer required.
8. Maintain accountability for user-account and permission changes.
9. Support appropriate administrative oversight of user access.

## 4. Scope of Process Analysis

### 4.1 In Scope

The analysis covers:

- User access requirement identification.
- User registration and account creation.
- User identity and profile information capture.
- Initial account activation.
- User login and authentication.
- Access-denied and account-related exceptions.
- User role identification and assignment.
- Permission assignment and modification.
- User role changes.
- User profile maintenance.
- Account suspension and deactivation.
- Access review and administrative monitoring.
- User account and access history.
- Administrative responsibilities and control points.

### 4.2 Out of Scope

The following activities are outside the primary scope of this process analysis:

- External customer self-registration and customer portal administration.
- Payroll and employee compensation management.
- Recruitment and employee onboarding as an HR process.
- Enterprise identity-provider implementation.
- Advanced identity governance and privileged access management.
- Biometric authentication infrastructure.
- External organization-wide directory administration.
- Detailed cybersecurity incident response.
- Hardware provisioning and physical access management.

These may be considered separately if required by the business or solution architecture.

## 5. Process Boundaries

### 5.1 Start Boundary

The process begins when:

- A new internal user requires access to the business application.
- An existing user attempts to authenticate.
- A role or permission change is requested.
- A user profile or account status requires maintenance.
- A user leaves the organization or no longer requires access.

### 5.2 End Boundary

The process ends when:

- The required user account is created and activated.
- The user successfully authenticates or the access issue is appropriately handled.
- Required roles and permissions are assigned or modified.
- User information is updated.
- The account is suspended or deactivated.
- The relevant administrative record is updated.

### 5.3 Process Triggers

| Trigger ID | Trigger | Related Process |
|---|---|---|
| UAM-TRG-001 | New internal user requires application access. | PR-049 |
| UAM-TRG-002 | Existing user attempts to access the application. | PR-050 |
| UAM-TRG-003 | User requires a role or permission change. | PR-051 |
| UAM-TRG-004 | User information requires updating. | PR-052 |
| UAM-TRG-005 | User changes job responsibilities. | PR-051 / PR-052 |
| UAM-TRG-006 | User leaves the organization or no longer requires access. | PR-052 |
| UAM-TRG-007 | Access review identifies a potential discrepancy. | PR-051 / PR-052 |

## 6. Stakeholders and Process Participants

| Participant ID | Participant | Responsibilities |
|---|---|---|
| UAM-P-001 | Business Owner | Provides business-level oversight and may authorize significant access decisions. |
| UAM-P-002 | Sales Manager | Identifies access requirements for operational team members and communicates responsibility changes. |
| UAM-P-003 | Operations Coordinator | Coordinates user information and administrative access-related activities where assigned. |
| UAM-P-004 | Real Estate Agent | Uses assigned system functions and reports access-related issues. |
| UAM-P-005 | System Administrator | Creates and maintains user accounts, manages roles and permissions, and supports access administration. |
| UAM-P-006 | New Internal User | Provides required information and requests application access. |
| UAM-P-007 | Existing Internal User | Authenticates, uses assigned functions and requests access changes when necessary. |
| UAM-P-008 | Project / Application Support Team | Supports technical issues relating to application authentication and access functionality. |

## 7. Inputs and Outputs

### 7.1 Process Inputs

| Input ID | Input | Source |
|---|---|---|
| UAM-IN-001 | New user access requirement | Business Owner / Sales Manager |
| UAM-IN-002 | User identity and contact information | New Internal User |
| UAM-IN-003 | User designation and business responsibilities | Sales Manager / Business Owner |
| UAM-IN-004 | Account creation request | Authorized Internal Participant |
| UAM-IN-005 | Authentication credentials | Registered User |
| UAM-IN-006 | Login request | Registered User |
| UAM-IN-007 | Role and permission requirements | Business Owner / Sales Manager |
| UAM-IN-008 | Role modification request | Authorized Internal Participant |
| UAM-IN-009 | User profile update information | Existing Internal User / Authorized Participant |
| UAM-IN-010 | User exit or access withdrawal instruction | Business Owner / Sales Manager |
| UAM-IN-011 | Access-related issue or exception | Existing Internal User |
| UAM-IN-012 | Access review findings | System Administrator / Management |

### 7.2 Process Outputs

| Output ID | Output | Recipient |
|---|---|---|
| UAM-OUT-001 | Created user account | New Internal User |
| UAM-OUT-002 | Account activation confirmation | New Internal User |
| UAM-OUT-003 | Authentication result | Registered User |
| UAM-OUT-004 | Assigned user role | Registered User / System Administrator |
| UAM-OUT-005 | Updated permission configuration | Registered User / System Administrator |
| UAM-OUT-006 | Updated user profile | Relevant Internal Participants |
| UAM-OUT-007 | Suspended or deactivated account | System Administrator / Relevant Management |
| UAM-OUT-008 | Access-related exception record | System Administrator |
| UAM-OUT-009 | User and access administration history | Authorized Management |
| UAM-OUT-010 | Access review findings | Business Owner / Sales Manager |

## 8. Detailed AS-IS Process Analysis

# 8.1 PR-049 – User Registration and Account Creation

### 8.1.1 Process Description

User Registration and Account Creation covers the activities involved in identifying an internal user's need for application access, collecting required user information, creating an account and enabling the user to access the application.

The process is expected to be initiated when an internal business participant requires access to perform assigned responsibilities.

### 8.1.2 Process Participants

- Business Owner
- Sales Manager
- New Internal User
- Operations Coordinator
- System Administrator

### 8.1.3 Detailed Workflow

| Step ID | Activity | Responsible Role | Description | Expected Outcome |
|---|---|---|---|---|
| UREG-001 | Identify access requirement | Business Owner / Sales Manager | Identify a new user who requires application access. | Access requirement identified. |
| UREG-002 | Initiate access request | Authorized Internal Participant | Communicate the need to create a user account. | Account request initiated. |
| UREG-003 | Capture user information | New Internal User / Operations Coordinator | Collect required user details such as name, contact information and designation. | User information available. |
| UREG-004 | Identify business responsibilities | Sales Manager | Identify the user's expected responsibilities and application usage. | Business access requirements identified. |
| UREG-005 | Review access requirement | Authorized Management | Review the need for application access. | Access request assessed. |
| UREG-006 | Verify user information | System Administrator | Check whether required information is available and consistent. | Information completeness assessed. |
| UREG-007 | Check for existing account | System Administrator | Search for an existing user account to avoid unnecessary duplication. | Existing account identified or new account confirmed as required. |
| UREG-008 | Determine user role | System Administrator / Authorized Management | Identify the role required based on business responsibilities. | Proposed user role identified. |
| UREG-009 | Create user account | System Administrator | Register the user in the application. | User account created. |
| UREG-010 | Configure initial access | System Administrator | Assign initial access settings and relevant permissions. | Initial access configured. |
| UREG-011 | Activate account | System Administrator | Enable the account according to the applicable activation procedure. | Account activated. |
| UREG-012 | Communicate account details | System Administrator | Communicate account activation or access instructions through an appropriate channel. | User informed. |
| UREG-013 | Attempt initial login | New Internal User | Access the application using the provided authentication method. | Initial access attempted. |
| UREG-014 | Confirm account availability | System Administrator / New Internal User | Address any initial access issue. | User access established or issue recorded. |

### 8.1.4 Decision Points

| Decision ID | Decision | Condition | Yes Path | No Path |
|---|---|---|---|---|
| UREG-DEC-001 | Is application access required? | User requires application access for assigned responsibilities. | Initiate access request. | Do not create an account. |
| UREG-DEC-002 | Is required user information available? | Required information is complete. | Continue account verification. | Request missing information. |
| UREG-DEC-003 | Does an account already exist? | A matching active or inactive account is identified. | Review the existing account. | Proceed with new account creation. |
| UREG-DEC-004 | Is the access requirement authorized? | Required authorization is available according to the applicable procedure. | Proceed with account creation. | Hold or reject the request. |
| UREG-DEC-005 | Is the account successfully activated? | Account activation is completed. | Communicate access instructions. | Investigate activation issue. |

### 8.1.5 Potential Exceptions

| Exception ID | Exception Scenario | Expected Handling | Potential Impact |
|---|---|---|---|
| UREG-EX-001 | User information is incomplete. | Request missing details. | Account creation delay. |
| UREG-EX-002 | Duplicate user account is identified. | Review the existing account before creating another. | Duplicate account records. |
| UREG-EX-003 | Access request lacks authorization. | Hold the request for appropriate review. | Delayed access. |
| UREG-EX-004 | User role is unclear. | Seek clarification from the relevant manager. | Incorrect permission assignment. |
| UREG-EX-005 | Account creation fails. | Refer the issue for administrative or technical investigation. | User onboarding delay. |
| UREG-EX-006 | Account activation fails. | Investigate the activation issue and communicate the outcome. | User unable to access the application. |
| UREG-EX-007 | User does not receive account instructions. | Verify the communication channel and resend through an appropriate method. | Delayed initial access. |

### 8.1.6 Potential Business Rules

| Rule ID | Business Rule |
|---|---|
| UREG-BR-001 | A user account should be created only when there is a valid business requirement for application access. |
| UREG-BR-002 | Required user information should be available before account creation. |
| UREG-BR-003 | Existing user records should be checked before creating a new account. |
| UREG-BR-004 | A user's role should be determined according to assigned business responsibilities. |
| UREG-BR-005 | Account creation and activation should be performed by an authorized administrative participant. |
| UREG-BR-006 | Initial access information should be communicated through an appropriate and secure method. |
| UREG-BR-007 | User account details should be maintained accurately. |

---

# 8.2 PR-050 – User Authentication and Access Management

### 8.2.1 Process Description

User Authentication and Access Management covers the activities involved when an existing user attempts to access the application.

The process includes credential submission, identity verification, access evaluation, successful login and handling of authentication-related exceptions.

### 8.2.2 Process Participants

- Registered User
- System Administrator
- Application Support Team

### 8.2.3 Detailed Workflow

| Step ID | Activity | Responsible Role | Description | Expected Outcome |
|---|---|---|---|---|
| UAUTH-001 | Open application | Registered User | Navigate to the application login interface. | Login interface accessed. |
| UAUTH-002 | Enter login information | Registered User | Provide the required authentication credentials. | Authentication information submitted. |
| UAUTH-003 | Submit login request | Registered User | Submit the credentials for verification. | Authentication request initiated. |
| UAUTH-004 | Validate credentials | Application / Authentication Mechanism | Verify the submitted credentials. | Credential verification result generated. |
| UAUTH-005 | Check account status | Application / Authentication Mechanism | Determine whether the account is active and permitted to authenticate. | Account eligibility assessed. |
| UAUTH-006 | Evaluate authentication result | Application | Determine whether authentication is successful. | Authentication outcome established. |
| UAUTH-007 | Grant application access | Application | Allow the authenticated user to access permitted application functions. | User enters the application. |
| UAUTH-008 | Display access restriction | Application | Display an appropriate message when authentication or account validation fails. | User informed of access issue. |
| UAUTH-009 | Initiate recovery or support request | Registered User | Seek assistance when credentials or account access cannot be resolved. | Access issue reported. |
| UAUTH-010 | Review access issue | System Administrator / Support Team | Investigate the reported authentication issue. | Issue assessed. |
| UAUTH-011 | Resolve access issue | System Administrator / Support Team | Apply an appropriate administrative or technical resolution. | Access issue addressed. |
| UAUTH-012 | Record relevant access event | Application / System Administrator | Maintain relevant authentication or administrative history according to available controls. | Access history maintained. |

### 8.2.4 Decision Points

| Decision ID | Decision | Condition | Yes Path | No Path |
|---|---|---|---|---|
| UAUTH-DEC-001 | Are credentials valid? | Submitted authentication credentials are verified. | Check account status. | Deny authentication and display an appropriate message. |
| UAUTH-DEC-002 | Is the account active? | Account is eligible for application access. | Grant permitted application access. | Deny access and communicate the account restriction. |
| UAUTH-DEC-003 | Can the access issue be resolved through the available recovery process? | The issue can be addressed through the applicable recovery procedure. | Complete recovery and retry authentication. | Refer the issue for administrative support. |
| UAUTH-DEC-004 | Is additional administrative intervention required? | The reported issue requires administrative or technical investigation. | Initiate investigation. | Close the issue after appropriate resolution. |

### 8.2.5 Potential Exceptions

| Exception ID | Exception Scenario | Expected Handling | Potential Impact |
|---|---|---|---|
| UAUTH-EX-001 | Incorrect credentials are entered. | Display an authentication failure message. | User cannot access the application. |
| UAUTH-EX-002 | User has forgotten authentication credentials. | Initiate the applicable recovery procedure. | Temporary access disruption. |
| UAUTH-EX-003 | Account is inactive or suspended. | Deny access and refer the issue for appropriate review. | User cannot perform assigned work. |
| UAUTH-EX-004 | Authentication service is unavailable. | Record or communicate the issue and initiate technical support. | Application access disruption. |
| UAUTH-EX-005 | User encounters repeated authentication failures. | Apply applicable security controls and review the issue. | Potential security risk or account restriction. |
| UAUTH-EX-006 | User attempts to access an unauthorized function. | Restrict access to the function. | Access limitation. |
| UAUTH-EX-007 | User session expires. | Require the user to authenticate again. | Interrupted activity. |
| UAUTH-EX-008 | Access issue remains unresolved. | Escalate to the responsible support or administrative participant. | Extended access disruption. |

### 8.2.6 Potential Business Rules

| Rule ID | Business Rule |
|---|---|
| UAUTH-BR-001 | Application access should be granted only after successful authentication. |
| UAUTH-BR-002 | Inactive or suspended accounts should not be permitted to access the application. |
| UAUTH-BR-003 | Users should access only functions permitted by their assigned roles and permissions. |
| UAUTH-BR-004 | Authentication failure should not disclose sensitive account or security information. |
| UAUTH-BR-005 | Authentication credentials should be handled securely. |
| UAUTH-BR-006 | Access-related issues should be referred through an appropriate support process. |
| UAUTH-BR-007 | Relevant authentication and administrative events should be recorded where supported by the system. |

---

# 8.3 PR-051 – Role and Permission Administration

### 8.3.1 Process Description

Role and Permission Administration covers the activities involved in defining, assigning, reviewing and modifying the application access rights associated with internal users.

The process is important because different users perform different business activities and should not automatically receive identical access.

A role may represent a defined set of responsibilities, while permissions determine the specific application functions and information available to a user.

### 8.3.2 Process Participants

- Business Owner
- Sales Manager
- System Administrator
- Existing Internal User
- Operations Coordinator

### 8.3.3 Detailed Workflow

| Step ID | Activity | Responsible Role | Description | Expected Outcome |
|---|---|---|---|---|
| UROLE-001 | Identify role requirement | Sales Manager / Business Owner | Determine the user's business responsibilities and access needs. | Role requirement identified. |
| UROLE-002 | Initiate role assignment or change request | Authorized Internal Participant | Communicate the required role or permission change. | Change request initiated. |
| UROLE-003 | Review requested responsibilities | Sales Manager | Review the user's operational responsibilities. | Responsibilities assessed. |
| UROLE-004 | Identify suitable role | System Administrator / Authorized Management | Determine the appropriate application role. | Role identified. |
| UROLE-005 | Review required permissions | System Administrator | Assess the functions and information required for the role. | Permission requirements identified. |
| UROLE-006 | Check authorization | Authorized Management | Confirm that the requested access change is permitted. | Authorization outcome established. |
| UROLE-007 | Configure role permissions | System Administrator | Apply the relevant permission configuration. | Permissions configured. |
| UROLE-008 | Assign role to user | System Administrator | Associate the selected role with the user account. | User role updated. |
| UROLE-009 | Validate access configuration | System Administrator | Review the resulting access configuration. | Access configuration checked. |
| UROLE-010 | Communicate access change | System Administrator | Inform the relevant user or manager of the change. | Access change communicated. |
| UROLE-011 | Review role effectiveness | Sales Manager / System Administrator | Assess whether the assigned access remains appropriate. | Role suitability reviewed. |
| UROLE-012 | Record role and permission changes | System Administrator | Maintain relevant administrative history. | Change history maintained. |

### 8.3.4 Candidate Role Catalogue

The following roles represent the initial role concepts for analysis. Final role names, permission boundaries and access policies require validation.

| Role ID | Candidate Role | Primary Responsibility | Indicative Access Requirement |
|---|---|---|---|
| UROLE-R01 | Business Owner | Business oversight and management decisions. | Management-level access and reporting visibility. |
| UROLE-R02 | Sales Manager | Sales operations, agent coordination and performance monitoring. | Broad operational access within assigned management responsibilities. |
| UROLE-R03 | Real Estate Agent | Customer, enquiry, property matching, follow-up and site visit activities. | Operational access appropriate to assigned responsibilities. |
| UROLE-R04 | Operations Coordinator | Operational administration and coordination. | Access to relevant operational records and administrative functions. |
| UROLE-R05 | System Administrator | User accounts, roles, permissions and system administration. | Administrative access required for system configuration. |

### 8.3.5 Candidate Permission Categories

| Permission ID | Permission Category | Description |
|---|---|---|
| UROLE-P01 | View | View permitted records and information. |
| UROLE-P02 | Create | Create new records. |
| UROLE-P03 | Update | Modify permitted records. |
| UROLE-P04 | Delete | Delete records where specifically authorized. |
| UROLE-P05 | Assign | Assign users, enquiries, leads or activities. |
| UROLE-P06 | Approve | Perform designated approval activities. |
| UROLE-P07 | Export | Export permitted business information. |
| UROLE-P08 | Manage Users | Create, update, suspend or deactivate user accounts. |
| UROLE-P09 | Manage Roles | Configure roles and permissions. |
| UROLE-P10 | View Reports | Access authorized operational and management reports. |
| UROLE-P11 | Manage Configuration | Maintain designated application configuration settings. |

*This is a candidate permission catalogue, not an approved role-permission matrix.*

### 8.3.6 Decision Points

| Decision ID | Decision | Condition | Yes Path | No Path |
|---|---|---|---|---|
| UROLE-DEC-001 | Is the role change required? | User responsibilities require a new or modified access role. | Initiate role change. | Retain existing role. |
| UROLE-DEC-002 | Is the requested role appropriate? | The role aligns with the user's business responsibilities. | Review permissions. | Request clarification or select another role. |
| UROLE-DEC-003 | Is the permission request authorized? | Required authorization is available. | Apply permission changes. | Hold or reject the request. |
| UROLE-DEC-004 | Is the access configuration correct? | Assigned permissions match the approved access requirement. | Communicate the change. | Correct the configuration. |
| UROLE-DEC-005 | Are existing permissions still required? | Current permissions remain relevant to user responsibilities. | Retain appropriate permissions. | Initiate permission modification or withdrawal. |

### 8.3.7 Potential Exceptions

| Exception ID | Exception Scenario | Expected Handling | Potential Impact |
|---|---|---|---|
| UROLE-EX-001 | Role requirement is unclear. | Seek clarification from the relevant manager. | Delayed access configuration. |
| UROLE-EX-002 | Requested permission exceeds assigned responsibility. | Refer for authorization and review. | Potential excessive access. |
| UROLE-EX-003 | Role is not available in the application. | Refer for administrative configuration review. | Delayed role assignment. |
| UROLE-EX-004 | Incorrect permission is assigned. | Review and correct the access configuration. | Unauthorized or restricted access. |
| UROLE-EX-005 | User changes responsibilities without an access update. | Initiate a role review. | Inappropriate access may remain. |
| UROLE-EX-006 | Permission change is not authorized. | Hold or reject the requested change. | Delayed access modification. |
| UROLE-EX-007 | Conflicting permissions are identified. | Review the role configuration and resolve the conflict. | Inconsistent access control. |
| UROLE-EX-008 | Administrative change is not recorded. | Review available history and update the administrative record where possible. | Reduced accountability. |

### 8.3.8 Potential Business Rules

| Rule ID | Business Rule |
|---|---|
| UROLE-BR-001 | User roles should reflect assigned business responsibilities. |
| UROLE-BR-002 | Permissions should be assigned according to the user's authorized role. |
| UROLE-BR-003 | Users should not receive permissions beyond their approved business requirements. |
| UROLE-BR-004 | Changes to roles and permissions should follow an appropriate authorization process. |
| UROLE-BR-005 | Role changes should be reviewed when user responsibilities change. |
| UROLE-BR-006 | Administrative users should have clearly defined responsibilities for role and permission management. |
| UROLE-BR-007 | Access changes should be recorded for accountability where supported by the system. |
| UROLE-BR-008 | Sensitive administrative permissions should be restricted to authorized users. |

---

# 8.4 PR-052 – User Account Maintenance and Deactivation

### 8.4.1 Process Description

User Account Maintenance and Deactivation covers activities required to maintain accurate user information and ensure that application access remains appropriate throughout the user's relationship with the organization.

The process includes user profile updates, changes in responsibilities, account suspension, access review and account deactivation.

It also considers situations where an account should no longer be permitted to access business information.

### 8.4.2 Process Participants

- Existing Internal User
- Sales Manager
- Business Owner
- Operations Coordinator
- System Administrator

### 8.4.3 Detailed Workflow

| Step ID | Activity | Responsible Role | Description | Expected Outcome |
|---|---|---|---|---|
| UACC-001 | Identify account maintenance requirement | Existing User / Authorized Management | Identify the need to update user information or account status. | Maintenance requirement identified. |
| UACC-002 | Initiate update request | Existing User / Sales Manager | Communicate the required account change. | Update request initiated. |
| UACC-003 | Capture updated information | Existing Internal User / Operations Coordinator | Collect the revised user information. | Updated information available. |
| UACC-004 | Review update request | System Administrator | Review the requested account change. | Request assessed. |
| UACC-005 | Verify updated information | System Administrator | Check the information before applying the update. | Information validated. |
| UACC-006 | Update user profile | System Administrator | Modify the relevant account information. | Profile updated. |
| UACC-007 | Identify responsibility change | Sales Manager / Business Owner | Identify whether the user's role or responsibilities have changed. | Responsibility change assessed. |
| UACC-008 | Initiate access review | System Administrator / Authorized Management | Review whether existing access remains appropriate. | Access reviewed. |
| UACC-009 | Apply required role or permission change | System Administrator | Modify access where necessary. | Permissions updated. |
| UACC-010 | Identify account suspension or deactivation requirement | Authorized Management | Determine whether access should be restricted or withdrawn. | Account status requirement identified. |
| UACC-011 | Review deactivation instruction | System Administrator | Confirm the applicable instruction and required account action. | Deactivation request assessed. |
| UACC-012 | Suspend or deactivate account | System Administrator | Change the account status and restrict further access as appropriate. | Account access withdrawn. |
| UACC-013 | Review relevant account ownership and records | Authorized Internal Participant | Identify relevant business records and reassignment needs. | Operational continuity assessed. |
| UACC-014 | Record account status change | System Administrator | Maintain relevant administrative history. | Account status change recorded. |
| UACC-015 | Communicate account update | System Administrator / Operations Coordinator | Notify relevant participants where appropriate. | Relevant participants informed. |

### 8.4.4 Decision Points

| Decision ID | Decision | Condition | Yes Path | No Path |
|---|---|---|---|---|
| UACC-DEC-001 | Is the requested profile update valid? | Updated information is sufficiently verified. | Apply the profile update. | Request clarification or additional information. |
| UACC-DEC-002 | Have user responsibilities changed? | User's business responsibilities have changed. | Initiate role and permission review. | Retain existing role configuration. |
| UACC-DEC-003 | Are current permissions still appropriate? | Existing access remains aligned with responsibilities. | Retain appropriate permissions. | Modify permissions. |
| UACC-DEC-004 | Is account suspension or deactivation required? | Authorized instruction or applicable business condition requires access withdrawal. | Initiate account status change. | Maintain the account's current status. |
| UACC-DEC-005 | Is the account deactivation completed? | Account access has been successfully withdrawn. | Record and communicate the status change. | Investigate the deactivation issue. |
| UACC-DEC-006 | Are business records assigned to the departing user? | Existing assignments or responsibilities require reassignment. | Coordinate reassignment. | Complete account closure activities. |

### 8.4.5 Potential Exceptions

| Exception ID | Exception Scenario | Expected Handling | Potential Impact |
|---|---|---|---|
| UACC-EX-001 | Updated user information is incomplete. | Request clarification. | Delayed profile maintenance. |
| UACC-EX-002 | User information is inconsistent. | Verify the correct information before updating. | Incorrect account information. |
| UACC-EX-003 | Role changes are not communicated. | Identify the discrepancy during access review. | Inappropriate permissions may remain. |
| UACC-EX-004 | Account deactivation instruction is delayed. | Escalate for timely administrative action. | Continued access after it is no longer required. |
| UACC-EX-005 | Account deactivation fails. | Initiate technical or administrative investigation. | Continued access risk. |
| UACC-EX-006 | User has pending business assignments. | Coordinate reassignment to an appropriate participant. | Operational disruption. |
| UACC-EX-007 | Inactive accounts remain in the user register. | Review account status and update administrative records. | Inaccurate user records. |
| UACC-EX-008 | User account is suspended incorrectly. | Review the account status and resolve the issue through an authorized procedure. | Unnecessary access disruption. |
| UACC-EX-009 | Historical account activity is required after deactivation. | Retain relevant records according to applicable retention requirements. | Reduced auditability if records are unavailable. |
| UACC-EX-010 | Access review identifies an unknown or unnecessary permission. | Investigate and modify the permission where authorized. | Potential excessive access. |

### 8.4.6 Potential Business Rules

| Rule ID | Business Rule |
|---|---|
| UACC-BR-001 | User profile information should be maintained accurately. |
| UACC-BR-002 | Changes to user responsibilities should trigger an appropriate access review. |
| UACC-BR-003 | Permissions should be modified when they are no longer required. |
| UACC-BR-004 | Account suspension or deactivation should follow an authorized procedure. |
| UACC-BR-005 | Deactivated accounts should not be permitted to authenticate. |
| UACC-BR-006 | Pending operational responsibilities should be reviewed when a user leaves or changes roles. |
| UACC-BR-007 | Relevant account and access history should be retained according to applicable business and compliance requirements. |
| UACC-BR-008 | Account deactivation should not automatically result in the deletion of historical business records. |
| UACC-BR-009 | Account status changes should be communicated to relevant participants where necessary. |

---

## 9. Candidate User Account Lifecycle

The following represents the proposed lifecycle states for analysis and validation.

| Status ID | Account Status | Description | Potential Next Status |
|---|---|---|---|
| UAM-STS-001 | Requested | Account access has been requested. | Under Review, Rejected |
| UAM-STS-002 | Under Review | User information and access requirements are being assessed. | Approved, Rejected |
| UAM-STS-003 | Approved | Access request has been authorized. | Created |
| UAM-STS-004 | Created | User account has been registered. | Active, Activation Pending |
| UAM-STS-005 | Activation Pending | Account requires activation or initial setup. | Active, Suspended |
| UAM-STS-006 | Active | User is permitted to authenticate according to assigned access. | Suspended, Deactivated |
| UAM-STS-007 | Suspended | Access has been temporarily restricted. | Active, Deactivated |
| UAM-STS-008 | Deactivated | Account access has been withdrawn. | Reactivation Review |
| UAM-STS-009 | Rejected | Access request has not been approved. | New Request |
| UAM-STS-010 | Reactivation Review | A previously deactivated account is being reviewed for possible reactivation. | Active, Rejected |

*The final account lifecycle, permitted transitions and retention behaviour require validation.*

## 10. Candidate User Information and Data Requirements

| Data ID | Data Attribute | Description | Related Process |
|---|---|---|---|
| UAM-D-001 | User ID | Unique identifier for the user account. | PR-049 |
| UAM-D-002 | Full Name | User's full name. | PR-049 |
| UAM-D-003 | Email Address | User's registered email address. | PR-049 / PR-050 |
| UAM-D-004 | Contact Number | User's registered contact number. | PR-049 |
| UAM-D-005 | Designation | User's business designation. | PR-049 / PR-051 |
| UAM-D-006 | Department / Team | Organizational grouping where applicable. | PR-049 / PR-052 |
| UAM-D-007 | Assigned Role | Role associated with the user. | PR-049 / PR-051 |
| UAM-D-008 | Assigned Permissions | Permissions available to the user. | PR-051 |
| UAM-D-009 | Account Status | Current status of the user account. | PR-049 / PR-052 |
| UAM-D-010 | Account Creation Date | Date the account was created. | PR-049 |
| UAM-D-011 | Account Activation Date | Date the account became active. | PR-049 |
| UAM-D-012 | Last Login Date | Most recent successful login, where captured. | PR-050 |
| UAM-D-013 | Authentication Failure Information | Relevant authentication failure details, where captured. | PR-050 |
| UAM-D-014 | Role Assignment Date | Date the role was assigned. | PR-051 |
| UAM-D-015 | Permission Change Date | Date permissions were modified. | PR-051 |
| UAM-D-016 | Account Suspension Date | Date account access was suspended. | PR-052 |
| UAM-D-017 | Account Deactivation Date | Date account access was withdrawn. | PR-052 |
| UAM-D-018 | Access Request Reference | Reference associated with an access request. | PR-049 / PR-051 |
| UAM-D-019 | Authorization Reference | Reference to the relevant authorization. | PR-049 / PR-051 / PR-052 |
| UAM-D-020 | Administrative Action History | Record of relevant administrative changes. | PR-049 to PR-052 |
| UAM-D-021 | Created By | User or administrator responsible for account creation. | PR-049 |
| UAM-D-022 | Updated By | User or administrator responsible for the latest update. | PR-052 |
| UAM-D-023 | Deactivation Reason | Reason for account deactivation. | PR-052 |
| UAM-D-024 | Assigned Business Records | Relevant operational records assigned to the user. | PR-052 |

*Credential secrets, such as passwords, must not be stored as ordinary readable user-profile information. Authentication data must be protected using an appropriate secure authentication mechanism.*

## 11. Candidate Access-Control Considerations

The following control concepts should be considered during future solution design.

| Control ID | Control Concept | Description |
|---|---|---|
| UAM-CTRL-001 | Unique User Identity | Each internal user should have an identifiable account. |
| UAM-CTRL-002 | Role-Based Access | Access should be assigned according to defined user roles. |
| UAM-CTRL-003 | Least Privilege | Users should receive only the access required for their responsibilities. |
| UAM-CTRL-004 | Authorization of Access Changes | Role and permission changes should follow an appropriate authorization process. |
| UAM-CTRL-005 | Account Status Enforcement | Inactive, suspended and deactivated accounts should be restricted appropriately. |
| UAM-CTRL-006 | Authentication Protection | Authentication credentials and related information should be protected. |
| UAM-CTRL-007 | Administrative Accountability | Relevant account and permission changes should be traceable. |
| UAM-CTRL-008 | Access Review | User access should be reviewed when responsibilities change and at appropriate intervals. |
| UAM-CTRL-009 | Timely Deactivation | Access should be withdrawn when no longer required. |
| UAM-CTRL-010 | Record Ownership Review | Operational assignments should be reviewed when user accounts are deactivated. |
| UAM-CTRL-011 | Administrative Access Restriction | System administration permissions should be limited to authorized users. |
| UAM-CTRL-012 | Historical Record Retention | Business records should remain available according to applicable retention requirements. |

## 12. Potential Process Observations

The following observations represent candidate areas for validation.

| Observation ID | Potential Observation | Related Process | Potential Business Impact |
|---|---|---|---|
| UAM-OBS-001 | User account creation may depend on manual communication of access requirements. | PR-049 | Delayed account provisioning. |
| UAM-OBS-002 | User information may be collected through different communication channels. | PR-049 | Inconsistent user records. |
| UAM-OBS-003 | Role definitions may not be consistently documented. | PR-049 / PR-051 | Inconsistent access assignment. |
| UAM-OBS-004 | Account creation and permission assignment may be performed as separate administrative activities. | PR-049 / PR-051 | Increased administrative effort. |
| UAM-OBS-005 | Authentication issues may require manual intervention. | PR-050 | Delayed access recovery. |
| UAM-OBS-006 | Access permissions may not be reviewed regularly. | PR-051 | Excessive or outdated access. |
| UAM-OBS-007 | Role changes may not always be communicated promptly. | PR-051 / PR-052 | Users may retain inappropriate permissions. |
| UAM-OBS-008 | Account deactivation may depend on timely communication from management. | PR-052 | Continued access risk. |
| UAM-OBS-009 | Operational records assigned to departing users may require manual reassignment. | PR-052 | Operational disruption. |
| UAM-OBS-010 | Administrative changes may not have a consistently accessible history. | PR-049 to PR-052 | Reduced accountability. |
| UAM-OBS-011 | Inactive accounts may remain in administrative records without periodic review. | PR-052 | Inaccurate account inventory. |
| UAM-OBS-012 | Management may have limited visibility into user access and account status. | PR-051 / PR-052 | Reduced access oversight. |

## 13. Potential Root Causes

| Root Cause ID | Potential Root Cause | Related Observation |
|---|---|---|
| UAM-RCA-001 | Absence of a standardized user-access request procedure. | UAM-OBS-001 |
| UAM-RCA-002 | Lack of standardized user information capture. | UAM-OBS-002 |
| UAM-RCA-003 | Undefined or inconsistently maintained role catalogue. | UAM-OBS-003 |
| UAM-RCA-004 | Separation between account provisioning and permission configuration. | UAM-OBS-004 |
| UAM-RCA-005 | Limited self-service or structured authentication recovery capabilities. | UAM-OBS-005 |
| UAM-RCA-006 | Absence of a defined periodic access-review process. | UAM-OBS-006 |
| UAM-RCA-007 | Insufficient communication of organizational responsibility changes. | UAM-OBS-007 |
| UAM-RCA-008 | Delayed communication of user exit or access withdrawal requirements. | UAM-OBS-008 |
| UAM-RCA-009 | Lack of a structured process for reassignment of operational records. | UAM-OBS-009 |
| UAM-RCA-010 | Limited administrative change-history controls. | UAM-OBS-010 |

## 14. Potential Business Impacts

| Impact ID | Business Impact | Description |
|---|---|---|
| UAM-IMP-001 | Delayed User Onboarding | Users may not receive application access when required. |
| UAM-IMP-002 | Inconsistent User Records | Incomplete or inconsistent account information may affect administration. |
| UAM-IMP-003 | Unauthorized Access Risk | Inappropriate permissions may expose business information. |
| UAM-IMP-004 | Operational Disruption | Users may be unable to perform assigned activities. |
| UAM-IMP-005 | Excessive Administrative Effort | Manual account and permission changes may increase administrative workload. |
| UAM-IMP-006 | Reduced Accountability | Limited change history may make access decisions difficult to trace. |
| UAM-IMP-007 | Continued Access Risk | Former or reassigned users may retain access longer than necessary. |
| UAM-IMP-008 | Data Confidentiality Risk | Inadequate access restrictions may expose sensitive business information. |
| UAM-IMP-009 | Incomplete Operational Ownership | Business records may remain assigned to inactive users. |
| UAM-IMP-010 | Limited Management Oversight | Management may have insufficient visibility into user access and account status. |

## 15. Potential Performance Measures

| KPI ID | KPI Name | Measurement Purpose | Indicative Formula |
|---|---|---|---|
| UAM-KPI-001 | User Account Creation Time | Measures time required to create a user account. | Total account creation duration / Number of accounts created |
| UAM-KPI-002 | User Account Creation Completion Rate | Measures completion of valid account requests. | Completed account requests / Total valid account requests × 100 |
| UAM-KPI-003 | User Profile Completeness Rate | Measures completeness of user profile information. | Complete user profiles / Total user profiles × 100 |
| UAM-KPI-004 | Role Assignment Accuracy Rate | Measures whether assigned roles match approved requirements. | Correct role assignments / Total reviewed assignments × 100 |
| UAM-KPI-005 | Access Change Processing Time | Measures time required to implement authorized access changes. | Total access change processing duration / Number of changes |
| UAM-KPI-006 | Authentication Success Rate | Measures successful authentication attempts. | Successful authentication attempts / Total authentication attempts × 100 |
| UAM-KPI-007 | Authentication Failure Rate | Measures unsuccessful authentication attempts. | Failed authentication attempts / Total authentication attempts × 100 |
| UAM-KPI-008 | Access Review Completion Rate | Measures completion of planned access reviews. | Completed access reviews / Planned access reviews × 100 |
| UAM-KPI-009 | Timely Account Deactivation Rate | Measures whether access is withdrawn within the agreed timeframe. | Timely deactivations / Total required deactivations × 100 |
| UAM-KPI-010 | Inactive Account Review Rate | Measures the proportion of inactive accounts reviewed. | Inactive accounts reviewed / Total inactive accounts × 100 |
| UAM-KPI-011 | Unauthorized Access Exception Rate | Measures recorded access-control exceptions. | Recorded unauthorized access exceptions / Total access attempts × 100 |
| UAM-KPI-012 | Administrative Change Traceability Rate | Measures the proportion of reviewed administrative changes with adequate history. | Traceable changes / Total reviewed changes × 100 |

*The formulas are candidate measurement definitions. Exact event sources, reporting periods, baseline values and targets require validation.*

## 16. Cross-Process Dependencies and Handoffs

### 16.1 Process Dependencies

| Dependency ID | Dependency | Related Process Group |
|---|---|---|
| UAM-DEP-001 | Availability of organizational user and responsibility information. | Business Administration / Stakeholder Management |
| UAM-DEP-002 | Availability of defined user roles and business responsibilities. | PG-006 – Agent Assignment and Coordination |
| UAM-DEP-003 | Availability of authentication functionality. | Application / Technical Solution |
| UAM-DEP-004 | Availability of role and permission configuration. | Application / Technical Solution |
| UAM-DEP-005 | Availability of user and access administration records. | PG-013 |
| UAM-DEP-006 | Availability of management authorization for relevant access changes. | Business Governance |
| UAM-DEP-007 | Availability of user-account status information for application access enforcement. | Application / Technical Solution |
| UAM-DEP-008 | Availability of reporting and audit information. | PG-012 – Management Reporting |
| UAM-DEP-009 | Availability of operational record ownership information. | PG-001 to PG-011 |
| UAM-DEP-010 | Availability of technical support for authentication and access issues. | Application Support |

### 16.2 Process Handoff Register

| Handoff ID | From | To | Information / Handoff | Purpose |
|---|---|---|---|---|
| UAM-HO-001 | Business Owner / Sales Manager | System Administrator | User access requirement | Initiate account creation. |
| UAM-HO-002 | New Internal User | Operations Coordinator / System Administrator | User identity and contact information | Support user registration. |
| UAM-HO-003 | Sales Manager | System Administrator | User responsibilities and role requirement | Determine suitable access. |
| UAM-HO-004 | System Administrator | New Internal User | Account activation information | Enable initial application access. |
| UAM-HO-005 | Registered User | Application | Authentication credentials and login request | Authenticate the user. |
| UAM-HO-006 | Registered User | System Administrator / Support Team | Access issue or recovery request | Resolve authentication issues. |
| UAM-HO-007 | Sales Manager | System Administrator | Role or permission change instruction | Modify user access. |
| UAM-HO-008 | System Administrator | Registered User | Access configuration update notification | Communicate access changes. |
| UAM-HO-009 | Business Owner / Sales Manager | System Administrator | Account suspension or deactivation instruction | Withdraw access where required. |
| UAM-HO-010 | System Administrator | Operations Coordinator / Relevant Manager | Account status and reassignment information | Support operational continuity. |
| UAM-HO-011 | System Administrator | Management Reporting | User and access administration information | Support management oversight. |

## 17. Risks and Considerations

| Risk ID | Risk | Potential Impact | Proposed Consideration |
|---|---|---|---|
| UAM-RSK-001 | Unauthorized user account creation. | Unauthorized application access. | Define account authorization requirements. |
| UAM-RSK-002 | Incorrect role assignment. | Inappropriate access to business functions. | Establish a role catalogue and access matrix. |
| UAM-RSK-003 | Excessive permissions. | Exposure of sensitive business information. | Apply least-privilege principles. |
| UAM-RSK-004 | Inadequate authentication controls. | Increased account compromise risk. | Define secure authentication requirements. |
| UAM-RSK-005 | Delayed account deactivation. | Former users may retain access. | Establish timely account withdrawal procedures. |
| UAM-RSK-006 | Inadequate access-change history. | Reduced administrative accountability. | Maintain relevant audit history. |
| UAM-RSK-007 | Unreviewed inactive accounts. | Unnecessary accounts remain available. | Establish periodic access reviews. |
| UAM-RSK-008 | Unreassigned operational records. | Operational continuity issues. | Include record ownership review in user exit procedures. |
| UAM-RSK-009 | Excessive administrative access. | Unauthorized system configuration changes. | Restrict and review administrative permissions. |
| UAM-RSK-010 | Authentication service disruption. | Users cannot access the application. | Define technical support and recovery procedures. |

## 18. Traceability to Business Objectives and Problems

### 18.1 Business Objective Traceability

| Objective ID | Business Objective | Relationship to PG-013 |
|---|---|---|
| OBJ-001 | Centralize Property Information | Access controls protect property information and support appropriate user access. |
| OBJ-002 | Improve Customer Information Management | User permissions help protect customer information. |
| OBJ-003 | Improve Enquiry and Lead Tracking | Authorized users require appropriate access to enquiry and lead records. |
| OBJ-004 | Improve Follow-up Management | Users require access according to their follow-up responsibilities. |
| OBJ-005 | Improve Agent Coordination | Role assignments should reflect agent and management responsibilities. |
| OBJ-008 | Improve Management Reporting | Appropriate access enables authorized management visibility. |
| OBJ-009 | Reduce Manual Operational Effort | Structured user administration can reduce repetitive access-management activities. |

### 18.2 Business Problem Traceability

| Problem ID | Business Problem | Relationship to PG-013 |
|---|---|---|
| BP-001 | Property Information Management Challenges | Access control supports protection and accountability for property records. |
| BP-002 | Customer Information Management Challenges | Appropriate permissions support customer information confidentiality. |
| BP-004 | Enquiry Tracking Challenges | Access assignment supports controlled enquiry ownership and updates. |
| BP-005 | Follow-up Management Challenges | Role-based access supports responsibility-based activity management. |
| BP-006 | Agent Coordination Challenges | User roles support assignment and coordination responsibilities. |
| BP-009 | Reporting and Management Visibility Challenges | Access to reporting information can be governed by user responsibilities. |

## 19. Requirements and Investigation Questions

The following questions should be addressed during stakeholder elicitation and process validation.

### 19.1 User Registration and Account Creation

| Question ID | Investigation Question |
|---|---|
| OQ-383 | Who is authorized to request a new user account? |
| OQ-384 | Who approves new user access requests? |
| OQ-385 | What information is mandatory before creating a user account? |
| OQ-386 | Is there an existing user register or account inventory? |
| OQ-387 | How are duplicate user accounts identified and handled? |
| OQ-388 | Who is responsible for account creation and activation? |
| OQ-389 | How are initial account details communicated to users? |

### 19.2 Authentication and Access Management

| Question ID | Investigation Question |
|---|---|
| OQ-390 | What authentication method is currently used or required? |
| OQ-391 | Are users expected to use individual accounts? |
| OQ-392 | What happens after repeated unsuccessful login attempts? |
| OQ-393 | Is a password recovery or account recovery procedure available? |
| OQ-394 | Are login activities or authentication failures recorded? |
| OQ-395 | How are access-related issues reported and resolved? |
| OQ-396 | Are there session timeout or account-locking requirements? |

### 19.3 Role and Permission Administration

| Question ID | Investigation Question |
|---|---|
| OQ-397 | What user roles are required for the business? |
| OQ-398 | Are role definitions formally documented? |
| OQ-399 | Who approves role and permission changes? |
| OQ-400 | Can users have more than one role? |
| OQ-401 | Are permissions assigned at the module, record or action level? |
| OQ-402 | Should agents access only their assigned records or broader operational information? |
| OQ-403 | Which users require management reporting access? |
| OQ-404 | Who can create, modify or deactivate other user accounts? |

### 19.4 User Account Maintenance and Deactivation

| Question ID | Investigation Question |
|---|---|
| OQ-405 | How are user profile changes communicated? |
| OQ-406 | What events trigger a role or permission review? |
| OQ-407 | Who communicates user exit or access withdrawal requirements? |
| OQ-408 | What is the expected timeframe for account deactivation? |
| OQ-409 | How are accounts handled when a user is temporarily unavailable? |
| OQ-410 | How are business records assigned to a departing user reassigned? |
| OQ-411 | Should historical records remain associated with deactivated users? |
| OQ-412 | How frequently should user access be reviewed? |
| OQ-413 | What account and access history must be retained? |

## 20. Assumptions

| Assumption ID | Assumption | Validation Requirement |
|---|---|---|
| UAM-ASM-001 | The initial application is intended primarily for internal business users. | Confirm internal-user access scope. |
| UAM-ASM-002 | Different business roles require different levels of application access. | Validate role requirements. |
| UAM-ASM-003 | Individual user accounts are expected rather than shared accounts. | Confirm account-management policy. |
| UAM-ASM-004 | A designated administrative participant will manage user accounts. | Confirm administrative ownership. |
| UAM-ASM-005 | Management authorization will be required for selected access changes. | Confirm authorization responsibilities. |
| UAM-ASM-006 | User accounts may require modification when responsibilities change. | Confirm user lifecycle procedures. |
| UAM-ASM-007 | Account deactivation should not automatically delete historical business records. | Confirm retention requirements. |
| UAM-ASM-008 | User access may need to be restricted to assigned operational responsibilities. | Validate record-level access requirements. |
| UAM-ASM-009 | Management requires appropriate visibility into user and access administration. | Confirm reporting expectations. |
| UAM-ASM-010 | Access-related administrative activities should be traceable. | Confirm audit-history requirements. |

## 21. Constraints

| Constraint ID | Constraint | Potential Impact |
|---|---|---|
| UAM-CON-001 | Final user roles and organizational responsibilities are not yet confirmed. | Role catalogue may require revision. |
| UAM-CON-002 | Current authentication practices are not yet established. | Authentication design requires further investigation. |
| UAM-CON-003 | Detailed permission boundaries have not yet been approved. | Role-permission matrix remains provisional. |
| UAM-CON-004 | Account provisioning responsibilities require confirmation. | Administrative workflow may change. |
| UAM-CON-005 | External identity-provider requirements are not yet established. | Authentication architecture remains open. |
| UAM-CON-006 | Data retention and audit requirements require confirmation. | Account-history design may change. |
| UAM-CON-007 | The final application architecture and technical security controls are not yet defined. | Detailed implementation decisions remain pending. |

## 22. Dependencies

| Dependency ID | Dependency | Description |
|---|---|---|
| UAM-DEP-011 | Confirmed user-role definitions | Required to establish appropriate role assignments. |
| UAM-DEP-012 | Management authorization rules | Required to define account and access approval. |
| UAM-DEP-013 | Authentication solution design | Required to establish login and recovery behaviour. |
| UAM-DEP-014 | User and permission data model | Required to support account administration. |
| UAM-DEP-015 | Operational ownership and assignment rules | Required to manage user changes and exits. |
| UAM-DEP-016 | Security and privacy requirements | Required to define access-control expectations. |
| UAM-DEP-017 | Reporting and audit requirements | Required to establish administrative monitoring. |

## 23. Potential Improvement Opportunities

| Improvement ID | Improvement Opportunity | Expected Benefit |
|---|---|---|
| UAM-IO-001 | Standardized user-access request workflow | Consistent account provisioning. |
| UAM-IO-002 | Centralized user account register | Improved account visibility. |
| UAM-IO-003 | Standardized role catalogue | Consistent access assignment. |
| UAM-IO-004 | Role-permission matrix | Clear access boundaries. |
| UAM-IO-005 | Centralized account administration | Reduced administrative fragmentation. |
| UAM-IO-006 | Secure authentication and recovery workflow | Improved account security and usability. |
| UAM-IO-007 | Role-change review workflow | More appropriate permissions. |
| UAM-IO-008 | Structured account deactivation procedure | Timely withdrawal of access. |
| UAM-IO-009 | User access review capability | Improved access oversight. |
| UAM-IO-010 | Administrative audit trail | Improved accountability. |
| UAM-IO-011 | Operational record reassignment during user exit | Improved business continuity. |
| UAM-IO-012 | User and access administration dashboard | Improved management visibility. |

## 24. Entry and Exit Criteria

### 24.1 Entry Criteria

The process may begin when one or more of the following conditions exist:

- An internal user requires a new application account.
- A registered user attempts to access the application.
- An authentication or access-related issue is reported.
- A role or permission change is required.
- User profile information requires modification.
- An account suspension or deactivation requirement is identified.
- A periodic access review is initiated.

### 24.2 Exit Criteria

The process may be considered complete when:

- A valid account request has been processed.
- The account has been created and activated, where approved.
- Authentication has been successfully completed or the exception has been addressed.
- Required role and permission changes have been implemented.
- User profile information has been updated.
- An account has been suspended or deactivated where required.
- Relevant administrative records have been updated.
- Outstanding issues have been recorded and assigned for further action.

## 25. BA Assessment and Key Findings

Based on the proposed process analysis, User and Access Administration is a foundational operational and security capability for the PropConnect platform.

The process group is closely connected to every other operational process because users need controlled access to perform business activities and maintain records.

The following areas require particular attention during To-Be design:

1. **User lifecycle management:** A consistent process should govern account creation, activation, modification, suspension and deactivation.
2. **Role-based access control:** Roles and permissions should reflect actual business responsibilities.
3. **Authentication:** The application should provide a secure and reliable authentication mechanism.
4. **Access authorization:** Relevant account and permission changes should follow defined authorization rules.
5. **Least privilege:** Access should be restricted to the information and functions required by the user.
6. **Administrative traceability:** Important account and permission changes should be recorded.
7. **User exit management:** Access withdrawal and operational record reassignment should be coordinated.
8. **Management oversight:** Authorized management should have visibility into user accounts, access changes and administrative exceptions.

The most important design dependency is the establishment of a validated role-permission matrix. This matrix will influence application navigation, module visibility, data access, available actions and administrative capabilities.

## 26. Related Documents

| Document ID | Document Name | Relationship |
|---|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework | Defines the process inventory and analysis approach. |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment | Defines the User and Access Administration SIPOC. |
| PC-PA-027 | AS-IS User and Access Administration Process Analysis | This document. |
| PC-PI-004 | Stakeholder Identification and Analysis | Identifies proposed business and technical participants. |
| PC-PI-005 | Project Scope Statement | Defines the project scope and boundaries. |
| PC-BAP-003 | Stakeholder Engagement Plan | Defines stakeholder engagement activities. |
| PC-BAP-005 | Requirements Management Plan | Defines requirements identification and traceability. |
| PC-BAP-006 | Business Analysis Governance and Quality Plan | Defines analysis governance and quality expectations. |

## 27. Review and Approval

| Review Role | Reviewer | Status | Date |
|---|---|---|---|
| Business Analyst | Rushikesh Gaikwad | Prepared | 01 December 2026 |
| System Administrator | To be confirmed | Pending Review | TBD |
| Sales Manager | To be confirmed | Pending Review | TBD |
| Business Owner | To be confirmed | Pending Approval | TBD |

## 28. Conclusion

The User and Access Administration process analysis establishes the proposed operational framework for managing internal application users throughout their account lifecycle.

It identifies the activities involved in user registration, authentication, role and permission administration, profile maintenance and account deactivation.

The analysis also highlights the importance of controlled access to business information, appropriate authorization, administrative accountability and continuity of operational responsibilities.

The findings will serve as the basis for the AS-IS process diagram, To-Be process design, gap analysis and subsequent functional and non-functional requirements for the PropConnect platform.

**Document End**
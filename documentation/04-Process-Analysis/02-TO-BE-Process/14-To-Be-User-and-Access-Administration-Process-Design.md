# To-Be User and Access Administration Process Design

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-042 |
| Document Name | To-Be User and Access Administration Process Design |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 11 December 2026 |
| Document Status | Draft – For Analysis and Validation |
| Process Group | PG-013 – User and Access Administration |
| Related Process IDs | PR-049 to PR-052 |
| Related Documents | PC-PA-001, PC-PA-014, PC-PA-029, PC-PA-033, PC-PA-034, PC-PA-036, PC-PA-041 |

---

## 1. Purpose

This document defines the proposed future-state User and Access Administration process for the PropConnect platform.

It establishes how internal users are registered, assigned roles, granted permissions, maintained, reviewed, suspended and deactivated.

The process aims to ensure that users receive appropriate access to platform capabilities and business information according to their responsibilities.

It also establishes controls for:

- User onboarding.
- User account creation.
- Role assignment.
- Permission management.
- Access modification.
- Password and authentication support.
- Account suspension and deactivation.
- Access reviews.
- Administrative activity monitoring.
- Audit history.
- Security-related exceptions.

The objective is to establish controlled access while supporting efficient day-to-day platform operations.

## 2. Process Context

### 2.1 Process Overview

PropConnect will be used by internal business users who perform activities across property, customer, enquiry, lead, follow-up, site visit, negotiation, transaction and reporting modules.

Each user must receive access appropriate to their responsibilities.

The proposed process follows this lifecycle:

1. Identify a user access requirement.
2. Submit a user creation or access request.
3. Validate the request.
4. Obtain required authorization.
5. Create or update the user account.
6. Assign an approved role.
7. Configure applicable permissions.
8. Activate or update access.
9. Notify the user.
10. Monitor account activity.
11. Review access periodically or when responsibilities change.
12. Modify, suspend or deactivate access when required.
13. Maintain administrative and access audit records.

### 2.2 Process Group and Process Inventory

| Process Group ID | Process Group | Process ID | Process Name |
|---|---|---|---|
| PG-013 | User and Access Administration | PR-049 | User Registration and Account Creation |
| PG-013 | User and Access Administration | PR-050 | Role and Permission Management |
| PG-013 | User and Access Administration | PR-051 | Access Modification and Account Maintenance |
| PG-013 | User and Access Administration | PR-052 | Access Review, Suspension and Deactivation |

### 2.3 Process Triggers

The process may be triggered by:

- A new employee or authorized internal user joining the organization.
- A request for a new platform account.
- A change in job responsibility.
- A change in reporting or management structure.
- A request for additional permissions.
- A user transfer to another team.
- A temporary access requirement.
- A security concern.
- A user leaving the organization.
- A periodic access review.
- A password or authentication support request.
- An administrative configuration requirement.

### 2.4 Expected Process Outcomes

- User accounts created for authorized users.
- Appropriate roles assigned.
- Permissions configured according to approved responsibilities.
- User access updated when required.
- Inactive or unauthorized access removed.
- Administrative actions recorded.
- Access reviews completed.
- Security exceptions identified and handled.
- User access information maintained accurately.

---

## 3. To-Be Process Objectives

| Objective ID | Objective | Expected Outcome |
|---|---|---|
| TUA-OBJ-001 | Centralize user account administration. | Consistent user management. |
| TUA-OBJ-002 | Control access to platform capabilities. | Appropriate feature access. |
| TUA-OBJ-003 | Introduce role-based access control. | Standardized permission assignment. |
| TUA-OBJ-004 | Support controlled user onboarding. | Authorized account creation. |
| TUA-OBJ-005 | Support timely access modification. | Access aligned with responsibilities. |
| TUA-OBJ-006 | Improve account deactivation controls. | Reduced unauthorized access risk. |
| TUA-OBJ-007 | Maintain administrative audit history. | Traceable access changes. |
| TUA-OBJ-008 | Support periodic access reviews. | Improved access governance. |
| TUA-OBJ-009 | Protect sensitive customer and commercial information. | Controlled information visibility. |
| TUA-OBJ-010 | Support secure authentication. | Improved account protection. |
| TUA-OBJ-011 | Reduce unauthorized administrative actions. | Better administrative accountability. |
| TUA-OBJ-012 | Provide clear user access responsibilities. | Improved access ownership. |
| TUA-OBJ-013 | Support user account lifecycle management. | Consistent account status control. |
| TUA-OBJ-014 | Establish scalable access administration. | Support future business growth. |

---

## 4. Scope

### 4.1 In Scope

1. Internal user registration.
2. User account creation.
3. User profile maintenance.
4. Role creation and maintenance.
5. Permission assignment.
6. Role-based access control.
7. Module-level access.
8. Action-level permissions.
9. User activation and suspension.
10. User deactivation.
11. Role modification.
12. User transfer and reassignment.
13. Password reset support.
14. Authentication-related account support.
15. Access review.
16. Administrative activity monitoring.
17. Audit history.
18. Unauthorized access handling.
19. User access reporting.
20. Administrative configuration.

### 4.2 Out of Scope

The following capabilities are outside the initial scope unless separately approved:

- Full enterprise identity management integration.
- External identity provider federation.
- Complex multi-organization identity management.
- Advanced biometric authentication.
- Privileged access management platform integration.
- Employee payroll and HR management.
- Automated employee lifecycle integration with external HR software.
- Advanced security operations center functionality.
- Automated legal or compliance certification.
- External customer self-registration.
- Public user account management.
- Third-party partner account portals.
- Advanced behavioral analytics.
- Enterprise single sign-on integration unless separately prioritized.

The initial release should focus on secure internal account management and role-based access control.

---

## 5. User Categories

### 5.1 Proposed User Categories

| User Category ID | User Category | Description |
|---|---|---|
| TUA-UC-001 | Business Owner / Sponsor | Senior business user requiring authorized management visibility. |
| TUA-UC-002 | Sales Manager | Manages sales operations, agent coordination and pipeline visibility. |
| TUA-UC-003 | Real Estate Agent | Handles assigned customers, enquiries, properties and related activities. |
| TUA-UC-004 | Operations Coordinator | Coordinates operational records, follow-ups and transaction activities. |
| TUA-UC-005 | System Administrator | Manages platform configuration, accounts and access settings. |
| TUA-UC-006 | Business Analyst / Project Support | Uses authorized access for analysis and project-related activities where applicable. |

The categories are proposed access-design groups. Final organizational roles and actual user assignments require business validation.

### 5.2 External Participants

Property owners, buyers, tenants and external representatives are not automatically treated as internal platform users.

Their information may be maintained as business records by authorized internal users.

Direct external account access is outside the initial release scope unless separately approved.

---

## 6. Proposed Role-Based Access Control Model

### 6.1 Access Control Principles

The platform should follow these principles:

- Least privilege.
- Role-based permission assignment.
- Separation of administrative responsibilities.
- Explicit authorization for sensitive actions.
- Controlled access to customer and commercial information.
- No shared user accounts.
- Individual accountability.
- Timely removal of unnecessary access.
- Traceable administrative changes.
- Periodic access review.

### 6.2 Proposed Roles

| Role ID | Role Name | Purpose |
|---|---|---|
| TUA-ROLE-001 | System Administrator | Manages users, roles and platform configuration. |
| TUA-ROLE-002 | Business Owner | Provides authorized business-level oversight. |
| TUA-ROLE-003 | Sales Manager | Oversees sales operations and team activities. |
| TUA-ROLE-004 | Real Estate Agent | Performs assigned operational activities. |
| TUA-ROLE-005 | Operations Coordinator | Coordinates operational processes and records. |
| TUA-ROLE-006 | Read-Only Management User | Views authorized reports and business information. |

### 6.3 Proposed Permission Categories

| Permission ID | Permission | Description |
|---|---|---|
| TUA-PERM-001 | View | Access permitted information. |
| TUA-PERM-002 | Create | Create new records. |
| TUA-PERM-003 | Edit | Update permitted records. |
| TUA-PERM-004 | Delete | Delete records where explicitly authorized. |
| TUA-PERM-005 | Assign | Assign work or records to users. |
| TUA-PERM-006 | Reassign | Transfer ownership or assignment. |
| TUA-PERM-007 | Approve | Perform designated approval actions. |
| TUA-PERM-008 | Export | Export authorized information. |
| TUA-PERM-009 | Manage Users | Create and maintain user accounts. |
| TUA-PERM-010 | Manage Roles | Create and maintain role definitions. |
| TUA-PERM-011 | Manage Configuration | Maintain authorized platform settings. |
| TUA-PERM-012 | View Reports | Access permitted dashboards and reports. |
| TUA-PERM-013 | View Audit History | Review authorized administrative activity. |

### 6.4 Proposed Role-Permission Matrix

The following matrix is an initial access-design proposal. It is not a final authorization decision.

| Module / Capability | System Administrator | Business Owner | Sales Manager | Agent | Operations Coordinator | Read-Only Management |
|---|---|---|---|---|---|---|
| Dashboard | Authorized | Authorized | Authorized | Restricted View | Authorized | Authorized |
| Property Management | Admin Access | View | View / Manage as Authorized | Assigned / Permitted Records | View / Update as Authorized | View |
| Owner Management | Admin Access | View | View / Manage as Authorized | Assigned / Permitted Records | View / Update as Authorized | Restricted View |
| Customer Management | Admin Access | View | Team-Level Access | Assigned Customers | Authorized Operational Access | Restricted View |
| Enquiry Management | Admin Access | View | Team-Level Access | Assigned Enquiries | Authorized Operational Access | Restricted View |
| Lead Management | Admin Access | View | Team-Level Access | Assigned Leads | Authorized Operational Access | Restricted View |
| Agent Coordination | Admin Access | View | Manage | Own Assignment View | Operational Coordination | View |
| Follow-up Management | Admin Access | View | Team Oversight | Assigned Activities | Operational Coordination | View |
| Property Matching | Admin Access | View | Authorized Access | Assigned Customer Requirements | Authorized Operational Access | Restricted View |
| Site Visit Management | Admin Access | View | Team Oversight | Assigned Visits | Operational Coordination | View |
| Negotiation Management | Admin Access | View | Authorized Oversight | Assigned Negotiations | Restricted Operational Access | Restricted View |
| Transaction Management | Admin Access | View | Authorized Oversight | Assigned Transactions | Operational Coordination | View |
| Reports and Analytics | Admin Access | Authorized | Team / Business Reports | Own Activity Reports | Operational Reports | Authorized Reports |
| User Administration | Full Authorized Access | No Default Access | Request / Limited View | No Access | Request / Limited View | No Access |
| Role Configuration | Full Authorized Access | No Default Access | No Default Access | No Access | No Access | No Access |
| Audit History | Administrative Access | Authorized Summary | Restricted Summary | No Default Access | Restricted Summary | No Default Access |

### 6.5 Record-Level Access

Module-level access alone is insufficient for protecting business information.

The platform should also consider record-level restrictions.

Examples:

- Agents may view records assigned to them.
- Sales managers may view records within their authorized team scope.
- Operations coordinators may access records required for assigned coordination responsibilities.
- Business owners may receive broader management visibility where approved.
- System administrators may have technical access needed for administration, but business access should remain governed by approved permissions.
- Read-only users may view only authorized information.

Final record-level access rules must be validated with the business.

---

## 7. Detailed To-Be Workflow

### 7.1 Stage 1 – Identify User Access Requirement

A new access requirement is identified.

Possible reasons include:

- New user onboarding.
- Existing user role change.
- Additional permission requirement.
- Temporary access requirement.
- User transfer.
- Account reactivation.
- Account suspension or deactivation.

### 7.2 Stage 2 – Submit Access Request

An authorized requester submits a user access request.

The request should contain:

- User name.
- Business email or approved login identifier.
- Department or team.
- Designation or responsibility.
- Requested role.
- Access reason.
- Requested access date.
- Requester information.
- Supporting authorization, where required.

### 7.3 Stage 3 – Validate User Information

The responsible administrator checks:

- User identity information.
- Valid organizational association.
- Duplicate account existence.
- Required request information.
- Requested role.
- Business justification.

Incomplete requests are returned for correction.

### 7.4 Stage 4 – Validate Authorization

The request is reviewed by the designated approving authority.

The approver verifies:

- Whether access is required.
- Whether the requested role is appropriate.
- Whether additional permissions are justified.
- Whether the access scope is appropriate.
- Whether the request creates a segregation-of-duties concern.

### 7.5 Stage 5 – Decision: Is the Request Approved?

Possible outcomes:

- Approved.
- Rejected.
- Returned for clarification.
- Put on hold.

Only approved requests proceed to account creation or modification.

### 7.6 Stage 6 – Check Existing Account

The system or administrator checks whether an account already exists.

Possible outcomes:

- New account required.
- Existing account requires modification.
- Existing account is already correctly configured.
- Duplicate account request identified.

Duplicate user accounts should be prevented unless a separately justified exception is approved.

### 7.7 Stage 7 – Create or Update User Account

For a new user, the administrator creates the account.

For an existing user, the administrator updates the account according to the approved request.

User account information includes:

- User ID.
- User name.
- Login identifier.
- Contact information.
- Department.
- Designation.
- Role.
- Account status.
- Creation date.
- Last updated date.

### 7.8 Stage 8 – Assign Role

The administrator assigns an approved role.

The role determines the initial permission set.

Custom permissions, if required, must follow the approved authorization process.

### 7.9 Stage 9 – Configure Permissions

The administrator configures:

- Module permissions.
- Action permissions.
- Record-level access.
- Reporting access.
- Administrative capabilities.
- Data export permissions.

The configuration must follow least-privilege principles.

### 7.10 Stage 10 – Validate Access Configuration

The assigned role and permissions are reviewed.

Validation should include:

- Authorized modules are accessible.
- Unauthorized modules are restricted.
- Record-level access is appropriate.
- Sensitive actions require appropriate permissions.
- Administrative access is limited.
- Reporting visibility is consistent with the assigned role.

### 7.11 Stage 11 – Activate Account

Once account configuration is complete, the account is activated.

The user should receive an approved account notification or onboarding instruction.

Initial authentication credentials must be handled securely.

Passwords must not be sent or stored in plain text.

### 7.12 Stage 12 – User Authentication

The user attempts to sign in using the assigned login mechanism.

The system validates authentication information and account status.

Possible outcomes:

- Successful authentication.
- Invalid credentials.
- Account locked or suspended.
- Account inactive.
- Authentication support required.

### 7.13 Stage 13 – Monitor Administrative Activity

Relevant administrative actions are recorded.

Examples include:

- User creation.
- Role assignment.
- Permission modification.
- Account activation.
- Account suspension.
- Account deactivation.
- Password reset initiation.
- Administrative configuration changes.

### 7.14 Stage 14 – Identify Access Change Requirement

When a user's responsibility changes, a request is submitted to modify access.

Examples:

- Agent promoted to manager.
- User transferred to operations.
- User assigned to a different team.
- Temporary responsibility granted.
- Additional reporting access requested.

### 7.15 Stage 15 – Review and Approve Access Change

The request is validated and approved by the designated authority.

The administrator determines which existing permissions should be retained, removed or added.

### 7.16 Stage 16 – Update Role and Permissions

The administrator updates the account.

Unnecessary permissions should be removed when responsibilities change.

Where role changes require broader access, the new access must be explicitly authorized.

### 7.17 Stage 17 – Conduct Access Review

Authorized management or administrators periodically review user access.

The review identifies:

- Inactive accounts.
- Users with unnecessary permissions.
- Incorrect role assignments.
- Users who have changed responsibilities.
- Accounts requiring suspension or deactivation.
- Excessive administrative privileges.

### 7.18 Stage 18 – Suspend or Deactivate Account

Where access is no longer required or a security concern exists, the account is suspended or deactivated according to the approved process.

The action must be traceable to an authorized request or security decision.

### 7.19 Stage 19 – Close Access Administration Request

The request is closed after:

- Required changes are completed.
- Account status is updated.
- Permissions are validated.
- Relevant audit records are maintained.
- The requester or relevant authority is notified.

---

## 8. Account Lifecycle and Statuses

### 8.1 User Account Statuses

| Status ID | Status | Description |
|---|---|---|
| TUA-STS-001 | Requested | Account creation or access request submitted. |
| TUA-STS-002 | Under Validation | User information is being checked. |
| TUA-STS-003 | Pending Approval | Request awaits authorization. |
| TUA-STS-004 | Rejected | Request has been rejected. |
| TUA-STS-005 | Pending Creation | Request approved; account not yet created. |
| TUA-STS-006 | Created | Account exists but is not yet active. |
| TUA-STS-007 | Active | Account is enabled for authorized use. |
| TUA-STS-008 | Suspended | Access temporarily disabled. |
| TUA-STS-009 | Locked | Authentication controls have blocked access. |
| TUA-STS-010 | Inactive | Account is not currently enabled. |
| TUA-STS-011 | Deactivated | Account access has been removed. |
| TUA-STS-012 | Archived | Account retained for historical reference according to policy. |

### 8.2 Account Lifecycle Rules

- A requested account must not be treated as active.
- Only authorized users may activate accounts.
- Suspended accounts must not authenticate successfully.
- Deactivated accounts must not retain active platform access.
- Archived accounts must not be used for normal operational activity.
- Reactivation requires authorization.
- Historical audit records must remain protected according to retention policy.

---

## 9. Role and Permission Management

### 9.1 Role Creation

A role creation requirement may arise when:

- A new business responsibility is introduced.
- Existing roles do not sufficiently represent required access.
- A new organizational function is established.
- Access segregation requires a separate role.

The role definition should include:

- Role ID.
- Role name.
- Description.
- Intended user category.
- Assigned modules.
- Action permissions.
- Record-level access.
- Reporting access.
- Approval authority.
- Role status.

### 9.2 Role Modification

Role modifications may include:

- Adding permissions.
- Removing permissions.
- Changing module access.
- Changing record-level access.
- Modifying reporting permissions.
- Updating the role description.

Changes must be reviewed for impact on existing users.

### 9.3 Role Deactivation

A role may be deactivated when it is no longer required.

Before deactivation:

- Identify assigned users.
- Identify affected permissions.
- Determine replacement roles.
- Obtain approval.
- Reassign affected users.
- Verify that no required access is lost unexpectedly.

### 9.4 Permission Assignment Principles

- Permissions should be assigned through approved roles wherever possible.
- Direct user-level permission exceptions should be limited.
- Temporary permissions should have a defined validity period where supported.
- High-risk permissions should require explicit authorization.
- Permission changes must be recorded.
- Role changes should trigger an access review.

---

## 10. Authentication and Account Security

### 10.1 Authentication Principles

The platform should provide secure authentication for internal users.

The exact authentication technology is subject to solution design.

### 10.2 Password Management

Where password-based authentication is used:

- Passwords must be securely hashed using an appropriate modern password-hashing mechanism.
- Passwords must never be stored in plain text.
- Password reset processes must verify the user's identity.
- Temporary reset credentials or links must be securely handled.
- Users must be able to establish a new password through an approved mechanism.
- Password reset events should be recorded.
- Password policies must be defined during security design.

### 10.3 Account Lockout

The system should support controls for repeated unsuccessful authentication attempts.

The lockout policy must define:

- Applicable failed attempt threshold.
- Lockout duration or recovery mechanism.
- Administrator intervention requirements.
- User notification.
- Audit history.

Specific thresholds require technical and security validation.

### 10.4 Session Management

The platform should consider:

- Session timeout.
- Secure session handling.
- Logout.
- Session invalidation after deactivation.
- Protection against unauthorized session reuse.
- Appropriate behavior for password and permission changes.

### 10.5 Password Reset Workflow

1. User initiates password reset.
2. System verifies the account identifier.
3. Identity verification is performed through the approved mechanism.
4. A secure reset mechanism is issued.
5. User establishes a new password.
6. Reset completion is confirmed.
7. The reset event is recorded.
8. User is notified where appropriate.

---

## 11. Business Rules

| Rule ID | Business Rule | Enforcement |
|---|---|---|
| TUA-BR-001 | Every platform user must have a unique User ID. | System validation. |
| TUA-BR-002 | Each user must have an individually identifiable account. | Account governance. |
| TUA-BR-003 | Shared user accounts are not permitted for normal business use. | Security policy. |
| TUA-BR-004 | Account creation requires an authorized request. | Approval workflow. |
| TUA-BR-005 | User information must be validated before activation. | Validation control. |
| TUA-BR-006 | Every active user must have at least one approved role. | Role assignment. |
| TUA-BR-007 | Permissions must follow least-privilege principles. | Access governance. |
| TUA-BR-008 | Users must not assign permissions to themselves unless a separately authorized administrative process explicitly permits it. | Separation of duties. |
| TUA-BR-009 | Role creation requires authorized approval. | Governance. |
| TUA-BR-010 | Role modification must be recorded. | Audit control. |
| TUA-BR-011 | Role changes must trigger an assessment of existing user access. | Access review. |
| TUA-BR-012 | Unauthorized module access must be blocked. | Access control. |
| TUA-BR-013 | Record-level permissions must be enforced where configured. | Data access control. |
| TUA-BR-014 | Sensitive business information must only be visible to authorized users. | Information security. |
| TUA-BR-015 | User access changes must have an identifiable requester or authorized initiating event. | Auditability. |
| TUA-BR-016 | Account suspension must prevent normal authentication. | Account control. |
| TUA-BR-017 | Deactivated accounts must not retain active access. | Account control. |
| TUA-BR-018 | Reactivation requires appropriate authorization. | Approval workflow. |
| TUA-BR-019 | Passwords must never be stored in plain text. | Technical security. |
| TUA-BR-020 | Password reset requests must use an approved identity verification mechanism. | Authentication control. |
| TUA-BR-021 | Administrative actions must be traceable. | Audit logging. |
| TUA-BR-022 | Access reviews must be conducted according to an approved schedule. | Governance. |
| TUA-BR-023 | Unnecessary permissions must be removed when responsibilities change. | Least privilege. |
| TUA-BR-024 | Temporary access must follow an approved validity period where supported. | Access governance. |
| TUA-BR-025 | High-risk administrative permissions must be restricted to authorized roles. | Administrative security. |
| TUA-BR-026 | User accounts must not be deleted in a manner that compromises required audit history. | Record retention. |
| TUA-BR-027 | User notifications must not expose passwords or sensitive authentication information. | Security control. |
| TUA-BR-028 | Report access must align with the approved role and record-level permissions. | Reporting integration. |
| TUA-BR-029 | Administrative users must not automatically receive unrestricted business-record access unless separately authorized. | Separation of duties. |
| TUA-BR-030 | Account deactivation must invalidate active sessions according to the approved security design. | Session control. |
| TUA-BR-031 | Access to audit records must itself be controlled. | Audit security. |
| TUA-BR-032 | Role deactivation requires review of users currently assigned to that role. | Role lifecycle control. |
| TUA-BR-033 | User access changes must be effective within the approved operational timeframe. | Access management. |
| TUA-BR-034 | External customers and property participants must not receive internal accounts by default. | Scope control. |
| TUA-BR-035 | Security-related account actions must be handled according to approved escalation procedures. | Security governance. |

---

## 12. Data Requirements

### 12.1 User Account Data

| Data ID | Attribute | Description | Requirement |
|---|---|---|---|
| TUA-D-001 | User ID | Unique user identifier. | Mandatory |
| TUA-D-002 | Full Name | User's full name. | Mandatory |
| TUA-D-003 | Login Identifier | Approved login identifier. | Mandatory |
| TUA-D-004 | Business Email | Organizational email address, where applicable. | Mandatory / Policy Dependent |
| TUA-D-005 | Contact Number | Approved contact number. | Optional / Policy Dependent |
| TUA-D-006 | Department | Organizational department. | Conditional |
| TUA-D-007 | Designation | User's business designation. | Conditional |
| TUA-D-008 | Reporting Manager | Relevant manager. | Conditional |
| TUA-D-009 | Assigned Role | Role assigned to the user. | Mandatory |
| TUA-D-010 | Account Status | Current lifecycle status. | Mandatory |
| TUA-D-011 | Account Created Date | Creation timestamp. | System Generated |
| TUA-D-012 | Last Updated Date | Last account update timestamp. | System Generated |
| TUA-D-013 | Last Login Date | Last successful login timestamp. | System Generated |
| TUA-D-014 | Account Expiry Date | Expiry date for temporary accounts. | Conditional |
| TUA-D-015 | Deactivation Date | Account deactivation timestamp. | Conditional |

### 12.2 Role Data

| Data ID | Attribute | Description |
|---|---|---|
| TUA-D-016 | Role ID | Unique role identifier. |
| TUA-D-017 | Role Name | Role name. |
| TUA-D-018 | Role Description | Role purpose. |
| TUA-D-019 | Role Permissions | Associated permissions. |
| TUA-D-020 | Role Status | Active or inactive. |
| TUA-D-021 | Role Created Date | Creation timestamp. |
| TUA-D-022 | Role Updated Date | Last update timestamp. |
| TUA-D-023 | Role Approved By | Authorized approver. |
| TUA-D-024 | Role Version | Definition version. |

### 12.3 Permission Data

| Data ID | Attribute | Description |
|---|---|---|
| TUA-D-025 | Permission ID | Unique permission identifier. |
| TUA-D-026 | Permission Name | Permission name. |
| TUA-D-027 | Module | Related platform module. |
| TUA-D-028 | Action | Allowed action. |
| TUA-D-029 | Access Scope | Record or organizational scope. |
| TUA-D-030 | Permission Status | Active or inactive. |

### 12.4 Access Request Data

| Data ID | Attribute | Description |
|---|---|---|
| TUA-D-031 | Access Request ID | Unique request identifier. |
| TUA-D-032 | Request Type | Create, modify, suspend, reactivate or deactivate. |
| TUA-D-033 | Requested User | User affected by the request. |
| TUA-D-034 | Requested Role | Requested role. |
| TUA-D-035 | Business Justification | Reason for access. |
| TUA-D-036 | Requested By | Request initiator. |
| TUA-D-037 | Requested Date | Request date. |
| TUA-D-038 | Approved By | Authorized approver. |
| TUA-D-039 | Approval Date | Approval timestamp. |
| TUA-D-040 | Request Status | Current request status. |
| TUA-D-041 | Effective Date | Date access change becomes effective. |
| TUA-D-042 | Completion Date | Request completion timestamp. |

### 12.5 Audit Data

| Data ID | Attribute | Description |
|---|---|---|
| TUA-D-043 | Audit Event ID | Unique audit event identifier. |
| TUA-D-044 | Actor User ID | User performing the action. |
| TUA-D-045 | Affected User ID | User whose account is affected. |
| TUA-D-046 | Action Type | Create, update, assign, suspend or deactivate. |
| TUA-D-047 | Previous Value | Previous configuration where appropriate. |
| TUA-D-048 | New Value | Updated configuration where appropriate. |
| TUA-D-049 | Event Timestamp | Date and time of action. |
| TUA-D-050 | Action Reason | Reason for administrative action. |
| TUA-D-051 | Request Reference | Related access request. |
| TUA-D-052 | Result | Success or failure outcome. |
| TUA-D-053 | Source Information | Relevant system or session context, where appropriate. |

---

## 13. Decision Gateways

| Decision ID | Decision Point | Evaluation | Possible Outcomes |
|---|---|---|---|
| TUA-DEC-001 | Is the access request complete? | Check mandatory information. | Continue / Return for Correction. |
| TUA-DEC-002 | Is the user eligible for access? | Validate organizational association. | Continue / Reject. |
| TUA-DEC-003 | Does an account already exist? | Search for matching user identity. | Create / Modify / Review Duplicate. |
| TUA-DEC-004 | Is the request authorized? | Check approval requirements. | Approved / Rejected / On Hold. |
| TUA-DEC-005 | Is the requested role appropriate? | Review responsibility and access scope. | Assign / Request Clarification. |
| TUA-DEC-006 | Are additional permissions required? | Evaluate business justification. | Add Approved Permissions / Retain Role Defaults. |
| TUA-DEC-007 | Does the configuration pass validation? | Test access boundaries. | Continue / Correct Configuration. |
| TUA-DEC-008 | Can the account be activated? | Check request approval and setup. | Activate / Hold. |
| TUA-DEC-009 | Is authentication successful? | Validate credentials and account status. | Allow / Deny. |
| TUA-DEC-010 | Is an access modification required? | Review change request. | Modify / No Change. |
| TUA-DEC-011 | Is the user authorized for the new role? | Review approval and role requirements. | Approve / Reject. |
| TUA-DEC-012 | Are existing permissions still required? | Compare permissions with new responsibilities. | Retain / Remove. |
| TUA-DEC-013 | Is the account subject to suspension? | Review security or business reason. | Suspend / Retain Active. |
| TUA-DEC-014 | Is deactivation authorized? | Verify the initiating request. | Deactivate / Hold. |
| TUA-DEC-015 | Is reactivation approved? | Review authorization. | Reactivate / Reject. |
| TUA-DEC-016 | Are access review findings acceptable? | Review assigned roles and permissions. | Retain / Modify / Suspend. |
| TUA-DEC-017 | Is the administrative action recorded? | Verify audit event. | Close / Escalate. |

---

## 14. Roles and Responsibilities

| Role | Responsibilities |
|---|---|
| Business Owner / Sponsor | Provides business authorization for designated access decisions. |
| Sales Manager | Requests or validates access required by sales team responsibilities. |
| Operations Coordinator | Coordinates relevant user access requests and operational changes where assigned. |
| System Administrator | Creates accounts, configures roles and maintains approved access settings. |
| Business Analyst | Documents access requirements, role definitions and traceability. |
| Project Manager / Delivery Lead | Coordinates implementation and access-related delivery dependencies. |
| Development Team | Implements authentication, authorization and account lifecycle capabilities. |
| QA Team | Validates access boundaries and security-related acceptance criteria. |
| User | Maintains account confidentiality and follows authentication policies. |

### 14.1 Separation of Responsibilities

The process should avoid unnecessary concentration of authority.

Examples:

- The requester should not automatically approve their own high-risk access request.
- A system administrator should execute only authorized access changes.
- Role definitions should be reviewed before being made active.
- Access to audit history should be restricted.
- Sensitive access exceptions should require appropriate authorization.

Final segregation-of-duties rules require business and security validation.

---

## 15. Exception and Alternative Flow Management

| Exception ID | Scenario | Expected Response |
|---|---|---|
| TUA-EX-001 | Access request is incomplete. | Return for correction. |
| TUA-EX-002 | User identity cannot be validated. | Hold request pending verification. |
| TUA-EX-003 | Duplicate user account is identified. | Stop creation and investigate. |
| TUA-EX-004 | Access request is rejected. | Record rejection and notify requester. |
| TUA-EX-005 | Requested role does not exist. | Refer for role review or creation. |
| TUA-EX-006 | Requested permission exceeds business need. | Reject or revise permission scope. |
| TUA-EX-007 | User account creation fails. | Record technical exception and retry after investigation. |
| TUA-EX-008 | Role assignment fails. | Keep account inactive until corrected. |
| TUA-EX-009 | Permission configuration is incorrect. | Correct configuration before activation. |
| TUA-EX-010 | User cannot authenticate. | Initiate approved authentication support. |
| TUA-EX-011 | User exceeds failed login threshold. | Apply configured account protection. |
| TUA-EX-012 | Password reset cannot be completed. | Escalate through approved support process. |
| TUA-EX-013 | User changes organizational responsibility. | Initiate access reassessment. |
| TUA-EX-014 | User requires temporary access. | Apply approved validity and review conditions. |
| TUA-EX-015 | User leaves the organization. | Initiate authorized suspension or deactivation. |
| TUA-EX-016 | Unauthorized access attempt is identified. | Block access and follow security escalation. |
| TUA-EX-017 | Administrative action is not recorded. | Treat as a control exception and investigate. |
| TUA-EX-018 | Role is deactivated while users remain assigned. | Identify affected users and reassign access. |
| TUA-EX-019 | Access review identifies excessive permissions. | Remove or modify permissions after authorization. |
| TUA-EX-020 | Account reactivation is requested without approval. | Reject or hold request. |
| TUA-EX-021 | User account is accidentally deactivated. | Follow approved reactivation process. |
| TUA-EX-022 | Administrator attempts unauthorized permission modification. | Block action and record the event. |
| TUA-EX-023 | User account remains inactive beyond the defined review period. | Review account status and business requirement. |
| TUA-EX-024 | Security incident requires immediate access restriction. | Apply authorized emergency suspension procedure. |

---

## 16. Functional Capabilities

| Capability ID | Functional Capability | Description |
|---|---|---|
| TUA-FC-001 | User Registration | Record new internal user information. |
| TUA-FC-002 | User Account Creation | Create approved user accounts. |
| TUA-FC-003 | User Profile Management | Maintain user information. |
| TUA-FC-004 | User Search | Search for existing accounts. |
| TUA-FC-005 | Duplicate Account Detection | Identify potential duplicate accounts. |
| TUA-FC-006 | Role Management | Create and maintain roles. |
| TUA-FC-007 | Permission Management | Configure role permissions. |
| TUA-FC-008 | Role Assignment | Assign approved roles to users. |
| TUA-FC-009 | Module-Level Access Control | Restrict access by module. |
| TUA-FC-010 | Action-Level Access Control | Restrict access by action. |
| TUA-FC-011 | Record-Level Access Control | Restrict records according to authorization. |
| TUA-FC-012 | Account Activation | Activate approved accounts. |
| TUA-FC-013 | Account Suspension | Temporarily disable accounts. |
| TUA-FC-014 | Account Deactivation | Remove normal platform access. |
| TUA-FC-015 | Account Reactivation | Reactivate approved accounts. |
| TUA-FC-016 | Access Modification | Update role and permissions. |
| TUA-FC-017 | Password Reset | Support secure password recovery. |
| TUA-FC-018 | Authentication Control | Validate user authentication. |
| TUA-FC-019 | Account Lockout | Apply configured failed-login controls. |
| TUA-FC-020 | Session Management | Manage authenticated user sessions. |
| TUA-FC-021 | Access Request Tracking | Record and monitor access requests. |
| TUA-FC-022 | Approval Management | Support access authorization workflows. |
| TUA-FC-023 | Access Review | Support periodic access reviews. |
| TUA-FC-024 | Administrative Audit History | Record user and role administration events. |
| TUA-FC-025 | User Access Reporting | Present user and access information. |
| TUA-FC-026 | Temporary Access Management | Manage time-bound access where supported. |
| TUA-FC-027 | Role Deactivation | Deactivate unused roles after reassignment review. |
| TUA-FC-028 | Security Exception Management | Record and track access-related exceptions. |

---

## 17. Process Controls

| Control ID | Control | Purpose |
|---|---|---|
| TUA-CTRL-001 | User identity validation | Prevent unauthorized account creation. |
| TUA-CTRL-002 | Unique user identifier | Prevent duplicate identity records. |
| TUA-CTRL-003 | Access request authorization | Ensure access is approved. |
| TUA-CTRL-004 | Least privilege | Limit unnecessary permissions. |
| TUA-CTRL-005 | Role-based access | Standardize permission assignment. |
| TUA-CTRL-006 | Record-level restriction | Protect sensitive business records. |
| TUA-CTRL-007 | Administrative role restriction | Limit high-risk capabilities. |
| TUA-CTRL-008 | Separation of duties | Prevent conflicting access responsibilities. |
| TUA-CTRL-009 | Password security | Protect authentication credentials. |
| TUA-CTRL-010 | Authentication failure control | Protect accounts from repeated failed attempts. |
| TUA-CTRL-011 | Session security | Restrict unauthorized session reuse. |
| TUA-CTRL-012 | Account status enforcement | Prevent suspended or deactivated accounts from accessing the platform. |
| TUA-CTRL-013 | Role change review | Ensure permissions remain appropriate. |
| TUA-CTRL-014 | Access review | Identify unnecessary access. |
| TUA-CTRL-015 | Administrative audit logging | Record material administrative actions. |
| TUA-CTRL-016 | Audit access restriction | Protect administrative history. |
| TUA-CTRL-017 | Temporary access expiry | Prevent indefinite temporary permissions. |
| TUA-CTRL-018 | Deactivation validation | Ensure access is removed correctly. |
| TUA-CTRL-019 | Reactivation authorization | Prevent unauthorized restoration of access. |
| TUA-CTRL-020 | Security exception escalation | Support timely handling of access incidents. |
| TUA-CTRL-021 | User notification control | Ensure appropriate access-related communication. |
| TUA-CTRL-022 | Role lifecycle control | Prevent uncontrolled role changes. |

---

## 18. Key Performance Indicators

The following KPIs are proposed for monitoring User and Access Administration.

| KPI ID | KPI | Measurement Approach |
|---|---|---|
| TUA-KPI-001 | User Account Creation Completion Time | Average time from approved request to account activation. |
| TUA-KPI-002 | Access Request Completion Rate | Completed access requests ÷ total approved requests × 100. |
| TUA-KPI-003 | Access Request Rework Rate | Requests returned for correction ÷ total requests × 100. |
| TUA-KPI-004 | Role Assignment Accuracy | Correctly assigned roles ÷ roles reviewed × 100. |
| TUA-KPI-005 | Access Review Completion Rate | Completed access reviews ÷ scheduled access reviews × 100. |
| TUA-KPI-006 | Unauthorized Access Attempt Count | Number of recorded unauthorized access attempts. |
| TUA-KPI-007 | Inactive Account Review Rate | Inactive accounts reviewed ÷ inactive accounts identified for review × 100. |
| TUA-KPI-008 | Deactivation Completion Time | Average time from approved deactivation request to access removal. |
| TUA-KPI-009 | Administrative Audit Coverage | Recorded required administrative actions ÷ total required administrative actions × 100. |
| TUA-KPI-010 | Excessive Permission Exception Rate | Users with identified excessive permissions ÷ users reviewed × 100. |

### KPI Governance

- Baselines must be established using actual operational records.
- Targets require approval by the appropriate business authority.
- Security-related measures must be interpreted in context.
- A higher number of blocked access attempts does not necessarily indicate poor process performance; it may reflect effective security controls.
- KPI definitions must be reviewed when access policies change.

---

## 19. AS-IS to To-Be Improvement Mapping

| AS-IS Observation / Potential Issue | To-Be Improvement | Expected Benefit |
|---|---|---|
| User information may be maintained separately from operational processes. | Centralized user administration. | Improved account visibility. |
| Permissions may be assigned inconsistently. | Standardized role-based access. | Better access control. |
| User access may not change promptly after role changes. | Structured access modification workflow. | Reduced unnecessary access. |
| Inactive accounts may remain enabled. | Suspension and deactivation lifecycle. | Improved security. |
| Administrative actions may lack traceability. | Audit history. | Improved accountability. |
| Access responsibilities may be unclear. | Defined roles and approval responsibilities. | Better governance. |
| Sensitive information may be exposed unnecessarily. | Least-privilege and record-level controls. | Improved data protection. |
| Access reviews may be irregular. | Periodic access review process. | Better access governance. |
| Password support may be handled inconsistently. | Controlled password reset workflow. | Improved account security. |

---

## 20. User Experience Considerations

### 20.1 User Administration Dashboard

The administrator dashboard should display:

- Total user accounts.
- Active accounts.
- Inactive accounts.
- Suspended accounts.
- Pending access requests.
- Requests awaiting approval.
- Recent account changes.
- Recent role changes.
- Access review status.
- Security-related exceptions.

### 20.2 User Account Screen

The user account screen should provide:

- User profile.
- Assigned role.
- Account status.
- Access permissions.
- Account creation date.
- Last login information.
- Relevant access request history.
- Administrative action history, where authorized.

### 20.3 Role Management Screen

The role management interface should provide:

- Role name.
- Role description.
- Associated permissions.
- Assigned users.
- Role status.
- Last updated date.
- Approval details where applicable.

### 20.4 Permission Management

Permissions should be grouped by module and action.

Administrators should be able to identify:

- View.
- Create.
- Edit.
- Delete.
- Assign.
- Approve.
- Export.
- Administrative actions.

High-risk permissions should be clearly identified.

### 20.5 Access Request Interface

The access request screen should capture required user, role and business justification information.

The request status should remain visible throughout the approval and completion lifecycle.

### 20.6 Account Deactivation

Deactivation should require confirmation and appropriate authorization.

The interface should explain the impact of deactivation and preserve required historical records.

---

## 21. Non-Functional Considerations

| Category | Requirement Consideration |
|---|---|
| Security | Access must be restricted according to approved permissions. |
| Authentication | User identity must be validated through the approved authentication mechanism. |
| Password Protection | Passwords must be stored using appropriate secure hashing. |
| Authorization | Module, action and record-level access must be enforced. |
| Auditability | Material access and administrative actions must be traceable. |
| Reliability | Access controls must behave consistently across platform modules. |
| Performance | Authentication and authorization checks must not cause unacceptable delays. |
| Availability | Authorized users should be able to access the platform according to agreed service expectations. |
| Privacy | Personal and commercial information must be protected. |
| Maintainability | Roles and permissions should be configurable and maintainable. |
| Scalability | Access administration should support additional users and roles. |
| Usability | User administration workflows should be understandable and efficient. |
| Compatibility | Authentication should work across supported browsers and devices. |
| Session Security | Sessions must be protected and invalidated when required. |
| Data Retention | User and audit information must follow approved retention policies. |

Specific security mechanisms and technical thresholds require solution architecture and security validation.

---

## 22. Dependencies

| Dependency ID | Dependency | Related Process / Area |
|---|---|---|
| TUA-DEP-001 | Approved organizational roles and responsibilities. | Business Governance |
| TUA-DEP-002 | Defined user onboarding process. | Business Operations |
| TUA-DEP-003 | Approved role and permission matrix. | Access Governance |
| TUA-DEP-004 | User identity information. | User Administration |
| TUA-DEP-005 | Authentication implementation. | Solution Design |
| TUA-DEP-006 | Secure password handling. | Security Architecture |
| TUA-DEP-007 | Module-level authorization controls. | Application Architecture |
| TUA-DEP-008 | Record-level access rules. | Data and Application Design |
| TUA-DEP-009 | Reporting access requirements. | PG-012 |
| TUA-DEP-010 | Audit logging capability. | Solution Design |
| TUA-DEP-011 | User account lifecycle policy. | Business Governance |
| TUA-DEP-012 | Account suspension and deactivation procedures. | Business Operations |
| TUA-DEP-013 | Access review ownership. | Business Governance |
| TUA-DEP-014 | Data retention policy. | Data Governance |
| TUA-DEP-015 | Security exception escalation process. | Security Governance |
| TUA-DEP-016 | User notification mechanism. | Application Design |
| TUA-DEP-017 | Approved technical security standards. | Security Architecture |

---

## 23. Assumptions

| Assumption ID | Assumption | Validation Requirement |
|---|---|---|
| TUA-ASM-001 | PropConnect will primarily serve internal business users in the initial release. | Confirm user scope. |
| TUA-ASM-002 | Each internal user will have an individual account. | Confirm account policy. |
| TUA-ASM-003 | Role-based access control will be the primary permission model. | Confirm security design. |
| TUA-ASM-004 | A System Administrator role will be required. | Confirm administration responsibilities. |
| TUA-ASM-005 | Management and operational users will require different access levels. | Confirm role matrix. |
| TUA-ASM-006 | Record-level access restrictions may be required for customer and commercial information. | Confirm access policy. |
| TUA-ASM-007 | User account changes will require authorization. | Confirm approval process. |
| TUA-ASM-008 | Administrative activity will be recorded. | Confirm audit requirements. |
| TUA-ASM-009 | Password-based authentication may be used initially. | Confirm authentication design. |
| TUA-ASM-010 | External customers will not receive direct accounts in the initial release. | Confirm scope. |
| TUA-ASM-011 | Periodic access reviews will be required. | Confirm review frequency. |
| TUA-ASM-012 | Access policies will be maintained by authorized business and technical roles. | Confirm ownership. |

---

## 24. Constraints

| Constraint ID | Constraint | Impact |
|---|---|---|
| TUA-CON-001 | Final organizational structure is not yet confirmed. | Role definitions may require revision. |
| TUA-CON-002 | Exact approval authority is not yet established. | Access approval workflow requires validation. |
| TUA-CON-003 | Final permission matrix is not yet approved. | Authorization implementation remains dependent on validation. |
| TUA-CON-004 | Advanced enterprise identity integration is outside initial scope. | Initial authentication capabilities may be limited. |
| TUA-CON-005 | External user accounts are outside initial scope. | External portal access is not supported initially. |
| TUA-CON-006 | Technical security thresholds are not yet defined. | Authentication behavior requires security design. |
| TUA-CON-007 | Record-level access requirements are not fully confirmed. | Detailed authorization rules remain open. |
| TUA-CON-008 | User retention and archival policies are not established. | Historical account management requires validation. |
| TUA-CON-009 | Temporary access requirements are not confirmed. | Expiry behavior requires business agreement. |
| TUA-CON-010 | Audit retention requirements are not yet defined. | Audit storage and retention need further design. |

---

## 25. Open Questions for Business Validation

| Question ID | Open Question | Area |
|---|---|---|
| TUA-OQ-001 | What is the final list of internal user roles? | Role Design |
| TUA-OQ-002 | Who is authorized to approve new user accounts? | Governance |
| TUA-OQ-003 | Who is authorized to approve role changes? | Governance |
| TUA-OQ-004 | Should agents access only their assigned customer records? | Record-Level Security |
| TUA-OQ-005 | Should sales managers have access to all team records? | Management Access |
| TUA-OQ-006 | What information should operations coordinators be allowed to view and update? | Role Permissions |
| TUA-OQ-007 | Should the Business Owner have unrestricted business reporting access? | Reporting Access |
| TUA-OQ-008 | Should System Administrators have access to business records? | Separation of Duties |
| TUA-OQ-009 | Which actions should require additional approval? | Authorization |
| TUA-OQ-010 | Is password-based authentication sufficient for the initial release? | Authentication |
| TUA-OQ-011 | What password policy should be applied? | Security |
| TUA-OQ-012 | What failed-login threshold should trigger account lockout? | Authentication |
| TUA-OQ-013 | What session timeout should apply? | Session Management |
| TUA-OQ-014 | What is the expected user account creation turnaround time? | Operations |
| TUA-OQ-015 | How frequently should access reviews be conducted? | Governance |
| TUA-OQ-016 | What events should trigger immediate access suspension? | Security |
| TUA-OQ-017 | What is the required process for emergency account suspension? | Security |
| TUA-OQ-018 | Should temporary access be supported in the initial release? | Scope |
| TUA-OQ-019 | What is the process for users changing departments or teams? | Account Maintenance |
| TUA-OQ-020 | What account information must be retained after deactivation? | Data Retention |
| TUA-OQ-021 | How long should audit records be retained? | Audit Governance |
| TUA-OQ-022 | Should users receive notifications when their permissions change? | Notifications |
| TUA-OQ-023 | Who can view administrative audit history? | Audit Access |
| TUA-OQ-024 | Are external identity provider integrations expected in future releases? | Future Scope |
| TUA-OQ-025 | Should external property owners or customers receive platform accounts in a future phase? | Future Scope |

---

## 26. Traceability

| Related Reference | Relationship |
|---|---|
| PC-PI-001 | Uses the identified business participant categories. |
| PC-PI-004 | Aligns with the stakeholder register and proposed responsibilities. |
| PC-PI-005 | Supports authentication and access management scope. |
| PC-PI-006 | Aligns with proposed project governance. |
| PC-BAP-001 | Follows the Business Analysis approach. |
| PC-BAP-005 | Applies requirements management and traceability. |
| PC-PA-001 | Aligns with PG-013 and PR-049 to PR-052. |
| PC-PA-014 | Uses the AS-IS User and Access Administration reference. |
| PC-PA-029 | Follows To-Be process design principles. |
| PC-PA-041 | Aligns user access with management reporting permissions. |
| PC-PA-033 to PC-PA-040 | Supports access control across the operational process groups. |

---

## 27. Entry and Exit Criteria

### 27.1 User Access Request Entry Criteria

The process may begin when:

- A user access requirement exists.
- The user can be identified.
- The business reason is documented.
- The requested role or access need is identifiable.

### 27.2 Account Creation Exit Criteria

Account creation is complete when:

- User information is validated.
- Required authorization is obtained.
- A unique User ID is assigned.
- An approved role is assigned.
- Permissions are configured.
- Access settings are validated.
- The account is activated or placed in the appropriate status.
- Required audit information is recorded.

### 27.3 Access Modification Exit Criteria

Access modification is complete when:

- The change request is validated.
- Required approval is obtained.
- The updated role and permissions are applied.
- Unnecessary permissions are removed.
- Access configuration is validated.
- Relevant audit information is recorded.
- The user or requester is notified as appropriate.

### 27.4 Account Deactivation Exit Criteria

Deactivation is complete when:

- The request or initiating event is authorized.
- Account access is disabled.
- Active sessions are invalidated according to the approved design.
- Required historical information is retained.
- Administrative activity is recorded.
- The relevant requester or authority is notified.

### 27.5 Access Review Exit Criteria

An access review is complete when:

- The relevant user accounts are reviewed.
- Role assignments are evaluated.
- Unnecessary permissions are identified.
- Required changes are approved.
- Corrective actions are completed or tracked.
- Review evidence is maintained.

---

## 28. Expected Business Benefits

The proposed User and Access Administration process is expected to support:

1. Centralized user account management.
2. Consistent role-based access.
3. Better protection of customer information.
4. Controlled access to commercial information.
5. Improved user onboarding.
6. Timely access updates when responsibilities change.
7. Reduced risk from inactive accounts.
8. Improved administrative accountability.
9. Better traceability of access changes.
10. Structured periodic access reviews.
11. Improved separation of responsibilities.
12. A scalable foundation for future access management capabilities.

Benefits will be evaluated through validated operational and security measures after implementation.

---

## 29. Validation and Approval

### 29.1 Validation Checklist

| Validation Area | Validation Status |
|---|---|
| Internal user categories | Proposed – Pending validation |
| User onboarding process | Proposed – Pending validation |
| User account creation requirements | Proposed – Pending validation |
| Role catalogue | Proposed – Pending business validation |
| Role-permission matrix | Proposed – Pending approval |
| Module-level access | Proposed – Pending validation |
| Record-level access | Pending business validation |
| Account activation and deactivation | Proposed – Pending validation |
| Authentication requirements | Pending security validation |
| Password reset process | Proposed – Pending technical validation |
| Account lockout rules | Pending security validation |
| Session management | Pending technical validation |
| Administrative audit requirements | Proposed – Pending validation |
| Access review frequency | Pending business validation |
| Temporary access requirements | Pending validation |
| Data retention requirements | Pending governance validation |
| External user access | Outside initial scope – Subject to future review |

### 29.2 Review and Approval

| Role | Name | Status | Date |
|---|---|---|---|
| Business Analyst | Rushikesh Gaikwad | Prepared | 11 December 2026 |
| Business Owner / Sponsor | To be confirmed | Pending Review | TBD |
| Sales Manager | To be confirmed | Pending Review | TBD |
| Operations Coordinator | To be confirmed | Pending Review | TBD |
| System Administrator | To be confirmed | Pending Review | TBD |
| Project Manager / Delivery Lead | To be confirmed | Pending Review | TBD |

---

## 30. Conclusion

The proposed To-Be User and Access Administration process establishes a structured approach to managing user identities, roles, permissions and account lifecycle activities within PropConnect.

It introduces controlled onboarding, role-based access, permission validation, account maintenance, secure authentication support, periodic access review and administrative auditability.

The process provides the security and governance foundation required for the other PropConnect process groups.

The role and permission model will require further validation before detailed functional requirements and technical authorization rules are finalized.

This document completes the initial To-Be process design coverage for all thirteen process groups.

**Next Stage:** To-Be Process Diagrams and Cross-Process Workflow Validation.
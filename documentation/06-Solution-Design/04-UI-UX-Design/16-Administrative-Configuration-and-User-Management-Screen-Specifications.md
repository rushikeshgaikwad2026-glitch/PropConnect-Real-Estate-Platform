# Administrative Configuration and User Management Screen Specifications

## Document Control

| Attribute | Details |
|---|---|
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Document ID | PC-SD-025 |
| Document Name | Administrative Configuration and User Management Screen Specifications |
| Version | 1.0 |
| Date | 13 February 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Document Status | Draft – For Design Review |
| Related Documents | PC-RA-003, PC-RA-004, PC-RA-005, PC-RA-006, PC-RA-007, PC-SD-002, PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-008, PC-SD-010, PC-SD-011, PC-SD-012, PC-SD-018, PC-SD-024 |

---

## 1. Purpose

This document defines the screen-level UI specifications for Administrative Configuration and User Management within PropConnect.

The module enables authorized administrators to manage internal user accounts, assign roles, maintain permissions, configure approved reference data and review administrative activity.

It establishes controlled administration capabilities to support secure and consistent operation of the application.

## 2. Business Context

PropConnect is expected to support several internal user roles, including:

- Business Owner / Sponsor.
- Sales Manager.
- Real Estate Agent.
- Operations Coordinator.
- System Administrator.

These users require different levels of access based on their responsibilities.

The platform also uses configurable reference values across operational modules, such as property types, enquiry sources, statuses, activity types and other controlled classifications.

A centralized administration module will help maintain consistent access and configuration without requiring changes to application code for every permitted configuration update.

The exact administrative responsibilities and approval controls remain subject to business and security validation.

## 3. Scope

### 3.1 In Scope

- Internal user account listing.
- User account creation.
- User profile management.
- User account activation and deactivation.
- Role creation and management.
- Permission catalogue.
- Role-permission assignment.
- User-role assignment.
- User access review.
- Reference data management.
- Configurable lookup values.
- Selected application settings.
- Administrative audit history.
- Controlled configuration changes.

### 3.2 Out of Scope

- External customer self-registration.
- Public user account management.
- Identity federation implementation.
- Enterprise single sign-on implementation.
- Biometric authentication.
- Payroll and employee management.
- HR administration.
- Device management.
- Network administration.
- Infrastructure monitoring.
- Direct database administration through the application.
- Unrestricted editing of system security policies.
- Password visibility or retrieval.
- Deletion of audit history through normal administrative workflows.

## 4. Administrative Design Principles

1. **Least privilege:** Users should receive only the access necessary for their responsibilities.
2. **Role-based access:** Permissions should be assigned through controlled roles wherever practical.
3. **Separation of duties:** Sensitive administrative actions should have appropriate restrictions.
4. **Traceability:** Administrative changes must be recorded.
5. **Controlled configuration:** Reference data changes must not invalidate existing business records.
6. **Account lifecycle management:** User access must be manageable throughout account creation, activation, suspension and deactivation.
7. **Secure defaults:** New users must not receive unrestricted permissions by default.
8. **No credential exposure:** Passwords and authentication secrets must never be displayed.
9. **Backend enforcement:** Access restrictions must be enforced by the application backend, not only by hiding interface elements.
10. **Reversibility where appropriate:** Configuration changes should preserve historical references and support controlled deactivation.

## 5. Screen Inventory

| Screen ID | Screen Name | Purpose |
|---|---|---|
| SCR-111 | Administration Dashboard | View administrative summaries |
| SCR-112 | User Management List | Search and manage user accounts |
| SCR-113 | Create User | Create an internal user account |
| SCR-114 | User Details | View user information and access |
| SCR-115 | Edit User | Update user profile information |
| SCR-116 | User Role Assignment | Assign roles to users |
| SCR-117 | Role Management List | View and manage roles |
| SCR-118 | Create Role | Create a new role |
| SCR-119 | Role Details | View role information |
| SCR-120 | Edit Role | Update role information |
| SCR-121 | Permission Catalogue | View available permissions |
| SCR-122 | Role-Permission Management | Assign permissions to roles |
| SCR-123 | Reference Data Management | Manage configurable lookup values |
| SCR-124 | Create Reference Value | Add a configuration value |
| SCR-125 | Edit Reference Value | Update a configuration value |
| SCR-126 | Application Settings | Manage approved application settings |
| SCR-127 | Administrative Audit History | Review administrative changes |

## 6. User Roles and Access

| User Role | Proposed Access |
|---|---|
| Business Owner / Sponsor | View permitted administrative summaries |
| Sales Manager | No general administrative access; business-level access only |
| Real Estate Agent | No administrative configuration access |
| Operations Coordinator | No general administrative configuration access |
| System Administrator | Manage permitted user, role and configuration functions |

Administrative privileges should be explicitly assigned.

A System Administrator's ability to manage application accounts and configuration does not automatically grant unrestricted access to all customer, commercial or business records.

Sensitive actions may require additional authorization or review.

## 7. Administration Dashboard – SCR-111

### 7.1 Purpose

Provides a consolidated overview of administrative information.

### 7.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Administration                                                  |
+----------------------------------------------------------------+
| Total Users | Active Users | Inactive Users | Roles | Permissions|
+----------------------------------------------------------------+
| User Management                                                  |
| Recently Created Users | Pending Access Actions                  |
+----------------------------------------------------------------+
| Role and Permission Overview                                     |
+----------------------------------------------------------------+
| Reference Data                                                   |
| Active Categories | Inactive Values | Recent Changes             |
+----------------------------------------------------------------+
| Recent Administrative Activity                                   |
+----------------------------------------------------------------+
```

### 7.3 Dashboard Indicators

| Indicator ID | Indicator | Description |
|---|---|---|
| ADM-KPI-001 | Total Users | Total internal user accounts |
| ADM-KPI-002 | Active Users | Accounts currently active |
| ADM-KPI-003 | Inactive Users | Accounts currently inactive |
| ADM-KPI-004 | Total Roles | Configured application roles |
| ADM-KPI-005 | Total Permissions | Available permission definitions |
| ADM-KPI-006 | Reference Categories | Configured reference data categories |
| ADM-KPI-007 | Recent Changes | Recently recorded administrative changes |

### 7.4 Dashboard Behaviour

- Display administrative information according to the user's permissions.
- Provide navigation to user, role and configuration management.
- Display recent administrative activity.
- Distinguish active and inactive accounts.
- Do not expose passwords, authentication secrets or sensitive credentials.
- Provide a timestamp for recently updated information.

## 8. User Management List – SCR-112

### 8.1 Purpose

Allows authorized administrators to search and review internal user accounts.

### 8.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| User Management                                [+ Create User]  |
+----------------------------------------------------------------+
| Search... [Role] [Status] [Department] [Created Date]           |
+----------------------------------------------------------------+
| User ID | Name | Email | Role | Status | Last Updated           |
+----------------------------------------------------------------+
| USER-001 | Example | user@example.com | Agent | Active | Date    |
| USER-002 | Example | user2@example.com | Manager | Active      |
+----------------------------------------------------------------+
|                         Pagination                             |
+----------------------------------------------------------------+
```

### 8.3 Screen Elements

| Element ID | Element | Description |
|---|---|---|
| UMS-001 | Page Header | Display user management title |
| UMS-002 | Create User | Open user creation form |
| UMS-003 | Search Field | Search user records |
| UMS-004 | Role Filter | Filter by assigned role |
| UMS-005 | Status Filter | Filter by account status |
| UMS-006 | Department Filter | Filter by configured department, if used |
| UMS-007 | Created Date Filter | Filter by account creation period |
| UMS-008 | User Table | Display user records |
| UMS-009 | Row Actions | View, edit or manage access |
| UMS-010 | Pagination | Navigate user records |

### 8.4 Proposed Table Columns

| Column | Description |
|---|---|
| User ID | Unique user reference |
| Full Name | User name |
| Email | Registered email address |
| Assigned Roles | Assigned application roles |
| Account Status | Active, inactive or other approved state |
| Agent Profile | Associated agent profile, where applicable |
| Created Date | Account creation date |
| Last Updated | Latest account update |
| Actions | Available administrative actions |

### 8.5 Behaviour

- Search by user name, email or user ID.
- Filter by role and account status.
- Display only records permitted to the administrator.
- Provide navigation to user details.
- Prevent unauthorized account modification.
- Use pagination for large user lists.

## 9. Create User – SCR-113

### 9.1 Purpose

Allows an authorized administrator to create an internal application account.

### 9.2 Form Sections

1. Personal Information.
2. Account Information.
3. Role Assignment.
4. Agent Association, where applicable.
5. Account Configuration.

### 9.3 Personal Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| USR-001 | User ID | System Generated | Yes | Unique user reference |
| USR-002 | First Name | Text | Yes | User first name |
| USR-003 | Last Name | Text | Yes | User last name |
| USR-004 | Email Address | Email | Yes | Unique login identifier, subject to authentication design |
| USR-005 | Contact Number | Text | No | Contact information |
| USR-006 | Department | Dropdown / Text | No | Organizational department, if configured |

### 9.4 Account Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| USR-007 | Account Status | System Controlled | Yes | Initial account status |
| USR-008 | Account Created Date | System Generated | Yes | Creation timestamp |
| USR-009 | Created By | System Generated | Yes | Administrator creating account |

### 9.5 Role Assignment

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| USR-010 | Assigned Role | Role Lookup | Yes | Initial role |
| USR-011 | Additional Roles | Multi-select | No | Additional authorized roles |

### 9.6 Agent Association

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| USR-012 | Agent Profile | Agent Lookup | Conditional | Associated agent profile |

An agent profile should be associated only when the user's business role requires agent functionality.

The relationship between User and AgentProfile must follow the approved data model.

### 9.7 Validation Rules

- First name and last name are mandatory.
- Email address must be valid and unique.
- Account must not be created with unrestricted permissions by default.
- At least one valid role must be assigned.
- Assigned roles must be available to the administrator.
- Agent profile association must be valid when required.
- New accounts should follow the approved activation workflow.
- Creation must be permission-controlled and audited.

### 9.8 Account Activation

The application should support a controlled account activation process.

Possible activation mechanisms include administrator-triggered activation, invitation-based activation or another approved authentication workflow.

The final mechanism requires technical and security validation.

Passwords must not be manually displayed or stored in readable form.

## 10. User Details – SCR-114

### 10.1 Purpose

Displays user profile information, assigned roles and account status.

### 10.2 Proposed Screen Layout

```text
+-----------------------------------------------------------+
| Administration > User Details                    [Edit User]    |
+-----------------------------------------------------------+
| User Name | Email | Account Status                              |
+-----------------------------------------------------------+
| Personal Information                                             |
+-----------------------------------------------------------+
| Assigned Roles                                                   |
+-----------------------------------------------------------+
| Associated Agent Profile                                         |
+-----------------------------------------------------------+
| Account Information                                               |
+-----------------------------------------------------------+
| Recent Access and Administrative History                         |
+-----------------------------------------------------------+
```

### 10.3 Information Sections

| Section | Description |
|---|---|
| User Summary | Name, email and user reference |
| Personal Information | Contact and department information |
| Account Status | Current account state |
| Assigned Roles | User's role assignments |
| Agent Association | Linked agent profile |
| Account Dates | Creation and update timestamps |
| Access Information | Permitted account activity information |
| Administrative History | Recorded user-related changes |

### 10.4 Available Actions

Depending on permissions:

- Edit User.
- Assign Roles.
- Remove Role Assignment.
- Activate Account.
- Deactivate Account.
- View Administrative History.

Password retrieval and display must never be available.

## 11. Edit User – SCR-115

### 11.1 Purpose

Allows administrators to update permitted user information.

### 11.2 Editable Fields

- First name.
- Last name.
- Contact number.
- Department.
- Permitted agent association.
- Other approved profile fields.

Role assignment and account status changes should use their respective controlled actions where appropriate.

### 11.3 Update Workflow

1. Administrator opens user details.
2. Administrator selects Edit User.
3. System retrieves current profile information.
4. Administrator updates permitted fields.
5. System validates changes.
6. Administrator saves the changes.
7. System records the update.
8. Updated profile is displayed.

### 11.4 Update Controls

- User ID must remain immutable.
- Email uniqueness must be maintained.
- Historical records must retain their user references.
- Deactivation must not delete historical activity.
- Sensitive account changes must be audited.
- A user must not be able to elevate their own privileges through ordinary profile editing.

## 12. User Role Assignment – SCR-116

### 12.1 Purpose

Allows authorized administrators to assign or remove roles for internal users.

### 12.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| User Role Assignment                                             |
+----------------------------------------------------------------+
| User: Example User                                                |
+----------------------------------------------------------------+
| Available Roles                                                   |
| [ ] Business Owner / Sponsor                                      |
| [ ] Sales Manager                                                  |
| [ ] Real Estate Agent                                              |
| [ ] Operations Coordinator                                        |
| [ ] System Administrator                                          |
+----------------------------------------------------------------+
| Current Role Assignments                                          |
+----------------------------------------------------------------+
| [Save Changes] [Cancel]                                           |
+----------------------------------------------------------------+
```

### 12.3 Role Assignment Rules

- A user must have at least one valid role unless an approved exception exists.
- Only authorized administrators can assign roles.
- Role assignment must be validated against the administrator's authority.
- Privileged roles should require stronger controls.
- Role changes must be auditable.
- Removing a role must not delete historical activity.
- The system must prevent unauthorized privilege escalation.

### 12.4 Self-Administration Controls

An administrator should not be able to grant themselves additional privileges through ordinary role assignment.

The process for changing privileged administrator access should require an approved administrative control or independent authorization mechanism.

## 13. Role Management List – SCR-117

### 13.1 Purpose

Provides a consolidated view of configured application roles.

### 13.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Role Management                                [+ Create Role]   |
+----------------------------------------------------------------+
| Search Roles... [Status]                                         |
+----------------------------------------------------------------+
| Role ID | Role Name | Description | Users | Status              |
+----------------------------------------------------------------+
| ROLE-001 | Agent | Operational agent access | 5 | Active          |
| ROLE-002 | Manager | Management access | 2 | Active               |
+----------------------------------------------------------------+
```

### 13.3 Proposed Initial Roles

| Role ID | Role Name | Description |
|---|---|---|
| ROLE-001 | Business Owner / Sponsor | Management-level access |
| ROLE-002 | Sales Manager | Sales team management access |
| ROLE-003 | Real Estate Agent | Agent operational access |
| ROLE-004 | Operations Coordinator | Operational coordination access |
| ROLE-005 | System Administrator | Application administration access |

These are proposed application roles. Final role definitions and permission assignments require validation.

### 13.4 Table Columns

- Role ID.
- Role Name.
- Description.
- Assigned User Count.
- Role Status.
- Created Date.
- Last Updated.
- Available Actions.

## 14. Create Role – SCR-118

### 14.1 Purpose

Allows authorized administrators to create a new application role.

### 14.2 Form Fields

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| RLF-001 | Role ID | System Generated | Yes | Unique role reference |
| RLF-002 | Role Name | Text | Yes | Role name |
| RLF-003 | Role Description | Text Area | Yes | Purpose and responsibilities |
| RLF-004 | Role Status | Dropdown | Yes | Initial role status |
| RLF-005 | Created By | System Generated | Yes | Creating administrator |
| RLF-006 | Created Date | System Generated | Yes | Creation timestamp |

### 14.3 Validation Rules

- Role name must be unique.
- Role description is mandatory.
- Reserved system roles must not be duplicated.
- New roles should not automatically inherit unrestricted permissions.
- Role creation must be audited.
- Only authorized administrators can create roles.

## 15. Role Details – SCR-119

### 15.1 Purpose

Displays role information, assigned users and associated permissions.

### 15.2 Information Sections

| Section | Description |
|---|---|
| Role Summary | Role ID, name and description |
| Role Status | Active or inactive |
| Assigned Users | Users with the role |
| Permissions | Associated permission set |
| Role History | Recorded role changes |

### 15.3 Available Actions

- Edit Role.
- Manage Permissions.
- View Assigned Users.
- Deactivate Role, subject to validation.

## 16. Edit Role – SCR-120

### 16.1 Purpose

Allows authorized administrators to update role information.

### 16.2 Editable Information

- Role name, where permitted.
- Description.
- Role status, subject to validation.

### 16.3 Controls

- Role ID must remain immutable.
- Reserved system roles must have protected attributes.
- Role changes must be audited.
- In-use roles must not be deactivated without reviewing assigned users.
- Role deactivation must not silently remove access without a traceable process.
- Role deletion should not be available through normal workflows when historical assignments exist.

## 17. Permission Catalogue – SCR-121

### 17.1 Purpose

Provides a structured catalogue of application permissions.

### 17.2 Permission Design

Permissions should be defined around application modules and permitted actions.

### 17.3 Proposed Permission Categories

| Category | Description |
|---|---|
| Dashboard | Dashboard access |
| Property | Property record access |
| Owner | Owner record access |
| Customer | Customer record access |
| Enquiry | Enquiry management |
| Lead and Opportunity | Lead and opportunity access |
| Agent | Agent and assignment management |
| Follow-up | Follow-up activity access |
| Property Matching | Search and shortlist access |
| Site Visit | Site visit management |
| Negotiation | Negotiation and offer access |
| Transaction | Transaction management |
| Reporting | Report viewing and export |
| User Administration | User account management |
| Role Administration | Role and permission management |
| Reference Data | Lookup configuration |
| Application Settings | Approved application configuration |
| Audit History | Audit record access |

### 17.4 Proposed Permission Actions

- View.
- Create.
- Edit.
- Assign.
- Reassign.
- Complete.
- Cancel.
- Close.
- Export.
- Configure.
- Administer.

Not every action applies to every module.

### 17.5 Permission Catalogue Columns

| Column | Description |
|---|---|
| Permission ID | Unique permission reference |
| Permission Name | Permission label |
| Module | Application module |
| Action | Permitted action |
| Description | Permission purpose |
| Status | Active or inactive |

### 17.6 Permission Controls

- Permission identifiers must be unique.
- Permission definitions should be controlled.
- Permission changes must be audited.
- System-critical permissions must be protected.
- Permission removal must consider existing role assignments.

## 18. Role-Permission Management – SCR-122

### 18.1 Purpose

Allows authorized administrators to associate permissions with application roles.

### 18.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Role-Permission Management                                       |
+----------------------------------------------------------------+
| Selected Role: Real Estate Agent                                 |
+----------------------------------------------------------------+
| Module              | View | Create | Edit | Assign | Export    |
|----------------------------------------------------------------|
| Property             |  Y   |   Y    |  Y   |   -    |    -      |
| Customer             |  Y   |   Y    |  Y   |   -    |    -      |
| Enquiry              |  Y   |   Y    |  Y   |   -    |    -      |
| Negotiation          |  Y   |   Y    |  Y   |   -    |    -      |
| Transaction          |  Y   |   -    |  Y   |   -    |    -      |
| Reporting            |  Y   |   -    |  -   |   -    |    -      |
+----------------------------------------------------------------+
| [Save Permissions] [Cancel]                                     |
+----------------------------------------------------------------+
```

### 18.3 Permission Assignment Behaviour

- Display permissions grouped by module.
- Allow authorized administrators to assign or remove permissions.
- Display the current permission state.
- Highlight sensitive administrative permissions.
- Validate incompatible permission combinations.
- Require confirmation before saving high-impact changes.
- Record the administrator and timestamp.

### 18.4 Permission Evaluation

The application should determine effective access using the approved user-role and role-permission relationships.

Where a user has multiple roles, the permission combination and any explicit restrictions must follow an agreed authorization policy.

The exact conflict-resolution model requires security and technical validation.

### 18.5 Important Controls

- A user must not receive permissions solely because a screen is visible.
- Backend authorization must validate every protected operation.
- High-privilege permissions must be restricted.
- Role changes should take effect according to the approved session and authorization refresh policy.
- Permission changes must be auditable.

## 19. Reference Data Management – SCR-123

### 19.1 Purpose

Allows authorized administrators to manage approved configurable reference values used across PropConnect.

### 19.2 Proposed Reference Data Categories

| Category | Example Values |
|---|---|
| Property Type | Apartment, Villa, Row House |
| Property Transaction Type | Sale, Rental |
| Property Status | Draft, Available, Reserved, Under Offer, Sold, Rented, Inactive, Withdrawn |
| Customer Type | Buyer, Tenant |
| Enquiry Source | Website, Referral, Walk-in, Phone, Other |
| Enquiry Status | New, Under Review, Assigned, Qualified, Converted, Closed, Rejected |
| Lead Status | Configured lead lifecycle values |
| Opportunity Stage | Configured opportunity stages |
| Follow-up Type | Call, Meeting, Email, Other |
| Site Visit Status | Scheduled, Confirmed, Rescheduled, Completed, Cancelled, No Show |
| Negotiation Status | Approved negotiation lifecycle values |
| Offer Type | Initial Offer, Counteroffer, Revised Offer |
| Transaction Status | Initiated, In Progress, Awaiting Action, On Hold, Completed, Cancelled, Terminated |
| Milestone Category | Approved milestone categories |
| Blocker Category | Approved blocker categories |
| Priority | Low, Medium, High, Critical |

The examples above must be reconciled with the approved business rules and individual module specifications before configuration.

### 19.3 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Reference Data Management                                       |
+----------------------------------------------------------------+
| Search... [Category] [Status]                                    |
+----------------------------------------------------------------+
| Category | Value | Display Order | Status | Last Updated         |
+----------------------------------------------------------------+
| Property Type | Apartment | 1 | Active | Date                    |
| Property Type | Villa | 2 | Active | Date                        |
+----------------------------------------------------------------+
|                         [+ Add Reference Value]                 |
+----------------------------------------------------------------+
```

### 19.4 Table Columns

- Reference ID.
- Category.
- Value.
- Description.
- Display Order.
- Status.
- Created Date.
- Last Updated.
- Available Actions.

### 19.5 Reference Data Controls

- Values must be unique within their category where required.
- Mandatory system values must be protected.
- In-use reference values should normally be deactivated rather than deleted.
- Deactivated values must remain available for historical records.
- Display order should be configurable where applicable.
- Reference data changes must be audited.
- Status changes must not invalidate existing business records.

## 20. Create Reference Value – SCR-124

### 20.1 Purpose

Allows authorized administrators to add a configurable reference value.

### 20.2 Form Fields

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| RDF-001 | Reference ID | System Generated | Yes | Unique reference |
| RDF-002 | Category | Dropdown | Yes | Reference data category |
| RDF-003 | Value | Text | Yes | New reference value |
| RDF-004 | Description | Text Area | No | Meaning of the value |
| RDF-005 | Display Order | Numeric | No | Display sequence |
| RDF-006 | Status | Dropdown | Yes | Active or inactive |
| RDF-007 | Created By | System Generated | Yes | Creating administrator |

### 20.3 Validation Rules

- Category is mandatory.
- Value is mandatory.
- Duplicate values within a category must be prevented where uniqueness applies.
- Display order must be valid.
- Only supported categories may be configured.
- System-reserved values must be protected.
- Creation must be audited.

## 21. Edit Reference Value – SCR-125

### 21.1 Purpose

Allows authorized administrators to update permitted reference information.

### 21.2 Editable Fields

- Display label.
- Description.
- Display order.
- Status.

Changes to the underlying reference key or meaning must be restricted where existing records depend on it.

### 21.3 Update Controls

- Reference ID must remain immutable.
- Historical records must retain their original reference.
- In-use values must not be deleted.
- Deactivation must prevent inappropriate selection for new records while preserving historical visibility.
- Changes to lifecycle values must be reviewed against related process and screen specifications.
- All changes must be audited.

## 22. Application Settings – SCR-126

### 22.1 Purpose

Allows authorized administrators to manage selected application-level settings.

### 22.2 Proposed Settings Categories

| Category | Examples |
|---|---|
| Organization Profile | Organization display name and contact details |
| Localization | Display date format and time zone |
| Application Preferences | Approved display preferences |
| Notification Preferences | Supported notification configuration |
| Record Numbering | Approved reference numbering settings |
| Session Preferences | Approved session configuration, where supported |

### 22.3 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Application Settings                                            |
+----------------------------------------------------------------+
| Organization Profile                                             |
| Display Name | Contact Information                               |
+----------------------------------------------------------------+
| Localization                                                     |
| Time Zone | Date Format | Currency Display                       |
+----------------------------------------------------------------+
| Notification Preferences                                         |
| Supported Notification Settings                                  |
+----------------------------------------------------------------+
| Record Numbering                                                 |
| Approved Reference Configuration                                 |
+----------------------------------------------------------------+
| [Save Changes]                                                   |
+----------------------------------------------------------------+
```

### 22.4 Configuration Controls

- Only approved settings should be editable.
- Sensitive security settings should not be exposed as ordinary preferences.
- Changes must be validated before saving.
- High-impact changes should require confirmation.
- Changes must be audited.
- Unsupported configuration options must not be displayed as active capabilities.

### 22.5 Important Technical Considerations

- Date and time handling must be consistent across application modules.
- Currency display must not alter stored commercial values.
- Time zone configuration must be considered when storing and displaying timestamps.
- Record numbering changes must not create duplicate identifiers.
- Notification settings must not bypass user permissions.

## 23. Administrative Audit History – SCR-127

### 23.1 Purpose

Provides a controlled view of administrative actions and configuration changes.

### 23.2 Proposed Screen Layout

```text
+-----------------------------------------------------------+
| Administrative Audit History                                    |
+-----------------------------------------------------------+
| Search... [User] [Action Type] [Module] [Date Range]            |
+-----------------------------------------------------------+
| Event ID | User | Action | Module | Timestamp | Record Reference |
+-----------------------------------------------------------+
| AUD-001 | Admin | User Created | User Management | Date | USER-1 |
| AUD-002 | Admin | Role Updated | Role Management | Date | ROLE-2 |
+-----------------------------------------------------------+
|                         Pagination                             |
+-----------------------------------------------------------+
```

### 23.3 Audit Information

| Field | Description |
|---|---|
| Event ID | Unique audit event reference |
| Acting User | User performing the action |
| Action Type | Create, update, assign, deactivate or other action |
| Module | Affected administrative module |
| Record Reference | Affected record |
| Previous Value | Previous value where appropriate |
| New Value | Updated value where appropriate |
| Event Timestamp | Date and time |
| Outcome | Success or failure where recorded |

### 23.4 Audit Behaviour

- Audit records must be read-only through ordinary administrative workflows.
- Search and filters must be permission-controlled.
- Sensitive credential values must never be recorded in audit details.
- Audit history should support investigation of access and configuration changes.
- Audit records must not be silently modified or deleted.
- Retention and archival rules require governance validation.

## 24. User Account Lifecycle

### 24.1 Proposed Account Statuses

| Status | Description |
|---|---|
| Pending Activation | Account created but not yet activated |
| Active | Account permitted to authenticate, subject to controls |
| Suspended | Account access temporarily restricted |
| Inactive | Account deactivated |
| Locked | Account temporarily restricted under an approved security rule |

### 24.2 Proposed Lifecycle

```mermaid
stateDiagram-v2
    [*] --> PendingActivation
    PendingActivation --> Active: Activation completed
    PendingActivation --> Inactive: Deactivate
    Active --> Suspended: Suspend access
    Suspended --> Active: Reinstate
    Active --> Inactive: Deactivate
    Suspended --> Inactive: Deactivate
    Active --> Locked: Security restriction
    Locked --> Active: Authorized unlock
    Inactive --> Active: Authorized reactivation
```

Exact status transitions and security-triggered behaviour require technical and business validation.

### 24.3 Lifecycle Controls

- Deactivated accounts must not authenticate.
- User historical activity must remain traceable.
- Reactivation must be permission-controlled.
- Account locking must follow approved security rules.
- Suspension and deactivation must be auditable.
- Account status must not automatically delete related agent or business records.

## 25. Role and Permission Governance

### 25.1 Proposed Governance Rules

- Every user must have an explicitly assigned role.
- Permissions must be assigned through approved role definitions wherever practical.
- High-privilege permissions must be restricted.
- Changes to role permissions must be audited.
- Role deactivation must consider assigned users.
- Users must not be able to elevate their own access.
- Privileged access should be reviewed periodically according to an approved governance schedule.
- Unused roles and permissions should be reviewed before deactivation.

### 25.2 Access Review Information

An access review should capture:

- User reference.
- Assigned roles.
- Effective permissions.
- Review date.
- Reviewer.
- Review outcome.
- Required changes.
- Completion status.

The review frequency and approval process require governance validation.

## 26. Data Relationships

| Entity | Relationship Purpose |
|---|---|
| User | Internal application account |
| Role | Configured application role |
| Permission | Defined application capability |
| UserRole | Association between user and role |
| RolePermission | Association between role and permission |
| AgentProfile | Optional business profile associated with a user |
| AuditEvent | Administrative and security activity history |
| Reference Data | Configurable lookup values |
| Application Settings | Approved configuration values |

### 26.1 Data Integrity Controls

- User email identifiers must follow approved uniqueness rules.
- UserRole must prevent duplicate user-role associations.
- RolePermission must prevent duplicate role-permission associations.
- Role and permission identifiers must remain stable.
- Historical user references must be preserved.
- Reference values must not be removed when historical records depend on them.
- Administrative audit references must remain traceable.

The existing logical and physical database designs must be reconciled to confirm how reference data and application settings are represented. Dedicated entities or controlled configuration structures should be selected through technical design review rather than assumed to exist.

## 27. Security and Audit Requirements

### 27.1 Authentication

- Authentication must be handled through the approved authentication mechanism.
- Passwords must never be displayed in the interface.
- Passwords must not be stored in plaintext.
- Authentication secrets must be protected.
- Account activation and recovery must follow approved security workflows.

### 27.2 Authorization

- Every protected operation must be authorized by the backend.
- UI visibility alone must not be treated as authorization.
- Role and permission changes must be auditable.
- Privileged administrative actions must have appropriate restrictions.
- Access must follow the least-privilege principle.

### 27.3 Audit

The system should record:

- User creation.
- User profile changes.
- Account activation and deactivation.
- Role assignments and removals.
- Role creation and updates.
- Permission changes.
- Reference data changes.
- Application setting changes.
- Administrative access events, where supported.

## 28. Screen-to-Requirement Traceability

| Screen | Business Capability | Related Use Case |
|---|---|---|
| SCR-111 | Administration Dashboard | UC-002, UC-017 |
| SCR-112 | User Management | UC-002 |
| SCR-113 | Create User | UC-002 |
| SCR-114 | User Details | UC-002 |
| SCR-115 | Edit User | UC-002 |
| SCR-116 | User Role Assignment | UC-002 |
| SCR-117 | Role Management | UC-002, UC-017 |
| SCR-118 | Create Role | UC-017 |
| SCR-119 | Role Details | UC-017 |
| SCR-120 | Edit Role | UC-017 |
| SCR-121 | Permission Catalogue | UC-017 |
| SCR-122 | Role-Permission Management | UC-017 |
| SCR-123 | Reference Data Management | UC-017 |
| SCR-124 | Create Reference Value | UC-017 |
| SCR-125 | Edit Reference Value | UC-017 |
| SCR-126 | Application Settings | UC-017 |
| SCR-127 | Administrative Audit History | UC-018 |

Detailed functional requirement, business rule, user story and test case mapping will be completed during consolidated UI traceability.

## 29. Screen-Level Acceptance Criteria

### 29.1 User Management

| AC ID | Acceptance Criterion |
|---|---|
| AC-ADM-001 | Authorized administrators can view the user management list. |
| AC-ADM-002 | Users can be searched and filtered. |
| AC-ADM-003 | Authorized administrators can create internal user accounts. |
| AC-ADM-004 | Duplicate user email identifiers are prevented. |
| AC-ADM-005 | User profile information can be updated within permitted boundaries. |
| AC-ADM-006 | User accounts can be activated or deactivated through controlled workflows. |
| AC-ADM-007 | Historical user activity remains traceable after deactivation. |

### 29.2 Roles and Permissions

| AC ID | Acceptance Criterion |
|---|---|
| AC-ADM-008 | Authorized administrators can view configured roles. |
| AC-ADM-009 | New roles can be created with unique identifiers and names. |
| AC-ADM-010 | Users can be assigned and removed from roles through controlled workflows. |
| AC-ADM-011 | Authorized administrators can view the permission catalogue. |
| AC-ADM-012 | Role permissions can be managed by authorized users. |
| AC-ADM-013 | Unauthorized privilege escalation is prevented. |
| AC-ADM-014 | High-privilege permission changes are appropriately restricted and audited. |

### 29.3 Reference Data and Settings

| AC ID | Acceptance Criterion |
|---|---|
| AC-ADM-015 | Authorized administrators can view reference data categories. |
| AC-ADM-016 | Valid reference values can be created. |
| AC-ADM-017 | Duplicate values are prevented where uniqueness rules apply. |
| AC-ADM-018 | In-use reference values cannot be silently deleted. |
| AC-ADM-019 | Approved application settings can be updated. |
| AC-ADM-020 | Invalid configuration changes are rejected with clear feedback. |

### 29.4 Audit and Security

| AC ID | Acceptance Criterion |
|---|---|
| AC-ADM-021 | Administrative changes are recorded in audit history. |
| AC-ADM-022 | Audit history is read-only through normal administrative workflows. |
| AC-ADM-023 | Passwords and authentication secrets are never displayed. |
| AC-ADM-024 | Backend authorization protects administrative operations. |
| AC-ADM-025 | Users cannot grant themselves unauthorized privileges. |
| AC-ADM-026 | Administrative information is visible only to authorized users. |

## 30. Open Design Decisions

| ID | Decision Area | Current Position |
|---|---|---|
| UXD-161 | User activation mechanism | Requires technical validation |
| UXD-162 | User email uniqueness rules | Requires technical validation |
| UXD-163 | Multiple roles per user | Requires business validation |
| UXD-164 | Privileged role assignment process | Requires governance validation |
| UXD-165 | Role-permission conflict resolution | Requires security validation |
| UXD-166 | Self-administration restrictions | Requires security validation |
| UXD-167 | User suspension and locking rules | Requires security validation |
| UXD-168 | AgentProfile association cardinality | Requires data model reconciliation |
| UXD-169 | Reference data storage structure | Requires technical validation |
| UXD-170 | Protected system reference values | Requires business validation |
| UXD-171 | Reference value deactivation behaviour | Requires cross-module validation |
| UXD-172 | Application settings catalogue | Requires technical validation |
| UXD-173 | Administrative audit retention | Requires governance validation |
| UXD-174 | Periodic access review frequency | Requires governance validation |
| UXD-175 | Administrative approval requirements | Requires business validation |
| UXD-176 | User access refresh after permission changes | Requires technical validation |

## 31. Design Validation Checklist

| Validation Area | Status |
|---|---|
| Administration dashboard | Pending |
| User management list | Pending |
| User creation | Pending |
| User details | Pending |
| User profile editing | Pending |
| User role assignment | Pending |
| Role management | Pending |
| Role creation and editing | Pending |
| Permission catalogue | Pending |
| Role-permission management | Pending |
| Reference data management | Pending |
| Reference value creation and editing | Pending |
| Application settings | Pending |
| Administrative audit history | Pending |
| Account lifecycle | Pending |
| Least-privilege enforcement | Pending |
| Privileged access governance | Pending |
| Data model consistency | Pending |

## 32. Conclusion

This document defines the proposed screen-level specifications for Administrative Configuration and User Management.

It establishes controlled administration of internal user accounts, roles, permissions, reference data, application settings and administrative audit information.

The design emphasizes least privilege, controlled configuration, secure account lifecycle management and traceability of administrative changes.

The next activity will be a consolidated UI/UX design consistency review. This review will reconcile the screen inventory and module specifications, identify duplicate or missing screens, verify identifiers and traceability, and prepare the UI/UX design package for wireframing and prototype development.

---

**End of Document**
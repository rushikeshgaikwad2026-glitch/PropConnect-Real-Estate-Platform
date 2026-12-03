# Agent Management and Assignment Screen Specifications

## Document Control

| Attribute | Details |
|---|---|
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Document ID | PC-SD-018 |
| Document Name | Agent Management and Assignment Screen Specifications |
| Version | 1.0 |
| Date | 06 February 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Document Status | Draft – For Design Review |
| Related Documents | PC-RA-003, PC-RA-005, PC-RA-006, PC-RA-007, PC-SD-002, PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-008, PC-SD-010, PC-SD-011, PC-SD-016, PC-SD-017 |

---

## 1. Purpose

This document defines the screen-level UI specifications for Agent Management and Assignment within PropConnect.

The module enables authorized users to maintain agent profiles, review agent workload, assign enquiries and leads, reassign operational responsibilities and track assignment history.

It establishes the screen structure, information fields, interactions, validation rules, permissions and acceptance criteria required to support agent coordination.

## 2. Business Context

Real estate agents are responsible for handling customer requirements and progressing enquiries, leads and opportunities through the consultancy lifecycle.

The business requires a structured mechanism to:

- Maintain agent profile information.
- Identify active and inactive agents.
- Review agent workload.
- Assign enquiries and leads.
- Reassign work when necessary.
- Maintain assignment history.
- Support workload visibility for managers.
- Avoid uncontrolled or duplicate assignments.

Agent profile information and system user account information are related but distinct.

An agent profile represents operational information about an agent. A user account represents access credentials and permissions for using the platform.

## 3. Scope

### 3.1 In Scope

- Agent profile listing.
- Agent registration and maintenance.
- Agent details.
- Agent status management.
- Agent workload overview.
- Enquiry assignment.
- Lead assignment.
- Reassignment.
- Assignment history.
- Assignment reason and notes.
- Assignment-related notifications within the application, where supported.

### 3.2 Out of Scope

- Payroll and salary management.
- Commission calculation and payout.
- Attendance and leave management.
- Employee performance appraisal.
- Recruitment management.
- GPS-based agent tracking.
- Automated agent ranking.
- AI-based assignment recommendations.
- External messaging integrations not approved for the initial release.

## 4. Screen Inventory

| Screen ID | Screen Name | Purpose |
|---|---|---|
| SCR-039 | Agent List | Search and view agent profiles |
| SCR-040 | Add Agent | Create an agent profile |
| SCR-041 | Agent Details | View agent information and workload |
| SCR-042 | Edit Agent | Update agent information |
| SCR-043 | Assignment Workbench | Review pending assignments and workload |
| SCR-044 | Assign Record | Assign an enquiry or lead to an agent |
| SCR-045 | Reassign Record | Transfer responsibility to another agent |
| SCR-046 | Assignment History | Review assignment and reassignment history |

## 5. User Roles and Access

| User Role | Proposed Access |
|---|---|
| Business Owner / Sponsor | View authorized agent and workload information |
| Sales Manager | Manage agent profiles and assignments within permitted scope |
| Real Estate Agent | View own profile and assigned work |
| Operations Coordinator | View agent information and perform permitted assignment operations |
| System Administrator | Manage account and access configuration |

Assignment and reassignment actions must be restricted to authorized roles.

## 6. Agent List Screen – SCR-039

### 6.1 Purpose

The Agent List screen provides a consolidated view of agent profiles.

It enables authorized users to locate agents, review status and navigate to their details.

### 6.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Agents                                             [+ Add Agent]|
| Manage real estate agent profiles                                |
+----------------------------------------------------------------+
| Search agent...       [Status] [Location] [Workload]             |
| [Role] [Team, if configured]                    [Clear Filters]  |
+----------------------------------------------------------------+
| Agent Code | Agent Name | Contact | Active Work | Status        |
|----------------------------------------------------------------|
| AGT-0001   | Example    | ******  | 8           | Active         |
| AGT-0002   | Example    | ******  | 5           | Active         |
| AGT-0003   | Example    | ******  | 0           | Inactive       |
+----------------------------------------------------------------+
|                         Pagination                             |
+----------------------------------------------------------------+
```

The sample records and workload values are illustrative only.

### 6.3 Screen Elements

| Element ID | Element | Description |
|---|---|---|
| ALS-001 | Page Header | Display agent page title |
| ALS-002 | Add Agent Button | Open agent registration |
| ALS-003 | Search Field | Search supported agent attributes |
| ALS-004 | Status Filter | Filter active or inactive agents |
| ALS-005 | Location Filter | Filter by configured work location |
| ALS-006 | Workload Filter | Filter by workload category |
| ALS-007 | Role Filter | Filter by configured operational role |
| ALS-008 | Agent Table | Display agent records |
| ALS-009 | Pagination | Navigate result pages |
| ALS-010 | Row Actions | View and edit authorized records |

### 6.4 Proposed Table Columns

| Column | Description |
|---|---|
| Agent Code | Unique agent reference |
| Agent Name | Agent display name |
| Contact Number | Masked contact number |
| Email Address | Authorized email information |
| Work Location | Configured work location |
| Active Assignments | Count of active assignments |
| Agent Status | Active or inactive |
| Updated Date | Last update |
| Actions | View and edit |

### 6.5 Search Behaviour

Search should support:

- Agent code.
- Agent name.
- Authorized contact number.
- Email address.
- Assigned user account reference, where supported.

### 6.6 Filter Behaviour

| Filter | Proposed Values |
|---|---|
| Status | Active, Inactive |
| Workload | No Active Assignment, Normal, High |
| Work Location | Configured locations |
| Role | Configured agent role |

Workload categories must be configurable and must not be interpreted as performance ratings.

## 7. Add Agent Screen – SCR-040

### 7.1 Purpose

Enables authorized users to create an operational agent profile.

### 7.2 Form Structure

1. Agent Information.
2. Contact Information.
3. Work Information.
4. User Account Association.
5. Agent Status.
6. Additional Notes.

### 7.3 Agent Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| AGF-001 | Agent Code | System Generated | Yes | Unique agent reference |
| AGF-002 | First Name | Text | Yes | Agent first name |
| AGF-003 | Last Name | Text | Yes | Agent surname |
| AGF-004 | Display Name | Derived | Yes | Agent display name |
| AGF-005 | Agent Status | Dropdown | Yes | Active or inactive |

### 7.4 Contact Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| AGF-006 | Primary Contact Number | Text | Yes | Primary phone number |
| AGF-007 | Email Address | Email | Yes | Business email address |
| AGF-008 | Alternate Contact | Text | No | Secondary contact |

### 7.5 Work Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| AGF-009 | Work Location | Lookup / Text | No | Assigned work location |
| AGF-010 | Team | Lookup | No | Team association if configured |
| AGF-011 | Operational Notes | Text Area | No | Relevant internal notes |

### 7.6 User Account Association

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| AGF-012 | User Account | User Lookup | Conditional | Associated application user |
| AGF-013 | Account Status | Derived | Conditional | Account status |

The agent profile must not automatically create a user account unless the approved account provisioning process explicitly supports it.

A user account and agent profile should remain separately managed records with a controlled association.

### 7.7 Validation Rules

- Agent code must be unique.
- First name and last name are mandatory.
- Primary contact number must follow configured validation rules.
- Business email address must be valid.
- Associated user account, if selected, must satisfy association constraints.
- Duplicate agent profiles should be identified.
- Inactive agents must not be available for new assignments.
- Invalid records must not be saved.

## 8. Agent Details Screen – SCR-041

### 8.1 Purpose

Provides a consolidated view of an agent's profile and current operational workload.

### 8.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Agents > Agent Details                                          |
+----------------------------------------------------------------+
| Agent Name                                    [Edit Agent]      |
| Agent Code | Status | Work Location                              |
+----------------------------------------------------------------+
| Contact Information         | Account Information               |
+----------------------------------------------------------------+
| Workload Overview                                               |
| Active Enquiries | Active Leads | Active Opportunities           |
+----------------------------------------------------------------+
| Assigned Records                                                 |
+----------------------------------------------------------------+
| Assignment History                                               |
+----------------------------------------------------------------+
| Agent Activity History                                           |
+----------------------------------------------------------------+
```

### 8.3 Information Sections

| Section | Information |
|---|---|
| Agent Summary | Code, name and status |
| Contact Information | Contact number and email |
| Work Information | Location and team, where configured |
| Account Association | Linked user account |
| Workload Overview | Active assigned records |
| Assigned Records | Current work assignments |
| Assignment History | Historical assignment records |
| Activity History | Important profile and assignment events |

### 8.4 Workload Overview

Proposed workload indicators:

- Active enquiries assigned.
- Active leads assigned.
- Active opportunities assigned.
- Pending follow-ups.
- Upcoming site visits.

Workload counts must use defined business rules and should not double-count records that appear in multiple lifecycle categories.

### 8.5 Screen Actions

- Edit Agent.
- View Assigned Records.
- View Assignment History.
- Change Agent Status, where authorized.

## 9. Edit Agent Screen – SCR-042

### 9.1 Purpose

Allows authorized users to update an existing agent profile.

### 9.2 Editable Information

- Agent name.
- Contact details.
- Work location.
- Team association.
- Operational notes.
- Agent status.
- User account association, subject to permission.

### 9.3 Update Behaviour

1. User opens agent details.
2. User selects Edit Agent.
3. System retrieves the current profile.
4. User modifies permitted fields.
5. System validates the changes.
6. User saves the record.
7. System records the update.
8. Updated details are displayed.

### 9.4 Update Controls

- Agent code must remain immutable.
- Historical assignments must remain available.
- Deactivating an agent must trigger a review of active assignments.
- User account deactivation and agent profile deactivation must be handled as separate but coordinated actions.
- Changes must be auditable.

## 10. Assignment Workbench – SCR-043

### 10.1 Purpose

The Assignment Workbench provides managers and authorized coordinators with a centralized view of records requiring assignment or reassignment.

It also supports workload review before assigning new work.

### 10.2 Proposed Screen Layout

```text
+-----------------------------------------------------------+
| Assignment Workbench                                            |
| Manage enquiries, leads and agent workload                       |
+-----------------------------------------------------------+
| Pending Assignment | Active Assignments | Reassignment Required |
+-----------------------------------------------------------+
| Search record... [Record Type] [Priority] [Date Range]          |
+-----------------------------------------------------------+
| Record ID | Type | Customer | Priority | Current Agent | Action |
|-----------------------------------------------------------|
| ENQ-001   | Enquiry | Example | High | Unassigned | Assign       |
| LED-002   | Lead    | Example | Medium | Agent A | Reassign      |
+-----------------------------------------------------------+
| Agent Workload Overview                                         |
| Agent | Enquiries | Leads | Opportunities | Total Active        |
+-----------------------------------------------------------+
```

The sample data is illustrative only.

### 10.3 Screen Elements

| Element ID | Element | Description |
|---|---|---|
| AWB-001 | Page Header | Display workbench title |
| AWB-002 | Pending Assignment Summary | Show records awaiting assignment |
| AWB-003 | Active Assignment Summary | Show active assignments |
| AWB-004 | Reassignment Summary | Show records requiring reassignment |
| AWB-005 | Search Field | Search assignment records |
| AWB-006 | Record Type Filter | Filter enquiries, leads or other supported records |
| AWB-007 | Priority Filter | Filter by priority |
| AWB-008 | Assignment Table | Display relevant records |
| AWB-009 | Agent Workload Panel | Show agent workload |
| AWB-010 | Assignment Action | Open SCR-044 |
| AWB-011 | Reassignment Action | Open SCR-045 |

### 10.4 Workload Calculation

The workload view should display active assignments by record category.

The total workload must be calculated using an agreed counting method.

For example, a lead and its related opportunity may both be active business records, but the dashboard must clearly distinguish record counts from unique customer counts.

Workload thresholds must be configurable and validated with business stakeholders.

### 10.5 Assignment Eligibility

Before assignment, the system should consider:

- Agent active status.
- Associated user account status, where required.
- Existing assignment.
- Record lifecycle status.
- Agent's permitted responsibility.
- Workload threshold, if configured.
- Manager authorization.

The initial release should support manager-controlled assignment rather than an unvalidated automated allocation algorithm.

## 11. Assign Record Screen – SCR-044

### 11.1 Purpose

Enables an authorized user to assign an eligible enquiry or lead to an agent.

### 11.2 Assignment Form

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| ASF-001 | Record Type | Derived | Yes | Enquiry or lead |
| ASF-002 | Record Reference | Derived | Yes | Selected business record |
| ASF-003 | Customer | Derived | Yes | Associated customer |
| ASF-004 | Assigned Agent | User Lookup | Yes | Selected agent |
| ASF-005 | Assignment Date | System Generated | Yes | Assignment timestamp |
| ASF-006 | Assignment Reason | Dropdown | Yes | New assignment or other configured reason |
| ASF-007 | Assignment Notes | Text Area | No | Additional instructions |

### 11.3 Assignment Workflow

1. User selects an unassigned eligible record.
2. System displays record details.
3. User selects Assign.
4. System displays eligible agents.
5. User reviews agent workload.
6. User selects an agent.
7. User enters assignment reason and notes.
8. System validates assignment eligibility.
9. User confirms assignment.
10. System creates the assignment record.
11. The record displays the assigned agent.
12. The assignment event is recorded in history.

### 11.4 Validation Rules

- Record must exist.
- Record must be eligible for assignment.
- Selected agent must be active.
- Duplicate active assignments must be prevented.
- Assignment reason must be captured.
- Assignment must be performed by an authorized user.
- Assignment history must be preserved.

## 12. Reassign Record Screen – SCR-045

### 12.1 Purpose

Enables authorized users to transfer responsibility for an enquiry or lead from one agent to another.

### 12.2 Reassignment Form

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| RAF-001 | Record Reference | Derived | Yes | Selected record |
| RAF-002 | Current Agent | Derived | Yes | Existing responsible agent |
| RAF-003 | New Agent | User Lookup | Yes | Replacement agent |
| RAF-004 | Reassignment Reason | Dropdown | Yes | Reason for reassignment |
| RAF-005 | Reassignment Notes | Text Area | Conditional | Supporting explanation |
| RAF-006 | Reassignment Date | System Generated | Yes | Reassignment timestamp |

### 12.3 Proposed Reassignment Reasons

- Workload balancing.
- Agent unavailability.
- Change in responsibility.
- Management decision.
- Other.

### 12.4 Reassignment Workflow

1. User opens an active assignment.
2. User selects Reassign.
3. System displays current assignment details.
4. User selects a new eligible agent.
5. User provides a reason.
6. System validates the new assignment.
7. User confirms reassignment.
8. System ends the previous active assignment.
9. System creates the replacement assignment.
10. System records the reassignment history.
11. The record displays the new responsible agent.

### 12.5 Reassignment Controls

- Previous assignment history must not be overwritten.
- Only one current active assignment should exist where the assignment model requires a single responsible agent.
- The new agent must be eligible.
- Reassignment reason must be captured.
- Existing follow-up and activity history must remain intact.
- Unauthorized users must not reassign records.

## 13. Assignment History Screen – SCR-046

### 13.1 Purpose

Provides a historical record of assignment and reassignment events.

### 13.2 Proposed Table Columns

| Column | Description |
|---|---|
| Assignment ID | Unique assignment reference |
| Record Type | Enquiry, lead or other supported record |
| Record Reference | Related record |
| Previous Agent | Previous responsible agent, if applicable |
| Assigned Agent | Agent associated with the assignment |
| Assignment Date | Assignment timestamp |
| End Date | Assignment end timestamp, where applicable |
| Reason | Assignment or reassignment reason |
| Assigned By | User who performed the action |
| Status | Current or ended assignment |

### 13.3 History Behaviour

- Historical assignments must be read-only for ordinary users.
- Authorized managers may view complete assignment history.
- Historical assignments must not be deleted through normal workflows.
- Assignment changes must be traceable to the responsible user.
- History must be available from the relevant agent and business record screens.

## 14. Agent Status Management

### 14.1 Proposed Status Values

| Status | Description |
|---|---|
| Active | Agent is eligible for operational assignments |
| Inactive | Agent is not eligible for new assignments |

### 14.2 Deactivation Behaviour

When an agent is deactivated:

- The agent must not be available for new assignments.
- The system should identify active assignments.
- Authorized users should review and reassign outstanding records where necessary.
- Historical assignments must remain available.
- Agent profile and user account status must be handled separately.
- Deactivation must be audited.

The system should not silently transfer all records to another agent.

## 15. Notifications

Where in-application notifications are supported, the system may notify:

- The newly assigned agent.
- The previous agent following reassignment, where appropriate.
- The assigning manager.
- Relevant operational users.

Notifications should identify the record, action and responsible agent.

External email, SMS and messaging notifications remain subject to separate integration approval.

## 16. Data Relationships

| Entity | Relationship Purpose |
|---|---|
| AgentProfile | Operational agent profile |
| User | Associated application account |
| AgentAssignment | Assignment history and responsibility |
| Enquiry | Assigned enquiry |
| Lead | Assigned lead |
| Opportunity | Assignment information where supported |
| FollowUpActivity | Related work activities |
| AuditEvent | Assignment and agent activity history |

The existing AgentAssignment data model must be reviewed to ensure that its record-reference strategy supports valid relationships and referential integrity.

## 17. Audit and Activity History

Important events should be recorded:

- Agent created.
- Agent profile updated.
- Agent activated or deactivated.
- Assignment created.
- Assignment ended.
- Record reassigned.
- Assignment reason updated where permitted.
- Workload-related configuration changed.

Audit records should include actor, timestamp, action and affected record references.

## 18. Security and Privacy Considerations

- Agent contact information must be accessible only to authorized users.
- Agents should see only permitted assignment information.
- Assignment and reassignment actions must be permission-controlled.
- Workload information must be visible according to role.
- Historical assignment information must be protected.
- Backend authorization must be enforced.
- Assignment history must not be altered by unauthorized users.

## 19. Screen-to-Requirement Traceability

| Screen | Business Capability | Related Use Case |
|---|---|---|
| SCR-039 | Agent Management | UC-002, UC-010 |
| SCR-040 | Agent Registration | UC-002, UC-010 |
| SCR-041 | Agent Details | UC-010 |
| SCR-042 | Agent Updates | UC-002, UC-010 |
| SCR-043 | Assignment Workbench | UC-010 |
| SCR-044 | Record Assignment | UC-010 |
| SCR-045 | Record Reassignment | UC-010 |
| SCR-046 | Assignment History | UC-010, UC-018 |

Detailed functional requirement, business rule, user story and test case mapping will be completed during consolidated UI traceability.

## 20. Screen-Level Acceptance Criteria

### 20.1 Agent Management

| AC ID | Acceptance Criterion |
|---|---|
| AC-AG-001 | Authorized users can access the agent list. |
| AC-AG-002 | Users can search and filter agent records. |
| AC-AG-003 | Authorized users can create agent profiles. |
| AC-AG-004 | Mandatory agent information is validated. |
| AC-AG-005 | Duplicate agent profiles are identified for review. |
| AC-AG-006 | Agent details are available according to permissions. |
| AC-AG-007 | Agent profile updates are audited. |

### 20.2 Assignment

| AC ID | Acceptance Criterion |
|---|---|
| AC-AG-008 | Authorized users can view records awaiting assignment. |
| AC-AG-009 | Assignment workbench displays agent workload information. |
| AC-AG-010 | Only eligible agents can receive new assignments. |
| AC-AG-011 | An authorized user can assign an eligible record. |
| AC-AG-012 | Duplicate active assignments are prevented. |
| AC-AG-013 | Assignment reason and responsible user are recorded. |

### 20.3 Reassignment and History

| AC ID | Acceptance Criterion |
|---|---|
| AC-AG-014 | Authorized users can reassign eligible records. |
| AC-AG-015 | Reassignment requires a valid replacement agent. |
| AC-AG-016 | Reassignment reason is recorded. |
| AC-AG-017 | Previous assignment history is retained. |
| AC-AG-018 | Only the permitted active assignment remains current. |
| AC-AG-019 | Assignment history is accessible from relevant records. |

### 20.4 Agent Status and Security

| AC ID | Acceptance Criterion |
|---|---|
| AC-AG-020 | Inactive agents cannot receive new assignments. |
| AC-AG-021 | Agent deactivation identifies outstanding assignments. |
| AC-AG-022 | Historical assignments remain available. |
| AC-AG-023 | Unauthorized assignment changes are prevented. |
| AC-AG-024 | Important agent and assignment events are audited. |

## 21. Open Design Decisions

| ID | Decision Area | Current Position |
|---|---|---|
| UXD-073 | Agent identifier format | To align with database design |
| UXD-074 | Agent and user account cardinality | Requires database validation |
| UXD-075 | Agent workload thresholds | Requires business validation |
| UXD-076 | Assignment eligibility rules | Pending business-rule reconciliation |
| UXD-077 | Single versus multiple active assignments | Requires process validation |
| UXD-078 | Assignment history data model | Requires database reconciliation |
| UXD-079 | Reassignment reasons | Requires business validation |
| UXD-080 | Agent deactivation workflow | Pending validation |
| UXD-081 | Opportunity assignment model | Requires data-model reconciliation |
| UXD-082 | In-application notification behaviour | Pending interaction design |

## 22. Design Validation Checklist

| Validation Area | Status |
|---|---|
| Agent list layout | Pending |
| Agent registration form | Pending |
| Agent details | Pending |
| Agent status management | Pending |
| User account association | Pending |
| Workload overview | Pending |
| Assignment workbench | Pending |
| Assignment workflow | Pending |
| Reassignment workflow | Pending |
| Assignment history | Pending |
| Workload calculation | Pending |
| Notifications | Pending |
| Role-based access | Pending |
| Acceptance criteria | Pending |

## 23. Conclusion

This document defines the proposed screen-level specifications for Agent Management and Assignment.

It establishes separate agent profile and user account concepts, controlled assignment and reassignment workflows, workload visibility and historical assignment traceability.

The next activity will address Follow-up Management screen specifications, covering activity scheduling, reminders, overdue follow-ups, completion outcomes and customer interaction history.

---

**End of Document**
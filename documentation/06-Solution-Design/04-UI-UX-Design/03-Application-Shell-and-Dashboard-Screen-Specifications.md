# Application Shell and Dashboard Screen Specifications

## Document Control

| Attribute | Details |
|---|---|
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Document ID | PC-SD-012 |
| Document Name | Application Shell and Dashboard Screen Specifications |
| Version | 1.0 |
| Date | 31 January 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Document Status | Draft – For Design Review |
| Related Documents | PC-RA-003, PC-RA-006, PC-RA-007, PC-SD-002, PC-SD-010, PC-SD-011 |

---

## 1. Purpose

This document defines the detailed screen-level specifications for the shared PropConnect application shell and the initial dashboard experience.

It translates the application navigation and design system into practical interface requirements.

The document defines:

- Application layout.
- Navigation behaviour.
- Header elements.
- Dashboard screen structure.
- Role-specific dashboard considerations.
- Dashboard information cards.
- User interactions.
- Screen behaviour.
- Validation and error states.
- Functional dependencies.
- Acceptance criteria.

## 2. Scope

### 2.1 In Scope

- Application shell.
- Sidebar navigation.
- Top application header.
- Breadcrumb navigation.
- Global search entry point.
- User profile menu.
- Notifications entry point.
- Main dashboard.
- Role-oriented dashboard views.
- Dashboard summary cards.
- Dashboard activity sections.
- Navigation and interaction behaviour.

### 2.2 Out of Scope

- Detailed property management screens.
- Customer and enquiry forms.
- Lead and opportunity workflows.
- Site visit scheduling screens.
- Transaction management screens.
- Final high-fidelity visual design.
- Actual frontend implementation.

## 3. Design References

The following design standards apply:

| Reference | Description |
|---|---|
| PC-SD-010 | Application Navigation and Screen Inventory |
| PC-SD-011 | UI Design System and Shared Interface Standards |
| PC-SD-002 | Application Architecture and Component Design |
| PC-RA-003 | Functional Requirements Specification |
| PC-RA-006 | User Stories Catalogue |
| PC-RA-007 | Use Case Catalogue and Specifications |

## 4. Screen Identification

| Screen ID | Screen Name | Description |
|---|---|---|
| SCR-007 | Main Dashboard | Management-level operational overview |
| SCR-008 | Agent Dashboard | Individual agent activity overview |
| SCR-009 | Operations Dashboard | Operational coordination overview |
| SCR-010 | Dashboard Detail View | Detailed view of selected dashboard information |

The application shell is a shared layout component and is not treated as an independent business screen.

## 5. Application Shell Specification

### 5.1 Overall Layout

The application should use a consistent authenticated layout.

The proposed structure contains:

1. Left navigation sidebar.
2. Top application header.
3. Breadcrumb navigation.
4. Main page content.
5. Optional contextual action area.

The layout should remain consistent across all authenticated application modules.

### 5.2 Application Layout Structure

```text
+---------------------------------------------------------------+
|                       APPLICATION HEADER                      |
|  Logo      Global Search        Notifications     User Menu   |
+----------------------+----------------------------------------+
|                      |                                        |
|  SIDE NAVIGATION     |             BREADCRUMBS                |
|                      |----------------------------------------|
|  Dashboard           |                                        |
|  Properties          |             PAGE HEADER                |
|  Owners              |                                        |
|  Customers           |----------------------------------------|
|  Enquiries           |                                        |
|  Leads               |             MAIN CONTENT               |
|  Opportunities       |                                        |
|  Agents              |                                        |
|  Follow-ups          |                                        |
|  Property Search     |                                        |
|  Site Visits         |                                        |
|  Negotiations        |                                        |
|  Transactions        |                                        |
|  Reports             |                                        |
|  Administration      |                                        |
|                      |                                        |
+----------------------+----------------------------------------+
```

### 5.3 Application Shell Components

| Component ID | Component | Responsibility |
|---|---|---|
| ASC-001 | Application Logo | Display PropConnect identity |
| ASC-002 | Sidebar Navigation | Provide module navigation |
| ASC-003 | Navigation Group | Organize related menu items |
| ASC-004 | Navigation Item | Open the selected module |
| ASC-005 | Top Header | Display global application actions |
| ASC-006 | Global Search Entry | Initiate global record search |
| ASC-007 | Notification Icon | Open notification area |
| ASC-008 | User Profile Menu | Display account-related actions |
| ASC-009 | Breadcrumb | Show current page location |
| ASC-010 | Main Content Container | Render the active screen |
| ASC-011 | Page Header | Display page title and actions |

## 6. Sidebar Navigation Behaviour

### 6.1 Navigation Groups

The sidebar should display the following groups:

| Group | Menu Items |
|---|---|
| Overview | Dashboard |
| Property Management | Properties, Owners |
| Customer Management | Customers |
| Sales Pipeline | Enquiries, Leads, Opportunities |
| Agent Management | Agents |
| Activity Management | Follow-ups |
| Property Matching | Property Search |
| Site Visit Management | Site Visits |
| Negotiation Management | Negotiations |
| Transaction Management | Transactions |
| Reporting | Reports and Analytics |
| Administration | Users and Roles, Configuration |

### 6.2 Navigation Rules

- The active module must be visually distinguishable.
- Selecting a menu item should open its corresponding screen.
- The sidebar should support collapse and expansion.
- Navigation visibility must follow user permissions.
- Unauthorized users must not gain access by entering a screen URL directly.
- The application should retain the user's navigation context where practical.
- Navigation should not cause unintended loss of unsaved form data.

### 6.3 Navigation Interaction

| User Action | Expected System Behaviour |
|---|---|
| Select Dashboard | Open the appropriate dashboard |
| Select Properties | Open the property list |
| Select Customers | Open the customer list |
| Select Enquiries | Open the enquiry list |
| Select Leads | Open the lead list |
| Select Follow-ups | Open the follow-up list |
| Select Reports | Open the reports area |
| Select Administration | Display authorized administration options |
| Collapse sidebar | Reduce sidebar to compact navigation |
| Expand sidebar | Display full navigation labels |

## 7. Top Header Specification

### 7.1 Header Elements

| Element | Purpose |
|---|---|
| PropConnect Logo | Identify the application |
| Global Search | Search authorized business records |
| Notifications | Display relevant notifications |
| User Avatar / Initials | Identify the signed-in user |
| Profile Menu | Provide account actions |

### 7.2 User Profile Menu

Proposed options:

- My Profile.
- Change Password.
- Account Information.
- Logout.

Only supported and authorized functions should be displayed.

### 7.3 Notification Interaction

Selecting the notification icon should open a notification panel.

Potential notification categories:

- New assignment.
- Follow-up due.
- Follow-up overdue.
- Site visit scheduled.
- Site visit update.
- Negotiation update.
- Transaction milestone update.

Notification generation rules and delivery mechanisms require further detailed design.

## 8. Breadcrumb Specification

Breadcrumbs should reflect the current navigation hierarchy.

Examples:

```text
Dashboard

Dashboard > Properties

Dashboard > Customers > Customer Details

Dashboard > Enquiries > Enquiry Details
```

Rules:

- The current screen should be identified.
- Parent items should be navigable where appropriate.
- Breadcrumbs should not expose inaccessible records.
- Breadcrumb labels should be meaningful and consistent.

## 9. Global Search Specification

### 9.1 Purpose

Global search should provide a common entry point for finding business records without requiring users to open individual modules first.

### 9.2 Proposed Searchable Records

| Record Type | Searchable Information |
|---|---|
| Property | Property code, property title, location |
| Owner | Owner name, authorized contact information |
| Customer | Customer name, authorized contact information |
| Enquiry | Enquiry reference |
| Lead | Lead reference |
| Opportunity | Opportunity reference |
| Transaction | Transaction reference |

### 9.3 Search Behaviour

1. User enters a search term.
2. System checks the user's permissions.
3. System searches supported record types.
4. Matching results are grouped by record category.
5. User selects a result.
6. System opens the corresponding record details.

### 9.4 Search States

| State | Expected Behaviour |
|---|---|
| Empty | Show search guidance |
| Typing | Accept search input |
| Loading | Display search progress |
| Results Found | Display matching authorized records |
| No Results | Display a clear no-results message |
| Error | Display an appropriate error message |

Search indexing, matching logic and performance thresholds remain subject to technical design.

## 10. Dashboard Specification

### 10.1 Dashboard Purpose

The dashboard provides users with a summary of business operations and directs them towards relevant tasks and records.

The dashboard should reduce the effort required to identify pending activities and understand current operational progress.

### 10.2 Dashboard Screen Layout

The main dashboard should contain:

1. Welcome and page header.
2. Date or reporting-period context.
3. Summary cards.
4. Enquiry and lead overview.
5. Opportunity pipeline overview.
6. Pending follow-up section.
7. Upcoming site visits.
8. Recent activity.
9. Relevant quick actions.

### 10.3 Main Dashboard Layout

```text
+---------------------------------------------------------------+
| Dashboard                            Reporting Period         |
| Welcome message                                               |
+---------------------------------------------------------------+
| Total       | Active      | Open       | Pending              |
| Properties  | Enquiries   | Leads      | Follow-ups           |
+---------------------------------------------------------------+
| Opportunities Pipeline       | Recent Activity                |
|                               |                                |
| New                           | Recent enquiries               |
| Qualified                     | Recent assignments             |
| In Progress                   | Recent updates                 |
| Won / Lost                    |                                |
+---------------------------------------------------------------+
| Upcoming Site Visits          | Tasks Requiring Attention      |
|                               |                                |
| Date / Time                    | Overdue follow-ups             |
| Property                       | Unassigned enquiries           |
| Assigned Agent                 | Pending updates                |
+---------------------------------------------------------------+
| Quick Actions                                                  |
| Add Property | Add Customer | Create Enquiry | Schedule Visit  |
+---------------------------------------------------------------+
```

This is a logical layout representation, not a final visual mockup.

## 11. Dashboard Summary Cards

### 11.1 Proposed Summary Cards

| Card ID | Card Name | Business Meaning | Navigation Target |
|---|---|---|---|
| DBC-001 | Total Properties | Count of property records | Property List |
| DBC-002 | Active Enquiries | Count of active enquiries | Enquiry List |
| DBC-003 | Open Leads | Count of leads requiring further processing | Lead List |
| DBC-004 | Active Opportunities | Count of opportunities currently in progress | Opportunity Pipeline |
| DBC-005 | Pending Follow-ups | Count of outstanding follow-up activities | Follow-up List |
| DBC-006 | Upcoming Site Visits | Count of scheduled future visits | Site Visit List |
| DBC-007 | Active Negotiations | Count of negotiations in active statuses | Negotiation List |
| DBC-008 | Transactions in Progress | Count of ongoing transaction records | Transaction List |

### 11.2 Summary Card Rules

- Values must be calculated from application records.
- Each card must have a clear business definition.
- Cards should respect user access permissions.
- Selecting a card should open relevant filtered records where supported.
- The reporting period and applicable filters should be visible.
- Missing or unavailable data should not be represented as a misleading zero.
- The same business metric must use a consistent definition across dashboards and reports.

The final metric definitions and inclusion rules must be reconciled with the KPI catalogue before implementation.

## 12. Role-Specific Dashboard Specifications

### 12.1 Business Owner / Sponsor Dashboard

Purpose: Provide management visibility.

Proposed information:

- Total properties.
- Active enquiries.
- Open opportunities.
- Transactions in progress.
- Opportunity pipeline overview.
- Overall operational activity.
- Management reports.

The dashboard should prioritize summary-level information rather than individual operational data-entry tasks.

### 12.2 Sales Manager Dashboard

Purpose: Support sales and agent coordination.

Proposed information:

- Active enquiries.
- Leads requiring attention.
- Opportunity pipeline.
- Agent workload.
- Unassigned enquiries.
- Overdue follow-ups.
- Upcoming site visits.
- Active negotiations.

### 12.3 Real Estate Agent Dashboard

Purpose: Support individual daily work.

Proposed information:

- My assigned enquiries.
- My open leads.
- My opportunities.
- Today's follow-ups.
- Overdue activities.
- Upcoming site visits.
- Recent customer interactions.
- Quick actions.

### 12.4 Operations Coordinator Dashboard

Purpose: Support operational coordination.

Proposed information:

- Property records requiring updates.
- Owner information requiring attention.
- Upcoming site visits.
- Pending operational tasks.
- Transaction milestones requiring updates.
- Records with incomplete information.

### 12.5 System Administrator Dashboard

Purpose: Provide basic application administration visibility.

Proposed information:

- Total users.
- Active users.
- Inactive users.
- User administration shortcuts.
- Configuration shortcuts.
- Relevant system notifications.

## 13. Quick Action Specification

Quick actions should provide shortcuts to frequently used business activities.

| Action ID | Action | Target Screen | Access |
|---|---|---|---|
| QA-001 | Add Property | SCR-012 | Authorized users |
| QA-002 | Add Customer | SCR-021 | Authorized users |
| QA-003 | Create Enquiry | SCR-026 | Authorized users |
| QA-004 | Create Follow-up | SCR-042 | Authorized users |
| QA-005 | Schedule Site Visit | SCR-051 | Authorized users |
| QA-006 | Create Opportunity | SCR-035 | Authorized users |

Only actions permitted for the current user should be displayed.

## 14. Dashboard Activity Sections

### 14.1 Recent Activity

The recent activity section may display:

- Recently created enquiries.
- Recently assigned leads.
- Recent customer updates.
- Recent property updates.
- Recent site visit outcomes.
- Recent transaction milestone changes.

Each activity should include an appropriate date/time and reference to the relevant record.

### 14.2 Pending Activities

The pending activity section should highlight:

- Overdue follow-ups.
- Follow-ups due today.
- Unassigned enquiries.
- Upcoming site visits.
- Pending transaction milestone updates.

Items should be ordered using defined business rules rather than arbitrary display order.

### 14.3 Upcoming Site Visits

The section should display:

- Scheduled date and time.
- Property reference.
- Customer reference.
- Assigned agent.
- Visit status.

Selecting an item should open its site visit details.

## 15. Dashboard Filters

The dashboard may support filters appropriate to the user's role.

Proposed filters:

- Reporting period.
- Date range.
- Agent.
- Property location.
- Transaction type.
- Record status.

Filter availability must respect user permissions.

The system should make active filters visible and provide a clear way to reset them.

## 16. Dashboard Functional Behaviour

| ID | Behaviour | Expected Result |
|---|---|---|
| DBH-001 | Load dashboard | Display authorized dashboard information |
| DBH-002 | Load summary cards | Calculate and display defined metrics |
| DBH-003 | Select summary card | Open relevant filtered records |
| DBH-004 | Select activity | Open associated record |
| DBH-005 | Apply dashboard filter | Refresh applicable dashboard information |
| DBH-006 | Reset dashboard filter | Restore default reporting view |
| DBH-007 | Select quick action | Open relevant create screen |
| DBH-008 | Open notification | Display notification details or target record |
| DBH-009 | Open profile menu | Display authorized profile actions |
| DBH-010 | Change navigation selection | Load the selected authorized module |

## 17. Data and Business Dependencies

| Dependency ID | Dependency | Description |
|---|---|---|
| DEP-001 | User Authentication | Identify the current authenticated user |
| DEP-002 | Role and Permission Data | Determine dashboard and navigation access |
| DEP-003 | Property Data | Calculate property-related metrics |
| DEP-004 | Enquiry Data | Calculate enquiry metrics |
| DEP-005 | Lead and Opportunity Data | Display pipeline information |
| DEP-006 | Follow-up Data | Identify outstanding activities |
| DEP-007 | Site Visit Data | Display scheduled visits |
| DEP-008 | Negotiation Data | Display negotiation information |
| DEP-009 | Transaction Data | Display transaction progress |
| DEP-010 | Audit and Activity Data | Display relevant historical activity |

## 18. Error and Empty State Specifications

| Scenario | Expected Behaviour |
|---|---|
| Dashboard data unavailable | Display an appropriate error message |
| No business records | Display a useful empty state |
| User has limited permissions | Display only authorized dashboard information |
| Search produces no results | Display a no-results message |
| Dashboard filter returns no records | Explain that no matching records were found |
| Session expires | Redirect to authentication through the defined session handling process |
| One dashboard section fails | Handle the affected section without misleading the user about other sections |

## 19. Security and Access Considerations

- Dashboard data must be filtered according to user permissions.
- Agents should not automatically receive unrestricted access to other agents' records.
- Management-level information should be available only to authorized roles.
- Global search must enforce the same record-level access controls as individual modules.
- Sensitive contact information must be displayed only to authorized users.
- Session expiration and unauthorized access must be handled consistently.
- Backend authorization must be enforced independently of frontend menu visibility.

## 20. Screen-Level Acceptance Criteria

### 20.1 Application Shell

| AC ID | Acceptance Criterion |
|---|---|
| AC-SH-001 | Authenticated users can view the common application shell. |
| AC-SH-002 | The sidebar displays authorized navigation options. |
| AC-SH-003 | The active module is visually identifiable. |
| AC-SH-004 | Users can collapse and expand the sidebar. |
| AC-SH-005 | Breadcrumbs represent the current navigation context. |
| AC-SH-006 | The profile menu provides the permitted account actions. |
| AC-SH-007 | Unauthorized navigation is prevented at the application and backend levels. |
| AC-SH-008 | Navigation remains usable at supported responsive viewport sizes. |

### 20.2 Dashboard

| AC ID | Acceptance Criterion |
|---|---|
| AC-DB-001 | An authorized user can access the dashboard after authentication. |
| AC-DB-002 | Dashboard information is relevant to the user's assigned role. |
| AC-DB-003 | Summary cards display values calculated using defined metric rules. |
| AC-DB-004 | Selecting a summary card opens its relevant record view. |
| AC-DB-005 | Dashboard activity items link to their associated records where authorized. |
| AC-DB-006 | Quick actions open the corresponding create screens. |
| AC-DB-007 | Dashboard filters update the applicable information. |
| AC-DB-008 | Empty and error states are displayed appropriately. |
| AC-DB-009 | Dashboard information respects role and record-level access restrictions. |
| AC-DB-010 | The dashboard remains usable at supported responsive viewport sizes. |

## 21. Open Design Decisions

| ID | Decision | Current Status |
|---|---|---|
| UXD-019 | Final dashboard metrics and definitions | Pending KPI reconciliation |
| UXD-020 | Dashboard refresh frequency | Pending technical design |
| UXD-021 | Notification delivery mechanism | Pending technical design |
| UXD-022 | Global search implementation | Pending technical design |
| UXD-023 | Dashboard date-filter defaults | Pending business validation |
| UXD-024 | Agent record visibility | Pending detailed permission validation |
| UXD-025 | Dashboard export capability | Not committed to initial scope |

## 22. Design Validation Checklist

| Review Area | Status |
|---|---|
| Application shell layout | Pending |
| Sidebar navigation | Pending |
| Header and profile menu | Pending |
| Breadcrumb behaviour | Pending |
| Global search behaviour | Pending |
| Main dashboard structure | Pending |
| Role-specific dashboard content | Pending |
| Dashboard summary definitions | Pending |
| Quick actions | Pending |
| Responsive behaviour | Pending |
| Access control considerations | Pending |
| Acceptance criteria review | Pending |

## 23. Conclusion

This document defines the application shell and dashboard screen specifications for PropConnect.

It establishes the shared authenticated layout and the initial dashboard behaviour for management, sales, operations and administration users.

These specifications will be used to create low-fidelity wireframes and to guide detailed UI design and frontend component development.

---

**End of Document**
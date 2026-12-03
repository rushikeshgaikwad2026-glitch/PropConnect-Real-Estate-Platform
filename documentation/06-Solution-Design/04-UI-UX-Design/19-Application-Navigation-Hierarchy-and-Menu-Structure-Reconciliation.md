# Application Navigation Hierarchy and Menu Structure Reconciliation

## Document Control

| Attribute | Details |
|---|---|
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Document ID | PC-SD-028 |
| Document Name | Application Navigation Hierarchy and Menu Structure Reconciliation |
| Version | 1.0 |
| Date | 16 February 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Document Status | Draft – For Design Review |
| Related Documents | PC-SD-010 to PC-SD-027 |

---

## 1. Purpose

This document defines the proposed application navigation hierarchy and menu structure for PropConnect.

It establishes how users navigate between business modules, operational workspaces, reporting functions and administrative capabilities.

The document reconciles the detailed screen inventory with the logical application structure and provides a foundation for wireframe development and navigation implementation.

## 2. Navigation Objectives

The navigation structure should:

1. Provide intuitive access to business functions.
2. Group related activities under logical modules.
3. Reduce unnecessary navigation complexity.
4. Support role-based access.
5. Maintain consistent navigation patterns.
6. Provide clear navigation context through page titles and breadcrumbs.
7. Support efficient movement between related business records.
8. Avoid displaying unauthorized functions.
9. Provide access to frequently used operational workspaces.
10. Support responsive navigation across approved screen sizes.

## 3. Navigation Design Principles

### 3.1 Business-Oriented Grouping

Navigation should reflect business responsibilities and workflows rather than internal technical architecture.

### 3.2 Role-Based Navigation

Users should see only the modules and actions they are authorized to access.

### 3.3 Consistent Structure

All modules should follow common conventions for page titles, breadcrumbs, action placement and navigation behaviour.

### 3.4 Contextual Navigation

Users should be able to navigate from related records to relevant business functions without repeatedly returning to the main dashboard.

### 3.5 Controlled Administrative Access

Administrative configuration should remain separate from routine operational navigation.

### 3.6 Responsive Behaviour

The navigation structure should adapt to supported screen sizes while preserving access to essential functions.

## 4. Proposed Primary Navigation

The proposed primary sidebar contains the following sections:

| Navigation ID | Navigation Group | Purpose |
|---|---|---|
| NAV-001 | Dashboard | Application overview |
| NAV-002 | Property Management | Property records and inventory |
| NAV-003 | Owner Management | Property owners and sellers |
| NAV-004 | Customer Management | Buyers and tenants |
| NAV-005 | Enquiry Management | Enquiry capture and tracking |
| NAV-006 | Lead and Opportunity | Lead qualification and sales pipeline |
| NAV-007 | Agent Management | Agents and assignments |
| NAV-008 | Follow-up Management | Activities and follow-up tracking |
| NAV-009 | Property Search and Matching | Search and property matching |
| NAV-010 | Site Visit Management | Property visit coordination |
| NAV-011 | Negotiation Management | Negotiations and offers |
| NAV-012 | Transaction Management | Transaction tracking |
| NAV-013 | Reports and Analytics | Management reporting |
| NAV-014 | Administration | User and application configuration |

## 5. Navigation Hierarchy

```mermaid
flowchart TD
    A[PropConnect Application] --> B[Dashboard]
    A --> C[Property Management]
    A --> D[Owner Management]
    A --> E[Customer Management]
    A --> F[Enquiry Management]
    A --> G[Lead and Opportunity]
    A --> H[Agent Management]
    A --> I[Follow-up Management]
    A --> J[Property Search and Matching]
    A --> K[Site Visit Management]
    A --> L[Negotiation Management]
    A --> M[Transaction Management]
    A --> N[Reports and Analytics]
    A --> O[Administration]
```

This is the logical top-level structure. Individual pages, tabs, drawers and actions are defined in the detailed module specifications.

## 6. Detailed Navigation Structure

### 6.1 Dashboard

**Navigation ID:** NAV-001

| Screen ID | Screen Name | Navigation Level |
|---|---|---|
| SCR-001 | To be verified against PC-SD-010 | Initial inventory |
| SCR-002 | To be verified against PC-SD-010 | Initial inventory |
| SCR-003 | To be verified against PC-SD-010 | Initial inventory |
| SCR-004 | To be verified against PC-SD-010 | Initial inventory |
| SCR-005 | To be verified against PC-SD-010 | Initial inventory |
| SCR-006 | To be verified against PC-SD-010 | Initial inventory |
| SCR-007 | To be verified against PC-SD-010 | Initial inventory |
| SCR-008 | To be verified against PC-SD-010 | Initial inventory |
| SCR-009 | To be verified against PC-SD-010 | Initial inventory |
| SCR-010 | To be verified against PC-SD-010 | Initial inventory |

**Primary entry point:** Dashboard landing screen.

The original SCR-001 to SCR-010 names must be verified before assigning their final navigation ownership. The dashboard is the intended landing destination, but its exact original identifier must be confirmed from PC-SD-010 and PC-SD-012.

### 6.2 Property Management

**Navigation ID:** NAV-002

| Screen ID | Screen Name |
|---|---|
| SCR-011 | Property List |
| SCR-012 | Create Property |
| SCR-013 | Property Details |
| SCR-014 | Edit Property |
| SCR-015 | Property Images and Media Management |

**Navigation behaviour:**

- Property List is the primary entry point.
- Create Property is an action from the property list.
- Property Details is opened by selecting a property.
- Edit Property is available from the property details view, subject to permissions.
- Property Images and Media Management is available from the relevant property context.

### 6.3 Owner Management

**Navigation ID:** NAV-003

| Screen ID | Screen Name |
|---|---|
| SCR-016 | Owner List |
| SCR-017 | Create Owner |
| SCR-018 | Owner Details |
| SCR-019 | Edit Owner |

**Navigation behaviour:**

- Owner List is the primary entry point.
- Create Owner is available to authorized users.
- Owner Details displays associated properties and relevant information.
- Edit Owner is permission-controlled.

### 6.4 Customer Management

**Navigation ID:** NAV-004

| Screen ID | Screen Name |
|---|---|
| SCR-020 | Customer List |
| SCR-021 | Create Customer |
| SCR-022 | Customer Details |
| SCR-023 | Edit Customer |
| SCR-024 | Customer Preferences |

**Navigation behaviour:**

- Customer List is the main customer workspace.
- Customer Details provides access to related enquiries, leads and activities where authorized.
- Customer Preferences can be accessed from the relevant customer context.

### 6.5 Enquiry Management

**Navigation ID:** NAV-005

| Screen ID | Screen Name |
|---|---|
| SCR-025 | Enquiry List |
| SCR-026 | Create Enquiry |
| SCR-027 | Enquiry Details |
| SCR-028 | Edit Enquiry |
| SCR-029 | Enquiry Assignment and Status Management |

**Navigation behaviour:**

- Enquiry List is the primary entry point.
- Create Enquiry is available through a controlled action.
- Enquiry Details provides access to enquiry information and related customer records.
- Assignment and status management is available to authorized users.

### 6.6 Lead and Opportunity Management

**Navigation ID:** NAV-006

| Screen ID | Screen Name |
|---|---|
| SCR-030 | Lead List |
| SCR-031 | Lead Details |
| SCR-032 | Lead Qualification |
| SCR-033 | Edit Lead |
| SCR-034 | Opportunity Pipeline |
| SCR-035 | Opportunity List |
| SCR-036 | Create Opportunity |
| SCR-037 | Opportunity Details |
| SCR-038 | Edit Opportunity |

**Navigation behaviour:**

- Lead List provides access to lead records.
- Lead Qualification supports the qualification workflow.
- Opportunity Pipeline provides a consolidated pipeline view.
- Opportunity Details provides access to associated customer and property information.

### 6.7 Agent Management

**Navigation ID:** NAV-007

| Screen ID | Screen Name |
|---|---|
| SCR-039 | Agent List |
| SCR-040 | Create Agent Profile |
| SCR-041 | Agent Details |
| SCR-042 | Edit Agent Profile |
| SCR-043 | Agent Assignment Workspace |
| SCR-044 | Create Agent Assignment |
| SCR-045 | Assignment Details |
| SCR-046 | Assignment History |

**Navigation behaviour:**

- Agent List provides access to agent profiles.
- Agent Assignment Workspace supports manual or manager-directed assignment.
- Assignment History provides historical assignment information.
- Automatic agent assignment is not assumed in the initial release.

### 6.8 Follow-up Management

**Navigation ID:** NAV-008

| Screen ID | Screen Name |
|---|---|
| SCR-047 | Follow-up Dashboard |
| SCR-048 | Follow-up Activity List |
| SCR-049 | Create Follow-up Activity |
| SCR-050 | Follow-up Activity Details |
| SCR-051 | Edit Follow-up Activity |
| SCR-052 | Follow-up Calendar |
| SCR-053 | Overdue Follow-up View |
| SCR-054 | Follow-up History |

**Navigation behaviour:**

- Follow-up Dashboard provides a summary of upcoming and overdue activities.
- Follow-up Activity List supports searching and filtering.
- Follow-up Calendar supports date-based navigation.
- Follow-up History provides a record of completed and historical activities.

### 6.9 Property Search and Matching

**Navigation ID:** NAV-009

| Screen ID | Screen Name |
|---|---|
| SCR-055 | Property Search Workspace |
| SCR-056 | Advanced Property Filters |
| SCR-057 | Property Search Results |
| SCR-058 | Property Match Details |
| SCR-059 | Customer Search Criteria |
| SCR-060 | Property Matching Results |
| SCR-061 | Property Shortlist |
| SCR-062 | Shortlisted Property Details |
| SCR-063 | Matching History |

**Navigation behaviour:**

- Property Search Workspace is the main entry point.
- Search Results display matching property records.
- Customer Search Criteria supports customer-specific search.
- Property Shortlist provides access to selected properties.
- Matching uses deterministic criteria and approved business rules; AI-based recommendations are not assumed.

### 6.10 Site Visit Management

**Navigation ID:** NAV-010

| Screen ID | Screen Name |
|---|---|
| SCR-064 | Site Visit Dashboard |
| SCR-065 | Site Visit List |
| SCR-066 | Schedule Site Visit |
| SCR-067 | Site Visit Details |
| SCR-068 | Edit or Reschedule Site Visit |
| SCR-069 | Site Visit Calendar |
| SCR-070 | Site Visit Feedback |
| SCR-071 | Site Visit History |
| SCR-072 | Site Visit Participant Management |

**Navigation behaviour:**

- Site Visit Dashboard provides scheduling and status summaries.
- Site Visit List provides access to scheduled visits.
- Site Visit Calendar supports date-based coordination.
- Site Visit Details provides access to participants and visit information.
- Site Visit Participant Management should be accessed in the context of a site visit.

### 6.11 Negotiation Management

**Navigation ID:** NAV-011

| Screen ID | Screen Name |
|---|---|
| SCR-073 | Negotiation Dashboard |
| SCR-074 | Negotiation List |
| SCR-075 | Create Negotiation |
| SCR-076 | Negotiation Details |
| SCR-077 | Edit Negotiation |
| SCR-078 | Offer Management |
| SCR-079 | Create Offer or Counteroffer |
| SCR-080 | Offer Details |
| SCR-081 | Negotiation Outcome Management |
| SCR-082 | Negotiation History |

**Navigation behaviour:**

- Negotiation Dashboard provides a summary of negotiation activity.
- Negotiation List provides access to negotiation records.
- Offer Management supports offer and counteroffer tracking.
- Negotiation History preserves previous offers and outcomes.
- Offer acceptance must not be represented as proof of legal agreement or transaction completion.

### 6.12 Transaction Management

**Navigation ID:** NAV-012

| Screen ID | Screen Name |
|---|---|
| SCR-083 | Transaction Dashboard |
| SCR-084 | Transaction List |
| SCR-085 | Create Transaction |
| SCR-086 | Transaction Details |
| SCR-087 | Edit Transaction |
| SCR-088 | Transaction Milestone List |
| SCR-089 | Create Transaction Milestone |
| SCR-090 | Milestone Details |
| SCR-091 | Edit Transaction Milestone |
| SCR-092 | Transaction Blocker List |
| SCR-093 | Create Transaction Blocker |
| SCR-094 | Blocker Details and Resolution |
| SCR-095 | Transaction History |

**Navigation behaviour:**

- Transaction Dashboard provides a consolidated transaction overview.
- Transaction List provides access to transaction records.
- Transaction Details provides milestone and blocker information.
- Milestone and blocker actions are accessed from the relevant transaction context.
- Transaction closure must follow approved business conditions.

### 6.13 Reports and Analytics

**Navigation ID:** NAV-013

| Screen ID | Screen Name |
|---|---|
| SCR-096 | Management Dashboard |
| SCR-097 | Reporting Workspace |
| SCR-098 | Property Inventory Report |
| SCR-099 | Customer Report |
| SCR-100 | Enquiry and Lead Report |
| SCR-101 | Opportunity Pipeline Report |
| SCR-102 | Agent Performance Report |
| SCR-103 | Follow-up Activity Report |
| SCR-104 | Property Matching Report |
| SCR-105 | Site Visit Report |
| SCR-106 | Negotiation Report |
| SCR-107 | Transaction Report |
| SCR-108 | Milestone and Blocker Report |
| SCR-109 | Report Details and Drill-down |
| SCR-110 | Export Report |

**Navigation behaviour:**

- Reporting Workspace is the central reporting entry point.
- Individual reports are accessed through the workspace.
- Report Details provides drill-down functionality where permitted.
- Export Report must respect user authorization and data access restrictions.
- Reports must display clear definitions and appropriate data freshness information.

### 6.14 Administration

**Navigation ID:** NAV-014

| Screen ID | Screen Name |
|---|---|
| SCR-111 | Administration Dashboard |
| SCR-112 | User Management List |
| SCR-113 | Create User |
| SCR-114 | User Details |
| SCR-115 | Edit User |
| SCR-116 | User Role Assignment |
| SCR-117 | Role Management List |
| SCR-118 | Create Role |
| SCR-119 | Role Details |
| SCR-120 | Edit Role |
| SCR-121 | Permission Catalogue |
| SCR-122 | Role-Permission Management |
| SCR-123 | Reference Data Management |
| SCR-124 | Create Reference Value |
| SCR-125 | Edit Reference Value |
| SCR-126 | Application Settings |
| SCR-127 | Administrative Audit History |

**Navigation behaviour:**

- Administration Dashboard is the administrative entry point.
- User and role management are available to authorized administrators.
- Reference Data Management provides access to approved lookup configuration.
- Application Settings exposes only approved configuration options.
- Administrative Audit History is read-only through ordinary administrative workflows.

## 7. Proposed Sidebar Structure

```text
PROPConnect
|
+-- Dashboard
|
+-- PROPERTY OPERATIONS
|   +-- Properties
|   +-- Owners
|   +-- Customers
|
+-- SALES OPERATIONS
|   +-- Enquiries
|   +-- Leads and Opportunities
|   +-- Agent Management
|   +-- Follow-ups
|
+-- CUSTOMER PROPERTY JOURNEY
|   +-- Property Search and Matching
|   +-- Site Visits
|   +-- Negotiations
|   +-- Transactions
|
+-- INSIGHTS
|   +-- Reports and Analytics
|
+-- SYSTEM
    +-- Administration
```

The group headings are proposed visual groupings, not additional screen identifiers.

## 8. Global Navigation Components

| Component ID | Component | Purpose |
|---|---|---|
| NAV-CMP-001 | Sidebar | Primary application navigation |
| NAV-CMP-002 | Application Header | Global application header |
| NAV-CMP-003 | Breadcrumbs | Current navigation context |
| NAV-CMP-004 | Global Search | Search permitted records |
| NAV-CMP-005 | User Profile Menu | Account-related actions |
| NAV-CMP-006 | Notification Area | Supported notifications |
| NAV-CMP-007 | Active Menu Indicator | Identify current module |
| NAV-CMP-008 | Sidebar Collapse Control | Expand or collapse navigation |
| NAV-CMP-009 | Page Title Area | Display current page name |
| NAV-CMP-010 | Quick Action Area | Provide permitted contextual actions |

## 9. Navigation Access and Role Considerations

Navigation visibility must be determined by the approved authorization model.

| Role | Navigation Consideration |
|---|---|
| Business Owner / Sponsor | Dashboard and authorized reporting or oversight functions |
| Sales Manager | Sales and operational management modules |
| Real Estate Agent | Assigned operational records and permitted activity functions |
| Operations Coordinator | Relevant operational coordination functions |
| System Administrator | Administrative functions and explicitly authorized operational access |

The final role-to-navigation mapping remains subject to the role-permission matrix.

A hidden menu item must not be treated as a security control. Backend authorization must protect the underlying operations and records.

## 10. Breadcrumb Standards

Breadcrumbs should provide context for the user's current location.

Example:

```text
Dashboard > Property Management > Property List
```

Another example:

```text
Dashboard > Customer Management > Customer Details
```

Breadcrumb behaviour should follow these principles:

- Display the logical navigation hierarchy.
- Allow navigation to permitted parent pages.
- Avoid showing inaccessible destinations.
- Preserve useful context when navigating between related records.
- Use consistent page naming.

## 11. Contextual Navigation

Users should be able to move between related business records when permitted.

Examples include:

| Current Context | Related Destination |
|---|---|
| Property Details | Owner Details |
| Customer Details | Enquiry List filtered for that customer |
| Enquiry Details | Related Customer Details |
| Lead Details | Related Opportunity |
| Opportunity Details | Agent Assignment |
| Customer Details | Property Matching |
| Property Match Details | Site Visit Scheduling |
| Site Visit Details | Negotiation Management, where applicable |
| Negotiation Details | Related Offer |
| Accepted Offer | Related Transaction |
| Transaction Details | Milestone and Blocker Management |

Contextual navigation must preserve record relationships and must not bypass business workflow validation.

## 12. Navigation Behaviour Standards

| Scenario | Expected Behaviour |
|---|---|
| Selecting a primary menu item | Open the corresponding module landing page |
| Selecting a child item | Open the corresponding screen |
| Opening a detail record | Display the selected record |
| Navigating to a related record | Preserve relevant business context |
| Unauthorized destination | Prevent access and provide appropriate feedback |
| Invalid record reference | Display a controlled not-found response |
| Collapsing the sidebar | Preserve the current screen |
| Returning to a parent list | Preserve useful search and filter context where feasible |
| Refreshing the current page | Maintain the valid application route |
| Session expiry | Follow the approved authentication workflow |

## 13. Responsive Navigation

The proposed navigation should support:

### Desktop

- Persistent sidebar.
- Full navigation labels.
- Header and breadcrumb display.
- Main content area.

### Tablet

- Collapsible sidebar.
- Accessible navigation controls.
- Appropriate content resizing.

### Mobile or Narrow Viewports

- Compact navigation drawer or equivalent responsive pattern.
- Clear page title and back navigation.
- Accessible touch targets.
- Simplified table presentation where appropriate.

Final responsive behaviour and supported viewport sizes require validation against the UI design system.

## 14. Navigation Reconciliation Register

| Issue ID | Issue | Proposed Action | Status |
|---|---|---|---|
| NAV-ISS-001 | SCR-001 to SCR-010 names are not yet verified in the consolidated register | Reconcile with PC-SD-010 and PC-SD-012 | Open |
| NAV-ISS-002 | Initial inventory and detailed screen allocations must be aligned | Maintain PC-SD-027 as the working register | Open |
| NAV-ISS-003 | Primary navigation grouping requires review against user responsibilities | Validate during wireframing | Pending |
| NAV-ISS-004 | Role-based navigation permissions are not fully established | Complete role-permission matrix | Open |
| NAV-ISS-005 | Contextual navigation requires detailed route mapping | Define during screen interaction design | Pending |
| NAV-ISS-006 | Responsive navigation behaviour requires visual validation | Validate against UI design system | Pending |
| NAV-ISS-007 | Some actions may be modal, drawer or embedded components | Confirm screen classification during wireframing | Pending |
| NAV-ISS-008 | Dashboard and reporting destinations must be clearly distinguished | Validate dashboard and reporting navigation | Open |

## 15. Navigation Acceptance Criteria

| AC ID | Acceptance Criterion |
|---|---|
| AC-NAV-001 | The application displays a consistent primary navigation structure. |
| AC-NAV-002 | Navigation items are grouped according to approved business modules. |
| AC-NAV-003 | Authorized users can access permitted modules. |
| AC-NAV-004 | Unauthorized users cannot access protected functions through direct navigation. |
| AC-NAV-005 | The active navigation item is clearly indicated. |
| AC-NAV-006 | Breadcrumbs reflect the current navigation hierarchy. |
| AC-NAV-007 | Contextual navigation preserves relevant business record relationships. |
| AC-NAV-008 | Navigation adapts to approved responsive screen sizes. |
| AC-NAV-009 | Sidebar collapse and expansion do not unintentionally reset the current page. |
| AC-NAV-010 | Invalid or inaccessible destinations produce controlled feedback. |
| AC-NAV-011 | The master screen inventory remains consistent with navigation references. |
| AC-NAV-012 | Navigation visibility is aligned with the approved authorization model. |

## 16. Open Design Decisions

| Decision ID | Decision Area | Current Position |
|---|---|---|
| UXD-177 | Final SCR-001 to SCR-010 ownership | Pending source verification |
| UXD-178 | Primary navigation grouping | Proposed |
| UXD-179 | Module landing page behaviour | Requires UX validation |
| UXD-180 | Contextual navigation route structure | Requires interaction design |
| UXD-181 | Role-based navigation visibility | Pending permission matrix |
| UXD-182 | Responsive sidebar behaviour | Requires prototype validation |
| UXD-183 | Global search scope | Requires business validation |
| UXD-184 | Notification navigation behaviour | Requires technical validation |
| UXD-185 | Dashboard versus reporting entry points | Requires UX validation |

## 17. Conclusion

This document establishes the proposed application navigation hierarchy for PropConnect.

The navigation structure groups the application into property operations, sales operations, customer property journey, insights and system administration.

It also defines contextual navigation, global navigation components, responsive behaviour and access-control considerations.

The structure will serve as the navigation reference for subsequent wireframes and prototypes. Final approval remains dependent on screen inventory reconciliation, role-permission definition and design validation.

The next activity will establish the UI-to-data field mapping register, ensuring that screen-level information is consistently aligned with the logical data model and database specifications.

---

**End of Document**
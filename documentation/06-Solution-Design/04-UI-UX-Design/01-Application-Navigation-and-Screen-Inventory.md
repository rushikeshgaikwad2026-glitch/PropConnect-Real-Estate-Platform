# Application Navigation and Screen Inventory

## Document Control

| Attribute | Details |
|---|---|
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Document ID | PC-SD-010 |
| Document Name | Application Navigation and Screen Inventory |
| Version | 1.0 |
| Date | 29 January 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Document Status | Draft – For Design Review |
| Related Documents | PC-PI-005, PC-RA-003, PC-RA-006, PC-RA-007, PC-SD-001, PC-SD-002 |

---

## 1. Purpose

This document defines the proposed application navigation structure and screen inventory for PropConnect.

It identifies the screens required to support the platform's core business capabilities and establishes a consistent navigation experience for internal users.

The document provides a foundation for:

- UI/UX wireframe development.
- Screen-level functional design.
- User journey mapping.
- Role-based navigation.
- Frontend component planning.
- Screen-to-requirement traceability.
- Usability and accessibility review.

## 2. Scope

### 2.1 In Scope

- Application navigation structure.
- Main application modules.
- Screen inventory.
- Screen identifiers.
- User roles and screen access considerations.
- Screen purpose and key functions.
- Navigation relationships.
- Common interface elements.
- UI/UX design dependencies.

### 2.2 Out of Scope

- Final visual branding.
- High-fidelity UI designs.
- Detailed pixel-level layouts.
- Final colour palette and typography.
- Production frontend implementation.
- Mobile application design.
- External customer self-service portal.

## 3. UI/UX Design Principles

The application interface should follow these principles:

| Principle | Design Application |
|---|---|
| Simplicity | Keep common tasks easy to find and complete. |
| Consistency | Use consistent layouts, navigation and interaction patterns. |
| Role-based access | Display functions relevant to the user's responsibilities. |
| Operational efficiency | Reduce unnecessary navigation and repeated data entry. |
| Visibility | Make important statuses, tasks and pending activities easy to identify. |
| Data accuracy | Provide clear validation and confirmation messages. |
| Accessibility | Use readable text, sufficient contrast and keyboard-friendly controls. |
| Responsiveness | Support desktop and tablet layouts, with mobile browser usability considered. |
| Traceability | Keep important business activities linked to their relevant records. |

## 4. Target User Roles

The initial application is designed primarily for internal business users.

| Role ID | User Role | Main Interface Responsibilities |
|---|---|---|
| ROLE-001 | Business Owner / Sponsor | Business overview, performance reports and management visibility |
| ROLE-002 | Sales Manager | Lead pipeline, agent coordination, opportunities and team performance |
| ROLE-003 | Real Estate Agent | Assigned enquiries, leads, customers, follow-ups, visits and negotiations |
| ROLE-004 | Operations Coordinator | Property records, owner records, scheduling and operational coordination |
| ROLE-005 | System Administrator | User management, role permissions and configuration |

Business Analyst, Project Manager, Development Team and QA Team are project delivery stakeholders rather than standard operational application roles.

Property owners, buyers and tenants are not included as direct login users in the initial release.

## 5. Proposed Application Navigation Structure

The application should use a persistent left-side navigation panel on desktop, with a collapsible navigation pattern where appropriate.

The top navigation area should contain:

- Application logo and name.
- Global search.
- Notifications.
- User profile menu.
- Logout option.

### 5.1 Main Navigation Hierarchy

| Navigation Group | Menu Item | Primary Purpose |
|---|---|---|
| Overview | Dashboard | Operational summary |
| Property Management | Properties | Property records and listings |
| Property Management | Owners | Owner and seller records |
| Customer Management | Customers | Buyer and tenant records |
| Enquiry Management | Enquiries | Incoming enquiries |
| Lead Management | Leads | Qualification and lead tracking |
| Lead Management | Opportunities | Sales and rental pipeline |
| Agent Management | Agents | Agent profiles and assignments |
| Activity Management | Follow-ups | Tasks and customer follow-ups |
| Property Matching | Property Search | Search and match available properties |
| Site Visit Management | Site Visits | Schedule and track property visits |
| Negotiation Management | Negotiations | Negotiation and offer tracking |
| Transaction Management | Transactions | Transaction milestones and blockers |
| Reporting | Reports and Analytics | Operational and management reports |
| Administration | Users and Roles | Access administration |
| Administration | Configuration | Reference data and system settings |

Menu visibility and available actions must be controlled by role permissions.

## 6. Screen Inventory

The following screen inventory defines the proposed screens for the initial application.

### 6.1 Authentication and Access Management

| Screen ID | Screen Name | Purpose | Primary User |
|---|---|---|---|
| SCR-001 | Login | Authenticate internal users | All internal users |
| SCR-002 | Forgot Password | Initiate password recovery | All internal users |
| SCR-003 | Reset Password | Set a new password through an authorized recovery process | All internal users |
| SCR-004 | User Management | View and manage application users | Administrator |
| SCR-005 | Create / Edit User | Create or update user details and status | Administrator |
| SCR-006 | Role and Permission Management | Manage role-to-permission assignments | Administrator |

### 6.2 Dashboard and Overview

| Screen ID | Screen Name | Purpose | Primary User |
|---|---|---|---|
| SCR-007 | Main Dashboard | Display overall operational information | Owner, Manager |
| SCR-008 | Agent Dashboard | Display assigned work and activity summary | Agent |
| SCR-009 | Operations Dashboard | Display operational workload and pending tasks | Operations Coordinator |
| SCR-010 | Dashboard Detail View | Open detailed records behind summary indicators | Authorized users |

Dashboard metrics should be derived from actual application data. Numerical targets and business performance thresholds must not be hardcoded without validated definitions.

### 6.3 Property Management

| Screen ID | Screen Name | Purpose | Primary User |
|---|---|---|---|
| SCR-011 | Property List | View, search and filter properties | Agent, Operations, Manager |
| SCR-012 | Add Property | Create a property record | Operations, authorized users |
| SCR-013 | Property Details | View property information and related records | Agent, Operations, Manager |
| SCR-014 | Edit Property | Update property details | Operations, authorized users |
| SCR-015 | Property Image Management | Add, view and manage property images | Operations, authorized users |

### 6.4 Owner and Seller Management

| Screen ID | Screen Name | Purpose | Primary User |
|---|---|---|---|
| SCR-016 | Owner List | View and search property owners | Operations, Agent, Manager |
| SCR-017 | Add Owner | Create an owner record | Operations, authorized users |
| SCR-018 | Owner Details | View owner information and associated properties | Operations, Agent, Manager |
| SCR-019 | Edit Owner | Update owner information | Operations, authorized users |

### 6.5 Customer Management

| Screen ID | Screen Name | Purpose | Primary User |
|---|---|---|---|
| SCR-020 | Customer List | View and search buyers and tenants | Agent, Operations, Manager |
| SCR-021 | Add Customer | Create a customer record | Agent, Operations |
| SCR-022 | Customer Details | View customer information and interactions | Agent, Operations, Manager |
| SCR-023 | Edit Customer | Update customer information | Agent, authorized users |
| SCR-024 | Customer Preferences | Capture and maintain property preferences | Agent, authorized users |

### 6.6 Enquiry Management

| Screen ID | Screen Name | Purpose | Primary User |
|---|---|---|---|
| SCR-025 | Enquiry List | View and filter incoming enquiries | Agent, Manager, Operations |
| SCR-026 | Create Enquiry | Register a new enquiry | Agent, Operations |
| SCR-027 | Enquiry Details | View enquiry history and information | Agent, Manager, Operations |
| SCR-028 | Edit Enquiry | Update enquiry information and status | Agent, authorized users |
| SCR-029 | Enquiry Assignment | Assign or reassign an enquiry | Manager, authorized users |

### 6.7 Lead and Opportunity Management

| Screen ID | Screen Name | Purpose | Primary User |
|---|---|---|---|
| SCR-030 | Lead List | View and filter leads | Agent, Manager |
| SCR-031 | Lead Details | View qualification and lead history | Agent, Manager |
| SCR-032 | Lead Qualification | Capture qualification information | Agent |
| SCR-033 | Opportunity Pipeline | View opportunities by business stage | Agent, Manager |
| SCR-034 | Opportunity Details | View opportunity information and related activity | Agent, Manager |
| SCR-035 | Create / Edit Opportunity | Create or update opportunity information | Agent, authorized users |
| SCR-036 | Opportunity Property Association | Associate properties with opportunities | Agent |

### 6.8 Agent Management and Coordination

| Screen ID | Screen Name | Purpose | Primary User |
|---|---|---|---|
| SCR-037 | Agent List | View internal agent profiles | Manager, Administrator |
| SCR-038 | Agent Details | View agent information and workload | Manager, authorized users |
| SCR-039 | Agent Assignment Board | Review and manage assignments | Manager |
| SCR-040 | Assignment History | View assignment and reassignment history | Manager, authorized users |

### 6.9 Follow-up Management

| Screen ID | Screen Name | Purpose | Primary User |
|---|---|---|---|
| SCR-041 | Follow-up List | View pending and completed activities | Agent, Manager |
| SCR-042 | Create Follow-up | Schedule a follow-up activity | Agent |
| SCR-043 | Follow-up Details | View activity information and history | Agent, Manager |
| SCR-044 | Complete Follow-up | Record completion and outcome | Agent |
| SCR-045 | Follow-up Calendar | View scheduled activities by date | Agent, Manager |

### 6.10 Property Search and Matching

| Screen ID | Screen Name | Purpose | Primary User |
|---|---|---|---|
| SCR-046 | Property Search | Search properties using defined criteria | Agent |
| SCR-047 | Search Criteria | Capture customer property requirements | Agent |
| SCR-048 | Matching Results | Display properties matching search criteria | Agent |
| SCR-049 | Customer Shortlist | View shortlisted properties | Agent |

Matching in the initial release is based on defined search criteria and business rules. AI-driven recommendations are not included.

### 6.11 Site Visit Management

| Screen ID | Screen Name | Purpose | Primary User |
|---|---|---|---|
| SCR-050 | Site Visit List | View scheduled and completed visits | Agent, Operations, Manager |
| SCR-051 | Schedule Site Visit | Create a site visit | Agent, Operations |
| SCR-052 | Site Visit Details | View visit information and participants | Agent, Operations |
| SCR-053 | Update Visit Outcome | Record visit outcome and feedback | Agent |
| SCR-054 | Site Visit Calendar | View visit schedules | Agent, Operations, Manager |

### 6.12 Negotiation Management

| Screen ID | Screen Name | Purpose | Primary User |
|---|---|---|---|
| SCR-055 | Negotiation List | View active and closed negotiations | Agent, Manager |
| SCR-056 | Negotiation Details | View negotiation information and history | Agent, Manager |
| SCR-057 | Create Negotiation | Initiate negotiation tracking | Agent |
| SCR-058 | Offer Management | Record and track offers and counteroffers | Agent |
| SCR-059 | Negotiation Outcome | Record negotiation result | Agent, authorized users |

### 6.13 Transaction Management

| Screen ID | Screen Name | Purpose | Primary User |
|---|---|---|---|
| SCR-060 | Transaction List | View transaction records | Agent, Manager, Operations |
| SCR-061 | Transaction Details | View transaction status and information | Agent, Manager, Operations |
| SCR-062 | Transaction Milestones | Manage milestone progress | Agent, Operations |
| SCR-063 | Transaction Blockers | Record and monitor transaction blockers | Agent, Operations, Manager |
| SCR-064 | Transaction Timeline | View transaction history and progress | Agent, Manager |

The platform tracks transaction progress and coordination. It does not perform legal, banking, payment, tax or statutory services.

### 6.14 Reporting and Analytics

| Screen ID | Screen Name | Purpose | Primary User |
|---|---|---|---|
| SCR-065 | Reports Overview | Access available reports | Owner, Manager |
| SCR-066 | Enquiry and Lead Report | Review enquiry and lead information | Manager |
| SCR-067 | Opportunity Pipeline Report | Review opportunity stages | Owner, Manager |
| SCR-068 | Agent Performance Report | Review agent activity and workload | Owner, Manager |
| SCR-069 | Site Visit Report | Review site visit activity | Manager, Operations |
| SCR-070 | Transaction Report | Review transaction progress | Owner, Manager |
| SCR-071 | Property Inventory Report | Review property records and listing status | Manager, Operations |

## 7. Common Screen Components

The following components should be reused across screens where appropriate.

| Component ID | Component | Purpose |
|---|---|---|
| CMP-001 | Application Header | Brand, global search, notifications and user menu |
| CMP-002 | Side Navigation | Main module navigation |
| CMP-003 | Breadcrumb Navigation | Show current page location |
| CMP-004 | Page Header | Page title, description and actions |
| CMP-005 | Search and Filter Panel | Search and refine record lists |
| CMP-006 | Data Table | Display structured business records |
| CMP-007 | Status Badge | Display record status |
| CMP-008 | Form Section | Group related input fields |
| CMP-009 | Modal Dialog | Support focused actions and confirmations |
| CMP-010 | Confirmation Dialog | Confirm important user actions |
| CMP-011 | Notification Message | Display success, warning and error messages |
| CMP-012 | Empty State | Explain when no records are available |
| CMP-013 | Pagination Control | Navigate large record sets |
| CMP-014 | Activity Timeline | Display chronological business activity |
| CMP-015 | Summary Card | Display key record information |
| CMP-016 | Date and Time Selector | Capture scheduling information |

## 8. Role-Based Navigation Matrix

The following matrix defines proposed access to major navigation groups.

Legend:

- V = View.
- C = Create.
- E = Edit.
- M = Manage.
- — = No standard access proposed.

| Navigation Group | Owner / Sponsor | Sales Manager | Agent | Operations | Administrator |
|---|---|---|---|---|---|
| Dashboard | V | V | V | V | V |
| Properties | V | V | V | C/E/M | M |
| Owners | V | V | V | C/E/M | M |
| Customers | V | V | C/E | C/E | M |
| Enquiries | V | M | C/E | C/E | M |
| Leads | V | M | C/E | V | M |
| Opportunities | V | M | C/E | V | M |
| Agents | V | M | V | V | M |
| Follow-ups | V | M | C/E | V | M |
| Property Search | V | V | C/E | V | M |
| Site Visits | V | M | C/E | C/E | M |
| Negotiations | V | M | C/E | V | M |
| Transactions | V | M | C/E | C/E | M |
| Reports | V | V | Limited | Limited | M |
| Users and Roles | — | — | — | — | M |
| Configuration | — | — | — | — | M |

This is a proposed navigation-level access matrix. Detailed permissions must be derived from the role and permission requirements and validated before implementation.

## 9. Global Navigation and User Experience

### 9.1 Application Header

The application header should provide:

- PropConnect logo and name.
- Global search entry point.
- Notification access.
- Current user identity.
- Profile and logout actions.

### 9.2 Side Navigation

The navigation panel should:

- Display module names clearly.
- Support grouped menu items.
- Highlight the active module.
- Respect user permissions.
- Support collapsing where appropriate.
- Avoid displaying inaccessible modules.

### 9.3 Breadcrumbs

Breadcrumbs should provide context for nested screens.

Example:

Dashboard → Customers → Customer Details

### 9.4 Global Search

Global search may support lookup of authorized records such as:

- Property code.
- Customer name.
- Customer contact information.
- Enquiry code.
- Lead code.
- Opportunity code.
- Transaction code.

Search results must respect the user's access permissions.

## 10. Screen Navigation Patterns

### 10.1 List-to-Detail Navigation

Users should be able to open a record from a list and access its details.

Example:

Customer List → Customer Details → Edit Customer.

### 10.2 Related Record Navigation

Where appropriate, screens should provide links to related records.

Example:

Opportunity Details → Customer Details → Property Details → Site Visit Details.

### 10.3 Task-Oriented Navigation

Frequently used tasks should be accessible with minimal navigation.

Examples:

- Create enquiry.
- Add customer.
- Schedule follow-up.
- Schedule site visit.
- Record offer.
- Update transaction milestone.

### 10.4 Dashboard-to-Record Navigation

Dashboard indicators should provide access to the underlying records where practical.

Example:

Pending Follow-ups → Follow-up List filtered by pending status.

## 11. Responsive Design Considerations

The initial application is intended as a web-based internal platform.

Responsive design should consider:

| Device Category | Design Consideration |
|---|---|
| Desktop | Full navigation and data-table experience |
| Laptop | Optimized content width and navigation |
| Tablet | Collapsible navigation and responsive forms |
| Mobile Browser | Essential operational actions and readable layouts |

A native mobile application is not included in the initial scope.

## 12. UI Validation and Feedback Requirements

Screens should provide clear feedback for:

- Required field omissions.
- Invalid formats.
- Duplicate business identifiers.
- Invalid status transitions.
- Unauthorized actions.
- Failed record creation or updates.
- Successful saves.
- Scheduling conflicts.
- Empty search results.
- Network or server errors.

Error messages should explain the issue and, where possible, the corrective action.

## 13. Screen-to-Requirement Traceability

The screen inventory should be connected to functional requirements, user stories and use cases.

| Screen Group | Requirement Area | Related Use Cases |
|---|---|---|
| Authentication | User Authentication | UC-001 |
| User Administration | User and Access Management | UC-002 |
| Dashboard | Dashboard and Overview | UC-003 |
| Property | Property Management | UC-004 |
| Owner | Owner Management | UC-005 |
| Customer | Customer Management | UC-006 |
| Enquiry | Enquiry Management | UC-007 |
| Lead | Lead Qualification | UC-008 |
| Opportunity | Opportunity Management | UC-009 |
| Agent | Agent Assignment | UC-010 |
| Follow-up | Follow-up Management | UC-011 |
| Property Search | Property Search and Matching | UC-012 |
| Site Visit | Site Visit Management | UC-013 |
| Negotiation | Negotiation Management | UC-014 |
| Transaction | Transaction Management | UC-015 |
| Reporting | Reporting | UC-016 |
| Configuration | Administrative Configuration | UC-017 |
| Audit History | Audit History | UC-018 |

Detailed screen-level traceability to individual functional requirements and acceptance criteria will be completed during detailed UI design.

## 14. Design Dependencies and Open Decisions

| ID | Topic | Open Decision / Dependency |
|---|---|---|
| UXD-001 | Branding | Confirm logo and visual identity |
| UXD-002 | Design system | Define typography, colours, spacing and components |
| UXD-003 | Navigation | Validate menu structure with role responsibilities |
| UXD-004 | Dashboard | Confirm metric definitions and role-specific views |
| UXD-005 | Global search | Confirm searchable fields and access restrictions |
| UXD-006 | Notifications | Confirm notification types and delivery mechanism |
| UXD-007 | Responsive design | Confirm supported browser and device expectations |
| UXD-008 | Permissions | Complete detailed role-permission matrix |
| UXD-009 | Forms | Confirm required fields and validation behaviour |
| UXD-010 | Screen traceability | Map individual screens to FRs, stories and acceptance criteria |

## 15. Recommended Wireframe Sequence

The following sequence is recommended for subsequent wireframe creation:

| Sequence | Screen / Group | Reason |
|---|---|---|
| 1 | Application Layout and Navigation | Establish common structure |
| 2 | Login | Establish authentication experience |
| 3 | Main Dashboard | Establish operational overview |
| 4 | Property List and Details | Establish property management pattern |
| 5 | Customer List and Details | Establish customer management pattern |
| 6 | Enquiry List and Details | Establish enquiry workflow |
| 7 | Lead and Opportunity Pipeline | Establish sales and rental pipeline |
| 8 | Follow-up Management | Establish activity management |
| 9 | Site Visit Management | Establish scheduling experience |
| 10 | Negotiation and Offer Management | Establish negotiation workflow |
| 11 | Transaction Management | Establish milestone tracking |
| 12 | Reporting | Establish management visibility |
| 13 | User and Role Administration | Establish access management |

Wireframes should begin with low-fidelity layouts and progress to more detailed prototypes after screen requirements are validated.

## 16. Review and Validation Checklist

| Review Area | Validation Activity | Status |
|---|---|---|
| Navigation | Confirm all major modules are represented | Pending |
| Screen coverage | Compare screens with functional requirements | Pending |
| Role access | Validate proposed navigation permissions | Pending |
| User journeys | Review navigation between related records | Pending |
| Reusable components | Confirm common component requirements | Pending |
| Responsive design | Review desktop, tablet and mobile browser needs | Pending |
| Validation feedback | Confirm user feedback patterns | Pending |
| Traceability | Map screens to detailed requirements | Pending |
| Wireframe readiness | Confirm design inputs are sufficiently detailed | Pending |

## 17. Conclusion

This document establishes the proposed navigation structure and screen inventory for PropConnect.

It provides a consistent starting point for detailed UI/UX design and defines the screens required to support the platform's major business processes.

The next activity is to define the application-wide design system and shared layout specifications before preparing detailed screen wireframes.

---

**End of Document**
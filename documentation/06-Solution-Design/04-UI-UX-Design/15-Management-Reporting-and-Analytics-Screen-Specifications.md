# Management Reporting and Analytics Screen Specifications

## Document Control

| Attribute | Details |
|---|---|
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Document ID | PC-SD-024 |
| Document Name | Management Reporting and Analytics Screen Specifications |
| Version | 1.0 |
| Date | 12 February 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Document Status | Draft – For Design Review |
| Related Documents | PC-RA-003, PC-RA-004, PC-RA-005, PC-RA-006, PC-RA-007, PC-SD-002, PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-008, PC-SD-010, PC-SD-011, PC-SD-012, PC-SD-013, PC-SD-014, PC-SD-015, PC-SD-016, PC-SD-017, PC-SD-018, PC-SD-019, PC-SD-020, PC-SD-021, PC-SD-022, PC-SD-023 |

---

## 1. Purpose

This document defines the screen-level UI specifications for Management Reporting and Analytics within PropConnect.

The module enables authorized users to monitor operational activities, review business performance indicators, analyze process trends and generate structured reports using information maintained across the platform.

It provides management with a consolidated view of property consultancy operations.

## 2. Business Context

PropConnect maintains information across multiple operational areas, including:

- Property inventory.
- Property owners.
- Customers.
- Enquiries.
- Leads and opportunities.
- Agent assignments.
- Follow-up activities.
- Property matching.
- Site visits.
- Negotiations.
- Transactions.
- User activities.

Management reporting consolidates these records into meaningful summaries and detailed reports.

The reporting capability should help management identify operational trends, pending work, workload distribution, bottlenecks and areas requiring attention.

Reports must be based on recorded system information and approved metric definitions.

## 3. Scope

### 3.1 In Scope

- Management dashboard.
- Operational KPI summaries.
- Property inventory reports.
- Customer reports.
- Enquiry reports.
- Lead and opportunity reports.
- Agent performance and workload reports.
- Follow-up activity reports.
- Property matching reports.
- Site visit reports.
- Negotiation reports.
- Transaction reports.
- Milestone and blocker reports.
- Date and status filters.
- Role-based reporting access.
- Report detail views.
- Data export where permitted.
- Report refresh and data timestamp information.

### 3.2 Out of Scope

- Financial accounting.
- Profit and loss statements.
- Tax reporting.
- Commission calculation.
- Payment reconciliation.
- Automated business forecasting.
- Predictive AI analytics.
- External market intelligence.
- Third-party data enrichment.
- Statutory reporting.
- Automated business recommendations.
- Data warehouse implementation as a confirmed technical decision.

## 4. Reporting Design Principles

The reporting module should follow these principles:

1. **Single source of truth:** Reports should use approved application records.
2. **Metric consistency:** A KPI must have one documented definition.
3. **Traceability:** Users should be able to navigate from summary figures to supporting records where permitted.
4. **Role-based access:** Report visibility must respect user permissions.
5. **Time transparency:** Reports must display the selected reporting period and data refresh timestamp.
6. **Data quality awareness:** Missing or incomplete records must not be silently treated as valid values.
7. **No fabricated results:** Reports must display actual recorded data, not illustrative figures presented as real performance.
8. **Export control:** Exported information must follow the same access and privacy restrictions as on-screen information.

## 5. Screen Inventory

| Screen ID | Screen Name | Purpose |
|---|---|---|
| SCR-096 | Management Dashboard | Consolidated management overview |
| SCR-097 | Reporting Workspace | Browse available reports |
| SCR-098 | Property Inventory Report | Analyze property records |
| SCR-099 | Customer Report | Review customer information |
| SCR-100 | Enquiry and Lead Report | Analyze enquiries and leads |
| SCR-101 | Opportunity Pipeline Report | Review opportunity progression |
| SCR-102 | Agent Performance Report | Review agent workload and activities |
| SCR-103 | Follow-up Activity Report | Analyze follow-up completion |
| SCR-104 | Property Matching Report | Review matching activity |
| SCR-105 | Site Visit Report | Analyze site visit activities |
| SCR-106 | Negotiation Report | Review negotiation outcomes |
| SCR-107 | Transaction Report | Analyze transaction progression |
| SCR-108 | Milestone and Blocker Report | Monitor transaction dependencies |
| SCR-109 | Report Details and Drill-down | View supporting report records |
| SCR-110 | Export Report | Configure and export report data |

## 6. User Roles and Reporting Access

| User Role | Proposed Reporting Access |
|---|---|
| Business Owner / Sponsor | Management-level summaries and authorized detailed reports |
| Sales Manager | Team and operational performance reports |
| Real Estate Agent | Own assignments and permitted activity reports |
| Operations Coordinator | Operational coordination and pending activity reports |
| System Administrator | System usage and administration-related reports |

Access to commercially sensitive information must be controlled independently of dashboard visibility.

## 7. Management Dashboard – SCR-096

### 7.1 Purpose

Provides a consolidated overview of key business and operational indicators.

### 7.2 Proposed Screen Layout

```text
+-----------------------------------------------------------+
| Management Dashboard                                            |
+-----------------------------------------------------------+
| Reporting Period [Date From] [Date To] [Apply]                  |
+-----------------------------------------------------------+
| Properties | Enquiries | Leads | Opportunities | Transactions  |
+-----------------------------------------------------------+
| Enquiry and Lead Overview       | Transaction Overview          |
|                                 |                                |
+-----------------------------------------------------------+
| Agent Workload                  | Follow-up Activities           |
+-----------------------------------------------------------+
| Site Visit Summary              | Negotiation Summary            |
+-----------------------------------------------------------+
| Pending Actions and Blockers                                     |
+-----------------------------------------------------------+
| Recent Operational Activity                                      |
+-----------------------------------------------------------+
```

### 7.3 Dashboard KPI Catalogue

| KPI ID | KPI Name | Description |
|---|---|---|
| RPT-KPI-001 | Total Properties | Number of property records in the selected scope |
| RPT-KPI-002 | Available Properties | Properties currently recorded as available |
| RPT-KPI-003 | New Enquiries | Enquiries created during the selected period |
| RPT-KPI-004 | Qualified Enquiries | Enquiries recorded as qualified |
| RPT-KPI-005 | Active Leads | Leads currently active |
| RPT-KPI-006 | Open Opportunities | Opportunities not in a closed outcome |
| RPT-KPI-007 | Pending Follow-ups | Follow-up activities not completed or cancelled |
| RPT-KPI-008 | Completed Site Visits | Site visits recorded as completed |
| RPT-KPI-009 | Active Negotiations | Negotiations currently in progress |
| RPT-KPI-010 | Active Transactions | Transactions not in a terminal status |
| RPT-KPI-011 | Open Transaction Blockers | Blockers not recorded as resolved or closed |
| RPT-KPI-012 | Overdue Milestones | Pending milestones past their due date |

### 7.4 Dashboard Behaviour

- Default reporting period must be configurable.
- Users must be able to select a reporting period.
- KPI cards must display the relevant value and definition.
- Users may navigate to supporting reports.
- Dashboard information must respect user permissions.
- A zero result must be distinguished from unavailable or incomplete data.
- Display the last successful data refresh timestamp.

## 8. Reporting Workspace – SCR-097

### 8.1 Purpose

Provides a central location to browse and open available reports.

### 8.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Reporting Workspace                                             |
+----------------------------------------------------------------+
| Search Reports...                                                |
+----------------------------------------------------------------+
| Operational Reports                                              |
| [Property Inventory] [Customer] [Enquiry and Lead]              |
| [Opportunity Pipeline] [Agent Performance] [Follow-up]          |
+----------------------------------------------------------------+
| Activity Reports                                                 |
| [Property Matching] [Site Visits] [Negotiations]                |
+----------------------------------------------------------------+
| Transaction Reports                                               |
| [Transactions] [Milestones and Blockers]                         |
+----------------------------------------------------------------+
```

### 8.3 Report Categories

| Category | Reports |
|---|---|
| Property | Property Inventory |
| Customer | Customer Report |
| Enquiry and Sales Pipeline | Enquiry and Lead, Opportunity Pipeline |
| Agent Operations | Agent Performance, Follow-up Activity |
| Property Engagement | Property Matching, Site Visits |
| Commercial Progress | Negotiations |
| Transaction Operations | Transaction, Milestone and Blocker |

### 8.4 Report Access Behaviour

- Display only reports available to the logged-in user.
- Report descriptions must explain the purpose.
- Reports should open with a clear default filter configuration.
- Users should be able to navigate back to the reporting workspace.
- Reports must not expose unauthorized records through filters or exports.

## 9. Property Inventory Report – SCR-098

### 9.1 Purpose

Provides visibility into the property inventory maintained in PropConnect.

### 9.2 Report Filters

- Property status.
- Property type.
- Sale or rental availability.
- Location.
- Owner.
- Assigned agent.
- Property creation date.
- Last updated date.

### 9.3 Report Columns

| Column | Description |
|---|---|
| Property ID | Unique property reference |
| Property Title | Property description |
| Property Type | Configured property type |
| Location | Property location |
| Transaction Type | Sale or rental |
| Asking Price / Rent | Recorded commercial amount |
| Status | Current property status |
| Owner | Associated owner |
| Assigned Agent | Responsible agent, where applicable |
| Created Date | Record creation date |
| Last Updated | Latest update |

### 9.4 Proposed Summary Indicators

- Total property records.
- Available properties.
- Reserved properties.
- Under-offer properties.
- Sold properties.
- Rented properties.
- Withdrawn and inactive properties.

### 9.5 Validation

- Property status must use approved status definitions.
- Sale and rental values must not be combined without clear classification.
- Inactive and withdrawn records must remain distinguishable.
- Property records must be counted according to the approved reporting rules.

## 10. Customer Report – SCR-099

### 10.1 Purpose

Provides a consolidated view of customers maintained in the platform.

### 10.2 Report Filters

- Customer type.
- Customer status.
- Location.
- Registration date.
- Assigned agent.
- Customer preference.
- Activity date.

### 10.3 Report Columns

| Column | Description |
|---|---|
| Customer ID | Unique customer reference |
| Customer Name | Customer name |
| Customer Type | Buyer or tenant |
| Contact Reference | Permitted contact information |
| Preferred Location | Recorded preferred area |
| Budget Range | Recorded budget |
| Assigned Agent | Responsible agent |
| Enquiry Count | Related enquiry count |
| Active Lead Count | Related active lead count |
| Created Date | Customer record creation date |

### 10.4 Privacy Controls

- Contact information must be displayed according to role permissions.
- Exported customer details must follow privacy restrictions.
- Sensitive personal information must not be exposed through unauthorized report filters.
- Customer reports should avoid unnecessary personal data.

## 11. Enquiry and Lead Report – SCR-100

### 11.1 Purpose

Provides visibility into enquiry volume, qualification outcomes and lead progression.

### 11.2 Report Filters

- Enquiry creation period.
- Enquiry source.
- Enquiry status.
- Qualification outcome.
- Lead status.
- Assigned agent.
- Property type.
- Preferred location.

### 11.3 Report Sections

**Enquiry Summary**

- Total enquiries created.
- Enquiries by source.
- Enquiries by status.
- Qualified enquiries.
- Rejected enquiries.
- Enquiries awaiting review.

**Lead Summary**

- Leads created.
- Active leads.
- Qualified leads.
- Disqualified leads.
- Leads converted to opportunities.

### 11.4 Report Columns

| Column | Description |
|---|---|
| Enquiry ID | Unique enquiry reference |
| Customer | Associated customer |
| Source | Enquiry source |
| Created Date | Enquiry creation date |
| Status | Current enquiry status |
| Qualification Outcome | Recorded qualification result |
| Assigned Agent | Responsible agent |
| Related Lead | Associated lead reference |
| Lead Status | Current lead status |

### 11.5 Metric Controls

Enquiry qualification rate must use a documented denominator and period.

Where a rate is displayed, the report must explain whether it is based on enquiries created in the period or enquiries assessed in the period.

Leads and enquiries must be counted as separate business records.

## 12. Opportunity Pipeline Report – SCR-101

### 12.1 Purpose

Provides visibility into opportunity progression and outcomes.

### 12.2 Report Filters

- Opportunity stage.
- Opportunity status.
- Assigned agent.
- Customer.
- Property.
- Creation date.
- Last activity date.
- Expected decision date, where recorded.

### 12.3 Report Columns

| Column | Description |
|---|---|
| Opportunity ID | Unique opportunity reference |
| Customer | Associated customer |
| Property | Associated property, where available |
| Opportunity Stage | Current stage |
| Opportunity Status | Current status |
| Assigned Agent | Responsible agent |
| Created Date | Opportunity creation date |
| Last Activity | Latest recorded activity |
| Expected Decision Date | Recorded expected date |

### 12.4 Summary Indicators

- Open opportunities.
- Opportunities by stage.
- Opportunities by agent.
- Won opportunities.
- Lost opportunities.
- Opportunities without recent activity.

### 12.5 Data Controls

- Closed outcomes must be distinguishable from active opportunities.
- Opportunity counts must not be duplicated when multiple properties are associated.
- Pipeline value must not be presented unless an approved, consistently defined value field exists.
- Expected values must not be presented as realized revenue.

## 13. Agent Performance Report – SCR-102

### 13.1 Purpose

Provides visibility into agent workload and recorded operational activities.

### 13.2 Report Filters

- Agent.
- Team.
- Reporting period.
- Assignment status.
- Enquiry status.
- Lead status.
- Follow-up status.
- Site visit status.
- Negotiation status.
- Transaction status.

### 13.3 Report Sections

**Assignment Overview**

- Current assigned records.
- New assignments.
- Reassignments.
- Active workload.

**Activity Overview**

- Follow-ups scheduled.
- Follow-ups completed.
- Site visits scheduled.
- Site visits completed.
- Negotiations handled.
- Transactions assigned.

### 13.4 Report Columns

| Column | Description |
|---|---|
| Agent ID | Agent reference |
| Agent Name | Agent name |
| Active Assignments | Current active assignments |
| Enquiries Assigned | Assigned enquiry count |
| Active Leads | Active lead count |
| Pending Follow-ups | Pending activities |
| Completed Follow-ups | Completed activities |
| Completed Site Visits | Recorded completed visits |
| Active Negotiations | Active negotiation count |
| Active Transactions | Active transaction count |

### 13.5 Performance Interpretation

Operational activity counts should not automatically be interpreted as agent effectiveness.

Performance comparisons require agreed targets, workload context, time periods and data quality controls.

No ranking or performance score should be introduced without approved calculation rules.

## 14. Follow-up Activity Report – SCR-103

### 14.1 Purpose

Provides visibility into follow-up scheduling, completion and overdue activities.

### 14.2 Report Filters

- Scheduled date range.
- Completion date range.
- Assigned user.
- Follow-up type.
- Status.
- Related customer.
- Related enquiry, lead or opportunity.

### 14.3 Report Columns

| Column | Description |
|---|---|
| Follow-up ID | Unique activity reference |
| Activity Type | Call, meeting or other configured type |
| Related Record | Associated business record |
| Assigned User | Responsible user |
| Scheduled Date | Planned activity date |
| Completion Date | Recorded completion date |
| Status | Activity status |
| Outcome | Recorded activity outcome |
| Overdue Indicator | Derived overdue flag |

### 14.4 Summary Indicators

- Follow-ups scheduled.
- Follow-ups completed.
- Pending follow-ups.
- Overdue follow-ups.
- Cancelled follow-ups.
- Follow-ups by assigned user.

### 14.5 Metric Controls

- Completed activities must be based on recorded completion status.
- Overdue status should be derived from scheduled date and current status.
- Rescheduled activities must preserve the relevant activity history.
- Cancelled activities must not be counted as completed.

## 15. Property Matching Report – SCR-104

### 15.1 Purpose

Provides visibility into property search and matching activities.

### 15.2 Report Filters

- Customer.
- Property.
- Search date.
- Property type.
- Location.
- Match status.
- Assigned agent.

### 15.3 Report Columns

| Column | Description |
|---|---|
| Search Reference | Search activity reference |
| Customer | Associated customer |
| Search Date | Search execution date |
| Property Type | Requested type |
| Preferred Location | Recorded location |
| Matching Properties | Number of matching records |
| Shortlisted Properties | Number shortlisted |
| Assigned Agent | Responsible agent |

### 15.4 Reporting Controls

- Match counts must reflect the recorded matching criteria.
- Missing property attributes must not be assumed to match.
- Shortlisting must not be interpreted as a reservation.
- No AI-based match score should be reported in the initial release.

## 16. Site Visit Report – SCR-105

### 16.1 Purpose

Provides visibility into scheduled and completed property visits.

### 16.2 Report Filters

- Visit date.
- Customer.
- Property.
- Assigned agent.
- Visit status.
- Visit outcome.

### 16.3 Report Columns

| Column | Description |
|---|---|
| Site Visit ID | Unique visit reference |
| Customer | Associated customer |
| Property | Visited property |
| Assigned Agent | Responsible agent |
| Scheduled Date | Planned visit date |
| Visit Status | Current status |
| Completion Date | Recorded completion date |
| Attendance | Recorded attendance |
| Feedback | Recorded customer feedback |

### 16.4 Summary Indicators

- Scheduled site visits.
- Completed site visits.
- Cancelled visits.
- No-show visits.
- Rescheduled visits.
- Visits by agent.

### 16.5 Data Controls

- Completed visit count must use recorded completion status.
- Cancelled and no-show visits must remain distinct.
- Customer feedback must be displayed according to access permissions.
- Rescheduled visits must be counted consistently according to approved reporting definitions.

## 17. Negotiation Report – SCR-106

### 17.1 Purpose

Provides visibility into negotiation activity and recorded outcomes.

### 17.2 Report Filters

- Negotiation date.
- Negotiation status.
- Assigned agent.
- Customer.
- Property.
- Negotiation type.
- Offer outcome.

### 17.3 Report Columns

| Column | Description |
|---|---|
| Negotiation ID | Unique reference |
| Customer | Associated customer |
| Property | Associated property |
| Negotiation Type | Sale or rental |
| Assigned Agent | Responsible agent |
| Latest Offer | Latest recorded offer amount |
| Offer Status | Current offer status |
| Negotiation Status | Current negotiation status |
| Outcome Date | Recorded outcome date |

### 17.4 Summary Indicators

- Active negotiations.
- Negotiations awaiting response.
- Accepted offers.
- Rejected offers.
- Withdrawn negotiations.
- Closed negotiations.

### 17.5 Metric Controls

- Accepted offers must not be counted as completed transactions.
- Offer counts and negotiation counts must be reported separately.
- Historical offers must not be overwritten.
- Sale and rental amounts must remain separately classified.

## 18. Transaction Report – SCR-107

### 18.1 Purpose

Provides visibility into transaction progress and recorded outcomes.

### 18.2 Report Filters

- Transaction creation date.
- Transaction type.
- Transaction status.
- Customer.
- Property.
- Assigned agent.
- Closure outcome.
- Target completion date.

### 18.3 Report Columns

| Column | Description |
|---|---|
| Transaction ID | Unique reference |
| Customer | Associated customer |
| Property | Associated property |
| Transaction Type | Sale or rental |
| Accepted Offer Amount | Recorded accepted offer amount |
| Assigned Agent | Responsible agent |
| Current Status | Transaction status |
| Target Completion Date | Planned date |
| Closure Date | Recorded closure date |
| Closure Outcome | Completed, cancelled or other outcome |

### 18.4 Summary Indicators

- Total transactions created.
- Active transactions.
- Transactions on hold.
- Completed transactions.
- Cancelled transactions.
- Terminated transactions.

### 18.5 Data Controls

- Completed transactions must use the recorded transaction closure outcome.
- Cancelled and terminated transactions must be separate.
- Accepted offer amounts must not be interpreted as realized revenue.
- Rental and sale transactions must be separately classified.
- Transactions must not be duplicated because of associated milestones or blockers.

## 19. Milestone and Blocker Report – SCR-108

### 19.1 Purpose

Provides visibility into transaction dependencies and operational issues.

### 19.2 Report Filters

- Transaction.
- Milestone status.
- Blocker status.
- Priority.
- Assigned user.
- Due date.
- Category.
- Reporting period.

### 19.3 Milestone Report Columns

| Column | Description |
|---|---|
| Milestone ID | Unique reference |
| Transaction ID | Parent transaction |
| Milestone Title | Milestone description |
| Responsible User | Assigned user |
| Due Date | Expected completion date |
| Status | Current status |
| Completion Date | Recorded completion date |
| Overdue | Derived overdue indicator |

### 19.4 Blocker Report Columns

| Column | Description |
|---|---|
| Blocker ID | Unique reference |
| Transaction ID | Parent transaction |
| Blocker Title | Issue description |
| Category | Blocker category |
| Priority | Priority |
| Responsible User | Assigned user |
| Raised Date | Recorded creation date |
| Status | Current status |
| Target Resolution Date | Expected resolution date |

### 19.5 Summary Indicators

- Pending milestones.
- Overdue milestones.
- Completed milestones.
- Open blockers.
- Critical blockers.
- Resolved blockers.

## 20. Report Details and Drill-down – SCR-109

### 20.1 Purpose

Allows users to navigate from summarized reporting information to the underlying records.

### 20.2 Drill-down Behaviour

Examples:

- Selecting Available Properties opens the filtered property list.
- Selecting New Enquiries opens the enquiry list for the reporting period.
- Selecting Active Leads opens the corresponding lead records.
- Selecting Overdue Follow-ups opens the filtered follow-up list.
- Selecting Completed Site Visits opens the related site visit records.
- Selecting Active Transactions opens the transaction list.

### 20.3 Controls

- Drill-down results must use the same reporting filters.
- Access permissions must be re-evaluated for detailed records.
- A summary count must reconcile with its underlying filtered records.
- Pagination must not change the report's total count.
- The user should be able to return to the originating report.

## 21. Export Report – SCR-110

### 21.1 Purpose

Allows authorized users to export report data for permitted business analysis.

### 21.2 Proposed Export Options

- CSV.
- Excel-compatible spreadsheet format.
- PDF, where a formatted report is supported.

The final supported formats depend on technical validation.

### 21.3 Export Configuration

| Field | Description |
|---|---|
| Report Name | Selected report |
| Reporting Period | Selected date range |
| Applied Filters | Filters included in export |
| Selected Columns | Permitted export fields |
| File Format | Selected export format |
| Export Requested By | Logged-in user |
| Export Timestamp | Request timestamp |

### 21.4 Export Behaviour

- Export must reflect the currently selected filters.
- Exported data must respect the user's permissions.
- Sensitive fields must be excluded unless explicitly authorized.
- Large exports may require processing controls.
- Export failures must be communicated clearly.
- Successful exports should be auditable.
- Exported files must not be publicly accessible.

## 22. KPI Definitions and Calculation Governance

Every KPI must have a documented definition before implementation.

### 22.1 KPI Definition Template

| Attribute | Description |
|---|---|
| KPI ID | Unique KPI reference |
| KPI Name | Business-readable name |
| Business Purpose | Why the KPI is required |
| Numerator | Count or value being measured |
| Denominator | Population used for a rate, if applicable |
| Formula | Calculation logic |
| Source Entity | Application entity or entities |
| Reporting Period | Period applied |
| Inclusion Rules | Records included |
| Exclusion Rules | Records excluded |
| Refresh Frequency | Refresh expectation |
| Owner | Business owner responsible for definition |
| Validation Status | Draft, validated or approved |

### 22.2 Initial KPI Governance Rules

- A count must specify its record population.
- A rate must specify numerator and denominator.
- A conversion rate must specify the relevant cohort and time period.
- A completion rate must distinguish completed, cancelled and pending activities.
- Averages must state which records are included.
- Missing values must not be treated as zero without an approved rule.
- All KPI calculations require business validation.

### 22.3 Example Calculation Definitions

**Enquiry Qualification Rate**

\[
\text{Qualification Rate} =
\frac{\text{Qualified Enquiries}}{\text{Eligible Enquiries Assessed}}
\times 100
\]

The eligible population and reporting cohort must be agreed before implementation.

**Follow-up Completion Rate**

\[
\text{Completion Rate} =
\frac{\text{Completed Follow-ups}}{\text{Eligible Follow-ups Due}}
\times 100
\]

The handling of cancelled and rescheduled activities must be defined.

**Milestone Completion Rate**

\[
\text{Milestone Completion Rate} =
\frac{\text{Completed Eligible Milestones}}{\text{Eligible Milestones Due}}
\times 100
\]

The reporting period and treatment of cancelled milestones must be approved.

## 23. Data Sources and Relationships

| Reporting Area | Primary Source Entities |
|---|---|
| Property Inventory | Property, Owner, OwnerProperty |
| Customer | Customer, CustomerPreference |
| Enquiry | Enquiry, EnquirySource, Customer |
| Lead | Lead, Customer |
| Opportunity | Opportunity, OpportunityProperty |
| Agent Performance | AgentProfile, AgentAssignment, User |
| Follow-up | FollowUpActivity |
| Property Matching | SearchCriteria, PropertyMatch, PropertyShortlist |
| Site Visit | SiteVisit, SiteVisitParticipant |
| Negotiation | Negotiation, Offer |
| Transaction | Transaction |
| Milestones | TransactionMilestone |
| Blockers | TransactionBlocker |
| Audit | AuditEvent |

Reporting queries must avoid duplicate counts caused by one-to-many relationships.

For example, joining a transaction to several milestones must not cause the transaction to be counted multiple times.

## 24. Data Refresh and Reporting Performance

### 24.1 Proposed Behaviour

- Dashboard and reports should display a clear data refresh timestamp.
- Users should be informed when a report is still loading.
- Large report queries should use appropriate pagination and filtering.
- Repeated report queries should avoid unnecessary data retrieval.
- Report totals must remain consistent with the applied filters.
- Failed report generation must display an understandable error.

### 24.2 Technical Considerations

The following implementation decisions require technical validation:

- Direct reporting queries against the operational database.
- Pre-aggregated reporting views.
- Background export processing.
- Caching of frequently accessed summaries.
- Scheduled refresh of derived reporting data.

No separate analytics platform or data warehouse is assumed at this design stage.

## 25. Security and Data Privacy

- Reports must respect role-based permissions.
- Customer personal information must be minimized.
- Commercial amounts must be restricted where required.
- Drill-down access must be revalidated.
- Export permissions must be separate from view permissions where appropriate.
- Export activity must be auditable.
- Reports must not expose hidden records through aggregate or filter behaviour.
- Sensitive report files must be handled securely.

## 26. Screen-to-Requirement Traceability

| Screen | Business Capability | Related Use Case |
|---|---|---|
| SCR-096 | Management Dashboard | UC-003, UC-016 |
| SCR-097 | Reporting Workspace | UC-016 |
| SCR-098 | Property Inventory Report | UC-016 |
| SCR-099 | Customer Report | UC-016 |
| SCR-100 | Enquiry and Lead Report | UC-016 |
| SCR-101 | Opportunity Pipeline Report | UC-016 |
| SCR-102 | Agent Performance Report | UC-016 |
| SCR-103 | Follow-up Activity Report | UC-016 |
| SCR-104 | Property Matching Report | UC-016 |
| SCR-105 | Site Visit Report | UC-016 |
| SCR-106 | Negotiation Report | UC-016 |
| SCR-107 | Transaction Report | UC-016 |
| SCR-108 | Milestone and Blocker Report | UC-016 |
| SCR-109 | Report Drill-down | UC-016 |
| SCR-110 | Report Export | UC-016 |

Detailed functional requirement, business rule, user story and test case mapping will be completed during consolidated UI traceability.

## 27. Screen-Level Acceptance Criteria

### 27.1 Dashboard and Workspace

| AC ID | Acceptance Criterion |
|---|---|
| AC-RPT-001 | Authorized users can access the management dashboard. |
| AC-RPT-002 | Dashboard KPIs display their reporting period and definitions. |
| AC-RPT-003 | Users can apply reporting period filters. |
| AC-RPT-004 | KPI cards link to corresponding detailed reports where permitted. |
| AC-RPT-005 | Reporting workspace displays only authorized reports. |
| AC-RPT-006 | Data refresh information is visible. |

### 27.2 Operational Reports

| AC ID | Acceptance Criterion |
|---|---|
| AC-RPT-007 | Property inventory reports can be filtered and reviewed. |
| AC-RPT-008 | Customer reports respect privacy permissions. |
| AC-RPT-009 | Enquiry and lead reports distinguish the two record types. |
| AC-RPT-010 | Opportunity reports display approved stages and outcomes. |
| AC-RPT-011 | Agent reports use recorded assignment and activity information. |
| AC-RPT-012 | Follow-up reports identify pending and overdue activities. |
| AC-RPT-013 | Property matching reports use recorded matching activity. |
| AC-RPT-014 | Site visit reports distinguish completed, cancelled and no-show visits. |
| AC-RPT-015 | Negotiation reports distinguish accepted offers from completed transactions. |
| AC-RPT-016 | Transaction reports use recorded transaction outcomes. |
| AC-RPT-017 | Milestone and blocker reports show current operational status. |

### 27.3 Data and Export

| AC ID | Acceptance Criterion |
|---|---|
| AC-RPT-018 | Report filters are consistently applied to summaries and details. |
| AC-RPT-019 | Drill-down records reconcile with summary counts. |
| AC-RPT-020 | Reports avoid duplicate counting from one-to-many relationships. |
| AC-RPT-021 | KPI calculations use approved definitions. |
| AC-RPT-022 | Exported reports respect user permissions. |
| AC-RPT-023 | Exported reports reflect selected filters. |
| AC-RPT-024 | Export actions are auditable. |
| AC-RPT-025 | Missing or unavailable data is distinguishable from zero. |
| AC-RPT-026 | Report errors are communicated clearly. |

## 28. Open Design Decisions

| ID | Decision Area | Current Position |
|---|---|---|
| UXD-146 | Default management dashboard KPIs | Requires business validation |
| UXD-147 | KPI definitions and calculation rules | Requires business validation |
| UXD-148 | Reporting period defaults | Requires business validation |
| UXD-149 | Data refresh frequency | Requires technical validation |
| UXD-150 | Agent performance measurement rules | Requires business validation |
| UXD-151 | Opportunity pipeline value reporting | Requires data model and business validation |
| UXD-152 | Customer report privacy rules | Requires security validation |
| UXD-153 | Export formats | Requires technical validation |
| UXD-154 | Export permissions | Requires governance validation |
| UXD-155 | Large report processing | Requires technical validation |
| UXD-156 | Reporting query strategy | Requires architecture validation |
| UXD-157 | KPI ownership and approval | Requires governance validation |
| UXD-158 | Historical reporting retention | Requires data governance validation |
| UXD-159 | Dashboard role-specific layouts | Requires business validation |
| UXD-160 | Data refresh and stale-data indicators | Requires technical validation |

## 29. Design Validation Checklist

| Validation Area | Status |
|---|---|
| Management dashboard | Pending |
| Reporting workspace | Pending |
| Property inventory report | Pending |
| Customer report | Pending |
| Enquiry and lead report | Pending |
| Opportunity pipeline report | Pending |
| Agent performance report | Pending |
| Follow-up activity report | Pending |
| Property matching report | Pending |
| Site visit report | Pending |
| Negotiation report | Pending |
| Transaction report | Pending |
| Milestone and blocker report | Pending |
| Report drill-down | Pending |
| Export report | Pending |
| KPI definitions | Pending |
| Data refresh strategy | Pending |
| Role-based reporting access | Pending |
| Reporting data consistency | Pending |

## 30. Conclusion

This document defines the proposed screen-level specifications for Management Reporting and Analytics.

It establishes a reporting framework across property inventory, customers, enquiries, leads, opportunities, agent activities, follow-ups, matching, site visits, negotiations and transactions.

The design emphasizes consistent KPI definitions, reliable source data, traceability, privacy and controlled report exports.

The next activity will address Administrative Configuration and User Management screen specifications, covering user administration, role and permission management, reference data, configuration and audit-related administration.

---

**End of Document**
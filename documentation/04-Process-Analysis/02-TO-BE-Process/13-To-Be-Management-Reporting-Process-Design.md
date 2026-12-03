# To-Be Management Reporting Process Design

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-041 |
| Document Name | To-Be Management Reporting Process Design |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 10 December 2026 |
| Document Status | Draft – For Analysis and Validation |
| Process Group | PG-012 – Management Reporting |
| Related Process IDs | PR-045 to PR-048 |
| Related Documents | PC-PA-001, PC-PA-029, PC-PA-033, PC-PA-034, PC-PA-036, PC-PA-038, PC-PA-039, PC-PA-040 |

---

## 1. Purpose

This document defines the proposed future-state Management Reporting process for the PropConnect platform.

The process establishes how operational information generated across the platform is collected, organized, validated, analyzed and presented to authorized users through dashboards, reports and performance indicators.

It aims to provide management with a consistent view of business operations across property inventory, customers, enquiries, leads, agent activities, follow-ups, property matching, site visits, negotiations and transactions.

The process is designed to support:

- Centralized operational reporting.
- Real-time or scheduled visibility, depending on the reporting capability.
- Consistent KPI definitions and calculations.
- Monitoring of operational performance.
- Identification of pending and overdue activities.
- Agent and team performance visibility.
- Business pipeline monitoring.
- Data quality monitoring.
- Management decision-making.
- Historical trend analysis.
- Controlled access to business information.

Management Reporting is an information and decision-support process. It does not replace the operational processes that create and maintain the underlying business records.

## 2. Process Context

### 2.1 Process Overview

PropConnect generates operational data as users perform activities across different process groups.

Management Reporting consumes relevant information from these processes and presents it in a structured manner.

The proposed reporting lifecycle includes:

1. Identify reporting requirements.
2. Identify relevant data sources.
3. Retrieve operational information.
4. Validate data completeness and consistency.
5. Apply approved business definitions and KPI calculations.
6. Generate dashboards and reports.
7. Apply role-based access restrictions.
8. Present information to authorized users.
9. Support analysis and investigation.
10. Record report issues or data discrepancies.
11. Initiate corrective action through the responsible operational process.
12. Review reporting effectiveness and improve report definitions where approved.

### 2.2 Process Group and Process Inventory

| Process Group ID | Process Group | Process ID | Process Name |
|---|---|---|---|
| PG-012 | Management Reporting | PR-045 | Reporting Requirements and KPI Definition |
| PG-012 | Management Reporting | PR-046 | Operational Data Collection and Validation |
| PG-012 | Management Reporting | PR-047 | Dashboard and Report Generation |
| PG-012 | Management Reporting | PR-048 | Performance Review and Reporting Improvement |

### 2.3 Process Triggers

The process may be triggered by:

- An authorized user opening a dashboard.
- A scheduled report generation cycle.
- A management review meeting.
- A request for a specific operational report.
- A KPI monitoring requirement.
- A data quality review.
- A reporting discrepancy.
- A requirement to introduce or revise a report.

### 2.4 Process Outcomes

Expected outcomes include:

- Approved reporting requirements.
- Defined KPI calculations.
- Validated reporting data.
- Generated dashboards and reports.
- Controlled access to management information.
- Identified operational trends.
- Visibility into performance and exceptions.
- Report discrepancy records.
- Corrective actions assigned to responsible process owners.
- Improved reporting definitions and data quality.

---

## 3. To-Be Process Objectives

| Objective ID | Objective | Expected Outcome |
|---|---|---|
| TMR-OBJ-001 | Centralize operational reporting. | Consolidated management information. |
| TMR-OBJ-002 | Standardize KPI definitions. | Consistent performance measurement. |
| TMR-OBJ-003 | Improve data visibility. | Better access to operational information. |
| TMR-OBJ-004 | Support timely reporting. | Reduced dependency on manual report preparation. |
| TMR-OBJ-005 | Monitor enquiry and lead performance. | Improved pipeline visibility. |
| TMR-OBJ-006 | Monitor follow-up activities. | Better visibility into pending and overdue work. |
| TMR-OBJ-007 | Monitor agent activity. | Improved workload and activity oversight. |
| TMR-OBJ-008 | Monitor site visits and negotiations. | Better visibility into customer progression. |
| TMR-OBJ-009 | Monitor transaction performance. | Improved transaction oversight. |
| TMR-OBJ-010 | Improve data quality visibility. | Identification of incomplete or inconsistent records. |
| TMR-OBJ-011 | Support management decision-making. | Better operational decisions. |
| TMR-OBJ-012 | Provide role-appropriate reporting access. | Controlled information visibility. |
| TMR-OBJ-013 | Support historical analysis. | Visibility into operational trends. |
| TMR-OBJ-014 | Improve reporting governance. | Controlled report definitions and changes. |

---

## 4. Scope of the To-Be Process

### 4.1 In Scope

1. Reporting requirement identification.
2. KPI definition and documentation.
3. Reporting data source identification.
4. Data collection from operational modules.
5. Data completeness validation.
6. Data consistency checks.
7. Reporting period selection.
8. KPI calculation.
9. Dashboard generation.
10. Standard operational report generation.
11. Agent and team performance reporting.
12. Property inventory reporting.
13. Enquiry and lead pipeline reporting.
14. Follow-up and activity reporting.
15. Site visit reporting.
16. Negotiation reporting.
17. Transaction reporting.
18. Data quality reporting.
19. Role-based report access.
20. Report filtering and drill-down.
21. Scheduled reporting, where supported.
22. Report discrepancy management.
23. Performance review.
24. Reporting improvement and change control.

### 4.2 Out of Scope

The following capabilities are outside the initial process boundary unless separately approved:

- Advanced predictive analytics.
- Machine learning-based forecasting.
- AI-generated business recommendations.
- External real estate market intelligence integration.
- Third-party financial analytics.
- Automated accounting and financial statements.
- Statutory and tax reporting.
- External marketplace analytics.
- Complex data warehouse implementation.
- Enterprise-wide business intelligence integration.
- Automated financial reconciliation.
- Unrestricted report distribution to external parties.
- Automated performance appraisal or employee evaluation decisions.

The initial solution should prioritize operational dashboards, standard reports, reliable KPI calculations and basic trend analysis.

---

## 5. Reporting User Groups

| User Group ID | User Group | Reporting Needs |
|---|---|---|
| TMR-UG-001 | Business Owner / Sponsor | Overall business performance and operational overview. |
| TMR-UG-002 | Sales Manager | Enquiry, lead, agent, site visit and negotiation performance. |
| TMR-UG-003 | Operations Coordinator | Pending activities, follow-ups, transaction milestones and exceptions. |
| TMR-UG-004 | Real Estate Agent | Assigned enquiries, leads, follow-ups, visits and opportunities. |
| TMR-UG-005 | System Administrator | System usage and selected operational administration reports. |
| TMR-UG-006 | Other Authorized Management User | Reports based on assigned role and access permissions. |

Reporting access must follow the approved role and data visibility policy.

An agent should not automatically receive unrestricted visibility into all agents' customer and transaction records.

---

## 6. Reporting Architecture

### 6.1 Proposed Reporting Flow

The reporting process follows this logical sequence:

**Operational Modules → Data Collection → Data Validation → KPI Calculation → Reporting Layer → Dashboards and Reports → Management Review → Corrective Action**

### 6.2 Operational Data Sources

| Source ID | Process Group | Reporting Information |
|---|---|---|
| TMR-SRC-001 | PG-001 – Property Acquisition and Management | Property inventory, property status and record completeness. |
| TMR-SRC-002 | PG-002 – Property Owner and Seller Management | Owner records and information completeness. |
| TMR-SRC-003 | PG-003 – Customer Management | Customer records and customer data quality. |
| TMR-SRC-004 | PG-004 – Enquiry Management | Enquiry volume, classification, assignment and status. |
| TMR-SRC-005 | PG-005 – Lead and Opportunity Management | Lead qualification and opportunity pipeline. |
| TMR-SRC-006 | PG-006 – Agent Assignment and Coordination | Agent allocation and workload. |
| TMR-SRC-007 | PG-007 – Follow-up Management | Follow-up activities, overdue actions and outcomes. |
| TMR-SRC-008 | PG-008 – Property Search and Matching | Search and matching activity. |
| TMR-SRC-009 | PG-009 – Site Visit Management | Visit schedules, outcomes and cancellations. |
| TMR-SRC-010 | PG-010 – Negotiation Management | Negotiation stages, offers and outcomes. |
| TMR-SRC-011 | PG-011 – Transaction Management | Transaction milestones, statuses and outcomes. |
| TMR-SRC-012 | PG-013 – User and Access Administration | User roles and selected system administration information. |

### 6.3 Reporting Data Principles

- Operational modules remain the primary source of business records.
- Reports must use approved source fields and business definitions.
- KPI calculations must be documented.
- Duplicate counting must be prevented through defined record identifiers.
- Reporting filters must be applied consistently.
- Historical information must be interpreted according to the selected reporting period.
- Incomplete data must be identified rather than silently treated as complete.
- Sensitive information must be restricted according to user permissions.
- Report values must be traceable to their underlying records where appropriate.
- A report must not imply greater data accuracy than the source records support.

---

## 7. Reporting Requirements and KPI Definition

### 7.1 Reporting Requirement Identification

The reporting process begins by identifying the information needed by management and operational users.

Requirements may originate from:

- Business objectives.
- Process performance needs.
- Management review activities.
- Operational monitoring.
- Existing KPI definitions.
- Data quality issues.
- Regulatory or contractual obligations, where applicable and approved.

### 7.2 KPI Definition Structure

Each KPI should have:

| Attribute | Description |
|---|---|
| KPI ID | Unique identifier. |
| KPI Name | Name of the performance measure. |
| Business Purpose | Reason for measuring the KPI. |
| Definition | Meaning of the measure. |
| Numerator | Top part of a ratio-based calculation, where applicable. |
| Denominator | Bottom part of a ratio-based calculation, where applicable. |
| Formula | Approved calculation method. |
| Data Source | Source process and fields. |
| Reporting Frequency | Expected update or review frequency. |
| Owner | Responsible business role. |
| Target | Approved performance target, if established. |
| Baseline | Validated starting measurement, if available. |
| Filters | Relevant reporting dimensions. |
| Limitations | Known data or calculation limitations. |

### 7.3 KPI Governance

- Every KPI must have an approved business definition before being treated as an official performance measure.
- Formula changes must be version-controlled.
- Baselines must be established using validated data.
- Targets must be approved by the appropriate business authority.
- KPI values must be distinguishable from forecasts or estimates.
- Reporting periods and time-zone rules must be consistent.
- Ratios with a zero or unavailable denominator must display an appropriate not-applicable or unavailable result.
- Changes in underlying process definitions must trigger a review of related KPIs.

---

## 8. Proposed Management Dashboards

### 8.1 Executive Overview Dashboard

**Purpose:** Provide an overall view of business operations.

Proposed information:

- Total active properties.
- Total available properties.
- Total customers.
- New enquiries.
- Active leads.
- Active opportunities.
- Scheduled site visits.
- Active negotiations.
- Active transactions.
- Completed transactions.
- Pending follow-ups.
- Overdue activities.

Potential filters:

- Reporting period.
- Transaction type.
- Property location.
- Agent.
- Opportunity status.

### 8.2 Property Inventory Dashboard

**Purpose:** Monitor property inventory and information quality.

Proposed information:

- Total property records.
- Available properties.
- Reserved or under negotiation properties.
- Unavailable properties.
- Properties by type.
- Properties by location.
- Properties by sale or rental category.
- Incomplete property records.
- Properties requiring information review.
- Property record updates.

### 8.3 Enquiry and Lead Dashboard

**Purpose:** Monitor the customer enquiry pipeline.

Proposed information:

- Total enquiries received.
- Enquiries by source.
- Enquiries by category.
- Unassigned enquiries.
- Enquiries by status.
- Qualified leads.
- Unqualified leads.
- Active opportunities.
- Closed opportunities.
- Lost opportunity reasons.
- Enquiry-to-lead conversion.

### 8.4 Follow-up and Activity Dashboard

**Purpose:** Monitor assigned operational activities.

Proposed information:

- Follow-ups due today.
- Upcoming follow-ups.
- Overdue follow-ups.
- Completed follow-ups.
- Rescheduled follow-ups.
- Follow-ups by agent.
- Follow-ups by activity type.
- Pending actions by priority.
- Follow-up completion rate.

### 8.5 Agent Performance Dashboard

**Purpose:** Provide visibility into agent workload and recorded operational activity.

Proposed information:

- Active enquiries assigned.
- Active leads.
- Active opportunities.
- Follow-ups due.
- Follow-ups completed.
- Site visits conducted.
- Negotiations handled.
- Transactions coordinated.
- Overdue activities.
- Workload distribution.

The dashboard should support operational oversight and should not be used as an automatic employee performance appraisal without separately validated policies and contextual interpretation.

### 8.6 Site Visit Dashboard

**Purpose:** Monitor property visit scheduling and outcomes.

Proposed information:

- Total scheduled visits.
- Visits completed.
- Visits cancelled.
- Visits rescheduled.
- Upcoming visits.
- Visits by agent.
- Visits by property.
- Visit outcomes.
- Visits requiring follow-up.

### 8.7 Negotiation Dashboard

**Purpose:** Monitor active negotiation activity.

Proposed information:

- Active negotiations.
- Offers submitted.
- Counteroffers received.
- Negotiations awaiting response.
- Accepted-in-principle negotiations.
- Rejected negotiations.
- Withdrawn offers.
- Expired offers.
- Negotiation outcomes by agent.

### 8.8 Transaction Dashboard

**Purpose:** Monitor transaction coordination and progress.

Proposed information:

- Transactions initiated.
- Active transactions.
- Transactions awaiting documentation.
- Transactions awaiting external action.
- Transactions on hold.
- Overdue milestones.
- Transactions under exception.
- Transactions completed as recorded.
- Transactions cancelled.
- Transactions by agent and transaction type.

### 8.9 Data Quality Dashboard

**Purpose:** Monitor completeness and consistency of business information.

Proposed information:

- Incomplete customer records.
- Incomplete property records.
- Duplicate record candidates.
- Missing enquiry classification.
- Unassigned enquiries.
- Leads without required opportunity information.
- Follow-ups without responsible users.
- Site visits without outcomes.
- Negotiations without recorded outcomes.
- Transactions without required milestone information.

A data quality indicator should identify the relevant record and issue category wherever access permissions allow.

---

## 9. Standard Reports Catalogue

| Report ID | Report Name | Primary User | Reporting Purpose |
|---|---|---|---|
| TMR-RPT-001 | Executive Operations Summary | Business Owner | Overall operational overview. |
| TMR-RPT-002 | Property Inventory Report | Sales Manager | Property availability and inventory. |
| TMR-RPT-003 | Property Data Completeness Report | Operations Coordinator | Property information quality. |
| TMR-RPT-004 | Customer Register Report | Authorized Users | Customer information overview. |
| TMR-RPT-005 | Enquiry Register Report | Sales Manager | Enquiry tracking and status. |
| TMR-RPT-006 | Enquiry Source Analysis | Sales Manager | Enquiry source distribution. |
| TMR-RPT-007 | Enquiry Assignment Report | Sales Manager | Assignment coverage and pending allocation. |
| TMR-RPT-008 | Lead and Opportunity Pipeline Report | Sales Manager | Pipeline status and progression. |
| TMR-RPT-009 | Lost Opportunity Analysis | Sales Manager | Recorded reasons for lost opportunities. |
| TMR-RPT-010 | Agent Workload Report | Sales Manager | Workload distribution. |
| TMR-RPT-011 | Follow-up Due and Overdue Report | Operations Coordinator | Pending and overdue follow-ups. |
| TMR-RPT-012 | Follow-up Completion Report | Sales Manager | Follow-up completion performance. |
| TMR-RPT-013 | Site Visit Schedule Report | Operations Coordinator | Upcoming and scheduled visits. |
| TMR-RPT-014 | Site Visit Outcome Report | Sales Manager | Recorded visit outcomes. |
| TMR-RPT-015 | Negotiation Status Report | Sales Manager | Negotiation pipeline. |
| TMR-RPT-016 | Offer and Counteroffer Report | Authorized Management | Offer progression and outcomes. |
| TMR-RPT-017 | Transaction Status Report | Operations Coordinator | Active transaction overview. |
| TMR-RPT-018 | Transaction Milestone Report | Operations Coordinator | Milestone tracking and delays. |
| TMR-RPT-019 | Transaction Outcome Report | Business Owner | Recorded transaction outcomes. |
| TMR-RPT-020 | Data Quality Exception Report | Operations Coordinator | Data quality monitoring. |
| TMR-RPT-021 | Agent Activity Summary | Sales Manager | Recorded agent activities. |
| TMR-RPT-022 | Operational Exception Report | Business Owner | Outstanding operational issues. |

The report catalogue is a proposed baseline and may be prioritized for implementation according to business value and delivery capacity.

---

## 10. Reporting Filters and Dimensions

Reports should support relevant filters based on the information available and the user's authorization.

| Dimension ID | Filter Dimension | Example Values |
|---|---|---|
| TMR-DIM-001 | Reporting Period | Today, This Week, This Month, Custom Range |
| TMR-DIM-002 | Process Group | Property, Customer, Enquiry, Lead, Transaction |
| TMR-DIM-003 | Agent | Assigned Agent |
| TMR-DIM-004 | Team | Configured Team |
| TMR-DIM-005 | Property Location | Kharadi and other configured locations |
| TMR-DIM-006 | Property Type | Configured Residential Property Types |
| TMR-DIM-007 | Transaction Type | Sale, Rental |
| TMR-DIM-008 | Record Status | Applicable Process Status |
| TMR-DIM-009 | Enquiry Source | Configured Source Categories |
| TMR-DIM-010 | Priority | High, Medium, Low |
| TMR-DIM-011 | Customer Type | Buyer, Tenant, Other Approved Types |
| TMR-DIM-012 | Activity Type | Follow-up, Visit, Coordination Activity |

Filters must not expose records that the requesting user is not authorized to access.

---

## 11. Detailed To-Be Workflow

### 11.1 Stage 1 – Identify Reporting Requirement

The reporting process receives a reporting need from management or an operational user.

The requirement may relate to:

- Business performance.
- Operational activity.
- Process efficiency.
- Pipeline visibility.
- Agent workload.
- Data quality.
- Management review.

The requirement is recorded with its intended audience, purpose and expected reporting frequency.

### 11.2 Stage 2 – Classify Reporting Requirement

The requirement is classified as:

- Executive dashboard.
- Operational dashboard.
- Standard report.
- KPI report.
- Data quality report.
- Ad hoc report.
- Reporting enhancement.

### 11.3 Stage 3 – Define Report and KPI Specifications

The responsible user documents:

- Report name.
- Business purpose.
- Required fields.
- KPI definitions.
- Calculation rules.
- Data sources.
- Reporting filters.
- User access requirements.
- Expected update frequency.

### 11.4 Stage 4 – Validate Reporting Definition

The proposed report or KPI definition is reviewed by the relevant business owner.

The review checks:

- Business relevance.
- Correct terminology.
- Calculation consistency.
- Source data availability.
- Access requirements.
- Reporting frequency.
- Potential interpretation limitations.

Unapproved KPI definitions must not be presented as officially agreed business targets.

### 11.5 Stage 5 – Identify Data Sources

The system or reporting process identifies the required operational data sources.

The sources may include:

- Property records.
- Customer records.
- Enquiry records.
- Lead and opportunity records.
- Agent assignments.
- Follow-up activities.
- Site visit records.
- Negotiation records.
- Transaction records.
- User and role information.

### 11.6 Stage 6 – Retrieve Operational Data

Relevant records are retrieved according to the report definition and selected reporting period.

The retrieval process must apply:

- Approved filters.
- User permissions.
- Defined reporting dates.
- Relevant record statuses.
- Required relationships.
- Applicable historical records.

### 11.7 Stage 7 – Validate Data Quality

The reporting process evaluates the retrieved information for:

- Missing required values.
- Invalid relationships.
- Duplicate candidates.
- Inconsistent statuses.
- Missing timestamps.
- Incorrect classifications.
- Incomplete process outcomes.

Where data quality issues are identified, the report should indicate the relevant limitation or exception.

### 11.8 Stage 8 – Apply KPI Calculations

Approved formulas are applied to the validated dataset.

Calculations must follow the documented KPI definitions and reporting-period rules.

The system should maintain consistent treatment of:

- Numerators and denominators.
- Cancelled records.
- Closed records.
- Duplicate records.
- Incomplete records.
- Not-applicable milestones.
- Records created outside the selected reporting period.

### 11.9 Stage 9 – Generate Dashboard or Report

The report is generated using the approved definition.

The output should display:

- Report title.
- Reporting period.
- Generation or refresh timestamp.
- Applied filters.
- KPI values.
- Summary information.
- Data quality warnings, where applicable.
- Drill-down options, where supported.

### 11.10 Stage 10 – Apply Access Restrictions

Before displaying or distributing the report, the system applies the user's role and record-level access permissions.

Sensitive customer, owner and commercial information must remain protected.

### 11.11 Stage 11 – Present Report

The report is made available to the authorized user.

The user may review:

- Overall results.
- Trends.
- Exceptions.
- Pending activities.
- Performance indicators.
- Relevant record details.

### 11.12 Stage 12 – Analyze Performance

The manager reviews the report and identifies:

- Performance trends.
- Bottlenecks.
- Workload imbalances.
- Follow-up delays.
- Pipeline issues.
- Transaction delays.
- Data quality problems.
- Opportunities for process improvement.

### 11.13 Stage 13 – Initiate Corrective Action

Where an issue requires operational action, the manager assigns it to the appropriate process owner.

Examples:

- Unassigned enquiries are routed to PG-006.
- Overdue follow-ups are addressed through PG-007.
- Incomplete property records are corrected through PG-001.
- Incomplete customer records are addressed through PG-003.
- Missing site visit outcomes are corrected through PG-009.
- Transaction milestone issues are addressed through PG-011.

### 11.14 Stage 14 – Record Reporting Issue

If a report appears incorrect, the user records the issue.

The report issue should include:

- Report ID.
- Reporting period.
- Affected KPI or field.
- Expected result.
- Observed result.
- Relevant record references.
- Issue description.
- Reporter.
- Date reported.

### 11.15 Stage 15 – Investigate and Resolve Reporting Issue

The responsible user reviews whether the issue is caused by:

- Incorrect source data.
- Incorrect KPI definition.
- Incorrect calculation.
- Incorrect filter.
- Missing records.
- Access restrictions.
- Technical processing error.

Corrective action is assigned to the relevant operational or technical owner.

### 11.16 Stage 16 – Review Reporting Effectiveness

Management periodically reviews whether reports continue to meet business needs.

Reports may be:

- Retained.
- Revised.
- Consolidated.
- Replaced.
- Deactivated.

Changes must follow reporting governance and change control.

---

## 12. Reporting Statuses

### 12.1 Report Definition Status

| Status ID | Status | Description |
|---|---|---|
| TMR-STS-001 | Requested | Reporting requirement received. |
| TMR-STS-002 | Under Analysis | Requirement is being analyzed. |
| TMR-STS-003 | Draft | Report definition is being prepared. |
| TMR-STS-004 | Under Review | Definition is awaiting review. |
| TMR-STS-005 | Approved | Definition is approved for implementation or use. |
| TMR-STS-006 | Rejected | Requirement is not accepted. |
| TMR-STS-007 | Active | Report is available for authorized use. |
| TMR-STS-008 | Under Revision | Report definition is being changed. |
| TMR-STS-009 | Retired | Report is no longer active. |

### 12.2 Report Generation Status

| Status ID | Status | Description |
|---|---|---|
| TMR-GEN-001 | Pending | Report generation is awaiting execution. |
| TMR-GEN-002 | Processing | Data is being retrieved and processed. |
| TMR-GEN-003 | Generated | Report has been generated. |
| TMR-GEN-004 | Generated with Warnings | Report generated with identified data limitations. |
| TMR-GEN-005 | Failed | Report generation failed. |
| TMR-GEN-006 | Unavailable | Required data or report definition is unavailable. |

### 12.3 Reporting Issue Status

| Status ID | Status | Description |
|---|---|---|
| TMR-ISS-001 | Reported | Reporting issue has been submitted. |
| TMR-ISS-002 | Under Investigation | Issue is being investigated. |
| TMR-ISS-003 | Source Data Issue | Issue relates to operational data. |
| TMR-ISS-004 | Definition Issue | KPI or report definition requires correction. |
| TMR-ISS-005 | Technical Issue | Issue relates to technical processing. |
| TMR-ISS-006 | Resolved | Corrective action has been completed. |
| TMR-ISS-007 | Closed | Issue has been reviewed and closed. |

---

## 13. Business Rules

| Rule ID | Business Rule | Enforcement |
|---|---|---|
| TMR-BR-001 | Every standard report must have a unique Report ID. | System configuration. |
| TMR-BR-002 | Every KPI must have a documented business definition. | Reporting governance. |
| TMR-BR-003 | Every KPI must identify its source data. | Traceability. |
| TMR-BR-004 | KPI formulas must be consistent across applicable reports. | Calculation governance. |
| TMR-BR-005 | Reporting periods must be explicitly identifiable. | Report metadata. |
| TMR-BR-006 | Reports must display their generation or refresh timestamp. | Report metadata. |
| TMR-BR-007 | Only authorized users may access restricted reports. | Role-based access. |
| TMR-BR-008 | Report filters must respect user permissions. | Access control. |
| TMR-BR-009 | Reports must not expose unnecessary personal information. | Privacy control. |
| TMR-BR-010 | Duplicate business records must not be counted as separate unique entities where the KPI measures unique entities. | Calculation logic. |
| TMR-BR-011 | KPI calculations must use documented inclusion and exclusion criteria. | KPI governance. |
| TMR-BR-012 | A zero denominator must not produce an invalid ratio. | Calculation validation. |
| TMR-BR-013 | Missing data must be distinguished from zero values. | Data quality control. |
| TMR-BR-014 | Incomplete source records must be identifiable where relevant to a report. | Data quality reporting. |
| TMR-BR-015 | Historical reports must use the defined reporting period. | Reporting control. |
| TMR-BR-016 | KPI target values must not be presented as approved unless authorized. | Governance. |
| TMR-BR-017 | Baselines must be established from validated data. | Measurement governance. |
| TMR-BR-018 | Report definitions must be version-controlled. | Change control. |
| TMR-BR-019 | Changes to KPI formulas must be documented. | Auditability. |
| TMR-BR-020 | Operational source records must remain maintained by their owning process. | Data ownership. |
| TMR-BR-021 | Reporting users must not directly alter source records through report views unless a separately authorized workflow exists. | Separation of responsibilities. |
| TMR-BR-022 | Report discrepancies must be traceable to the relevant report and reporting period. | Issue management. |
| TMR-BR-023 | Corrective data updates must be performed through the responsible operational process. | Process governance. |
| TMR-BR-024 | Reports with material data limitations must display an appropriate warning. | Reporting quality. |
| TMR-BR-025 | Scheduled reports must follow approved scheduling and access rules. | Configuration control. |
| TMR-BR-026 | Distribution of reports must be limited to authorized recipients. | Information security. |
| TMR-BR-027 | Agent performance reports must be interpreted in the context of workload and assigned responsibilities. | Management governance. |
| TMR-BR-028 | Transaction reporting must distinguish completed-as-recorded, cancelled and active transactions. | Calculation logic. |
| TMR-BR-029 | A report must not imply that external legal or statutory activities have been verified by PropConnect. | Process boundary. |
| TMR-BR-030 | Retired reports must not be presented as current official reports. | Report lifecycle control. |
| TMR-BR-031 | Data refresh failures must be identifiable. | Technical monitoring. |
| TMR-BR-032 | Reports must use consistent definitions for sale and rental transactions. | Reporting governance. |
| TMR-BR-033 | Report access and material configuration changes must be auditable. | Audit control. |
| TMR-BR-034 | KPI comparisons across periods must account for changes in definitions or scope. | Analytical integrity. |
| TMR-BR-035 | A report must distinguish actual recorded results from forecasts or estimates. | Presentation control. |

---

## 14. Data Requirements

### 14.1 Report Definition Data

| Data ID | Attribute | Description | Requirement |
|---|---|---|---|
| TMR-D-001 | Report ID | Unique report identifier. | Mandatory. |
| TMR-D-002 | Report Name | Report title. | Mandatory. |
| TMR-D-003 | Report Description | Business purpose. | Mandatory. |
| TMR-D-004 | Report Category | Dashboard, standard report, KPI report or other category. | Mandatory. |
| TMR-D-005 | Report Owner | Responsible business owner. | Mandatory. |
| TMR-D-006 | Report Status | Current lifecycle status. | Mandatory. |
| TMR-D-007 | Reporting Frequency | On demand or configured schedule. | Mandatory. |
| TMR-D-008 | Data Sources | Related process groups and source records. | Mandatory. |
| TMR-D-009 | Default Filters | Default reporting filters. | Optional. |
| TMR-D-010 | Access Classification | Access restriction category. | Mandatory. |
| TMR-D-011 | Definition Version | Version of report definition. | Mandatory. |
| TMR-D-012 | Created Date | Report definition creation date. | System-generated. |
| TMR-D-013 | Last Updated Date | Latest definition update date. | System-generated. |
| TMR-D-014 | Approved By | Authorized reviewer. | Conditional. |

### 14.2 KPI Data

| Data ID | Attribute | Description |
|---|---|---|
| TMR-D-015 | KPI ID | Unique KPI identifier. |
| TMR-D-016 | KPI Name | KPI title. |
| TMR-D-017 | KPI Definition | Business meaning. |
| TMR-D-018 | KPI Formula | Approved calculation. |
| TMR-D-019 | Numerator Definition | Numerator criteria. |
| TMR-D-020 | Denominator Definition | Denominator criteria. |
| TMR-D-021 | Source Process | Operational source process. |
| TMR-D-022 | Reporting Period | Measurement period. |
| TMR-D-023 | Baseline Value | Validated baseline. |
| TMR-D-024 | Target Value | Approved target, if applicable. |
| TMR-D-025 | Actual Value | Calculated result. |
| TMR-D-026 | Calculation Timestamp | Date and time calculated. |
| TMR-D-027 | KPI Owner | Responsible role. |
| TMR-D-028 | KPI Version | Definition version. |
| TMR-D-029 | Data Limitation | Relevant calculation or source limitation. |

### 14.3 Report Execution Data

| Data ID | Attribute | Description |
|---|---|---|
| TMR-D-030 | Report Execution ID | Unique generation reference. |
| TMR-D-031 | Report ID | Related report definition. |
| TMR-D-032 | Requested By | User requesting the report. |
| TMR-D-033 | Reporting Period Start | Start of reporting period. |
| TMR-D-034 | Reporting Period End | End of reporting period. |
| TMR-D-035 | Applied Filters | Filters used. |
| TMR-D-036 | Execution Status | Generation status. |
| TMR-D-037 | Generated Date | Generation timestamp. |
| TMR-D-038 | Refresh Timestamp | Latest data refresh timestamp. |
| TMR-D-039 | Warning Details | Data quality or execution warnings. |
| TMR-D-040 | Output Reference | Report output reference, where applicable. |

### 14.4 Reporting Issue Data

| Data ID | Attribute | Description |
|---|---|---|
| TMR-D-041 | Reporting Issue ID | Unique issue reference. |
| TMR-D-042 | Report ID | Related report. |
| TMR-D-043 | KPI ID | Related KPI, where applicable. |
| TMR-D-044 | Reporting Period | Affected period. |
| TMR-D-045 | Issue Category | Data, definition, calculation, access or technical issue. |
| TMR-D-046 | Issue Description | Explanation of the discrepancy. |
| TMR-D-047 | Affected Record Reference | Relevant source record. |
| TMR-D-048 | Reported By | User who reported the issue. |
| TMR-D-049 | Assigned To | Responsible resolver. |
| TMR-D-050 | Issue Status | Current issue status. |
| TMR-D-051 | Resolution Details | Corrective action taken. |
| TMR-D-052 | Resolution Date | Resolution date. |

---

## 15. Decision Gateways

| Decision ID | Decision Point | Evaluation | Possible Outcomes |
|---|---|---|---|
| TMR-DEC-001 | Is the reporting requirement valid? | Review business purpose. | Accept / Reject / Clarify. |
| TMR-DEC-002 | Is the report category identified? | Review intended output. | Classify / Clarify. |
| TMR-DEC-003 | Is the KPI definition complete? | Review formula and data source. | Continue / Return for Revision. |
| TMR-DEC-004 | Is business approval required? | Review governance rules. | Submit for Review / Continue. |
| TMR-DEC-005 | Are required source data records available? | Check source availability. | Continue / Report Limitation. |
| TMR-DEC-006 | Is the retrieved data sufficiently complete? | Apply validation rules. | Continue / Generate with Warning / Stop. |
| TMR-DEC-007 | Are data relationships valid? | Review record references. | Continue / Flag Exception. |
| TMR-DEC-008 | Can the KPI be calculated? | Validate required values and denominator. | Calculate / Mark Unavailable. |
| TMR-DEC-009 | Is the user authorized? | Check role and permissions. | Allow / Deny. |
| TMR-DEC-010 | Is report generation successful? | Review execution result. | Generated / Failed. |
| TMR-DEC-011 | Are data quality warnings present? | Review validation results. | Display Warning / Continue. |
| TMR-DEC-012 | Is the report issue related to source data? | Investigate affected records. | Refer to Source Process / Continue Investigation. |
| TMR-DEC-013 | Is the issue related to KPI definition? | Review calculation specification. | Revise Definition / Continue. |
| TMR-DEC-014 | Is corrective action completed? | Review resolution evidence. | Close / Reopen. |
| TMR-DEC-015 | Does the report remain relevant? | Review business need. | Retain / Revise / Retire. |

---

## 16. Roles and Responsibilities

| Role | Responsibilities |
|---|---|
| Business Owner / Sponsor | Defines management reporting priorities and approves relevant business measures. |
| Sales Manager | Reviews sales pipeline, agent activity and operational performance. |
| Operations Coordinator | Reviews pending activities, exceptions and data quality. |
| Real Estate Agent | Reviews assigned operational information and updates source records through relevant processes. |
| Business Analyst | Documents reporting requirements, KPI definitions and traceability. |
| Project Manager / Delivery Lead | Coordinates reporting delivery and dependencies. |
| Development Team | Implements data retrieval, calculations, dashboards and reports. |
| QA Team | Validates calculations, report behavior, permissions and data consistency. |
| System Administrator | Manages access, configuration and operational support. |

### 16.1 Reporting Ownership Principles

- Operational data remains owned by its originating process.
- KPI definitions require a designated business owner.
- Report definitions require a designated owner.
- Technical implementation does not independently determine business meaning.
- Report consumers are responsible for interpreting information within its stated limitations.
- Corrections to operational data must be made through the relevant operational module.
- Access decisions must follow the approved user and access administration process.

---

## 17. Exception and Alternative Flow Management

| Exception ID | Scenario | Expected Response |
|---|---|---|
| TMR-EX-001 | Reporting requirement is unclear. | Request clarification. |
| TMR-EX-002 | KPI definition is incomplete. | Return for definition improvement. |
| TMR-EX-003 | Required source data is unavailable. | Display limitation or stop generation. |
| TMR-EX-004 | Source records contain missing information. | Flag data quality issue. |
| TMR-EX-005 | Duplicate records affect a KPI. | Apply approved duplicate-handling rule. |
| TMR-EX-006 | Source relationships are inconsistent. | Flag affected records. |
| TMR-EX-007 | KPI denominator is zero. | Display not applicable or unavailable. |
| TMR-EX-008 | KPI formula is outdated. | Refer for definition review. |
| TMR-EX-009 | Data refresh fails. | Record execution failure and notify responsible support role. |
| TMR-EX-010 | Report generation fails. | Record failure and allow authorized retry. |
| TMR-EX-011 | User lacks report access. | Deny access and display appropriate message. |
| TMR-EX-012 | Report contains unauthorized information. | Restrict output and investigate access configuration. |
| TMR-EX-013 | Report value differs from source records. | Initiate discrepancy investigation. |
| TMR-EX-014 | Reporting period is invalid. | Request corrected reporting period. |
| TMR-EX-015 | Report contains incomplete historical data. | Display historical data limitation. |
| TMR-EX-016 | KPI target has not been approved. | Display actual value without an approved target comparison. |
| TMR-EX-017 | User requests a report outside approved scope. | Evaluate through change control. |
| TMR-EX-018 | Scheduled report recipient is unauthorized. | Block distribution and review recipient permissions. |
| TMR-EX-019 | Report definition changes during implementation. | Apply version control and impact analysis. |
| TMR-EX-020 | Operational data owner does not resolve a reported discrepancy. | Escalate through process governance. |
| TMR-EX-021 | Historical report is no longer comparable due to a formula change. | Display definition version and comparison limitation. |
| TMR-EX-022 | Report is no longer required. | Review and retire through governance. |

---

## 18. Functional Capabilities

| Capability ID | Functional Capability | Description |
|---|---|---|
| TMR-FC-001 | Reporting Requirement Management | Record reporting needs. |
| TMR-FC-002 | Report Catalogue | Maintain standard report definitions. |
| TMR-FC-003 | KPI Definition Management | Maintain KPI definitions and formulas. |
| TMR-FC-004 | Data Source Mapping | Identify source processes and records. |
| TMR-FC-005 | Operational Data Retrieval | Retrieve relevant operational information. |
| TMR-FC-006 | Data Completeness Validation | Identify missing required information. |
| TMR-FC-007 | Data Consistency Validation | Identify inconsistent record relationships and values. |
| TMR-FC-008 | Duplicate Handling | Apply approved duplicate-handling rules. |
| TMR-FC-009 | KPI Calculation | Calculate approved measures. |
| TMR-FC-010 | Executive Dashboard | Present overall business information. |
| TMR-FC-011 | Operational Dashboards | Present process-specific information. |
| TMR-FC-012 | Standard Report Generation | Generate approved reports. |
| TMR-FC-013 | Reporting Filters | Filter information by approved dimensions. |
| TMR-FC-014 | Report Drill-Down | Navigate from summaries to authorized source records. |
| TMR-FC-015 | Reporting Period Selection | Select reporting periods. |
| TMR-FC-016 | Report Refresh | Refresh data according to configured capability. |
| TMR-FC-017 | Scheduled Report Generation | Generate reports on approved schedules where supported. |
| TMR-FC-018 | Role-Based Report Access | Apply user permissions. |
| TMR-FC-019 | Data Quality Dashboard | Present data quality indicators. |
| TMR-FC-020 | Reporting Issue Management | Record and track report discrepancies. |
| TMR-FC-021 | Reporting History | Maintain report execution information. |
| TMR-FC-022 | KPI Trend Analysis | Present historical performance trends. |
| TMR-FC-023 | Report Definition Versioning | Maintain report definition history. |
| TMR-FC-024 | Reporting Export | Support approved output formats, subject to security controls. |
| TMR-FC-025 | Audit and Access Monitoring | Maintain reporting configuration and access history. |

---

## 19. Process Controls

| Control ID | Control | Purpose |
|---|---|---|
| TMR-CTRL-001 | Report definition control | Ensure report purpose and fields are documented. |
| TMR-CTRL-002 | KPI definition control | Maintain consistent business meaning. |
| TMR-CTRL-003 | Formula validation | Prevent calculation inconsistencies. |
| TMR-CTRL-004 | Source mapping control | Preserve source traceability. |
| TMR-CTRL-005 | Data completeness control | Identify missing values. |
| TMR-CTRL-006 | Data consistency control | Identify invalid relationships. |
| TMR-CTRL-007 | Duplicate handling control | Prevent incorrect unique counts. |
| TMR-CTRL-008 | Reporting period control | Ensure consistent period boundaries. |
| TMR-CTRL-009 | Refresh timestamp control | Show when information was refreshed. |
| TMR-CTRL-010 | KPI target approval control | Prevent unapproved target presentation. |
| TMR-CTRL-011 | Role-based access control | Restrict information visibility. |
| TMR-CTRL-012 | Sensitive data protection | Protect personal and commercial information. |
| TMR-CTRL-013 | Report generation monitoring | Identify failures. |
| TMR-CTRL-014 | Data limitation warning | Communicate incomplete or unreliable source data. |
| TMR-CTRL-015 | Report version control | Maintain definition history. |
| TMR-CTRL-016 | Calculation audit control | Preserve KPI calculation traceability. |
| TMR-CTRL-017 | Report distribution control | Restrict report recipients. |
| TMR-CTRL-018 | Issue resolution control | Track discrepancies through resolution. |
| TMR-CTRL-019 | Operational data ownership control | Route corrections to the responsible process. |
| TMR-CTRL-020 | Historical comparison control | Identify KPI definition changes. |
| TMR-CTRL-021 | Report retirement control | Prevent outdated reports being treated as current. |
| TMR-CTRL-022 | Export security control | Protect exported information. |

---

## 20. Key Performance Indicators

The following KPIs are proposed for monitoring the Management Reporting process itself.

| KPI ID | KPI | Measurement Approach |
|---|---|---|
| TMR-KPI-001 | Report Generation Success Rate | Successfully generated reports ÷ total report generation attempts × 100. |
| TMR-KPI-002 | Report Generation Failure Rate | Failed report executions ÷ total report generation attempts × 100. |
| TMR-KPI-003 | Reporting Data Completeness Rate | Complete required reporting records ÷ total applicable reporting records × 100. |
| TMR-KPI-004 | KPI Calculation Accuracy | Correctly validated KPI calculations ÷ total KPI calculations tested × 100. |
| TMR-KPI-005 | Report Availability Rate | Successful report availability periods ÷ total expected availability periods × 100. |
| TMR-KPI-006 | Reporting Issue Resolution Time | Average time between issue reporting and resolution. |
| TMR-KPI-007 | Reporting Issue Closure Rate | Reporting issues closed ÷ total reporting issues recorded during the period × 100. |
| TMR-KPI-008 | Scheduled Report Completion Rate | Scheduled reports generated successfully ÷ total scheduled reports due × 100. |
| TMR-KPI-009 | Active Report Usage | Number of active reports accessed during the selected period. |
| TMR-KPI-010 | Data Quality Exception Rate | Records with identified data quality exceptions ÷ records evaluated × 100. |

### KPI Governance

- Measurement baselines are to be established after sufficient operational data becomes available.
- Targets must be approved by the appropriate business owner.
- Calculation accuracy must be assessed against validated test cases or reconciled source data.
- Report usage should be interpreted in context and should not automatically be treated as evidence of business value.
- KPI definitions must be reviewed whenever their underlying source processes change.

---

## 21. AS-IS to To-Be Improvement Mapping

| AS-IS Observation / Potential Issue | To-Be Improvement | Expected Benefit |
|---|---|---|
| Reports may require information from multiple sources. | Centralized reporting layer. | Reduced manual consolidation. |
| KPI calculations may differ between reports. | Standardized KPI definitions. | Consistent performance measurement. |
| Management may lack a consolidated operational view. | Executive dashboard. | Better business visibility. |
| Pending activities may be difficult to monitor. | Operational dashboards and exception reports. | Improved monitoring. |
| Agent workload may be difficult to compare. | Agent workload reporting. | Better allocation oversight. |
| Historical performance may be difficult to analyze. | Reporting-period filters and trend views. | Improved analysis. |
| Data quality issues may remain unnoticed. | Data quality dashboard. | Better information reliability. |
| Report access may be uncontrolled. | Role-based report permissions. | Improved information security. |
| Reporting discrepancies may be difficult to resolve. | Reporting issue management. | Better accountability. |
| Report definitions may change without traceability. | Report versioning and governance. | Consistent reporting. |

---

## 22. User Experience Considerations

### 22.1 Dashboard Landing Page

The landing page should provide an overview appropriate to the user's role.

It should display:

- Relevant operational summaries.
- Key KPI cards.
- Pending actions.
- Exceptions.
- Recently accessed reports.
- Reporting period and refresh timestamp.

### 22.2 KPI Presentation

Each KPI should display:

- KPI name.
- Current value.
- Reporting period.
- Unit or percentage.
- Approved target, if available.
- Comparison period, if applicable.
- Data limitation indicator.
- Link to definition or explanation.

### 22.3 Report Filtering

Users should be able to apply authorized filters without losing the underlying KPI definition.

The interface should make selected filters visible.

### 22.4 Drill-Down

Where supported, users should be able to navigate from a summary value to the relevant underlying records.

Drill-down must respect record-level access restrictions.

### 22.5 Data Quality Warnings

The interface should clearly distinguish:

- No records found.
- Zero measured value.
- Missing data.
- Incomplete records.
- Data refresh failure.
- KPI not applicable.
- Calculation unavailable.

### 22.6 Report Issue Submission

Authorized users should be able to submit a reporting issue with the relevant report and record references.

---

## 23. Non-Functional Considerations

| Category | Requirement Consideration |
|---|---|
| Performance | Dashboards and standard reports should load within agreed performance thresholds. |
| Security | Reporting access must follow role-based permissions. |
| Privacy | Personal and commercial information must be protected. |
| Accuracy | KPI calculations must follow approved definitions. |
| Reliability | Reporting should handle source data and processing failures appropriately. |
| Availability | Reports should be available according to agreed service expectations. |
| Scalability | Reporting should support increasing operational data volumes. |
| Usability | Information should be easy to interpret and navigate. |
| Auditability | Report definitions, calculations and material changes should be traceable. |
| Maintainability | KPI definitions and report configurations should be maintainable. |
| Compatibility | Dashboards should support approved browsers and devices. |
| Data Retention | Historical information should follow approved retention policies. |

Specific performance thresholds, refresh intervals and availability targets require technical and business validation.

---

## 24. Dependencies

| Dependency ID | Dependency | Related Process / Area |
|---|---|---|
| TMR-DEP-001 | Property records must be maintained. | PG-001 |
| TMR-DEP-002 | Owner and seller records must be maintained. | PG-002 |
| TMR-DEP-003 | Customer records must be maintained. | PG-003 |
| TMR-DEP-004 | Enquiry records must be maintained. | PG-004 |
| TMR-DEP-005 | Lead and opportunity records must be maintained. | PG-005 |
| TMR-DEP-006 | Agent assignment information must be available. | PG-006 |
| TMR-DEP-007 | Follow-up records must be maintained. | PG-007 |
| TMR-DEP-008 | Property search and matching information must be available. | PG-008 |
| TMR-DEP-009 | Site visit outcomes must be recorded. | PG-009 |
| TMR-DEP-010 | Negotiation outcomes must be recorded. | PG-010 |
| TMR-DEP-011 | Transaction milestones and outcomes must be maintained. | PG-011 |
| TMR-DEP-012 | User roles and access permissions must be configured. | PG-013 |
| TMR-DEP-013 | KPI definitions must be validated. | Business Governance |
| TMR-DEP-014 | Report ownership must be established. | Business Governance |
| TMR-DEP-015 | Reporting periods and date rules must be defined. | Solution Design |
| TMR-DEP-016 | Data retrieval and calculation capabilities must be designed. | Solution Design |
| TMR-DEP-017 | Report refresh frequency must be agreed. | Business and Technical Governance |
| TMR-DEP-018 | Data retention requirements must be established. | Data Governance |

---

## 25. Assumptions

| Assumption ID | Assumption | Validation Requirement |
|---|---|---|
| TMR-ASM-001 | Management requires visibility across major operational process groups. | Confirm reporting needs. |
| TMR-ASM-002 | Operational records are maintained in PropConnect. | Confirm solution architecture. |
| TMR-ASM-003 | The platform will provide an executive overview dashboard. | Confirm priority. |
| TMR-ASM-004 | Different roles require different reporting views. | Confirm access model. |
| TMR-ASM-005 | KPI definitions will be documented and maintained. | Confirm KPI governance. |
| TMR-ASM-006 | Standard reports will be available in the initial release. | Confirm release scope. |
| TMR-ASM-007 | Reporting will use operational data rather than independent manual copies wherever feasible. | Confirm technical design. |
| TMR-ASM-008 | Some reports may require scheduled generation. | Confirm frequency and implementation priority. |
| TMR-ASM-009 | Historical reporting will depend on available and retained source data. | Confirm retention and migration needs. |
| TMR-ASM-010 | Management will review reports and initiate corrective action. | Confirm governance arrangements. |
| TMR-ASM-011 | KPI targets and baselines are not yet established. | Validate after data availability. |
| TMR-ASM-012 | Advanced predictive analytics is not required for the initial release. | Confirm scope. |

---

## 26. Constraints

| Constraint ID | Constraint | Impact |
|---|---|---|
| TMR-CON-001 | Reporting accuracy depends on operational data quality. | Incomplete source data can affect KPI reliability. |
| TMR-CON-002 | KPI targets are not yet approved. | Target-based performance comparison is limited. |
| TMR-CON-003 | Historical baseline data availability is unknown. | Trend analysis may initially be limited. |
| TMR-CON-004 | Advanced BI capabilities are outside initial scope. | Initial reports should remain operationally focused. |
| TMR-CON-005 | Report refresh intervals are not yet defined. | Data freshness expectations require validation. |
| TMR-CON-006 | Role and record-level access policies require final definition. | Report access design remains dependent on PG-013. |
| TMR-CON-007 | External data sources are not included in the initial reporting model. | Market-wide comparisons are not supported initially. |
| TMR-CON-008 | Technical performance thresholds are not yet established. | Report performance requires solution validation. |
| TMR-CON-009 | Data retention and historical archiving policies remain to be defined. | Long-term trend availability may be affected. |

---

## 27. Open Questions for Business Validation

| Question ID | Open Question | Area |
|---|---|---|
| TMR-OQ-001 | Which dashboards are mandatory for the initial release? | Dashboard Scope |
| TMR-OQ-002 | Which KPIs are most important to management? | KPI Prioritization |
| TMR-OQ-003 | Who owns each business KPI definition? | Governance |
| TMR-OQ-004 | Who approves KPI formula changes? | Governance |
| TMR-OQ-005 | What reporting frequency is required for each dashboard? | Reporting Frequency |
| TMR-OQ-006 | Should the executive dashboard refresh automatically? | Technical Design |
| TMR-OQ-007 | What historical reporting periods are required? | Historical Reporting |
| TMR-OQ-008 | What date and time-zone rules should apply? | Data Governance |
| TMR-OQ-009 | Which agent performance measures are appropriate? | Agent Reporting |
| TMR-OQ-010 | Should agents view only their own operational records? | Access Control |
| TMR-OQ-011 | Which reports should be available to the operations coordinator? | Role-Based Reporting |
| TMR-OQ-012 | Should scheduled reports be distributed by email in a future release? | Integration |
| TMR-OQ-013 | Which export formats are required? | Reporting Output |
| TMR-OQ-014 | What is the expected report generation time? | Performance |
| TMR-OQ-015 | Should users be able to create custom reports? | Scope |
| TMR-OQ-016 | What level of drill-down is required? | User Experience |
| TMR-OQ-017 | How should incomplete records be treated in each KPI? | KPI Governance |
| TMR-OQ-018 | What constitutes a duplicate customer or property record for reporting? | Data Quality |
| TMR-OQ-019 | Which data quality issues require management escalation? | Governance |
| TMR-OQ-020 | What are the approved KPI baselines and targets? | Performance Management |
| TMR-OQ-021 | What report retention period is required? | Data Retention |
| TMR-OQ-022 | Who can approve report retirement? | Report Governance |
| TMR-OQ-023 | Are any external business reports required? | Future Scope |
| TMR-OQ-024 | What operational review cadence should management follow? | Governance |
| TMR-OQ-025 | Should reporting include financial revenue or commission measures? | Financial Reporting |
| TMR-OQ-026 | What restrictions apply to exporting sensitive customer and transaction information? | Security |

---

## 28. Traceability

| Related Reference | Relationship |
|---|---|
| PC-PI-002 | Addresses potential limitations in operational visibility and reporting. |
| PC-PI-003 | Supports business objectives relating to reporting and management oversight. |
| PC-PI-005 | Aligns with the defined reporting and analytics scope. |
| PC-BAP-001 | Follows the Business Analysis approach. |
| PC-BAP-005 | Applies requirements traceability and change management. |
| PC-PA-001 | Aligns with PG-012 and process IDs PR-045 to PR-048. |
| PC-PA-025 | Uses AS-IS Management Reporting as the current-state reference. |
| PC-PA-029 | Follows To-Be business process design principles. |
| PC-PA-033 | Uses enquiry information. |
| PC-PA-034 | Uses lead and opportunity information. |
| PC-PA-036 | Uses follow-up and activity information. |
| PC-PA-038 | Uses site visit information. |
| PC-PA-039 | Uses negotiation and offer information. |
| PC-PA-040 | Uses transaction and milestone information. |

---

## 29. Entry and Exit Criteria

### 29.1 Reporting Requirement Entry Criteria

The process may begin when:

- A reporting requirement has been identified.
- The intended user group is known or can be established.
- The business purpose is documented.
- Relevant operational information can be identified.

### 29.2 Reporting Definition Exit Criteria

The definition is ready for implementation when:

- Report purpose is documented.
- Required fields are identified.
- Source processes are mapped.
- KPI formulas are defined where applicable.
- Filters are identified.
- Access requirements are established.
- Review requirements are satisfied.

### 29.3 Data Preparation Exit Criteria

Data preparation is complete when:

- Relevant records are retrieved.
- Reporting period is applied.
- Required validation checks are completed.
- Data limitations are identified.
- Calculation inputs are available or flagged.

### 29.4 Report Generation Exit Criteria

Report generation is complete when:

- Approved calculations are applied.
- Report output is generated or failure is recorded.
- Reporting period and refresh timestamp are visible.
- Applicable warnings are displayed.
- Access restrictions are enforced.

### 29.5 Reporting Review Exit Criteria

A reporting review is complete when:

- Relevant results have been reviewed.
- Significant exceptions are identified.
- Corrective actions are assigned where required.
- Reporting discrepancies are recorded.
- Further analysis needs are documented.

### 29.6 Reporting Improvement Exit Criteria

A reporting improvement is complete when:

- Change requirement is documented.
- Impact is assessed.
- Relevant approval is obtained.
- Report or KPI definition is updated.
- Version history is maintained.
- Revised output is validated.

---

## 30. Expected Business Benefits

The proposed Management Reporting process is expected to support:

1. Centralized operational visibility.
2. Reduced dependency on manual report consolidation.
3. Standardized KPI calculations.
4. Improved monitoring of enquiries and leads.
5. Better visibility into agent workload.
6. Improved follow-up and site visit monitoring.
7. Better negotiation and transaction oversight.
8. Earlier identification of operational exceptions.
9. Improved data quality awareness.
10. More controlled access to management information.
11. Better historical analysis.
12. Improved management decision-making.
13. Greater accountability for operational performance.
14. A structured foundation for future analytics capabilities.

Benefits will be evaluated after implementation using validated operational data and approved measurement criteria.

---

## 31. Validation and Approval

### 31.1 Validation Checklist

| Validation Area | Validation Status |
|---|---|
| Reporting process boundaries | Proposed – Pending validation |
| Management reporting requirements | Pending business validation |
| Executive dashboard scope | Proposed – Pending validation |
| Operational dashboard scope | Proposed – Pending validation |
| Standard report catalogue | Proposed – Pending prioritization |
| KPI definitions | Pending business validation |
| KPI calculation rules | Pending business validation |
| Reporting data sources | Proposed – Pending solution validation |
| Data quality checks | Proposed – Pending validation |
| Historical reporting requirements | Pending business validation |
| Reporting frequency | Pending business validation |
| User access requirements | Pending PG-013 alignment |
| Export and distribution rules | Pending validation |
| Report issue management | Proposed – Pending validation |
| Reporting performance thresholds | Pending technical validation |
| Retention requirements | Pending data governance validation |

### 31.2 Review and Approval

| Role | Name | Status | Date |
|---|---|---|---|
| Business Analyst | Rushikesh Gaikwad | Prepared | 10 December 2026 |
| Business Owner / Sponsor | To be confirmed | Pending Review | TBD |
| Sales Manager | To be confirmed | Pending Review | TBD |
| Operations Coordinator | To be confirmed | Pending Review | TBD |
| Project Manager / Delivery Lead | To be confirmed | Pending Review | TBD |

---

## 32. Conclusion

The proposed To-Be Management Reporting process establishes a structured framework for converting operational information across PropConnect into consistent and useful management reports.

It introduces reporting requirement management, KPI governance, data collection and validation, dashboard generation, report access control, performance review and reporting issue management.

The process connects the operational capabilities of PropConnect and provides management with a consolidated view of business activity without replacing the responsibility of individual operational processes for maintaining accurate source information.

It also creates a foundation for future reporting enhancements while keeping the initial reporting scope focused on operational dashboards, standard reports, reliable KPI calculations and basic trend analysis.

This document will serve as the future-state business reference for detailed reporting requirements, report specifications, user stories, acceptance criteria, data design and solution implementation.

**Next Process Design:** To-Be User and Access Administration Process Design (PG-013).
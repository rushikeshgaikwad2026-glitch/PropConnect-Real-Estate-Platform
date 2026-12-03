# PG-012 – Management Reporting Gap Analysis

| Document Attribute | Details |
|---|---|
| Document ID | PC-PA-069 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Process Group | PG-012 – Management Reporting |
| Process IDs | PR-045 to PR-048 |
| Document Type | Process Gap Analysis |
| Version | 1.0 |
| Created Date | 07 January 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Status | Draft – For Analysis and Validation |
| Review Status | Pending Review |
| Approval Status | Pending Approval |

---

## 1. Purpose

The purpose of this document is to identify and assess gaps between the documented reference process for Management Reporting and the proposed future-state reporting process for PropConnect.

The assessment focuses on the information management requires to monitor operational activities, understand business performance, identify exceptions and support informed decisions.

It evaluates reporting data, KPI definitions, dashboard capabilities, report generation, access control, data quality, historical information and reporting governance.

The findings will provide input to business requirements, functional requirements, data modelling, dashboard design and reporting solution development.

## 2. Objectives

The objectives are to:

1. Compare the AS-IS Management Reporting process with the proposed To-Be process.
2. Identify gaps in reporting data availability and consistency.
3. Assess the need for standardized KPI definitions and calculation rules.
4. Identify operational dashboard and management reporting requirements.
5. Evaluate reporting dimensions, filters and drill-down capabilities.
6. Assess data completeness, accuracy and timeliness requirements.
7. Identify gaps in historical reporting and trend analysis.
8. Evaluate reporting access and information security requirements.
9. Identify report governance and ownership requirements.
10. Define validation questions and closure criteria for candidate gaps.

## 3. Scope

### 3.1 In Scope

This assessment covers:

- Management reporting process.
- Operational dashboards.
- Management dashboards.
- Property inventory reporting.
- Customer and enquiry reporting.
- Lead and opportunity reporting.
- Agent activity and workload reporting.
- Follow-up performance reporting.
- Property search and matching reporting.
- Site visit reporting.
- Negotiation reporting.
- Transaction progress and outcome reporting.
- KPI definitions and calculation rules.
- Reporting data sources.
- Data completeness and accuracy.
- Reporting filters and dimensions.
- Historical reporting and trend analysis.
- Report access and permissions.
- Report generation and export requirements.
- Reporting governance and ownership.

### 3.2 Out of Scope

The following are outside the scope of this process assessment:

- Full enterprise financial accounting.
- Statutory financial reporting.
- Tax calculation and filing.
- Banking and payment reconciliation.
- Property valuation certification.
- External market intelligence subscriptions.
- Advanced predictive analytics.
- AI-based forecasting and recommendations.
- Third-party marketplace analytics integration.
- Data warehouse implementation as a committed initial-release deliverable.

These may be considered separately if business needs and implementation priorities justify them.

## 4. Reference Documents

| Reference | Document | Purpose |
|---|---|---|
| PC-PA-025 | AS-IS Management Reporting Process Analysis | Current-state reference model |
| PC-PA-026 | AS-IS Management Reporting BPMN | Current-state process diagram |
| PC-PA-041 | To-Be Management Reporting Process Design | Future-state process design |
| PC-PA-054 | To-Be Management Reporting BPMN | Future-state process diagram |
| PC-PA-056 | Gap Analysis Framework and Assessment Methodology | Gap assessment standards |
| PC-PA-057 | Consolidated Gap Register | Central gap tracking |
| PC-PA-058 | PG-001 Property Acquisition and Management Gap Analysis | Property data dependencies |
| PC-PA-059 | PG-002 Property Owner and Seller Management Gap Analysis | Owner information dependencies |
| PC-PA-060 | PG-003 Customer Management Gap Analysis | Customer data dependencies |
| PC-PA-061 | PG-004 Enquiry Management Gap Analysis | Enquiry reporting dependencies |
| PC-PA-062 | PG-005 Lead and Opportunity Management Gap Analysis | Pipeline reporting dependencies |
| PC-PA-063 | PG-006 Agent Assignment and Coordination Gap Analysis | Agent workload dependencies |
| PC-PA-064 | PG-007 Follow-up Management Gap Analysis | Follow-up performance dependencies |
| PC-PA-065 | PG-008 Property Search and Matching Gap Analysis | Search and matching reporting dependencies |
| PC-PA-066 | PG-009 Site Visit Management Gap Analysis | Site visit reporting dependencies |
| PC-PA-067 | PG-010 Negotiation Management Gap Analysis | Negotiation reporting dependencies |
| PC-PA-068 | PG-011 Transaction Management Gap Analysis | Transaction reporting dependencies |
| PC-PA-042 | To-Be User and Access Administration Process Design | Reporting access control |

## 5. Process Overview

### 5.1 Process Group

**PG-012 – Management Reporting**

Management Reporting provides structured information about business operations and performance using data captured across the PropConnect platform.

The process should help authorized users monitor operational activities, review business outcomes and identify areas requiring attention.

### 5.2 Process Inventory

| Process ID | Process Name | Assessment Focus |
|---|---|---|
| PR-045 | Reporting Data Collection and Preparation | Identification and preparation of reporting information |
| PR-046 | Dashboard and Report Generation | Generation of operational and management reports |
| PR-047 | Performance Monitoring and Analysis | KPI monitoring and business performance analysis |
| PR-048 | Reporting Distribution and Governance | Access, distribution and reporting control |

### 5.3 Process Trigger

Reporting activities may be initiated by:

- A user opening an operational dashboard.
- A manager requesting a specific report.
- A scheduled reporting cycle.
- A management review.
- An operational exception requiring investigation.
- A requirement to review business performance over a selected period.

### 5.4 Expected Process Outcome

The proposed process should provide:

- Reliable operational dashboards.
- Consistent management reports.
- Standardized KPI calculations.
- Visibility into business process performance.
- Historical and trend information.
- Exception and overdue activity reporting.
- Role-appropriate information access.
- Traceable reporting definitions and ownership.

## 6. Assessment Methodology

The assessment follows the methodology defined in PC-PA-056.

The steps include:

1. Review the AS-IS reporting process.
2. Review the To-Be reporting process.
3. Identify reporting sources and information dependencies.
4. Compare existing reference capabilities with proposed future-state capabilities.
5. Identify candidate reporting and data gaps.
6. Assess potential business impact.
7. Identify root-cause hypotheses.
8. Establish preliminary priorities.
9. Define improvement opportunities.
10. Identify validation questions and closure criteria.

### 6.1 Gap Categories

| Category | Description |
|---|---|
| Process | Reporting activities and governance |
| People and Responsibility | Report ownership and accountability |
| Technology and Automation | Dashboard and report-generation capabilities |
| Data and Information | Data availability, quality and definitions |
| Control and Governance | KPI governance and access controls |
| Reporting and Performance | KPI measurement and analysis |
| Integration and Dependency | Cross-process reporting data |
| Customer Experience | Visibility into customer-related operational outcomes |

### 6.2 Priority Definitions

| Priority | Meaning |
|---|---|
| P1 – Critical | A gap that may prevent essential management visibility or create significant control concerns |
| P2 – High | A gap with significant impact on operational monitoring or management decisions |
| P3 – Medium | A gap affecting reporting efficiency, consistency or analytical depth |
| P4 – Low | A limited improvement opportunity |

Priorities are preliminary and require validation.

## 7. AS-IS and To-Be Comparison

### 7.1 Reporting Data Collection

**AS-IS Reference**

The reference process requires information from multiple business activities. The consistency and availability of reporting information require assessment.

**To-Be Reference**

The future-state design proposes centralized reporting using structured operational records across PG-001 to PG-013.

**Identified Difference**

A standardized reporting data model and consistent source definitions are required.

### 7.2 KPI Definition and Calculation

**AS-IS Reference**

Performance measures may require consistent definitions, calculation methods and reporting periods.

**To-Be Reference**

The future-state design introduces a standardized KPI framework with defined measures and calculation rules.

**Identified Difference**

KPI definitions, formulas, measurement frequency and ownership need formal governance.

### 7.3 Operational Dashboards

**AS-IS Reference**

The reference model includes operational reporting needs, but role-specific dashboard requirements require further definition.

**To-Be Reference**

The future-state design proposes dashboards for different internal user groups.

**Identified Difference**

Dashboard information needs to be organized according to user responsibilities and decision-making requirements.

### 7.4 Management Reports

**AS-IS Reference**

Management reporting may require consolidation of information from different operational areas.

**To-Be Reference**

The proposed design includes structured management reports with filters, dimensions and standardized definitions.

**Identified Difference**

A consistent report catalogue and report specification are required.

### 7.5 Historical Reporting

**AS-IS Reference**

Historical analysis depends on the availability of retained records and reliable date information.

**To-Be Reference**

The proposed design supports reporting across selected periods and comparison of historical results.

**Identified Difference**

Historical data retention and time-based reporting rules need to be defined.

### 7.6 Data Quality and Completeness

**AS-IS Reference**

Reporting reliability depends on the quality of source records.

**To-Be Reference**

The future-state design incorporates data completeness checks and clear reporting definitions.

**Identified Difference**

A reporting data-quality framework is required to identify incomplete, inconsistent or unavailable information.

### 7.7 Report Access and Security

**AS-IS Reference**

Different users may require access to different levels of business information.

**To-Be Reference**

The proposed process integrates reporting permissions with PG-013 User and Access Administration.

**Identified Difference**

Report visibility and data-level access rules need to be formally defined.

### 7.8 Reporting Distribution

**AS-IS Reference**

Management reports may be requested or shared through different channels.

**To-Be Reference**

The future-state design proposes controlled report access and defined distribution mechanisms.

**Identified Difference**

Report ownership, scheduling, distribution and access governance need standardization.

## 8. Identified Candidate Gap Register

| Gap ID | Gap Title | Category | Priority |
|---|---|---|---|
| GAP-123 | Standardized Reporting Data Source and Integration Management | Data / Integration | P2 |
| GAP-124 | Centralized KPI Definition and Calculation Governance | Reporting / Control | P2 |
| GAP-125 | Role-Based Operational Dashboard Management | Technology / Reporting | P2 |
| GAP-126 | Standardized Management Report Catalogue and Specifications | Reporting / Process | P2 |
| GAP-127 | Consistent Reporting Dimensions, Filters and Drill-Down | Reporting / Technology | P2 |
| GAP-128 | Reporting Data Completeness and Accuracy Monitoring | Data / Control | P2 |
| GAP-129 | Historical Data Retention and Trend Analysis | Data / Reporting | P3 |
| GAP-130 | Real-Time or Timely Operational Reporting Visibility | Technology / Reporting | P2 |
| GAP-131 | Exception, Overdue Activity and Performance Alert Reporting | Reporting / Control | P2 |
| GAP-132 | Controlled Report Access and Data-Level Visibility | Security / Governance | P2 |
| GAP-133 | Standardized Report Scheduling, Distribution and Export | Process / Technology | P3 |
| GAP-134 | Reporting Ownership, Definition and Change Governance | Governance / Control | P2 |
| GAP-135 | Data Reconciliation and Reporting Consistency Controls | Data / Control | P2 |
| GAP-136 | Management Performance Analysis and Decision Support | Reporting / Performance | P2 |

**Total candidate gaps: 14**

### 8.1 Preliminary Priority Distribution

| Priority | Count |
|---|---:|
| P1 – Critical | 0 |
| P2 – High | 12 |
| P3 – Medium | 2 |
| P4 – Low | 0 |

The priority distribution is provisional and should be reviewed with the business owner and relevant reporting users.

## 9. Detailed Gap Analysis

### GAP-123 – Standardized Reporting Data Source and Integration Management

**Category:** Data / Integration  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

Management reporting requires consistent information from all relevant operational process groups.

**AS-IS Consideration**

Reporting information may originate from property, customer, enquiry, lead, agent, follow-up, site visit, negotiation and transaction activities.

**To-Be Expectation**

The future-state design uses structured records from relevant process groups as reporting sources.

**Business Impact**

- Inconsistent reporting information.
- Difficulty consolidating operational data.
- Missing information across reports.
- Reduced confidence in management dashboards.

**Possible Root Cause Hypotheses**

- Inconsistent source data structures.
- Missing data relationship definitions.
- Different terminology across process groups.
- Limited integration between operational records.

**Recommended Improvement**

Define the reporting source catalogue and map each report measure to its authoritative source.

**Closure Criteria**

- Reporting data sources are documented.
- Source ownership is defined.
- Required relationships are established.
- Data refresh and availability expectations are documented.
- Source-to-report traceability is maintained.

### GAP-124 – Centralized KPI Definition and Calculation Governance

**Category:** Reporting / Control  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

KPIs require standardized definitions, formulas, measurement periods and interpretation rules.

**AS-IS Consideration**

Different users may interpret the same performance measure differently unless a common definition exists.

**To-Be Expectation**

The future-state design introduces a standardized KPI catalogue.

**Business Impact**

- Inconsistent performance interpretation.
- Misleading comparisons.
- Conflicting management reports.
- Difficulty measuring business objectives.

**Possible Root Cause Hypotheses**

- Missing KPI ownership.
- Undefined calculation rules.
- Inconsistent reporting periods.
- No controlled KPI definition repository.

**Recommended Improvement**

Establish a KPI catalogue containing:

- KPI identifier and name.
- Business purpose.
- Definition.
- Formula.
- Numerator and denominator.
- Source data.
- Measurement frequency.
- Owner.
- Inclusion and exclusion rules.
- Baseline and target status.

**Closure Criteria**

- KPI definitions are documented.
- Calculation rules are approved.
- Data sources are mapped.
- KPI owners are identified.
- Baselines and targets are explicitly marked as pending until approved.

### GAP-125 – Role-Based Operational Dashboard Management

**Category:** Technology / Reporting  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

Different internal user roles require different dashboard information according to their operational responsibilities.

**AS-IS Consideration**

A single reporting view may not adequately support the information needs of agents, managers and administrators.

**To-Be Expectation**

The future-state design provides role-appropriate dashboards.

**Business Impact**

- Excessive information for some users.
- Missing operational information for others.
- Reduced dashboard usability.
- Potential exposure of irrelevant or restricted information.

**Possible Root Cause Hypotheses**

- No documented dashboard audience model.
- Missing role-specific reporting requirements.
- Inconsistent access expectations.

**Recommended Improvement**

Define dashboard profiles for relevant internal roles.

Potential dashboard audiences include:

- Business Owner / Sponsor.
- Sales Manager.
- Real Estate Agent.
- Operations Coordinator.
- System Administrator.

**Closure Criteria**

- Dashboard audiences are identified.
- Role-specific information needs are documented.
- Dashboard components are mapped to user responsibilities.
- Access permissions are defined.
- Users can identify actionable information relevant to their role.

### GAP-126 – Standardized Management Report Catalogue and Specifications

**Category:** Reporting / Process  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

A structured report catalogue is required to define the reports available to management and operational users.

**AS-IS Consideration**

Report requirements may vary by business function and management need.

**To-Be Expectation**

The future-state design includes a standardized report catalogue.

**Business Impact**

- Duplicate reports.
- Missing reports.
- Inconsistent report definitions.
- Difficulty maintaining reporting requirements.

**Possible Root Cause Hypotheses**

- No centralized report inventory.
- Undefined report ownership.
- Inconsistent report specifications.

**Recommended Improvement**

Create a report catalogue with report IDs, business purpose, audience, source data, filters, frequency and ownership.

**Closure Criteria**

- Required reports are inventoried.
- Each report has a defined purpose.
- Report owners are identified.
- Report specifications are documented.
- Duplicate or overlapping reports are reviewed.

### GAP-127 – Consistent Reporting Dimensions, Filters and Drill-Down

**Category:** Reporting / Technology  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

Reports require consistent dimensions and filtering options to support useful analysis.

**AS-IS Consideration**

Users may need to review information by date, agent, transaction type, property category, status or other business dimensions.

**To-Be Expectation**

The future-state design supports standardized reporting dimensions and filters.

**Business Impact**

- Limited analytical flexibility.
- Difficulty investigating performance.
- Inconsistent report comparisons.
- Increased manual report preparation.

**Possible Root Cause Hypotheses**

- Missing reporting dimension definitions.
- Inconsistent data classifications.
- Limited drill-down capability.

**Recommended Improvement**

Define common reporting dimensions and their permitted values.

Potential dimensions include:

- Reporting period.
- Process group.
- Agent.
- Customer type.
- Enquiry source.
- Enquiry status.
- Lead status.
- Opportunity stage.
- Property type.
- Transaction type.
- Site visit status.
- Negotiation status.
- Transaction status.

**Closure Criteria**

- Common dimensions are documented.
- Filter behaviour is defined.
- Drill-down requirements are identified.
- Dimension values are standardized.
- Role-based data restrictions are maintained.

### GAP-128 – Reporting Data Completeness and Accuracy Monitoring

**Category:** Data / Control  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

Management reports require reliable source data and visibility into incomplete or inconsistent records.

**AS-IS Consideration**

Incomplete source records can affect the accuracy of reports and performance measures.

**To-Be Expectation**

The proposed design includes data completeness and quality controls.

**Business Impact**

- Inaccurate KPI results.
- Misleading dashboards.
- Reduced confidence in reporting.
- Difficulty identifying missing information.

**Possible Root Cause Hypotheses**

- Missing mandatory data validation.
- Inconsistent record updates.
- Undefined data quality ownership.
- Inadequate reporting checks.

**Recommended Improvement**

Define reporting data-quality indicators and exception reports.

Potential checks include:

- Missing mandatory fields.
- Invalid status values.
- Missing owner or agent references.
- Missing dates.
- Inconsistent transaction relationships.
- Duplicate records affecting counts.

**Closure Criteria**

- Data-quality rules are documented.
- Data completeness indicators are defined.
- Exceptions can be identified.
- Data correction responsibility is established.
- Reports communicate data limitations where relevant.

### GAP-129 – Historical Data Retention and Trend Analysis

**Category:** Data / Reporting  
**Priority:** P3 – Medium  
**Status:** Candidate – Pending Validation

**Gap Description**

Management requires appropriate historical information to compare business activity across reporting periods.

**AS-IS Consideration**

Historical analysis depends on whether previous status changes and activity records are retained.

**To-Be Expectation**

The future-state design supports time-based reporting and historical comparisons.

**Business Impact**

- Limited trend analysis.
- Difficulty comparing reporting periods.
- Loss of context when records change.
- Reduced understanding of historical performance.

**Possible Root Cause Hypotheses**

- Insufficient historical data retention.
- Overwriting previous status values.
- Missing timestamp definitions.
- Undefined retention policy.

**Recommended Improvement**

Define historical data requirements, event timestamps and retention rules.

**Closure Criteria**

- Historical reporting requirements are documented.
- Relevant status changes are retained.
- Reporting periods are defined.
- Retention and archival requirements are approved.
- Historical measures can be interpreted consistently.

### GAP-130 – Real-Time or Timely Operational Reporting Visibility

**Category:** Technology / Reporting  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

Operational users require timely visibility into changing business information.

**AS-IS Consideration**

Reporting usefulness depends on how frequently source information is updated and made available.

**To-Be Expectation**

The proposed design supports timely dashboard updates based on the agreed system refresh approach.

**Business Impact**

- Decisions based on outdated information.
- Delayed identification of operational issues.
- Inconsistent understanding of current workloads.
- Reduced operational responsiveness.

**Possible Root Cause Hypotheses**

- Undefined data refresh frequency.
- Delayed source-record updates.
- Lack of reporting refresh indicators.

**Recommended Improvement**

Define reporting freshness requirements for each dashboard and report.

Distinguish between:

- Live or near-real-time operational views.
- Periodically refreshed reports.
- Historical reports.
- Manually generated reports.

**Closure Criteria**

- Refresh expectations are documented.
- Data freshness is visible where necessary.
- Update responsibilities are defined.
- Performance expectations are established.
- Refresh behaviour is tested.

### GAP-131 – Exception, Overdue Activity and Performance Alert Reporting

**Category:** Reporting / Control  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

Management requires visibility into exceptions and activities requiring attention.

**AS-IS Consideration**

Overdue follow-ups, unassigned enquiries, delayed transactions and incomplete operational records may require management intervention.

**To-Be Expectation**

The future-state design includes exception-oriented reporting and dashboard indicators.

**Business Impact**

- Important issues may remain unnoticed.
- Management intervention may be delayed.
- Operational bottlenecks may persist.
- Service quality may be affected.

**Possible Root Cause Hypotheses**

- Reporting focuses on totals rather than exceptions.
- No standardized exception categories.
- Missing overdue and escalation definitions.

**Recommended Improvement**

Define exception reports and alert conditions for relevant operational processes.

Potential exception categories include:

- Unassigned enquiries.
- Overdue follow-ups.
- Unassigned or overloaded agents.
- Incomplete property records.
- Unresolved site visit coordination.
- Stalled negotiations.
- Delayed transaction milestones.
- Incomplete closure information.

**Closure Criteria**

- Exception categories are approved.
- Trigger conditions are documented.
- Responsible roles are identified.
- Exceptions can be monitored.
- Escalation links are established.

### GAP-132 – Controlled Report Access and Data-Level Visibility

**Category:** Security / Governance  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

Reporting information must be accessible only to authorized users according to their responsibilities and permissions.

**AS-IS Consideration**

Different roles may require different levels of visibility into customers, properties, agents and transaction information.

**To-Be Expectation**

The proposed reporting process integrates with role-based and record-level access controls.

**Business Impact**

- Unauthorized information disclosure.
- Exposure of confidential business information.
- Inconsistent access to management reports.
- Privacy and governance concerns.

**Possible Root Cause Hypotheses**

- Undefined reporting permissions.
- Inconsistent role-based access.
- Missing record-level visibility rules.

**Recommended Improvement**

Define report-level and data-level access requirements in coordination with PG-013.

**Closure Criteria**

- Report permissions are documented.
- Role-based access is defined.
- Record-level restrictions are applied where required.
- Unauthorized access is prevented.
- Access behaviour is tested.

### GAP-133 – Standardized Report Scheduling, Distribution and Export

**Category:** Process / Technology  
**Priority:** P3 – Medium  
**Status:** Candidate – Pending Validation

**Gap Description**

Report generation, scheduling, distribution and export requirements need standardization.

**AS-IS Consideration**

Users may require reports at different frequencies and in different formats.

**To-Be Expectation**

The proposed process provides controlled report generation and distribution capabilities.

**Business Impact**

- Repeated manual report preparation.
- Inconsistent distribution.
- Delayed access to management information.
- Increased administrative effort.

**Possible Root Cause Hypotheses**

- Undefined reporting schedules.
- Missing distribution responsibilities.
- No standard export requirements.

**Recommended Improvement**

Define report frequency, authorized recipients, export formats and distribution controls.

**Closure Criteria**

- Report scheduling requirements are documented.
- Distribution responsibilities are assigned.
- Export formats are approved.
- Sensitive information is protected.
- Report generation is tested.

### GAP-134 – Reporting Ownership, Definition and Change Governance

**Category:** Governance / Control  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

Reporting definitions, KPI calculations and report changes require clear ownership and governance.

**AS-IS Consideration**

Different users may request changes to reports or interpret measures differently.

**To-Be Expectation**

The future-state design establishes reporting ownership and controlled definition management.

**Business Impact**

- Conflicting KPI definitions.
- Uncontrolled report changes.
- Inconsistent management interpretation.
- Reduced trust in reporting outputs.

**Possible Root Cause Hypotheses**

- No assigned report owners.
- Missing change-control process.
- Undefined KPI approval responsibility.

**Recommended Improvement**

Establish reporting governance with:

- KPI owner.
- Report owner.
- Data source owner.
- Definition approval.
- Change request process.
- Version history.
- Review frequency.

**Closure Criteria**

- Reporting ownership is documented.
- KPI definition approval responsibilities are established.
- Changes are traceable.
- Report versions are controlled.
- Governance responsibilities are approved.

### GAP-135 – Data Reconciliation and Reporting Consistency Controls

**Category:** Data / Control  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

Related reports should use consistent data definitions and calculation rules to avoid conflicting results.

**AS-IS Consideration**

Reports generated from different sources or using different filters may produce inconsistent figures.

**To-Be Expectation**

The proposed reporting process uses common definitions and reconciliation checks.

**Business Impact**

- Conflicting dashboard figures.
- Incorrect management conclusions.
- Reduced reporting confidence.
- Additional manual investigation.

**Possible Root Cause Hypotheses**

- Different calculation logic across reports.
- Duplicate counting.
- Inconsistent date or status filters.
- Unclear source-of-truth definitions.

**Recommended Improvement**

Define common calculation rules, reporting cut-off dates and reconciliation checks.

**Closure Criteria**

- Common metrics use consistent formulas.
- Source-of-truth definitions are established.
- Duplicate counting rules are documented.
- Reconciliation checks are defined.
- Differences can be investigated and explained.

### GAP-136 – Management Performance Analysis and Decision Support

**Category:** Reporting / Performance  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

Management reporting should support interpretation of business performance rather than only displaying operational totals.

**AS-IS Consideration**

Management may need to understand trends, bottlenecks, performance variations and areas requiring intervention.

**To-Be Expectation**

The future-state design supports KPI monitoring and structured performance analysis.

**Business Impact**

- Limited understanding of operational trends.
- Difficulty identifying improvement opportunities.
- Decisions based only on isolated totals.
- Reduced ability to evaluate business objectives.

**Possible Root Cause Hypotheses**

- Limited KPI analysis.
- Missing trend comparisons.
- Undefined management review requirements.
- Lack of links between objectives and reporting measures.

**Recommended Improvement**

Map business objectives to approved KPIs and define management review views.

**Closure Criteria**

- Business objectives are linked to KPIs.
- Reporting interpretation rules are documented.
- Trend and comparison requirements are defined.
- Management review needs are established.
- Estimates and forecasts are distinguished from actual recorded results.

## 10. Root Cause Analysis

The following root causes are hypotheses requiring validation.

| Root Cause ID | Potential Root Cause | Related Gaps |
|---|---|---|
| PG012-RCA-001 | Reporting data sources may lack consistent definitions and relationships | GAP-123 |
| PG012-RCA-002 | KPI definitions and calculation rules may not be governed centrally | GAP-124 |
| PG012-RCA-003 | Dashboard requirements may not be mapped to user roles | GAP-125 |
| PG012-RCA-004 | Report inventory and specifications may not be standardized | GAP-126 |
| PG012-RCA-005 | Reporting dimensions and filters may lack common definitions | GAP-127 |
| PG012-RCA-006 | Data quality controls may be insufficiently defined | GAP-128, GAP-135 |
| PG012-RCA-007 | Historical information and refresh requirements may not be established | GAP-129, GAP-130 |
| PG012-RCA-008 | Exception monitoring may not be incorporated consistently into reporting | GAP-131 |
| PG012-RCA-009 | Reporting permissions may not be sufficiently defined | GAP-132 |
| PG012-RCA-010 | Report distribution and scheduling responsibilities may be unclear | GAP-133 |
| PG012-RCA-011 | Reporting ownership and change governance may be insufficiently defined | GAP-134 |
| PG012-RCA-012 | Management reporting may not fully support objective-linked performance analysis | GAP-136 |

## 11. Business Impact Assessment

| Impact Area | Potential Impact | Related Gaps |
|---|---|---|
| Management Visibility | Limited understanding of business performance | GAP-124, GAP-125, GAP-136 |
| Operational Efficiency | Repeated manual report preparation | GAP-126, GAP-133 |
| Data Quality | Inconsistent or incomplete reporting data | GAP-123, GAP-128, GAP-135 |
| Decision-Making | Decisions based on incomplete information | GAP-127, GAP-136 |
| Exception Management | Delayed identification of operational issues | GAP-130, GAP-131 |
| Governance | Inconsistent KPI and report definitions | GAP-124, GAP-134 |
| Information Security | Unauthorized access to sensitive reports | GAP-132 |
| Performance Monitoring | Difficulty measuring business outcomes | GAP-124, GAP-136 |
| Historical Analysis | Limited trend and period comparisons | GAP-129 |
| Reporting Reliability | Conflicting values across reports | GAP-135 |

## 12. Recommended Improvement Roadmap

| Improvement ID | Improvement Area | Related Gaps | Recommended Action |
|---|---|---|---|
| PG012-IMP-001 | Reporting Data Architecture | GAP-123 | Define reporting sources and data relationships |
| PG012-IMP-002 | KPI Governance | GAP-124 | Establish a standardized KPI catalogue |
| PG012-IMP-003 | Role-Based Dashboards | GAP-125 | Define dashboard audiences and content |
| PG012-IMP-004 | Report Catalogue | GAP-126 | Create a report inventory and specifications |
| PG012-IMP-005 | Reporting Dimensions | GAP-127 | Standardize filters and drill-down requirements |
| PG012-IMP-006 | Data Quality | GAP-128 | Establish data-quality checks and indicators |
| PG012-IMP-007 | Historical Reporting | GAP-129 | Define retention and trend analysis requirements |
| PG012-IMP-008 | Reporting Freshness | GAP-130 | Define refresh expectations |
| PG012-IMP-009 | Exception Reporting | GAP-131 | Establish exception and overdue activity views |
| PG012-IMP-010 | Reporting Security | GAP-132 | Integrate reporting permissions with PG-013 |
| PG012-IMP-011 | Report Distribution | GAP-133 | Define scheduling, export and distribution rules |
| PG012-IMP-012 | Reporting Governance | GAP-134 | Assign report and KPI ownership |
| PG012-IMP-013 | Reconciliation Controls | GAP-135 | Standardize calculations and reconciliation |
| PG012-IMP-014 | Management Analysis | GAP-136 | Connect KPIs with business objectives |

### 12.1 Suggested Implementation Sequence

**Foundation**

- Reporting data source catalogue.
- KPI definitions.
- Report catalogue.
- Reporting dimensions.
- Role-based access rules.

**Operational Reporting**

- Role-based dashboards.
- Operational and management reports.
- Exception reporting.
- Data-quality indicators.
- Reporting refresh controls.

**Advanced Reporting Governance**

- Historical trends.
- Reconciliation controls.
- Report scheduling and distribution.
- Management performance analysis.

Advanced predictive analytics and AI-based forecasting should remain outside the initial release unless separately approved.

## 13. Cross-Process Dependencies

Management Reporting depends on information generated by the other process groups.

| Process Group | Reporting Dependency | Related Gaps |
|---|---|---|
| PG-001 Property Acquisition and Management | Property inventory, status, availability and record quality | GAP-123, GAP-128 |
| PG-002 Property Owner and Seller Management | Owner records and property relationships | GAP-123, GAP-127 |
| PG-003 Customer Management | Customer profiles, classifications and history | GAP-123, GAP-128 |
| PG-004 Enquiry Management | Enquiry volume, source, status and outcomes | GAP-123, GAP-124 |
| PG-005 Lead and Opportunity Management | Qualification, opportunity pipeline and outcomes | GAP-123, GAP-124, GAP-136 |
| PG-006 Agent Assignment and Coordination | Agent workload and assignment information | GAP-125, GAP-131 |
| PG-007 Follow-up Management | Follow-up completion, overdue activities and outcomes | GAP-124, GAP-131 |
| PG-008 Property Search and Matching | Search activity and matching outcomes | GAP-123, GAP-127 |
| PG-009 Site Visit Management | Visit schedules, status and outcomes | GAP-123, GAP-124 |
| PG-010 Negotiation Management | Negotiation stages and outcomes | GAP-123, GAP-124 |
| PG-011 Transaction Management | Transaction milestones, delays and outcomes | GAP-123, GAP-131, GAP-136 |
| PG-013 User and Access Administration | User roles, reporting permissions and access history | GAP-125, GAP-132 |

### 13.1 Critical Reporting Dependencies

1. Source process groups must maintain consistent records.
2. Reporting measures must use approved source definitions.
3. Each KPI must have a defined calculation method.
4. Reports must apply consistent date and status filters.
5. Historical reporting must preserve relevant timestamps and status changes.
6. Reporting permissions must align with user access rules.
7. Incomplete source information should be identifiable.
8. Management reports must distinguish actual results from estimates and forecasts.

## 14. Requirement Implications

| Requirement Area | Expected Requirement Implication | Related Gaps |
|---|---|---|
| Reporting Data Sources | System should use defined operational data sources | GAP-123 |
| KPI Management | System should support standardized KPI definitions and calculations | GAP-124 |
| Dashboards | System should provide role-appropriate dashboards | GAP-125 |
| Report Catalogue | System should support defined report specifications | GAP-126 |
| Filters and Dimensions | System should provide standardized reporting filters | GAP-127 |
| Data Quality | System should identify incomplete or inconsistent reporting information | GAP-128 |
| Historical Reporting | System should support approved historical analysis | GAP-129 |
| Data Freshness | System should communicate report refresh status where required | GAP-130 |
| Exception Reporting | System should identify operational exceptions | GAP-131 |
| Report Access | System should enforce reporting permissions | GAP-132 |
| Report Distribution | System should support approved report generation and export | GAP-133 |
| Reporting Governance | System should maintain controlled KPI and report definitions | GAP-134 |
| Reconciliation | System should use consistent calculations across reports | GAP-135 |
| Performance Analysis | System should support objective-linked performance review | GAP-136 |

Formal FR identifiers will be assigned during requirements analysis.

## 15. KPI and Measurement Governance Considerations

The project already has preliminary KPI definitions in PC-PI-003.

These include:

- Property Record Completeness Rate.
- Property Information Retrieval Time.
- Customer Record Completeness Rate.
- Duplicate Customer Record Rate.
- Enquiry Assignment Rate.
- Enquiry Status Recording Rate.
- Follow-up Completion Rate.
- Overdue Follow-up Rate.
- Agent Assignment Coverage.
- Pending Task Visibility Rate.
- Site Visit Outcome Recording Rate.
- Opportunity Status Completeness Rate.
- Transaction Outcome Recording Rate.
- Report Preparation Time.
- Manual Activity Processing Time.

### 15.1 KPI Governance Requirements

Each KPI should have:

| Attribute | Description |
|---|---|
| KPI ID | Unique identifier |
| KPI Name | Standard business name |
| Business Objective | Related objective |
| Definition | What the KPI measures |
| Formula | Calculation method |
| Numerator | Top component where applicable |
| Denominator | Bottom component where applicable |
| Data Source | Authoritative source |
| Reporting Frequency | Daily, weekly, monthly or other approved frequency |
| KPI Owner | Responsible business role |
| Baseline | Approved reference measurement |
| Target | Approved expected result |
| Interpretation | Meaning and limitations |

### 15.2 Baseline and Target Controls

No baseline or target values should be inserted without an approved measurement method and supporting business information.

The reporting solution should distinguish:

- Baseline not yet established.
- Target not yet approved.
- Actual result recorded.
- Forecast or estimate.
- Not applicable.
- Insufficient data.

A blank or unavailable KPI must not be interpreted automatically as zero performance.

## 16. Data and Information Requirements

| Data Group | Example Attributes |
|---|---|
| Report Definition | Report ID, name, purpose, owner |
| KPI Definition | KPI ID, name, formula, source |
| Reporting Period | Start date, end date, period type |
| Source Information | Process group, source record, source date |
| Business Dimensions | Agent, property type, customer type, status |
| KPI Results | Actual value, unit, calculation timestamp |
| Historical Information | Previous status, change timestamp |
| Data Quality | Completeness status, validation result |
| Dashboard Configuration | Audience, widgets, filters |
| Access Information | User role, permission, data visibility |
| Report Generation | Generated date, generated by, format |
| Distribution | Recipient, schedule, delivery status |
| Governance | Owner, approval status, version |
| Reconciliation | Source total, report total, difference |

## 17. Validation Questions

### 17.1 Reporting Data and Sources

- PG012-OQ-001: Which operational data sources are required for the initial release?
- PG012-OQ-002: Which record should be considered the authoritative source for each reporting measure?
- PG012-OQ-003: Which source attributes must be mandatory for reporting?
- PG012-OQ-004: How should incomplete or unavailable reporting information be represented?
- PG012-OQ-005: Are there any external data sources required?

### 17.2 KPI Definitions

- PG012-OQ-006: Which KPIs are mandatory for the initial release?
- PG012-OQ-007: Who approves KPI definitions and calculation formulas?
- PG012-OQ-008: What reporting frequency is required for each KPI?
- PG012-OQ-009: Who is responsible for establishing baselines?
- PG012-OQ-010: Who approves KPI targets?
- PG012-OQ-011: How should a KPI be displayed when insufficient data exists?

### 17.3 Dashboards and Reports

- PG012-OQ-012: Which dashboard views are required for the business owner?
- PG012-OQ-013: Which operational indicators are required by the sales manager?
- PG012-OQ-014: Which information should be available to individual agents?
- PG012-OQ-015: Which reports are required by the operations coordinator?
- PG012-OQ-016: Which report catalogue items are mandatory?
- PG012-OQ-017: Which filters and drill-down dimensions are required?

### 17.4 Data Quality and Historical Reporting

- PG012-OQ-018: Which data-quality indicators should be monitored?
- PG012-OQ-019: How should duplicate records affect reporting totals?
- PG012-OQ-020: How long should historical information be retained?
- PG012-OQ-021: Which status changes should be retained for historical analysis?
- PG012-OQ-022: What reporting refresh frequency is required?

### 17.5 Access and Distribution

- PG012-OQ-023: Which roles can view organization-wide reports?
- PG012-OQ-024: Should agents see only their assigned records and performance?
- PG012-OQ-025: Which reports can be exported?
- PG012-OQ-026: Are scheduled reports required?
- PG012-OQ-027: Which users may distribute reports?
- PG012-OQ-028: Should exported reports include confidentiality indicators?

### 17.6 Governance and Analysis

- PG012-OQ-029: Who owns the report catalogue?
- PG012-OQ-030: How should KPI definition changes be approved?
- PG012-OQ-031: What reconciliation checks are required?
- PG012-OQ-032: Which performance comparisons should management review?
- PG012-OQ-033: Should reports distinguish actual, estimated and forecast results?
- PG012-OQ-034: How frequently should dashboard and report requirements be reviewed?

## 18. Assumptions

| Assumption ID | Description | Status |
|---|---|---|
| PG012-ASM-001 | Management Reporting will use information captured across the PropConnect process groups | Proposed |
| PG012-ASM-002 | Initial reporting will focus on internal operational and management users | Working Assumption |
| PG012-ASM-003 | KPIs will use standardized definitions and approved calculation rules | Proposed |
| PG012-ASM-004 | KPI baselines and targets will be established through business validation | To Be Confirmed |
| PG012-ASM-005 | Historical reporting will depend on available and retained source data | Working Assumption |
| PG012-ASM-006 | Dashboard visibility will follow role-based access rules | Proposed |
| PG012-ASM-007 | Advanced predictive analytics are not required for the initial release | Scope Assumption |
| PG012-ASM-008 | Reporting results will depend on the quality of source records | Working Assumption |

## 19. Constraints

| Constraint ID | Description |
|---|---|
| PG012-CON-001 | Reporting accuracy depends on source data completeness and consistency |
| PG012-CON-002 | Initial reporting scope is focused on internal business operations |
| PG012-CON-003 | No unapproved KPI baseline or target should be represented as established |
| PG012-CON-004 | Advanced predictive analytics are outside the initial scope |
| PG012-CON-005 | Report access must comply with role-based permissions |
| PG012-CON-006 | Historical reporting depends on available timestamps and retained records |
| PG012-CON-007 | External data integration is not assumed for the initial release |

## 20. Risks

| Risk ID | Risk Description | Potential Impact | Proposed Mitigation |
|---|---|---|---|
| PG012-RSK-001 | Incomplete source records affect report accuracy | Misleading management information | Establish source data-quality checks |
| PG012-RSK-002 | Different KPI definitions produce conflicting results | Inconsistent performance interpretation | Maintain a governed KPI catalogue |
| PG012-RSK-003 | Dashboard information does not meet user needs | Low adoption | Validate dashboard requirements by role |
| PG012-RSK-004 | Historical status information is not retained | Limited trend analysis | Define history and retention requirements |
| PG012-RSK-005 | Reporting data is outdated | Delayed decisions | Define refresh expectations |
| PG012-RSK-006 | Unauthorized users access sensitive reports | Confidentiality risk | Integrate reporting with PG-013 |
| PG012-RSK-007 | Different reports produce inconsistent totals | Reduced reporting confidence | Establish reconciliation controls |
| PG012-RSK-008 | Unapproved KPI targets are presented as commitments | Misleading performance evaluation | Require business approval of targets |

## 21. Gap Validation and Closure Approach

Each candidate gap should be reviewed with the relevant stakeholders and reporting users.

Validation should confirm:

1. Whether the reporting capability is required.
2. Whether the proposed To-Be process addresses the need.
3. Whether the reporting source is available.
4. Whether KPI definitions and formulas are appropriate.
5. Whether the report audience and permissions are clear.
6. Whether the improvement is required in the initial release.
7. Whether dependencies on other process groups are addressed.
8. Whether the proposed priority reflects business value and risk.

### 21.1 Gap Status

| Status | Meaning |
|---|---|
| Candidate | Identified through process comparison |
| Pending Validation | Awaiting business review |
| Validated | Confirmed by the appropriate reviewer |
| Accepted | Accepted for solution planning |
| Deferred | Recognized but planned for a later phase |
| Rejected | Determined not to be a valid gap |
| Closed | Addressed and closure criteria satisfied |

All GAP-123 to GAP-136 records currently remain candidate gaps pending validation.

## 22. Consolidated Findings

The PG-012 assessment identifies 14 candidate gaps covering reporting data sources, KPI governance, dashboards, report catalogues, filters, data quality, historical analysis, operational freshness, exception monitoring, access control, report distribution and management performance analysis.

The key improvement themes are:

1. Establishing reliable reporting sources across the business process groups.
2. Standardizing KPI definitions and calculation methods.
3. Providing dashboards suited to different internal user roles.
4. Establishing a controlled report catalogue.
5. Improving reporting data quality and consistency.
6. Supporting timely operational monitoring and exception visibility.
7. Maintaining appropriate historical information.
8. Enforcing reporting access permissions.
9. Strengthening reporting ownership and governance.
10. Connecting management reports to approved business objectives.

These capabilities should improve the consistency, usability and reliability of management information.

## 23. Traceability Summary

| Business Objective | Related Gap Areas |
|---|---|
| OBJ-001 – Centralize Property Information | GAP-123, GAP-128 |
| OBJ-002 – Improve Customer Information Management | GAP-123, GAP-128 |
| OBJ-003 – Improve Enquiry and Lead Tracking | GAP-123, GAP-124, GAP-136 |
| OBJ-004 – Improve Follow-up Management | GAP-124, GAP-131 |
| OBJ-005 – Improve Agent Coordination | GAP-125, GAP-131 |
| OBJ-006 – Standardize Site Visit Coordination | GAP-123, GAP-124 |
| OBJ-007 – Improve Negotiation and Transaction Tracking | GAP-123, GAP-124, GAP-131 |
| OBJ-008 – Improve Management Reporting | GAP-123 to GAP-136 |
| OBJ-009 – Reduce Manual Operational Effort | GAP-126, GAP-127, GAP-130, GAP-133 |

## 24. Consolidated Gap Register Update

The following records should be added to PC-PA-057.

| Gap ID | Process Group | Gap Title | Priority | Status |
|---|---|---|---|---|
| GAP-123 | PG-012 | Standardized Reporting Data Source and Integration Management | P2 | Candidate |
| GAP-124 | PG-012 | Centralized KPI Definition and Calculation Governance | P2 | Candidate |
| GAP-125 | PG-012 | Role-Based Operational Dashboard Management | P2 | Candidate |
| GAP-126 | PG-012 | Standardized Management Report Catalogue and Specifications | P2 | Candidate |
| GAP-127 | PG-012 | Consistent Reporting Dimensions, Filters and Drill-Down | P2 | Candidate |
| GAP-128 | PG-012 | Reporting Data Completeness and Accuracy Monitoring | P2 | Candidate |
| GAP-129 | PG-012 | Historical Data Retention and Trend Analysis | P3 | Candidate |
| GAP-130 | PG-012 | Real-Time or Timely Operational Reporting Visibility | P2 | Candidate |
| GAP-131 | PG-012 | Exception, Overdue Activity and Performance Alert Reporting | P2 | Candidate |
| GAP-132 | PG-012 | Controlled Report Access and Data-Level Visibility | P2 | Candidate |
| GAP-133 | PG-012 | Standardized Report Scheduling, Distribution and Export | P3 | Candidate |
| GAP-134 | PG-012 | Reporting Ownership, Definition and Change Governance | P2 | Candidate |
| GAP-135 | PG-012 | Data Reconciliation and Reporting Consistency Controls | P2 | Candidate |
| GAP-136 | PG-012 | Management Performance Analysis and Decision Support | P2 | Candidate |

### 24.1 Process Coverage Update

| Process Group | Assessment Document | Coverage Status |
|---|---|---|
| PG-012 – Management Reporting | PC-PA-069 | Assessment Prepared – Validation Pending |

The master register should be updated with these records while preserving all existing gap IDs and process assessments.

## 25. Review and Approval

| Review Role | Responsibility | Status |
|---|---|---|
| Business Analyst | Prepare and maintain gap assessment | Prepared |
| Business Owner / Sponsor | Validate reporting priorities and business value | Pending |
| Sales Manager / Process Owner | Review operational reporting requirements | Pending |
| Operations Representative | Review operational data and report needs | Pending |
| Project Manager / Delivery Lead | Review delivery and implementation implications | Pending |

### Document Approval

| Approval Attribute | Details |
|---|---|
| Document ID | PC-PA-069 |
| Version | 1.0 |
| Approval Status | Pending Approval |
| Approved By | To Be Confirmed |
| Approval Date | To Be Confirmed |

---

**End of Document**
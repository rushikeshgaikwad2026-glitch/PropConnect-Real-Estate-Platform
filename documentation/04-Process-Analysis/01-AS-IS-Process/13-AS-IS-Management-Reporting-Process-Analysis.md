# AS-IS Management Reporting Process Analysis

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-025 |
| Document Name | AS-IS Management Reporting Process Analysis |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Business Analyst | Rushikesh Gaikwad |
| Process Group | PG-012 – Management Reporting |
| Version | 1.0 |
| Status | Draft – For Analysis and Validation |
| Created Date | 01 December 2026 |
| Last Updated | 01 December 2026 |
| Review Status | Pending Review |
| Approval Status | Pending Stakeholder Validation |

---

## 1. Purpose of the Document

The purpose of this document is to analyse the current-state management reporting process within Vaishnavi Realty and establish a structured understanding of how operational information is collected, consolidated, reported, monitored and communicated to management.

Management reporting is an important supporting capability for real estate consultancy operations. Information generated through property management, customer management, enquiry handling, lead management, agent coordination, follow-ups, property matching, site visits, negotiations and transaction activities can provide management with visibility into operational performance.

This analysis examines the activities, participants, inputs, outputs, decision points, business rules, information requirements, controls, exceptions and potential process improvement areas associated with management reporting.

The analysis will provide a foundation for designing improved reporting capabilities within the PropConnect platform.

## 2. Business Context

Vaishnavi Realty requires visibility into the performance and operational status of its real estate consultancy activities.

Management may need information relating to:

- Total properties registered and currently available.
- Property records requiring verification or maintenance.
- Customer registrations and customer requirements.
- Enquiries received and their current statuses.
- Lead qualification and opportunity progression.
- Enquiry assignment and agent workload.
- Follow-up completion and overdue activities.
- Property recommendations and matching outcomes.
- Site visits scheduled and completed.
- Negotiations in progress and their outcomes.
- Transactions initiated, completed, cancelled or pending.
- Individual and overall agent performance.
- Operational exceptions and pending activities.

The reporting process brings together information generated across different business activities and presents it in a format that supports operational monitoring and management decisions.

The current-state reference model considers both structured records and information that may be maintained through spreadsheets, documents, communication channels or other operational records. The actual tools, reporting frequency and ownership arrangements require validation.

## 3. Process Identification

### 3.1 Process Group Details

| Attribute | Description |
|---|---|
| Process Group ID | PG-012 |
| Process Group Name | Management Reporting |
| Process Category | Management and Operational Support |
| Process Owner | Business Owner / Management |
| Primary Participants | Business Owner, Sales Manager, Operations Coordinator, Real Estate Agents |
| Primary Purpose | Provide management with operational information and performance visibility |
| Trigger | Scheduled reporting cycle, management request, operational review or significant business event |
| Primary Output | Operational reports, KPI summaries, management insights and action items |
| Related Process Groups | PG-001 to PG-011 and PG-013 |

### 3.2 Processes Covered

| Process ID | Process Name | Description |
|---|---|---|
| PR-045 | Operational Data Collection and Consolidation | Collecting and consolidating information from operational activities and records |
| PR-046 | Management Report Generation | Preparing and presenting reports for operational and management review |
| PR-047 | KPI and Performance Monitoring | Reviewing business performance against defined indicators |
| PR-048 | Management Review and Reporting Distribution | Reviewing reporting outcomes, communicating findings and tracking management actions |

## 4. Process Objectives

The management reporting process is intended to:

1. Provide management with consolidated information about business operations.
2. Improve visibility into property inventory and availability.
3. Enable monitoring of enquiries, leads and customer engagement.
4. Support the identification of pending and overdue follow-up activities.
5. Provide visibility into agent assignments and operational workload.
6. Monitor site visit, negotiation and transaction progress.
7. Support performance evaluation through measurable indicators.
8. Identify operational exceptions, delays and areas requiring management attention.
9. Support evidence-based operational and business decisions.
10. Maintain consistency in reporting definitions, calculations and presentation.

## 5. Process Scope and Boundaries

### 5.1 In Scope

The analysis includes:

- Identification of reporting requirements.
- Collection of operational information.
- Retrieval of data from relevant operational records.
- Consolidation of information from different process areas.
- Review of data completeness and consistency.
- Preparation of operational reports.
- Calculation and review of performance indicators.
- Identification of exceptions and performance deviations.
- Management review and interpretation.
- Distribution of reporting outputs.
- Recording of management observations and action items.
- Follow-up on previously identified reporting actions.

### 5.2 Out of Scope

The following activities are outside the boundaries of this process analysis:

- Financial accounting and statutory financial reporting.
- Tax calculations and tax compliance reporting.
- Legal and regulatory filings.
- Independent financial audits.
- External market research and paid property valuation services.
- Advanced predictive analytics and machine-learning models.
- Automated external marketplace performance reporting.
- Formal employee appraisal and human resource management.

These activities may be considered separately if they become relevant to the approved business scope.

### 5.3 Process Boundaries

**Process Start:** A scheduled reporting cycle begins, management requests a report, or an operational event creates a reporting requirement.

**Process End:** Reporting outputs are reviewed and distributed, relevant findings are communicated, and management actions are recorded for follow-up.

## 6. Stakeholders and Process Participants

| Participant | Responsibilities |
|---|---|
| Business Owner / Management | Defines management information needs, reviews overall business performance and makes management decisions |
| Sales Manager | Reviews sales operations, enquiry progress, lead conversion activities and agent performance |
| Operations Coordinator | Collects operational information, supports consolidation and assists with report preparation |
| Real Estate Agent | Provides updates on assigned enquiries, follow-ups, site visits, negotiations and transactions |
| Business Analyst | Analyses reporting requirements, definitions, information needs and process improvement opportunities |
| System Administrator | Supports access to operational information and system-generated reports, where applicable |
| PropConnect Platform | Potential future source for consolidated operational data and reporting outputs |

## 7. Process Inputs and Outputs

### 7.1 Inputs

| Input ID | Input | Source |
|---|---|---|
| MR-IN-001 | Property inventory information | PG-001 |
| MR-IN-002 | Property owner and seller information | PG-002 |
| MR-IN-003 | Customer records and requirements | PG-003 |
| MR-IN-004 | Enquiry records and status information | PG-004 |
| MR-IN-005 | Lead and opportunity information | PG-005 |
| MR-IN-006 | Agent assignment and workload information | PG-006 |
| MR-IN-007 | Follow-up records and activity outcomes | PG-007 |
| MR-IN-008 | Property matching and recommendation information | PG-008 |
| MR-IN-009 | Site visit schedules and outcomes | PG-009 |
| MR-IN-010 | Negotiation records and outcomes | PG-010 |
| MR-IN-011 | Transaction progress and closure information | PG-011 |
| MR-IN-012 | KPI definitions and reporting requirements | Management |
| MR-IN-013 | Previous reports and management action records | Previous reporting cycles |
| MR-IN-014 | Reporting requests and review observations | Management / Sales Manager |

### 7.2 Outputs

| Output ID | Output | Recipient |
|---|---|---|
| MR-OUT-001 | Consolidated operational data | Reporting preparation |
| MR-OUT-002 | Property inventory report | Management / Sales Manager |
| MR-OUT-003 | Customer and enquiry report | Management / Sales Manager |
| MR-OUT-004 | Lead and opportunity report | Management / Sales Manager |
| MR-OUT-005 | Agent workload and activity report | Management / Sales Manager |
| MR-OUT-006 | Follow-up monitoring report | Sales Manager |
| MR-OUT-007 | Site visit performance report | Management / Sales Manager |
| MR-OUT-008 | Negotiation and transaction report | Management |
| MR-OUT-009 | KPI performance summary | Management |
| MR-OUT-010 | Operational exception report | Management / Relevant Process Owner |
| MR-OUT-011 | Management review observations | Relevant Process Participants |
| MR-OUT-012 | Management action register | Responsible Participants |

## 8. Detailed AS-IS Process Workflow

### 8.1 PR-045 – Operational Data Collection and Consolidation

**Process Objective:** Collect relevant operational information from different business activities and consolidate it for reporting purposes.

**Trigger:** A scheduled reporting cycle begins or a management reporting requirement is received.

#### Workflow Steps

| Step | Activity | Responsible Role | Description |
|---|---|---|---|
| 1 | Identify Reporting Requirement | Management / Sales Manager | Determine the reporting period, subject and information required |
| 2 | Identify Data Sources | Operations Coordinator | Identify operational records and participants from whom information is required |
| 3 | Request or Retrieve Information | Operations Coordinator | Collect information from available operational records and relevant participants |
| 4 | Retrieve Property Information | Operations Coordinator | Obtain property registration, availability and listing information |
| 5 | Retrieve Customer and Enquiry Information | Operations Coordinator | Obtain customer records, enquiries and associated statuses |
| 6 | Retrieve Lead and Follow-up Information | Operations Coordinator | Obtain lead progression, assignment and follow-up information |
| 7 | Retrieve Site Visit Information | Operations Coordinator | Obtain scheduled and completed site visit information |
| 8 | Retrieve Negotiation and Transaction Information | Operations Coordinator | Obtain negotiation status and transaction progress information |
| 9 | Consolidate Information | Operations Coordinator | Combine the collected information into a reporting dataset or working record |
| 10 | Check Data Completeness | Operations Coordinator | Review whether expected information is available |
| 11 | Identify Inconsistencies | Operations Coordinator | Identify missing, duplicated, conflicting or outdated information |
| 12 | Request Clarification | Operations Coordinator / Relevant Agent | Seek clarification or updated information from the responsible participant |
| 13 | Update Consolidated Information | Operations Coordinator | Incorporate available corrections and clarifications |
| 14 | Prepare Reporting Dataset | Operations Coordinator | Make consolidated information available for report preparation |

#### Decision Points

| Decision ID | Decision | Possible Outcomes |
|---|---|---|
| MR-DEC-001 | Are all required data sources identified? | Yes: Proceed with collection. No: Identify additional sources |
| MR-DEC-002 | Is the required information available? | Yes: Continue consolidation. No: Request missing information |
| MR-DEC-003 | Is the collected information sufficiently complete? | Yes: Proceed. No: Seek clarification or record the exception |
| MR-DEC-004 | Are inconsistencies identified? | Yes: Investigate and correct where possible. No: Finalize consolidated dataset |

#### Expected Outcome

A consolidated reporting dataset containing the operational information required for the reporting cycle.

### 8.2 PR-046 – Management Report Generation

**Process Objective:** Convert consolidated operational information into reports that communicate business activities and operational performance.

**Trigger:** The reporting dataset is available, or management requests a specific report.

#### Workflow Steps

| Step | Activity | Responsible Role | Description |
|---|---|---|---|
| 1 | Identify Report Type | Management / Sales Manager | Determine whether an operational, activity, inventory, pipeline or performance report is required |
| 2 | Confirm Reporting Period | Management / Operations Coordinator | Establish the reporting period and relevant date boundaries |
| 3 | Identify Report Parameters | Operations Coordinator | Identify filters, categories, status values and grouping requirements |
| 4 | Retrieve Consolidated Information | Operations Coordinator | Obtain the relevant information for report preparation |
| 5 | Organize Report Information | Operations Coordinator | Arrange information according to the required report structure |
| 6 | Calculate Summary Values | Operations Coordinator | Calculate counts, totals, distributions and other relevant summaries |
| 7 | Prepare Report | Operations Coordinator | Prepare the report using available reporting tools or working formats |
| 8 | Review Report Completeness | Operations Coordinator | Check whether expected sections and information are included |
| 9 | Review Data Accuracy | Operations Coordinator / Sales Manager | Review apparent inconsistencies, incorrect classifications and missing information |
| 10 | Correct Report Issues | Operations Coordinator | Correct identified issues where supporting information is available |
| 11 | Finalize Report | Operations Coordinator | Prepare the report for management review |
| 12 | Submit Report | Operations Coordinator | Provide the completed report to the intended recipient |

#### Potential Report Categories

| Report ID | Report Name | Key Information |
|---|---|---|
| MR-RPT-001 | Property Inventory Report | Total properties, property types, availability and listing statuses |
| MR-RPT-002 | Customer Report | Customer registrations, customer categories and requirement information |
| MR-RPT-003 | Enquiry Report | Enquiry volumes, statuses, sources and assignment information |
| MR-RPT-004 | Lead and Opportunity Report | Qualified leads, active opportunities and closure outcomes |
| MR-RPT-005 | Agent Performance Report | Agent assignments, activities, follow-ups and outcomes |
| MR-RPT-006 | Follow-up Report | Completed, pending and overdue follow-up activities |
| MR-RPT-007 | Site Visit Report | Scheduled visits, completed visits, cancellations and outcomes |
| MR-RPT-008 | Negotiation Report | Active negotiations, offer statuses and outcomes |
| MR-RPT-009 | Transaction Report | Transactions initiated, progressing, completed or cancelled |
| MR-RPT-010 | Operational Summary Report | Consolidated operational overview across process groups |

#### Decision Points

| Decision ID | Decision | Possible Outcomes |
|---|---|---|
| MR-DEC-005 | Is the requested report type defined? | Yes: Proceed. No: Clarify reporting requirements |
| MR-DEC-006 | Is sufficient information available to generate the report? | Yes: Prepare report. No: Identify information gaps |
| MR-DEC-007 | Does the report contain all required sections? | Yes: Continue review. No: Complete missing sections |
| MR-DEC-008 | Are report inconsistencies identified? | Yes: Correct and recheck. No: Finalize report |

#### Expected Outcome

A structured operational or management report prepared for review and distribution.

### 8.3 PR-047 – KPI and Performance Monitoring

**Process Objective:** Monitor operational performance using defined business indicators and identify areas requiring management attention.

**Trigger:** A scheduled KPI review or a management request to assess performance.

#### Workflow Steps

| Step | Activity | Responsible Role | Description |
|---|---|---|---|
| 1 | Identify KPIs | Management / Sales Manager | Identify the performance indicators relevant to the review |
| 2 | Confirm KPI Definitions | Management / Operations Coordinator | Refer to the agreed KPI definition, calculation method and reporting period |
| 3 | Obtain Required Data | Operations Coordinator | Retrieve the information required for KPI calculation |
| 4 | Validate KPI Inputs | Operations Coordinator | Check whether the required data is complete and suitable for calculation |
| 5 | Calculate KPI Values | Operations Coordinator | Calculate the KPI values using the defined formula |
| 6 | Record KPI Results | Operations Coordinator | Record the calculated values for the reporting period |
| 7 | Compare Performance | Sales Manager / Management | Compare current performance with available targets, thresholds or previous periods |
| 8 | Identify Performance Deviations | Sales Manager | Identify unusual results, adverse trends or areas requiring attention |
| 9 | Investigate Deviations | Sales Manager / Relevant Agent | Seek explanations and supporting information |
| 10 | Record Findings | Sales Manager / Operations Coordinator | Document findings and possible causes |
| 11 | Recommend Corrective Actions | Sales Manager / Management | Identify potential corrective or improvement actions |
| 12 | Submit KPI Summary | Sales Manager / Operations Coordinator | Present KPI findings for management review |

#### Candidate KPI Catalogue

The following indicators are relevant to management reporting. Their definitions should remain consistent with the KPI framework established in PC-PI-003.

| KPI ID | KPI Name | Calculation / Measurement |
|---|---|---|
| MR-KPI-001 | Property Record Completeness Rate | Complete property records ÷ Total property records × 100 |
| MR-KPI-002 | Customer Record Completeness Rate | Complete customer records ÷ Total customer records × 100 |
| MR-KPI-003 | Enquiry Assignment Rate | Assigned enquiries ÷ Total enquiries × 100 |
| MR-KPI-004 | Enquiry Status Recording Rate | Enquiries with recorded status ÷ Total enquiries × 100 |
| MR-KPI-005 | Follow-up Completion Rate | Completed follow-ups ÷ Total follow-ups due × 100 |
| MR-KPI-006 | Overdue Follow-up Rate | Overdue follow-ups ÷ Total follow-ups due × 100 |
| MR-KPI-007 | Agent Assignment Coverage | Active work items assigned to agents ÷ Total active work items × 100 |
| MR-KPI-008 | Site Visit Outcome Recording Rate | Site visits with recorded outcomes ÷ Total completed site visits × 100 |
| MR-KPI-009 | Opportunity Status Completeness Rate | Opportunities with recorded statuses ÷ Total opportunities × 100 |
| MR-KPI-010 | Transaction Outcome Recording Rate | Transactions with recorded outcomes ÷ Total transactions × 100 |
| MR-KPI-011 | Report Preparation Time | Time elapsed between reporting cycle initiation and report completion |
| MR-KPI-012 | Manual Activity Processing Time | Time spent completing the selected manual operational activity |

**Measurement Considerations:**

- KPI definitions must be approved before formal performance assessment.
- The reporting period must be consistently applied.
- Numerators and denominators must use clearly defined populations.
- Records with missing or invalid information must be handled consistently.
- Historical comparisons require consistent definitions across reporting periods.
- Targets and thresholds must be established through business validation.
- No numerical performance baseline or target is assumed in this document.

#### Decision Points

| Decision ID | Decision | Possible Outcomes |
|---|---|---|
| MR-DEC-009 | Are the KPI definitions available? | Yes: Proceed. No: Confirm the KPI definition |
| MR-DEC-010 | Is the source data suitable for calculation? | Yes: Calculate KPI. No: Record data limitation |
| MR-DEC-011 | Is the KPI result within the agreed target or threshold? | Yes: Record satisfactory performance. No: Investigate deviation |
| MR-DEC-012 | Does the deviation require management action? | Yes: Recommend action. No: Record finding for monitoring |

#### Expected Outcome

A KPI summary showing operational performance, identified deviations, reporting limitations and potential corrective actions.

### 8.4 PR-048 – Management Review and Reporting Distribution

**Process Objective:** Enable management to review reporting outputs, interpret operational findings, communicate decisions and track resulting actions.

**Trigger:** Operational reports or KPI summaries are submitted for management review.

#### Workflow Steps

| Step | Activity | Responsible Role | Description |
|---|---|---|---|
| 1 | Receive Reports | Management / Sales Manager | Receive reports prepared for the relevant reporting cycle |
| 2 | Review Report Content | Management | Review the reported information and identify important observations |
| 3 | Review Operational Performance | Management / Sales Manager | Assess operational performance and outstanding activities |
| 4 | Identify Exceptions | Management | Identify delays, unusual patterns, unresolved issues or information gaps |
| 5 | Request Clarification | Management | Seek additional explanation where the reported information is insufficient |
| 6 | Obtain Clarification | Sales Manager / Operations Coordinator | Provide supporting information or updated reporting details |
| 7 | Evaluate Business Implications | Management | Consider the operational impact and significance of the findings |
| 8 | Determine Required Action | Management | Decide whether corrective action, further investigation or monitoring is required |
| 9 | Assign Action Owner | Management / Sales Manager | Identify the participant responsible for the action |
| 10 | Record Management Action | Operations Coordinator | Record the action, owner, expected completion date and status |
| 11 | Communicate Findings | Management / Sales Manager | Share relevant observations and instructions with concerned participants |
| 12 | Distribute Reports | Operations Coordinator | Share approved reporting outputs with intended recipients |
| 13 | Monitor Action Progress | Sales Manager / Operations Coordinator | Track completion of management actions |
| 14 | Carry Forward Pending Actions | Sales Manager | Include unresolved actions in subsequent reviews |

#### Decision Points

| Decision ID | Decision | Possible Outcomes |
|---|---|---|
| MR-DEC-013 | Is the report sufficiently clear for management review? | Yes: Continue review. No: Request clarification |
| MR-DEC-014 | Does the finding require corrective action? | Yes: Identify and assign action. No: Record observation |
| MR-DEC-015 | Is an action owner identified? | Yes: Record responsibility. No: Escalate for assignment |
| MR-DEC-016 | Has the action been completed? | Yes: Close the action. No: Carry forward or escalate |

#### Expected Outcome

Management-reviewed reporting outputs, documented observations, assigned action items and follow-up information.

## 9. Consolidated Process Flow Summary

The overall management reporting process follows this high-level sequence:

1. Management identifies a reporting requirement.
2. The reporting period and information needs are determined.
3. Operational information is collected from relevant process areas.
4. Information is consolidated and checked for completeness.
5. Missing or inconsistent information is investigated.
6. Operational reports are prepared.
7. Reports are reviewed for completeness and accuracy.
8. KPI values are calculated using defined formulas.
9. Performance deviations and operational exceptions are identified.
10. Reports and KPI summaries are submitted to management.
11. Management reviews findings and determines required actions.
12. Reporting outputs are distributed to relevant participants.
13. Management actions are recorded and monitored.
14. Pending actions are carried forward into subsequent reporting cycles.

## 10. Business Rules

| Rule ID | Business Rule | Description |
|---|---|---|
| MR-BR-001 | Reporting Period Definition | Every periodic report should identify its reporting period |
| MR-BR-002 | Reporting Scope | Each report should clearly define the operational information included |
| MR-BR-003 | Source Identification | Reported information should be traceable to its relevant operational source |
| MR-BR-004 | Data Completeness | Missing information should be identified rather than silently treated as complete |
| MR-BR-005 | Data Consistency | The same business definitions should be applied across reporting periods |
| MR-BR-006 | KPI Formula Consistency | KPI calculations should use documented and consistently applied formulas |
| MR-BR-007 | KPI Target Governance | Performance targets should be established and approved by the appropriate business authority |
| MR-BR-008 | Reporting Accuracy | Report totals and summaries should be checked against the underlying information |
| MR-BR-009 | Exception Visibility | Significant data limitations and operational exceptions should be highlighted |
| MR-BR-010 | Report Ownership | Each recurring report should have an identified preparation owner |
| MR-BR-011 | Report Review | Reports should undergo an appropriate review before management distribution |
| MR-BR-012 | Access Restriction | Reports should only be accessible to authorized recipients |
| MR-BR-013 | Action Accountability | Every assigned management action should have an identified owner |
| MR-BR-014 | Action Tracking | Pending management actions should remain visible until resolved or formally closed |
| MR-BR-015 | Historical Comparability | Historical comparisons should account for changes in KPI definitions and reporting scope |

## 11. Information and Data Requirements

### 11.1 Key Data Attributes

| Data ID | Data Attribute | Description | Source / Usage |
|---|---|---|---|
| MR-D-001 | Report ID | Unique identifier for a report | Report management |
| MR-D-002 | Report Name | Name of the report | Report identification |
| MR-D-003 | Report Category | Operational, inventory, pipeline or performance | Report classification |
| MR-D-004 | Reporting Period Start | Beginning date of reporting period | Period definition |
| MR-D-005 | Reporting Period End | End date of reporting period | Period definition |
| MR-D-006 | Report Generated Date | Date and time report is prepared | Reporting history |
| MR-D-007 | Report Prepared By | Person responsible for preparation | Accountability |
| MR-D-008 | Report Reviewed By | Person responsible for review | Governance |
| MR-D-009 | Report Status | Draft, Under Review, Finalized or Superseded | Report lifecycle |
| MR-D-010 | Data Source | Origin of reported information | Data traceability |
| MR-D-011 | Record Reference | Identifier of the underlying operational record | Traceability |
| MR-D-012 | Reporting Category | Category used for grouping information | Report presentation |
| MR-D-013 | Total Record Count | Number of records included | Summary reporting |
| MR-D-014 | KPI ID | Identifier of the performance indicator | KPI management |
| MR-D-015 | KPI Name | Name of the performance indicator | KPI management |
| MR-D-016 | KPI Formula | Documented calculation method | KPI calculation |
| MR-D-017 | KPI Numerator | Numerator used in the calculation | KPI calculation |
| MR-D-018 | KPI Denominator | Denominator used in the calculation | KPI calculation |
| MR-D-019 | KPI Result | Calculated performance value | Performance monitoring |
| MR-D-020 | KPI Target | Approved performance target, where defined | Performance comparison |
| MR-D-021 | KPI Reporting Period | Period associated with KPI result | Historical comparison |
| MR-D-022 | Exception Reference | Unique identifier for a reporting exception | Exception tracking |
| MR-D-023 | Exception Description | Description of missing or inconsistent information | Exception management |
| MR-D-024 | Exception Status | Open, Under Review, Resolved or Closed | Exception monitoring |
| MR-D-025 | Management Observation | Finding recorded during management review | Review documentation |
| MR-D-026 | Management Action ID | Unique identifier for an action item | Action tracking |
| MR-D-027 | Action Description | Description of required action | Action tracking |
| MR-D-028 | Action Owner | Person responsible for completion | Accountability |
| MR-D-029 | Action Due Date | Expected completion date | Action monitoring |
| MR-D-030 | Action Status | Open, In Progress, Completed or Overdue | Action monitoring |
| MR-D-031 | Distribution Recipient | Intended report recipient | Distribution |
| MR-D-032 | Distribution Date | Date the report is distributed | Reporting history |

### 11.2 Data Quality Considerations

The following data quality dimensions are relevant:

- **Completeness:** Required reporting attributes are populated.
- **Accuracy:** Reported values correctly reflect the underlying records.
- **Consistency:** Business definitions and status classifications are applied uniformly.
- **Timeliness:** Operational information is available within the required reporting timeframe.
- **Uniqueness:** Duplicate records do not unintentionally inflate report totals.
- **Validity:** Data conforms to expected formats, permitted values and business rules.
- **Traceability:** Reported values can be traced to their source records.

## 12. Process Status and Reporting Lifecycle

### 12.1 Report Status Model

| Status ID | Status | Description |
|---|---|---|
| MR-STS-001 | Requested | A report request has been received |
| MR-STS-002 | Data Collection | Required operational information is being collected |
| MR-STS-003 | Data Consolidation | Information from relevant sources is being consolidated |
| MR-STS-004 | Data Validation | Completeness and consistency checks are being performed |
| MR-STS-005 | Preparation | Report content is being prepared |
| MR-STS-006 | Under Review | Report is awaiting or undergoing review |
| MR-STS-007 | Clarification Required | Additional information or correction is required |
| MR-STS-008 | Finalized | Report has completed its preparation and review |
| MR-STS-009 | Distributed | Report has been shared with intended recipients |
| MR-STS-010 | Superseded | Report has been replaced by a revised version |

### 12.2 Management Action Status Model

| Status ID | Status | Description |
|---|---|---|
| MR-ACT-001 | Open | Action has been recorded but work has not started |
| MR-ACT-002 | Assigned | An action owner has been identified |
| MR-ACT-003 | In Progress | Action is being worked on |
| MR-ACT-004 | Pending Information | Action is awaiting additional information |
| MR-ACT-005 | Completed | Action owner has completed the activity |
| MR-ACT-006 | Overdue | Expected completion date has passed and action remains incomplete |
| MR-ACT-007 | Closed | Action has been reviewed and formally closed |
| MR-ACT-008 | Cancelled | Action is no longer required following management review |

The final status definitions and transition rules should be confirmed during detailed requirements validation.

## 13. Exception and Alternate Scenario Analysis

| Exception ID | Scenario | Potential Cause | Expected Handling |
|---|---|---|---|
| MR-EX-001 | Operational information is unavailable | Missing source record or delayed update | Record the information gap and request the required data |
| MR-EX-002 | Data collection is delayed | Participant availability or process delay | Notify the reporting owner and track the delay |
| MR-EX-003 | Duplicate records are identified | Multiple entries for the same business entity | Investigate and apply approved duplicate handling rules |
| MR-EX-004 | Conflicting information is received | Different source records contain inconsistent values | Refer to the responsible process owner for clarification |
| MR-EX-005 | Required fields are incomplete | Incomplete operational data capture | Identify missing attributes and request correction |
| MR-EX-006 | Report totals do not reconcile | Incorrect filters, duplicate records or calculation errors | Recheck source data, filters and calculations |
| MR-EX-007 | KPI cannot be calculated | Missing numerator or denominator information | Record the limitation and avoid presenting an unsupported value |
| MR-EX-008 | KPI target is unavailable | Target not yet established | Present the actual result without claiming target achievement |
| MR-EX-009 | KPI result appears abnormal | Data issue or genuine operational deviation | Validate source information and investigate the deviation |
| MR-EX-010 | Report preparation is delayed | Late information or manual consolidation effort | Record the delay and communicate the revised reporting status |
| MR-EX-011 | Management requests additional information | Existing report does not address the business question | Clarify the requirement and prepare supplementary information |
| MR-EX-012 | Report contains an incorrect value | Data entry or calculation error | Correct the report and maintain appropriate version control |
| MR-EX-013 | Report is distributed to an incorrect recipient | Distribution or access control error | Restrict further access and follow the applicable incident process |
| MR-EX-014 | Management action has no owner | Responsibility is unclear | Escalate for assignment before tracking completion |
| MR-EX-015 | Management action becomes overdue | Action not completed by the expected date | Highlight the overdue action and seek an updated commitment |
| MR-EX-016 | Historical comparison is misleading | KPI definition or reporting scope has changed | Document the change and qualify the comparison |
| MR-EX-017 | Previous report is revised | Newly identified data or calculation issue | Issue a revised version and identify the superseded report |
| MR-EX-018 | Reporting source is changed | Operational process or system change | Review source mapping and validate the reporting dataset |

## 14. Process Observations and Potential Bottlenecks

The following observations represent potential areas requiring investigation.

| Observation ID | Observation | Potential Business Impact | Validation Required |
|---|---|---|---|
| MR-OBS-001 | Operational information may be distributed across different records and sources | Additional effort required for data collection | Confirm actual information sources |
| MR-OBS-002 | Reporting may depend on manual consolidation | Increased preparation effort and risk of errors | Assess actual reporting activities |
| MR-OBS-003 | Different participants may use inconsistent status terminology | Inconsistent report classification | Review current status definitions |
| MR-OBS-004 | Reporting definitions may not be documented uniformly | Differences in report interpretation | Validate existing report specifications |
| MR-OBS-005 | Missing operational updates may affect report accuracy | Incomplete management visibility | Review update responsibilities and frequency |
| MR-OBS-006 | KPI calculation may require manual effort | Delayed performance assessment | Examine existing calculation practices |
| MR-OBS-007 | Historical reporting information may not be consistently retained | Reduced trend analysis capability | Review historical records and retention practices |
| MR-OBS-008 | Management actions may not be linked to original reporting findings | Weak action traceability | Review action tracking arrangements |
| MR-OBS-009 | Reporting may rely on individual knowledge of data sources | Dependency on specific personnel | Assess process documentation and ownership |
| MR-OBS-010 | Report distribution may not follow a consistent access model | Risk of inappropriate information access | Review distribution and access controls |

## 15. Root Cause Analysis – Potential Areas

| Root Cause ID | Potential Root Cause | Related Observation |
|---|---|---|
| MR-RCA-001 | Absence of a centralized operational information source | MR-OBS-001, MR-OBS-002 |
| MR-RCA-002 | Inconsistent data capture and update practices | MR-OBS-003, MR-OBS-005 |
| MR-RCA-003 | Lack of standardized reporting definitions | MR-OBS-004 |
| MR-RCA-004 | Limited automation in report preparation and KPI calculation | MR-OBS-002, MR-OBS-006 |
| MR-RCA-005 | Inconsistent historical data retention and tracking | MR-OBS-007 |
| MR-RCA-006 | Limited linkage between management findings and action tracking | MR-OBS-008 |
| MR-RCA-007 | Inadequate documentation of reporting responsibilities | MR-OBS-009 |
| MR-RCA-008 | Unstandardized report distribution and access practices | MR-OBS-010 |

These are candidate root causes and require investigation before being treated as confirmed findings.

## 16. Business Impact Analysis

| Impact ID | Business Impact | Description | Related Process Area |
|---|---|---|---|
| MR-IMP-001 | Reduced Management Visibility | Management may not have a consolidated view of operational activities | All process groups |
| MR-IMP-002 | Increased Reporting Effort | Manual information collection and consolidation may consume staff time | PR-045, PR-046 |
| MR-IMP-003 | Delayed Decision-Making | Incomplete or delayed reports may affect timely management decisions | PR-046, PR-048 |
| MR-IMP-004 | Inconsistent Performance Assessment | Different calculation approaches may produce inconsistent KPI results | PR-047 |
| MR-IMP-005 | Limited Trend Analysis | Inconsistent historical information may restrict performance comparisons | PR-047 |
| MR-IMP-006 | Reduced Accountability | Untracked management actions may have unclear ownership | PR-048 |
| MR-IMP-007 | Operational Risk | Incorrect or incomplete information may influence operational decisions | All process groups |
| MR-IMP-008 | Information Access Risk | Inappropriate distribution may expose business or customer information | PR-048 |

## 17. Existing and Potential Process Controls

| Control ID | Control Description | Control Objective | Responsible Role |
|---|---|---|---|
| MR-CTRL-001 | Reporting period identification | Ensure reports relate to a defined period | Operations Coordinator |
| MR-CTRL-002 | Source identification | Maintain traceability to operational information | Operations Coordinator |
| MR-CTRL-003 | Data completeness review | Identify missing information | Operations Coordinator |
| MR-CTRL-004 | Data consistency review | Identify conflicting information | Operations Coordinator |
| MR-CTRL-005 | Report calculation review | Reduce calculation errors | Operations Coordinator / Sales Manager |
| MR-CTRL-006 | Report content review | Confirm required reporting sections are included | Sales Manager |
| MR-CTRL-007 | KPI formula documentation | Promote consistent KPI calculation | Management |
| MR-CTRL-008 | KPI input validation | Ensure calculations use suitable data | Operations Coordinator |
| MR-CTRL-009 | Performance deviation review | Identify areas requiring management attention | Sales Manager |
| MR-CTRL-010 | Report version identification | Distinguish revised reports from earlier versions | Operations Coordinator |
| MR-CTRL-011 | Authorized report distribution | Restrict access to intended recipients | Management / System Administrator |
| MR-CTRL-012 | Management action ownership | Establish accountability for assigned actions | Management |
| MR-CTRL-013 | Action status monitoring | Track action progress and overdue items | Sales Manager |
| MR-CTRL-014 | Historical reporting retention | Support future comparison and auditability | Management / System Administrator |

The actual existence and effectiveness of these controls must be assessed during stakeholder validation.

## 18. Process Performance Measurement

The following measures may be used to evaluate management reporting effectiveness.

| KPI ID | KPI Name | Formula / Measurement | Purpose |
|---|---|---|---|
| MR-PERF-001 | Report Preparation Time | Report completion timestamp − Reporting initiation timestamp | Measure report preparation effort and elapsed time |
| MR-PERF-002 | Report On-Time Completion Rate | Reports completed by due date ÷ Total reports due × 100 | Assess reporting timeliness |
| MR-PERF-003 | Report Accuracy Rate | Reports passing defined accuracy checks ÷ Reports reviewed × 100 | Assess report quality |
| MR-PERF-004 | Reporting Data Completeness Rate | Required reporting attributes populated ÷ Total required attributes × 100 | Measure information completeness |
| MR-PERF-005 | KPI Calculation Coverage | KPIs successfully calculated ÷ KPIs scheduled for calculation × 100 | Assess KPI availability |
| MR-PERF-006 | KPI Target Availability Rate | KPIs with approved targets ÷ KPIs requiring targets × 100 | Assess performance governance |
| MR-PERF-007 | Management Action Completion Rate | Actions completed within due date ÷ Actions due × 100 | Assess action execution |
| MR-PERF-008 | Overdue Management Action Rate | Overdue actions ÷ Total open actions × 100 | Monitor outstanding management actions |
| MR-PERF-009 | Report Revision Rate | Reports requiring revision ÷ Reports prepared × 100 | Identify reporting quality issues |
| MR-PERF-010 | Reporting Exception Resolution Rate | Reporting exceptions resolved ÷ Reporting exceptions raised × 100 | Monitor information issue resolution |

Baseline values and targets remain to be established.

## 19. Process Dependencies and Handoffs

### 19.1 Upstream Dependencies

| Dependency ID | Upstream Process | Information Required |
|---|---|---|
| MR-DEP-001 | PG-001 – Property Acquisition and Management | Property inventory and availability |
| MR-DEP-002 | PG-002 – Property Owner and Seller Management | Property owner and seller information |
| MR-DEP-003 | PG-003 – Customer Management | Customer profiles and requirements |
| MR-DEP-004 | PG-004 – Enquiry Management | Enquiry records and status |
| MR-DEP-005 | PG-005 – Lead and Opportunity Management | Lead and opportunity information |
| MR-DEP-006 | PG-006 – Agent Assignment and Coordination | Agent assignment and workload |
| MR-DEP-007 | PG-007 – Follow-up Management | Follow-up activity and outcomes |
| MR-DEP-008 | PG-008 – Property Search and Matching | Search and matching outcomes |
| MR-DEP-009 | PG-009 – Site Visit Management | Site visit schedules and results |
| MR-DEP-010 | PG-010 – Negotiation Management | Negotiation progress and outcomes |
| MR-DEP-011 | PG-011 – Transaction Management | Transaction progress and closure |

### 19.2 Downstream Dependencies

| Dependency ID | Downstream Process / Activity | Information Provided |
|---|---|---|
| MR-DEP-012 | Management Decision-Making | Consolidated operational and performance information |
| MR-DEP-013 | Agent Coordination | Workload observations and assigned actions |
| MR-DEP-014 | Operational Improvement | Identified reporting and process improvement opportunities |
| MR-DEP-015 | Subsequent Reporting Cycles | Historical results and pending management actions |

### 19.3 Key Handoffs

| Handoff ID | From | To | Information Transferred |
|---|---|---|---|
| MR-HO-001 | Operational Process Participants | Operations Coordinator | Operational updates and supporting records |
| MR-HO-002 | Operations Coordinator | Reporting Preparation | Consolidated operational information |
| MR-HO-003 | Reporting Preparation | Sales Manager | Draft operational reports |
| MR-HO-004 | Reporting Preparation | KPI Monitoring | Validated reporting information |
| MR-HO-005 | KPI Monitoring | Management | KPI results and performance observations |
| MR-HO-006 | Sales Manager | Management | Operational review findings |
| MR-HO-007 | Management | Sales Manager | Management decisions and corrective instructions |
| MR-HO-008 | Management / Sales Manager | Relevant Participants | Assigned action items |
| MR-HO-009 | Operations Coordinator | Report Recipients | Finalized reporting outputs |
| MR-HO-010 | Relevant Participants | Sales Manager | Management action progress updates |

## 20. Risk Assessment

| Risk ID | Risk Description | Potential Impact | Mitigation Consideration |
|---|---|---|---|
| MR-RSK-001 | Operational data is incomplete or outdated | Inaccurate reporting | Define data ownership and update expectations |
| MR-RSK-002 | Manual consolidation introduces errors | Incorrect report outputs | Introduce validation and standardized reporting |
| MR-RSK-003 | KPI formulas are interpreted differently | Inconsistent performance assessment | Maintain a controlled KPI catalogue |
| MR-RSK-004 | Reporting information is not available on time | Delayed management review | Establish reporting schedules and responsibilities |
| MR-RSK-005 | Historical information is not retained consistently | Limited trend analysis | Define historical data retention requirements |
| MR-RSK-006 | Management actions are not monitored | Repeated unresolved operational issues | Introduce action tracking |
| MR-RSK-007 | Reports are distributed without appropriate access restrictions | Information confidentiality risk | Apply role-based access controls |
| MR-RSK-008 | Business changes are not reflected in reporting definitions | Misleading performance comparisons | Govern changes to KPI definitions and report scope |

## 21. Potential Improvement Opportunities

| Opportunity ID | Improvement Opportunity | Expected Benefit | Priority |
|---|---|---|---|
| MR-IO-001 | Centralize operational information in PropConnect | Reduce fragmented information sources | High |
| MR-IO-002 | Provide standardized operational reports | Improve reporting consistency | High |
| MR-IO-003 | Automate report generation using operational records | Reduce manual reporting effort | High |
| MR-IO-004 | Introduce a centralized KPI catalogue | Standardize performance calculations | High |
| MR-IO-005 | Provide role-based management dashboards | Improve access to relevant information | High |
| MR-IO-006 | Enable reporting-period filters | Support flexible operational reviews | Medium |
| MR-IO-007 | Provide agent-wise performance summaries | Improve workload and activity visibility | High |
| MR-IO-008 | Highlight overdue activities and operational exceptions | Support proactive management intervention | High |
| MR-IO-009 | Maintain historical reporting information | Enable trend and period comparisons | Medium |
| MR-IO-010 | Introduce management action tracking | Improve accountability and follow-through | High |
| MR-IO-011 | Maintain report generation and revision history | Improve traceability | Medium |
| MR-IO-012 | Apply role-based report access | Strengthen information security | High |

## 22. Traceability to Business Objectives

| Business Objective | Objective Description | Relevant Reporting Contribution |
|---|---|---|
| OBJ-001 | Centralize Property Information | Property inventory reporting |
| OBJ-002 | Improve Customer Information Management | Customer reporting and data completeness |
| OBJ-003 | Improve Enquiry and Lead Tracking | Enquiry and opportunity reporting |
| OBJ-004 | Improve Follow-up Management | Follow-up monitoring and overdue reporting |
| OBJ-005 | Improve Agent Coordination | Agent workload and activity reporting |
| OBJ-006 | Standardize Site Visit Coordination | Site visit performance reporting |
| OBJ-007 | Improve Negotiation and Transaction Tracking | Negotiation and transaction reports |
| OBJ-008 | Improve Management Reporting | Consolidated reports, KPI summaries and dashboards |
| OBJ-009 | Reduce Manual Operational Effort | Standardized and automated reporting activities |

### 22.1 Traceability to Business Problems

| Problem ID | Business Problem Area | Reporting Contribution |
|---|---|---|
| BP-001 | Property Information Management | Property inventory visibility |
| BP-002 | Customer Information Management | Customer data completeness reporting |
| BP-003 | Enquiry Management | Enquiry volume and status monitoring |
| BP-004 | Lead Management | Lead progression and opportunity reporting |
| BP-005 | Follow-up Management | Pending and overdue follow-up visibility |
| BP-006 | Agent Coordination | Assignment and workload reporting |
| BP-007 | Site Visit Management | Site visit status and outcome reporting |
| BP-008 | Negotiation and Transaction Management | Negotiation and transaction visibility |
| BP-009 | Management Reporting | Consolidated operational performance information |
| BP-010 | Manual Operational Effort | Reduced manual report preparation |

## 23. Elicitation and Validation Questions

The following questions should be addressed during stakeholder discussions and reporting requirement validation.

### 23.1 Reporting Requirements

| Question ID | Question | Intended Stakeholder |
|---|---|---|
| OQ-355 | What reports are currently prepared for management? | Business Owner / Sales Manager |
| OQ-356 | Which reports are required daily, weekly, monthly or on demand? | Business Owner / Sales Manager |
| OQ-357 | Who is responsible for preparing each report? | Sales Manager |
| OQ-358 | Which participants receive each report? | Business Owner |
| OQ-359 | Are standard report formats currently followed? | Operations Coordinator |
| OQ-360 | Which reporting activities require the greatest manual effort? | Operations Coordinator |
| OQ-361 | What information is frequently missing when reports are prepared? | Operations Coordinator |

### 23.2 Data and Information Sources

| Question ID | Question | Intended Stakeholder |
|---|---|---|
| OQ-362 | Where is operational information currently maintained? | Operations Coordinator |
| OQ-363 | Are multiple spreadsheets or documents used for reporting? | Operations Coordinator |
| OQ-364 | How are duplicate or conflicting records identified? | Operations Coordinator |
| OQ-365 | Who is responsible for updating operational information? | Sales Manager |
| OQ-366 | How frequently is operational information updated? | Relevant Process Owners |
| OQ-367 | Are historical records available for reporting comparisons? | Business Owner / Operations Coordinator |
| OQ-368 | What data quality issues affect reporting most frequently? | Operations Coordinator |

### 23.3 KPI and Performance Monitoring

| Question ID | Question | Intended Stakeholder |
|---|---|---|
| OQ-369 | Which KPIs are currently used to assess business performance? | Business Owner |
| OQ-370 | Are KPI formulas formally documented? | Sales Manager |
| OQ-371 | Who defines and approves KPI targets? | Business Owner |
| OQ-372 | How frequently are KPI values reviewed? | Business Owner / Sales Manager |
| OQ-373 | How are performance deviations identified and investigated? | Sales Manager |
| OQ-374 | Are agent-level performance indicators required? | Business Owner / Sales Manager |
| OQ-375 | How should incomplete or unavailable KPI information be presented? | Business Owner |

### 23.4 Management Review and Action Tracking

| Question ID | Question | Intended Stakeholder |
|---|---|---|
| OQ-376 | How are management reporting reviews conducted? | Business Owner |
| OQ-377 | Are reporting observations recorded formally? | Sales Manager |
| OQ-378 | How are corrective actions assigned and tracked? | Sales Manager |
| OQ-379 | Who is responsible for monitoring overdue management actions? | Business Owner |
| OQ-380 | What information should be available on the management dashboard? | Business Owner |
| OQ-381 | Are different report access permissions required for different roles? | Business Owner / System Administrator |
| OQ-382 | What reporting capabilities are most important for the initial PropConnect release? | Business Owner |

## 24. Assumptions

| Assumption ID | Assumption | Validation Requirement |
|---|---|---|
| MR-ASM-001 | Management requires periodic visibility into operational performance | Confirm reporting expectations |
| MR-ASM-002 | Operational information is generated by the process groups PG-001 to PG-011 | Confirm source information |
| MR-ASM-003 | An operations or administrative participant may support report preparation | Confirm role ownership |
| MR-ASM-004 | Management may require both summary-level and detailed operational reports | Confirm report requirements |
| MR-ASM-005 | KPI-based performance monitoring is relevant to the business | Confirm KPI adoption |
| MR-ASM-006 | Management observations may result in assigned operational actions | Confirm action governance |
| MR-ASM-007 | Historical information may be useful for trend analysis | Confirm retention requirements |
| MR-ASM-008 | Reporting information may include confidential customer and business data | Confirm access restrictions |

## 25. Constraints

| Constraint ID | Constraint | Impact |
|---|---|---|
| MR-CON-001 | Reporting quality depends on the completeness of upstream operational records | Incomplete source information may limit reporting |
| MR-CON-002 | KPI accuracy depends on approved formulas and consistent definitions | Unclear definitions may produce unreliable results |
| MR-CON-003 | Historical comparisons require consistent reporting definitions | Changes in definitions may affect comparability |
| MR-CON-004 | Report access must respect confidentiality requirements | Distribution must be appropriately restricted |
| MR-CON-005 | The initial solution scope is focused on real estate consultancy operations | Financial and statutory reporting remain outside scope |
| MR-CON-006 | Reporting requirements may vary by management role | Different views and access permissions may be required |

## 26. Dependencies

| Dependency ID | Dependency | Description |
|---|---|---|
| MR-DEP-016 | Operational Data Availability | Relevant process records must be available for reporting |
| MR-DEP-017 | Standardized Business Definitions | Common definitions are required for consistent reporting |
| MR-DEP-018 | KPI Governance | KPI formulas and targets require business agreement |
| MR-DEP-019 | User and Access Administration | Report access depends on role and permission configuration |
| MR-DEP-020 | Data Quality Controls | Reporting reliability depends on validated operational information |
| MR-DEP-021 | Management Participation | Management review is required to interpret findings and assign actions |

## 27. Proposed Entry and Exit Criteria

### 27.1 Entry Criteria

- A reporting requirement or scheduled reporting cycle has been identified.
- The reporting period has been established.
- Relevant information sources have been identified.
- Required operational data has been requested or retrieved.
- Applicable KPI definitions are available, where relevant.

### 27.2 Exit Criteria

- Required operational information has been consolidated or identified as unavailable.
- Data completeness and consistency checks have been performed.
- Required reports have been prepared and reviewed.
- KPI calculations have been completed where sufficient information exists.
- Significant exceptions and performance deviations have been recorded.
- Management review has been completed or scheduled.
- Relevant management actions have been assigned and recorded.
- Reports have been distributed to intended recipients.

## 28. Initial Findings and BA Assessment

The management reporting process is dependent on information generated across nearly every operational process group within the real estate consultancy.

The primary analytical consideration is therefore not limited to report preparation. The quality and usefulness of management reporting depend on the quality, consistency, availability and traceability of the operational information captured at source.

The following areas should receive particular attention during To-Be process design:

1. **Centralized operational data:** Reporting should use common operational records rather than requiring repeated manual consolidation.
2. **Standardized reporting definitions:** Report categories, statuses, KPI formulas and reporting periods should be consistently defined.
3. **Automated reporting:** Repetitive report preparation and calculation activities should be supported through system-generated outputs where appropriate.
4. **Management visibility:** Role-appropriate dashboards should provide visibility into operational performance and outstanding activities.
5. **Exception monitoring:** Missing information, overdue activities and abnormal performance results should be clearly highlighted.
6. **Action accountability:** Management findings should be linked to assigned owners, due dates and action statuses.
7. **Historical reporting:** Appropriate historical information should be retained to support comparison and trend analysis.
8. **Information security:** Confidential operational and customer information should only be accessible to authorized users.

The future PropConnect solution should treat management reporting as an integrated operational capability supported by consistent data capture across the platform.

## 29. Related Documents and Traceability

| Document ID | Document Name | Relationship |
|---|---|---|
| PC-PI-001 | Business Context and Organizational Understanding | Establishes business context |
| PC-PI-002 | Business Problem Analysis and Statement | Defines business problem areas |
| PC-PI-003 | Business Objectives and Success Measures | Establishes business objectives and KPI framework |
| PC-PI-004 | Stakeholder Identification and Analysis | Identifies stakeholders |
| PC-PI-005 | Project Scope Statement | Establishes project boundaries |
| PC-PI-006 | Project Charter | Defines project authorization framework |
| PC-BAP-001 | Business Analysis Approach | Defines BA approach |
| PC-BAP-005 | Requirements Management Plan | Defines requirement management approach |
| PC-PA-001 | Business Process Inventory and Analysis Framework | Establishes process hierarchy |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment | Establishes process-level boundaries |
| PC-PA-005 | AS-IS Lead and Opportunity Management Process Analysis | Upstream operational information |
| PC-PA-007 | AS-IS Follow-up Management Process Analysis | Upstream operational information |
| PC-PA-009 | AS-IS Customer Management Process Analysis | Upstream operational information |
| PC-PA-011 | AS-IS Agent Assignment and Coordination Process Analysis | Upstream operational information |
| PC-PA-015 | AS-IS Property Acquisition and Management Process Analysis | Upstream operational information |
| PC-PA-017 | AS-IS Property Search and Matching Process Analysis | Upstream operational information |
| PC-PA-019 | AS-IS Site Visit Management Process Analysis | Upstream operational information |
| PC-PA-021 | AS-IS Negotiation Management Process Analysis | Upstream operational information |
| PC-PA-023 | AS-IS Transaction Management Process Analysis | Upstream operational information |
| PC-PA-025 | AS-IS Management Reporting Process Analysis | Current document |

## 30. Review and Validation Checklist

| Review ID | Validation Item | Status |
|---|---|---|
| MR-VAL-001 | Reporting process ownership confirmed | Pending |
| MR-VAL-002 | Existing report catalogue identified | Pending |
| MR-VAL-003 | Reporting frequency confirmed | Pending |
| MR-VAL-004 | Operational data sources identified | Pending |
| MR-VAL-005 | Data collection responsibilities confirmed | Pending |
| MR-VAL-006 | Report preparation activities validated | Pending |
| MR-VAL-007 | KPI definitions and formulas validated | Pending |
| MR-VAL-008 | KPI targets and thresholds confirmed | Pending |
| MR-VAL-009 | Management review process validated | Pending |
| MR-VAL-010 | Management action tracking approach confirmed | Pending |
| MR-VAL-011 | Report distribution and access requirements confirmed | Pending |
| MR-VAL-012 | Reporting exceptions and controls reviewed | Pending |
| MR-VAL-013 | Reporting improvement opportunities prioritized | Pending |

## 31. Conclusion

Management reporting provides an essential mechanism for consolidating operational information and supporting management oversight within Vaishnavi Realty.

The analysis identifies four connected processes covering operational data collection, report preparation, KPI monitoring and management review.

A key consideration for PropConnect is to establish a consistent information foundation across operational modules so that management reports can be generated from reliable and traceable records.

The future-state process should reduce dependence on fragmented information sources, improve reporting consistency, provide timely operational visibility and strengthen accountability for management actions.

The next process group to be analysed is **PG-013 – User and Access Administration**, which will examine user administration, role assignment, permission management and access lifecycle activities.

---

**Document End**
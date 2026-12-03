# Cross-Process Gap Dependency and Root Cause Analysis

| Document Attribute | Details |
|---|---|
| Document ID | PC-PA-071 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Cross-Process Gap Dependency and Root Cause Analysis |
| Version | 1.0 |
| Created Date | 09 January 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Status | Draft – For Analysis and Validation |
| Review Status | Pending Review |
| Approval Status | Pending Approval |
| Classification | Project Working Document |

---

## 1. Purpose

This document evaluates the relationships between candidate process gaps identified across the 13 PropConnect process groups.

The individual gap assessments identify improvement opportunities within specific business processes. However, many of these opportunities are connected through shared business information, responsibilities, activities, process handoffs and system capabilities.

Addressing an individual gap without considering its dependencies may result in incomplete solutions, duplicated functionality or unresolved downstream issues.

The purpose of this analysis is to:

- Identify common root-cause themes across process groups.
- Examine dependencies between candidate gaps.
- Identify upstream and downstream process impacts.
- Highlight shared capabilities that may address multiple gaps.
- Identify potential root causes requiring further investigation.
- Support cross-process prioritization and improvement planning.
- Provide inputs for requirements analysis and solution design.

## 2. Analysis Scope

The analysis covers all 13 process groups and the consolidated candidate gap register.

| Process Group | Process Name | Source Gap Assessment |
|---|---|---|
| PG-001 | Property Acquisition and Management | PC-PA-058 |
| PG-002 | Property Owner and Seller Management | PC-PA-059 |
| PG-003 | Customer Management | PC-PA-060 |
| PG-004 | Enquiry Management | PC-PA-061 |
| PG-005 | Lead and Opportunity Management | PC-PA-062 |
| PG-006 | Agent Assignment and Coordination | PC-PA-063 |
| PG-007 | Follow-up Management | PC-PA-064 |
| PG-008 | Property Search and Matching | PC-PA-065 |
| PG-009 | Site Visit Management | PC-PA-066 |
| PG-010 | Negotiation Management | PC-PA-067 |
| PG-011 | Transaction Management | PC-PA-068 |
| PG-012 | Management Reporting | PC-PA-069 |
| PG-013 | User and Access Administration | PC-PA-070 |

**Primary reference:** PC-PA-057 – Consolidated Gap Register, Version 1.1.

## 3. Analysis Methodology

The analysis uses four complementary perspectives.

### 3.1 Cross-Process Dependency Analysis

Identifies how one process depends on information, decisions, outputs or activities from another process.

### 3.2 Common Root-Cause Analysis

Groups related candidate gaps under broader root-cause hypotheses.

### 3.3 Impact Propagation Analysis

Examines how a deficiency in one process may affect downstream activities, customer experience, operational control and management reporting.

### 3.4 Shared Capability Identification

Identifies reusable business and system capabilities that may address multiple related gaps.

Root causes documented here are analytical hypotheses. They must be confirmed through appropriate stakeholder validation and evidence before being treated as established causes.

## 4. Cross-Process Business Architecture

The following business lifecycle illustrates the major process relationships.

1. Property and owner information is captured and maintained.
2. Customer information is established and maintained.
3. Customer enquiries are received and recorded.
4. Qualified enquiries progress into leads.
5. Opportunities are created and managed.
6. Agents are assigned and coordinated.
7. Follow-up activities are scheduled and monitored.
8. Property requirements are matched with available properties.
9. Site visits are coordinated.
10. Commercial negotiations are recorded and managed.
11. Transactions are coordinated through relevant milestones.
12. Management information is consolidated for operational oversight.
13. User access and administrative controls operate across all activities.

PG-013 is a cross-cutting governance process rather than a sequential business lifecycle step. PG-012 similarly receives information from multiple process groups.

## 5. Common Root-Cause Themes

The following themes consolidate related candidate root causes identified across the individual assessments.

### 5.1 Root-Cause Register

| Root Cause ID | Root-Cause Theme | Description | Related Process Groups |
|---|---|---|---|
| CRCA-001 | Lack of Standardized Data Capture | Information may require consistent fields, formats and validation rules across records | PG-001, PG-002, PG-003, PG-004, PG-005, PG-008, PG-011 |
| CRCA-002 | Weak Record Identity and Relationship Management | Business records require reliable unique identification and relationship tracking | PG-001, PG-002, PG-003, PG-004, PG-005, PG-011 |
| CRCA-003 | Inconsistent Lifecycle and Status Governance | Process stages, transitions and closure conditions require standardized definitions | PG-001, PG-002, PG-003, PG-004, PG-005, PG-007, PG-009, PG-010, PG-011 |
| CRCA-004 | Unclear Ownership and Accountability | Responsibilities for records, activities, approvals and handoffs require explicit ownership | PG-004, PG-005, PG-006, PG-007, PG-009, PG-010, PG-011 |
| CRCA-005 | Fragmented Activity and Communication History | Business interactions and follow-up actions require centralized traceability | PG-003, PG-004, PG-005, PG-007, PG-009, PG-010, PG-011 |
| CRCA-006 | Insufficient Exception and Escalation Governance | Exceptions, overdue activities, blockers and delays require defined monitoring and escalation | PG-004, PG-006, PG-007, PG-009, PG-010, PG-011 |
| CRCA-007 | Inadequate Cross-Process Handoff Control | Information and responsibility transfers require structured handoff conditions | PG-004, PG-005, PG-006, PG-008, PG-009, PG-010, PG-011 |
| CRCA-008 | Inconsistent Data Quality and Information Governance | Data completeness, accuracy, source traceability and change history require governance | PG-001, PG-002, PG-003, PG-004, PG-005, PG-011, PG-012 |
| CRCA-009 | Limited Operational Visibility and Performance Measurement | Managers require reliable operational status, workload and performance information | PG-004, PG-005, PG-006, PG-007, PG-009, PG-010, PG-011, PG-012 |
| CRCA-010 | Inadequate Access and Security Governance | User lifecycle, role permissions, record visibility and administrative actions require controlled management | PG-001 to PG-013 |
| CRCA-011 | Limited Process Automation and Workflow Support | Repetitive activities, reminders, validation and monitoring may benefit from system-supported workflows | PG-001, PG-004, PG-006, PG-007, PG-009, PG-011, PG-012 |
| CRCA-012 | Inconsistent Business Rule and Decision Governance | Eligibility, qualification, matching, approval and closure decisions require explicit rules | PG-001, PG-004, PG-005, PG-008, PG-009, PG-010, PG-011 |

### 5.2 Root-Cause Interpretation

The root-cause themes suggest that the improvement effort should not be limited to creating individual screens or isolated process features.

A number of gaps may be addressed through common platform capabilities such as:

- Shared customer and property records.
- Configurable lifecycle and status controls.
- Centralized activity and interaction history.
- Role-based access and record ownership.
- Reusable notifications and escalation mechanisms.
- Consistent reporting definitions and data sources.
- Common audit and change-history controls.

These are proposed improvement directions, not confirmed technical decisions.

## 6. Cross-Process Dependency Register

The following dependencies identify relationships that should be considered when designing and implementing improvements.

| Dependency ID | Upstream Process | Downstream Process | Dependency Description | Potential Impact |
|---|---|---|---|---|
| CPD-001 | PG-001 | PG-008 | Property information and availability support matching | Incorrect or incomplete property information may affect matching |
| CPD-002 | PG-001 | PG-009 | Property readiness and access information support visit coordination | Visit planning may be affected by outdated property details |
| CPD-003 | PG-002 | PG-001 | Owner relationships support property information management | Incorrect owner-property links may affect record reliability |
| CPD-004 | PG-003 | PG-004 | Customer information supports enquiry association | Duplicate or incomplete customer records may affect enquiry handling |
| CPD-005 | PG-004 | PG-005 | Qualified enquiries provide inputs for lead creation | Incomplete qualification information may affect lead conversion |
| CPD-006 | PG-005 | PG-006 | Lead and opportunity ownership informs agent allocation | Assignment may lack relevant business context |
| CPD-007 | PG-006 | PG-007 | Agent assignment determines activity responsibility | Follow-up accountability may be unclear |
| CPD-008 | PG-003, PG-005 | PG-008 | Customer requirements and opportunities support property matching | Incomplete requirements may reduce matching suitability |
| CPD-009 | PG-008 | PG-009 | Selected property matches provide inputs for site visits | Visit requests may lack validated property references |
| CPD-010 | PG-009 | PG-007 | Visit outcomes may generate follow-up activities | Post-visit actions may not be consistently tracked |
| CPD-011 | PG-009 | PG-010 | Visit feedback may influence negotiation readiness | Negotiation may lack structured visit outcomes |
| CPD-012 | PG-010 | PG-011 | Negotiation outcome and accepted commercial terms support transaction initiation | Transaction records may lack complete handoff information |
| CPD-013 | PG-011 | PG-012 | Transaction milestones and outcomes support reporting | Incomplete transaction records may affect reports |
| CPD-014 | PG-001 to PG-011 | PG-012 | Operational records provide reporting data | Inconsistent data may affect management information |
| CPD-015 | PG-013 | PG-001 to PG-012 | User permissions govern access to business information | Incorrect permissions may expose or restrict information |
| CPD-016 | PG-003, PG-004, PG-005 | PG-007 | Customer and opportunity records provide activity context | Activities may become disconnected from business outcomes |
| CPD-017 | PG-006 | PG-009 | Agent availability and assignment support visit coordination | Scheduling conflicts may occur |
| CPD-018 | PG-010 | PG-005 | Negotiation outcomes may update opportunity progress | Pipeline information may become inconsistent |
| CPD-019 | PG-001, PG-002, PG-003 | PG-011 | Property, owner and customer references support transaction records | Transaction relationships may be incomplete |
| CPD-020 | PG-007 | PG-012 | Activity completion and overdue status support operational reporting | Follow-up reports may be unreliable without consistent activity data |

## 7. Dependency Chain Analysis

### 7.1 Customer Enquiry to Transaction Chain

**Dependency Chain:**

Customer Management → Enquiry Management → Lead and Opportunity Management → Agent Assignment → Follow-up Management → Property Matching → Site Visit → Negotiation → Transaction Management

Potential impact:

- Incorrect customer identification may affect enquiry records.
- Incomplete enquiry information may affect qualification.
- Unclear lead ownership may affect follow-up responsibility.
- Incomplete requirements may affect matching.
- Missing visit outcomes may affect negotiation readiness.
- Incomplete negotiation handoff information may affect transaction coordination.

**Improvement implication:** A connected business record model and controlled process handoffs are important across the customer-to-transaction lifecycle.

### 7.2 Property Information to Customer Matching Chain

**Dependency Chain:**

Property Acquisition → Owner Relationship Management → Property Search and Matching → Site Visit Management

Potential impact:

- Incomplete property information may affect filtering.
- Incorrect owner-property relationships may affect coordination.
- Outdated availability may result in unsuitable recommendations.
- Missing readiness information may affect visit planning.

**Improvement implication:** Property records, owner relationships, availability and readiness information should be maintained as related but distinct information entities.

### 7.3 Follow-up and Agent Accountability Chain

**Dependency Chain:**

Agent Assignment → Follow-up Management → Opportunity Progression → Management Reporting

Potential impact:

- Unclear agent ownership may affect activity responsibility.
- Missing due dates may affect overdue monitoring.
- Inconsistent activity outcomes may affect opportunity visibility.
- Incomplete activity records may affect operational reports.

**Improvement implication:** Agent ownership, activity assignment, completion outcomes and escalation controls should be designed consistently.

### 7.4 Negotiation to Transaction Chain

**Dependency Chain:**

Opportunity Management → Negotiation Management → Transaction Management → Management Reporting

Potential impact:

- Incomplete opportunity information may affect negotiation initiation.
- Missing offer versions may affect commercial history.
- Unstructured negotiation outcomes may affect transaction handoff.
- Incomplete transaction milestones may affect reporting.

**Improvement implication:** Negotiation and transaction records should be linked, while maintaining distinct lifecycle stages and responsibilities.

### 7.5 Cross-Process Security Chain

**Dependency Chain:**

User and Access Administration → All Operational Process Groups → Management Reporting

Potential impact:

- Incorrect role permissions may expose sensitive records.
- Inappropriate record-level access may restrict legitimate work.
- Deactivated accounts may retain inappropriate access if revocation is not controlled.
- Administrative actions may lack traceability.

**Improvement implication:** Access control, account lifecycle, auditability and reporting restrictions should be treated as shared platform controls.

## 8. Impact Propagation Assessment

| Impact ID | Originating Area | Potential Downstream Impact | Business Consequence |
|---|---|---|---|
| IMP-001 | Customer data quality | Enquiry, lead, matching, visit and transaction records | Inconsistent customer information |
| IMP-002 | Property data quality | Matching, site visits and transactions | Unsuitable recommendations or coordination issues |
| IMP-003 | Enquiry qualification | Lead and opportunity management | Incomplete pipeline information |
| IMP-004 | Agent assignment | Follow-ups and site visits | Unclear operational accountability |
| IMP-005 | Follow-up tracking | Opportunity progression and reporting | Reduced visibility of customer engagement |
| IMP-006 | Property matching | Site visits and negotiations | Potentially unsuitable property recommendations |
| IMP-007 | Site visit outcomes | Follow-up and negotiation | Missing next actions or customer feedback |
| IMP-008 | Negotiation records | Transaction management | Incomplete commercial handoff |
| IMP-009 | Transaction milestones | Management reporting | Inaccurate transaction progress visibility |
| IMP-010 | Reporting data quality | Management decisions | Reduced confidence in performance information |
| IMP-011 | Access governance | All operational records | Unauthorized access or restricted work |
| IMP-012 | Process ownership | Multiple operational activities | Delayed or unaccountable handoffs |

These impacts describe potential consequences and require confirmation against actual business priorities and operating conditions.

## 9. Shared Capability Opportunities

The following capabilities may address multiple related gaps and should be considered during solution design.

| Capability ID | Shared Capability | Description | Related Process Groups |
|---|---|---|---|
| SCC-001 | Centralized Customer Record Management | Shared customer identity, contact details, roles and interaction history | PG-003, PG-004, PG-005, PG-007, PG-008, PG-009, PG-010, PG-011 |
| SCC-002 | Centralized Property Record Management | Unique property records, attributes, availability and readiness information | PG-001, PG-008, PG-009, PG-010, PG-011 |
| SCC-003 | Owner and Property Relationship Management | Structured relationships between owners, representatives and properties | PG-001, PG-002, PG-011 |
| SCC-004 | Configurable Workflow and Status Management | Standardized lifecycle stages, transitions and closure controls | PG-001 to PG-011 |
| SCC-005 | Assignment and Ownership Management | Record ownership, agent allocation, reassignment and responsibility | PG-004, PG-005, PG-006, PG-007, PG-009, PG-010, PG-011 |
| SCC-006 | Activity and Follow-up Management | Tasks, reminders, outcomes, due dates and escalation | PG-003, PG-004, PG-005, PG-006, PG-007, PG-009, PG-010, PG-011 |
| SCC-007 | Notification and Escalation Management | Configurable notifications, reminders and overdue alerts | PG-004, PG-006, PG-007, PG-009, PG-010, PG-011 |
| SCC-008 | Process Handoff Management | Controlled information transfer between related processes | PG-004, PG-005, PG-006, PG-008, PG-009, PG-010, PG-011 |
| SCC-009 | Centralized Interaction History | Traceable customer and business communications | PG-003, PG-004, PG-005, PG-007, PG-009, PG-010, PG-011 |
| SCC-010 | Reporting and KPI Framework | Shared reporting definitions, filters, dashboards and measures | PG-001 to PG-013 |
| SCC-011 | Role-Based Access Control | Role permissions, record visibility and administrative controls | PG-001 to PG-013 |
| SCC-012 | Audit and Change History | Traceable record changes and administrative activity | PG-001 to PG-013 |
| SCC-013 | Business Rule Configuration | Reusable rules for eligibility, qualification, status and approvals | PG-001, PG-004, PG-005, PG-008, PG-009, PG-010, PG-011 |
| SCC-014 | Data Quality and Validation Framework | Required fields, formats, duplicate checks and data integrity controls | PG-001, PG-002, PG-003, PG-004, PG-005, PG-011, PG-012 |

These capabilities are candidate solution components. Their technical implementation and delivery boundaries will be assessed during solution design.

## 10. Cross-Process Risk Assessment

| Risk ID | Risk Description | Potential Impact | Recommended Response |
|---|---|---|---|
| CPR-001 | Process improvements are designed independently without shared data definitions | Duplicate records and inconsistent information | Define shared data entities and ownership |
| CPR-002 | Process handoffs are not designed with explicit entry and exit conditions | Incomplete or delayed downstream activities | Define handoff criteria and required information |
| CPR-003 | Common capabilities are duplicated across modules | Higher complexity and maintenance effort | Identify reusable capabilities |
| CPR-004 | User access is considered only during final development | Security and privacy gaps | Include access requirements in early analysis |
| CPR-005 | KPI definitions differ between dashboards and reports | Inconsistent management decisions | Establish centralized KPI governance |
| CPR-006 | Root-cause hypotheses are treated as verified findings | Incorrect improvement decisions | Validate causes with evidence |
| CPR-007 | Priority is based only on individual process impact | Cross-process dependencies may be overlooked | Evaluate end-to-end impact |
| CPR-008 | External transaction responsibilities are incorrectly assigned to the platform | Legal, financial or operational boundary risks | Preserve consultancy coordination boundaries |
| CPR-009 | Changes to shared entities affect multiple modules | Regression and data consistency issues | Establish impact assessment and testing controls |
| CPR-010 | Business rules are implemented without appropriate approval | Incorrect or inconsistent business decisions | Establish business rule ownership and approval |

## 11. Preliminary Improvement Prioritization Considerations

Cross-process prioritization should consider more than the individual gap priority.

The following dimensions are proposed:

| Dimension | Assessment Consideration |
|---|---|
| Business Impact | Effect on customer service, operational continuity and business outcomes |
| Process Criticality | Importance of the affected business process |
| Dependency Criticality | Number and importance of dependent processes |
| Data Integrity | Effect on record accuracy and traceability |
| Security and Control | Effect on confidentiality, access and accountability |
| Implementation Dependency | Whether another capability must be implemented first |
| Delivery Complexity | Indicative effort and technical complexity |
| Initial Release Relevance | Whether the capability is required for the intended initial release |

### 11.1 Suggested Prioritization Sequence

The following is an initial analysis sequence, not an approved delivery commitment.

| Sequence | Improvement Area | Rationale |
|---|---|---|
| 1 | Shared data and record integrity | Supports reliable records across the platform |
| 2 | User access and security governance | Provides foundational protection for business information |
| 3 | Core process lifecycle and status governance | Supports consistent process execution |
| 4 | Customer, property and relationship management | Establishes reliable operational information |
| 5 | Enquiry, lead and opportunity management | Supports the customer acquisition lifecycle |
| 6 | Agent assignment and follow-up capabilities | Supports accountability and coordination |
| 7 | Property matching and site visit coordination | Supports property discovery and customer engagement |
| 8 | Negotiation and transaction coordination | Supports progression toward transaction outcomes |
| 9 | Reporting and management information | Builds visibility from reliable operational data |

The sequence reflects logical capability dependencies. It does not replace formal MoSCoW prioritization or the approved Agile backlog.

## 12. Validation Requirements

The following activities are recommended before finalizing the cross-process analysis:

1. Review dependency relationships with relevant process representatives.
2. Confirm which shared capabilities are required.
3. Validate root-cause hypotheses using evidence.
4. Confirm the impact of upstream data quality on downstream processes.
5. Review whether candidate gaps overlap or should remain separate.
6. Confirm ownership of shared data and business rules.
7. Identify dependencies that may affect delivery sequencing.
8. Confirm which improvements are relevant to the initial release.
9. Validate the impact on reporting and KPI definitions.
10. Record decisions and update the consolidated gap register where necessary.

### 12.1 Validation Record

| Validation ID | Validation Area | Required Outcome | Status |
|---|---|---|---|
| CPV-001 | Shared data dependencies | Confirm key record relationships | Pending |
| CPV-002 | Process handoffs | Confirm handoff conditions and ownership | Pending |
| CPV-003 | Root-cause themes | Confirm or revise root-cause hypotheses | Pending |
| CPV-004 | Shared capabilities | Confirm reusable capability requirements | Pending |
| CPV-005 | Security dependencies | Confirm access and audit expectations | Pending |
| CPV-006 | Reporting dependencies | Confirm data and KPI relationships | Pending |
| CPV-007 | Improvement sequence | Review delivery dependency order | Pending |

## 13. Traceability

| Reference | Description |
|---|---|
| PC-PI-001 | Business Context and Organizational Understanding |
| PC-PI-002 | Business Problem Analysis and Statement |
| PC-PI-003 | Business Objectives and Success Measures |
| PC-PI-005 | Project Scope Statement |
| PC-PI-006 | Project Charter |
| PC-BAP-001 | Business Analysis Approach |
| PC-BAP-005 | Requirements Management Plan |
| PC-PA-001 | Business Process Inventory and Analysis Framework |
| PC-PA-029 | To-Be Business Process Framework and Future-State Design Principles |
| PC-PA-056 | Gap Analysis Framework and Assessment Methodology |
| PC-PA-057 | Consolidated Gap Register |
| PC-PA-058 to PC-PA-070 | Individual Process Group Gap Assessments |

## 14. Open Questions

| Question ID | Open Question | Related Area | Status |
|---|---|---|---|
| CP-OQ-001 | Which shared business records should be maintained as authoritative master records? | Data governance | Open |
| CP-OQ-002 | Which process group should own updates to shared customer and property information? | Data ownership | Open |
| CP-OQ-003 | What are the approved conditions for converting enquiries into leads? | PG-004 / PG-005 | Open |
| CP-OQ-004 | Which roles can assign and reassign agents? | PG-006 | Open |
| CP-OQ-005 | Which activity types require automatic reminders or escalation? | PG-007 | Open |
| CP-OQ-006 | Which property attributes are mandatory for matching eligibility? | PG-001 / PG-008 | Open |
| CP-OQ-007 | What information must be captured before a site visit is confirmed? | PG-009 | Open |
| CP-OQ-008 | What internal approvals are required during negotiation? | PG-010 | Open |
| CP-OQ-009 | Which transaction milestones should be monitored by the consultancy? | PG-011 | Open |
| CP-OQ-010 | Which KPIs require management approval and defined targets? | PG-012 | Open |
| CP-OQ-011 | What record-level restrictions should apply to each user role? | PG-013 | Open |
| CP-OQ-012 | Which cross-process capabilities are essential for the initial release? | Solution scope | Open |

## 15. Conclusion

The cross-process analysis demonstrates that the candidate gaps identified across PropConnect are connected through common business information, workflow responsibilities, data governance, process handoffs and reporting needs.

The major improvement themes are:

- Shared customer and property data management.
- Standardized lifecycle and status governance.
- Clear ownership and accountability.
- Centralized interaction and activity history.
- Controlled process handoffs.
- Consistent exception and escalation management.
- Reliable reporting and performance measurement.
- Role-based access and audit governance.

The analysis provides a foundation for the next activity: consolidated gap prioritization and improvement roadmap development.

All root-cause themes and cross-process dependencies remain subject to validation before they are treated as confirmed business findings or approved solution requirements.

## 16. Review and Approval

| Review Role | Responsibility | Status |
|---|---|---|
| Business Analyst | Analysis and consolidation | Prepared |
| Business Owner / Sponsor | Confirm business relevance and root-cause interpretation | Pending |
| Process Representatives | Validate cross-process dependencies | Pending |
| Project Manager / Delivery Lead | Review delivery implications | Pending |
| Solution / Technical Lead | Review shared capability implications | Pending |

### Approval Record

| Approval Role | Name | Decision | Date |
|---|---|---|---|
| Business Owner / Sponsor | To be confirmed | Pending | Pending |
| Project Manager / Delivery Lead | To be confirmed | Pending | Pending |

---

**End of Document**
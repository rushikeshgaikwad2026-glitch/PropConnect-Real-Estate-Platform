# Gap Analysis Framework and Assessment Methodology

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-056 |
| Document Name | Gap Analysis Framework and Assessment Methodology |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 25 December 2026 |
| Status | Draft – For Analysis and Validation |
| Project Stage | Process Analysis – Gap Analysis |
| Document Classification | Business Analysis Framework |
| Related Documents | PC-PA-001, PC-PA-029, PC-PA-003 to PC-PA-028, PC-PA-030 to PC-PA-055 |

---

## 1. Purpose

This document establishes the methodology, assessment criteria, classification standards and documentation structure for conducting gap analysis within the PropConnect project.

The purpose of gap analysis is to systematically compare the documented current-state process models with their proposed future-state designs, identify differences, assess their business implications and recommend appropriate improvement actions.

The framework ensures that gaps are assessed consistently across all 13 business process groups.

It also establishes traceability between:

- Existing business process activities.
- Proposed future-state process capabilities.
- Identified business and operational gaps.
- Root causes and business impacts.
- Recommended improvements.
- Business requirements and solution capabilities.
- Business objectives and expected outcomes.

## 2. Gap Analysis Objectives

The gap analysis exercise has the following objectives:

| Objective ID | Objective | Description |
|---|---|---|
| GAO-001 | Identify Process Gaps | Identify differences between current-state and future-state process activities, responsibilities and workflows. |
| GAO-002 | Identify Functional Gaps | Identify business capabilities required in the future state but not represented in the current-state process model. |
| GAO-003 | Identify Data Gaps | Identify missing, incomplete, duplicated, inconsistent or poorly governed information. |
| GAO-004 | Identify Technology Gaps | Identify limitations in information access, system support, automation and operational visibility. |
| GAO-005 | Identify Role and Responsibility Gaps | Identify unclear ownership, assignment, authorization and accountability requirements. |
| GAO-006 | Identify Control Gaps | Identify missing validation, approval, security, monitoring and audit controls. |
| GAO-007 | Assess Business Impact | Determine the operational, financial, customer, management and compliance implications of each gap. |
| GAO-008 | Establish Improvement Priorities | Rank identified gaps according to business impact, urgency, dependency and implementation considerations. |
| GAO-009 | Recommend Improvement Actions | Define proposed capabilities, process changes and controls required to address identified gaps. |
| GAO-010 | Establish Traceability | Connect identified gaps to business objectives, process designs, requirements and solution components. |

## 3. Gap Analysis Scope

The gap analysis covers all 13 process groups established in the Business Process Inventory and Analysis Framework.

| Process Group | Process Group Name | AS-IS Analysis | To-Be Design |
|---|---|---|---|
| PG-001 | Property Acquisition and Management | PC-PA-015 | PC-PA-030 |
| PG-002 | Property Owner and Seller Management | PC-PA-013 | PC-PA-031 |
| PG-003 | Customer Management | PC-PA-009 | PC-PA-032 |
| PG-004 | Enquiry Management | PC-PA-003 | PC-PA-033 |
| PG-005 | Lead and Opportunity Management | PC-PA-005 | PC-PA-034 |
| PG-006 | Agent Assignment and Coordination | PC-PA-011 | PC-PA-035 |
| PG-007 | Follow-up Management | PC-PA-007 | PC-PA-036 |
| PG-008 | Property Search and Matching | PC-PA-017 | PC-PA-037 |
| PG-009 | Site Visit Management | PC-PA-019 | PC-PA-038 |
| PG-010 | Negotiation Management | PC-PA-021 | PC-PA-039 |
| PG-011 | Transaction Management | PC-PA-023 | PC-PA-040 |
| PG-012 | Management Reporting | PC-PA-025 | PC-PA-041 |
| PG-013 | User and Access Administration | PC-PA-027 | PC-PA-042 |

The corresponding process diagrams are also included as supporting references:

- AS-IS process diagrams: PC-PA-004 to PC-PA-028.
- To-Be process diagrams: PC-PA-043 to PC-PA-055.

The framework covers business process and operational capability differences. Detailed technical architecture gaps, infrastructure assessments and implementation-specific design decisions will be addressed in the appropriate solution design activities.

## 4. Gap Analysis Approach

The gap analysis will follow a structured comparison approach.

### 4.1 Step 1 – Establish the AS-IS Baseline

Review the documented current-state process analysis to identify:

- Existing activities and process stages.
- Process triggers and outcomes.
- Participants and responsibilities.
- Existing information inputs and outputs.
- Manual activities and coordination points.
- Business rules and decision points.
- Existing controls and validation activities.
- Known process limitations and exceptions.
- Performance and reporting considerations.

The AS-IS documentation provides the current-state reference model for this assessment. Any operational detail that has not been validated must remain identifiable as an assumption or item requiring confirmation.

### 4.2 Step 2 – Establish the To-Be Reference

Review the corresponding future-state process design to identify:

- Proposed activities and workflow stages.
- Required business capabilities.
- Proposed role responsibilities.
- Data capture and management requirements.
- Decision rules and validation controls.
- Automation opportunities.
- Exception and escalation handling.
- Reporting and monitoring capabilities.
- Security and audit requirements.

### 4.3 Step 3 – Compare AS-IS and To-Be

Compare each relevant activity, capability, control and information requirement.

The comparison should determine whether the future-state capability is:

- Already represented in the AS-IS reference model.
- Present but requiring improvement.
- Partially supported.
- Missing from the AS-IS reference model.
- Dependent on another process or external party.
- Not applicable to the process.

### 4.4 Step 4 – Identify and Register Gaps

Each meaningful difference must receive a unique Gap ID.

The gap record must include:

- Gap description.
- Related AS-IS capability or limitation.
- Required To-Be capability.
- Gap category.
- Business impact.
- Root-cause hypothesis or confirmed cause.
- Priority.
- Recommended improvement.
- Related process and objective references.
- Validation status.

### 4.5 Step 5 – Assess Impact and Priority

Assess each gap using the impact and prioritization criteria defined in this document.

Priority must reflect business value and operational significance rather than simply the complexity of implementing a solution.

### 4.6 Step 6 – Recommend Improvement Actions

Define the business change or system capability needed to address the gap.

Recommendations should describe the intended business outcome rather than prematurely prescribe a specific technology or implementation method.

### 4.7 Step 7 – Establish Traceability

Connect gaps to:

- Business objectives OBJ-001 to OBJ-009.
- Process group and process identifiers.
- AS-IS analysis documents.
- To-Be process design documents.
- Functional and non-functional requirements.
- User stories and acceptance criteria when defined.
- Solution design components.

### 4.8 Step 8 – Validate and Close Gaps

Review each gap and its recommended action against the agreed future-state capability.

A gap may be considered addressed when the relevant process or solution capability has been implemented and the applicable validation evidence has been recorded.

A proposed design recommendation alone does not constitute implementation or gap closure.

## 5. Gap Classification Framework

Each identified gap must be assigned a primary category. Secondary categories may also be recorded where a gap affects more than one business area.

| Category ID | Gap Category | Description | Example |
|---|---|---|---|
| GAP-CAT-001 | Process Gap | Missing, inconsistent or inefficient process activities, handoffs or workflow controls. | Enquiry status is not consistently updated. |
| GAP-CAT-002 | People and Responsibility Gap | Unclear ownership, role responsibility, workload or accountability. | Follow-up responsibility is not clearly assigned. |
| GAP-CAT-003 | Technology and Automation Gap | Lack of system support, centralized access or appropriate automation. | Property information requires manual searching across records. |
| GAP-CAT-004 | Data and Information Gap | Incomplete, duplicated, inconsistent or inaccessible business information. | Customer details are maintained without a consistent unique identifier. |
| GAP-CAT-005 | Control and Governance Gap | Missing approval, authorization, audit, validation or monitoring controls. | Sensitive transaction information lacks defined access restrictions. |
| GAP-CAT-006 | Reporting and Performance Gap | Lack of reliable performance measures, operational visibility or reporting. | Management cannot easily identify overdue follow-up activities. |
| GAP-CAT-007 | Integration and Dependency Gap | Missing coordination between processes, systems or external participants. | Transaction progress depends on information from external parties. |
| GAP-CAT-008 | Customer Experience Gap | Process limitations affecting response, communication, transparency or service consistency. | Customers may not receive timely updates on enquiry progress. |

## 6. Gap Status Classification

The following classifications will be used to describe the relationship between AS-IS and To-Be capabilities.

| Status ID | Status | Definition |
|---|---|---|
| GAP-STS-001 | Existing Capability | The relevant capability is already represented in the AS-IS reference model and meets the proposed need without a material change. |
| GAP-STS-002 | Enhancement Required | The capability exists but requires improvement. |
| GAP-STS-003 | Partial Capability | Some elements exist, but additional activities, controls or functionality are needed. |
| GAP-STS-004 | Missing Capability | The required future-state capability is not represented in the AS-IS reference model. |
| GAP-STS-005 | External Dependency | The capability depends partly or fully on an external participant, service or process. |
| GAP-STS-006 | Not Applicable | The proposed capability does not apply to the assessed process. |
| GAP-STS-007 | Pending Validation | Available information is insufficient to determine the gap status confidently. |

A status of Existing Capability does not automatically mean that no improvement opportunity exists. The capability must still be assessed against the To-Be requirements.

## 7. Business Impact Assessment

Each gap must be assessed across relevant business impact dimensions.

| Impact Dimension | Assessment Consideration |
|---|---|
| Operational Efficiency | Does the gap create avoidable manual work, repeated activities or processing delays? |
| Customer Experience | Does the gap affect response time, communication quality or service consistency? |
| Business Visibility | Does the gap reduce management's ability to monitor activities and performance? |
| Data Quality | Does the gap affect completeness, accuracy, consistency or accessibility of information? |
| Accountability | Does the gap create unclear ownership or responsibility? |
| Financial Impact | Could the gap affect revenue opportunities, operating costs or transaction coordination? |
| Security and Governance | Could the gap expose information or weaken authorization, monitoring and accountability? |
| Scalability | Could the gap make business operations more difficult as activity volumes increase? |

### 7.1 Impact Rating Scale

| Rating | Level | Definition |
|---|---|---|
| 1 | Low | Limited business impact; manageable through existing practices. |
| 2 | Moderate | Noticeable operational inconvenience or localized inefficiency. |
| 3 | High | Significant impact on business operations, service consistency or management visibility. |
| 4 | Critical | Potentially severe impact on important business operations, sensitive information or business continuity. |

Impact scores are assessment indicators, not measured operational results.

## 8. Gap Priority Assessment

Gap priority will be determined using business impact, urgency, dependency and implementation considerations.

### 8.1 Priority Classification

| Priority | Classification | Description |
|---|---|---|
| P1 | Critical | A gap requiring immediate attention because of substantial business, security, control or operational implications. |
| P2 | High | A gap with significant business impact that should be addressed early in the solution roadmap. |
| P3 | Medium | A gap that provides meaningful improvement but can be scheduled according to delivery dependencies and available capacity. |
| P4 | Low | A gap with limited immediate impact that may be addressed in a later enhancement. |

### 8.2 Prioritization Considerations

The Business Analyst should consider:

1. Business objective alignment.
2. Operational impact.
3. Customer impact.
4. Risk exposure.
5. Regulatory or governance implications where applicable.
6. Dependency on other process improvements.
7. Frequency and significance of the affected activity.
8. Implementation complexity.
9. Availability of alternative controls.
10. Expected business benefit.

Priority must not be assigned solely from an assumed financial value or unverified operational frequency.

### 8.3 Priority Governance

- P1 gaps should be escalated for appropriate management review.
- P2 gaps should receive early consideration in release planning.
- P3 gaps should be evaluated against dependencies and delivery capacity.
- P4 gaps should be retained in the improvement backlog where appropriate.

Final prioritization requires the relevant decision-making authority.

## 9. Root Cause Assessment

Where sufficient information is available, the Business Analyst should investigate the underlying cause of each identified gap.

The following root-cause categories will be used:

| Category | Investigation Area |
|---|---|
| People | Skills, role clarity, workload, training and accountability. |
| Process | Workflow design, handoffs, approvals, exceptions and process standardization. |
| Technology | System capabilities, automation, accessibility and integration. |
| Data | Information completeness, ownership, duplication, consistency and quality. |
| Governance | Policies, controls, approval structures and decision rights. |
| Measurement | KPI definitions, performance monitoring, reporting and management review. |

Root-cause conclusions must be distinguished from hypotheses.

If the cause has not been established, it should be recorded as a suspected or potential cause requiring validation.

## 10. Gap Register – Standard Template

All identified gaps must be recorded using the following structure.

| Field | Description |
|---|---|
| Gap ID | Unique identifier in the format GAP-XXX. |
| Process Group ID | Related process group, PG-001 to PG-013. |
| Process ID | Relevant process identifier where applicable. |
| Gap Title | Short descriptive title. |
| AS-IS Reference | Current-state process capability or limitation. |
| To-Be Reference | Required future-state capability. |
| Gap Description | Clear explanation of the difference. |
| Primary Category | Main gap classification. |
| Secondary Category | Additional relevant classifications. |
| Gap Status | Existing, enhancement, partial, missing, external dependency, not applicable or pending validation. |
| Root Cause | Confirmed cause or hypothesis requiring validation. |
| Business Impact | Description of affected business outcomes. |
| Impact Rating | Rating from 1 to 4. |
| Priority | P1, P2, P3 or P4. |
| Recommended Action | Proposed business or system improvement. |
| Related Objective | Relevant objective ID. |
| Requirement Reference | Related requirement ID when available. |
| Dependency | Related process, team, external party or technical dependency. |
| Validation Status | Draft, under review, validated, rejected or pending validation. |
| Closure Evidence | Evidence required to confirm the gap has been addressed. |

## 11. Gap Identifier and Traceability Standards

### 11.1 Gap Identifier

Gap records will use the following identifier format:

`GAP-001`, `GAP-002`, `GAP-003` and so on.

Each Gap ID must be unique across the project.

### 11.2 Traceability Structure

The following relationship should be maintained:

```text
Business Problem
      |
      v
Business Objective
      |
      v
AS-IS Process
      |
      v
Identified Gap
      |
      v
To-Be Process Capability
      |
      v
Business Requirement
      |
      v
User Story and Acceptance Criteria
      |
      v
Solution Component
      |
      v
Testing and Validation Evidence
```

Not every gap will necessarily have a one-to-one relationship with a single requirement or solution component. Many-to-many relationships should be recorded where appropriate.

### 11.3 Reference Standards

| Reference Type | Format | Example |
|---|---|---|
| Business Objective | OBJ-XXX | OBJ-004 |
| Process Group | PG-XXX | PG-007 |
| Process | PR-XXX | PR-025 |
| Gap | GAP-XXX | GAP-001 |
| Functional Requirement | FR-XXX | FR-001 |
| Non-Functional Requirement | NFR-XXX | NFR-001 |
| User Story | US-XXX | US-001 |
| Acceptance Criterion | AC-XXX | AC-001 |

## 12. Gap Analysis Deliverables

The gap analysis activity is expected to produce the following deliverables.

| Deliverable ID | Deliverable | Purpose |
|---|---|---|
| GA-DEL-001 | Gap Analysis Framework | Establishes assessment methodology and standards. |
| GA-DEL-002 | Consolidated Gap Register | Provides a centralized list of identified gaps. |
| GA-DEL-003 | Process-Level Gap Assessments | Documents detailed AS-IS versus To-Be comparisons. |
| GA-DEL-004 | Gap Impact and Priority Assessment | Evaluates business significance and implementation priority. |
| GA-DEL-005 | Root Cause Assessment | Documents confirmed and potential causes. |
| GA-DEL-006 | Improvement Recommendation Register | Defines proposed actions for addressing gaps. |
| GA-DEL-007 | Gap-to-Requirement Traceability Matrix | Connects gaps with future requirements. |
| GA-DEL-008 | Gap Analysis Summary and Findings | Summarizes important findings and recommended next steps. |

## 13. Gap Analysis Governance and Responsibilities

| Role | Responsibility |
|---|---|
| Business Analyst | Performs comparisons, identifies gaps, assesses impact, documents recommendations and maintains traceability. |
| Business Owner / Sponsor | Provides business direction and reviews significant business implications. |
| Sales Manager | Reviews sales and opportunity-related process gaps. |
| Operations Coordinator | Reviews coordination, process execution and operational control gaps. |
| Real Estate Agent | Provides process-level feedback on assigned activities and workflow practicality. |
| Project Manager / Delivery Lead | Considers dependencies, delivery implications and prioritization. |
| Development Team | Provides technical feasibility input when solution implications are assessed. |
| QA Team | Supports validation criteria and testability considerations. |
| System Administrator | Provides input on access, security and administration requirements. |

These are proposed responsibilities. Specific assignment and approval authority must be established through project governance.

## 14. Review and Validation Criteria

A gap assessment should be considered ready for review when:

- The AS-IS reference is identified.
- The corresponding To-Be reference is identified.
- The difference is clearly explained.
- The gap category is appropriate.
- The business impact is documented.
- Root cause is distinguished from assumption.
- Priority has a documented rationale.
- Recommended action addresses the identified gap.
- Relevant dependencies are identified.
- Traceability references are included.
- Validation status is recorded.

A gap should not be marked as validated solely because it has been documented.

Validation requires review against appropriate business evidence and the relevant decision authority.

## 15. Assumptions

| Assumption ID | Description | Status |
|---|---|---|
| GA-ASM-001 | The 13 process groups established in PC-PA-001 represent the agreed analysis structure for the current project scope. | To Be Confirmed |
| GA-ASM-002 | Existing AS-IS process analyses provide the reference models for comparison. | Pending Validation |
| GA-ASM-003 | To-Be process designs represent proposed future-state capabilities. | Draft |
| GA-ASM-004 | Gap prioritization will be reviewed against business value and delivery dependencies. | Proposed |
| GA-ASM-005 | Detailed technical feasibility will be assessed during solution design. | Proposed |
| GA-ASM-006 | Final gap validation requires appropriate business review. | Pending Confirmation |

## 16. Constraints

| Constraint ID | Description |
|---|---|
| GA-CON-001 | Operational baseline data has not been established for calculating actual improvement percentages. |
| GA-CON-002 | Detailed stakeholder validation is required before unconfirmed current-state assumptions can be treated as verified facts. |
| GA-CON-003 | Technical architecture and platform decisions are not finalized at this stage. |
| GA-CON-004 | External service and third-party dependencies may limit the capabilities that can be delivered directly through PropConnect. |
| GA-CON-005 | Gap prioritization may change as business requirements and solution feasibility are refined. |

## 17. Dependencies

| Dependency ID | Description |
|---|---|
| GA-DEP-001 | Business Process Inventory and Analysis Framework – PC-PA-001. |
| GA-DEP-002 | AS-IS Process Analyses – PC-PA-003 to PC-PA-028. |
| GA-DEP-003 | To-Be Business Process Framework – PC-PA-029. |
| GA-DEP-004 | To-Be Process Designs – PC-PA-030 to PC-PA-042. |
| GA-DEP-005 | To-Be Process Diagrams – PC-PA-043 to PC-PA-055. |
| GA-DEP-006 | Business Objectives and Success Measures – PC-PI-003. |
| GA-DEP-007 | Business Analysis Approach and Requirements Management Plan – PC-BAP-001 and PC-BAP-005. |

## 18. Risks

| Risk ID | Risk | Potential Impact | Mitigation |
|---|---|---|---|
| GA-RSK-001 | Gaps are identified from unvalidated assumptions. | Incorrect recommendations or priorities. | Clearly identify assumptions and obtain validation. |
| GA-RSK-002 | Gap descriptions are too broad. | Difficulty defining requirements and solution actions. | Use process-level comparison and unique gap identifiers. |
| GA-RSK-003 | Duplicate gaps are recorded across related processes. | Inflated gap counts and inconsistent prioritization. | Maintain a consolidated register and cross-process references. |
| GA-RSK-004 | Technical solutions are prescribed before business needs are understood. | Rework and unnecessary implementation complexity. | Document business capabilities before solution design. |
| GA-RSK-005 | Business impacts are assigned without supporting evidence. | Misleading prioritization. | Record assessment rationale and evidence limitations. |
| GA-RSK-006 | Cross-process dependencies are overlooked. | Incomplete future-state design. | Assess end-to-end handoffs and maintain dependency references. |

## 19. Planned Gap Analysis Sequence

The gap analysis will be completed through the following activities:

| Sequence | Activity | Expected Output |
|---|---|---|
| 1 | Establish assessment methodology | Gap Analysis Framework |
| 2 | Create consolidated gap register structure | Master Gap Register |
| 3 | Assess property and owner-related processes | PG-001 and PG-002 Gap Assessments |
| 4 | Assess customer and enquiry processes | PG-003 and PG-004 Gap Assessments |
| 5 | Assess lead, agent and follow-up processes | PG-005, PG-006 and PG-007 Gap Assessments |
| 6 | Assess matching and site visit processes | PG-008 and PG-009 Gap Assessments |
| 7 | Assess negotiation and transaction processes | PG-010 and PG-011 Gap Assessments |
| 8 | Assess reporting and access administration | PG-012 and PG-013 Gap Assessments |
| 9 | Consolidate and prioritize gaps | Prioritized Gap Register |
| 10 | Prepare improvement recommendations and traceability | Improvement Recommendation and Traceability Matrices |
| 11 | Summarize findings | Gap Analysis Summary |

The sequence may be refined as dependencies and assessment findings emerge.

## 20. Conclusion

This framework establishes a consistent and traceable approach for assessing differences between the documented AS-IS process models and the proposed To-Be process designs within PropConnect.

The methodology is intended to ensure that improvement opportunities are identified systematically, evaluated using business-oriented criteria and translated into actionable requirements and solution considerations.

The next activity is to establish the consolidated Gap Register, which will serve as the central record for all identified process, capability, data, technology, control and performance gaps.

---

## 21. Review and Approval

| Role | Name | Review Status |
|---|---|---|
| Business Analyst | Rushikesh Gaikwad | Prepared |
| Business Owner / Sponsor | To Be Confirmed | Pending Review |
| Sales Manager | To Be Confirmed | Pending Review |
| Operations Coordinator | To Be Confirmed | Pending Review |

**Document Status:** Draft – For Analysis and Validation

**Next Document:** 02-Consolidated-Gap-Register.md
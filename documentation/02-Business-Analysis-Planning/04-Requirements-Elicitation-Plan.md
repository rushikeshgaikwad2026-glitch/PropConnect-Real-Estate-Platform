# REQUIREMENTS ELICITATION PLAN

## PropConnect – Real Estate Consultancy Operations Management Platform

---

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect |
| Client Organization | Vaishnavi Realty |
| Document Title | Requirements Elicitation Plan |
| Document ID | PC-BAP-004 |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 0.1 |
| Document Status | Initial Draft |
| Project Stage | Business Analysis Planning |
| Review Status | Pending Review |
| Approval Status | Pending Approval |
| Reference Documents | PC-PI-001 through PC-PI-006; PC-BAP-001 through PC-BAP-003 |

---

# 1. Introduction

## 1.1 Purpose

The purpose of this Requirements Elicitation Plan is to define the structured approach for identifying, obtaining, analyzing and documenting business and stakeholder information required for the PropConnect initiative.

The document establishes the elicitation objectives, scope, information areas, techniques, preparation activities, proposed question sets, stakeholder participation, expected outputs and documentation standards.

It provides a consistent framework for conducting elicitation activities across the business functions included in the proposed platform.

## 1.2 Background

PropConnect is a proposed Real Estate Consultancy Operations Management Platform for the simulated business scenario of Vaishnavi Realty, Kharadi, Pune.

The project aims to support residential property consultancy operations through a centralized web-based platform.

The Project Initiation phase identified preliminary business problems and objectives across property information management, customer management, enquiries, leads, agent coordination, follow-ups, site visits, negotiations, transaction tracking and management reporting.

The Business Analysis Planning phase established:

- A Hybrid Agile-oriented Business Analysis approach.
- The BA Work Plan.
- The Stakeholder Engagement Plan.

The next activity is to define how detailed business information and requirements will be elicited.

## 1.3 Elicitation Objectives

The objectives of requirements elicitation are to:

1. Understand the existing business processes and operating practices.
2. Identify business needs and stakeholder expectations.
3. Understand the information handled by each business function.
4. Identify business rules, conditions and decision points.
5. Identify process exceptions and operational variations.
6. Identify functional requirements.
7. Identify non-functional requirements.
8. Identify data and reporting requirements.
9. Identify business constraints and dependencies.
10. Capture assumptions, unresolved questions and stakeholder decisions.
11. Provide sufficient information for requirements analysis and specification.
12. Maintain traceability between elicitation findings and originating business needs.

## 1.4 Elicitation Scope

The initial elicitation scope covers the business capabilities identified in the Project Scope Statement (PC-PI-005).

| Elicitation Area ID | Business Area | Elicitation Focus |
|---|---|---|
| EL-001 | Property Management | Property information, lifecycle, availability and status management. |
| EL-002 | Property Owner Management | Owner information and property association. |
| EL-003 | Customer Management | Buyer and tenant profiles, preferences and interaction history. |
| EL-004 | Enquiry Management | Enquiry capture, assignment, status and tracking. |
| EL-005 | Lead Management | Lead qualification, ownership and conversion. |
| EL-006 | Agent Management | Agent profiles, roles, availability and assignment. |
| EL-007 | Follow-up Management | Follow-up scheduling, reminders and outcomes. |
| EL-008 | Property Search and Matching | Search criteria, filters and property matching rules. |
| EL-009 | Site Visit Management | Scheduling, coordination, status and outcomes. |
| EL-010 | Negotiation Management | Negotiation stages, offers and communication tracking. |
| EL-011 | Transaction Tracking | Deal progression, transaction status and closure. |
| EL-012 | Reports and Analytics | Operational reporting and management information. |
| EL-013 | User and Access Management | User roles, permissions and administrative configuration. |

The elicitation scope does not imply that every proposed capability has already been validated by business stakeholders.

---

# 2. Elicitation Approach

## 2.1 Selected Approach

A structured, process-oriented and iterative elicitation approach will be followed.

Elicitation will begin with business context and process understanding, followed by detailed investigation of individual business areas.

The Business Analyst will use a combination of interviews, workshops, process walkthroughs, document analysis, observation where feasible and prototype-based discussions where appropriate.

The elicitation process will be iterative. Findings from one business area may identify additional information needs in another area.

## 2.2 Elicitation Sequence

The proposed sequence is:

| Sequence | Activity | Purpose |
|---|---|---|
| 1 | Review Existing Project Information | Establish the baseline understanding. |
| 2 | Confirm Business Context | Clarify business objectives and operational boundaries. |
| 3 | Identify Information Sources | Determine available documents, records and process knowledge. |
| 4 | Conduct Process Discovery | Understand current operational activities. |
| 5 | Identify Business Rules | Understand conditions, decisions and restrictions. |
| 6 | Identify Stakeholder Needs | Capture user and management expectations. |
| 7 | Identify Data Requirements | Understand information captured and maintained. |
| 8 | Identify Functional Requirements | Determine required system capabilities. |
| 9 | Identify Non-Functional Requirements | Determine quality and operational expectations. |
| 10 | Identify Exceptions and Dependencies | Capture alternative scenarios and constraints. |
| 11 | Consolidate Findings | Organize elicitation results. |
| 12 | Validate Findings | Confirm important interpretations with relevant stakeholders. |

## 2.3 Elicitation Strategy

Elicitation will be performed at two complementary levels.

**Level 1 – Business Process Discovery**

Focuses on understanding:

- What business activity is performed.
- Who performs it.
- When it is performed.
- What triggers it.
- What information is required.
- What decisions are made.
- What outcomes are expected.
- What exceptions may occur.

**Level 2 – Solution Requirement Discovery**

Focuses on understanding:

- What system capability is required.
- Which user needs the capability.
- What information the system must capture or display.
- What actions users must perform.
- What validation is required.
- What business rules must be enforced.
- What system response is expected.
- What conditions determine successful completion.

Business process discovery should inform solution requirement discovery.

---

# 3. Elicitation Techniques

## 3.1 Technique Selection

The Business Analyst will select elicitation techniques according to the complexity of the business area and the type of information required.

| Technique ID | Technique | Intended Application | Expected Output |
|---|---|---|---|
| ELC-001 | Stakeholder Interview | Understand individual roles, activities and expectations. | Interview findings |
| ELC-002 | Requirements Workshop | Obtain input from multiple stakeholders. | Consolidated requirements and decisions |
| ELC-003 | Process Walkthrough | Understand step-by-step business workflows. | Process activity findings |
| ELC-004 | Document Analysis | Review existing forms, reports and business records where available. | Information and business rule findings |
| ELC-005 | Observation | Understand actual operational practices where access is available. | Observational findings |
| ELC-006 | Brainstorming | Identify improvement opportunities. | Candidate requirements |
| ELC-007 | Questionnaire | Obtain structured feedback from multiple participants. | Questionnaire responses |
| ELC-008 | Interface Analysis | Identify information exchange with external systems or parties. | Interface requirements |
| ELC-009 | Prototyping | Obtain feedback on proposed interface behavior. | Prototype feedback |
| ELC-010 | Focus Groups | Understand customer or user expectations across a selected group. | Consolidated user insights |

## 3.2 Technique Selection Guidelines

- Interviews will be preferred for detailed individual process understanding.
- Workshops will be used for cross-functional workflows and conflicting requirements.
- Process walkthroughs will be used to understand actual activities and handoffs.
- Document analysis will be used where relevant business information exists.
- Observation will be used only where operational access is available.
- Questionnaires may be used when broader feedback is needed.
- Prototypes will be used after sufficient business understanding has been established.
- Interface analysis will be conducted if external integrations or information exchanges are identified.

The use of a particular technique does not imply that the activity has already been performed.

---

# 4. Elicitation Stakeholders

## 4.1 Stakeholder Participation Matrix

The following matrix identifies proposed participants for each business area.

| Business Area | Primary Participants | Supporting Participants |
|---|---|---|
| Property Management | STK-002, STK-003, STK-004 | STK-010, STK-013 |
| Property Owner Management | STK-003, STK-004 | STK-010 |
| Customer Management | STK-002, STK-003, STK-004 | STK-011, STK-012 |
| Enquiry Management | STK-002, STK-003, STK-004 | STK-001 |
| Lead Management | STK-002, STK-003 | STK-001 |
| Agent Management | STK-002, STK-003 | STK-001 |
| Follow-up Management | STK-002, STK-003 | STK-004 |
| Property Search and Matching | STK-002, STK-003 | STK-011, STK-012 |
| Site Visit Management | STK-003, STK-004 | STK-010, STK-011, STK-012 |
| Negotiation Management | STK-002, STK-003 | STK-001 |
| Transaction Tracking | STK-001, STK-002, STK-003 | STK-004 |
| Reports and Analytics | STK-001, STK-002, STK-004 | STK-006 |
| User and Access Management | STK-009 | STK-001, STK-006, STK-007 |
| Technical Requirements | STK-007 | STK-006, STK-008 |
| Requirement Testability | STK-008 | STK-007, STK-005 |

Stakeholder identifiers refer to the stakeholder groups documented in PC-PI-004.

## 4.2 Stakeholder Participation Considerations

The Business Analyst should ensure that:

- Operational users participate in process discovery.
- Management representatives provide business priorities.
- Relevant stakeholders validate business rules.
- Technical representatives review feasibility-related requirements.
- QA representatives review testability.
- External participants are engaged only where their input is relevant and access is available.

The final participant list must be confirmed before actual elicitation sessions.

---

# 5. Elicitation Preparation and Execution

## 5.1 Preparation Activities

Before an elicitation session, the Business Analyst will:

1. Identify the relevant business area.
2. Define the purpose of the session.
3. Identify required stakeholders.
4. Review existing project documentation.
5. Identify known assumptions and open questions.
6. Prepare relevant discussion questions.
7. Determine the most appropriate elicitation technique.
8. Prepare supporting templates or diagrams.
9. Define expected session outputs.
10. Schedule the session with participants.

## 5.2 Session Execution Standards

During the session, the Business Analyst should:

- Explain the session objective.
- Confirm participant roles.
- Encourage stakeholders to explain actual activities.
- Ask open-ended and neutral questions.
- Request practical examples.
- Identify process triggers and outcomes.
- Clarify handoffs between participants.
- Capture decision points and business rules.
- Identify exceptions and alternative scenarios.
- Separate current practices from proposed improvements.
- Record unresolved questions.
- Summarize key findings for confirmation.

## 5.3 Post-Session Activities

Following each elicitation activity:

1. Consolidate the information obtained.
2. Categorize findings by business area.
3. Identify business problems and improvement opportunities.
4. Identify candidate requirements.
5. Record business rules.
6. Record data requirements.
7. Record assumptions and open questions.
8. Update process analysis artifacts.
9. Identify dependencies and conflicts.
10. Share findings for confirmation where appropriate.

---

# 6. Business Area Elicitation Question Catalogue

## 6.1 Property Management – EL-001

**Objective:** Understand how property information is obtained, maintained, verified, searched and updated.

**Primary Stakeholders:** STK-002, STK-003, STK-004.

**Proposed Techniques:** Interview, process walkthrough, document analysis.

### A. Property Information

1. What types of residential properties does the consultancy handle?
2. What information is required when a new property is registered?
3. How are property details currently obtained?
4. Which property attributes are mandatory?
5. How are property photographs and supporting documents handled?
6. How is property ownership information associated with a property?
7. How is property availability confirmed?
8. How are property details updated when information changes?

### B. Property Lifecycle

9. What are the possible property statuses?
10. What causes a property to become available?
11. What happens when a property is temporarily unavailable?
12. How is a property marked as sold or rented?
13. Can a property be reactivated?
14. Who is authorized to change property information?
15. How are duplicate property records identified?

### C. Property Search and Information

16. How do agents currently search for properties?
17. Which property attributes are most important during search?
18. Are location, budget and property type sufficient search criteria?
19. Are there additional requirements such as furnishing, amenities or possession status?
20. What information must be visible to an agent when reviewing a property?

**Expected Outputs:**

- Property information catalogue.
- Property lifecycle findings.
- Property status rules.
- Property data requirements.
- Property management candidate requirements.

## 6.2 Property Owner Management – EL-002

**Objective:** Understand how property owner information is maintained and associated with property records.

**Primary Stakeholders:** STK-003, STK-004.

**Proposed Techniques:** Interview, document analysis.

### Proposed Questions

1. What information is collected from a property owner?
2. Can one owner have multiple properties?
3. Can a property have multiple owners?
4. How is owner contact information maintained?
5. How is the owner's relationship with a property recorded?
6. How are changes in ownership or contact details handled?
7. How is owner consent or authorization for consultancy services recorded, if applicable?
8. How are communications with property owners tracked?
9. Who can access owner information?
10. How are inactive owner records handled?

**Expected Outputs:**

- Owner information requirements.
- Owner-property relationship rules.
- Owner record management requirements.
- Data access considerations.

## 6.3 Customer Management – EL-003

**Objective:** Understand how buyer and tenant information is captured, maintained and used during consultancy operations.

**Primary Stakeholders:** STK-002, STK-003, STK-004.

**Supporting Stakeholders:** STK-011, STK-012.

**Proposed Techniques:** Interview, process walkthrough, questionnaire.

### Proposed Questions

1. What customer information is collected?
2. How are buyers and tenants distinguished?
3. Can a customer have both buying and rental requirements?
4. How are customer property preferences recorded?
5. What information is required to understand a customer's budget?
6. How are location preferences captured?
7. How are customer requirements updated?
8. How are duplicate customer records identified?
9. How is customer interaction history maintained?
10. Can one customer have multiple enquiries?
11. How are inactive customers identified?
12. Who can view or update customer records?
13. What information should be restricted?
14. How are customer communication preferences recorded?

**Expected Outputs:**

- Customer data requirements.
- Customer classification rules.
- Customer preference requirements.
- Customer record lifecycle findings.
- Customer information access considerations.

## 6.4 Enquiry Management – EL-004

**Objective:** Understand how customer enquiries enter the business, are recorded, assigned and tracked.

**Primary Stakeholders:** STK-002, STK-003, STK-004.

**Proposed Techniques:** Interview, process walkthrough, workshop.

### Proposed Questions

1. Through which channels are enquiries received?
2. Who is responsible for recording an enquiry?
3. What information must be captured when an enquiry is received?
4. How is the associated customer identified?
5. Can an enquiry exist before a complete customer profile is created?
6. How are enquiries categorized?
7. How are enquiries assigned to agents?
8. Are assignment rules based on availability, specialization or other criteria?
9. Can an enquiry be reassigned?
10. What enquiry statuses are required?
11. How is enquiry progress monitored?
12. What happens when an enquiry cannot be contacted?
13. How are duplicate enquiries identified?
14. How are enquiries linked to properties?
15. How are enquiry outcomes recorded?

**Expected Outputs:**

- Enquiry capture requirements.
- Enquiry lifecycle.
- Enquiry assignment rules.
- Enquiry status definitions.
- Enquiry tracking requirements.

## 6.5 Lead Management – EL-005

**Objective:** Understand how enquiries are evaluated, qualified and progressed into business opportunities.

**Primary Stakeholders:** STK-002, STK-003.

**Proposed Techniques:** Interview, workshop, process modelling.

### Proposed Questions

1. What distinguishes an enquiry from a qualified lead?
2. What criteria determine whether a lead is qualified?
3. Who is responsible for qualifying leads?
4. What information is needed to qualify a lead?
5. What are the possible lead statuses?
6. How are leads assigned to agents?
7. Can a lead be reassigned?
8. How is lead progress monitored?
9. What happens when a lead becomes inactive?
10. How is a lead converted into a successful transaction?
11. How are lost opportunities recorded?
12. What reasons for lead closure should be captured?

**Expected Outputs:**

- Lead qualification criteria.
- Lead lifecycle.
- Lead assignment rules.
- Lead status definitions.
- Lead conversion requirements.

## 6.6 Agent Management – EL-006

**Objective:** Understand how agent information, responsibilities and workload are managed.

**Primary Stakeholders:** STK-002, STK-003.

**Proposed Techniques:** Interview, workshop.

### Proposed Questions

1. What information is maintained for each agent?
2. What are the different agent roles or responsibilities?
3. How are agents assigned to enquiries?
4. Are agents assigned based on geographic area or property specialization?
5. How is agent availability determined?
6. Can agents manage their assigned activities?
7. Who can reassign enquiries or leads?
8. How is agent workload monitored?
9. What agent performance information is required?
10. How are inactive agents handled?
11. What access restrictions apply to agent records?

**Expected Outputs:**

- Agent profile requirements.
- Agent assignment rules.
- Agent workload requirements.
- Agent access requirements.

## 6.7 Follow-up Management – EL-007

**Objective:** Understand how customer follow-ups are planned, monitored and completed.

**Primary Stakeholders:** STK-002, STK-003.

**Proposed Techniques:** Interview, process walkthrough.

### Proposed Questions

1. What events require a customer follow-up?
2. Who schedules follow-up activities?
3. What information is recorded for a follow-up?
4. Can multiple follow-ups be associated with one customer or enquiry?
5. How are follow-up due dates determined?
6. How are pending follow-ups monitored?
7. What happens when a follow-up is overdue?
8. Can follow-ups be reassigned?
9. What outcomes should be recorded?
10. How are completed and cancelled follow-ups distinguished?
11. Are reminders required?
12. What reminder timing or escalation rules are expected?
13. How should management view overdue activities?

**Expected Outputs:**

- Follow-up lifecycle.
- Follow-up scheduling requirements.
- Follow-up outcome rules.
- Reminder requirements.
- Overdue activity visibility requirements.

## 6.8 Property Search and Matching – EL-008

**Objective:** Understand how property requirements are compared with available property information.

**Primary Stakeholders:** STK-002, STK-003.

**Supporting Stakeholders:** STK-011, STK-012.

**Proposed Techniques:** Interview, workshop, prototype discussion.

### Proposed Questions

1. What information is used to search for suitable properties?
2. Which search criteria are mandatory?
3. Can customers specify a preferred location or multiple locations?
4. How is the budget range handled?
5. How are property types and configurations selected?
6. Are furnishing and amenities relevant?
7. Are there specific property availability conditions?
8. Can agents save or reuse search criteria?
9. How are matching properties presented?
10. How do agents evaluate whether a property is suitable?
11. Can multiple properties be shortlisted for one customer?
12. How are unsuitable or rejected properties recorded?
13. Should matching be based on exact criteria or flexible ranges?

**Expected Outputs:**

- Search criteria catalogue.
- Property matching rules.
- Search result requirements.
- Property shortlist requirements.
- Customer-property relationship requirements.

## 6.9 Site Visit Management – EL-009

**Objective:** Understand how property visits are requested, scheduled, coordinated and tracked.

**Primary Stakeholders:** STK-003, STK-004.

**Supporting Stakeholders:** STK-010, STK-011, STK-012.

**Proposed Techniques:** Interview, process walkthrough.

### Proposed Questions

1. Who initiates a site visit?
2. What information is required to schedule a visit?
3. How is property availability confirmed?
4. How is the property owner or representative contacted?
5. How is agent availability considered?
6. Can a customer request multiple visits?
7. Can one visit involve multiple properties?
8. What are the possible visit statuses?
9. How are cancellations and rescheduling handled?
10. How is visit completion recorded?
11. Is customer feedback captured after a visit?
12. How are visit outcomes associated with leads?
13. Who can update site visit details?

**Expected Outputs:**

- Site visit lifecycle.
- Visit scheduling requirements.
- Visit status rules.
- Visit outcome requirements.
- Coordination requirements.

## 6.10 Negotiation Management – EL-010

**Objective:** Understand how negotiation-related information and progress are recorded.

**Primary Stakeholders:** STK-002, STK-003.

**Proposed Techniques:** Interview, process walkthrough.

### Proposed Questions

1. At what stage does negotiation begin?
2. What information is recorded during negotiation?
3. Are offers and counteroffers tracked?
4. Who is authorized to update negotiation details?
5. How are negotiation statuses defined?
6. How are changes in customer expectations recorded?
7. How are negotiation outcomes documented?
8. What happens when negotiations fail?
9. How are negotiated values or commercial terms handled?
10. How is negotiation progress linked to a lead or property?

**Expected Outputs:**

- Negotiation lifecycle.
- Negotiation status definitions.
- Negotiation tracking requirements.
- Offer and outcome information requirements.

## 6.11 Transaction Tracking – EL-011

**Objective:** Understand how successful and unsuccessful business opportunities are tracked through closure.

**Primary Stakeholders:** STK-001, STK-002, STK-003.

**Supporting Stakeholder:** STK-004.

**Proposed Techniques:** Interview, process walkthrough, document analysis.

### Proposed Questions

1. What event indicates that a transaction has progressed to closure?
2. What transaction information is maintained?
3. Are sale and rental transactions tracked differently?
4. What transaction stages are required?
5. How are transaction milestones recorded?
6. How is the associated property identified?
7. How are the customer and agent associated with the transaction?
8. What information is required to record a successful transaction?
9. How are cancelled or unsuccessful transactions handled?
10. How are transaction outcomes reported?
11. Is commission or consultancy fee information within the initial business scope?
12. What information is required for management visibility?

**Expected Outputs:**

- Transaction lifecycle.
- Transaction status rules.
- Transaction data requirements.
- Transaction outcome requirements.
- Scope clarification regarding commission or fee tracking.

## 6.12 Reports and Analytics – EL-012

**Objective:** Understand the information required by management and operational users to monitor business performance.

**Primary Stakeholders:** STK-001, STK-002, STK-004.

**Proposed Techniques:** Interview, report analysis, workshop.

### Proposed Questions

1. What business information does management need regularly?
2. Which operational activities require monitoring?
3. What enquiry information should be reported?
4. What lead information should be reported?
5. What follow-up information should be visible?
6. What agent performance information is required?
7. What property information is important for management?
8. What transaction information is required?
9. Which reports are needed daily, weekly or monthly?
10. Which filters should be available?
11. Should reports support export?
12. How should overdue activities and pending tasks be presented?
13. What business decisions should the reports support?

**Expected Outputs:**

- Reporting requirements.
- Dashboard information requirements.
- KPI definitions.
- Reporting filters and dimensions.
- Reporting frequency expectations.

## 6.13 User and Access Management – EL-013

**Objective:** Understand user roles, system permissions and administrative responsibilities.

**Primary Stakeholders:** STK-009.

**Supporting Stakeholders:** STK-001, STK-006, STK-007.

**Proposed Techniques:** Interview, security workshop, technical review.

### Proposed Questions

1. What user roles are required?
2. What responsibilities are associated with each role?
3. Which functions should each role access?
4. Which information should be restricted?
5. Who can create or deactivate user accounts?
6. Who can assign or modify roles?
7. Are users allowed to update their own profiles?
8. Should sensitive actions be recorded?
9. What authentication expectations apply?
10. What should happen when an account is deactivated?
11. Are password reset and account recovery capabilities required?
12. What administrative configurations are necessary?

**Expected Outputs:**

- User role catalogue.
- Role-permission matrix.
- Access control requirements.
- User administration requirements.
- Audit-related requirements.

---

# 7. Cross-Functional Elicitation Areas

In addition to functional business areas, certain requirements cut across multiple capabilities and must be investigated separately.

## 7.1 Data Requirements

The Business Analyst will identify:

- Business entities.
- Required data attributes.
- Mandatory and optional fields.
- Data ownership.
- Data relationships.
- Data validation rules.
- Data uniqueness requirements.
- Data lifecycle requirements.
- Data retention expectations.
- Data access restrictions.
- Historical data availability.
- Data migration needs, if applicable.

Potential business entities include:

- User.
- Agent.
- Property Owner.
- Property.
- Customer.
- Enquiry.
- Lead.
- Follow-up.
- Site Visit.
- Negotiation.
- Transaction.
- Activity Record.

These are candidate entities and must be refined through data analysis.

## 7.2 Non-Functional Requirements

The following quality areas will be investigated.

| NFR Area | Elicitation Focus |
|---|---|
| Security | Authentication, authorization and protection of business information. |
| Usability | Ease of learning and performing operational activities. |
| Performance | Expected response times and concurrent usage needs. |
| Availability | Expected system accessibility and service hours. |
| Reliability | Consistent operation and recovery from failures. |
| Data Integrity | Accuracy, consistency and prevention of invalid records. |
| Compatibility | Supported browsers and device types. |
| Maintainability | Ease of configuration, support and enhancement. |
| Auditability | Recording of important business and administrative actions. |
| Scalability | Ability to accommodate future growth in users and records. |

Non-functional requirements should be documented with measurable acceptance criteria wherever possible.

## 7.3 Integration Requirements

The Business Analyst will investigate whether the proposed platform needs to exchange information with:

- Email services.
- SMS or messaging services.
- External property information sources.
- Mapping or location services.
- Document storage services.
- Other internal or external business systems.

No integration will be assumed to be part of the initial release until a business need, feasibility and scope are established.

## 7.4 Reporting and KPI Requirements

The Business Analyst will investigate:

- Required management indicators.
- Calculation definitions.
- Data sources.
- Reporting periods.
- Filters and groupings.
- Access permissions.
- Export requirements.
- Data freshness expectations.

Existing KPIs documented in PC-PI-003 will be used as initial analysis inputs and refined through elicitation.

---

# 8. Business Rules Elicitation

## 8.1 Purpose

Business rules define the conditions, restrictions, calculations and decision logic governing business activities.

They must be elicited independently from user interface preferences or implementation assumptions.

## 8.2 Business Rule Categories

| Category | Example Investigation |
|---|---|
| Validation Rules | Which property fields must be completed before a record can be saved? |
| Eligibility Rules | What conditions qualify an enquiry as a lead? |
| Assignment Rules | How are enquiries allocated to agents? |
| Status Rules | Which status transitions are permitted? |
| Uniqueness Rules | How are duplicate records identified? |
| Scheduling Rules | What conditions must be satisfied before a site visit is confirmed? |
| Authorization Rules | Which roles can modify sensitive information? |
| Closure Rules | What conditions allow a lead or transaction to be closed? |
| Reporting Rules | How are business performance indicators calculated? |

## 8.3 Business Rule Documentation Fields

Each identified business rule should include:

- Business Rule ID.
- Rule name.
- Rule statement.
- Business rationale.
- Applicable business area.
- Source stakeholder or source artifact.
- Conditions.
- Expected outcome.
- Exceptions.
- Related requirements.
- Validation status.

## 8.4 Rule Identification Convention

Proposed identifier format:

**BRL-XXX**

Example: BRL-001.

The example is an identifier format only. It does not represent an already validated business rule.

---

# 9. Elicitation Documentation and Evidence Management

## 9.1 Documentation Standards

All elicitation findings must be documented in a structured and traceable manner.

The Business Analyst should distinguish between:

- Confirmed stakeholder statements.
- Observed operational practices.
- Existing documented procedures.
- Business Analyst interpretations.
- Proposed improvements.
- Working assumptions.
- Unresolved questions.
- Authorized business decisions.

## 9.2 Elicitation Record Structure

Each elicitation record should include:

| Field | Description |
|---|---|
| Elicitation ID | Unique record identifier. |
| Elicitation Area | Business area under investigation. |
| Activity Reference | Related engagement ID. |
| Stakeholder Reference | Relevant stakeholder ID. |
| Date | Actual activity date. |
| Technique | Technique used. |
| Objective | Purpose of elicitation. |
| Information Obtained | Findings and stakeholder input. |
| Current-State Findings | Existing practices identified. |
| Business Problems | Issues identified. |
| Candidate Requirements | Potential requirements. |
| Business Rules | Identified rules and conditions. |
| Data Requirements | Information needs. |
| Exceptions | Alternative scenarios. |
| Assumptions | Matters not yet confirmed. |
| Open Questions | Unresolved points. |
| Decisions | Decisions actually made. |
| Follow-up Actions | Additional work required. |
| Related Artifacts | Supporting document references. |

## 9.3 Evidence and Source Classification

To maintain the reliability of analysis, findings should be classified according to their source.

| Source Type | Description |
|---|---|
| SRC-001 | Stakeholder-confirmed information. |
| SRC-002 | Directly observed operational information. |
| SRC-003 | Existing business documentation. |
| SRC-004 | Technical or system documentation. |
| SRC-005 | Business Analyst interpretation. |
| SRC-006 | Working assumption. |
| SRC-007 | Proposed business improvement. |

A finding based only on a working assumption must not be represented as a verified operational fact.

## 9.4 Requirement Source Traceability

Candidate requirements should retain a reference to their originating elicitation activity.

Example relationship:

ENG-002 → EL-004 → Candidate Requirement → Functional Requirement.

The final requirement identifier will be assigned when the requirement is formally documented in the requirements catalogue.

---

# 10. Elicitation Validation

## 10.1 Validation Objectives

Elicitation validation ensures that the Business Analyst's interpretation accurately reflects the information provided by stakeholders.

It also helps identify missing information, contradictory statements and unresolved business decisions.

## 10.2 Validation Methods

- Review meeting summaries.
- Confirm process walkthrough findings.
- Review draft process models.
- Conduct requirement walkthroughs.
- Validate business rule interpretations.
- Confirm important data definitions.
- Review exception scenarios.
- Resolve open questions.

## 10.3 Validation Checklist

| Validation ID | Validation Criterion | Review Question |
|---|---|---|
| EV-001 | Source Accuracy | Is the source of the information recorded? |
| EV-002 | Business Context | Is the finding understood in its business context? |
| EV-003 | Completeness | Have important activities and exceptions been identified? |
| EV-004 | Stakeholder Confirmation | Has the relevant stakeholder reviewed the interpretation where required? |
| EV-005 | Business Rule Accuracy | Are conditions and decisions correctly represented? |
| EV-006 | Data Completeness | Are relevant information inputs and outputs captured? |
| EV-007 | Consistency | Are findings consistent with related process information? |
| EV-008 | Assumption Identification | Are unverified statements clearly marked? |
| EV-009 | Traceability | Can findings be linked to the relevant business area and source? |
| EV-010 | Open Question Management | Are unresolved matters documented? |

---

# 11. Elicitation Deliverables

## 11.1 Expected Work Products

| Deliverable ID | Deliverable | Purpose |
|---|---|---|
| ELD-001 | Elicitation Session Agenda | Defines the purpose and discussion areas. |
| ELD-002 | Interview Questionnaire | Provides structured interview questions. |
| ELD-003 | Workshop Notes | Captures workshop findings. |
| ELD-004 | Process Discovery Records | Documents process information. |
| ELD-005 | Elicitation Findings Register | Consolidates findings across business areas. |
| ELD-006 | Business Rules Catalogue | Captures business rules. |
| ELD-007 | Data Requirements Register | Captures data-related information needs. |
| ELD-008 | Open Questions Register | Tracks unresolved matters. |
| ELD-009 | Decision Log | Records authorized decisions. |
| ELD-010 | Candidate Requirements Register | Consolidates potential requirements. |
| ELD-011 | Stakeholder Feedback Log | Records feedback and resolution. |
| ELD-012 | Elicitation Summary Report | Summarizes findings and outstanding matters. |

## 11.2 Candidate Requirements Register

Candidate requirements should be maintained separately from the finalized requirements catalogue until analysis and review are completed.

Proposed fields:

- Candidate Requirement ID.
- Requirement description.
- Business area.
- Requirement category.
- Source stakeholder.
- Elicitation activity.
- Business rationale.
- Initial priority.
- Assumptions.
- Dependencies.
- Analysis status.
- Final requirement reference, when assigned.

---

# 12. Elicitation Schedule and Planning

## 12.1 Proposed Elicitation Sequence

The following sequence is proposed for organizing elicitation activities.

| Phase | Business Areas | Expected Outcome |
|---|---|---|
| Phase 1 – Business Discovery | Business objectives, property management and owner management. | Validated business context and initial property process findings. |
| Phase 2 – Customer Operations | Customer management, enquiries and lead management. | Customer and enquiry lifecycle findings. |
| Phase 3 – Operational Coordination | Agent management, follow-ups and site visits. | Operational coordination findings. |
| Phase 4 – Deal Progression | Negotiation and transaction tracking. | Deal lifecycle findings. |
| Phase 5 – Management and Administration | Reporting, analytics and user administration. | Management and administrative requirements. |
| Phase 6 – Cross-Functional Analysis | Data, non-functional and integration requirements. | Cross-functional requirements inputs. |
| Phase 7 – Consolidation and Validation | Review all elicitation findings. | Consolidated and reviewed elicitation outputs. |

## 12.2 Schedule Considerations

The plan does not assign fixed calendar dates because:

- The actual project start date is not confirmed.
- Stakeholder availability is unknown.
- The delivery schedule has not been established.
- The number and duration of actual elicitation sessions are not yet known.

The Business Analyst will prepare a detailed session calendar once the required participants and scheduling constraints are confirmed.

## 12.3 Indicative Effort

The initial elicitation work is estimated at approximately 7–10 Business Analyst person-days, consistent with the preliminary estimate in PC-BAP-002.

This estimate covers session preparation, facilitation, consolidation and documentation.

It excludes stakeholder waiting time and may increase if process complexity or the number of required sessions is higher than anticipated.

---

# 13. Elicitation Risks and Mitigation

## 13.1 Risk Register

| Risk ID | Risk Description | Potential Impact | Mitigation |
|---|---|---|---|
| EL-RSK-001 | Stakeholders cannot provide sufficient process details. | Incomplete process understanding. | Use process walkthroughs and targeted follow-up questions. |
| EL-RSK-002 | Stakeholder statements conflict. | Ambiguous or contradictory requirements. | Record conflicts and facilitate clarification. |
| EL-RSK-003 | Business Analyst assumptions are mistaken for confirmed facts. | Incorrect requirements. | Maintain source classification and assumption records. |
| EL-RSK-004 | Important exceptions are overlooked. | Incomplete solution behavior. | Use exception-focused questioning and scenario analysis. |
| EL-RSK-005 | Data requirements are identified too late. | Rework in design and implementation. | Investigate data requirements alongside each business process. |
| EL-RSK-006 | Technical constraints are not considered. | Infeasible requirements. | Involve technical stakeholders at appropriate stages. |
| EL-RSK-007 | External stakeholders are unavailable. | Incomplete customer or external-party perspective. | Use internal process information and document limitations. |
| EL-RSK-008 | Elicitation findings are not validated. | Incorrect interpretation of business needs. | Conduct structured finding reviews. |
| EL-RSK-009 | Requirements are collected as isolated feature requests. | Weak business alignment. | Link requirements to business objectives and process outcomes. |
| EL-RSK-010 | Scope expansion occurs during elicitation. | Increased analysis and delivery effort. | Apply scope review and change impact assessment. |

---

# 14. Elicitation Quality and Completion Criteria

## 14.1 Quality Expectations

Elicitation outputs should be:

- Relevant to the business need.
- Traceable to an information source.
- Clearly categorized.
- Sufficiently detailed.
- Free from avoidable ambiguity.
- Consistent with related business findings.
- Explicit about assumptions and uncertainties.
- Reviewed where appropriate.

## 14.2 Elicitation Completion Criteria

An elicitation activity will be considered complete when:

1. Its stated objective has been addressed.
2. Required information has been captured to the expected level.
3. Relevant process participants have been identified.
4. Important business rules have been documented.
5. Data inputs and outputs have been considered.
6. Exceptions and alternative scenarios have been investigated.
7. Candidate requirements have been recorded.
8. Findings have been categorized by source.
9. Open questions have been documented.
10. Follow-up actions have been assigned where appropriate.
11. Relevant findings have been reviewed or marked as pending validation.

## 14.3 Overall Elicitation Exit Criteria

Initial elicitation will be considered sufficiently complete for requirements analysis when:

- All in-scope business areas have been investigated to an agreed level.
- Major business processes are understood.
- Key stakeholder needs have been captured.
- Candidate functional requirements have been identified.
- Non-functional requirements have been investigated.
- Business rules have been documented.
- Data requirements have been identified.
- Dependencies and constraints are recorded.
- Conflicts and open questions are visible.
- Findings are traceable to their sources.
- Required stakeholder validation has been completed or outstanding validation is explicitly recorded.

---

# 15. Assumptions, Constraints and Dependencies

## 15.1 Assumptions

| Assumption ID | Description | Status |
|---|---|---|
| EL-ASM-001 | The business areas identified in PC-PI-005 provide the initial elicitation scope. | Working assumption |
| EL-ASM-002 | Relevant stakeholders will provide process information when available. | Working assumption |
| EL-ASM-003 | A combination of elicitation techniques will be appropriate for the project. | Proposed approach |
| EL-ASM-004 | Business requirements will be progressively refined. | Proposed approach |
| EL-ASM-005 | Elicitation findings will be maintained in structured records. | Proposed approach |
| EL-ASM-006 | External customer input may be obtained where relevant and feasible. | Conditional assumption |

## 15.2 Constraints

| Constraint ID | Description | Potential Impact |
|---|---|---|
| EL-CON-001 | Actual operational processes have not been confirmed. | Current-state findings remain provisional until validated. |
| EL-CON-002 | Stakeholder identities and availability are not confirmed. | Session planning remains indicative. |
| EL-CON-003 | Existing business documents are not yet available for inspection. | Document analysis cannot be assumed. |
| EL-CON-004 | Technical architecture is undecided. | Some technical requirements may remain open. |
| EL-CON-005 | External system dependencies are unknown. | Integration requirements remain subject to investigation. |

## 15.3 Dependencies

| Dependency ID | Description | Impact |
|---|---|---|
| EL-DEP-001 | Stakeholder availability | Required for interviews and workshops. |
| EL-DEP-002 | Business process information | Required for process discovery. |
| EL-DEP-003 | Existing business records | Supports document analysis and data investigation. |
| EL-DEP-004 | Business decision authority | Required for resolution of major business questions. |
| EL-DEP-005 | Technical stakeholder participation | Required for technical feasibility input. |
| EL-DEP-006 | Stakeholder Engagement Plan | Provides engagement structure and participation strategy. |
| EL-DEP-007 | Business Analysis Work Plan | Provides work sequencing and effort estimates. |

---

# 16. Open Questions

| Open Question ID | Question | Purpose |
|---|---|---|
| OQ-055 | What property types are actually handled by the business? | Confirm property classification requirements. |
| OQ-056 | What are the existing enquiry sources? | Define enquiry capture requirements. |
| OQ-057 | What criteria distinguish an enquiry from a qualified lead? | Define lead qualification rules. |
| OQ-058 | What property and customer information is mandatory? | Define data requirements. |
| OQ-059 | What are the existing property and transaction status values? | Define lifecycle rules. |
| OQ-060 | What are the existing agent assignment practices? | Define assignment requirements. |
| OQ-061 | What follow-up and reminder expectations exist? | Define follow-up rules. |
| OQ-062 | How are site visits coordinated with property owners? | Define scheduling requirements. |
| OQ-063 | What transaction information is maintained? | Define transaction tracking requirements. |
| OQ-064 | Is commission or consultancy fee tracking required? | Clarify business scope. |
| OQ-065 | What management reports are currently used or required? | Define reporting needs. |
| OQ-066 | What external services or systems are involved in current operations? | Identify integration requirements. |
| OQ-067 | What historical business information may need migration? | Identify transition requirements. |
| OQ-068 | What are the expected user roles and access restrictions? | Define security and administration requirements. |

---

# 17. References

| Reference ID | Document |
|---|---|
| PC-PI-001 | Business Context and Organizational Understanding |
| PC-PI-002 | Business Problem Analysis and Statement |
| PC-PI-003 | Business Objectives and Success Measures |
| PC-PI-004 | Stakeholder Identification and Analysis |
| PC-PI-005 | Project Scope Statement |
| PC-PI-006 | Project Charter |
| PC-BAP-001 | Business Analysis Approach |
| PC-BAP-002 | Business Analysis Work Plan |
| PC-BAP-003 | Stakeholder Engagement Plan |

---

# 18. Document Review and Approval

| Responsibility | Name | Status |
|---|---|---|
| Prepared By – Business Analyst | Rushikesh Gaikwad | Prepared |
| Business Reviewer | To Be Determined | Pending Review |
| Business Approver | To Be Determined | Pending Approval |

**Document ID:** PC-BAP-004  
**Version:** 0.1  
**Document Status:** Initial Draft  
**Next Deliverable:** PC-BAP-005 – Requirements Management Plan
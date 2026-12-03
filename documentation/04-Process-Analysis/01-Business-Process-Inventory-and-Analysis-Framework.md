# BUSINESS PROCESS INVENTORY AND ANALYSIS FRAMEWORK

## PropConnect – Real Estate Consultancy Operations Management Platform

---

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect |
| Client Organization | Vaishnavi Realty |
| Document Title | Business Process Inventory and Analysis Framework |
| Document ID | PC-PA-001 |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 0.1 |
| Document Status | Initial Draft |
| Project Stage | Business Process Analysis |
| Review Status | Pending Review |
| Approval Status | Pending Approval |
| Reference Documents | PC-PI-001 through PC-PI-006; PC-BAP-001 through PC-BAP-006 |

---

# 1. Introduction

## 1.1 Purpose

The purpose of this document is to establish a structured inventory and analysis framework for identifying, organizing, investigating and evaluating the business processes relevant to the PropConnect project.

It defines the business process landscape within the proposed project scope and establishes the basis for subsequent current-state process analysis, process modelling, gap identification and future-state process design.

The document provides a common reference for understanding which business processes must be investigated before detailed requirements are finalized.

## 1.2 Business Context

PropConnect is a proposed Real Estate Consultancy Operations Management Platform for the simulated business scenario of Vaishnavi Realty, located in Kharadi, Pune.

The proposed business scenario focuses on residential property sales and rentals.

The platform is intended to support business activities involving:

- Property information management.
- Property owner and seller coordination.
- Buyer and tenant management.
- Enquiry and lead management.
- Agent assignment and coordination.
- Follow-up management.
- Property search and matching.
- Site visit scheduling.
- Negotiation management.
- Transaction tracking.
- Operational reporting.
- User and access administration.

The project aims to improve the coordination, visibility and management of these activities through a centralized web-based platform.

## 1.3 Analysis Background

The Project Initiation and Business Analysis Planning stages established the preliminary business context, business problem areas, business objectives, stakeholders, scope, elicitation approach and requirements management controls.

However, detailed operational workflows have not yet been established through actual stakeholder investigation.

Consequently, the process landscape documented here represents a structured hypothesis of the business activities that should be examined.

It will be refined through planned elicitation and process investigation activities.

## 1.4 Objectives

The objectives of this document are to:

1. Identify the major business process groups within the project scope.
2. Establish a hierarchical view of the business process landscape.
3. Identify individual business processes requiring investigation.
4. Define preliminary process boundaries.
5. Identify potential process participants.
6. Establish process investigation priorities.
7. Identify information required to understand existing workflows.
8. Define process analysis and modelling standards.
9. Establish a foundation for AS-IS process documentation.
10. Support subsequent business process improvement and requirements analysis.

## 1.5 Scope

This framework covers the proposed residential real estate consultancy processes relevant to PropConnect.

It includes business activities from property information acquisition and customer enquiry handling through opportunity management and transaction tracking.

It also considers supporting activities such as user administration and management reporting.

The framework does not establish the detailed implementation design of the proposed software platform.

---

# 2. Process Analysis Approach

## 2.1 Analysis Philosophy

The process analysis will follow a business-first approach.

The objective is to understand how business activities are performed, what information is exchanged, who participates, what decisions are made and where operational difficulties may arise.

Technology will be considered after the underlying business processes and business needs are understood.

The analysis will distinguish between:

- Current-state business activities.
- Existing business rules.
- Operational problems.
- Stakeholder expectations.
- Proposed improvements.
- Future-state business processes.
- Solution requirements.

## 2.2 Process Analysis Lifecycle

The proposed process analysis lifecycle is:

| Stage | Activity | Expected Output |
|---|---|---|
| 1 | Establish process landscape | Business Process Inventory |
| 2 | Identify process boundaries | Process Scope Definitions |
| 3 | Identify process participants | Process Participant Matrix |
| 4 | Investigate existing workflows | Elicitation Findings |
| 5 | Document current-state processes | AS-IS Process Models |
| 6 | Analyze process performance and gaps | Process Gap Analysis |
| 7 | Identify improvement opportunities | Process Improvement Register |
| 8 | Design proposed workflows | TO-BE Process Models |
| 9 | Validate proposed processes | Process Validation Records |
| 10 | Derive business and solution requirements | Requirements Traceability Inputs |

The lifecycle is iterative. Findings from one process may require revisiting another process or stakeholder group.

## 2.3 Process Analysis Principles

| Principle ID | Principle | Description |
|---|---|---|
| PAP-001 | Business First | Understand business operations before proposing technology. |
| PAP-002 | End-to-End Perspective | Analyze processes across functional boundaries. |
| PAP-003 | Evidence-Based Documentation | Distinguish validated findings from assumptions. |
| PAP-004 | Stakeholder-Centered Analysis | Consider the responsibilities and needs of relevant participants. |
| PAP-005 | Process Boundary Clarity | Define where a process begins and ends. |
| PAP-006 | Information Flow Visibility | Identify information exchanged between activities. |
| PAP-007 | Exception Awareness | Consider rejected, delayed, cancelled and exceptional scenarios. |
| PAP-008 | Consistent Modelling | Apply consistent process modelling standards. |
| PAP-009 | Business Rule Identification | Capture policies and decision conditions separately from activities. |
| PAP-010 | Iterative Validation | Validate process understanding progressively. |

---

# 3. Business Process Hierarchy

## 3.1 Process Hierarchy Overview

The proposed process hierarchy consists of three levels.

### Level 1 – Business Process Groups

Represents the major operational areas of the real estate consultancy.

### Level 2 – Business Processes

Represents the identifiable end-to-end business processes within each group.

### Level 3 – Process Activities

Represents the individual tasks, decisions, interactions and information exchanges within a process.

Detailed Level 3 activities will be documented during process investigation and modelling.

## 3.2 Proposed Business Process Landscape

The following process groups define the initial scope for investigation.

| Process Group ID | Business Process Group | Business Purpose | Priority |
|---|---|---|---|
| PG-001 | Property Acquisition and Management | Maintain information about properties available for consultancy services. | High |
| PG-002 | Property Owner and Seller Management | Manage relationships and information associated with property owners and sellers. | High |
| PG-003 | Customer Management | Maintain buyer and tenant information and customer interactions. | High |
| PG-004 | Enquiry Management | Capture and manage incoming customer enquiries. | Critical |
| PG-005 | Lead and Opportunity Management | Qualify and manage potential property transactions. | Critical |
| PG-006 | Agent Assignment and Coordination | Coordinate agent responsibilities and operational activities. | High |
| PG-007 | Follow-up Management | Track customer communication and pending actions. | Critical |
| PG-008 | Property Search and Matching | Identify suitable properties based on customer requirements. | High |
| PG-009 | Site Visit Management | Coordinate property visits and record outcomes. | High |
| PG-010 | Negotiation Management | Track commercial discussions between relevant parties. | High |
| PG-011 | Transaction Management | Track the progression and outcome of property opportunities. | High |
| PG-012 | Management Reporting | Provide operational visibility and management information. | Medium |
| PG-013 | User and Access Administration | Manage system users and their access responsibilities. | Medium |

Priority is preliminary and based on expected business importance and relevance to the proposed platform. It is not a stakeholder-approved priority.

## 3.3 Process Hierarchy Diagram – Conceptual

```text
REAL ESTATE CONSULTANCY OPERATIONS
|
+-- Property Acquisition and Management
|   +-- Property Information Collection
|   +-- Property Verification and Review
|   +-- Property Registration
|   +-- Property Availability Maintenance
|
+-- Property Owner and Seller Management
|   +-- Owner Registration
|   +-- Owner Information Maintenance
|   +-- Property Ownership Association
|
+-- Customer Management
|   +-- Buyer Registration
|   +-- Tenant Registration
|   +-- Customer Requirement Capture
|   +-- Customer Information Maintenance
|
+-- Enquiry Management
|   +-- Enquiry Capture
|   +-- Enquiry Classification
|   +-- Enquiry Assignment
|   +-- Enquiry Status Tracking
|
+-- Lead and Opportunity Management
|   +-- Lead Qualification
|   +-- Opportunity Creation
|   +-- Opportunity Progress Tracking
|
+-- Agent Assignment and Coordination
|   +-- Agent Availability Assessment
|   +-- Agent Assignment
|   +-- Work Allocation
|
+-- Follow-up Management
|   +-- Follow-up Planning
|   +-- Follow-up Execution
|   +-- Follow-up Outcome Recording
|
+-- Property Search and Matching
|   +-- Requirement Analysis
|   +-- Property Search
|   +-- Property Shortlisting
|   +-- Property Recommendation
|
+-- Site Visit Management
|   +-- Visit Planning
|   +-- Visit Scheduling
|   +-- Visit Coordination
|   +-- Visit Outcome Recording
|
+-- Negotiation Management
|   +-- Offer Communication
|   +-- Negotiation Tracking
|   +-- Commercial Agreement Recording
|
+-- Transaction Management
|   +-- Transaction Initiation
|   +-- Transaction Progress Tracking
|   +-- Transaction Outcome Recording
|
+-- Management Reporting
|   +-- Operational Reporting
|   +-- Lead Performance Reporting
|   +-- Agent Activity Reporting
|
+-- User and Access Administration
    +-- User Creation
    +-- Role Assignment
    +-- Access Management
```

This hierarchy is a conceptual decomposition. It does not establish that each listed activity currently exists as a formal business process at Vaishnavi Realty.

---

# 4. Business Process Inventory

## 4.1 Inventory Purpose

The Business Process Inventory identifies the processes that require investigation and documentation.

Each process will receive a unique process identifier to support process modelling, gap analysis, requirements traceability and future-state design.

## 4.2 Property Acquisition and Management

| Process ID | Process Name | Preliminary Description | Expected Outcome |
|---|---|---|---|
| PR-001 | Property Information Collection | Collect information about residential properties offered for sale or rent. | Property information available for assessment. |
| PR-002 | Property Review and Verification | Review submitted property information and identify missing or inconsistent details. | Property information assessed. |
| PR-003 | Property Registration | Record property details in the business information system or relevant record-keeping mechanism. | Property record created. |
| PR-004 | Property Availability Maintenance | Maintain property availability and status information. | Property status information maintained. |
| PR-005 | Property Information Update | Update property attributes, pricing or other relevant information. | Property information remains current. |

## 4.3 Property Owner and Seller Management

| Process ID | Process Name | Preliminary Description | Expected Outcome |
|---|---|---|---|
| PR-006 | Owner Registration | Capture information about property owners or sellers. | Owner information recorded. |
| PR-007 | Owner Information Maintenance | Update owner contact and relationship information. | Owner information maintained. |
| PR-008 | Property Ownership Association | Associate property records with relevant owner records. | Ownership relationship recorded. |

## 4.4 Customer Management

| Process ID | Process Name | Preliminary Description | Expected Outcome |
|---|---|---|---|
| PR-009 | Buyer Registration | Capture information about customers seeking to purchase residential property. | Buyer record established. |
| PR-010 | Tenant Registration | Capture information about customers seeking rental accommodation. | Tenant record established. |
| PR-011 | Customer Requirement Capture | Capture budget, location, property type and other preferences. | Customer requirement profile established. |
| PR-012 | Customer Information Maintenance | Update customer information and relevant interaction details. | Customer record maintained. |

## 4.5 Enquiry Management

| Process ID | Process Name | Preliminary Description | Expected Outcome |
|---|---|---|---|
| PR-013 | Enquiry Capture | Record incoming enquiries from relevant communication channels. | Enquiry record created. |
| PR-014 | Enquiry Classification | Identify enquiry type, purpose and relevant property or customer context. | Enquiry categorized. |
| PR-015 | Enquiry Assignment | Assign an enquiry to an appropriate responsible person. | Enquiry ownership established. |
| PR-016 | Enquiry Status Tracking | Maintain the current status of an enquiry. | Enquiry progress visible. |

## 4.6 Lead and Opportunity Management

| Process ID | Process Name | Preliminary Description | Expected Outcome |
|---|---|---|---|
| PR-017 | Lead Qualification | Assess whether an enquiry represents a potential business opportunity. | Lead qualification outcome recorded. |
| PR-018 | Opportunity Creation | Establish a manageable business opportunity from a qualified enquiry. | Opportunity record established. |
| PR-019 | Opportunity Progress Tracking | Monitor opportunity progress through relevant business stages. | Opportunity status visible. |
| PR-020 | Opportunity Closure | Record whether an opportunity resulted in a successful or unsuccessful outcome. | Opportunity outcome recorded. |

## 4.7 Agent Assignment and Coordination

| Process ID | Process Name | Preliminary Description | Expected Outcome |
|---|---|---|---|
| PR-021 | Agent Information Management | Maintain agent information and relevant responsibilities. | Agent information available. |
| PR-022 | Agent Assignment | Allocate enquiries or opportunities to agents. | Responsibility assigned. |
| PR-023 | Agent Activity Tracking | Monitor relevant activities performed by agents. | Activity visibility established. |
| PR-024 | Workload Coordination | Coordinate assigned work and pending activities. | Work allocation visibility established. |

## 4.8 Follow-up Management

| Process ID | Process Name | Preliminary Description | Expected Outcome |
|---|---|---|---|
| PR-025 | Follow-up Planning | Identify and schedule required customer or owner follow-ups. | Follow-up action planned. |
| PR-026 | Follow-up Execution | Perform the planned communication or action. | Follow-up activity performed. |
| PR-027 | Follow-up Outcome Recording | Record communication outcomes and next actions. | Follow-up history maintained. |
| PR-028 | Pending Follow-up Monitoring | Identify pending or overdue follow-up activities. | Outstanding actions visible. |

## 4.9 Property Search and Matching

| Process ID | Process Name | Preliminary Description | Expected Outcome |
|---|---|---|---|
| PR-029 | Customer Requirement Analysis | Interpret customer preferences and property needs. | Search criteria established. |
| PR-030 | Property Search | Identify available properties based on search criteria. | Candidate properties identified. |
| PR-031 | Property Shortlisting | Evaluate candidate properties against customer requirements. | Relevant properties shortlisted. |
| PR-032 | Property Recommendation | Communicate suitable property options to the customer. | Recommendations communicated. |

## 4.10 Site Visit Management

| Process ID | Process Name | Preliminary Description | Expected Outcome |
|---|---|---|---|
| PR-033 | Site Visit Planning | Identify properties and visit requirements. | Visit plan established. |
| PR-034 | Site Visit Scheduling | Coordinate visit dates and times with relevant participants. | Visit scheduled. |
| PR-035 | Site Visit Coordination | Coordinate the visit between customer, agent and relevant property representative. | Visit coordination completed. |
| PR-036 | Site Visit Outcome Recording | Record customer feedback and next actions after a visit. | Visit outcome captured. |
| PR-037 | Site Visit Rescheduling or Cancellation | Handle changes to scheduled visits. | Visit status updated. |

## 4.11 Negotiation Management

| Process ID | Process Name | Preliminary Description | Expected Outcome |
|---|---|---|---|
| PR-038 | Negotiation Initiation | Record the start of commercial discussions. | Negotiation initiated. |
| PR-039 | Offer Communication | Capture and communicate relevant offers or counteroffers. | Offer information recorded. |
| PR-040 | Negotiation Progress Tracking | Monitor negotiation status and outstanding actions. | Negotiation progress visible. |
| PR-041 | Negotiation Outcome Recording | Record agreement or unsuccessful negotiation outcome. | Negotiation outcome documented. |

## 4.12 Transaction Management

| Process ID | Process Name | Preliminary Description | Expected Outcome |
|---|---|---|---|
| PR-042 | Transaction Initiation | Initiate transaction tracking after relevant business agreement. | Transaction record established. |
| PR-043 | Transaction Progress Tracking | Track transaction milestones and pending activities within consultancy scope. | Transaction progress visible. |
| PR-044 | Transaction Completion Recording | Record the completion outcome based on available business confirmation. | Completion status recorded. |
| PR-045 | Transaction Failure or Withdrawal Recording | Record unsuccessful, withdrawn or cancelled transaction outcomes. | Final outcome documented. |

## 4.13 Management Reporting

| Process ID | Process Name | Preliminary Description | Expected Outcome |
|---|---|---|---|
| PR-046 | Operational Reporting | Review operational records and pending activities. | Operational visibility provided. |
| PR-047 | Lead Performance Reporting | Review lead volumes, status and progression. | Lead performance information available. |
| PR-048 | Agent Activity Reporting | Review relevant agent assignments and activities. | Agent activity visibility provided. |
| PR-049 | Transaction Reporting | Review transaction outcomes and progress. | Transaction information available. |

## 4.14 User and Access Administration

| Process ID | Process Name | Preliminary Description | Expected Outcome |
|---|---|---|---|
| PR-050 | User Registration and Creation | Establish authorized system user accounts. | User account created. |
| PR-051 | Role Assignment | Assign appropriate roles and access responsibilities. | User permissions established. |
| PR-052 | User Access Maintenance | Update, deactivate or otherwise maintain user access. | Access information maintained. |

---

# 5. End-to-End Business Process Relationships

## 5.1 Purpose

Individual business processes are interconnected. An enquiry may create a lead, which may require customer requirement analysis, property matching, site visits, negotiation and eventual transaction tracking.

The process landscape must therefore be analyzed as an interconnected business lifecycle rather than as isolated functional activities.

## 5.2 Preliminary End-to-End Lifecycle

The following sequence represents the proposed business scenario.

1. Property information is obtained and reviewed.
2. Relevant property information is registered.
3. Property owner information is recorded and associated.
4. A buyer or tenant enquiry is received.
5. Customer information and requirements are captured.
6. The enquiry is classified and assigned.
7. The enquiry is evaluated for lead qualification.
8. A qualified opportunity is monitored.
9. An agent coordinates customer engagement.
10. Suitable properties are searched and shortlisted.
11. Property options are communicated to the customer.
12. Site visits are planned and coordinated.
13. Visit outcomes and customer feedback are recorded.
14. Further follow-ups are conducted.
15. Negotiation is initiated where appropriate.
16. Negotiation outcomes are recorded.
17. Transaction progress is tracked where applicable.
18. The final opportunity or transaction outcome is recorded.
19. Management information is made available for reporting.

The actual process order, handoffs, decision conditions and exceptions must be validated during investigation.

## 5.3 Process Dependency Relationships

| Source Process | Dependent Process | Relationship |
|---|---|---|
| PR-001 Property Information Collection | PR-003 Property Registration | Property information supports property record creation. |
| PR-006 Owner Registration | PR-008 Property Ownership Association | Owner information supports property-owner association. |
| PR-013 Enquiry Capture | PR-014 Enquiry Classification | Captured enquiries require classification. |
| PR-014 Enquiry Classification | PR-015 Enquiry Assignment | Classification may support assignment decisions. |
| PR-015 Enquiry Assignment | PR-017 Lead Qualification | Assigned enquiries may proceed to qualification. |
| PR-011 Customer Requirement Capture | PR-029 Customer Requirement Analysis | Captured preferences support property search criteria. |
| PR-029 Customer Requirement Analysis | PR-030 Property Search | Search criteria guide property identification. |
| PR-030 Property Search | PR-031 Property Shortlisting | Candidate properties are evaluated. |
| PR-031 Property Shortlisting | PR-032 Property Recommendation | Suitable options may be communicated. |
| PR-032 Property Recommendation | PR-033 Site Visit Planning | Customer interest may lead to visit planning. |
| PR-036 Site Visit Outcome Recording | PR-025 Follow-up Planning | Visit outcomes may generate follow-up actions. |
| PR-036 Site Visit Outcome Recording | PR-038 Negotiation Initiation | Positive customer interest may lead to negotiation. |
| PR-041 Negotiation Outcome Recording | PR-042 Transaction Initiation | An agreed outcome may lead to transaction tracking. |
| PR-044 Transaction Completion Recording | PR-049 Transaction Reporting | Recorded outcomes support management reporting. |

These relationships are preliminary and should not be interpreted as mandatory transitions. For example, an enquiry may be closed without becoming a qualified lead.

---

# 6. Process Boundaries and Definitions

## 6.1 Process Definition Standard

Each detailed process will be documented using the following attributes.

| Attribute | Description |
|---|---|
| Process ID | Unique process reference. |
| Process Name | Business process title. |
| Process Group | Associated process group. |
| Process Objective | Purpose of the process. |
| Process Owner | Role accountable for process performance, if established. |
| Trigger | Event that initiates the process. |
| Preconditions | Conditions required before execution. |
| Inputs | Information or resources required. |
| Activities | Tasks and decisions performed. |
| Outputs | Results produced. |
| Customers / Recipients | Parties receiving the output. |
| Participants | Roles involved in execution. |
| Systems / Tools | Tools used, if established. |
| Business Rules | Conditions governing process behavior. |
| Exceptions | Alternative or exceptional scenarios. |
| End Condition | Condition indicating process completion. |
| Performance Measures | Measures used to assess process performance. |
| Evidence Source | Source supporting the documented process. |
| Validation Status | Current validation state. |

## 6.2 Process Boundary Definitions

The following preliminary boundaries will guide investigation.

| Process Group | Preliminary Start Boundary | Preliminary End Boundary |
|---|---|---|
| Property Acquisition and Management | Property information becomes available to the consultancy. | Property information is recorded and its status is maintained. |
| Owner and Seller Management | An owner or seller is identified for consultancy purposes. | Relevant owner information and property associations are maintained. |
| Customer Management | A prospective buyer or tenant is identified. | Customer information and requirements are maintained. |
| Enquiry Management | An enquiry is received. | The enquiry is classified, assigned or closed according to the applicable process. |
| Lead and Opportunity Management | An enquiry is considered for qualification. | An opportunity outcome is recorded. |
| Agent Assignment and Coordination | Work requiring agent responsibility is identified. | Responsibility and related activity tracking are established. |
| Follow-up Management | A follow-up need is identified. | The follow-up outcome and next action are recorded. |
| Property Search and Matching | Customer property requirements are available. | Relevant property options are shortlisted or communicated. |
| Site Visit Management | A potential visit is identified. | Visit outcome, cancellation or rescheduling is recorded. |
| Negotiation Management | Commercial discussion is initiated. | Negotiation outcome is recorded. |
| Transaction Management | A transaction is initiated for tracking. | Transaction outcome is recorded. |
| Management Reporting | Reporting information is required. | Relevant management information is produced. |
| User and Access Administration | A user access need is identified. | User access is established or maintained. |

These boundaries are initial analysis definitions and may be revised following process investigation.

---

# 7. Process Participants and Responsibilities

## 7.1 Participant Groups

The process landscape may involve the following participant groups, consistent with the stakeholder register in PC-PI-004.

| Stakeholder ID | Stakeholder Role | Preliminary Process Involvement |
|---|---|---|
| STK-001 | Business Owner / Sponsor | Business oversight and major decisions. |
| STK-002 | Sales Manager | Operational coordination and sales-related decisions. |
| STK-003 | Real Estate Agent | Customer communication, property coordination and follow-ups. |
| STK-004 | Operations Coordinator | Administrative and operational coordination. |
| STK-005 | Business Analyst | Process investigation, modelling and analysis. |
| STK-006 | Project Manager / Delivery Lead | Project coordination and delivery governance. |
| STK-007 | Development Team | Solution feasibility and implementation. |
| STK-008 | QA Team | Verification and quality assurance. |
| STK-009 | System Administrator | User administration and access management. |
| STK-010 | Property Owner / Seller | Property information and owner-side coordination. |
| STK-011 | Buyer | Property purchase enquiries and decisions. |
| STK-012 | Tenant | Rental enquiries and decisions. |
| STK-013 | External Property Representative | Property-related coordination where applicable. |

## 7.2 Participant-to-Process Mapping

| Process Group | Primary Proposed Participants | Supporting Participants |
|---|---|---|
| Property Acquisition and Management | STK-003, STK-004, STK-010 | STK-002, STK-013 |
| Owner and Seller Management | STK-003, STK-004, STK-010 | STK-002 |
| Customer Management | STK-003, STK-004, STK-011, STK-012 | STK-002 |
| Enquiry Management | STK-002, STK-003, STK-004 | STK-011, STK-012 |
| Lead and Opportunity Management | STK-002, STK-003 | STK-001 |
| Agent Assignment and Coordination | STK-002, STK-003 | STK-004 |
| Follow-up Management | STK-003 | STK-002, STK-004, STK-011, STK-012 |
| Property Search and Matching | STK-003 | STK-002, STK-011, STK-012 |
| Site Visit Management | STK-003, STK-010, STK-011, STK-012 | STK-013 |
| Negotiation Management | STK-002, STK-003, STK-010, STK-011, STK-012 | STK-001 |
| Transaction Management | STK-002, STK-003, STK-004 | STK-010, STK-011, STK-012 |
| Management Reporting | STK-001, STK-002, STK-004 | STK-003 |
| User and Access Administration | STK-009 | STK-001, STK-002 |

This matrix is a proposed investigation guide, not a confirmed responsibility assignment.

---

# 8. Process Investigation Prioritization

## 8.1 Prioritization Criteria

Processes will be prioritized using the following factors:

- Relevance to core business objectives.
- Expected business impact.
- Degree of operational coordination.
- Dependency on other processes.
- Potential for manual effort reduction.
- Importance to customer experience.
- Importance to transaction progression.
- Relevance to the initial platform scope.

## 8.2 Investigation Priority

| Priority | Meaning | Investigation Approach |
|---|---|---|
| Critical | Essential to understanding the core business lifecycle. | Detailed investigation and modelling. |
| High | Significant supporting process with operational dependencies. | Detailed investigation after critical flows are understood. |
| Medium | Supporting process relevant to management or administration. | Focused investigation based on scope. |
| Low | Limited relevance to the initial release. | Defer or document as a future consideration. |

## 8.3 Prioritized Process Groups

| Process Group ID | Process Group | Priority | Rationale |
|---|---|---|---|
| PG-004 | Enquiry Management | Critical | Represents an important entry point into the business lifecycle. |
| PG-005 | Lead and Opportunity Management | Critical | Supports management of potential business opportunities. |
| PG-007 | Follow-up Management | Critical | Supports continuity of customer engagement. |
| PG-001 | Property Acquisition and Management | High | Provides the property information required for consultancy activities. |
| PG-002 | Property Owner and Seller Management | High | Supports owner relationships and property information. |
| PG-003 | Customer Management | High | Supports customer information and requirements. |
| PG-006 | Agent Assignment and Coordination | High | Supports responsibility and activity coordination. |
| PG-008 | Property Search and Matching | High | Connects customer requirements with available properties. |
| PG-009 | Site Visit Management | High | Supports customer evaluation of property options. |
| PG-010 | Negotiation Management | High | Supports commercial progression. |
| PG-011 | Transaction Management | High | Supports visibility of business outcomes. |
| PG-012 | Management Reporting | Medium | Supports operational monitoring and decision-making. |
| PG-013 | User and Access Administration | Medium | Supports controlled platform usage. |

## 8.4 Recommended Investigation Sequence

The proposed investigation sequence is:

**Sequence 1 – Core Business Intake**

- Property information collection.
- Owner information management.
- Customer information management.
- Enquiry capture and classification.

**Sequence 2 – Opportunity Management**

- Enquiry assignment.
- Lead qualification.
- Opportunity tracking.
- Agent coordination.
- Follow-up management.

**Sequence 3 – Property Engagement**

- Customer requirement analysis.
- Property search and shortlisting.
- Property recommendation.
- Site visit planning and execution.

**Sequence 4 – Commercial Progression**

- Negotiation.
- Offer management.
- Transaction initiation and tracking.
- Outcome recording.

**Sequence 5 – Supporting Operations**

- Management reporting.
- User administration.
- Access management.

The sequence is intended to support logical investigation and does not imply that business operations always occur in a single linear path.

---

# 9. Process Information and Investigation Requirements

## 9.1 Information Collection Objectives

The Business Analyst must obtain sufficient information to understand:

- What activities are performed.
- Why each activity is performed.
- Who performs the activity.
- When the activity occurs.
- What triggers the activity.
- What information is required.
- Where information is recorded.
- Which decisions are made.
- What business rules apply.
- What happens when an activity fails.
- How completion is determined.
- How process performance is measured.

## 9.2 Process Investigation Matrix

| Investigation Area | Information to Capture | Expected Analysis Output |
|---|---|---|
| Process Trigger | Events initiating the process. | Trigger definition. |
| Process Ownership | Accountable role and responsible participants. | Responsibility mapping. |
| Process Activities | Tasks performed and their sequence. | Activity flow. |
| Business Decisions | Decision points and decision criteria. | Decision logic. |
| Information Inputs | Information required to begin or perform activities. | Input inventory. |
| Information Outputs | Records, communications and results produced. | Output inventory. |
| Systems and Tools | Existing tools or methods used. | Application and tool inventory. |
| Communication | Handoffs and interactions between participants. | Communication flow. |
| Business Rules | Policies, thresholds and conditions. | Business rule inventory. |
| Exceptions | Rejections, cancellations, delays and alternate paths. | Exception flow. |
| Performance | Time, volume, completion and delay measures. | Process performance measures. |
| Pain Points | Difficulties and operational challenges. | Process gap register. |

## 9.3 Process-Specific Investigation Topics

### Property Management

- How is property information obtained?
- Who provides property information?
- What details are collected?
- How are missing details handled?
- How is property availability confirmed?
- How are property records updated?
- How are duplicate property records identified?
- How is property information made available to agents?

### Owner and Seller Management

- How are property owners identified?
- What information is collected?
- How is owner information associated with properties?
- How are owner instructions communicated?
- How are owner details updated?
- How are multiple properties associated with one owner?

### Customer Management

- How are buyers and tenants identified?
- What customer information is collected?
- How are purchase and rental requirements distinguished?
- How are customer preferences captured?
- How are repeat customers handled?
- How are duplicate customer records managed?

### Enquiry Management

- What channels generate enquiries?
- Who receives enquiries?
- How are enquiries recorded?
- How are enquiries categorized?
- How are enquiries assigned?
- How is enquiry status monitored?
- How are unassigned or unanswered enquiries handled?

### Lead and Opportunity Management

- What qualifies an enquiry as a lead?
- Who determines lead qualification?
- What information is required?
- What opportunity stages are used?
- How are unsuccessful opportunities closed?
- How are duplicate opportunities handled?

### Agent Assignment and Coordination

- Who assigns agents?
- What factors influence assignment?
- How are workload and availability considered?
- How are assignments communicated?
- How are reassignment requests handled?
- How is agent activity monitored?

### Follow-up Management

- How are follow-ups identified?
- Who determines the next follow-up date?
- What communication channels are used?
- How are completed follow-ups recorded?
- How are overdue follow-ups identified?
- How are unsuccessful contact attempts handled?

### Property Search and Matching

- How are customer requirements translated into search criteria?
- Which property attributes are considered?
- How are available properties searched?
- How are shortlisted properties evaluated?
- Who recommends properties?
- How are customer responses recorded?

### Site Visit Management

- Who initiates a site visit?
- How are visit dates coordinated?
- Which participants need to be informed?
- How are cancellations and rescheduling handled?
- How is customer feedback recorded?
- What happens after an unsuccessful visit?

### Negotiation Management

- Who participates in negotiations?
- How are offers communicated?
- How are counteroffers recorded?
- Who has authority to agree commercial terms?
- How are rejected offers handled?
- How is negotiation completion determined?

### Transaction Management

- What event initiates transaction tracking?
- Which milestones are monitored?
- Who updates transaction progress?
- What information is required to record completion?
- How are withdrawn or unsuccessful transactions handled?
- What transaction information is required for management reporting?

### Management Reporting

- Which reports are required?
- Who uses the reports?
- What decisions do the reports support?
- Which data sources are involved?
- How frequently are reports needed?
- How are missing or inaccurate records identified?

### User and Access Administration

- Who can request user access?
- Who creates user accounts?
- Which roles require different access permissions?
- How are role changes handled?
- How are inactive users managed?
- How are access changes recorded?

---

# 10. Process Analysis and Modelling Standards

## 10.1 Modelling Objectives

Process modelling will provide a visual representation of how business activities are performed and how participants interact.

The models should support:

- Understanding the existing business workflow.
- Identifying process boundaries.
- Identifying responsibilities.
- Understanding decisions.
- Identifying handoffs.
- Identifying bottlenecks.
- Identifying exceptions.
- Comparing current-state and future-state workflows.

## 10.2 Recommended Modelling Techniques

| Technique | Purpose | Application |
|---|---|---|
| SIPOC | Understand suppliers, inputs, process, outputs and customers. | High-level process understanding. |
| BPMN 2.0 | Represent process activities, events, gateways and interactions. | Detailed process modelling. |
| Swimlane Diagram | Represent activities across responsible participants. | Responsibility and handoff analysis. |
| Value Stream Analysis | Identify delays and non-value-adding activities. | Process improvement analysis. |
| Decision Table | Represent complex decision conditions. | Qualification and assignment rules. |
| Business Rule Catalogue | Document operational policies and conditions. | Requirements and rule analysis. |
| Data Flow Diagram | Represent information movement between processes and systems. | Information flow analysis. |

## 10.3 Recommended Modelling Notation

BPMN 2.0 will be the primary notation for detailed business process modelling.

The following elements will be used where appropriate:

| BPMN Element | Purpose |
|---|---|
| Start Event | Indicates process initiation. |
| End Event | Indicates process completion. |
| Task | Represents an activity. |
| Exclusive Gateway | Represents a decision with alternative paths. |
| Parallel Gateway | Represents parallel activities. |
| Sequence Flow | Represents process sequence. |
| Message Flow | Represents communication between participants. |
| Pool | Represents a participant or organizational boundary. |
| Lane | Represents a role or functional responsibility. |
| Data Object | Represents information used or produced. |

Models must use appropriate BPMN semantics rather than relying on decorative shapes alone.

## 10.4 AS-IS Modelling Standards

An AS-IS model must:

- Represent the current process as understood from investigation.
- Identify the evidence source.
- Identify process participants.
- Show activity sequence.
- Show relevant decisions.
- Include material exceptions.
- Identify manual and system-supported activities.
- Identify process handoffs.
- Avoid inserting proposed improvements into the current-state model.
- Clearly identify unverified or incomplete information.

## 10.5 TO-BE Modelling Standards

A TO-BE model must:

- Address identified process gaps.
- Align with agreed business objectives.
- Define improved responsibilities and workflows.
- Identify automation opportunities.
- Consider business rules and exceptions.
- Identify information requirements.
- Consider operational feasibility.
- Remain within agreed project scope.
- Be validated with relevant stakeholders.

---

# 11. Process Performance Analysis Framework

## 11.1 Purpose

Process performance analysis will establish how effectively existing business processes operate.

Where actual measurements are available, they will be used to establish a baseline.

Where measurements are unavailable, the absence of evidence will be recorded rather than replaced with invented performance values.

## 11.2 Performance Dimensions

| Dimension | Analysis Focus |
|---|---|
| Process Time | Time required to complete activities or the overall process. |
| Process Volume | Number of records or cases handled. |
| Process Completion | Proportion of processes completed successfully. |
| Process Delay | Pending or overdue activities. |
| Process Accuracy | Accuracy and completeness of information. |
| Process Efficiency | Manual effort and unnecessary repetition. |
| Process Visibility | Ability to determine current process status. |
| Process Consistency | Degree of adherence to defined procedures. |
| Customer Experience | Customer-facing delays and communication quality. |
| Resource Utilization | Distribution of work and responsibilities. |

## 11.3 Preliminary Process Measures

| Metric ID | Metric | Calculation |
|---|---|---|
| PM-001 | Enquiry Assignment Rate | Assigned enquiries ÷ Total enquiries × 100 |
| PM-002 | Enquiry Status Completeness | Enquiries with recorded status ÷ Total enquiries × 100 |
| PM-003 | Follow-up Completion Rate | Completed follow-ups ÷ Planned follow-ups × 100 |
| PM-004 | Overdue Follow-up Rate | Overdue follow-ups ÷ Total due follow-ups × 100 |
| PM-005 | Property Information Completeness | Complete property records ÷ Total property records × 100 |
| PM-006 | Customer Information Completeness | Complete customer records ÷ Total customer records × 100 |
| PM-007 | Site Visit Outcome Recording Rate | Visits with recorded outcomes ÷ Completed visits × 100 |
| PM-008 | Opportunity Status Completeness | Opportunities with recorded status ÷ Total opportunities × 100 |
| PM-009 | Transaction Outcome Recording Rate | Transactions with recorded outcomes ÷ Total transactions × 100 |
| PM-010 | Process Manual Effort | Time spent on defined manual process activities. |

These measures are proposed analysis measures. Their definitions, data availability and applicability must be validated during investigation.

---

# 12. Process Gap Identification Framework

## 12.1 Purpose

Process gap analysis will identify differences between the current business process and the desired business outcome.

The analysis will examine both operational and information-related gaps.

## 12.2 Gap Categories

| Gap Category | Description | Example Investigation Area |
|---|---|---|
| GAP-CAT-001 | Process Gap | Unclear or repetitive process steps. |
| GAP-CAT-002 | Information Gap | Missing or incomplete business information. |
| GAP-CAT-003 | Responsibility Gap | Unclear process ownership or assignment. |
| GAP-CAT-004 | Communication Gap | Delayed or incomplete communication. |
| GAP-CAT-005 | Technology Gap | Reliance on disconnected or unsuitable tools. |
| GAP-CAT-006 | Control Gap | Missing checks, approvals or status controls. |
| GAP-CAT-007 | Visibility Gap | Limited ability to monitor process progress. |
| GAP-CAT-008 | Performance Gap | Delays or inefficient activity execution. |
| GAP-CAT-009 | Reporting Gap | Insufficient information for operational decisions. |
| GAP-CAT-010 | Customer Experience Gap | Unclear or inconsistent customer interactions. |

## 12.3 Process Gap Register Structure

Each identified gap should contain:

| Field | Description |
|---|---|
| Gap ID | Unique GAP reference. |
| Process ID | Related business process. |
| Gap Category | Type of gap. |
| Gap Description | Detailed explanation. |
| Evidence Source | Source supporting the finding. |
| Current Condition | Existing process condition. |
| Desired Condition | Expected business condition. |
| Business Impact | Effect on business operations. |
| Root Cause | Identified or suspected cause. |
| Improvement Opportunity | Potential improvement. |
| Priority | Relative importance. |
| Validation Status | Validation state. |
| Related Objective | Associated business objective. |
| Related Requirement | Requirement reference, when established. |

A potential problem must not be recorded as a verified process gap until sufficient evidence is available.

---

# 13. Process Analysis Deliverables

The following deliverables are expected during the process analysis stage.

| Deliverable ID | Deliverable | Purpose |
|---|---|---|
| PAD-001 | Business Process Inventory | Identify processes requiring investigation. |
| PAD-002 | Process Boundary Definitions | Define process scope and start/end conditions. |
| PAD-003 | Process Participant Matrix | Identify roles involved in processes. |
| PAD-004 | SIPOC Analysis | Establish high-level process context. |
| PAD-005 | AS-IS Process Models | Document current-state workflows. |
| PAD-006 | Process Information Inventory | Identify information used and produced. |
| PAD-007 | Business Rule Catalogue | Document applicable business rules. |
| PAD-008 | Process Performance Baseline | Establish available current-state measures. |
| PAD-009 | Process Gap Register | Identify and classify process gaps. |
| PAD-010 | Root Cause Analysis | Investigate causes of identified problems. |
| PAD-011 | Process Improvement Register | Record improvement opportunities. |
| PAD-012 | TO-BE Process Models | Document proposed future-state workflows. |
| PAD-013 | Process Validation Records | Record stakeholder validation outcomes. |
| PAD-014 | Process-to-Requirement Traceability | Link processes and gaps to requirements. |

The deliverables will be developed iteratively as process investigation progresses.

---

# 14. Process Analysis Roles and Responsibilities

| Activity | Business Analyst | Business Owner | Business Representatives | Project Manager | Development Team | QA Team |
|---|---|---|---|---|---|---|
| Process Inventory | Responsible | Consulted | Consulted | Informed | Informed | Informed |
| Process Investigation | Responsible | Consulted | Participates | Informed | Consulted | Informed |
| AS-IS Modelling | Responsible | Reviews | Validates | Informed | Consulted | Informed |
| Process Gap Analysis | Responsible | Reviews | Consulted | Informed | Consulted | Consulted |
| Improvement Identification | Responsible | Decision input | Consulted | Consulted | Consulted | Consulted |
| TO-BE Modelling | Responsible | Reviews / Approves where authorized | Validates | Informed | Consulted | Consulted |
| Process Validation | Coordinates | Approves where authorized | Participates | Informed | Consulted | Consulted |
| Process-to-Requirement Traceability | Responsible | Consulted | Consulted | Informed | Consulted | Consulted |

This matrix represents proposed responsibilities. Formal authority must be confirmed through project governance.

---

# 15. Assumptions, Constraints and Dependencies

## 15.1 Assumptions

| Assumption ID | Description | Status |
|---|---|---|
| PA-ASM-001 | The simulated business scenario involves residential property sales and rentals. | Working assumption |
| PA-ASM-002 | Property, customer and enquiry information are relevant business information categories. | Working assumption |
| PA-ASM-003 | Agents participate in customer and property coordination. | Working assumption |
| PA-ASM-004 | Enquiries may progress into leads and business opportunities. | Proposed business model |
| PA-ASM-005 | Site visits may occur before negotiation and transaction progression. | Proposed business model |
| PA-ASM-006 | Business processes may include both manual and system-supported activities. | Investigation assumption |
| PA-ASM-007 | The process landscape will be refined through elicitation. | Analysis approach |
| PA-ASM-008 | Detailed process performance data may not initially be available. | Planning assumption |

## 15.2 Constraints

| Constraint ID | Description | Impact |
|---|---|---|
| PA-CON-001 | Actual operational workflows have not been verified. | AS-IS processes cannot yet be treated as confirmed. |
| PA-CON-002 | Actual business policies and procedures are unavailable. | Business rules require investigation. |
| PA-CON-003 | Actual process volumes and performance data are unknown. | Quantitative baseline cannot yet be established. |
| PA-CON-004 | Actual staff responsibilities and reporting lines are unconfirmed. | Process ownership remains proposed. |
| PA-CON-005 | Existing systems and tools have not been established. | Technology-related process findings remain open. |
| PA-CON-006 | Stakeholder availability has not been confirmed. | Process investigation sequencing may change. |

## 15.3 Dependencies

| Dependency ID | Description | Impact |
|---|---|---|
| PA-DEP-001 | PC-PI-001 – Business Context and Organizational Understanding | Provides the preliminary business context. |
| PA-DEP-002 | PC-PI-002 – Business Problem Analysis and Statement | Provides potential problem areas. |
| PA-DEP-003 | PC-PI-003 – Business Objectives and Success Measures | Provides process improvement direction. |
| PA-DEP-004 | PC-PI-004 – Stakeholder Identification and Analysis | Identifies proposed process participants. |
| PA-DEP-005 | PC-PI-005 – Project Scope Statement | Establishes process analysis boundaries. |
| PA-DEP-006 | PC-BAP-003 – Stakeholder Engagement Plan | Supports stakeholder participation. |
| PA-DEP-007 | PC-BAP-004 – Requirements Elicitation Plan | Guides information gathering. |
| PA-DEP-008 | PC-BAP-006 – Business Analysis Governance and Quality Plan | Establishes review and quality controls. |

---

# 16. Open Questions

| Open Question ID | Question | Purpose |
|---|---|---|
| OQ-089 | What are the actual channels through which property information is received? | Understand property acquisition activities. |
| OQ-090 | How are property details currently recorded and maintained? | Understand property information management. |
| OQ-091 | How are buyers and tenants currently registered or identified? | Understand customer management. |
| OQ-092 | What channels generate customer enquiries? | Understand enquiry intake. |
| OQ-093 | How are enquiries assigned to agents or other responsible participants? | Understand responsibility allocation. |
| OQ-094 | What criteria determine whether an enquiry becomes a lead? | Understand qualification rules. |
| OQ-095 | How are follow-up activities planned and monitored? | Understand follow-up management. |
| OQ-096 | How are suitable properties identified for customer requirements? | Understand property search and matching. |
| OQ-097 | How are site visits coordinated and recorded? | Understand visit management. |
| OQ-098 | How are negotiation outcomes and transaction milestones tracked? | Understand commercial progression. |
| OQ-099 | What management reports are currently prepared? | Understand reporting needs. |
| OQ-100 | Which tools or systems are currently used across these activities? | Understand the existing technology landscape. |
| OQ-101 | Which operational activities create the greatest manual effort? | Identify improvement opportunities. |
| OQ-102 | What business rules govern property availability and customer engagement? | Identify operational policies. |
| OQ-103 | Which process exceptions occur frequently? | Identify alternative workflows. |
| OQ-104 | Who is accountable for each major business process? | Establish process ownership. |

---

# 17. Review and Approval

## 17.1 Review Criteria

This document should be reviewed for:

- Completeness of the proposed process landscape.
- Alignment with the approved project scope.
- Consistency with stakeholder roles.
- Correct process categorization.
- Logical process relationships.
- Appropriate investigation priorities.
- Clarity of process boundaries.
- Transparency of assumptions.
- Consistency with the BA planning framework.

## 17.2 Review and Approval Record

| Responsibility | Name | Status |
|---|---|---|
| Prepared By – Business Analyst | Rushikesh Gaikwad | Prepared |
| Business Reviewer | To Be Determined | Pending Review |
| Business Approver | To Be Determined | Pending Approval |
| Project Manager / Delivery Lead | To Be Determined | Pending Review |

---

# 18. Conclusion and Next Steps

This document establishes the preliminary business process landscape for the PropConnect project.

It identifies 13 proposed business process groups and 52 individual processes requiring investigation.

The inventory provides the basis for detailed process analysis, including process boundary definition, SIPOC analysis, stakeholder investigation, AS-IS process modelling, business rule identification and process gap assessment.

The next activity will focus on defining the process boundaries and high-level inputs, outputs, suppliers and customers for the priority business processes.

The process inventory must be refined as evidence becomes available. No process in this document should be represented as an observed or stakeholder-approved current-state workflow until it has been investigated and appropriately validated.

**Document ID:** PC-PA-001  
**Version:** 0.1  
**Document Status:** Initial Draft  
**Next Deliverable:** PC-PA-002 – SIPOC Analysis and Process Boundary Assessment
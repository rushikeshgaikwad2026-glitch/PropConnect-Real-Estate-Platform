# PROJECT SCOPE STATEMENT

## PropConnect – Real Estate Consultancy Operations Management Platform

---

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect |
| Client Organization | Vaishnavi Realty |
| Document Title | Project Scope Statement |
| Document ID | PC-PI-005 |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 0.1 |
| Document Status | Initial Draft |
| Project Stage | Project Initiation |
| Review Status | Pending Review |
| Approval Status | Pending Approval |
| Reference Documents | PC-PI-001 – Business Context and Organizational Understanding; PC-PI-002 – Business Problem Analysis and Statement; PC-PI-003 – Business Objectives and Success Measures; PC-PI-004 – Stakeholder Identification and Analysis |

---

## 1. Introduction

### 1.1 Purpose

The purpose of this document is to define the preliminary scope and boundaries of the PropConnect initiative.

The Project Scope Statement establishes the business capabilities, functional areas, deliverables, exclusions, constraints, assumptions and dependencies associated with the proposed solution.

It provides a common reference for understanding what the project is expected to deliver and what activities or capabilities are outside the initial release.

### 1.2 Background

Vaishnavi Realty is represented in this simulated business case as a residential real estate consultancy operating in Kharadi, Pune, Maharashtra.

The proposed initiative, PropConnect, aims to introduce a centralized digital platform to support selected real estate consultancy operations.

The business problem analysis identified potential challenges involving fragmented property information, customer records, enquiries, follow-ups, agent coordination, site visits, transaction monitoring and management reporting.

The business objectives and stakeholder analysis established the preliminary business outcomes and stakeholder groups that the proposed solution should support.

This document translates those findings into an initial project scope.

### 1.3 Scope Definition Objectives

The objectives are to:

- Establish the project scope boundary.
- Define the proposed solution capabilities.
- Identify functional areas included in the initial release.
- Identify activities and capabilities excluded from the initial release.
- Define major project deliverables.
- Establish preliminary scope constraints.
- Document scope assumptions and dependencies.
- Provide a baseline for requirements analysis and change control.

### 1.4 Scope Definition Principles

The following principles will guide scope definition:

1. Scope must align with the identified business need.
2. Capabilities must contribute to one or more business objectives.
3. Initial release scope must remain achievable and focused.
4. Requirements must be traceable to business needs.
5. Exclusions must be documented to prevent uncontrolled scope expansion.
6. Future enhancements must be distinguished from initial release commitments.
7. Scope changes must be assessed before acceptance.

---

## 2. Project Overview

### 2.1 Project Vision

To provide Vaishnavi Realty with a centralized web-based platform that supports its residential real estate consultancy operations through structured information management, coordinated business workflows and improved operational visibility.

### 2.2 Project Purpose

The project intends to digitize and support selected manual business activities through an integrated operational platform.

The solution is proposed to support the lifecycle from property information capture and customer enquiry through property matching, follow-up, site visit coordination, negotiation and transaction outcome recording.

### 2.3 Proposed Solution Overview

PropConnect is envisioned as a web-based Real Estate Consultancy Operations Management Platform.

The solution will provide authorized users with access to relevant business information and operational capabilities according to their assigned responsibilities.

The proposed platform will support:

- Property information management.
- Customer information management.
- Enquiry and lead lifecycle management.
- Agent assignment and activity tracking.
- Customer follow-up management.
- Property search and matching.
- Site visit scheduling and outcome tracking.
- Negotiation and transaction progression.
- User and role management.
- Management dashboards and reporting.

The detailed behavior of each capability will be established during requirements analysis.

---

## 3. Project Scope Statement

### 3.1 In-Scope Statement

The PropConnect initial release will include the analysis, design, development, testing and deployment preparation of a web-based platform intended to support the core residential real estate consultancy operations of Vaishnavi Realty.

The solution will provide structured capabilities for managing property information, customer records, enquiries, leads, agent assignments, follow-ups, property matching, site visits, negotiation progress, transaction outcomes and operational reporting.

The platform will include appropriate user authentication, role-based access and administrative capabilities to support controlled system usage.

The project will also include associated business analysis, requirements documentation, solution design, testing documentation and implementation-related deliverables.

### 3.2 Out-of-Scope Statement

The initial release will not include capabilities that extend beyond the defined residential real estate consultancy operational requirements.

Such capabilities may be considered as future enhancements following separate business evaluation and scope approval.

---

## 4. Functional Scope

### 4.1 Functional Scope Overview

The initial release is divided into functional capability areas.

| Scope ID | Functional Area | Description | Priority |
|---|---|---|---|
| FS-001 | User Authentication and Access Management | Manage authorized user access and role-based permissions. | High |
| FS-002 | Dashboard and Overview | Provide relevant operational summaries based on user responsibilities. | High |
| FS-003 | Property Management | Create, maintain, search and manage property information. | High |
| FS-004 | Property Owner Management | Maintain property-owner information and associated property relationships. | High |
| FS-005 | Customer Management | Maintain buyer and tenant profiles and their requirements. | High |
| FS-006 | Enquiry Management | Capture, assign and monitor incoming enquiries. | High |
| FS-007 | Lead Management | Track customer opportunities and their progression. | High |
| FS-008 | Agent Management | Maintain agent information and assignment responsibilities. | High |
| FS-009 | Follow-up Management | Record, schedule and monitor customer follow-up activities. | High |
| FS-010 | Property Search and Matching | Identify properties based on customer requirements and defined search criteria. | High |
| FS-011 | Site Visit Management | Schedule and track property visits and outcomes. | Medium |
| FS-012 | Negotiation Management | Record and monitor negotiation-related progress. | Medium |
| FS-013 | Transaction Tracking | Track transaction progress and record final outcomes. | Medium |
| FS-014 | Reports and Analytics | Provide operational reports and relevant business summaries. | Medium |
| FS-015 | Administrative Configuration | Support authorized administrative configuration and reference data management. | Medium |

Priorities are preliminary and will be validated during requirements prioritization.

### 4.2 Functional Scope Details

#### FS-001: User Authentication and Access Management

The system will support controlled access for authorized users.

Expected capabilities:

- User login and logout.
- User account administration.
- Role-based access permissions.
- Access restrictions based on assigned roles.
- Basic account status management.

Detailed security requirements will be defined separately.

#### FS-002: Dashboard and Overview

The system will provide relevant operational information to authorized users.

Expected capabilities:

- Display key operational summaries.
- Show relevant enquiry and lead information.
- Highlight pending follow-up activities.
- Display assigned tasks and activities.
- Provide management-level operational summaries.

Dashboard content and visibility will depend on user roles and validated reporting needs.

#### FS-003: Property Management

The system will support structured management of residential property records.

Expected capabilities:

- Create property records.
- View property details.
- Update property information.
- Maintain property status.
- Search and filter property records.
- Record relevant property attributes.
- Associate properties with owners.

#### FS-004: Property Owner Management

The system will support maintenance of property-owner information.

Expected capabilities:

- Create owner records.
- View and update owner details.
- Associate owners with property records.
- Retrieve properties associated with an owner.
- Maintain relevant owner contact information.

#### FS-005: Customer Management

The system will support management of prospective buyers and tenants.

Expected capabilities:

- Create customer records.
- Maintain customer contact details.
- Record customer type.
- Capture property preferences and requirements.
- View customer interaction history.
- Update customer information.

#### FS-006: Enquiry Management

The system will support structured recording and monitoring of enquiries.

Expected capabilities:

- Capture customer enquiries.
- Associate enquiries with customer records.
- Record enquiry source where available.
- Assign enquiries to responsible agents.
- Track enquiry status.
- View enquiry history.

#### FS-007: Lead Management

The system will support tracking of potential business opportunities.

Expected capabilities:

- Convert or associate qualified enquiries with leads.
- Maintain lead details.
- Track lead status.
- Monitor opportunity progression.
- Associate leads with customers and agents.
- Record relevant lead outcomes.

The detailed distinction between an enquiry and a lead will be defined during business process and requirements analysis.

#### FS-008: Agent Management

The system will support management of agent information and responsibilities.

Expected capabilities:

- Maintain agent profiles.
- Associate agents with enquiries and leads.
- View assigned activities.
- Support agent-related operational visibility.

#### FS-009: Follow-up Management

The system will support structured recording and monitoring of follow-up activities.

Expected capabilities:

- Create follow-up activities.
- Associate follow-ups with customers, enquiries or leads.
- Define due dates.
- Record completion status.
- Monitor pending and overdue follow-ups.
- Maintain follow-up history.

#### FS-010: Property Search and Matching

The system will support identifying suitable properties based on customer requirements.

Expected capabilities:

- Search properties using defined criteria.
- Filter properties by relevant attributes.
- Compare property information.
- Associate relevant properties with customer requirements.
- Support agents in identifying potential matches.

Automated recommendation algorithms and advanced AI-based matching are not assumed within the initial release.

#### FS-011: Site Visit Management

The system will support coordination and tracking of property visits.

Expected capabilities:

- Schedule site visits.
- Associate visits with customers and properties.
- Assign responsible agents.
- Record visit dates and status.
- Capture visit outcomes and customer feedback.

#### FS-012: Negotiation Management

The system will support recording of negotiation-related information.

Expected capabilities:

- Record negotiation status.
- Maintain relevant discussion notes.
- Associate negotiation information with the relevant opportunity.
- Monitor negotiation progression.

#### FS-013: Transaction Tracking

The system will support monitoring of transaction progression and outcomes.

Expected capabilities:

- Track relevant transaction stages.
- Record transaction status.
- Maintain relevant transaction details.
- Record successful or unsuccessful outcomes.
- Associate transactions with relevant customers and properties.

Legal documentation execution, payment processing and financial settlement management are not included in the initial scope unless separately approved.

#### FS-014: Reports and Analytics

The system will provide operational reporting capabilities.

Expected capabilities:

- Enquiry summaries.
- Lead status reports.
- Property summaries.
- Agent activity summaries.
- Follow-up monitoring reports.
- Site visit reports.
- Transaction outcome summaries.

Detailed KPI definitions and report layouts will be finalized during requirements analysis.

#### FS-015: Administrative Configuration

The system will provide basic administrative capabilities.

Expected capabilities:

- Manage user roles and permissions.
- Maintain relevant reference data.
- Manage configurable status values where appropriate.
- Support basic administrative operations.

---

## 5. Non-Functional Scope

### 5.1 Overview

The project will consider non-functional requirements to ensure that the proposed solution is suitable for its intended business usage.

The following areas are included for analysis and specification.

| NFR ID | Category | Scope Description |
|---|---|---|
| NFR-001 | Security | Protect authorized system access and business information. |
| NFR-002 | Access Control | Restrict system capabilities according to assigned user roles. |
| NFR-003 | Usability | Provide an understandable and consistent user experience. |
| NFR-004 | Performance | Define acceptable response times for relevant user operations. |
| NFR-005 | Availability | Define expected system availability and operational access requirements. |
| NFR-006 | Reliability | Ensure consistent handling and storage of business information. |
| NFR-007 | Data Integrity | Maintain accuracy and consistency of business records. |
| NFR-008 | Maintainability | Support future system maintenance and enhancements. |
| NFR-009 | Compatibility | Support agreed browsers and device categories. |
| NFR-010 | Auditability | Assess the need to record relevant user and data-change activities. |

### 5.2 Non-Functional Requirement Considerations

Specific thresholds, performance targets, security controls, supported browser versions and availability commitments have not yet been established.

These will be defined during requirements analysis and solution design based on business needs and technical feasibility.

---

## 6. Project Deliverables

### 6.1 Business Analysis Deliverables

| Deliverable ID | Deliverable | Description |
|---|---|---|
| DEL-001 | Business Context Document | Organizational and business understanding |
| DEL-002 | Business Problem Analysis | Problem identification and analysis |
| DEL-003 | Business Objectives Document | Business objectives and success measures |
| DEL-004 | Stakeholder Analysis | Stakeholder register and engagement approach |
| DEL-005 | Project Scope Statement | Project boundaries and deliverables |
| DEL-006 | Project Charter | Project authorization and high-level governance |
| DEL-007 | Business Requirements Document | Business requirements and business rules |
| DEL-008 | Stakeholder Requirements | Stakeholder needs and expectations |
| DEL-009 | Functional Requirements Specification | Detailed system behavior and functional requirements |
| DEL-010 | Non-Functional Requirements Specification | Quality attributes and system constraints |
| DEL-011 | Business Process Models | Current-state and future-state process models |
| DEL-012 | Requirements Traceability Matrix | Traceability between needs, requirements and tests |

### 6.2 Solution and Delivery Deliverables

| Deliverable ID | Deliverable | Description |
|---|---|---|
| DEL-013 | Solution Architecture and Design | High-level solution structure and design decisions |
| DEL-014 | Data Model | Conceptual and logical data structure |
| DEL-015 | UI/UX Designs | User interface layouts and interaction designs |
| DEL-016 | Working Web Application | Implemented PropConnect platform |
| DEL-017 | Test Strategy and Test Cases | Testing approach and validation scenarios |
| DEL-018 | Defect Register | Recorded and tracked defects |
| DEL-019 | UAT Documentation | Business acceptance scenarios and outcomes |
| DEL-020 | Deployment Documentation | Deployment preparation and implementation guidance |
| DEL-021 | User Guide | Instructions for intended system users |
| DEL-022 | Project Closure Report | Final project outcomes and closure information |

Deliverables are proposed for the portfolio project and will be refined as the delivery approach is established.

---

## 7. Out-of-Scope Items

### 7.1 Functional Exclusions

The following capabilities are excluded from the initial release.

| OOS ID | Excluded Capability | Reason for Exclusion |
|---|---|---|
| OOS-001 | Commercial Real Estate Management | Initial business focus is residential consultancy. |
| OOS-002 | Construction and Project Development Management | Outside the consultancy operations scope. |
| OOS-003 | Property Maintenance and Facility Management | Not required for the initial consultancy workflow. |
| OOS-004 | Rental Payment Collection and Tenant Billing | Financial transaction processing is outside the initial operational scope. |
| OOS-005 | Mortgage and Loan Processing | Requires separate financial service integrations and business rules. |
| OOS-006 | Legal Agreement Generation and E-Signature | Legal document automation is outside the initial release. |
| OOS-007 | Advanced AI-Based Property Recommendations | Basic criteria-based property matching is the initial focus. |
| OOS-008 | Native Android and iOS Applications | Initial solution is planned as a web-based platform. |
| OOS-009 | Advanced Marketing Automation | Separate marketing automation capabilities are not part of the initial release. |
| OOS-010 | Multi-Branch Enterprise Management | Initial scenario focuses on the defined consultancy operation. |
| OOS-011 | Advanced Financial Accounting | Accounting and financial management are outside the initial scope. |
| OOS-012 | External Property Marketplace Integration | Third-party


# Application Architecture and Component Design

## PropConnect – Real Estate Consultancy Operations Management Platform

---

## 1. Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-SD-002 |
| Document Name | Application Architecture and Component Design |
| Project Name | PropConnect |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 21 January 2027 |
| Last Updated | 21 January 2027 |
| Document Status | Draft – For Design Review |
| Review Status | Pending Review |
| Approval Status | Pending Technical Validation |
| Classification | Project Documentation |

### 1.1 Version History

| Version | Date | Author | Description |
|---|---|---|---|
| 1.0 | 21 January 2027 | Rushikesh Gaikwad | Initial application architecture and component design. |

---

## 2. Purpose

This document defines the proposed internal application structure for PropConnect.

It expands the high-level solution architecture documented in PC-SD-001 into application components, responsibilities, interactions and logical dependencies.

The document establishes:

- Application component architecture.
- Frontend component responsibilities.
- Backend service responsibilities.
- Business module boundaries.
- Shared application services.
- Component interaction patterns.
- Business workflow orchestration.
- Error and exception handling.
- Application-level security controls.
- Logical API boundaries.
- Component design principles.
- Architecture validation considerations.

The purpose is to create a structured foundation for detailed application design and implementation planning.

---

## 3. Design Context

PropConnect is proposed as a browser-based internal business application supporting residential real estate consultancy operations.

The application will provide authorized users with access to operational modules through a centralized interface.

The proposed application architecture follows the modular monolithic approach established in PC-SD-001.

### 3.1 Application Architecture Direction

| Attribute | Proposed Direction |
|---|---|
| Application Type | Web application |
| Architecture Style | Layered modular monolith |
| Frontend | Browser-based application |
| Backend | Centralized application backend |
| Business Logic | Organized into business modules and services |
| Data Access | Controlled data access layer |
| Database | Relational database |
| Authentication | Secure authenticated access |
| Authorization | Role-based and record-level access |
| API Style | Logical application API boundaries |
| Integration | Controlled external integration points |

The specific programming language, framework, database product and hosting provider remain subject to technical validation.

---

## 4. Application Architecture Overview

### 4.1 Logical Component Architecture

```mermaid
flowchart TB
    USER["Authorized Internal User"]

    subgraph FRONTEND["Frontend Application"]
        SHELL["Application Shell and Navigation"]
        AUTHUI["Authentication Interface"]
        DASHUI["Dashboard Interface"]
        MODULEUI["Business Module Interfaces"]
        COMMONUI["Shared UI Components"]
    end

    subgraph BACKEND["Backend Application"]
        API["Application API Layer"]
        AUTH["Authentication and Authorization"]
        VALIDATION["Request Validation"]
        WORKFLOW["Workflow Orchestration"]
        BUSINESS["Business Services"]
        REPORT["Reporting Services"]
        AUDIT["Audit Services"]
        NOTIFY["Notification Services"]
    end

    subgraph BUSINESSMODULES["Business Modules"]
        PROPERTY["Property"]
        OWNER["Owner"]
        CUSTOMER["Customer"]
        ENQUIRY["Enquiry"]
        LEAD["Lead and Opportunity"]
        AGENT["Agent Assignment"]
        FOLLOW["Follow-up"]
        MATCH["Property Matching"]
        VISIT["Site Visit"]
        NEG["Negotiation"]
        TRANS["Transaction"]
        ADMIN["Administration"]
    end

    subgraph DATA["Persistence Layer"]
        REPOSITORY["Data Access and Repositories"]
        DATABASE[("Relational Database")]
        STORAGE["Supporting File Storage"]
    end

    USER --> SHELL
    SHELL --> AUTHUI
    SHELL --> DASHUI
    SHELL --> MODULEUI

    AUTHUI --> API
    DASHUI --> API
    MODULEUI --> API
    COMMONUI --> MODULEUI

    API --> AUTH
    API --> VALIDATION
    API --> WORKFLOW

    WORKFLOW --> BUSINESS
    BUSINESS --> PROPERTY
    BUSINESS --> OWNER
    BUSINESS --> CUSTOMER
    BUSINESS --> ENQUIRY
    BUSINESS --> LEAD
    BUSINESS --> AGENT
    BUSINESS --> FOLLOW
    BUSINESS --> MATCH
    BUSINESS --> VISIT
    BUSINESS --> NEG
    BUSINESS --> TRANS
    BUSINESS --> REPORT
    BUSINESS --> AUDIT
    BUSINESS --> NOTIFY

    PROPERTY --> REPOSITORY
    OWNER --> REPOSITORY
    CUSTOMER --> REPOSITORY
    ENQUIRY --> REPOSITORY
    LEAD --> REPOSITORY
    AGENT --> REPOSITORY
    FOLLOW --> REPOSITORY
    MATCH --> REPOSITORY
    VISIT --> REPOSITORY
    NEG --> REPOSITORY
    TRANS --> REPOSITORY
    ADMIN --> REPOSITORY

    REPOSITORY --> DATABASE
    REPOSITORY --> STORAGE
```

### 4.2 Architecture Interpretation

The application is organized into the following logical layers:

1. Frontend application.
2. Application API layer.
3. Authentication, validation and workflow services.
4. Business capability modules.
5. Shared application services.
6. Persistence and data access layer.

These are logical responsibilities. They do not require separate infrastructure deployments.

---

## 5. Frontend Component Architecture

### 5.1 Frontend Responsibilities

The frontend provides the user-facing experience and supports interaction with backend application services.

It should be organized into reusable components and business module interfaces.

### 5.2 Frontend Component Catalogue

| Component ID | Component | Responsibility |
|---|---|---|
| FEC-001 | Application Shell | Provides the common application layout. |
| FEC-002 | Navigation Sidebar | Provides access to authorized modules. |
| FEC-003 | Header and User Menu | Displays user information and account actions. |
| FEC-004 | Authentication Screens | Supports login and logout interactions. |
| FEC-005 | Dashboard Workspace | Displays role-appropriate operational summaries. |
| FEC-006 | Search Component | Supports searching and filtering. |
| FEC-007 | Data Table | Displays structured business records. |
| FEC-008 | Form Components | Supports record creation and editing. |
| FEC-009 | Status Indicators | Displays business lifecycle statuses. |
| FEC-010 | Notification Interface | Displays relevant application notifications. |
| FEC-011 | Confirmation Dialog | Supports confirmation of important actions. |
| FEC-012 | Error Feedback Component | Displays validation and application errors. |
| FEC-013 | Pagination Component | Supports navigation through large result sets. |
| FEC-014 | Filter Panel | Provides structured record filtering. |
| FEC-015 | Detail View Component | Displays a business record and its related information. |
| FEC-016 | Activity Timeline | Displays relevant historical interactions and changes. |

### 5.3 Frontend Design Principles

- Reuse common components wherever appropriate.
- Keep business module interfaces logically separated.
- Display only functions permitted to the authenticated user.
- Use consistent form validation and feedback.
- Provide clear loading, empty and error states.
- Use confirmation for important or irreversible actions.
- Preserve relevant context when navigating between related records.
- Support responsive layouts for common desktop and tablet screen sizes, subject to validated compatibility requirements.

### 5.4 Proposed Navigation Structure

```text
PropConnect
│
├── Dashboard
│
├── Property Management
│   ├── Property List
│   ├── Add Property
│   └── Property Details
│
├── Owner Management
│   ├── Owner List
│   ├── Add Owner
│   └── Owner Details
│
├── Customer Management
│   ├── Customer List
│   ├── Add Customer
│   └── Customer Details
│
├── Enquiry Management
│   ├── Enquiry List
│   ├── Add Enquiry
│   └── Enquiry Details
│
├── Lead and Opportunity
│   ├── Lead List
│   ├── Lead Details
│   └── Opportunity Pipeline
│
├── Agent Coordination
│   ├── Agent Directory
│   └── Assignment Management
│
├── Follow-up Management
│   ├── Activity List
│   ├── My Follow-ups
│   └── Activity Calendar
│
├── Property Search and Matching
│   ├── Search Properties
│   └── Matching Results
│
├── Site Visit Management
│   ├── Visit Schedule
│   └── Visit Records
│
├── Negotiation Management
│   ├── Negotiation List
│   └── Negotiation Details
│
├── Transaction Management
│   ├── Transaction List
│   └── Transaction Details
│
├── Reports and Analytics
│
└── Administration
    ├── User Management
    ├── Role and Permission Management
    └── System Configuration
```

The final navigation structure will be adjusted according to role permissions and detailed UI design.

---

## 6. Backend Component Architecture

### 6.1 Backend Responsibilities

The backend provides authoritative application processing and enforces business rules.

Responsibilities include:

- Authentication and authorization.
- Request validation.
- Business rule execution.
- Workflow coordination.
- Business record management.
- Data persistence.
- Reporting calculations.
- Audit event generation.
- Notification orchestration.
- Controlled access to external integrations.

### 6.2 Backend Component Catalogue

| Component ID | Component | Responsibility |
|---|---|---|
| BEC-001 | API Controller Layer | Receives and routes application requests. |
| BEC-002 | Authentication Service | Verifies user identity. |
| BEC-003 | Authorization Service | Enforces role and record permissions. |
| BEC-004 | Validation Service | Applies input and business validation. |
| BEC-005 | Workflow Service | Coordinates multi-step business operations. |
| BEC-006 | Property Service | Manages property operations. |
| BEC-007 | Owner Service | Manages owner information. |
| BEC-008 | Customer Service | Manages customer records. |
| BEC-009 | Enquiry Service | Manages enquiry lifecycle. |
| BEC-010 | Lead and Opportunity Service | Manages qualification and opportunities. |
| BEC-011 | Agent Assignment Service | Manages agent allocation and reassignment. |
| BEC-012 | Follow-up Service | Manages activities and outcomes. |
| BEC-013 | Property Matching Service | Executes defined property matching criteria. |
| BEC-014 | Site Visit Service | Manages visit scheduling and outcomes. |
| BEC-015 | Negotiation Service | Manages offers and negotiation records. |
| BEC-016 | Transaction Service | Manages transaction coordination and milestones. |
| BEC-017 | Reporting Service | Produces operational and management reports. |
| BEC-018 | Administration Service | Manages controlled configuration. |
| BEC-019 | Audit Service | Records important changes and activities. |
| BEC-020 | Notification Service | Coordinates approved notification delivery. |

---

## 7. Business Module Boundaries

Each business module should have a clearly defined responsibility.

| Module | Owns or Manages | Should Not Independently Own |
|---|---|---|
| Property | Property information and property lifecycle | Owner identity |
| Owner | Owner profile and owner-property relationships | Property inventory details |
| Customer | Customer identity and preferences | Enquiry lifecycle |
| Enquiry | Incoming customer requests | Lead qualification decisions |
| Lead and Opportunity | Qualification and potential transaction records | Customer identity |
| Agent Assignment | Agent allocation and ownership | Agent identity credentials |
| Follow-up | Scheduled activities and outcomes | Opportunity outcome |
| Property Matching | Search criteria and match results | Legal property verification |
| Site Visit | Visit schedule and visit outcomes | Property condition certification |
| Negotiation | Offer and counteroffer history | Formal legal agreement execution |
| Transaction | Transaction milestones and coordination | External legal or financial processing |
| Reporting | Read-only analytical views and calculations | Authoritative ownership of operational records |
| Administration | System configuration and user administration | Unrestricted business record access |

These boundaries help prevent duplicated business logic and unclear data ownership.

---

## 8. Shared Application Services

Some functions are required by several business modules and should be provided as shared application services.

| Service ID | Shared Service | Responsibility |
|---|---|---|
| SHS-001 | Identity Service | Resolves authenticated user identity. |
| SHS-002 | Authorization Service | Evaluates access permissions. |
| SHS-003 | Reference Data Service | Provides controlled dropdown and reference values. |
| SHS-004 | Identifier Service | Supports unique business record identifiers. |
| SHS-005 | Validation Service | Applies reusable validation logic. |
| SHS-006 | Audit Service | Captures important record changes. |
| SHS-007 | Notification Service | Coordinates approved notifications. |
| SHS-008 | File Management Service | Manages permitted supporting attachments. |
| SHS-009 | Search Service | Supports controlled search and filtering. |
| SHS-010 | Reporting Service | Provides reusable reporting calculations. |
| SHS-011 | Date and Time Service | Supports consistent date and time handling. |
| SHS-012 | Error Handling Service | Standardizes application error responses. |

### 8.1 Shared Service Governance

Shared services must be designed to avoid unnecessary dependencies between business modules.

Business-specific rules should remain within the relevant business capability unless they are genuinely reusable across multiple modules.

---

## 9. Component Interaction Principles

### 9.1 Standard Request Flow

A typical application request should follow this logical sequence:

1. An authenticated user performs an action in the frontend.
2. The frontend sends a request to the application API.
3. Authentication and authorization controls are evaluated.
4. Request and input validations are executed.
5. The appropriate business service processes the request.
6. Relevant business rules are applied.
7. Data access operations are executed where required.
8. Audit events are recorded where applicable.
9. The application returns a controlled response.
10. The frontend displays the result to the user.

### 9.2 Request Processing Diagram

```mermaid
sequenceDiagram
    actor User
    participant UI as Frontend
    participant API as Application API
    participant Auth as Authorization
    participant Service as Business Service
    participant DB as Database
    participant Audit as Audit Service

    User->>UI: Perform business action
    UI->>API: Submit request
    API->>Auth: Validate access
    Auth-->>API: Access decision

    alt Access denied
        API-->>UI: Unauthorized response
        UI-->>User: Display access message
    else Access granted
        API->>Service: Process request
        Service->>Service: Validate business rules
        Service->>DB: Read or update records
        DB-->>Service: Operation result
        Service->>Audit: Record relevant event
        Audit-->>Service: Audit confirmation
        Service-->>API: Business result
        API-->>UI: Application response
        UI-->>User: Display result
    end
```

The diagram represents a typical successful processing sequence and a basic authorization failure path. Individual workflows may require additional validation, transaction management and exception handling.

---

## 10. Business Workflow Orchestration

Some business operations involve multiple modules.

The application should coordinate these operations while preserving each module's ownership of its own business records.

### 10.1 Example: Enquiry to Opportunity

1. An enquiry is captured.
2. The enquiry is associated with an existing or new customer.
3. The enquiry is reviewed and classified.
4. Qualification information is recorded.
5. A decision is made whether to qualify the enquiry.
6. If qualified, a lead is created or linked according to the defined business rules.
7. A relevant opportunity is created where appropriate.
8. Assignment and follow-up activities are initiated.
9. The originating enquiry remains available for traceability.

### 10.2 Example: Negotiation to Transaction

1. An opportunity progresses to negotiation.
2. A negotiation record is created.
3. Offers and counteroffers are recorded.
4. Internal approvals are captured where required.
5. The external decision is recorded.
6. If the outcome supports progression, a transaction record is initiated.
7. Transaction milestones and outstanding items are tracked.
8. External professional activities remain with authorized external parties.
9. Transaction outcomes are recorded according to defined closure rules.

The application must not interpret a commercially accepted offer as proof of legal execution or transaction completion.

---

## 11. Logical API Boundaries

The application should expose controlled API operations corresponding to business capabilities.

The following catalogue identifies logical API groups, not finalized endpoint specifications.

| API Group ID | API Group | Example Operations |
|---|---|---|
| API-001 | Authentication | Login, logout, session validation |
| API-002 | Users and Roles | User administration, role assignment |
| API-003 | Dashboard | Dashboard summaries and metrics |
| API-004 | Properties | Create, retrieve, update and search properties |
| API-005 | Owners | Manage owner records and relationships |
| API-006 | Customers | Create, retrieve and update customers |
| API-007 | Enquiries | Capture and manage enquiries |
| API-008 | Leads | Qualify and manage leads |
| API-009 | Opportunities | Create and manage opportunities |
| API-010 | Agents | Manage assignments and availability |
| API-011 | Follow-ups | Create, schedule and update activities |
| API-012 | Matching | Search and retrieve property matches |
| API-013 | Site Visits | Schedule and update visits |
| API-014 | Negotiations | Record offers and negotiation decisions |
| API-015 | Transactions | Track transaction milestones |
| API-016 | Reports | Retrieve operational reports |
| API-017 | Administration | Manage controlled configuration |
| API-018 | Audit | Retrieve authorized audit history |

### 11.1 API Design Principles

- Use consistent request and response structures.
- Apply server-side authorization to every protected operation.
- Validate incoming data.
- Return controlled error responses.
- Avoid exposing sensitive internal information.
- Apply pagination to large result sets where appropriate.
- Maintain consistent business identifiers.
- Prevent unauthorized changes to historical records.
- Document API behaviour and expected validation rules.
- Use appropriate request protection and rate controls.

Detailed endpoints, request schemas and response schemas will be designed during technical implementation planning.

---

## 12. Error and Exception Handling

### 12.1 Error Categories

| Error ID | Category | Example |
|---|---|---|
| ERR-001 | Authentication Error | Invalid login credentials |
| ERR-002 | Authorization Error | User lacks permission |
| ERR-003 | Validation Error | Mandatory field missing |
| ERR-004 | Duplicate Record Error | Potential duplicate business record |
| ERR-005 | Business Rule Error | Invalid status transition |
| ERR-006 | Record Not Found | Requested record does not exist |
| ERR-007 | Data Conflict | Concurrent update conflict |
| ERR-008 | Integration Error | External service unavailable |
| ERR-009 | System Error | Unexpected application failure |
| ERR-010 | File Processing Error | Invalid or unsupported attachment |

### 12.2 Error Handling Principles

- Provide understandable user-facing error messages.
- Do not expose database details or sensitive technical information.
- Preserve diagnostic details in protected application logs.
- Avoid duplicate submissions after uncertain failures.
- Ensure partial operations do not create inconsistent business records.
- Use appropriate transaction handling for multi-record changes.
- Provide retry mechanisms only where safe.
- Record important failures for monitoring and investigation.

---

## 13. Application Security Controls

| Control ID | Security Control | Design Expectation |
|---|---|---|
| ASC-001 | Authentication | Validate authenticated users. |
| ASC-002 | Authorization | Check permissions for protected operations. |
| ASC-003 | Record Access | Apply record-level restrictions where required. |
| ASC-004 | Input Validation | Validate data on the backend. |
| ASC-005 | Password Security | Never store plaintext passwords. |
| ASC-006 | Session Security | Protect sessions and enforce expiry rules. |
| ASC-007 | Sensitive Data Protection | Restrict unauthorized access and exposure. |
| ASC-008 | Audit Logging | Capture important administrative and business changes. |
| ASC-009 | API Protection | Secure application endpoints. |
| ASC-010 | File Security | Validate permitted file types and access. |
| ASC-011 | Error Protection | Avoid exposing secrets and sensitive implementation details. |
| ASC-012 | Configuration Security | Protect credentials and environment-specific secrets. |

---

## 14. Component Dependencies

| Dependency ID | Component | Depends On | Reason |
|---|---|---|---|
| CD-001 | Frontend Modules | Application API | Business data and operations |
| CD-002 | Application API | Authentication Service | Identity validation |
| CD-003 | Application API | Authorization Service | Access control |
| CD-004 | Business Modules | Validation Service | Business data validation |
| CD-005 | Business Modules | Data Access Layer | Persistence |
| CD-006 | Reporting | Operational Data | Reporting calculations |
| CD-007 | Audit Service | Business Events | Change traceability |
| CD-008 | Notification Service | Approved Notification Provider | Delivery |
| CD-009 | Property Matching | Property and Customer Data | Matching operations |
| CD-010 | Transaction Service | Negotiation and Opportunity Data | Transaction initiation and linkage |

---

## 15. Application Architecture Constraints

| Constraint ID | Constraint |
|---|---|
| CON-APP-001 | Initial architecture follows a modular monolithic approach. |
| CON-APP-002 | Business modules must maintain clear logical responsibilities. |
| CON-APP-003 | Business rules must be enforced by backend application logic. |
| CON-APP-004 | The frontend must not be the sole enforcement point for access restrictions. |
| CON-APP-005 | Shared data must maintain referential integrity. |
| CON-APP-006 | External integrations require controlled authorization and error handling. |
| CON-APP-007 | The application must respect the defined initial business scope. |
| CON-APP-008 | Technology choices remain subject to technical validation. |

---

## 16. Architecture Risks

| Risk ID | Risk | Potential Impact | Mitigation |
|---|---|---|---|
| RSK-APP-001 | Business modules become tightly coupled. | Difficult maintenance and change. | Enforce clear module boundaries. |
| RSK-APP-002 | Frontend contains authoritative business rules. | Inconsistent validation and security. | Enforce rules in backend services. |
| RSK-APP-003 | API authorization is incomplete. | Unauthorized access. | Apply centralized authorization checks. |
| RSK-APP-004 | Shared services become overly complex. | Increased dependencies. | Keep shared services focused. |
| RSK-APP-005 | Multi-step operations create partial records. | Data inconsistency. | Apply appropriate transaction controls. |
| RSK-APP-006 | Reporting logic differs from operational rules. | Incorrect management information. | Reuse governed business definitions. |
| RSK-APP-007 | Error handling is inconsistent. | Poor user experience and difficult support. | Standardize error responses and logging. |

---

## 17. Design Validation Checklist

| Review ID | Validation Activity | Status |
|---|---|---|
| AVC-001 | Application layers defined | Completed – Proposed |
| AVC-002 | Frontend components identified | Completed – Proposed |
| AVC-003 | Backend components identified | Completed – Proposed |
| AVC-004 | Business module boundaries established | Completed – Proposed |
| AVC-005 | Shared services identified | Completed – Proposed |
| AVC-006 | Standard component interaction defined | Completed – Proposed |
| AVC-007 | Logical API boundaries identified | Completed – Proposed |
| AVC-008 | Error handling approach defined | Completed – Proposed |
| AVC-009 | Application security controls identified | Completed – Proposed |
| AVC-010 | Detailed component-to-requirement traceability | Pending |
| AVC-011 | Technical stack validation | Pending |
| AVC-012 | Detailed API specifications | Pending |
| AVC-013 | Technical implementation review | Pending |

---

## 18. References

| Reference ID | Document |
|---|---|
| PC-SD-001 | Solution Architecture and Design Foundation |
| PC-RA-002 | Business Requirements Document |
| PC-RA-003 | Functional Requirements Specification |
| PC-RA-004 | Non-Functional Requirements Specification |
| PC-RA-005 | Business Rules Catalogue |
| PC-RA-006 | User Stories Catalogue |
| PC-RA-007 | Use Case Catalogue and Specifications |
| PC-RA-008 | Requirements Traceability Matrix |
| PC-RA-009 | Requirements Quality Review and Baseline Readiness Assessment |
| PC-PA-029 | To-Be Business Process Framework and Future-State Design Principles |

---

## 19. Open Questions

| Question ID | Open Question | Impact |
|---|---|---|
| OQ-APP-001 | Which frontend framework will be finalized? | Frontend implementation |
| OQ-APP-002 | Which backend framework will be selected? | Backend implementation |
| OQ-APP-003 | What API documentation standard will be adopted? | API governance |
| OQ-APP-004 | Which database technology will be finalized? | Data access |
| OQ-APP-005 | What authentication mechanism will be implemented? | Security |
| OQ-APP-006 | Which operations require explicit transaction boundaries? | Data consistency |
| OQ-APP-007 | What file storage approach will be adopted? | Supporting document management |
| OQ-APP-008 | Which notifications are required for the initial release? | Notification implementation |

---

## 20. Review and Approval

| Role | Name | Review Status |
|---|---|---|
| Business Analyst | Rushikesh Gaikwad | Prepared |
| Business Owner / Sponsor | To be confirmed | Pending |
| Development Lead | To be confirmed | Pending |
| Technical Architect | To be confirmed | Pending |
| QA Lead | To be confirmed | Pending |

---

## 21. Conclusion

This document defines the proposed internal application structure for PropConnect.

The frontend, application services, business modules, shared services and data access responsibilities have been separated into logical components.

The design provides a foundation for detailed data modelling, interface design, security design and technical architecture.

The proposed component architecture remains subject to technical review and detailed requirement traceability.

**Document Status: Draft – For Design Review**

**End of Document**


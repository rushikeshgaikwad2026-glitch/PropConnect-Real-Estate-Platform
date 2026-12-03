

# Data Architecture and Database Design Strategy

## PropConnect – Real Estate Consultancy Operations Management Platform

---

## 1. Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-SD-003 |
| Document Name | Data Architecture and Database Design Strategy |
| Project Name | PropConnect |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 22 January 2027 |
| Last Updated | 22 January 2027 |
| Document Status | Draft – For Design Review |
| Review Status | Pending Review |
| Approval Status | Pending Technical Validation |
| Classification | Project Documentation |

### 1.1 Version History

| Version | Date | Author | Description |
|---|---|---|---|
| 1.0 | 22 January 2027 | Rushikesh Gaikwad | Initial data architecture and database design strategy. |

---

## 2. Purpose

This document establishes the data architecture and database design strategy for PropConnect.

It defines how business information will be organized, related, stored, maintained, protected and retrieved by the application.

The document establishes:

- Data architecture principles.
- Proposed database approach.
- Core business data domains.
- Conceptual data entities.
- Entity ownership and responsibilities.
- Key entity relationships.
- Data integrity and normalization principles.
- Primary key and foreign key conventions.
- Data lifecycle management.
- Audit and historical data requirements.
- Data security and access considerations.
- Reporting data considerations.
- Database design constraints and dependencies.

This document provides the foundation for detailed logical data modelling and the Entity Relationship Diagram.

---

## 3. Data Architecture Overview

### 3.1 Proposed Data Architecture

PropConnect will use a centralized relational data architecture for its initial application.

The database will maintain structured operational records across the consultancy's business processes.

The proposed architecture supports:

1. Centralized business information.
2. Consistent relationships between records.
3. Controlled creation and modification of records.
4. Referential integrity.
5. Data validation.
6. Historical traceability.
7. Operational reporting.
8. Secure access to business information.

### 3.2 Proposed Architecture

```mermaid
flowchart TB
    USERS["Authorized Internal Users"]

    APP["PropConnect Application"]

    subgraph DATA_ARCH["Data Architecture"]
        subgraph DOMAINS["Business Data Domains"]
            IDENTITY["Identity and Access"]
            PROPERTY["Property and Owner"]
            CUSTOMER["Customer and Enquiry"]
            SALES["Lead and Opportunity"]
            ACTIVITY["Agent and Follow-up"]
            OPERATIONS["Visit, Negotiation and Transaction"]
            REPORTING["Reporting and Audit"]
        end

        subgraph STORAGE["Data Storage"]
            RDBMS[("Central Relational Database")]
            FILES["Supporting File Storage"]
            AUDIT["Audit and Historical Records"]
        end
    end

    USERS --> APP
    APP --> DOMAINS
    IDENTITY --> RDBMS
    PROPERTY --> RDBMS
    CUSTOMER --> RDBMS
    SALES --> RDBMS
    ACTIVITY --> RDBMS
    OPERATIONS --> RDBMS
    REPORTING --> RDBMS
    APP --> FILES
    APP --> AUDIT
```

The diagram represents logical data responsibilities. The physical database, storage products and deployment topology remain subject to technical selection.

---

## 4. Data Architecture Principles

| Principle ID | Principle | Description |
|---|---|---|
| DAP-001 | Centralized Data Management | Maintain shared business records through a controlled central data store. |
| DAP-002 | Single Authoritative Record | Avoid unnecessary duplicate records for the same business entity. |
| DAP-003 | Unique Identification | Assign a unique identifier to every primary business record. |
| DAP-004 | Referential Integrity | Maintain valid relationships between related records. |
| DAP-005 | Data Normalization | Minimize unnecessary duplication and update anomalies. |
| DAP-006 | Controlled Data Ownership | Define which module is responsible for maintaining each entity. |
| DAP-007 | Data Quality | Apply validation, mandatory field and duplicate detection rules. |
| DAP-008 | Historical Traceability | Preserve important record changes and business history. |
| DAP-009 | Data Security | Restrict access according to authorization requirements. |
| DAP-010 | Lifecycle Management | Manage record statuses and lifecycle transitions consistently. |
| DAP-011 | Reporting Consistency | Use governed data definitions for reporting. |
| DAP-012 | Extensibility | Allow future data requirements to be introduced through controlled changes. |
| DAP-013 | Data Minimization | Collect and retain information appropriate to the business purpose. |
| DAP-014 | Controlled Deletion | Protect business history through appropriate archival and deletion rules. |

---

## 5. Proposed Database Approach

### 5.1 Database Type

A relational database is proposed for the initial solution.

The approach is suitable because PropConnect manages structured records with clearly defined relationships, including:

- Customers and enquiries.
- Properties and owners.
- Leads and opportunities.
- Agents and assignments.
- Activities and follow-ups.
- Site visits and properties.
- Negotiations and offers.
- Transactions and milestones.

### 5.2 Database Design Characteristics

| Characteristic | Proposed Approach |
|---|---|
| Database Model | Relational |
| Record Identification | Unique primary keys |
| Relationships | Primary key and foreign key relationships |
| Data Integrity | Constraints and application validation |
| Transactions | ACID-compliant transactional operations where supported |
| Normalization | Generally target Third Normal Form where appropriate |
| Historical Data | Dedicated audit and history records |
| Reporting | Governed queries and reporting views |
| Security | Controlled database and application access |
| Backup | Defined backup and recovery strategy |

The specific database engine will be selected after technical evaluation.

### 5.3 Candidate Technology Consideration

A relational database such as PostgreSQL may be evaluated for the implementation.

This is a candidate, not a finalized architecture decision.

---

## 6. Business Data Domains

The database is organized conceptually into the following data domains.

| Domain ID | Data Domain | Business Purpose | Responsible Module |
|---|---|---|---|
| DOM-001 | Identity and Access | User accounts, roles and permissions | User Administration |
| DOM-002 | Property Inventory | Property records and property status | Property Management |
| DOM-003 | Owner Information | Owner profiles and property relationships | Owner Management |
| DOM-004 | Customer Information | Customer identity and preferences | Customer Management |
| DOM-005 | Enquiry Management | Incoming customer requests | Enquiry Management |
| DOM-006 | Lead and Opportunity | Qualified prospects and potential transactions | Lead Management |
| DOM-007 | Agent Operations | Agent assignments and responsibilities | Agent Coordination |
| DOM-008 | Activity Management | Follow-up activities and outcomes | Follow-up Management |
| DOM-009 | Property Matching | Search criteria and match records | Property Matching |
| DOM-010 | Site Visit | Visit scheduling and outcomes | Site Visit Management |
| DOM-011 | Negotiation | Offers, counteroffers and decisions | Negotiation Management |
| DOM-012 | Transaction | Transaction tracking and milestones | Transaction Management |
| DOM-013 | Reporting | KPI and report definitions | Reporting |
| DOM-014 | Audit and History | Historical changes and system events | Audit Services |
| DOM-015 | Supporting Documents | References and permitted attachments | File Management |

---

## 7. Conceptual Data Entity Catalogue

The following catalogue identifies the principal entities expected in the database.

Final attributes, relationships, constraints and data types will be defined in the detailed data dictionary and ERD.

### 7.1 Identity and Access Entities

| Entity ID | Entity Name | Description |
|---|---|---|
| ENT-001 | User | Internal application user account. |
| ENT-002 | Role | Defined access role. |
| ENT-003 | Permission | Individual application permission. |
| ENT-004 | UserRole | Relationship between users and roles. |
| ENT-005 | RolePermission | Relationship between roles and permissions. |
| ENT-006 | UserSession | Authenticated session information where required. |

### 7.2 Property and Owner Entities

| Entity ID | Entity Name | Description |
|---|---|---|
| ENT-007 | Property | Residential property inventory record. |
| ENT-008 | PropertyImage | Reference to a property image. |
| ENT-009 | PropertyStatusHistory | Historical property status changes. |
| ENT-010 | Owner | Property owner profile. |
| ENT-011 | OwnerProperty | Relationship between owners and properties. |
| ENT-012 | OwnerRepresentative | Authorized representative information where applicable. |

### 7.3 Customer and Enquiry Entities

| Entity ID | Entity Name | Description |
|---|---|---|
| ENT-013 | Customer | Central customer identity record. |
| ENT-014 | CustomerPreference | Customer property and communication preferences. |
| ENT-015 | CustomerContact | Additional contact information where required. |
| ENT-016 | Enquiry | Incoming business request. |
| ENT-017 | EnquirySource | Source of an enquiry. |
| ENT-018 | EnquiryStatusHistory | Historical enquiry status changes. |

### 7.4 Lead and Opportunity Entities

| Entity ID | Entity Name | Description |
|---|---|---|
| ENT-019 | Lead | Qualified prospect record. |
| ENT-020 | Opportunity | Potential sale or rental transaction. |
| ENT-021 | LeadStatusHistory | Historical lead status changes. |
| ENT-022 | OpportunityStatusHistory | Historical opportunity status changes. |
| ENT-023 | OpportunityProperty | Relationship between opportunities and relevant properties. |

### 7.5 Agent and Activity Entities

| Entity ID | Entity Name | Description |
|---|---|---|
| ENT-024 | AgentProfile | Operational profile of an agent. |
| ENT-025 | AgentAssignment | Assignment of agents to business records. |
| ENT-026 | FollowUpActivity | Scheduled operational activity. |
| ENT-027 | ActivityOutcome | Recorded activity outcome. |
| ENT-028 | ActivityHistory | Historical activity changes. |

### 7.6 Property Matching Entities

| Entity ID | Entity Name | Description |
|---|---|---|
| ENT-029 | SearchCriteria | Customer property search requirements. |
| ENT-030 | PropertyMatch | Recorded property match result. |
| ENT-031 | PropertyShortlist | Properties shortlisted for a customer or opportunity. |
| ENT-032 | MatchFeedback | Customer or agent feedback on a match. |

### 7.7 Site Visit Entities

| Entity ID | Entity Name | Description |
|---|---|---|
| ENT-033 | SiteVisit | Scheduled property visit. |
| ENT-034 | SiteVisitParticipant | Participants associated with a visit. |
| ENT-035 | SiteVisitOutcome | Recorded visit outcome. |
| ENT-036 | SiteVisitHistory | Historical visit changes. |

### 7.8 Negotiation Entities

| Entity ID | Entity Name | Description |
|---|---|---|
| ENT-037 | Negotiation | Negotiation record associated with an opportunity. |
| ENT-038 | Offer | Versioned commercial offer. |
| ENT-039 | NegotiationDecision | Internal and external decision records. |
| ENT-040 | NegotiationHistory | Historical negotiation changes. |

### 7.9 Transaction Entities

| Entity ID | Entity Name | Description |
|---|---|---|
| ENT-041 | Transaction | Transaction coordination record. |
| ENT-042 | TransactionMilestone | Transaction milestone. |
| ENT-043 | TransactionExternalParty | External party reference. |
| ENT-044 | TransactionBlocker | Outstanding transaction issue or dependency. |
| ENT-045 | TransactionHistory | Historical transaction changes. |

### 7.10 Reporting and Audit Entities

| Entity ID | Entity Name | Description |
|---|---|---|
| ENT-046 | KPIDefinition | Governed KPI definition. |
| ENT-047 | ReportDefinition | Report configuration and definition. |
| ENT-048 | AuditEvent | Important system and business event. |
| ENT-049 | RecordChangeHistory | Historical business record changes. |
| ENT-050 | Notification | Application notification record where required. |
| ENT-051 | ReferenceValue | Controlled configuration or reference values. |
| ENT-052 | DocumentReference | Metadata and reference to supporting files. |

---

## 8. Core Entity Relationships

### 8.1 Property and Owner Relationships

The property and owner domains must remain separate.

A property is an inventory record. An owner is a person or legal entity represented within the consultancy's operational records.

The model should support:

- One owner associated with multiple properties.
- One property associated with multiple owners.
- Authorized representatives where applicable.
- Owner-property relationship history.
- Source and status of recorded authorization information.

The platform records consultancy information and references; it does not certify legal ownership or verify title.

### 8.2 Customer Relationships

A customer is a central identity record.

The same person may participate in multiple business roles, such as:

- Buyer.
- Tenant.
- Property owner.
- Seller.
- Authorized representative.

Role-specific details should be maintained separately from the core identity record.

This avoids creating multiple unrelated customer identities for the same person.

### 8.3 Enquiry, Lead and Opportunity Relationships

These are distinct business entities.

| Entity | Meaning |
|---|---|
| Customer | Person or business identity. |
| Enquiry | Incoming request or expression of interest. |
| Lead | Qualified prospect. |
| Opportunity | Specific potential transaction. |

A customer may have multiple enquiries.

An enquiry may result in a lead.

A lead may be associated with one or more opportunities where appropriate.

The original enquiry must remain traceable after qualification and conversion.

### 8.4 Follow-up Relationships

A follow-up activity may relate to:

- Enquiry.
- Lead.
- Opportunity.
- Customer.
- Site visit.
- Negotiation.
- Transaction.

The data model must preserve activity ownership, scheduling, outcome and historical changes.

Completing an activity does not automatically close the related opportunity.

### 8.5 Negotiation and Transaction Relationships

An opportunity may have negotiation records.

A negotiation may contain multiple offers and counteroffers.

A transaction may be initiated following the appropriate negotiation outcome.

The transaction record tracks consultancy coordination, milestones and external dependencies.

It does not represent legal execution, payment processing or statutory certification.

---

## 9. Conceptual Relationship Overview

```mermaid
erDiagram
    CUSTOMER ||--o{ ENQUIRY : submits
    CUSTOMER ||--o{ LEAD : associated_with
    CUSTOMER ||--o{ OPPORTUNITY : participates_in

    ENQUIRY o|--o| LEAD : converts_to
    LEAD ||--o{ OPPORTUNITY : progresses_to

    OWNER ||--o{ OWNER_PROPERTY : linked_through
    PROPERTY ||--o{ OWNER_PROPERTY : linked_through

    OPPORTUNITY ||--o{ OPPORTUNITY_PROPERTY : considers
    PROPERTY ||--o{ OPPORTUNITY_PROPERTY : considered_for

    USER ||--o{ AGENT_ASSIGNMENT : receives
    OPPORTUNITY ||--o{ AGENT_ASSIGNMENT : assigned_through

    CUSTOMER ||--o{ FOLLOW_UP_ACTIVITY : associated_with
    OPPORTUNITY ||--o{ FOLLOW_UP_ACTIVITY : has

    OPPORTUNITY ||--o{ SITE_VISIT : generates
    PROPERTY ||--o{ SITE_VISIT : visited_in

    OPPORTUNITY ||--o{ NEGOTIATION : has
    NEGOTIATION ||--o{ OFFER : contains

    NEGOTIATION ||--o| TRANSACTION : may_progress_to
    TRANSACTION ||--o{ TRANSACTION_MILESTONE : tracks

    USER ||--o{ AUDIT_EVENT : performs
```

This is a conceptual relationship view. Optionality and cardinality must be validated in the detailed logical ERD. The diagram intentionally omits several supporting entities for readability.

---

## 10. Primary Key and Foreign Key Strategy

### 10.1 Primary Key Standards

Every principal database entity must have a primary key.

Proposed approach:

- Use a unique, immutable internal identifier.
- Use UUIDs as a candidate identifier strategy.
- Avoid using names, mobile numbers or business attributes as primary keys.
- Do not reuse identifiers after record deactivation.
- Use separate human-readable business reference numbers where operationally useful.

### 10.2 Foreign Key Standards

Foreign keys must:

- Reference valid parent records.
- Maintain referential integrity.
- Prevent unintended orphan records.
- Use appropriate deletion restrictions.
- Support defined optional relationships.
- Be indexed where justified by access patterns.

### 10.3 Business Reference Numbers

Human-readable reference numbers may be used for operational identification.

Potential examples:

| Record Type | Example Format |
|---|---|
| Property | PROP-000001 |
| Customer | CUST-000001 |
| Enquiry | ENQ-000001 |
| Lead | LEAD-000001 |
| Opportunity | OPP-000001 |
| Site Visit | VIS-000001 |
| Negotiation | NEG-000001 |
| Transaction | TXN-000001 |

These are proposed formats. Final generation rules and uniqueness constraints will be defined during detailed database design.

---

## 11. Data Normalization Strategy

The database should generally target Third Normal Form (3NF), subject to justified exceptions.

### 11.1 First Normal Form

Each field should contain an atomic value.

Avoid storing multiple unrelated values in a single field.

### 11.2 Second Normal Form

Non-key attributes should depend on the complete primary key.

This is particularly important for junction tables representing many-to-many relationships.

### 11.3 Third Normal Form

Non-key attributes should depend on the primary key rather than other non-key attributes.

Reference data and reusable business information should be structured appropriately.

### 11.4 Practical Application

The following should be considered:

- Separate customer identity from customer preferences.
- Separate owner profiles from property records.
- Use a junction table for owner-property relationships.
- Separate offers from negotiation records.
- Separate transaction milestones from transaction headers.
- Maintain controlled reference values for statuses and categories.
- Avoid storing repeated property details in enquiry and opportunity records.

Denormalization may be introduced later for justified reporting or performance needs, with appropriate consistency controls.

---

## 12. Data Integrity and Validation

### 12.1 Integrity Controls

| Control ID | Control | Expected Behaviour |
|---|---|---|
| DIC-001 | Primary Key Integrity | Every primary record has a unique identifier. |
| DIC-002 | Foreign Key Integrity | Related records reference valid records. |
| DIC-003 | Mandatory Field Validation | Required fields cannot be omitted. |
| DIC-004 | Duplicate Detection | Potential duplicate records are identified. |
| DIC-005 | Controlled Status Values | Status values follow governed definitions. |
| DIC-006 | Date Validation | Date sequences and time constraints are validated. |
| DIC-007 | Relationship Validation | Business relationships are checked before updates. |
| DIC-008 | Numeric Validation | Financial and measurement fields use appropriate numeric rules. |
| DIC-009 | Historical Integrity | Important historical information is preserved. |
| DIC-010 | Transaction Integrity | Related updates are handled consistently. |

### 12.2 Duplicate Management

Duplicate detection should consider suitable business attributes.

Examples:

- Customer contact information and identity details.
- Property address and distinguishing property attributes.
- Owner identity and contact information.
- Repeated enquiry submissions.

A potential duplicate should not automatically cause deletion or merging.

The application should support authorized review and controlled resolution.

---

## 13. Data Lifecycle Management

### 13.1 Record Lifecycle

The application should support defined lifecycle behaviour for relevant business entities.

Possible lifecycle states include:

- Draft.
- Active.
- Inactive.
- Suspended.
- Closed.
- Archived.

Not every entity will use every status.

Each entity's valid status transitions will be defined in its relevant business rules.

### 13.2 Deactivation and Deletion

The design should distinguish between:

- Deactivation of an operational record.
- Closure of a business process.
- Archival of historical information.
- Permanent deletion where legally and operationally appropriate.

Important records should not be physically deleted merely to hide them from active operational views.

Retention and deletion policies must be validated against applicable business and legal requirements.

---

## 14. Audit and Historical Data Strategy

### 14.1 Audit Requirements

Important record events should be traceable.

Examples include:

- Record creation.
- Record modification.
- Status changes.
- Assignment and reassignment.
- Permission changes.
- Offer creation and counteroffers.
- Transaction milestone updates.
- Account suspension and deactivation.

### 14.2 Proposed Audit Attributes

| Attribute | Description |
|---|---|
| Audit Event ID | Unique audit event identifier |
| Entity Name | Name of the affected entity |
| Record ID | Identifier of the affected record |
| Event Type | Create, update, status change or other event |
| Changed By | Authenticated user or system actor |
| Event Timestamp | Date and time of the event |
| Change Summary | Summary of the recorded action |
| Previous Value | Previous value where appropriate |
| New Value | Updated value where appropriate |
| Source | Application module or process that generated the event |

Sensitive values such as passwords and authentication secrets must never be recorded in audit history.

### 14.3 Historical Records

The system should preserve relevant historical information without unnecessarily duplicating complete business records.

History design may use:

- Dedicated status history tables.
- Audit event records.
- Versioned business records where needed.
- Separate activity history.

The final strategy will be determined by entity-specific audit requirements.

---

## 15. Data Security and Privacy

### 15.1 Data Protection Principles

- Restrict access to authorized users.
- Apply role and record-level permissions.
- Protect sensitive customer information.
- Store authentication secrets securely.
- Avoid unnecessary personal data collection.
- Protect supporting documents.
- Maintain auditability of sensitive operations.
- Define retention and deletion rules.
- Secure data transmission and storage.

### 15.2 Data Classification

| Classification | Examples | Protection Expectation |
|---|---|---|
| Public | Approved non-sensitive reference information | General access as authorized |
| Internal | Operational property and process information | Authenticated access |
| Confidential | Customer contact details and owner information | Restricted business access |
| Restricted | Authentication secrets and sensitive administrative information | Strictly controlled access |

Classification will be refined during detailed security and data design.

---

## 16. Reporting Data Strategy

Reporting must use consistent business definitions.

The reporting design should distinguish:

- Current operational records.
- Historical records.
- Calculated KPIs.
- Actual performance.
- Estimates and forecasts.

### 16.1 Reporting Principles

1. Use governed KPI definitions.
2. Avoid duplicate KPI calculations across modules.
3. Apply role-based data visibility.
4. Preserve reporting date and period context.
5. Clearly distinguish missing information from zero values.
6. Avoid treating incomplete records as confirmed outcomes.
7. Maintain traceability to source operational data.

A separate reporting data warehouse is not assumed for the initial release.

---

## 17. Data Quality Management

| Quality Dimension | Description | Example |
|---|---|---|
| Accuracy | Information correctly represents the recorded business fact. | Valid contact information |
| Completeness | Required attributes are populated. | Mandatory property details |
| Consistency | Related records do not contradict each other. | Consistent property status |
| Validity | Data follows defined formats and rules. | Valid date and numeric formats |
| Uniqueness | Duplicate records are controlled. | Customer duplicate detection |
| Timeliness | Information is updated when required. | Current availability status |
| Traceability | Important changes can be followed. | Property status history |

Data quality monitoring should be included in the broader operational and reporting design.

---

## 18. Database Performance Considerations

The detailed database design should consider:

- Indexes for frequently searched fields.
- Pagination for large record lists.
- Efficient filtering and sorting.
- Appropriate query design.
- Foreign key indexing where useful.
- Controlled reporting queries.
- Avoidance of unnecessary repeated database calls.
- Appropriate handling of large attachments.
- Transaction boundaries for multi-record operations.

Indexes should be selected based on actual query patterns rather than added indiscriminately.

Measurable performance targets remain subject to NFR refinement.

---

## 19. Database Design Constraints

| Constraint ID | Constraint |
|---|---|
| CON-DB-001 | The initial solution uses a centralized relational data approach. |
| CON-DB-002 | Core business entities require unique identifiers. |
| CON-DB-003 | Business relationships must maintain referential integrity. |
| CON-DB-004 | Property and owner records remain distinct. |
| CON-DB-005 | Customer identity must be reusable across business roles. |
| CON-DB-006 | Enquiry, lead and opportunity remain separate entities. |
| CON-DB-007 | Negotiation and transaction information must preserve their distinct responsibilities. |
| CON-DB-008 | Historical information must be preserved where required. |
| CON-DB-009 | The data model must support authorized internal users. |
| CON-DB-010 | Legal title verification and external payment processing are outside the data model's business responsibility. |

---

## 20. Database Design Risks

| Risk ID | Risk | Potential Impact | Mitigation |
|---|---|---|---|
| RSK-DB-001 | Incorrect entity relationships | Data inconsistency | Validate relationships before physical implementation. |
| RSK-DB-002 | Duplicate customer records | Fragmented customer history | Define duplicate detection and review. |
| RSK-DB-003 | Poor normalization | Update anomalies | Apply normalization principles. |
| RSK-DB-004 | Missing historical records | Loss of traceability | Define audit and history requirements. |
| RSK-DB-005 | Excessive data retention | Privacy and storage concerns | Establish retention policies. |
| RSK-DB-006 | Inadequate access restrictions | Unauthorized disclosure | Apply data-level authorization. |
| RSK-DB-007 | Poor indexing strategy | Slow queries | Validate indexes against query patterns. |
| RSK-DB-008 | Inconsistent reference values | Reporting and workflow errors | Centralize reference data governance. |

---

## 21. Dependencies

| Dependency ID | Dependency | Related Design Area |
|---|---|---|
| DEP-DB-001 | Functional Requirements Specification | Data operations |
| DEP-DB-002 | Business Rules Catalogue | Data validation |
| DEP-DB-003 | To-Be Process Designs | Entity lifecycle |
| DEP-DB-004 | Application Architecture | Data access |
| DEP-DB-005 | Requirements Traceability Matrix | Data requirement traceability |
| DEP-DB-006 | Role and Permission Design | Data security |
| DEP-DB-007 | NFR Specification | Performance and recovery |
| DEP-DB-008 | Reporting Design | KPI and report data |

---

## 22. Planned Database Design Deliverables

| Deliverable ID | Deliverable | Purpose |
|---|---|---|
| DB-DL-001 | Conceptual Data Model | Represent major business entities. |
| DB-DL-002 | Logical Data Model | Define attributes and relationships. |
| DB-DL-003 | Entity Relationship Diagram | Visualize database structure. |
| DB-DL-004 | Data Dictionary | Document fields and definitions. |
| DB-DL-005 | Primary and Foreign Key Catalogue | Define key relationships. |
| DB-DL-006 | Data Validation Catalogue | Define data integrity requirements. |
| DB-DL-007 | Reference Data Catalogue | Define controlled values. |
| DB-DL-008 | Data Retention and Audit Design | Define history and retention behaviour. |
| DB-DL-009 | Physical Database Design | Define implementation-specific database structures. |

---

## 23. Open Questions

| Question ID | Open Question | Impact |
|---|---|---|
| OQ-DB-001 | Which relational database engine will be selected? | Physical database design |
| OQ-DB-002 | Will UUIDs be adopted as internal primary keys? | Identifier design |
| OQ-DB-003 | Which business records require immutable history? | Audit design |
| OQ-DB-004 | What are the applicable data retention requirements? | Data lifecycle |
| OQ-DB-005 | Which fields require encryption at rest? | Security |
| OQ-DB-006 | What supporting file types are permitted? | File management |
| OQ-DB-007 | What are the expected data volumes? | Performance |
| OQ-DB-008 | Which reports require historical snapshots? | Reporting |
| OQ-DB-009 | What customer duplicate resolution rules are required? | Data quality |
| OQ-DB-010 | What backup and recovery arrangements will be adopted? | Operational resilience |

---

## 24. Review and Approval

| Role | Name | Review Status |
|---|---|---|
| Business Analyst | Rushikesh Gaikwad | Prepared |
| Business Owner / Sponsor | To be confirmed | Pending |
| Development Lead | To be confirmed | Pending |
| Technical Architect | To be confirmed | Pending |
| Database Designer | To be confirmed | Pending |
| QA Lead | To be confirmed | Pending |

---

## 25. Conclusion

This document establishes the data architecture and database design strategy for PropConnect.

A centralized relational database is proposed to support the application's structured business records and relationships.

The conceptual entity catalogue identifies the main data domains required across property, owner, customer, enquiry, lead, opportunity, agent, activity, matching, site visit, negotiation and transaction management.

The next activity will translate these conceptual entities into a structured logical data model, including entity attributes, keys, relationships and cardinalities.

**Document Status: Draft – For Design Review**

**End of Document**


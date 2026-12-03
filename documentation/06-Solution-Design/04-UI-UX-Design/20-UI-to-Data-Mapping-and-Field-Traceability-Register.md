# UI-to-Data Mapping and Field Traceability Register

## Document Control

| Attribute | Details |
|---|---|
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Document ID | PC-SD-029 |
| Document Name | UI-to-Data Mapping and Field Traceability Register |
| Version | 1.0 |
| Date | 17 February 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Document Status | Draft – For Design Review |
| Related Documents | PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-008, PC-SD-009, PC-SD-010 to PC-SD-028 |

---

## 1. Purpose

This document establishes the mapping between PropConnect user interface screens and the underlying logical data model.

It identifies:

- Which business entities support each screen.
- Which information users need to view or enter.
- Where displayed information originates.
- Which records are created, updated or referenced.
- Which relationships must be maintained.
- Which data elements require validation.
- Which mappings require further reconciliation with the database design.

The register provides a common reference for Business Analysis, UI/UX Design, Development and Quality Assurance activities.

## 2. Objectives

The objectives are to:

1. Maintain consistency between screen specifications and database design.
2. Establish data ownership for each screen.
3. Identify required data attributes and relationships.
4. Support accurate form and table design.
5. Identify data validation requirements.
6. Reduce duplicate or inconsistent information.
7. Support API and backend design.
8. Enable field-level requirements traceability.
9. Identify gaps between UI specifications and database specifications.
10. Provide a foundation for test case preparation.

## 3. Mapping Scope

The mapping covers the following business modules:

| Module ID | Module | Primary Data Domain |
|---|---|---|
| MOD-001 | Dashboard | Operational and reporting data |
| MOD-002 | Property Management | Property |
| MOD-003 | Owner Management | Owner and property ownership |
| MOD-004 | Customer Management | Customer and preferences |
| MOD-005 | Enquiry Management | Enquiry and customer |
| MOD-006 | Lead and Opportunity Management | Lead and opportunity |
| MOD-007 | Agent Management | User, agent profile and assignment |
| MOD-008 | Follow-up Management | Follow-up activity |
| MOD-009 | Property Search and Matching | Search criteria and property match |
| MOD-010 | Site Visit Management | Site visit and participants |
| MOD-011 | Negotiation Management | Negotiation and offer |
| MOD-012 | Transaction Management | Transaction, milestones and blockers |
| MOD-013 | Reports and Analytics | Aggregated operational data |
| MOD-014 | Administration | User, role, permission and configuration |

## 4. Mapping Methodology

Each UI field should be mapped through the following sequence:

1. Identify the screen and its business purpose.
2. Identify the field or data element.
3. Identify the owning business entity.
4. Identify the corresponding logical data attribute.
5. Identify the physical database column, once reconciled.
6. Define whether the field is displayed, entered, edited, calculated or derived.
7. Define applicable validation rules.
8. Identify relationships and dependencies.
9. Identify applicable access restrictions.
10. Confirm the mapping during design review and testing.

### 4.1 Mapping Status

| Status | Meaning |
|---|---|
| Proposed | Initial mapping based on the business and screen design |
| Pending Reconciliation | Requires confirmation against the data dictionary or physical schema |
| Validated | Reviewed and confirmed against the relevant design artefacts |
| Gap Identified | A missing or inconsistent mapping has been identified |
| Not Applicable | The screen element does not require a persistent database mapping |

No mapping should be considered implementation-ready solely because it appears in this initial register.

## 5. Data Mapping Conventions

| Attribute | Description |
|---|---|
| Mapping ID | Unique identifier for a mapping |
| Screen ID | Screen identifier from the master screen inventory |
| Module | Business module |
| UI Element | Field, column, filter, card, indicator or action |
| Data Entity | Logical entity |
| Logical Attribute | Business-level data attribute |
| Data Operation | Read, Create, Update, Delete, Calculate or Derive |
| Validation | Applicable validation requirement |
| Relationship | Relevant entity relationship |
| Mapping Status | Current mapping status |

### 5.1 Data Operation Definitions

- **Read:** Retrieve and display existing information.
- **Create:** Capture and persist a new record.
- **Update:** Modify an existing record.
- **Delete:** Remove a record, subject to the approved retention and deletion rules.
- **Calculate:** Compute a value using defined business logic.
- **Derive:** Produce a value from one or more underlying data elements.

## 6. Entity Reference Catalogue

The following entities are drawn from the current logical data model.

| Entity ID | Entity Name | Business Purpose |
|---|---|---|
| ENT-001 | User | Application user information |
| ENT-002 | Role | Role definitions |
| ENT-003 | Permission | Permission definitions |
| ENT-004 | UserRole | User-to-role assignment |
| ENT-005 | RolePermission | Role-to-permission assignment |
| ENT-006 | Property | Property information |
| ENT-007 | PropertyImage | Property image references |
| ENT-008 | Owner | Property owner information |
| ENT-009 | OwnerProperty | Owner-to-property relationship |
| ENT-010 | Customer | Buyer or tenant information |
| ENT-011 | CustomerPreference | Customer preferences |
| ENT-012 | EnquirySource | Enquiry source reference data |
| ENT-013 | Enquiry | Enquiry information |
| ENT-014 | Lead | Lead information |
| ENT-015 | Opportunity | Sales opportunity |
| ENT-016 | OpportunityProperty | Opportunity-to-property relationship |
| ENT-017 | AgentProfile | Agent-specific information |
| ENT-018 | AgentAssignment | Assignment records |
| ENT-019 | FollowUpActivity | Follow-up activity records |
| ENT-020 | SearchCriteria | Property search criteria |
| ENT-021 | PropertyMatch | Property matching results |
| ENT-022 | PropertyShortlist | Shortlisted property records |
| ENT-023 | SiteVisit | Site visit records |
| ENT-024 | SiteVisitParticipant | Site visit participant records |
| ENT-025 | Negotiation | Negotiation records |
| ENT-026 | Offer | Offer and counteroffer records |
| ENT-027 | Transaction | Transaction records |
| ENT-028 | TransactionMilestone | Transaction milestone records |
| ENT-029 | TransactionBlocker | Transaction blocker records |
| ENT-030 | AuditEvent | Audit history records |
| ENT-031 | DocumentReference | Document metadata and references |

This catalogue is a logical reference. Exact physical table and column names must be reconciled with PC-SD-006 and PC-SD-008.

## 7. Screen-to-Entity Mapping Register

### 7.1 Dashboard

| Screen ID | Screen | Primary Entities | Supporting Entities | Data Usage |
|---|---|---|---|---|
| SCR-001–010 | Initial inventory – names pending verification | To be confirmed | To be confirmed | Pending reconciliation |

The detailed dashboard specification must be used to confirm the exact screen allocation before field-level mapping.

### 7.2 Property Management

| Screen ID | Screen | Primary Entity | Supporting Entity | Main Data Purpose |
|---|---|---|---|---|
| SCR-011 | Property List | Property | OwnerProperty | Display and search properties |
| SCR-012 | Create Property | Property | OwnerProperty, PropertyImage | Create property record and associated relationships |
| SCR-013 | Property Details | Property | PropertyImage, OwnerProperty, Owner | Display property information and associations |
| SCR-014 | Edit Property | Property | OwnerProperty | Update property information |
| SCR-015 | Property Images and Media Management | PropertyImage | Property | Manage property image references |

### 7.3 Owner Management

| Screen ID | Screen | Primary Entity | Supporting Entity | Main Data Purpose |
|---|---|---|---|---|
| SCR-016 | Owner List | Owner | OwnerProperty | Display owner records |
| SCR-017 | Create Owner | Owner | OwnerProperty | Create owner record |
| SCR-018 | Owner Details | Owner | OwnerProperty, Property | Display owner and associated properties |
| SCR-019 | Edit Owner | Owner | OwnerProperty | Update owner information |

### 7.4 Customer Management

| Screen ID | Screen | Primary Entity | Supporting Entity | Main Data Purpose |
|---|---|---|---|---|
| SCR-020 | Customer List | Customer | Enquiry | Display and search customers |
| SCR-021 | Create Customer | Customer | CustomerPreference | Create customer record |
| SCR-022 | Customer Details | Customer | CustomerPreference, Enquiry, Lead | Display customer profile and related records |
| SCR-023 | Edit Customer | Customer | CustomerPreference | Update customer information |
| SCR-024 | Customer Preferences | CustomerPreference | Customer | View and maintain customer preferences |

### 7.5 Enquiry Management

| Screen ID | Screen | Primary Entity | Supporting Entity | Main Data Purpose |
|---|---|---|---|---|
| SCR-025 | Enquiry List | Enquiry | Customer, EnquirySource | Display enquiries |
| SCR-026 | Create Enquiry | Enquiry | Customer, EnquirySource | Capture enquiry information |
| SCR-027 | Enquiry Details | Enquiry | Customer, Lead | Display enquiry and related records |
| SCR-028 | Edit Enquiry | Enquiry | Customer, EnquirySource | Update enquiry information |
| SCR-029 | Enquiry Assignment and Status Management | Enquiry | AgentAssignment, User | Manage assignment and status |

### 7.6 Lead and Opportunity Management

| Screen ID | Screen | Primary Entity | Supporting Entity | Main Data Purpose |
|---|---|---|---|---|
| SCR-030 | Lead List | Lead | Customer | Display lead records |
| SCR-031 | Lead Details | Lead | Customer, Enquiry | Display lead information |
| SCR-032 | Lead Qualification | Lead | Customer | Record qualification outcomes |
| SCR-033 | Edit Lead | Lead | Customer | Update lead information |
| SCR-034 | Opportunity Pipeline | Opportunity | Lead, Customer | Display opportunity stages |
| SCR-035 | Opportunity List | Opportunity | Lead, Customer | Display opportunity records |
| SCR-036 | Create Opportunity | Opportunity | Lead, Customer | Create opportunity |
| SCR-037 | Opportunity Details | Opportunity | OpportunityProperty, Property | Display opportunity and associated properties |
| SCR-038 | Edit Opportunity | Opportunity | OpportunityProperty | Update opportunity information |

### 7.7 Agent Management

| Screen ID | Screen | Primary Entity | Supporting Entity | Main Data Purpose |
|---|---|---|---|---|
| SCR-039 | Agent List | AgentProfile | User | Display agent profiles |
| SCR-040 | Create Agent Profile | AgentProfile | User | Create agent profile |
| SCR-041 | Agent Details | AgentProfile | User, AgentAssignment | Display agent and assignment information |
| SCR-042 | Edit Agent Profile | AgentProfile | User | Update agent profile |
| SCR-043 | Agent Assignment Workspace | AgentAssignment | AgentProfile, User, Lead, Opportunity | Review assignment information |
| SCR-044 | Create Agent Assignment | AgentAssignment | AgentProfile, User, Lead, Opportunity | Create assignment |
| SCR-045 | Assignment Details | AgentAssignment | AgentProfile, User | Display assignment details |
| SCR-046 | Assignment History | AgentAssignment | AuditEvent | Review assignment history |

### 7.8 Follow-up Management

| Screen ID | Screen | Primary Entity | Supporting Entity | Main Data Purpose |
|---|---|---|---|---|
| SCR-047 | Follow-up Dashboard | FollowUpActivity | User, Customer, Lead | Display follow-up summaries |
| SCR-048 | Follow-up Activity List | FollowUpActivity | User | Display activities |
| SCR-049 | Create Follow-up Activity | FollowUpActivity | Customer, Lead, Opportunity, User | Create activity |
| SCR-050 | Follow-up Activity Details | FollowUpActivity | Customer, Lead, Opportunity | Display activity details |
| SCR-051 | Edit Follow-up Activity | FollowUpActivity | User | Update activity |
| SCR-052 | Follow-up Calendar | FollowUpActivity | User | Display scheduled activities |
| SCR-053 | Overdue Follow-up View | FollowUpActivity | User | Identify overdue activities |
| SCR-054 | Follow-up History | FollowUpActivity | AuditEvent | Review activity history |

### 7.9 Property Search and Matching

| Screen ID | Screen | Primary Entity | Supporting Entity | Main Data Purpose |
|---|---|---|---|---|
| SCR-055 | Property Search Workspace | Property | SearchCriteria | Search available properties |
| SCR-056 | Advanced Property Filters | Property | SearchCriteria | Apply detailed search filters |
| SCR-057 | Property Search Results | Property | OwnerProperty | Display filtered properties |
| SCR-058 | Property Match Details | PropertyMatch | Property, Customer | Display matching information |
| SCR-059 | Customer Search Criteria | SearchCriteria | Customer, CustomerPreference | Manage customer-specific criteria |
| SCR-060 | Property Matching Results | PropertyMatch | SearchCriteria, Property | Display matching results |
| SCR-061 | Property Shortlist | PropertyShortlist | Customer, Property | Display shortlisted properties |
| SCR-062 | Shortlisted Property Details | PropertyShortlist | Property | Display selected property information |
| SCR-063 | Matching History | PropertyMatch | SearchCriteria, Property | Review matching records |

### 7.10 Site Visit Management

| Screen ID | Screen | Primary Entity | Supporting Entity | Main Data Purpose |
|---|---|---|---|---|
| SCR-064 | Site Visit Dashboard | SiteVisit | User, Customer | Display visit summaries |
| SCR-065 | Site Visit List | SiteVisit | Property, Customer | Display scheduled visits |
| SCR-066 | Schedule Site Visit | SiteVisit | Property, Customer, SiteVisitParticipant | Create visit |
| SCR-067 | Site Visit Details | SiteVisit | Property, Customer, SiteVisitParticipant | Display visit details |
| SCR-068 | Edit or Reschedule Site Visit | SiteVisit | SiteVisitParticipant | Update visit details |
| SCR-069 | Site Visit Calendar | SiteVisit | User | Display scheduled visits by date |
| SCR-070 | Site Visit Feedback | SiteVisit | Customer | Capture visit feedback |
| SCR-071 | Site Visit History | SiteVisit | AuditEvent | Review visit history |
| SCR-072 | Site Visit Participant Management | SiteVisitParticipant | SiteVisit, User | Manage visit participants |

### 7.11 Negotiation Management

| Screen ID | Screen | Primary Entity | Supporting Entity | Main Data Purpose |
|---|---|---|---|---|
| SCR-073 | Negotiation Dashboard | Negotiation | Offer | Display negotiation summaries |
| SCR-074 | Negotiation List | Negotiation | Customer, Property | Display negotiations |
| SCR-075 | Create Negotiation | Negotiation | Opportunity, Property, Customer | Create negotiation record |
| SCR-076 | Negotiation Details | Negotiation | Offer, Opportunity | Display negotiation details |
| SCR-077 | Edit Negotiation | Negotiation | Offer | Update permitted negotiation information |
| SCR-078 | Offer Management | Offer | Negotiation | Manage offers |
| SCR-079 | Create Offer or Counteroffer | Offer | Negotiation | Record offer or counteroffer |
| SCR-080 | Offer Details | Offer | Negotiation | Display offer information |
| SCR-081 | Negotiation Outcome Management | Negotiation | Offer | Record negotiation outcome |
| SCR-082 | Negotiation History | Negotiation | Offer, AuditEvent | Review historical negotiation activity |

### 7.12 Transaction Management

| Screen ID | Screen | Primary Entity | Supporting Entity | Main Data Purpose |
|---|---|---|---|---|
| SCR-083 | Transaction Dashboard | Transaction | TransactionMilestone, TransactionBlocker | Display transaction summaries |
| SCR-084 | Transaction List | Transaction | Opportunity | Display transaction records |
| SCR-085 | Create Transaction | Transaction | Opportunity, Offer | Create transaction from an eligible accepted offer |
| SCR-086 | Transaction Details | Transaction | TransactionMilestone, TransactionBlocker | Display transaction information |
| SCR-087 | Edit Transaction | Transaction | Opportunity | Update permitted transaction information |
| SCR-088 | Transaction Milestone List | TransactionMilestone | Transaction | Display milestones |
| SCR-089 | Create Transaction Milestone | TransactionMilestone | Transaction | Create milestone |
| SCR-090 | Milestone Details | TransactionMilestone | Transaction | Display milestone details |
| SCR-091 | Edit Transaction Milestone | TransactionMilestone | Transaction | Update milestone |
| SCR-092 | Transaction Blocker List | TransactionBlocker | Transaction | Display blockers |
| SCR-093 | Create Transaction Blocker | TransactionBlocker | Transaction | Create blocker |
| SCR-094 | Blocker Details and Resolution | TransactionBlocker | Transaction | Manage blocker information |
| SCR-095 | Transaction History | Transaction | AuditEvent | Review transaction history |

### 7.13 Reports and Analytics

| Screen ID | Screen | Primary Data Sources | Main Data Purpose |
|---|---|---|---|
| SCR-096 | Management Dashboard | Multiple operational entities | Display consolidated KPIs |
| SCR-097 | Reporting Workspace | Multiple operational entities | Provide report access |
| SCR-098 | Property Inventory Report | Property | Property inventory analysis |
| SCR-099 | Customer Report | Customer | Customer information analysis |
| SCR-100 | Enquiry and Lead Report | Enquiry, Lead | Enquiry and lead analysis |
| SCR-101 | Opportunity Pipeline Report | Opportunity | Pipeline analysis |
| SCR-102 | Agent Performance Report | AgentProfile, AgentAssignment | Agent activity and performance |
| SCR-103 | Follow-up Activity Report | FollowUpActivity | Follow-up analysis |
| SCR-104 | Property Matching Report | PropertyMatch, Property | Matching analysis |
| SCR-105 | Site Visit Report | SiteVisit | Site visit analysis |
| SCR-106 | Negotiation Report | Negotiation, Offer | Negotiation analysis |
| SCR-107 | Transaction Report | Transaction | Transaction analysis |
| SCR-108 | Milestone and Blocker Report | TransactionMilestone, TransactionBlocker | Transaction progress analysis |
| SCR-109 | Report Details and Drill-down | Relevant report data sources | Detailed reporting |
| SCR-110 | Export Report | Relevant report data sources | Export permitted report data |

Report screens may use aggregated or derived datasets rather than directly displaying individual database records.

### 7.14 Administration

| Screen ID | Screen | Primary Entity | Supporting Entity | Main Data Purpose |
|---|---|---|---|---|
| SCR-111 | Administration Dashboard | User | Role, AuditEvent | Administrative overview |
| SCR-112 | User Management List | User | UserRole | Display users |
| SCR-113 | Create User | User | Role, UserRole | Create user |
| SCR-114 | User Details | User | UserRole, AuditEvent | Display user details |
| SCR-115 | Edit User | User | UserRole | Update permitted user information |
| SCR-116 | User Role Assignment | UserRole | User, Role | Manage role assignments |
| SCR-117 | Role Management List | Role | RolePermission | Display roles |
| SCR-118 | Create Role | Role | RolePermission | Create role |
| SCR-119 | Role Details | Role | RolePermission, Permission | Display role information |
| SCR-120 | Edit Role | Role | RolePermission | Update role |
| SCR-121 | Permission Catalogue | Permission | RolePermission | Display permission definitions |
| SCR-122 | Role-Permission Management | RolePermission | Role, Permission | Manage role permissions |
| SCR-123 | Reference Data Management | Configuration entity to be confirmed | — | Manage approved reference values |
| SCR-124 | Create Reference Value | Configuration entity to be confirmed | — | Create reference value |
| SCR-125 | Edit Reference Value | Configuration entity to be confirmed | — | Update reference value |
| SCR-126 | Application Settings | Configuration entity to be confirmed | — | Manage approved settings |
| SCR-127 | Administrative Audit History | AuditEvent | User | Review administrative audit records |

Reference data and application settings require explicit logical entity and physical schema reconciliation.

## 8. Field-Level Mapping Template

The following template must be completed for every important UI field.

| Attribute | Description |
|---|---|
| Field Mapping ID | Unique mapping identifier |
| Screen ID | Screen containing the field |
| Field Label | Label shown to the user |
| UI Control | Textbox, dropdown, date picker, table column, etc. |
| Business Meaning | Meaning of the information |
| Entity | Owning entity |
| Logical Attribute | Corresponding logical attribute |
| Physical Table | Database table |
| Physical Column | Database column |
| Data Type | Expected data type |
| Required | Whether the field is mandatory |
| Data Operation | Read, Create, Update, Calculate or Derive |
| Validation | Business and technical validation |
| Access | Role or permission requirement |
| Mapping Status | Current review status |

## 9. Illustrative Field-Level Mapping

The following examples demonstrate the intended mapping approach. Business labels are illustrative and do not establish final physical database column names.

| Mapping ID | Screen | UI Field | Logical Entity | Logical Attribute | Operation | Status |
|---|---|---|---|---|---|---|
| UDM-001 | SCR-012 | Property Title | Property | Property title | Create | Proposed |
| UDM-002 | SCR-012 | Property Type | Property | Property type | Create | Proposed |
| UDM-003 | SCR-012 | Transaction Type | Property | Sale or rental classification | Create | Proposed |
| UDM-004 | SCR-012 | Location | Property | Property location | Create | Proposed |
| UDM-005 | SCR-012 | Expected Price or Rent | Property | Asking amount | Create | Pending reconciliation |
| UDM-006 | SCR-021 | Customer Name | Customer | Customer name | Create | Proposed |
| UDM-007 | SCR-021 | Contact Number | Customer | Contact number | Create | Proposed |
| UDM-008 | SCR-026 | Enquiry Source | Enquiry | Enquiry source reference | Create | Proposed |
| UDM-009 | SCR-026 | Enquiry Description | Enquiry | Enquiry description | Create | Proposed |
| UDM-010 | SCR-036 | Opportunity Stage | Opportunity | Opportunity stage | Create | Proposed |
| UDM-011 | SCR-044 | Assigned Agent | AgentAssignment | Agent reference | Create | Proposed |
| UDM-012 | SCR-049 | Follow-up Date | FollowUpActivity | Scheduled date | Create | Proposed |
| UDM-013 | SCR-049 | Follow-up Status | FollowUpActivity | Activity status | Create | Proposed |
| UDM-014 | SCR-066 | Site Visit Date | SiteVisit | Scheduled date | Create | Proposed |
| UDM-015 | SCR-079 | Offer Amount | Offer | Offered amount | Create | Pending reconciliation |
| UDM-016 | SCR-085 | Accepted Offer Reference | Transaction | Source offer reference | Create | Pending reconciliation |
| UDM-017 | SCR-089 | Milestone Name | TransactionMilestone | Milestone name | Create | Proposed |
| UDM-018 | SCR-093 | Blocker Description | TransactionBlocker | Blocker description | Create | Proposed |
| UDM-019 | SCR-114 | User Email | User | Email address | Read | Proposed |
| UDM-020 | SCR-116 | Assigned Role | UserRole | Role reference | Create / Update | Proposed |

Physical table names, column names, nullability and exact data types must be taken from the reconciled data dictionary and physical schema rather than inferred from these examples.

## 10. Cross-Entity Relationship Mapping

| Relationship ID | Source Entity | Target Entity | Business Relationship | Design Consideration |
|---|---|---|---|---|
| REL-001 | Owner | Property | Owner and associated property | Ownership relationship requires confirmation |
| REL-002 | Customer | Enquiry | Customer raises enquiries | Enquiry must reference the correct customer |
| REL-003 | Enquiry | Lead | Enquiry may progress into a lead | Conversion rules must be defined |
| REL-004 | Lead | Opportunity | Qualified lead may progress to opportunity | Qualification and conversion rules apply |
| REL-005 | Opportunity | Property | Opportunity may relate to properties | OpportunityProperty relationship |
| REL-006 | AgentProfile | AgentAssignment | Agent receives assignments | Assignment history must be preserved |
| REL-007 | Customer | FollowUpActivity | Customer-related follow-up | Customer reference and activity context |
| REL-008 | Property | PropertyMatch | Property participates in matching | Matching criteria must be traceable |
| REL-009 | Customer | PropertyShortlist | Customer shortlist | Shortlisting must not reserve property |
| REL-010 | SiteVisit | SiteVisitParticipant | Site visit has participants | Participant relationship requires reconciliation |
| REL-011 | Negotiation | Offer | Negotiation contains offers | Offer history must be preserved |
| REL-012 | Offer | Transaction | Eligible accepted offer may lead to transaction | Cardinality and creation rules require confirmation |
| REL-013 | Transaction | TransactionMilestone | Transaction contains milestones | Milestone ownership must be maintained |
| REL-014 | Transaction | TransactionBlocker | Transaction contains blockers | Blocker history and resolution must be maintained |
| REL-015 | User | AuditEvent | User activity is recorded | Audit actor and event references must be reliable |

## 11. Data Validation and UI Responsibilities

Validation must be applied at the appropriate layer.

| Validation Area | UI Responsibility | Backend Responsibility |
|---|---|---|
| Mandatory fields | Identify required fields and provide feedback | Enforce mandatory data constraints |
| Data format | Provide suitable input controls | Validate accepted formats |
| Numeric values | Guide valid numeric entry | Enforce range and precision rules |
| Date values | Provide date controls and clear messages | Enforce date and workflow constraints |
| Duplicate records | Provide warnings where feasible | Enforce approved duplicate detection |
| Reference data | Display approved selectable values | Validate reference integrity |
| Relationships | Guide valid record selection | Enforce foreign key and business relationship rules |
| Authorization | Hide or disable unavailable actions | Enforce permissions independently |
| Status transitions | Present valid actions | Validate allowed transitions |
| Audit history | Display permitted history | Persist required audit events |

Client-side validation must not replace backend validation.

## 12. Data Ownership and Source-of-Truth Principles

1. Each persistent business attribute must have an identified owning entity.
2. Related information should be retrieved through defined entity relationships.
3. The same business fact should not be maintained independently in multiple modules without a documented reason.
4. Calculated values should use documented business logic.
5. Reference data should be centrally governed.
6. Historical records should be retained where required by approved business rules.
7. UI labels may differ from physical database column names, provided the mapping is documented.
8. Derived reporting values should have defined calculation rules and source entities.

## 13. Reconciliation Findings and Open Items

| Issue ID | Area | Identified Concern | Required Action | Status |
|---|---|---|---|---|
| UDM-ISS-001 | Screen inventory | SCR-001 to SCR-010 require exact verification | Reconcile with original inventory and dashboard specification | Open |
| UDM-ISS-002 | Property ownership | Owner and property relationship requires confirmation | Review OwnerProperty cardinality and history requirements | Open |
| UDM-ISS-003 | Identity model | Shared identity across customer and owner records requires reconciliation | Review common Party/Person design decision | Open |
| UDM-ISS-004 | Agent assignment | Assignment references may be optional depending on assignment context | Reconcile relationship and nullability rules | Open |
| UDM-ISS-005 | Follow-up activity | Activity may reference different business record types | Confirm supported relationship model | Open |
| UDM-ISS-006 | Site visits | Participant entity and participant types require validation | Review SiteVisitParticipant design | Open |
| UDM-ISS-007 | Negotiation and offers | Offer-to-negotiation relationship needs detailed confirmation | Reconcile cardinality and offer history | Open |
| UDM-ISS-008 | Transactions | Accepted offer and transaction relationship needs confirmation | Define cardinality and transaction creation rules | Open |
| UDM-ISS-009 | Configuration | Reference data and application settings lack confirmed entity mapping | Review logical and physical data model | Open |
| UDM-ISS-010 | Audit history | Polymorphic record references require a consistent approach | Review AuditEvent design | Open |
| UDM-ISS-011 | Physical schema | Exact field names and database types are not reconciled in this register | Cross-check PC-SD-006 and PC-SD-008 | Open |
| UDM-ISS-012 | Reporting | KPI calculations and reporting data sources need detailed definitions | Reconcile with PC-SD-024 | Open |

## 14. Traceability and Governance

Each field-level mapping should eventually be traceable to:

- Relevant business requirement.
- Functional requirement.
- Business rule.
- User story and acceptance criterion.
- Screen specification.
- Logical entity and attribute.
- Physical database table and column.
- API request or response field, where applicable.
- Relevant test case.

The mapping register should be maintained as a controlled design artefact.

Changes to field labels, business meaning, entities, attributes or relationships must be reviewed for their impact on related design documents.

## 15. Review and Acceptance Criteria

| AC ID | Acceptance Criterion |
|---|---|
| AC-UDM-001 | Every in-scope business screen has identified primary data entities. |
| AC-UDM-002 | Each important persistent UI field has a logical data attribute mapping. |
| AC-UDM-003 | Entity relationships are consistent with the logical data model. |
| AC-UDM-004 | Create and update operations identify the appropriate owning entity. |
| AC-UDM-005 | Read-only and calculated fields are identified. |
| AC-UDM-006 | Validation requirements are documented for mapped fields. |
| AC-UDM-007 | Physical table and column mappings are reconciled before implementation. |
| AC-UDM-008 | Unresolved mapping issues are recorded and tracked. |
| AC-UDM-009 | Role and authorization considerations are identified. |
| AC-UDM-010 | Reporting fields have identifiable data sources and calculation definitions. |

## 16. Conclusion

This register establishes the initial relationship between PropConnect screens and the logical data model.

It provides a structured approach for identifying data ownership, screen-level data requirements, entity relationships, validation responsibilities and unresolved design issues.

The current version is a module-level and illustrative field-level mapping baseline for further reconciliation. It is not yet a complete physical database-to-UI mapping.

The next activity is to develop a consolidated role-permission matrix so that every relevant screen, data operation and administrative action is aligned with the application's authorization model.

---

**End of Document**
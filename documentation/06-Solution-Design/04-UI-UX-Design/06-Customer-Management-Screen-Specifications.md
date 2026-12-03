# Customer Management Screen Specifications

## Document Control

| Attribute | Details |
|---|---|
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Document ID | PC-SD-015 |
| Document Name | Customer Management Screen Specifications |
| Version | 1.0 |
| Date | 03 February 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Document Status | Draft – For Design Review |
| Related Documents | PC-RA-003, PC-RA-005, PC-RA-006, PC-RA-007, PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-008, PC-SD-010, PC-SD-011 |

---

## 1. Purpose

This document defines the screen-level UI specifications for the Customer Management module of PropConnect.

The module enables authorized internal users to register, maintain, search and manage prospective and existing property buyers and tenants.

It establishes the customer information structure, customer classification, property preferences, communication details, customer activity visibility, validation rules and screen interactions.

## 2. Business Context

Customer information is central to the real estate consultancy lifecycle.

Customers may approach the consultancy with requirements to purchase or rent residential properties. The business needs to maintain customer information and understand their requirements to support enquiry handling, lead qualification, property matching, site visits and negotiation.

The Customer Management module provides a central customer record that can be referenced by multiple operational processes.

A customer record must remain distinct from an enquiry, lead, opportunity or transaction record.

A customer may have multiple enquiries or property requirements over time. The system should preserve relevant history rather than requiring a new customer record for every interaction.

## 3. Scope

### 3.1 In Scope

- Customer registration.
- Customer listing and search.
- Customer profile and details.
- Buyer and tenant classification.
- Customer contact information.
- Customer property preferences.
- Budget and location preferences.
- Customer status management.
- Customer activity and enquiry history.
- Duplicate customer identification.
- Customer updates.

### 3.2 Out of Scope

- Customer self-service portal.
- Online property booking.
- Payment collection.
- Loan or mortgage processing.
- Legal identity verification.
- Credit scoring.
- Automated marketing campaigns.
- External customer communication integrations not yet approved.
- Automated AI-based customer profiling.

## 4. Screen Inventory

| Screen ID | Screen Name | Purpose |
|---|---|---|
| SCR-020 | Customer List | Search and view customer records |
| SCR-021 | Add Customer | Register a new customer |
| SCR-022 | Customer Details | View customer profile and activity |
| SCR-023 | Edit Customer | Update customer information |
| SCR-024 | Customer Preferences | Maintain property requirements and preferences |

Customer Preferences may be implemented as a dedicated screen or as a section within Customer Details, depending on the final UI implementation.

## 5. User Roles and Access

| User Role | Proposed Access |
|---|---|
| Business Owner / Sponsor | View authorized customer information and reports |
| Sales Manager | View and manage customer records within permitted scope |
| Real Estate Agent | View and update authorized assigned customer records |
| Operations Coordinator | Create, view and update customer records |
| System Administrator | Administrative access subject to configured permissions |

The backend must enforce role-based and record-level permissions.

## 6. Customer List Screen – SCR-020

### 6.1 Purpose

The Customer List screen provides a consolidated view of customer records.

Users should be able to locate customers, review their classification and status, and open relevant customer details.

### 6.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Customers                                       [+ Add Customer]|
| Manage buyers and tenants                                       |
+----------------------------------------------------------------+
| Search customer...       [Customer Type] [Status] [Location]    |
| [Budget Range] [Requirement Type]                [Clear Filters]|
+----------------------------------------------------------------+
| Customer Code | Customer Name | Type | Contact | Status        |
|----------------------------------------------------------------|
| CUS-0001      | Example       | Buyer | ****** | Active         |
| CUS-0002      | Example       | Tenant| ****** | Active         |
| CUS-0003      | Example       | Buyer | ****** | Inactive       |
+----------------------------------------------------------------+
|                         Pagination                             |
+----------------------------------------------------------------+
```

The displayed records are illustrative examples only.

### 6.3 Screen Elements

| Element ID | Element | Description |
|---|---|---|
| CLS-001 | Page Header | Display title and description |
| CLS-002 | Add Customer Button | Open customer registration |
| CLS-003 | Search Field | Search supported customer attributes |
| CLS-004 | Customer Type Filter | Filter buyer, tenant or other configured types |
| CLS-005 | Customer Status Filter | Filter customer status |
| CLS-006 | Location Filter | Filter by preferred location |
| CLS-007 | Budget Filter | Filter by budget range where available |
| CLS-008 | Requirement Type Filter | Filter purchase or rental requirements |
| CLS-009 | Customer Table | Display customer records |
| CLS-010 | Pagination | Navigate result pages |
| CLS-011 | Row Actions | View and edit authorized records |

### 6.4 Proposed Table Columns

| Column | Description |
|---|---|
| Customer Code | Unique customer reference |
| Customer Name | Customer display name |
| Customer Type | Buyer, tenant or configured classification |
| Contact Number | Masked primary contact |
| Preferred Location | Main preferred location, if available |
| Requirement Type | Buy or rent |
| Budget Range | Customer's recorded budget range |
| Status | Current customer status |
| Last Updated | Last record update |
| Actions | View and edit options |

### 6.5 Search Behaviour

Search should support:

- Customer code.
- Customer name.
- Authorized contact number.
- Authorized email address.
- Relevant enquiry reference where supported.

Search results must respect user permissions.

### 6.6 Filter Behaviour

| Filter | Proposed Values |
|---|---|
| Customer Type | Buyer, Tenant, Other configured categories |
| Status | Active, Inactive |
| Requirement Type | Purchase, Rental |
| Preferred Location | Configured location values |
| Budget Range | Configurable minimum and maximum values |

### 6.7 User Interactions

| User Action | Expected Behaviour |
|---|---|
| Select Add Customer | Open SCR-021 |
| Search for customer | Display matching records |
| Apply filters | Refresh customer list |
| Clear filters | Restore default view |
| Select customer | Open SCR-022 |
| Select Edit | Open SCR-023 where authorized |

## 7. Add Customer Screen – SCR-021

### 7.1 Purpose

The Add Customer screen enables authorized users to create a customer profile.

The customer profile should be reusable across enquiries, leads, opportunities, site visits and transactions.

### 7.2 Form Structure

The form should contain:

1. Customer Classification.
2. Personal Information.
3. Contact Information.
4. Address Information.
5. Requirement Overview.
6. Communication Preferences.
7. Additional Information.

### 7.3 Customer Classification

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| CUSF-001 | Customer Type | Dropdown | Yes | Buyer, tenant or configured type |
| CUSF-002 | Customer Status | Dropdown | Yes | Active or inactive |
| CUSF-003 | Customer Code | System Generated | Yes | Unique customer reference |

The initial release should support residential property buyers and tenants.

### 7.4 Personal Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| CUSF-004 | First Name | Text | Yes | Customer first name |
| CUSF-005 | Middle Name | Text | No | Middle name |
| CUSF-006 | Last Name | Text | Yes | Customer surname |
| CUSF-007 | Display Name | Text / Derived | Yes | Customer display name |

### 7.5 Contact Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| CUSF-008 | Primary Contact Number | Text | Yes | Main phone number |
| CUSF-009 | Alternate Contact Number | Text | No | Secondary phone number |
| CUSF-010 | Email Address | Email | No | Primary email |
| CUSF-011 | Alternate Email | Email | No | Secondary email |

### 7.6 Address Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| CUSF-012 | Address Line 1 | Text | No | Residential or correspondence address |
| CUSF-013 | Address Line 2 | Text | No | Additional address |
| CUSF-014 | Locality | Text / Lookup | No | Locality |
| CUSF-015 | City | Text / Lookup | No | City |
| CUSF-016 | State | Text / Lookup | No | State |
| CUSF-017 | Postal Code | Text | No | PIN or postal code |

### 7.7 Requirement Overview

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| CUSF-018 | Requirement Type | Dropdown | No | Purchase or rental |
| CUSF-019 | Property Type | Multi-select | No | Apartment, flat, villa or other configured types |
| CUSF-020 | Preferred Location | Multi-select / Lookup | No | Preferred localities |
| CUSF-021 | Minimum Budget | Numeric | No | Lower budget limit |
| CUSF-022 | Maximum Budget | Numeric | No | Upper budget limit |
| CUSF-023 | Minimum Bedrooms | Dropdown | No | Minimum bedroom requirement |
| CUSF-024 | Maximum Bedrooms | Dropdown | No | Maximum bedroom requirement |
| CUSF-025 | Preferred Possession Timeline | Dropdown | No | Expected requirement timeline |
| CUSF-026 | Requirement Notes | Text Area | No | Additional customer requirements |

The requirement overview provides an initial summary. Detailed and multiple property requirements should be maintained through the Customer Preferences module.

### 7.8 Communication Preferences

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| CUSF-027 | Preferred Contact Method | Dropdown | No | Phone, email or other supported method |
| CUSF-028 | Preferred Contact Time | Dropdown / Text | No | Preferred contact period |
| CUSF-029 | Communication Notes | Text Area | No | Relevant instructions |

Communication preferences do not automatically authorize unconfigured external communication services.

### 7.9 Additional Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| CUSF-030 | Customer Source | Dropdown | No | How the customer was introduced |
| CUSF-031 | Internal Notes | Text Area | No | Operational notes |

### 7.10 Form Actions

- Save.
- Cancel.
- Reset, where appropriate.
- Save and View.

### 7.11 Validation Rules

- Customer type is mandatory.
- First name and last name are mandatory.
- Customer code must be unique.
- Primary contact number must follow configured validation rules.
- Email address must be valid when supplied.
- Minimum budget must not exceed maximum budget.
- Minimum bedroom count must not exceed maximum bedroom count.
- Potential duplicate customers should be identified.
- Invalid data must not be saved.
- Field-level validation messages must be displayed.

## 8. Customer Details Screen – SCR-022

### 8.1 Purpose

The Customer Details screen provides a consolidated view of customer information, property preferences and related business activities.

### 8.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Customers > Customer Details                                    |
+----------------------------------------------------------------+
| Customer Name                               [Edit Customer]     |
| Customer Code | Type | Status                                   |
+----------------------------------------------------------------+
| Contact Information        | Customer Address                   |
| Requirement Overview       | Communication Preferences          |
+----------------------------------------------------------------+
| Property Preferences                                             |
|----------------------------------------------------------------|
| Requirement Type | Location | Budget | Property Type            |
+----------------------------------------------------------------+
| Related Enquiries                                                |
+----------------------------------------------------------------+
| Leads and Opportunities                                          |
+----------------------------------------------------------------+
| Site Visits and Negotiations                                     |
+----------------------------------------------------------------+
| Customer Activity History                                        |
+----------------------------------------------------------------+
```

### 8.3 Information Sections

| Section | Information |
|---|---|
| Customer Summary | Code, name, type and status |
| Contact Information | Phone and email |
| Address | Correspondence address |
| Requirement Overview | Main property requirement |
| Property Preferences | Detailed customer preferences |
| Related Enquiries | Enquiries associated with customer |
| Leads and Opportunities | Related lead and opportunity records |
| Site Visits | Customer site visit history |
| Negotiations | Relevant negotiation information |
| Activity History | Important customer-related events |

### 8.4 Related Business Records

The customer profile should provide links to relevant records.

| Related Module | Purpose |
|---|---|
| Enquiry Management | View customer enquiries |
| Lead Management | View qualification and lead progress |
| Opportunity Management | View property opportunities |
| Follow-up Management | Review follow-up activities |
| Property Search and Matching | Review relevant matching results |
| Site Visit Management | View scheduled and completed visits |
| Negotiation Management | View related negotiation records |
| Transaction Management | View related transaction references |

Only records authorized for the logged-in user should be accessible.

## 9. Edit Customer Screen – SCR-023

### 9.1 Purpose

The Edit Customer screen allows authorized users to update an existing customer profile.

### 9.2 Editable Information

Depending on permissions:

- Personal information.
- Contact information.
- Address.
- Customer classification.
- Requirement overview.
- Communication preferences.
- Internal notes.
- Customer status.

### 9.3 Update Behaviour

1. User opens customer details.
2. User selects Edit Customer.
3. System retrieves current customer information.
4. User updates permitted fields.
5. System validates the changes.
6. User saves the record.
7. System updates the customer profile.
8. System records the update in audit history.
9. Updated information is displayed.

### 9.4 Update Controls

- Customer code must remain immutable.
- Changes to customer information must not delete existing enquiries or leads.
- Customer status changes must preserve historical records.
- Requirement changes must not silently overwrite historical requirement snapshots where those are needed for business history.
- Updates must be recorded in audit history.

## 10. Customer Preferences Screen – SCR-024

### 10.1 Purpose

The Customer Preferences screen enables users to maintain detailed property requirements for a customer.

A customer may have multiple requirements over time, including different locations, property types or budget ranges.

### 10.2 Proposed Screen Layout

```text
+----------------------------------------------------------+
| Customer Preferences                           [+ Add Preference]|
+----------------------------------------------------------+
| Customer Name | Customer Code                                    |
+----------------------------------------------------------+
| Preference Name | Requirement Type | Location | Budget | Status |
|----------------------------------------------------------|
| Requirement 1  | Purchase         | Kharadi  | Range  | Active  |
| Requirement 2  | Rental            | Viman Nagar | Range | Active|
+----------------------------------------------------------+
| Select Preference to View / Edit                                 |
+----------------------------------------------------------+
```

The sample rows are illustrative only.

### 10.3 Preference Attributes

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| CPF-001 | Preference Name | Text | Yes | Friendly preference label |
| CPF-002 | Requirement Type | Dropdown | Yes | Purchase or rental |
| CPF-003 | Property Type | Multi-select | No | Preferred residential property types |
| CPF-004 | Preferred Locations | Multi-select | No | Desired localities |
| CPF-005 | Minimum Budget | Numeric | No | Minimum budget |
| CPF-006 | Maximum Budget | Numeric | No | Maximum budget |
| CPF-007 | Minimum Bedrooms | Dropdown | No | Minimum bedroom requirement |
| CPF-008 | Maximum Bedrooms | Dropdown | No | Maximum bedroom requirement |
| CPF-009 | Furnishing Preference | Dropdown | No | Furnished, semi-furnished, unfurnished or no preference |
| CPF-010 | Preferred Amenities | Multi-select | No | Configured amenities |
| CPF-011 | Preferred Possession Timeline | Dropdown | No | Expected timeline |
| CPF-012 | Additional Requirements | Text Area | No | Other preferences |
| CPF-013 | Preference Status | Dropdown | Yes | Active, inactive or completed |

### 10.4 Preference Actions

- Add Preference.
- View Preference.
- Edit Preference.
- Deactivate Preference.
- Mark Preference Completed.

### 10.5 Preference Rules

- Each preference must be associated with a valid customer.
- Multiple preferences may exist for one customer.
- Minimum budget must not exceed maximum budget.
- Minimum bedroom count must not exceed maximum bedroom count.
- Inactive preferences must not be treated as current requirements.
- Historical preferences should remain available according to retention rules.
- Preference changes should not automatically modify existing opportunities or transactions.

## 11. Customer Status Management

### 11.1 Proposed Status Values

| Status | Description |
|---|---|
| Active | Customer profile is available for operational use |
| Inactive | Customer profile is not currently active |

Customer lifecycle and sales pipeline stages must remain separate.

For example, a customer may remain Active even after a particular enquiry or opportunity is closed.

### 11.2 Status Behaviour

- Inactive customers should not be selected for new operational records unless specifically permitted.
- Existing enquiries, leads and transactions must remain accessible according to permissions.
- Authorized users should be able to reactivate customer records.
- Deactivation should not delete customer history.

## 12. Duplicate Customer Detection

The application should identify potential duplicate customer records using suitable attributes.

Possible matching attributes:

- Customer name.
- Primary contact number.
- Email address.

The system should:

1. Check potential duplicates during registration.
2. Display relevant possible matches.
3. Allow the user to inspect existing customer records.
4. Allow creation to continue where the user has appropriate permission and the record is genuinely distinct.
5. Avoid automatic merging.

Any future merge capability must preserve associated enquiries, leads, opportunities, site visits, transactions and audit history.

## 13. Data Relationships

| Entity | Relationship Purpose |
|---|---|
| Customer | Main customer record |
| CustomerPreference | Detailed customer requirements |
| Enquiry | Customer enquiry records |
| Lead | Lead qualification records |
| Opportunity | Property opportunities |
| FollowUpActivity | Related follow-up activity |
| SearchCriteria | Search and matching criteria, where applicable |
| PropertyMatch | Matching results |
| PropertyShortlist | Shortlisted property records |
| SiteVisit | Customer site visit records |
| Negotiation | Relevant negotiation records |
| Transaction | Related transaction records |
| AuditEvent | Customer-related audit history |

The exact cardinalities and relationship implementation must follow the reconciled database design.

## 14. Audit and Activity History

The system should record important customer-related events.

Examples:

- Customer created.
- Customer details updated.
- Contact details changed.
- Customer classification changed.
- Customer status changed.
- Customer preference created.
- Customer preference updated.
- Customer preference deactivated.

Activity history should identify relevant users, timestamps, event types and record references where supported.

## 15. Security and Privacy Considerations

- Customer contact information must be accessible only to authorized users.
- Personal information should be masked where appropriate.
- Customer data must not be exposed through unauthorized search results.
- The backend must enforce access controls.
- Unnecessary sensitive personal information must not be collected.
- Customer information must not be used for unapproved marketing activity.
- Data retention and deletion must follow approved governance rules.

## 16. Screen-to-Requirement Traceability

| Screen | Business Capability | Related Use Case |
|---|---|---|
| SCR-020 | Customer Management | UC-006 |
| SCR-021 | Customer Registration | UC-006 |
| SCR-022 | Customer Details | UC-006 |
| SCR-023 | Customer Updates | UC-006 |
| SCR-024 | Customer Preferences | UC-006 |

Detailed mapping to individual functional requirements, business rules, user stories and acceptance criteria will be completed during consolidated UI traceability.

## 17. Screen-Level Acceptance Criteria

### 17.1 Customer List

| AC ID | Acceptance Criterion |
|---|---|
| AC-CUS-001 | Authorized users can access the customer list. |
| AC-CUS-002 | The list displays defined customer information. |
| AC-CUS-003 | Users can search using supported customer attributes. |
| AC-CUS-004 | Users can apply and clear supported filters. |
| AC-CUS-005 | Users can open authorized customer details. |
| AC-CUS-006 | Personal information is displayed according to access permissions. |

### 17.2 Customer Registration

| AC ID | Acceptance Criterion |
|---|---|
| AC-CUS-007 | Authorized users can open the customer registration form. |
| AC-CUS-008 | Mandatory fields are validated. |
| AC-CUS-009 | Customer classification is captured. |
| AC-CUS-010 | Potential duplicate customers are identified. |
| AC-CUS-011 | A unique customer code is generated. |
| AC-CUS-012 | Valid customer information is saved successfully. |

### 17.3 Customer Details and Updates

| AC ID | Acceptance Criterion |
|---|---|
| AC-CUS-013 | Authorized users can view customer details. |
| AC-CUS-014 | Related enquiries and opportunities are accessible where permitted. |
| AC-CUS-015 | Authorized users can update permitted customer fields. |
| AC-CUS-016 | Invalid changes are rejected with meaningful messages. |
| AC-CUS-017 | Important updates are recorded in audit history. |
| AC-CUS-018 | Customer status changes do not delete historical records. |

### 17.4 Customer Preferences

| AC ID | Acceptance Criterion |
|---|---|
| AC-CUS-019 | Authorized users can create customer preferences. |
| AC-CUS-020 | Multiple preferences can be maintained for a customer. |
| AC-CUS-021 | Budget and bedroom range validations are enforced. |
| AC-CUS-022 | Users can update or deactivate preferences. |
| AC-CUS-023 | Historical preferences remain accessible according to retention rules. |
| AC-CUS-024 | Inactive preferences are excluded from current matching workflows. |

## 18. Open Design Decisions

| ID | Decision Area | Current Position |
|---|---|---|
| UXD-043 | Customer classification model | Requires business validation |
| UXD-044 | Customer identifier format | To align with database design |
| UXD-045 | Mandatory contact fields | Requires validation |
| UXD-046 | Duplicate detection rules | Pending detailed design |
| UXD-047 | Multiple preference handling | Proposed; requires validation |
| UXD-048 | Customer and Party data model alignment | Requires database reconciliation |
| UXD-049 | Preference history handling | Requires data-model validation |
| UXD-050 | Customer deactivation conditions | Requires business-rule validation |
| UXD-051 | Customer data visibility | Pending permission matrix |

## 19. Design Validation Checklist

| Validation Area | Status |
|---|---|
| Customer list layout | Pending |
| Search and filtering | Pending |
| Customer registration form | Pending |
| Buyer and tenant classification | Pending |
| Contact information validation | Pending |
| Customer details layout | Pending |
| Related business records | Pending |
| Customer update behaviour | Pending |
| Preference management | Pending |
| Duplicate detection | Pending |
| Customer status management | Pending |
| Role-based access | Pending |
| Acceptance criteria | Pending |

## 20. Conclusion

This document defines the proposed screen-level specifications for Customer Management.

It establishes a reusable customer profile and detailed preference structure to support the wider enquiry-to-transaction lifecycle.

The next activity will address Enquiry Management screen specifications, including enquiry capture, source tracking, qualification, assignment and conversion into leads.

---

**End of Document**
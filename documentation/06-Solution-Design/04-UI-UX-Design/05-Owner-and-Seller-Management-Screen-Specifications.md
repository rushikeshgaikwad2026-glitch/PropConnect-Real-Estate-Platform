# Owner and Seller Management Screen Specifications

## Document Control

| Attribute | Details |
|---|---|
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Document ID | PC-SD-014 |
| Document Name | Owner and Seller Management Screen Specifications |
| Version | 1.0 |
| Date | 02 February 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Document Status | Draft – For Design Review |
| Related Documents | PC-RA-003, PC-RA-005, PC-RA-006, PC-RA-007, PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-008, PC-SD-010, PC-SD-011, PC-SD-013 |

---

## 1. Purpose

This document defines the screen-level UI specifications for the Owner and Seller Management module.

The module enables authorized internal users to register, maintain, search and manage property owner information and associate owners with property records.

It defines screen layouts, fields, user interactions, validations, access controls, data relationships and acceptance criteria.

## 2. Business Context

Owner and seller information is an important part of the real estate consultancy lifecycle.

The consultancy needs to maintain information about property owners and their association with properties handled by the business.

The owner record and property record must remain separate business entities.

The relationship between an owner and a property should be maintained through the designated ownership association structure.

This allows the application to support:

- Multiple properties associated with one owner.
- Property-owner association history.
- Owner contact information.
- Owner communication and operational notes.
- Property availability and listing coordination.
- Ownership association changes.

The platform records information supplied to or maintained by the consultancy. It does not certify legal ownership or verify property title.

## 3. Scope

### 3.1 In Scope

- Owner listing and search.
- Owner registration.
- Owner details.
- Owner information updates.
- Owner contact information.
- Owner-property association.
- Property association history.
- Owner status management.
- Owner-related operational notes.

### 3.2 Out of Scope

- Legal ownership verification.
- Title searches.
- Property registration services.
- Legal document preparation.
- Digital contract execution.
- Financial settlements.
- Tax processing.
- Ownership dispute resolution.
- Direct owner self-service portal.

## 4. Screen Inventory

| Screen ID | Screen Name | Purpose |
|---|---|---|
| SCR-016 | Owner List | Search and view owner records |
| SCR-017 | Add Owner | Register a new owner |
| SCR-018 | Owner Details | View owner information and associated properties |
| SCR-019 | Edit Owner | Update owner information |

Property association actions will be accessible through the owner details and property details screens, subject to permissions.

## 5. User Roles and Access

| User Role | Proposed Access |
|---|---|
| Business Owner / Sponsor | View authorized owner information |
| Sales Manager | View owner information and associated properties |
| Real Estate Agent | View authorized owner information relevant to assigned work |
| Operations Coordinator | Create, view and update owner records |
| System Administrator | Administrative access subject to configured permissions |

Access to personal and contact information must follow role-based and record-level security rules.

## 6. Owner List Screen – SCR-016

### 6.1 Purpose

The Owner List screen provides a centralized view of owner records maintained in PropConnect.

Users should be able to locate owners using search, filters and sorting.

### 6.2 Proposed Screen Layout

```text
+---------------------------------------------------------+
| Owners                                          [+ Add Owner] |
| Manage property owner records                                  |
+---------------------------------------------------------+
| Search owner...            [Status] [Owner Type] [Location]    |
| [Property Association]                       [Clear Filters]   |
+---------------------------------------------------------+
| Owner Code | Owner Name | Contact | Properties | Status       |
|---------------------------------------------------------|
| OWN-0001   | Example    | ******  | 2          | Active        |
| OWN-0002   | Example    | ******  | 1          | Active        |
| OWN-0003   | Example    | ******  | 0          | Inactive      |
+---------------------------------------------------------+
|                         Pagination                            |
+---------------------------------------------------------+
```

The displayed records are illustrative examples only.

### 6.3 Screen Elements

| Element ID | Element | Description |
|---|---|---|
| OLS-001 | Page Header | Display screen title and description |
| OLS-002 | Add Owner Button | Open owner registration |
| OLS-003 | Search Field | Search supported owner attributes |
| OLS-004 | Owner Status Filter | Filter by owner status |
| OLS-005 | Owner Type Filter | Filter by owner category |
| OLS-006 | Location Filter | Filter by relevant location |
| OLS-007 | Property Association Filter | Identify owners with or without associated properties |
| OLS-008 | Owner Table | Display owner records |
| OLS-009 | Pagination | Navigate result pages |
| OLS-010 | Row Actions | View and edit authorized records |

### 6.4 Proposed Table Columns

| Column | Description |
|---|---|
| Owner Code | Unique owner reference |
| Owner Name | Display name |
| Owner Type | Individual or configured organization category |
| Contact Number | Masked contact information where appropriate |
| Email Address | Authorized email information |
| Associated Properties | Number of associated property records |
| Status | Current owner status |
| Updated Date | Last record update |
| Actions | View and edit options |

### 6.5 Search Behaviour

Search should support:

- Owner code.
- Owner name.
- Authorized contact number.
- Authorized email address.
- Associated property reference where applicable.

Search results must respect data access permissions.

### 6.6 Filter Behaviour

| Filter | Proposed Values |
|---|---|
| Owner Status | Active, Inactive |
| Owner Type | Individual, Organization, Other configured types |
| Property Association | Has Associated Property, No Associated Property |
| Location | Configured locality or city values |

### 6.7 User Interactions

| User Action | Expected Behaviour |
|---|---|
| Select Add Owner | Open SCR-017 |
| Enter search term | Display matching owners |
| Apply filter | Refresh owner list |
| Clear filters | Restore default list view |
| Select owner row | Open SCR-018 |
| Select Edit | Open SCR-019 where authorized |

## 7. Add Owner Screen – SCR-017

### 7.1 Purpose

The Add Owner screen enables authorized users to create an owner record.

Owner information should be captured once and reused across relevant property associations.

### 7.2 Form Structure

The form should be divided into:

1. Owner Classification.
2. Basic Information.
3. Contact Information.
4. Address Information.
5. Communication Preferences.
6. Additional Information.
7. Property Association, where initiated from a property workflow.

### 7.3 Owner Classification

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| OWF-001 | Owner Type | Dropdown | Yes | Individual or configured organization type |
| OWF-002 | Owner Status | Dropdown | Yes | Active or inactive |
| OWF-003 | Owner Code | System Generated | Yes | Unique business reference |

### 7.4 Basic Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| OWF-004 | First Name | Text | Conditional | Individual owner first name |
| OWF-005 | Middle Name | Text | No | Middle name |
| OWF-006 | Last Name | Text | Conditional | Individual owner surname |
| OWF-007 | Organization Name | Text | Conditional | Organization name |
| OWF-008 | Display Name | Text / Derived | Yes | Owner display name |

For individual owners, personal name fields should be used.

For organization owners, organization name should be captured instead.

The final classification rules must align with the underlying data model.

### 7.5 Contact Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| OWF-009 | Primary Contact Number | Text | Yes | Primary phone number |
| OWF-010 | Alternate Contact Number | Text | No | Secondary phone number |
| OWF-011 | Email Address | Email | No | Primary email address |
| OWF-012 | Alternate Email | Email | No | Secondary email address |

Contact information should be validated using configured format rules.

Duplicate detection should consider suitable identifying attributes without automatically merging records.

### 7.6 Address Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| OWF-013 | Address Line 1 | Text | No | Address |
| OWF-014 | Address Line 2 | Text | No | Additional address |
| OWF-015 | Locality | Text / Lookup | No | Area |
| OWF-016 | City | Text / Lookup | No | City |
| OWF-017 | State | Text / Lookup | No | State |
| OWF-018 | Postal Code | Text | No | Postal or PIN code |

### 7.7 Communication Preferences

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| OWF-019 | Preferred Contact Method | Dropdown | No | Phone, email or other supported channel |
| OWF-020 | Preferred Contact Time | Text / Dropdown | No | Preferred communication time |
| OWF-021 | Communication Notes | Text Area | No | Relevant communication instructions |

Communication preferences must not be treated as permission to send communications through integrations that have not been configured.

### 7.8 Additional Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| OWF-022 | Internal Notes | Text Area | No | Operational notes |
| OWF-023 | Source | Dropdown | No | How the owner information was obtained |

Sensitive personal information that is not required for consultancy operations should not be collected.

### 7.9 Form Actions

- Save.
- Cancel.
- Reset, where appropriate.
- Save and View.

### 7.10 Validation Rules

- Owner type is required.
- Owner status is required.
- Individual owners must have the required personal name fields.
- Organization owners must have an organization name.
- Primary contact number must follow configured validation rules.
- Email addresses must have valid formats when supplied.
- Owner code must be unique.
- Duplicate warnings should be presented when potential matches are identified.
- Invalid records must not be saved.
- Users must receive meaningful field-level validation messages.

## 8. Owner Details Screen – SCR-018

### 8.1 Purpose

The Owner Details screen provides a consolidated view of owner information and associated property records.

### 8.2 Proposed Screen Layout

```text
+---------------------------------------------------------------+
| Owners > Owner Details                                         |
+---------------------------------------------------------------+
| Owner Name                              [Edit Owner]           |
| Owner Code | Owner Type | Status                              |
+---------------------------------------------------------------+
| Contact Information       | Address Information               |
| Communication Preferences | Additional Information            |
+---------------------------------------------------------------+
| Associated Properties                           [+ Associate]  |
|---------------------------------------------------------------|
| Property Code | Property Title | Association | Status         |
+---------------------------------------------------------------+
| Ownership Association History                                 |
+---------------------------------------------------------------+
| Owner Activity History                                         |
+---------------------------------------------------------------+
```

### 8.3 Information Sections

| Section | Information |
|---|---|
| Owner Summary | Owner code, name, type and status |
| Contact Information | Contact number and email |
| Address | Owner correspondence address |
| Communication Preferences | Preferred contact method |
| Associated Properties | Linked property records |
| Association History | Historical owner-property associations |
| Activity History | Important owner-related updates |

### 8.4 Associated Properties

The associated property section should display:

- Property code.
- Property title.
- Location.
- Transaction type.
- Property status.
- Association start date, where maintained.
- Association end date, where maintained.
- Current association indicator.

Selecting a property should open the relevant property details screen, subject to access permissions.

### 8.5 Screen Actions

- Edit Owner.
- Associate Property.
- View Property.
- View Association History.
- Change Owner Status, where authorized.

## 9. Edit Owner Screen – SCR-019

### 9.1 Purpose

The Edit Owner screen allows authorized users to update existing owner information.

### 9.2 Editable Information

Depending on permissions and business rules:

- Owner name.
- Owner classification.
- Contact information.
- Address information.
- Communication preferences.
- Internal notes.
- Owner status.

### 9.3 Update Behaviour

1. User opens an owner record.
2. User selects Edit Owner.
3. System retrieves the current information.
4. User updates permitted fields.
5. System validates changes.
6. User saves changes.
7. System updates the owner record.
8. System records the update in audit history.
9. Updated information is displayed.

### 9.4 Update Controls

- Owner code must remain immutable.
- Existing property associations must not be removed merely because owner contact information changes.
- Changes to owner classification must follow defined data validation rules.
- Deactivation must consider active property associations and business dependencies.
- Historical association records must be preserved according to the data retention strategy.

## 10. Owner-Property Association Management

### 10.1 Purpose

The association mechanism links an owner record to a property record without merging the two entities.

### 10.2 Proposed Association Attributes

| Attribute | Description |
|---|---|
| Association ID | Unique association reference |
| Owner ID | Associated owner |
| Property ID | Associated property |
| Association Type | Configured relationship classification |
| Start Date | Association effective date |
| End Date | Association end date, where applicable |
| Is Current | Indicates current association |
| Notes | Operational association notes |

The final attributes must be reconciled with the logical and physical data models.

### 10.3 Association Workflow

1. User opens an owner or property record.
2. User selects Associate Property or Associate Owner.
3. System displays an authorized record lookup.
4. User selects the relevant record.
5. System checks for an existing association.
6. User enters applicable association information.
7. System validates the association.
8. User confirms the action.
9. System creates the association.
10. The association appears on the relevant details screens.

### 10.4 Association Rules

- An association must reference valid owner and property records.
- Duplicate active associations should be prevented.
- Historical associations should be retained.
- Ending an association must not delete either underlying record.
- Association changes must be auditable.
- Any restrictions on concurrent ownership associations must be validated against the business model.

The application must not interpret a recorded association as independent proof of legal title.

## 11. Owner Status Management

### 11.1 Proposed Status Values

| Status | Description |
|---|---|
| Active | Owner record is available for operational use |
| Inactive | Owner record is not currently active |

### 11.2 Status Behaviour

- Inactive owners should not automatically appear in new owner-selection workflows.
- Historical property associations must remain accessible according to permissions.
- Reactivation should be permitted to authorized users.
- Deactivation should not automatically deactivate associated properties.
- The system should warn users if an owner has active operational dependencies.

## 12. Duplicate Detection

The system should support potential duplicate identification using suitable attributes.

Possible matching attributes:

- Owner name.
- Primary contact number.
- Email address.
- Organization name.

Duplicate detection should:

- Identify potential matches during owner creation.
- Present relevant match information to authorized users.
- Allow the user to review existing records.
- Avoid automatic record merging.
- Preserve existing property associations and activity history.

Final matching rules and thresholds require business validation.

## 13. Data Relationships

| Entity | Relationship Purpose |
|---|---|
| Owner | Main owner record |
| OwnerProperty | Owner-property association |
| Property | Associated property record |
| PropertyImage | Indirect association through property |
| AuditEvent | Owner-related audit history |
| DocumentReference | Relevant document metadata, where supported |

The module should use the established relationship strategy in the reconciled database design.

## 14. Audit and Activity History

Important owner-related events should be traceable.

Examples:

- Owner created.
- Owner details updated.
- Contact information updated.
- Owner status changed.
- Property associated.
- Property association ended.
- Duplicate warning reviewed.

Audit information should include relevant user, event, timestamp and record references where supported.

## 15. Security and Privacy Considerations

- Owner contact details must be visible only to authorized users.
- Sensitive information should not be exposed in unnecessary list columns.
- Contact information should be masked where appropriate.
- Record-level access must be enforced by the backend.
- Unauthorized updates must be prevented.
- Personal information should be collected only where required for legitimate business operations.
- Data retention and deletion must follow approved governance rules.

## 16. Screen-to-Requirement Traceability

| Screen | Business Capability | Related Use Case |
|---|---|---|
| SCR-016 | Owner Management | UC-005 |
| SCR-017 | Owner Registration | UC-005 |
| SCR-018 | Owner Details and Property Associations | UC-005 |
| SCR-019 | Owner Updates | UC-005 |

Detailed mapping to individual functional requirements, business rules, stories and acceptance criteria will be completed during consolidated UI traceability.

## 17. Screen-Level Acceptance Criteria

### 17.1 Owner List

| AC ID | Acceptance Criterion |
|---|---|
| AC-OW-001 | Authorized users can access the owner list. |
| AC-OW-002 | The list displays defined owner information. |
| AC-OW-003 | Users can search using supported owner attributes. |
| AC-OW-004 | Users can apply and clear filters. |
| AC-OW-005 | Users can open authorized owner details. |
| AC-OW-006 | Contact information is displayed according to access rules. |

### 17.2 Owner Registration

| AC ID | Acceptance Criterion |
|---|---|
| AC-OW-007 | Authorized users can open the owner registration form. |
| AC-OW-008 | Required fields are validated. |
| AC-OW-009 | Individual and organization owner information follows classification rules. |
| AC-OW-010 | Potential duplicate records are identified for review. |
| AC-OW-011 | Unique owner identifiers are generated. |
| AC-OW-012 | Valid owner information is saved successfully. |

### 17.3 Owner Details and Updates

| AC ID | Acceptance Criterion |
|---|---|
| AC-OW-013 | Authorized users can view owner details. |
| AC-OW-014 | Associated properties are displayed where accessible. |
| AC-OW-015 | Historical associations remain available according to permissions. |
| AC-OW-016 | Authorized users can update permitted owner fields. |
| AC-OW-017 | Invalid updates are rejected with meaningful messages. |
| AC-OW-018 | Important owner changes are recorded in audit history. |

### 17.4 Owner-Property Association

| AC ID | Acceptance Criterion |
|---|---|
| AC-OW-019 | Authorized users can associate a valid owner with a property. |
| AC-OW-020 | Duplicate active associations are prevented. |
| AC-OW-021 | Association details are available from the relevant records. |
| AC-OW-022 | Historical associations are preserved. |
| AC-OW-023 | Ending an association does not delete the owner or property record. |
| AC-OW-024 | Unauthorized users cannot create or change associations. |

## 18. Open Design Decisions

| ID | Decision Area | Current Position |
|---|---|---|
| UXD-035 | Owner classification | Requires final business validation |
| UXD-036 | Owner identifier format | To align with database design |
| UXD-037 | Mandatory contact fields | Requires validation |
| UXD-038 | Duplicate detection logic | Pending detailed design |
| UXD-039 | Multiple ownership association rules | Requires business validation |
| UXD-040 | Ownership association history | Requires data-model reconciliation |
| UXD-041 | Owner deactivation conditions | Requires business-rule validation |
| UXD-042 | Contact information masking | Pending security design |

## 19. Design Validation Checklist

| Validation Area | Status |
|---|---|
| Owner list layout | Pending |
| Search and filtering | Pending |
| Owner registration form | Pending |
| Owner classification | Pending |
| Contact information validation | Pending |
| Duplicate detection | Pending |
| Owner details layout | Pending |
| Owner update behaviour | Pending |
| Property association workflow | Pending |
| Association history | Pending |
| Status management | Pending |
| Role-based access | Pending |
| Acceptance criteria | Pending |

## 20. Conclusion

This document defines the proposed screen-level specifications for Owner and Seller Management.

It establishes a structured approach to owner registration, information management and property association while preserving the distinction between owner records and property records.

The next activity will address Custosmer Management, covering buyer and tenant information, customer preferences and the customer lifecycle.

---

**End of Document**
# Property Management Screen Specifications

## Document Control

| Attribute | Details |
|---|---|
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Document ID | PC-SD-013 |
| Document Name | Property Management Screen Specifications |
| Version | 1.0 |
| Date | 01 February 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Document Status | Draft – For Design Review |
| Related Documents | PC-RA-003, PC-RA-005, PC-RA-006, PC-RA-007, PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-008, PC-SD-010, PC-SD-011, PC-SD-012 |

---

## 1. Purpose

This document defines the screen-level UI specifications for the PropConnect Property Management module.

The module provides internal users with the ability to register, maintain, search, view and manage residential property information handled by the consultancy.

It establishes the screen structure, fields, user interactions, validations, navigation behaviour, access considerations and acceptance criteria for property-related activities.

## 2. Business Context

Property information is a core business data domain in PropConnect.

Property records support several connected business activities:

- Property owner association.
- Customer property matching.
- Enquiry and lead processing.
- Opportunity management.
- Site visit scheduling.
- Negotiation tracking.
- Transaction coordination.
- Management reporting.

The module must maintain a consistent property record that can be referenced across these processes.

## 3. Scope

### 3.1 In Scope

- Property listing and search.
- Property registration.
- Property details.
- Property information updates.
- Property image management.
- Property status management.
- Owner association.
- Property classification.
- Property availability information.
- Property-related history and references.

### 3.2 Out of Scope

- Automated property valuation.
- AI-based recommendations.
- Property ownership title verification.
- Legal verification or certification.
- Property inspection certification.
- Construction management.
- Property maintenance management.
- Rental payment collection.
- External marketplace publishing and synchronization.

## 4. Screen Inventory

| Screen ID | Screen Name | Purpose |
|---|---|---|
| SCR-011 | Property List | Search, filter and view property records |
| SCR-012 | Add Property | Register a new property |
| SCR-013 | Property Details | View complete property information |
| SCR-014 | Edit Property | Update an existing property record |
| SCR-015 | Property Image Management | Add, view and manage property images |

## 5. User Roles and Access

| User Role | Proposed Access |
|---|---|
| Business Owner / Sponsor | View authorized property information |
| Sales Manager | View property information and monitor property availability |
| Real Estate Agent | View authorized properties and use them in customer-related workflows |
| Operations Coordinator | Create, view and update property records |
| System Administrator | Administrative access subject to configured permissions |

Access must be enforced through backend authorization and not solely through frontend visibility.

## 6. Property List Screen – SCR-011

### 6.1 Purpose

The Property List screen provides a centralized view of property records available in PropConnect.

Users should be able to locate properties quickly using search, filtering and sorting.

### 6.2 Proposed Screen Layout

```text
+---------------------------------------------------------------+
| Properties                                  [+ Add Property]  |
| Manage residential property records                           |
+---------------------------------------------------------------+
| Search properties...       [Status] [Type] [Transaction Type] |
| [Location] [Price Range] [Clear Filters]                       |
+---------------------------------------------------------------+
| Property Code | Title | Location | Type | Price | Status      |
|---------------------------------------------------------------|
| PROP-0001     | Flat  | Kharadi  | Flat | ...   | Available   |
| PROP-0002     | House | Viman... | House| ...   | Under Offer |
| PROP-0003     | Flat  | Wagholi  | Flat | ...   | Inactive    |
+---------------------------------------------------------------+
|                         Pagination                            |
+---------------------------------------------------------------+
```

Illustrative records above are examples of display structure, not actual business records.

### 6.3 Screen Elements

| Element ID | Element | Description |
|---|---|---|
| PLS-001 | Page Header | Display title and description |
| PLS-002 | Add Property Button | Open property creation screen |
| PLS-003 | Search Field | Search using supported property attributes |
| PLS-004 | Status Filter | Filter by property status |
| PLS-005 | Property Type Filter | Filter by property classification |
| PLS-006 | Transaction Type Filter | Filter sale or rental properties |
| PLS-007 | Location Filter | Filter by property location |
| PLS-008 | Price Range Filter | Filter by configured price criteria |
| PLS-009 | Property Table | Display matching records |
| PLS-010 | Pagination | Navigate result pages |
| PLS-011 | Row Actions | Open or edit an authorized property |

### 6.4 Proposed Table Columns

| Column | Description |
|---|---|
| Property Code | Unique business reference |
| Property Title | Property display name |
| Property Type | Flat, apartment, house or other supported type |
| Transaction Type | Sale or rental |
| Location | Area, locality and city |
| Price / Rent | Relevant asking amount |
| Bedrooms | Bedroom count where applicable |
| Status | Current property status |
| Owner | Associated owner reference where authorized |
| Updated Date | Last record update |
| Actions | View and permitted update actions |

### 6.5 Search Behaviour

The screen should support searching by:

- Property code.
- Property title.
- Locality or area.
- Property type.
- Relevant owner information, subject to access permissions.

Search results should respect user access rights.

### 6.6 Filter Behaviour

Proposed filters include:

| Filter | Options / Behaviour |
|---|---|
| Property Status | Available, Reserved, Under Offer, Sold, Rented, Inactive, Withdrawn |
| Property Type | Apartment, Flat, Independent House, Villa, Row House, Other |
| Transaction Type | Sale, Rent |
| Location | Configured location values |
| Price Range | Minimum and maximum amount |
| Bedrooms | Applicable bedroom counts |

The final allowed values must be aligned with the business rules catalogue and physical data design.

### 6.7 User Interactions

| Action | Expected Result |
|---|---|
| Select Add Property | Open SCR-012 |
| Enter search term | Display matching records |
| Apply filters | Refresh the property list |
| Clear filters | Restore default list view |
| Select property row | Open SCR-013 |
| Select Edit | Open SCR-014 where authorized |
| Change page | Display the selected result page |

### 6.8 Empty and Error States

- No property records: display a clear empty state.
- No search results: display a no-matching-records message.
- Data loading: display a loading indicator.
- Data retrieval failure: display an error and retry option where appropriate.
- Access denied: prevent unauthorized record access.

## 7. Add Property Screen – SCR-012

### 7.1 Purpose

The Add Property screen enables authorized users to register a new property record.

The form should capture the information required to support property identification, search, matching and downstream business processes.

### 7.2 Form Structure

The form should be divided into logical sections.

1. Basic Property Information.
2. Property Classification.
3. Location Details.
4. Property Specifications.
5. Pricing and Transaction Details.
6. Owner Association.
7. Availability Information.
8. Property Images.
9. Additional Information.

### 7.3 Basic Property Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| PAF-001 | Property Title | Text | Yes | Display title |
| PAF-002 | Property Description | Text Area | No | Property description |
| PAF-003 | Property Type | Dropdown | Yes | Classification |
| PAF-004 | Transaction Type | Dropdown | Yes | Sale or rent |
| PAF-005 | Property Status | Dropdown | Yes | Initial status |

Property code should be generated using the defined identifier-generation strategy rather than manually entered by ordinary users.

### 7.4 Property Classification

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| PAF-006 | Configuration | Dropdown | No | Studio, 1 BHK, 2 BHK, 3 BHK, etc., where applicable |
| PAF-007 | Bedrooms | Number | Conditional | Bedroom count |
| PAF-008 | Bathrooms | Number | No | Bathroom count |
| PAF-009 | Furnishing Status | Dropdown | No | Furnished, Semi-Furnished, Unfurnished |
| PAF-010 | Property Category | Dropdown | Yes | Residential classification |

### 7.5 Location Details

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| PAF-011 | Address Line | Text | Yes | Property address |
| PAF-012 | Locality | Text / Lookup | Yes | Area or locality |
| PAF-013 | City | Text / Lookup | Yes | City |
| PAF-014 | State | Text / Lookup | Yes | State |
| PAF-015 | Postal Code | Text | No | Postal or PIN code |
| PAF-016 | Landmark | Text | No | Nearby landmark |

### 7.6 Property Specifications

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| PAF-017 | Carpet Area | Decimal | No | Carpet area |
| PAF-018 | Built-up Area | Decimal | No | Built-up area |
| PAF-019 | Area Unit | Dropdown | Conditional | Sq. ft. or other configured unit |
| PAF-020 | Floor Number | Number | No | Applicable floor |
| PAF-021 | Total Floors | Number | No | Total floors |
| PAF-022 | Parking Availability | Dropdown | No | Parking availability |
| PAF-023 | Amenities | Multi-select | No | Available amenities |

### 7.7 Pricing and Transaction Details

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| PAF-024 | Asking Price | Decimal | Conditional | Sale asking price |
| PAF-025 | Monthly Rent | Decimal | Conditional | Rental amount |
| PAF-026 | Security Deposit | Decimal | No | Proposed rental deposit, where applicable |
| PAF-027 | Price Negotiable | Boolean | No | Indicates whether negotiation is possible |
| PAF-028 | Available From | Date | No | Availability date |

Sale and rental fields should be conditionally displayed based on transaction type.

### 7.8 Owner Association

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| PAF-029 | Owner | Record Lookup | Yes | Select an existing owner |
| PAF-030 | Ownership Association Notes | Text Area | No | Relevant operational notes |

The owner must be selected from an existing owner record or registered through the appropriate owner management process.

The property record must not independently replace the owner record.

### 7.9 Additional Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| PAF-031 | Internal Notes | Text Area | No | Internal operational notes |
| PAF-032 | Featured Property | Boolean | No | Internal display classification, if enabled |

### 7.10 Form Actions

| Action | Expected Behaviour |
|---|---|
| Save | Validate and create the property record |
| Cancel | Return to the previous screen |
| Reset | Clear entered values where supported |
| Save and View | Create the record and open its details |

### 7.11 Validation Rules

- Property title is required.
- Property type is required.
- Transaction type is required.
- Location details must satisfy mandatory field rules.
- Owner association is required.
- Sale properties must have a valid asking price.
- Rental properties must have a valid monthly rent.
- Monetary values must not be negative.
- Area values must be valid positive numbers where supplied.
- Bedroom and bathroom counts must be valid non-negative whole numbers.
- Floor number must not exceed total floors where both values are applicable.
- Property code must be unique.
- Invalid field combinations must be rejected.
- The application must preserve valid input where practical after validation failures.

## 8. Property Details Screen – SCR-013

### 8.1 Purpose

The Property Details screen provides a consolidated view of the selected property.

It should support property review and navigation to related business records.

### 8.2 Proposed Screen Layout

```text
+---------------------------------------------------------------+
| Properties > Property Details                                  |
+---------------------------------------------------------------+
| Property Title                         [Edit Property]         |
| Property Code | Status | Transaction Type                      |
+---------------------------------------------------------------+
| Property Images                                                |
+---------------------------------------------------------------+
| Basic Information        | Location Information                |
| Property Classification  | Property Specifications             |
| Pricing Information      | Owner Information                   |
+---------------------------------------------------------------+
| Related Records                                                 |
| Customers | Enquiries | Opportunities | Site Visits             |
+---------------------------------------------------------------+
| Property Activity / History                                     |
+---------------------------------------------------------------+
```

### 8.3 Information Sections

| Section | Information Displayed |
|---|---|
| Property Summary | Title, code and current status |
| Property Images | Uploaded images |
| Basic Information | Type, category and description |
| Location | Address and locality |
| Specifications | Area, configuration and amenities |
| Pricing | Asking price or monthly rent |
| Owner Information | Associated owner |
| Related Records | Authorized linked business records |
| Activity History | Relevant changes and activity |

### 8.4 Related Records

The details screen may provide navigation to:

- Owner details.
- Related enquiries.
- Associated opportunities.
- Matching records.
- Site visits.
- Negotiations.
- Transactions.

Only records that are related and accessible to the current user should be displayed.

### 8.5 Screen Actions

- Edit Property.
- Manage Images.
- View Owner.
- View Related Records.
- View Activity History.
- Change Status, where authorized.

## 9. Edit Property Screen – SCR-014

### 9.1 Purpose

The Edit Property screen enables authorized users to update an existing property record.

### 9.2 Editable Information

Subject to permissions and business rules:

- Property title.
- Description.
- Classification.
- Location details.
- Property specifications.
- Pricing information.
- Owner association.
- Availability.
- Internal notes.
- Status.

### 9.3 Update Behaviour

1. User opens an existing property.
2. User selects Edit Property.
3. System loads current property information.
4. User updates permitted fields.
5. System validates changes.
6. User saves the record.
7. System persists valid changes.
8. System records the update in the audit history.
9. Updated details are displayed.

### 9.4 Update Controls

- Users must not modify immutable system identifiers.
- Changes to owner association must preserve the required relationship history.
- Invalid status transitions must be rejected.
- Changes must respect record-level permissions.
- Concurrent updates should be handled using an appropriate technical strategy.

## 10. Property Image Management – SCR-015

### 10.1 Purpose

This screen allows authorized users to associate property images with a property record.

### 10.2 Image Management Features

- Upload property images.
- Preview uploaded images.
- View image collection.
- Set a primary image where supported.
- Remove an image where authorized.
- Display image upload status.

### 10.3 Image Metadata

| Attribute | Description |
|---|---|
| Image Reference | Unique image identifier |
| Property Reference | Associated property |
| File Name | Original or managed file name |
| File Type | Supported image format |
| File Size | Image file size |
| Upload Date | Date/time of upload |
| Uploaded By | User who uploaded the image |
| Primary Image | Indicates the primary display image |

### 10.4 Upload Validation

- Only configured image formats should be accepted.
- File size must remain within configured limits.
- Unsupported files must be rejected.
- Upload failures must be communicated clearly.
- Images must be associated with the correct property.
- Access to uploaded images must follow application security rules.

The actual file storage mechanism and permitted formats require technical confirmation.

## 11. Property Status Management

### 11.1 Proposed Status Values

| Status | Description |
|---|---|
| Draft | Record is being prepared |
| Available | Property is available for consideration |
| Reserved | Property is temporarily reserved |
| Under Offer | An offer or negotiation is active |
| Sold | Sale transaction has been recorded as completed |
| Rented | Rental transaction has been recorded as completed |
| Inactive | Property is not currently active |
| Withdrawn | Property has been withdrawn from active consideration |

### 11.2 Status Transition Considerations

Status transitions must be governed by business rules.

Examples:

- Draft → Available.
- Available → Reserved.
- Available → Under Offer.
- Under Offer → Sold.
- Under Offer → Rented, where the transaction type supports it.
- Available → Inactive.
- Available → Withdrawn.
- Reserved → Available, where a reservation is released.

The exact lifecycle, authorization and reversal rules must be reconciled with the business rules catalogue.

A property must not automatically be marked Sold or Rented merely because an offer has been recorded.

## 12. Property Data Relationships

The property module interacts with the following data entities:

| Entity | Relationship Purpose |
|---|---|
| Property | Main property record |
| PropertyImage | Property image collection |
| Owner | Associated owner information |
| OwnerProperty | Property-owner association |
| Customer | Related customer context |
| Enquiry | Property-related enquiries |
| Opportunity | Associated business opportunities |
| PropertyMatch | Matching results |
| PropertyShortlist | Shortlisted properties |
| SiteVisit | Property visit records |
| Negotiation | Negotiation context |
| Transaction | Transaction progress |

Relationship handling must follow the approved data model and physical schema after reconciliation.

## 13. Business Rules and Data Integrity

The module should enforce the following controls:

1. Every property must have a unique property identifier.
2. Every property must have a valid classification.
3. Every property must have a valid transaction type.
4. Every property must have an associated owner record.
5. Pricing fields must be consistent with the transaction type.
6. Property status changes must follow authorized lifecycle rules.
7. Property records referenced by active business processes must not be physically deleted without an approved data retention strategy.
8. Property image references must remain linked to the correct property.
9. Property changes must be traceable.
10. Property information must be accessible only to authorized users.

These controls must be mapped to the corresponding BRL identifiers during detailed requirements reconciliation.

## 14. Audit and Activity History

Important property events should be captured.

Examples:

- Property created.
- Property updated.
- Owner association changed.
- Price updated.
- Status changed.
- Image added.
- Image removed.
- Property deactivated.

Audit history should identify the relevant record, event, timestamp and user where supported by the audit design.

## 15. Screen-to-Requirement Traceability

| Screen | Related Business Capability | Related Use Case |
|---|---|---|
| SCR-011 | Property Management | UC-004 |
| SCR-012 | Property Registration | UC-004 |
| SCR-013 | Property Information | UC-004 |
| SCR-014 | Property Updates | UC-004 |
| SCR-015 | Property Images | UC-004 |

Detailed mapping to individual functional requirements, business rules, user stories and acceptance criteria will be completed during the consolidated UI traceability review.

## 16. Screen-Level Acceptance Criteria

### 16.1 Property List

| AC ID | Acceptance Criterion |
|---|---|
| AC-PM-001 | Authorized users can access the property list. |
| AC-PM-002 | The list displays the defined property information. |
| AC-PM-003 | Users can search using supported property attributes. |
| AC-PM-004 | Users can apply and clear available filters. |
| AC-PM-005 | Users can open an authorized property record. |
| AC-PM-006 | Pagination works when the result set exceeds the configured page size. |

### 16.2 Property Registration

| AC ID | Acceptance Criterion |
|---|---|
| AC-PM-007 | Authorized users can open the property registration form. |
| AC-PM-008 | Required fields are validated before saving. |
| AC-PM-009 | Property identifiers are unique. |
| AC-PM-010 | Pricing fields follow transaction type rules. |
| AC-PM-011 | The owner association references a valid owner record. |
| AC-PM-012 | Valid property information is saved successfully. |
| AC-PM-013 | The created property can be opened from the property list. |

### 16.3 Property Details and Updates

| AC ID | Acceptance Criterion |
|---|---|
| AC-PM-014 | Authorized users can view property information. |
| AC-PM-015 | Related business records are displayed where applicable and authorized. |
| AC-PM-016 | Authorized users can update permitted property information. |
| AC-PM-017 | Invalid changes are rejected with meaningful validation messages. |
| AC-PM-018 | Important updates are captured in audit history. |
| AC-PM-019 | Unauthorized users cannot modify restricted information. |

### 16.4 Property Images

| AC ID | Acceptance Criterion |
|---|---|
| AC-PM-020 | Authorized users can upload supported image files. |
| AC-PM-021 | Unsupported or oversized files are rejected. |
| AC-PM-022 | Uploaded images are associated with the correct property. |
| AC-PM-023 | Authorized users can view and manage uploaded images. |
| AC-PM-024 | Image upload failures are communicated clearly. |

## 17. Open Design Decisions

| ID | Decision Area | Current Position |
|---|---|---|
| UXD-026 | Property identifier format | To be aligned with database strategy |
| UXD-027 | Property type values | To be reconciled with business rules |
| UXD-028 | Property status lifecycle | Requires detailed validation |
| UXD-029 | Mandatory property specifications | Requires business validation |
| UXD-030 | Owner association rules | Requires relationship reconciliation |
| UXD-031 | Image storage | Pending technical design |
| UXD-032 | Image size and format limits | Pending technical configuration |
| UXD-033 | Property deletion policy | Requires retention and audit decision |
| UXD-034 | Property list default filters | Pending usability review |

## 18. Design Validation Checklist

| Validation Area | Status |
|---|---|
| Property list layout | Pending |
| Search and filtering | Pending |
| Property registration form | Pending |
| Field validation | Pending |
| Property details layout | Pending |
| Edit behaviour | Pending |
| Image management | Pending |
| Status lifecycle | Pending |
| Owner association | Pending |
| Related record navigation | Pending |
| Role-based access | Pending |
| Acceptance criteria | Pending |

## 19. Conclusion

This document defines the proposed screen-level specifications for the Property Management module.

It establishes the interface requirements for property registration, search, viewing, updating, image management and related business record navigation.

The next design activity will address Owner and Seller Management, ensuring that property ownership information is maintained separately and linked correctly to property records.

---

**End of Document**
# Property Search and Matching Screen Specifications

## Document Control

| Attribute | Details |
|---|---|
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Document ID | PC-SD-020 |
| Document Name | Property Search and Matching Screen Specifications |
| Version | 1.0 |
| Date | 08 February 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Document Status | Draft – For Design Review |
| Related Documents | PC-RA-003, PC-RA-004, PC-RA-005, PC-RA-006, PC-RA-007, PC-SD-002, PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-008, PC-SD-010, PC-SD-011, PC-SD-015, PC-SD-016, PC-SD-017, PC-SD-019 |

---

## 1. Purpose

This document defines the screen-level UI specifications for Property Search and Matching within PropConnect.

The module enables authorized users to search available properties using defined criteria, compare property information with customer preferences, review matching results and maintain customer-specific property shortlists.

It provides an agent-assisted mechanism for identifying potentially suitable properties without introducing unvalidated automated recommendations.

## 2. Business Context

Real estate agents need to identify properties that correspond to a buyer's or tenant's requirements.

Customer preferences may include:

- Preferred location.
- Property type.
- Budget range.
- Number of bedrooms.
- Property size.
- Furnishing preference.
- Sale or rental requirement.
- Other relevant property characteristics.

Property Search and Matching provides a structured way to compare these requirements with available property information.

The system should help agents narrow down property options and record which properties have been shortlisted or presented to customers.

A matching result indicates that a property satisfies selected search criteria. It does not guarantee customer suitability, property quality, legal validity or availability at the time of an eventual transaction.

## 3. Scope

### 3.1 In Scope

- Search available properties.
- Search using customer preferences.
- Search using manually entered criteria.
- Filter properties by defined attributes.
- Review property details.
- Display matching results.
- Compare shortlisted properties.
- Add and remove properties from a customer shortlist.
- Record shortlist notes.
- Track shortlist status.
- Navigate to related customer and property records.
- Maintain traceability between search criteria and results.

### 3.2 Out of Scope

- AI-based recommendations.
- Predictive customer preference modelling.
- Automated property valuation.
- Property investment advice.
- Legal or title verification.
- Automated property inspection.
- External marketplace integrations.
- Real-time third-party listing synchronization.
- Guaranteed property availability.
- Automated customer communication campaigns.

## 4. Screen Inventory

| Screen ID | Screen Name | Purpose |
|---|---|---|
| SCR-055 | Property Search Workspace | Search properties using defined criteria |
| SCR-056 | Advanced Property Search | Apply detailed search filters |
| SCR-057 | Customer-Based Property Search | Search using customer preferences |
| SCR-058 | Property Search Results | Display matching properties |
| SCR-059 | Property Match Details | Review why a property matches selected criteria |
| SCR-060 | Property Comparison | Compare selected property records |
| SCR-061 | Customer Property Shortlist | Review properties shortlisted for a customer |
| SCR-062 | Add Property to Shortlist | Add a property to a customer's shortlist |
| SCR-063 | Shortlist Details | Review and update shortlist information |

## 5. User Roles and Access

| User Role | Proposed Access |
|---|---|
| Business Owner / Sponsor | View authorized search and shortlist information |
| Sales Manager | Review property search activity and authorized shortlists |
| Real Estate Agent | Search properties, review matches and manage permitted shortlists |
| Operations Coordinator | View and coordinate permitted property search activities |
| System Administrator | Manage relevant system configuration |

Agents should only access customer information and shortlists within their authorized data scope.

## 6. Property Search Workspace – SCR-055

### 6.1 Purpose

Provides a central workspace for searching properties independently or through a customer's recorded preferences.

### 6.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Property Search                                                  |
| Find properties matching customer requirements                   |
+----------------------------------------------------------------+
| [Search by Customer] [Manual Search] [Saved Criteria]           |
+----------------------------------------------------------------+
| Location | Property Type | Transaction Type | Budget             |
| Bedrooms | Furnishing | Property Status                         |
+----------------------------------------------------------------+
| [Search Properties] [Reset Filters]                              |
+----------------------------------------------------------------+
| Recent Searches                                                  |
+----------------------------------------------------------------+
| Customer Shortlists                                              |
+----------------------------------------------------------------+
```

### 6.3 Screen Elements

| Element ID | Element | Description |
|---|---|---|
| PSW-001 | Page Header | Display search workspace title |
| PSW-002 | Customer Search | Select an existing customer |
| PSW-003 | Manual Search | Enter independent search criteria |
| PSW-004 | Saved Criteria | Access previously saved search criteria, where supported |
| PSW-005 | Location Filter | Select preferred property location |
| PSW-006 | Property Type Filter | Select property type |
| PSW-007 | Transaction Type Filter | Sale or rental |
| PSW-008 | Budget Filter | Enter minimum and maximum budget |
| PSW-009 | Bedroom Filter | Select required bedroom count |
| PSW-010 | Furnishing Filter | Select furnishing preference |
| PSW-011 | Property Status Filter | Filter eligible property records |
| PSW-012 | Search Button | Execute search |
| PSW-013 | Reset Button | Clear entered criteria |
| PSW-014 | Recent Searches | Display recent searches, where supported |
| PSW-015 | Customer Shortlists | Navigate to saved shortlist records |

### 6.4 Search Modes

**Manual Search**

Allows the user to enter search criteria without selecting a customer.

**Customer-Based Search**

Loads relevant customer preferences and allows an authorized user to review or refine the criteria before executing the search.

**Saved Criteria**

Allows access to previously saved criteria where the save and retrieval functionality is supported by the approved data model.

## 7. Advanced Property Search – SCR-056

### 7.1 Purpose

Provides detailed search filters to narrow down property results.

### 7.2 Search Criteria

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| PSS-001 | Transaction Type | Dropdown | No | Sale or rental |
| PSS-002 | Property Type | Multi-select | No | Apartment, flat, villa, independent house or configured type |
| PSS-003 | City | Text / Lookup | No | Property city |
| PSS-004 | Locality | Text / Lookup | No | Preferred locality |
| PSS-005 | Minimum Budget | Numeric | No | Lower budget limit |
| PSS-006 | Maximum Budget | Numeric | No | Upper budget limit |
| PSS-007 | Minimum Bedrooms | Numeric | No | Minimum bedroom count |
| PSS-008 | Maximum Bedrooms | Numeric | No | Maximum bedroom count |
| PSS-009 | Minimum Area | Numeric | No | Lower property area limit |
| PSS-010 | Maximum Area | Numeric | No | Upper property area limit |
| PSS-011 | Furnishing Status | Dropdown | No | Furnishing preference |
| PSS-012 | Property Status | Multi-select | No | Eligible property statuses |
| PSS-013 | Availability | Dropdown | No | Configured availability preference |
| PSS-014 | Additional Features | Multi-select | No | Configured property features |

### 7.3 Proposed Property Types

- Apartment.
- Flat.
- Villa.
- Independent House.
- Other configured residential property types.

### 7.4 Proposed Furnishing Values

- Furnished.
- Semi-Furnished.
- Unfurnished.
- Not Specified.

### 7.5 Search Validation

- Minimum budget must not exceed maximum budget.
- Minimum area must not exceed maximum area.
- Minimum bedroom count must not exceed maximum bedroom count.
- Numeric fields must contain valid non-negative values.
- Selected filter values must be valid configured options.
- Search criteria must not expose unauthorized customer information.
- Empty criteria searches should follow the agreed search policy.

## 8. Customer-Based Property Search – SCR-057

### 8.1 Purpose

Allows agents to search properties using preferences recorded in the selected customer profile.

### 8.2 Workflow

1. User opens Property Search.
2. User selects Customer-Based Search.
3. System displays a customer lookup.
4. User selects a buyer or tenant.
5. System retrieves the customer's recorded preferences.
6. System displays available search criteria.
7. User reviews and adjusts the criteria where permitted.
8. User selects Search Properties.
9. System retrieves matching property records.
10. Search results are displayed.

### 8.3 Customer Preference Information

| Field | Source |
|---|---|
| Customer Name | Customer |
| Customer Type | Customer |
| Transaction Requirement | Customer Preference |
| Preferred Locations | Customer Preference |
| Property Types | Customer Preference |
| Minimum Budget | Customer Preference |
| Maximum Budget | Customer Preference |
| Bedroom Requirements | Customer Preference |
| Furnishing Preference | Customer Preference |
| Area Preference | Customer Preference, where captured |

### 8.4 Behaviour

- Existing customer preferences should be displayed without silently changing the customer profile.
- Search-specific adjustments should not automatically overwrite saved customer preferences.
- The user should be able to navigate to the customer profile.
- Where multiple preference records exist, the user should be able to select the applicable preference set.
- Missing preference information should be clearly indicated.
- Search results should identify the criteria used.

## 9. Property Search Results – SCR-058

### 9.1 Purpose

Displays property records that satisfy the selected search criteria.

### 9.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Search Results                                  [Modify Search] |
| Customer: Example Customer                                      |
| Criteria: Location, Budget, Property Type                        |
+----------------------------------------------------------------+
| Results: [Count]                 [Grid View] [List View]         |
+----------------------------------------------------------------+
| +------------------+  +------------------+                       |
| | Property Image  |  | Property Image  |                       |
| | Property Name   |  | Property Name   |                       |
| | Location        |  | Location        |                       |
| | Price           |  | Price           |                       |
| | Bedrooms        |  | Bedrooms        |                       |
| | [View Details]  |  | [View Details]  |                       |
| | [Shortlist]     |  | [Shortlist]     |                       |
| +------------------+  +------------------+                       |
+----------------------------------------------------------------+
|                         Pagination                             |
+----------------------------------------------------------------+
```

### 9.3 Result Display Elements

| Element ID | Element | Description |
|---|---|---|
| PRS-001 | Result Count | Number of matching records |
| PRS-002 | Search Summary | Display active search criteria |
| PRS-003 | Modify Search | Return to criteria form |
| PRS-004 | Grid View | Display property cards |
| PRS-005 | List View | Display tabular results |
| PRS-006 | Property Image | Display available property image |
| PRS-007 | Property Name | Display property title or reference |
| PRS-008 | Location | Display property location |
| PRS-009 | Price | Display sale price or rental amount |
| PRS-010 | Property Attributes | Display selected property characteristics |
| PRS-011 | View Details | Navigate to property details |
| PRS-012 | Add to Shortlist | Initiate shortlist action |
| PRS-013 | Pagination | Navigate result pages |

### 9.4 Result Information

Each result should display relevant information:

- Property reference.
- Property type.
- Location.
- Transaction type.
- Price or rental amount.
- Bedroom count.
- Property area, where available.
- Furnishing status.
- Property status.
- Main property image, where available.

### 9.5 Search Matching Behaviour

The initial release should use deterministic filtering based on configured property attributes.

For example:

- Location matches selected locality or configured location criteria.
- Property type matches selected type.
- Transaction type matches sale or rental requirement.
- Price falls within the selected range.
- Bedroom count satisfies the selected requirement.
- Property status is eligible for display.

The system must distinguish exact filter matches from records where an attribute is unavailable or not specified.

A missing property attribute must not automatically be treated as a confirmed match.

### 9.6 Sorting

Proposed sorting options:

- Price: Low to High.
- Price: High to Low.
- Recently Updated.
- Location.
- Property Type.

Default sorting requires validation.

## 10. Property Match Details – SCR-059

### 10.1 Purpose

Provides a detailed explanation of how a selected property compares with the search criteria.

### 10.2 Proposed Screen Sections

| Section | Description |
|---|---|
| Property Summary | Property name, reference and image |
| Customer Requirement | Selected customer preference or search criteria |
| Matching Attributes | Attributes satisfying selected criteria |
| Non-Matching Attributes | Attributes outside selected criteria |
| Missing Information | Attributes not available in the property record |
| Property Availability | Current recorded property status |
| Actions | View Property, Add to Shortlist |

### 10.3 Match Explanation

The screen should display understandable comparisons rather than presenting an unexplained suitability score.

Example:

| Search Criterion | Customer Requirement | Property Information | Result |
|---|---|---|---|
| Location | Kharadi | Kharadi | Match |
| Transaction Type | Sale | Sale | Match |
| Budget | Within configured range | Within range | Match |
| Bedrooms | 2 or more | 2 | Match |
| Furnishing | Furnished | Semi-Furnished | Does Not Match |
| Property Area | Required | Not Recorded | Unknown |

The example is illustrative.

### 10.4 Important Behaviour

- Matching results should be based on recorded data.
- The screen must not claim that a property is suitable solely because it satisfies selected filters.
- Missing information should be displayed transparently.
- Agents should make the final decision about presenting a property to a customer.
- Property availability should reflect the latest recorded system status and should not be represented as independently verified.

## 11. Property Comparison – SCR-060

### 11.1 Purpose

Allows users to compare multiple selected property records.

### 11.2 Comparison Layout

| Attribute | Property A | Property B | Property C |
|---|---|---|---|
| Property Reference | Reference | Reference | Reference |
| Property Type | Type | Type | Type |
| Location | Location | Location | Location |
| Transaction Type | Sale/Rent | Sale/Rent | Sale/Rent |
| Price | Amount | Amount | Amount |
| Bedrooms | Count | Count | Count |
| Bathrooms | Count | Count | Count |
| Area | Value | Value | Value |
| Furnishing | Status | Status | Status |
| Property Status | Status | Status | Status |

### 11.3 Comparison Rules

- Users may select multiple properties for comparison.
- The initial interface should limit the comparison to a manageable number of records; the exact limit requires validation.
- Attributes must use consistent units.
- Missing values must display as Not Available.
- Sale prices and rental amounts must not be compared as if they were the same transaction type.
- Comparison must not change property records.
- Users should be able to navigate to each property details page.

## 12. Customer Property Shortlist – SCR-061

### 12.1 Purpose

Provides a consolidated view of properties shortlisted for a customer.

### 12.2 Proposed Screen Layout

```text
+-----------------------------------------------------------+
| Customer Shortlist                                              |
| Customer: Example Customer                                      |
+-----------------------------------------------------------+
| [Add Property] [Search] [Status Filter]                          |
+-----------------------------------------------------------+
| Property | Location | Price | Date Added | Status | Action       |
|-----------------------------------------------------------|
| Property A | Kharadi | Amount | Date | Proposed | View           |
| Property B | Kharadi | Amount | Date | Interested | View         |
+-----------------------------------------------------------+
| Shortlist Notes                                                 |
+-----------------------------------------------------------+
```

### 12.3 Table Columns

| Column | Description |
|---|---|
| Shortlist Reference | Unique shortlist reference |
| Property Reference | Related property |
| Property Name | Property title |
| Customer | Associated customer |
| Date Added | Shortlist creation date |
| Added By | User who added the property |
| Shortlist Status | Current customer response or shortlist state |
| Notes | Relevant comments |
| Actions | View, update or remove where permitted |

### 12.4 Proposed Shortlist Status Values

| Status | Description |
|---|---|
| Shortlisted | Property has been added for consideration |
| Shared with Customer | Property information has been presented or shared |
| Interested | Customer has expressed interest |
| Not Interested | Customer has declined the property |
| Visit Planned | A site visit is planned |
| Removed | Property has been removed from the active shortlist |

These values represent shortlist tracking and must not automatically change the underlying property, enquiry or opportunity status.

## 13. Add Property to Shortlist – SCR-062

### 13.1 Purpose

Allows an authorized user to associate a selected property with a customer shortlist.

### 13.2 Form Fields

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| SHF-001 | Customer | Customer Lookup | Yes | Selected customer |
| SHF-002 | Property | Property Lookup | Yes | Selected property |
| SHF-003 | Date Added | System Generated | Yes | Shortlist creation date |
| SHF-004 | Shortlist Status | Dropdown | Yes | Initial status |
| SHF-005 | Added By | System Generated | Yes | Creating user |
| SHF-006 | Notes | Text Area | No | Reason or supporting notes |

### 13.3 Workflow

1. User selects a property from search results or property details.
2. User selects Add to Shortlist.
3. System displays customer selection.
4. User selects the relevant customer.
5. System checks whether the property is already present in that customer's active shortlist.
6. User enters optional notes.
7. User confirms the action.
8. System creates the shortlist association.
9. Property becomes visible in the customer's shortlist.
10. System records the action.

### 13.4 Validation Rules

- Customer must exist and be accessible.
- Property must exist and be accessible.
- Duplicate active customer-property associations should be prevented or handled through an explicit existing-record workflow.
- Shortlist status must be valid.
- The user must have permission to manage the shortlist.
- Shortlisting must not reserve or change the property's availability status.

## 14. Shortlist Details – SCR-063

### 14.1 Purpose

Displays the relationship between a customer and a shortlisted property.

### 14.2 Information Sections

- Customer information.
- Property information.
- Shortlist status.
- Date added.
- Added by.
- Notes.
- Related search criteria, where available.
- Related site visit, where applicable.
- Shortlist activity history.

### 14.3 Available Actions

- Update shortlist status.
- Update notes.
- Navigate to property details.
- Navigate to customer details.
- Initiate site visit scheduling, where supported.
- Remove the property from the active shortlist, subject to permission.

### 14.4 Update Behaviour

- Original creation information must remain traceable.
- Status changes should be audited.
- Removing a property from a shortlist must not delete the property record.
- Existing site visit and activity records must remain available.
- Shortlist changes must not automatically create or close an opportunity.

## 15. Search Criteria Management

The SearchCriteria entity should support structured search information associated with the relevant customer or search activity.

Proposed capabilities:

- Capture search criteria.
- Associate criteria with a customer.
- Record transaction type.
- Record preferred locations.
- Record budget range.
- Record property type.
- Record bedroom and area preferences.
- Retrieve criteria for subsequent searches, where supported.

The distinction between saved customer preferences and an individual search session must be maintained.

A search-specific change should not silently overwrite the customer's long-term preferences.

## 16. Data Relationships

| Entity | Relationship Purpose |
|---|---|
| Customer | Customer whose requirements are being considered |
| CustomerPreference | Stored customer requirements |
| SearchCriteria | Search-specific criteria |
| Property | Property being searched |
| PropertyMatch | Relationship between search criteria and matching property |
| PropertyShortlist | Customer-property shortlist association |
| Enquiry | Source of property requirement, where applicable |
| Lead | Related lead record, where applicable |
| Opportunity | Related opportunity, where applicable |
| SiteVisit | Potential follow-on activity |
| User | User performing search or shortlist actions |
| AuditEvent | Search and shortlist audit information |

The logical and physical data models must be reconciled to determine whether search results are stored as persistent PropertyMatch records, generated dynamically or stored only when a search is saved.

## 17. Search and Matching Performance

The interface should support:

- Efficient property filtering.
- Pagination for large result sets.
- Appropriate database indexing for frequently used filters.
- Consistent sorting.
- Clear empty-result handling.
- Error handling when search services or database queries fail.

Search performance thresholds must be defined during technical validation against the approved NFRs.

## 18. Empty States and Error Handling

| Scenario | Expected Behaviour |
|---|---|
| No matching properties | Display a no-results message |
| Missing customer preferences | Prompt user to review or enter criteria |
| Incomplete property information | Display unavailable attributes clearly |
| Property becomes inactive | Reflect its current recorded status |
| Duplicate shortlist entry | Display existing association and available actions |
| Invalid search range | Display field-level validation |
| Search failure | Display an error and allow retry |
| Unauthorized access | Prevent access and display an appropriate message |

## 19. Security and Privacy

- Customer preferences must only be visible to authorized users.
- Property shortlist information must be protected.
- Agents must only manage shortlists within their permitted scope.
- Search results must exclude inaccessible property records.
- Customer contact information should not be unnecessarily exposed in search results.
- Search and shortlist operations must be audited where required.
- Backend authorization must enforce all access restrictions.

## 20. Screen-to-Requirement Traceability

| Screen | Business Capability | Related Use Case |
|---|---|---|
| SCR-055 | Property Search Workspace | UC-012 |
| SCR-056 | Advanced Search | UC-012 |
| SCR-057 | Customer-Based Search | UC-012 |
| SCR-058 | Search Results | UC-012 |
| SCR-059 | Match Details | UC-012 |
| SCR-060 | Property Comparison | UC-012 |
| SCR-061 | Customer Shortlist | UC-012 |
| SCR-062 | Add to Shortlist | UC-012 |
| SCR-063 | Shortlist Details | UC-012 |

Detailed FR, NFR, business rule, user story and test case mapping will be completed during consolidated UI traceability.

## 21. Screen-Level Acceptance Criteria

### 21.1 Search

| AC ID | Acceptance Criterion |
|---|---|
| AC-PS-001 | Authorized users can access the property search workspace. |
| AC-PS-002 | Users can search properties using manually entered criteria. |
| AC-PS-003 | Users can retrieve customer preferences for customer-based searches. |
| AC-PS-004 | Users can adjust search criteria without silently changing saved customer preferences. |
| AC-PS-005 | Invalid search ranges are rejected with clear validation messages. |
| AC-PS-006 | Search results respect property status and access restrictions. |

### 21.2 Results and Matching

| AC ID | Acceptance Criterion |
|---|---|
| AC-PS-007 | Matching property records are displayed in the results view. |
| AC-PS-008 | Users can view relevant property information. |
| AC-PS-009 | Users can modify search criteria. |
| AC-PS-010 | Missing property attributes are identified clearly. |
| AC-PS-011 | Match details explain the relationship between criteria and recorded property attributes. |
| AC-PS-012 | Search results do not represent a guaranteed property suitability decision. |
| AC-PS-013 | Users can compare selected properties. |

### 21.3 Shortlist

| AC ID | Acceptance Criterion |
|---|---|
| AC-PS-014 | Authorized users can add a property to a customer's shortlist. |
| AC-PS-015 | Duplicate active shortlist associations are prevented or handled explicitly. |
| AC-PS-016 | Shortlist status can be updated by authorized users. |
| AC-PS-017 | Shortlist notes can be maintained. |
| AC-PS-018 | Shortlist history remains traceable. |
| AC-PS-019 | Removing a property from a shortlist does not delete the property record. |
| AC-PS-020 | Shortlisting does not reserve a property or change its availability status. |

### 21.4 Security and Integrity

| AC ID | Acceptance Criterion |
|---|---|
| AC-PS-021 | Customer search information is protected by role-based access. |
| AC-PS-022 | Users cannot access unauthorized customer or property records. |
| AC-PS-023 | Search and shortlist actions are traceable where required. |
| AC-PS-024 | Search failures and empty results are handled clearly. |

## 22. Open Design Decisions

| ID | Decision Area | Current Position |
|---|---|---|
| UXD-094 | Property type reference values | Requires business validation |
| UXD-095 | Location hierarchy and lookup source | Requires data design validation |
| UXD-096 | Budget currency and formatting | Requires business validation |
| UXD-097 | Property area units | Requires standardization |
| UXD-098 | Search matching rules | Requires business validation |
| UXD-099 | Missing attribute treatment | Proposed as Unknown; requires validation |
| UXD-100 | Search result persistence | Requires database reconciliation |
| UXD-101 | Maximum comparison selection | Requires usability validation |
| UXD-102 | Saved search functionality | Requires scope confirmation |
| UXD-103 | Shortlist status transitions | Requires business validation |
| UXD-104 | Duplicate shortlist handling | Requires data integrity validation |
| UXD-105 | Multiple preference sets per customer | Requires process validation |
| UXD-106 | Search result visibility rules | Requires role and security validation |

## 23. Design Validation Checklist

| Validation Area | Status |
|---|---|
| Property search workspace | Pending |
| Advanced search criteria | Pending |
| Customer-based search | Pending |
| Search result layout | Pending |
| Match explanation | Pending |
| Property comparison | Pending |
| Customer shortlist | Pending |
| Add-to-shortlist workflow | Pending |
| Shortlist details | Pending |
| Search criteria persistence | Pending |
| PropertyMatch data strategy | Pending |
| Search performance | Pending |
| Role-based access | Pending |
| Audit and data integrity | Pending |

## 24. Conclusion

This document defines the proposed screen-level specifications for Property Search and Matching.

It establishes a structured property discovery workflow using customer preferences, configurable search criteria, transparent matching explanations, property comparison and customer-specific shortlists.

The design keeps property matching deterministic and agent-assisted in the initial release, avoiding unsupported automated suitability claims.

The next activity will address Site Visit Management screen specifications, covering visit scheduling, participant coordination, visit status, attendance and post-visit feedback.

---

**End of Document**
# Customer Preference and Search Criteria Data Model

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-044 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Logical Data Model Design Specification |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Date | 4 March 2027 |
| Status | Draft – For Design Review and Validation |
| Related Decision | DMD-010 – Customer Preference and Search Criteria Separation |
| Related Documents | PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-007, PC-SD-008, PC-SD-009, PC-SD-020, PC-SD-029, PC-SD-035, PC-SD-036 |

---

## 1. Purpose

This document proposes the relationship and distinction between CustomerPreference and SearchCriteria in PropConnect.

The design separates a customer's relatively persistent property requirements from the criteria used for a particular property search.

The objective is to support reusable customer preferences while allowing agents to conduct multiple searches with different filters without unintentionally changing the customer's saved requirements.

## 2. Business Context

A customer searching for a residential property may communicate preferences such as:

- Preferred locations.
- Minimum and maximum budget.
- Preferred property type.
- Required number of bedrooms.
- Preferred furnishing status.
- Parking requirements.
- Other property characteristics.

These preferences may be reused across multiple enquiries or property searches.

However, an agent may conduct a specific search using different criteria. For example, an agent may temporarily expand the budget range or include an additional location to identify more available properties.

If customer preferences and individual search filters are stored in the same record, temporary search changes may overwrite the customer's original requirements.

Separating the two concepts provides better control and traceability.

## 3. Design Objectives

The proposed design should:

1. Maintain customer-level property preferences separately from individual search criteria.
2. Support reusable customer preferences.
3. Allow multiple search sessions for a customer.
4. Preserve search-specific filters.
5. Allow a search to use saved customer preferences as its starting point.
6. Allow authorized users to adjust search criteria without changing saved preferences.
7. Support property matching and shortlisting.
8. Preserve the context of previous searches.
9. Maintain appropriate customer data access controls.
10. Avoid introducing automated or AI-based recommendations into the initial scope.

## 4. Entity Responsibilities

| Entity | Responsibility |
|---|---|
| Customer | Represents the customer business record |
| CustomerPreference | Stores reusable customer property requirements |
| SearchCriteria | Stores criteria for a particular search |
| Property | Stores property attributes used in filtering |
| PropertyMatch | Stores the result of matching a property against search criteria |
| PropertyShortlist | Records properties shortlisted by a customer or authorized user |

The exact relationship between CustomerPreference and Customer must remain aligned with PC-SD-036 and the shared Party model.

## 5. CustomerPreference Entity

### 5.1 Entity Description

CustomerPreference represents the customer's recorded property requirements.

It is intended to retain preferences that may be reused across different property searches.

### 5.2 Proposed Attributes

| Attribute | Description |
|---|---|
| CustomerPreferenceID | Unique preference record identifier |
| CustomerID | Reference to the associated Customer |
| PreferredTransactionType | Buy or rent preference |
| PreferredLocations | Recorded preferred locations |
| MinimumBudget | Optional lower budget limit |
| MaximumBudget | Optional upper budget limit |
| PreferredPropertyTypes | Preferred residential property types |
| MinimumBedrooms | Minimum preferred bedroom count |
| MaximumBedrooms | Maximum preferred bedroom count |
| FurnishingPreference | Preferred furnishing category |
| ParkingRequired | Indicates parking requirement |
| AdditionalRequirements | Other recorded requirements |
| PreferenceStatus | Current preference status |
| LastConfirmedAt | Date preferences were last confirmed |
| CreatedAt | Record creation timestamp |
| UpdatedAt | Last update timestamp |

These attributes are illustrative logical fields. Complex multi-value attributes may require separate child entities or normalized reference structures.

### 5.3 Preference Management

The application should allow authorized users to:

- Create customer preferences.
- View saved preferences.
- Update preferences following customer communication.
- Mark preferences as inactive when no longer applicable.
- Record when preferences were last confirmed.

The application must not silently update CustomerPreference when an agent modifies a search.

## 6. SearchCriteria Entity

### 6.1 Entity Description

SearchCriteria represents the filters used for a specific property search.

A customer may have multiple SearchCriteria records over time.

Each record captures the search context independently.

### 6.2 Proposed Attributes

| Attribute | Description |
|---|---|
| SearchCriteriaID | Unique search criteria identifier |
| CustomerID | Reference to the customer, where applicable |
| CreatedByUserID | User who initiated the search |
| SourcePreferenceID | Optional reference to the preference record used as the starting point |
| SearchName | Optional name for the search |
| TransactionType | Buy or rent |
| Locations | Locations included in the search |
| MinimumBudget | Search-specific lower budget |
| MaximumBudget | Search-specific upper budget |
| PropertyTypes | Property types included |
| MinimumBedrooms | Search-specific minimum bedroom count |
| MaximumBedrooms | Search-specific maximum bedroom count |
| FurnishingFilter | Search-specific furnishing filter |
| ParkingFilter | Search-specific parking filter |
| CreatedAt | Search creation timestamp |
| UpdatedAt | Last update timestamp |
| SearchStatus | Search status |

The model must support searches initiated for operational purposes even where no saved CustomerPreference exists, subject to the agreed business rules.

## 7. Key Conceptual Difference

| Dimension | CustomerPreference | SearchCriteria |
|---|---|---|
| Purpose | Captures reusable customer requirements | Captures filters for a specific search |
| Scope | Customer-level | Search-level |
| Expected lifespan | May persist across searches | Associated with an individual search |
| Number of records | One or more, subject to business validation | Multiple per customer |
| Updates | Based on confirmed preference changes | Based on individual search adjustments |
| Reuse | Can be reused as a search starting point | Normally represents one search context |
| Example | Customer prefers 2 BHK in Kharadi under ₹1 crore | Agent searches 2 BHK in Kharadi and Viman Nagar under ₹1.1 crore |

The example is illustrative, not a confirmed customer requirement or market benchmark.

## 8. Proposed Relationship Model

| Parent Entity | Child Entity | Cardinality | Description |
|---|---|---|---|
| Customer | CustomerPreference | 1 to 0..many | A customer may have one or more preference records |
| Customer | SearchCriteria | 1 to 0..many | A customer may have multiple searches |
| CustomerPreference | SearchCriteria | 1 to 0..many | A preference record may be used as the starting point for multiple searches |
| User | SearchCriteria | 1 to many | A user may initiate multiple searches |
| SearchCriteria | PropertyMatch | 1 to 0..many | A search may produce multiple property matches |
| Property | PropertyMatch | 1 to 0..many | A property may appear in multiple search results |

Whether CustomerPreference should support multiple active preference profiles for the same customer must be validated.

## 9. Conceptual Entity Relationship Diagram

```mermaid id="cs9p2m"
erDiagram
    CUSTOMER ||--o{ CUSTOMER_PREFERENCE : "has"
    CUSTOMER ||--o{ SEARCH_CRITERIA : "initiates"
    CUSTOMER_PREFERENCE o|--o{ SEARCH_CRITERIA : "may provide starting point"
    USER ||--o{ SEARCH_CRITERIA : "creates"
    SEARCH_CRITERIA ||--o{ PROPERTY_MATCH : "produces"
    PROPERTY ||--o{ PROPERTY_MATCH : "appears in"

    CUSTOMER {
        uuid CustomerID PK
        uuid PartyID FK
        string CustomerStatus
    }

    CUSTOMER_PREFERENCE {
        uuid CustomerPreferenceID PK
        uuid CustomerID FK
        string PreferredTransactionType
        decimal MinimumBudget
        decimal MaximumBudget
        string PreferenceStatus
    }

    SEARCH_CRITERIA {
        uuid SearchCriteriaID PK
        uuid CustomerID FK
        uuid SourcePreferenceID FK
        uuid CreatedByUserID FK
        decimal MinimumBudget
        decimal MaximumBudget
        string SearchStatus
    }

    USER {
        uuid UserID PK
        string Username
        string AccountStatus
    }

    PROPERTY {
        uuid PropertyID PK
        string PropertyReference
        string PropertyStatus
    }

    PROPERTY_MATCH {
        uuid PropertyMatchID PK
        uuid SearchCriteriaID FK
        uuid PropertyID FK
        string MatchStatus
    }
```

This diagram represents the proposed conceptual relationships. It does not define the complete physical structure of multi-value location or property-type filters.

## 10. Proposed Search Workflow

1. An authorized user opens a customer's record.
2. The user views the customer's saved preferences, if available.
3. The user initiates a new property search.
4. The application optionally copies selected saved preferences into a new SearchCriteria record.
5. The user adjusts search filters for the current search.
6. The application evaluates available properties using the defined filter logic.
7. Matching results are displayed.
8. The user may shortlist relevant properties.
9. The search criteria remain available for reference.
10. Any confirmed change to the customer's underlying preferences is recorded separately in CustomerPreference.

The initial release uses deterministic filtering and matching rules. AI-based recommendations are not included in this design.

## 11. Preference-to-Search Copy Behaviour

When a saved preference is used to initiate a search:

- A new SearchCriteria record should be created.
- The selected preference values should be copied into the search criteria.
- The source preference reference should be retained where appropriate.
- Subsequent changes to SearchCriteria should not automatically update CustomerPreference.
- Changes to CustomerPreference should not silently rewrite existing search records.

This approach preserves the original search context.

## 12. Data Integrity and Validation Considerations

| Control | Proposed Behaviour |
|---|---|
| Customer reference | Must reference an existing Customer |
| Preference reference | Must reference an existing preference record when supplied |
| User reference | Must reference an existing User |
| Budget validation | Minimum budget must not exceed maximum budget |
| Bedroom validation | Minimum bedroom count must not exceed maximum bedroom count |
| Transaction type | Must use an approved value |
| Property type | Must use approved property-type values |
| Search history | Existing searches must remain identifiable |
| Preference history | Material preference changes should be auditable |
| Search isolation | Search updates must not overwrite saved preferences |

Multi-value attributes should be normalized where necessary to support reliable filtering, reporting and data integrity.

## 13. Proposed Business Rules

| Rule ID | Business Rule |
|---|---|
| DMD-BR-116 | CustomerPreference and SearchCriteria must be maintained as separate business concepts. |
| DMD-BR-117 | A customer may have multiple SearchCriteria records. |
| DMD-BR-118 | A SearchCriteria record may reference a source CustomerPreference. |
| DMD-BR-119 | Search-specific changes must not automatically update CustomerPreference. |
| DMD-BR-120 | A new search based on saved preferences must retain its own search criteria. |
| DMD-BR-121 | Budget ranges must be validated before search execution. |
| DMD-BR-122 | Bedroom ranges must be validated before search execution. |
| DMD-BR-123 | Search filters must use approved reference values where applicable. |
| DMD-BR-124 | Existing search criteria must remain identifiable for historical reference. |
| DMD-BR-125 | Customer preference changes must follow authorized update controls. |
| DMD-BR-126 | Search execution must use the approved deterministic property-filtering logic for the initial release. |

These are proposed model-specific rules and must be reconciled with PC-RA-005 before inclusion in the authoritative Business Rules Catalogue.

## 14. Application Impact Assessment

| Application Module | Expected Impact |
|---|---|
| Customer Management | Displays and maintains reusable preferences |
| Property Search and Matching | Uses SearchCriteria for filtering |
| Property Management | Supplies property attributes for matching |
| Property Shortlisting | Records shortlisted results |
| Reporting | Supports search and preference-related analysis |
| Audit History | Records relevant preference changes |

PC-SD-015 and PC-SD-020 should be reconciled with the proposed separation.

## 15. Security and Privacy Considerations

Customer property preferences may contain personal and financial context.

The design should:

- Restrict access to customer preference records.
- Restrict search history to authorized users.
- Avoid exposing customer budget information unnecessarily.
- Record material preference updates.
- Follow applicable data retention and privacy requirements.
- Avoid using customer search history for purposes outside the approved business scope.

## 16. Open Design Questions

| Question ID | Question | Required Review |
|---|---|---|
| OP-001 | Can a customer maintain multiple active preference profiles? | Business validation |
| OP-002 | Should preference history use separate version records? | Data model validation |
| OP-003 | Should searches be allowed without an associated CustomerID? | Business validation |
| OP-004 | Which multi-value filters require separate child entities? | Technical validation |
| OP-005 | Should SearchCriteria records have an explicit expiry or archival policy? | Governance validation |
| OP-006 | Can a search be shared between multiple agents? | Business validation |
| OP-007 | Which fields are mandatory for each transaction type? | Requirements validation |

## 17. Affected Design Artefacts

| Document ID | Document | Required Action |
|---|---|---|
| PC-SD-004 | Logical Data Model and Entity Catalogue | Confirm entity responsibilities |
| PC-SD-005 | Entity Relationship Diagram | Update relationships |
| PC-SD-006 | Data Dictionary | Reconcile fields and multi-value attributes |
| PC-SD-007 | Database Constraints and Integrity Design | Define validation constraints |
| PC-SD-008 | Physical Database Schema | Update table structure |
| PC-SD-009 | Database Design Consistency Review | Update DCR-010 disposition |
| PC-SD-015 | Customer Management Screen Specifications | Separate saved preferences from search filters |
| PC-SD-020 | Property Search and Matching Screen Specifications | Align search-specific criteria |
| PC-SD-029 | UI-to-Data Mapping Register | Update field mappings |
| PC-SD-035 | Data Model Relationship Decision Register | Record DMD-010 outcome |

## 18. Reconciliation and Validation Plan

Before finalizing the model:

1. Confirm the permitted number of active customer preference profiles.
2. Confirm whether searches may exist without a CustomerID.
3. Define normalized structures for multi-value filters.
4. Confirm the relationship between CustomerPreference and SearchCriteria.
5. Validate preference-copy behaviour.
6. Confirm search-history retention requirements.
7. Reconcile PropertyMatch and PropertyShortlist relationships.
8. Update the logical ERD.
9. Update the data dictionary, constraints and physical schema.
10. Reconcile customer and search screen specifications.
11. Record the final decision in the data model decision register.

## 19. Recommendation and Decision Status

CustomerPreference and SearchCriteria should remain separate entities.

CustomerPreference should represent reusable customer requirements, while SearchCriteria should represent the filters applied during an individual search.

A search may use saved preferences as its starting point, but subsequent search adjustments must not silently modify the underlying customer preferences.

**DMD-010 status: Proposed resolution documented – Pending business and technical validation.**

The model must be reconciled with the Customer entity, PropertyMatch, PropertyShortlist, UI specifications and physical database design before implementation.

## 20. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 4 March 2027 | Initial Customer Preference and Search Criteria Data Model | Draft – For Design Review and Validation |

**End of Document**
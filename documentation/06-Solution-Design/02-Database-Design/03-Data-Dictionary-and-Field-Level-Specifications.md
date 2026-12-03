# Data Dictionary and Field-Level Specifications

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-006 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Data Dictionary and Field-Level Specifications |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 2.0 |
| Date | 12 March 2027 |
| Status | Draft – For Design Review and Validation |
| Supersedes | Version 1.0 – 25 January 2027 |
| Related Documents | PC-SD-004 v2.0, PC-SD-005 v2.0, PC-SD-007, PC-SD-008, PC-SD-009, PC-SD-035, PC-SD-049 |

---

## 1. Purpose

This document defines the proposed field-level data dictionary for PropConnect.

It provides a common definition of the attributes used by the logical entities, including:

- Attribute names.
- Business definitions.
- Proposed logical data types.
- Primary key and foreign key identification.
- Mandatory and optional requirements.
- Uniqueness expectations.
- Validation considerations.

Version 2.0 reconciles the field-level structure with the consolidated logical data model and ERD.

It establishes a proposed logical field specification. Physical database types, lengths, precision, indexes and implementation-specific constraints will be finalized through PC-SD-007 and PC-SD-008.

## 2. Data Dictionary Conventions

### 2.1 Logical Data Types

| Logical Type | Description |
|---|---|
| UUID | Unique identifier |
| VARCHAR | Variable-length text |
| TEXT | Long-form text |
| INTEGER | Whole number |
| DECIMAL | Numeric value requiring precision |
| BOOLEAN | True or false value |
| DATE | Calendar date |
| DATETIME | Date and time |
| JSON | Structured flexible data, only where justified |
| ENUM / Reference | Controlled value from an approved catalogue |

### 2.2 Key Notation

| Notation | Meaning |
|---|---|
| PK | Primary Key |
| FK | Foreign Key |
| UK | Unique Key |
| PK/FK | Attribute is both a primary key and foreign key |
| Required | Mandatory value |
| Optional | May be null |
| Conditional | Required only under a defined business condition |

### 2.3 Common Metadata

The following fields are proposed for applicable business entities:

| Attribute | Logical Type | Requirement | Description |
|---|---|---|---|
| CreatedAt | DATETIME | Required | Timestamp when the record was created |
| CreatedByUserID | UUID | Conditional | User responsible for creating the record |
| UpdatedAt | DATETIME | Optional | Timestamp of the latest update |
| UpdatedByUserID | UUID | Conditional | User responsible for the latest update |

System-generated and immutable records may require different metadata handling.

These attributes must not replace AuditEvent or StatusHistory.

## 3. Identity and Access Management

### 3.1 User

**Entity purpose:** Maintains application user accounts.

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| UserID | UUID | PK | Required | Unique user account identifier |
| Username | VARCHAR | UK | Required | Unique login username |
| Email | VARCHAR | UK | Required | User email address |
| PasswordHash | VARCHAR | — | Required | Secure password hash, never plaintext |
| AccountStatus | ENUM | — | Required | Current account status |
| LastLoginAt | DATETIME | — | Optional | Last successful login timestamp |
| CreatedAt | DATETIME | — | Required | Record creation timestamp |
| CreatedByUserID | UUID | FK | Conditional | Creating user |
| UpdatedAt | DATETIME | — | Optional | Last update timestamp |
| UpdatedByUserID | UUID | FK | Conditional | Updating user |

PasswordHash must never be exposed through ordinary application responses, reports or logs.

### 3.2 Role

**Entity purpose:** Defines application security roles.

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| RoleID | UUID | PK | Required | Unique role identifier |
| RoleName | VARCHAR | UK | Required | Unique role name |
| Description | TEXT | — | Optional | Role description |
| IsActive | BOOLEAN | — | Required | Whether the role is available |
| CreatedAt | DATETIME | — | Required | Creation timestamp |
| CreatedByUserID | UUID | FK | Conditional | Creating user |
| UpdatedAt | DATETIME | — | Optional | Latest update timestamp |
| UpdatedByUserID | UUID | FK | Conditional | Updating user |

### 3.3 Permission

**Entity purpose:** Defines application permissions.

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| PermissionID | UUID | PK | Required | Unique permission identifier |
| PermissionCode | VARCHAR | UK | Required | Unique permission code |
| PermissionName | VARCHAR | — | Required | Permission display name |
| Description | TEXT | — | Optional | Permission description |
| CreatedAt | DATETIME | — | Required | Creation timestamp |

### 3.4 UserRole

**Entity purpose:** Associates users with application roles.

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| UserRoleID | UUID | PK | Required | Unique association identifier |
| UserID | UUID | FK | Required | Associated user |
| RoleID | UUID | FK | Required | Assigned role |
| AssignedAt | DATETIME | — | Required | Assignment timestamp |
| AssignedByUserID | UUID | FK | Conditional | User who assigned the role |
| IsActive | BOOLEAN | — | Required | Whether the assignment is active |

Proposed unique control: UserID and RoleID combination must not be duplicated among active assignments.

### 3.5 RolePermission

**Entity purpose:** Maps permissions to roles.

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| RolePermissionID | UUID | PK | Required | Unique mapping identifier |
| RoleID | UUID | FK | Required | Associated role |
| PermissionID | UUID | FK | Required | Associated permission |
| GrantedAt | DATETIME | — | Required | Grant timestamp |
| GrantedByUserID | UUID | FK | Conditional | User granting permission |
| IsActive | BOOLEAN | — | Required | Whether permission mapping is active |

Proposed unique control: RoleID and PermissionID combination must not be duplicated among active mappings.

## 4. Party and Business Roles

### 4.1 Party

**Entity purpose:** Maintains shared identity information for individuals or permitted organizations.

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| PartyID | UUID | PK | Required | Unique identity identifier |
| PartyType | ENUM | — | Required | Individual or organization |
| DisplayName | VARCHAR | — | Required | Display name |
| FirstName | VARCHAR | — | Conditional | Individual's first name |
| MiddleName | VARCHAR | — | Optional | Individual's middle name |
| LastName | VARCHAR | — | Conditional | Individual's last name |
| OrganizationName | VARCHAR | — | Conditional | Organization name |
| PrimaryEmail | VARCHAR | — | Optional | Primary email |
| PrimaryPhone | VARCHAR | — | Optional | Primary contact number |
| AlternatePhone | VARCHAR | — | Optional | Alternate contact number |
| AddressLine1 | VARCHAR | — | Optional | Address line |
| AddressLine2 | VARCHAR | — | Optional | Additional address |
| City | VARCHAR | — | Optional | City |
| State | VARCHAR | — | Optional | State |
| PostalCode | VARCHAR | — | Optional | Postal code |
| Country | VARCHAR | — | Optional | Country |
| CreatedAt | DATETIME | — | Required | Creation timestamp |
| CreatedByUserID | UUID | FK | Conditional | Creating user |
| UpdatedAt | DATETIME | — | Optional | Last update timestamp |
| UpdatedByUserID | UUID | FK | Conditional | Updating user |

The final design must define whether multiple phone numbers, email addresses and addresses require separate child entities.

### 4.2 Customer

**Entity purpose:** Represents the Customer business role.

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| CustomerID | UUID | PK | Required | Unique customer identifier |
| PartyID | UUID | FK/UK | Required | Associated Party |
| CustomerType | ENUM | — | Required | Customer classification |
| CustomerStatus | ENUM | — | Required | Current customer status |
| CustomerSince | DATE | — | Optional | Date customer relationship began |
| Notes | TEXT | — | Optional | Operational notes |
| CreatedAt | DATETIME | — | Required | Creation timestamp |
| CreatedByUserID | UUID | FK | Conditional | Creating user |
| UpdatedAt | DATETIME | — | Optional | Last update timestamp |
| UpdatedByUserID | UUID | FK | Conditional | Updating user |

PartyID must be unique within Customer to enforce the proposed one-to-zero-or-one relationship.

### 4.3 Owner

**Entity purpose:** Represents the Property Owner business role.

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| OwnerID | UUID | PK | Required | Unique owner identifier |
| PartyID | UUID | FK/UK | Required | Associated Party |
| OwnerType | ENUM | — | Required | Owner classification |
| OwnerStatus | ENUM | — | Required | Current owner status |
| Notes | TEXT | — | Optional | Operational notes |
| CreatedAt | DATETIME | — | Required | Creation timestamp |
| CreatedByUserID | UUID | FK | Conditional | Creating user |
| UpdatedAt | DATETIME | — | Optional | Last update timestamp |
| UpdatedByUserID | UUID | FK | Conditional | Updating user |

PartyID must be unique within Owner.

### 4.4 AgentProfile

**Entity purpose:** Maintains an agent's operational profile.

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| AgentProfileID | UUID | PK | Required | Unique agent profile identifier |
| PartyID | UUID | FK/UK | Required | Associated Party |
| UserID | UUID | FK/UK | Conditional | Associated application user |
| EmployeeReference | VARCHAR | UK | Optional | Internal employee reference |
| AgentStatus | ENUM | — | Required | Agent operational status |
| JoiningDate | DATE | — | Optional | Date agent joined |
| Specialization | VARCHAR | — | Optional | Operational specialization |
| Notes | TEXT | — | Optional | Agent notes |
| CreatedAt | DATETIME | — | Required | Creation timestamp |
| CreatedByUserID | UUID | FK | Conditional | Creating user |
| UpdatedAt | DATETIME | — | Optional | Last update timestamp |
| UpdatedByUserID | UUID | FK | Conditional | Updating user |

The PartyID and UserID cardinality must be validated before finalizing uniqueness and nullability.

## 5. Property Management

### 5.1 Property

**Entity purpose:** Maintains the central residential property record.

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| PropertyID | UUID | PK | Required | Unique property identifier |
| PropertyReference | VARCHAR | UK | Required | Human-readable unique reference |
| PropertyType | ENUM | — | Required | Residential property category |
| ListingType | ENUM | — | Required | Sale or rent |
| PropertyTitle | VARCHAR | — | Required | Property display title |
| Description | TEXT | — | Optional | Property description |
| AddressLine1 | VARCHAR | — | Required | Property address |
| AddressLine2 | VARCHAR | — | Optional | Additional address |
| Locality | VARCHAR | — | Required | Locality or area |
| City | VARCHAR | — | Required | City |
| State | VARCHAR | — | Required | State |
| PostalCode | VARCHAR | — | Required | Postal code |
| Country | VARCHAR | — | Required | Country |
| BuiltUpArea | DECIMAL | — | Optional | Built-up area |
| CarpetArea | DECIMAL | — | Optional | Carpet area |
| AreaUnit | ENUM | — | Conditional | Unit of measurement |
| BedroomCount | INTEGER | — | Optional | Number of bedrooms |
| BathroomCount | INTEGER | — | Optional | Number of bathrooms |
| FloorNumber | INTEGER | — | Optional | Property floor |
| TotalFloors | INTEGER | — | Optional | Total building floors |
| FurnishingStatus | ENUM | — | Optional | Furnishing classification |
| AskingPrice | DECIMAL | — | Required | Current asking price |
| CurrencyCode | VARCHAR | — | Required | Currency code |
| PropertyStatus | ENUM | — | Required | Current property lifecycle status |
| CreatedAt | DATETIME | — | Required | Creation timestamp |
| CreatedByUserID | UUID | FK | Conditional | Creating user |
| UpdatedAt | DATETIME | — | Optional | Last update timestamp |
| UpdatedByUserID | UUID | FK | Conditional | Updating user |

The final specification must distinguish asking price, rental amount and any other relevant commercial pricing fields.

### 5.2 PropertyImage

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| PropertyImageID | UUID | PK | Required | Unique image identifier |
| PropertyID | UUID | FK | Required | Associated property |
| StorageReference | VARCHAR | — | Required | Image storage reference |
| FileName | VARCHAR | — | Required | Original file name |
| DisplayOrder | INTEGER | — | Optional | Display sequence |
| IsPrimary | BOOLEAN | — | Required | Whether image is primary |
| UploadedAt | DATETIME | — | Required | Upload timestamp |
| UploadedByUserID | UUID | FK | Conditional | Uploading user |

### 5.3 OwnerProperty

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| OwnerPropertyID | UUID | PK | Required | Unique ownership association |
| OwnerID | UUID | FK | Required | Associated owner |
| PropertyID | UUID | FK | Required | Associated property |
| AssociationType | ENUM | — | Required | Ownership relationship type |
| EffectiveFrom | DATE | — | Required | Association start date |
| EffectiveTo | DATE | — | Optional | Association end date |
| OwnershipShare | DECIMAL | — | Optional | Recorded ownership share, if supported |
| IsPrimaryContact | BOOLEAN | — | Optional | Whether owner is primary operational contact |
| AssociationStatus | ENUM | — | Required | Current association status |
| CreatedAt | DATETIME | — | Required | Creation timestamp |
| CreatedByUserID | UUID | FK | Conditional | Creating user |

The design must not represent operational ownership records as verified legal title.

## 6. Customer Management

### 6.1 CustomerPreference

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| CustomerPreferenceID | UUID | PK | Required | Unique preference identifier |
| CustomerID | UUID | FK | Required | Associated customer |
| PreferenceName | VARCHAR | — | Optional | Preference label |
| PreferredPropertyType | ENUM | — | Optional | Preferred property type |
| PreferredListingType | ENUM | — | Optional | Sale or rent |
| MinimumBudget | DECIMAL | — | Optional | Minimum budget |
| MaximumBudget | DECIMAL | — | Optional | Maximum budget |
| PreferredLocalities | JSON | — | Optional | Proposed multi-value locality criteria |
| MinimumBedrooms | INTEGER | — | Optional | Minimum bedrooms |
| MaximumBedrooms | INTEGER | — | Optional | Maximum bedrooms |
| MinimumArea | DECIMAL | — | Optional | Minimum area |
| MaximumArea | DECIMAL | — | Optional | Maximum area |
| AreaUnit | ENUM | — | Optional | Area measurement unit |
| PreferenceStatus | ENUM | — | Required | Current preference status |
| CreatedAt | DATETIME | — | Required | Creation timestamp |
| CreatedByUserID | UUID | FK | Conditional | Creating user |
| UpdatedAt | DATETIME | — | Optional | Last update timestamp |
| UpdatedByUserID | UUID | FK | Conditional | Updating user |

JSON is a provisional logical representation for multi-value localities. Normalized child entities should be evaluated before physical implementation.

## 7. Enquiry Management

### 7.1 EnquirySource

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| EnquirySourceID | UUID | PK | Required | Unique source identifier |
| SourceName | VARCHAR | UK | Required | Source name |
| Description | TEXT | — | Optional | Source description |
| IsActive | BOOLEAN | — | Required | Whether source is active |

### 7.2 Enquiry

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| EnquiryID | UUID | PK | Required | Unique enquiry identifier |
| CustomerID | UUID | FK | Optional | Associated customer |
| EnquirySourceID | UUID | FK | Required | Enquiry origin |
| PropertyID | UUID | FK | Optional | Property of interest |
| EnquiryReference | VARCHAR | UK | Required | Human-readable reference |
| EnquiryType | ENUM | — | Required | Nature of enquiry |
| EnquiryDescription | TEXT | — | Optional | Enquiry details |
| ReceivedAt | DATETIME | — | Required | Date and time received |
| EnquiryStatus | ENUM | — | Required | Current enquiry status |
| Priority | ENUM | — | Optional | Enquiry priority |
| CreatedAt | DATETIME | — | Required | Creation timestamp |
| CreatedByUserID | UUID | FK | Conditional | Creating user |
| UpdatedAt | DATETIME | — | Optional | Latest update timestamp |
| UpdatedByUserID | UUID | FK | Conditional | Updating user |

The design must support an enquiry being recorded before a Customer record is fully established.

## 8. Lead and Opportunity Management

### 8.1 Lead

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| LeadID | UUID | PK | Required | Unique lead identifier |
| EnquiryID | UUID | FK | Required | Originating enquiry |
| LeadReference | VARCHAR | UK | Required | Human-readable lead reference |
| LeadStatus | ENUM | — | Required | Current lead status |
| QualificationResult | ENUM | — | Optional | Qualification outcome |
| QualificationNotes | TEXT | — | Optional | Qualification details |
| QualifiedAt | DATETIME | — | Optional | Qualification timestamp |
| CreatedAt | DATETIME | — | Required | Creation timestamp |
| CreatedByUserID | UUID | FK | Conditional | Creating user |
| UpdatedAt | DATETIME | — | Optional | Latest update timestamp |
| UpdatedByUserID | UUID | FK | Conditional | Updating user |

### 8.2 Opportunity

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| OpportunityID | UUID | PK | Required | Unique opportunity identifier |
| LeadID | UUID | FK | Required | Originating lead |
| OpportunityReference | VARCHAR | UK | Required | Human-readable reference |
| OpportunityType | ENUM | — | Required | Sale or rental opportunity |
| OpportunityStatus | ENUM | — | Required | Current opportunity status |
| ExpectedValue | DECIMAL | — | Optional | Estimated opportunity value |
| ExpectedClosureDate | DATE | — | Optional | Indicative closure date |
| Probability | DECIMAL | — | Optional | Estimated progress probability, if approved |
| Description | TEXT | — | Optional | Opportunity details |
| CreatedAt | DATETIME | — | Required | Creation timestamp |
| CreatedByUserID | UUID | FK | Conditional | Creating user |
| UpdatedAt | DATETIME | — | Optional | Latest update timestamp |
| UpdatedByUserID | UUID | FK | Conditional | Updating user |

### 8.3 OpportunityProperty

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| OpportunityPropertyID | UUID | PK | Required | Unique association identifier |
| OpportunityID | UUID | FK | Required | Associated opportunity |
| PropertyID | UUID | FK | Required | Associated property |
| AssociationType | ENUM | — | Required | Property's role in the opportunity |
| AddedAt | DATETIME | — | Required | Association timestamp |
| AddedByUserID | UUID | FK | Conditional | User creating association |

Proposed uniqueness control: OpportunityID and PropertyID combination should not be duplicated for the same active association.

## 9. Agent Assignment and Coordination

### 9.1 AgentAssignment

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| AgentAssignmentID | UUID | PK | Required | Unique assignment identifier |
| AgentProfileID | UUID | FK | Required | Assigned agent |
| EnquiryID | UUID | FK | Conditional | Associated enquiry |
| LeadID | UUID | FK | Conditional | Associated lead |
| OpportunityID | UUID | FK | Conditional | Associated opportunity |
| AssignmentType | ENUM | — | Required | Assignment role |
| IsPrimary | BOOLEAN | — | Required | Whether assignment is primary |
| AssignedAt | DATETIME | — | Required | Assignment timestamp |
| AssignedByUserID | UUID | FK | Conditional | Assigning user |
| EndedAt | DATETIME | — | Optional | Assignment end timestamp |
| AssignmentStatus | ENUM | — | Required | Current assignment status |
| ReassignmentReason | TEXT | — | Optional | Reason for reassignment |

A database or application validation rule must enforce the approved business context association pattern. The number of populated context references is not finalized.

## 10. Follow-up Management

### 10.1 FollowUpActivity

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| FollowUpActivityID | UUID | PK | Required | Unique follow-up identifier |
| CustomerID | UUID | FK | Conditional | Related customer |
| EnquiryID | UUID | FK | Conditional | Related enquiry |
| LeadID | UUID | FK | Conditional | Related lead |
| OpportunityID | UUID | FK | Conditional | Related opportunity |
| AssignedUserID | UUID | FK | Required | Responsible user |
| AssignedAgentProfileID | UUID | FK | Optional | Responsible agent profile |
| ActivityType | ENUM | — | Required | Follow-up activity type |
| Subject | VARCHAR | — | Required | Activity subject |
| Description | TEXT | — | Optional | Activity details |
| ScheduledAt | DATETIME | — | Required | Scheduled date and time |
| CompletedAt | DATETIME | — | Optional | Completion timestamp |
| ActivityStatus | ENUM | — | Required | Current activity status |
| Outcome | TEXT | — | Optional | Recorded outcome |
| NextFollowUpAt | DATETIME | — | Optional | Next scheduled follow-up |
| CreatedAt | DATETIME | — | Required | Creation timestamp |
| CreatedByUserID | UUID | FK | Conditional | Creating user |

The primary context and secondary associations must be resolved before final database implementation.

## 11. Property Search and Matching

### 11.1 SearchCriteria

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| SearchCriteriaID | UUID | PK | Required | Unique search identifier |
| CustomerID | UUID | FK | Conditional | Associated customer |
| SearchName | VARCHAR | — | Optional | Search label |
| ListingType | ENUM | — | Optional | Sale or rental |
| PropertyType | ENUM | — | Optional | Property type |
| MinimumBudget | DECIMAL | — | Optional | Minimum budget |
| MaximumBudget | DECIMAL | — | Optional | Maximum budget |
| Localities | JSON | — | Optional | Search locality criteria |
| MinimumBedrooms | INTEGER | — | Optional | Minimum bedrooms |
| MaximumBedrooms | INTEGER | — | Optional | Maximum bedrooms |
| MinimumArea | DECIMAL | — | Optional | Minimum area |
| MaximumArea | DECIMAL | — | Optional | Maximum area |
| AreaUnit | ENUM | — | Optional | Area unit |
| CreatedAt | DATETIME | — | Required | Search creation timestamp |
| CreatedByUserID | UUID | FK | Conditional | User creating the search |

CustomerID is conditional because the final design must allow approved searches without an associated saved customer profile, if required.

### 11.2 PropertyMatch

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| PropertyMatchID | UUID | PK | Required | Unique match record |
| SearchCriteriaID | UUID | FK | Required | Associated search |
| PropertyID | UUID | FK | Required | Matched property |
| MatchReason | TEXT | — | Optional | Reason for match |
| MatchScore | DECIMAL | — | Optional | Rule-based match score, if defined |
| MatchedAt | DATETIME | — | Required | Match generation timestamp |
| MatchStatus | ENUM | — | Required | Current match status |

Any score must be based on an approved deterministic matching method, not an assumed AI recommendation.

### 11.3 PropertyShortlist

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| PropertyShortlistID | UUID | PK | Required | Unique shortlist record |
| CustomerID | UUID | FK | Required | Associated customer |
| PropertyID | UUID | FK | Required | Shortlisted property |
| ShortlistedAt | DATETIME | — | Required | Shortlist timestamp |
| ShortlistedByUserID | UUID | FK | Conditional | User creating the shortlist |
| Notes | TEXT | — | Optional | Shortlist notes |
| ShortlistStatus | ENUM | — | Required | Current shortlist status |

## 12. Site Visit Management

### 12.1 SiteVisit

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| SiteVisitID | UUID | PK | Required | Unique site visit identifier |
| PropertyID | UUID | FK | Required | Property being visited |
| OpportunityID | UUID | FK | Optional | Associated opportunity |
| ScheduledAt | DATETIME | — | Required | Scheduled date and time |
| CompletedAt | DATETIME | — | Optional | Completion timestamp |
| VisitStatus | ENUM | — | Required | Overall visit status |
| VisitPurpose | TEXT | — | Optional | Visit purpose |
| VisitFeedback | TEXT | — | Optional | Recorded feedback |
| AssignedAgentProfileID | UUID | FK | Optional | Coordinating agent |
| CreatedAt | DATETIME | — | Required | Creation timestamp |
| CreatedByUserID | UUID | FK | Conditional | Creating user |

### 12.2 SiteVisitParticipant

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| SiteVisitParticipantID | UUID | PK | Required | Unique participant association |
| SiteVisitID | UUID | FK | Required | Associated site visit |
| PartyID | UUID | FK | Conditional | Associated Party, where available |
| ParticipantRole | ENUM | — | Required | Participant's role |
| AttendanceStatus | ENUM | — | Required | Attendance result |
| AttendanceRecordedAt | DATETIME | — | Optional | Attendance recording timestamp |
| Notes | TEXT | — | Optional | Participation notes |
| CreatedAt | DATETIME | — | Required | Record creation timestamp |

The design must define how participants without Party records are represented before implementation.

## 13. Negotiation and Offer Management

### 13.1 Negotiation

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| NegotiationID | UUID | PK | Required | Unique negotiation identifier |
| OpportunityID | UUID | FK | Required | Associated opportunity |
| PropertyID | UUID | FK | Optional | Property under negotiation |
| AssignedAgentProfileID | UUID | FK | Optional | Responsible agent |
| NegotiationStatus | ENUM | — | Required | Current negotiation status |
| Outcome | ENUM | — | Optional | Negotiation outcome |
| StartedAt | DATETIME | — | Required | Negotiation start timestamp |
| ClosedAt | DATETIME | — | Optional | Negotiation closure timestamp |
| Notes | TEXT | — | Optional | Negotiation notes |
| CreatedAt | DATETIME | — | Required | Creation timestamp |
| CreatedByUserID | UUID | FK | Conditional | Creating user |

### 13.2 Offer

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| OfferID | UUID | PK | Required | Unique offer identifier |
| NegotiationID | UUID | FK | Required | Associated negotiation |
| OfferReference | VARCHAR | — | Required | Human-readable offer reference |
| SubmittedByPartyID | UUID | FK | Conditional | Submitting party |
| SubmittedByUserID | UUID | FK | Conditional | User recording or submitting offer |
| SubmittedByRole | ENUM | — | Required | Submitting party role |
| OfferType | ENUM | — | Required | Initial offer or counteroffer |
| ParentOfferID | UUID | FK | Optional | Preceding offer being countered |
| ProposedAmount | DECIMAL | — | Required | Proposed commercial amount |
| CurrencyCode | VARCHAR | — | Required | Currency code |
| ProposedTerms | TEXT | — | Optional | Proposed terms |
| SubmittedAt | DATETIME | — | Required | Submission timestamp |
| ValidUntil | DATETIME | — | Optional | Offer expiry date and time |
| OfferStatus | ENUM | — | Required | Current offer status |
| DecisionAt | DATETIME | — | Optional | Decision timestamp |
| DecisionReason | TEXT | — | Optional | Rejection or withdrawal reason |
| CreatedAt | DATETIME | — | Required | Record creation timestamp |
| CreatedByUserID | UUID | FK | Conditional | Creating user |

ParentOfferID must reference an offer belonging to the same Negotiation.

Offer acceptance must not automatically indicate legal agreement execution or completed transaction.

## 14. Transaction Management

### 14.1 Transaction

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| TransactionID | UUID | PK | Required | Unique transaction identifier |
| OpportunityID | UUID | FK | Required | Originating opportunity |
| AcceptedOfferID | UUID | FK/UK | Optional | Accepted offer reference |
| TransactionReference | VARCHAR | UK | Required | Human-readable reference |
| TransactionType | ENUM | — | Required | Sale or rental |
| TransactionStatus | ENUM | — | Required | Current transaction status |
| InitiatedAt | DATETIME | — | Required | Transaction initiation timestamp |
| ExpectedCompletionDate | DATE | — | Optional | Indicative completion date |
| CompletedAt | DATETIME | — | Optional | Operational completion timestamp |
| Outcome | ENUM | — | Optional | Recorded transaction outcome |
| Notes | TEXT | — | Optional | Transaction notes |
| CreatedAt | DATETIME | — | Required | Creation timestamp |
| CreatedByUserID | UUID | FK | Conditional | Creating user |
| UpdatedAt | DATETIME | — | Optional | Latest update timestamp |
| UpdatedByUserID | UUID | FK | Conditional | Updating user |

The proposed AcceptedOfferID uniqueness enforces that one accepted offer is not linked to multiple transactions.

The final model must enforce that the accepted offer belongs to the transaction's originating Opportunity through its Negotiation relationship.

### 14.2 TransactionMilestone

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| TransactionMilestoneID | UUID | PK | Required | Unique milestone identifier |
| TransactionID | UUID | FK | Required | Associated transaction |
| MilestoneName | VARCHAR | — | Required | Milestone name |
| MilestoneDescription | TEXT | — | Optional | Milestone description |
| DueDate | DATE | — | Optional | Target date |
| CompletedAt | DATETIME | — | Optional | Completion timestamp |
| MilestoneStatus | ENUM | — | Required | Current milestone status |
| SequenceNumber | INTEGER | — | Optional | Display sequence |
| CreatedAt | DATETIME | — | Required | Creation timestamp |

### 14.3 TransactionBlocker

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| TransactionBlockerID | UUID | PK | Required | Unique blocker identifier |
| TransactionID | UUID | FK | Required | Associated transaction |
| BlockerTitle | VARCHAR | — | Required | Blocker title |
| Description | TEXT | — | Optional | Blocker details |
| Severity | ENUM | — | Required | Blocker severity |
| BlockerStatus | ENUM | — | Required | Current blocker status |
| IdentifiedAt | DATETIME | — | Required | Identification timestamp |
| ResolvedAt | DATETIME | — | Optional | Resolution timestamp |
| AssignedUserID | UUID | FK | Optional | Responsible user |
| ResolutionNotes | TEXT | — | Optional | Resolution information |

## 15. Audit and Historical Records

### 15.1 AuditEvent

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| AuditEventID | UUID | PK | Required | Unique audit event identifier |
| ActorUserID | UUID | FK | Optional | User responsible for the event |
| EventType | ENUM | — | Required | Type of event |
| EntityType | VARCHAR | — | Required | Business entity type |
| EntityRecordID | UUID | — | Required | Identifier of affected record |
| EventAt | DATETIME | — | Required | Event timestamp |
| BeforeValue | JSON | — | Optional | Previous values, excluding prohibited sensitive data |
| AfterValue | JSON | — | Optional | Updated values, excluding prohibited sensitive data |
| EventDescription | TEXT | — | Optional | Event description |
| Source | ENUM | — | Optional | Event origin |

EntityType and EntityRecordID form a polymorphic reference. They do not constitute a conventional foreign key to every possible business table.

### 15.2 StatusHistory

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| StatusHistoryID | UUID | PK | Required | Unique status history identifier |
| ActorUserID | UUID | FK | Optional | User performing the transition |
| EntityType | VARCHAR | — | Required | Affected entity type |
| EntityRecordID | UUID | — | Required | Affected record identifier |
| PreviousStatus | VARCHAR | — | Optional | Previous status |
| NewStatus | VARCHAR | — | Required | New status |
| ChangedAt | DATETIME | — | Required | Transition timestamp |
| ChangeReason | TEXT | — | Optional | Reason for transition |

The final design must decide whether polymorphic references should be replaced by typed status history associations.

## 16. Document Reference Management

### 16.1 DocumentReference

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| DocumentReferenceID | UUID | PK | Required | Unique document identifier |
| FileName | VARCHAR | — | Required | Original file name |
| FileType | VARCHAR | — | Required | File extension or MIME type |
| FileSize | INTEGER | — | Optional | File size in bytes |
| StorageReference | VARCHAR | — | Required | Storage location reference |
| DocumentCategory | ENUM | — | Required | Document classification |
| UploadedAt | DATETIME | — | Required | Upload timestamp |
| UploadedByUserID | UUID | FK | Conditional | Uploading user |
| DocumentStatus | ENUM | — | Required | Current document status |
| Description | TEXT | — | Optional | Document description |

### 16.2 DocumentAssociation

| Attribute | Type | Key | Requirement | Description |
|---|---|---|---|---|
| DocumentAssociationID | UUID | PK | Required | Unique association identifier |
| DocumentReferenceID | UUID | FK | Required | Associated document |
| EntityType | VARCHAR | — | Required | Business entity type |
| EntityRecordID | UUID | — | Required | Associated business record |
| AssociatedAt | DATETIME | — | Required | Association timestamp |
| AssociatedByUserID | UUID | FK | Conditional | User creating association |

Polymorphic association enforcement requires further technical assessment.

## 17. Controlled Vocabulary Register

The following values are proposed examples, not finalized authoritative catalogues.

| Entity | Attribute | Proposed Values |
|---|---|---|
| User | AccountStatus | Active, Inactive, Locked, Pending |
| Party | PartyType | Individual, Organization |
| Property | ListingType | Sale, Rent |
| Property | PropertyStatus | Draft, Active, UnderOffer, Sold, Rented, Withdrawn, Inactive |
| Customer | CustomerStatus | Active, Inactive, Archived |
| Enquiry | EnquiryStatus | New, Assigned, InProgress, Qualified, Closed, Cancelled |
| Lead | LeadStatus | New, Qualified, Disqualified, Converted, Closed |
| Opportunity | OpportunityStatus | Open, InProgress, Won, Lost, Closed |
| AgentAssignment | AssignmentStatus | Active, Ended, Cancelled |
| FollowUpActivity | ActivityStatus | Scheduled, InProgress, Completed, Missed, Cancelled |
| SiteVisit | VisitStatus | Scheduled, Confirmed, Completed, Cancelled, Rescheduled |
| SiteVisitParticipant | AttendanceStatus | Pending, Confirmed, Attended, NotAttended, Excused |
| Negotiation | NegotiationStatus | NotStarted, InProgress, AwaitingResponse, Accepted, Unsuccessful, Withdrawn, Closed |
| Offer | OfferStatus | Draft, Submitted, Countered, Accepted, Rejected, Withdrawn, Expired |
| Transaction | TransactionStatus | Initiated, InProgress, OnHold, Completed, Cancelled, Failed |
| TransactionMilestone | MilestoneStatus | Pending, InProgress, Completed, Delayed, Cancelled |
| TransactionBlocker | BlockerStatus | Open, InProgress, Resolved, Closed |
| DocumentReference | DocumentStatus | Active, Archived, Deleted |

The values must be reconciled with PC-SD-031 and the authoritative business rules catalogue before implementation.

## 18. Data Quality and Validation Standards

| Validation ID | Validation Requirement |
|---|---|
| DQ-001 | Primary identifiers must not be null or duplicated. |
| DQ-002 | Required business attributes must be populated. |
| DQ-003 | Email addresses must follow approved validation rules. |
| DQ-004 | Phone numbers must be stored in a consistent format. |
| DQ-005 | Monetary amounts must not contain invalid negative values unless explicitly permitted. |
| DQ-006 | Currency codes must use an approved reference standard. |
| DQ-007 | Effective dates must follow valid chronological rules. |
| DQ-008 | Foreign key values must identify valid records. |
| DQ-009 | Historical records must not be silently overwritten. |
| DQ-010 | Status values must use approved controlled vocabularies. |
| DQ-011 | Counteroffers must reference offers in the same negotiation. |
| DQ-012 | Transaction accepted-offer references must match the originating opportunity. |
| DQ-013 | Sensitive information must not be exposed through audit payloads. |
| DQ-014 | Multi-value attributes must be normalized where database querying and integrity require it. |

## 19. Outstanding Data Dictionary Reconciliation Issues

| Issue ID | Issue | Required Resolution |
|---|---|---|
| DD-001 | Party contact details currently support only a limited number of contact attributes | Assess PartyContact child entity |
| DD-002 | CustomerPreference and SearchCriteria use provisional multi-value JSON fields | Assess normalized child entities |
| DD-003 | AgentProfile PartyID and UserID cardinalities remain open | Confirm relationship and uniqueness |
| DD-004 | AgentAssignment has multiple optional business references | Define exact context rule |
| DD-005 | FollowUpActivity association structure remains open | Define primary and secondary context |
| DD-006 | SiteVisitParticipant does not fully support participants without Party identity | Define participant representation |
| DD-007 | AuditEvent and StatusHistory use polymorphic references | Evaluate typed associations |
| DD-008 | DocumentAssociation uses polymorphic references | Evaluate typed associations |
| DD-009 | Transaction-to-Opportunity cardinality remains proposed | Confirm business scenarios |
| DD-010 | Offer acceptance uniqueness and same-opportunity validation require enforcement | Define constraints |
| DD-011 | Property asking price and rental amount need clearer treatment | Confirm listing-specific pricing attributes |
| DD-012 | Lead and Opportunity conversion cardinalities require validation | Align with requirements and workflows |

## 20. Reconciliation with Downstream Database Artefacts

| Document | Required Action |
|---|---|
| PC-SD-004 v2.0 | Maintain logical entity responsibilities |
| PC-SD-005 v2.0 | Align field definitions with ERD attributes |
| PC-SD-007 | Define field constraints, uniqueness, nullability and referential integrity |
| PC-SD-008 | Implement approved physical data types, lengths and indexes |
| PC-SD-009 | Record remaining database design inconsistencies |
| PC-SD-029 | Align UI fields with dictionary attributes |
| PC-SD-031 | Align controlled values with workflow statuses |

## 21. Validation Checklist

- [ ] Confirm all logical entities are represented.
- [ ] Verify every primary key.
- [ ] Verify all foreign key relationships.
- [ ] Review mandatory and optional attributes.
- [ ] Reconcile Party, Customer and Owner fields.
- [ ] Reconcile AgentProfile and User fields.
- [ ] Validate Property and OwnerProperty attributes.
- [ ] Validate Enquiry, Lead and Opportunity relationships.
- [ ] Validate AgentAssignment and FollowUpActivity context rules.
- [ ] Reconcile CustomerPreference and SearchCriteria.
- [ ] Validate SiteVisitParticipant identity handling.
- [ ] Validate Negotiation and Offer attributes.
- [ ] Validate accepted Offer and Transaction linkage.
- [ ] Review audit and status history fields.
- [ ] Review document association fields.
- [ ] Reconcile controlled values with workflow definitions.
- [ ] Reconcile the dictionary with the physical database schema.

## 22. Readiness Assessment

| Assessment Area | Status |
|---|---|
| Entity coverage | Consolidated |
| Field-level definitions | Drafted |
| Logical data types | Proposed |
| Primary key definitions | Documented |
| Foreign key definitions | Documented, subject to relationship validation |
| Nullability | Proposed |
| Uniqueness | Partially specified |
| Controlled vocabularies | Proposed |
| Physical data types | Pending |
| Database constraints | Pending |
| Formal approval | Not obtained |

**Overall status: Consolidated Data Dictionary version 2.0 drafted – Pending detailed technical and business validation.**

## 23. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 25 January 2027 | Initial data dictionary and field-level specifications | Superseded |
| 2.0 | 12 March 2027 | Reconciled field-level definitions against PC-SD-004 v2.0 and PC-SD-005 v2.0 | Draft – For Design Review and Validation |

**End of Document**
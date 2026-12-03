# Shared Party Identity and Business Role Data Model

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-036 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Logical Data Model Design Specification |
| Prepared By | Rushikesh Gaikwad - Business Analyst |
| Version | 1.0 |
| Date | 24 February 2027 |
| Status | Draft – For Design Review and Validation |
| Related Decision | DMD-001 – Shared Customer and Owner Identity |
| Related Documents | PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-008, PC-SD-009, PC-SD-029, PC-SD-035 |

---

## 1. Purpose

This document proposes a shared identity model for individuals and organizations that interact with PropConnect.

The model separates a party's common identity information from the business roles that the party performs within the application.

The proposed design addresses the possibility that one individual or organization may participate in multiple business capacities, such as:

- Property owner.
- Property seller.
- Prospective buyer.
- Prospective tenant.
- Customer with property search preferences.

The objective is to reduce unnecessary duplication of identity information while maintaining distinct business records for customer and owner activities.

This document defines the proposed logical structure, relationships, business rules, data attributes, and reconciliation requirements.

It does not establish legal identity verification or independently verify ownership of any property.

## 2. Business Problem

In a real estate consultancy workflow, the same person may interact with the business in different capacities.

For example:

An individual may initially contact the consultancy as a prospective buyer. At a later stage, that individual may also provide a property for sale or rental.

If Customer and Owner records independently store the same person's name, contact information, and address, the system may encounter:

- Duplicate personal information.
- Inconsistent contact details.
- Difficulty identifying the same individual across business processes.
- Repeated data maintenance.
- Fragmented interaction history.
- Inaccurate customer and owner reporting.

A shared identity model can address these issues by maintaining common information in one place while keeping business-role information separate.

## 3. Proposed Design Principles

The proposed design follows these principles:

1. A Party represents a person or organization interacting with PropConnect.
2. Customer and Owner represent business roles, not separate copies of the party's identity.
3. One Party may have more than one business role.
4. Each role record must reference an existing Party.
5. Common identity information must be maintained centrally.
6. Customer-specific preferences must remain separate from owner-specific information.
7. Property ownership associations must be represented through a dedicated relationship.
8. Historical business activity must remain traceable when role information changes.
9. The design must support both individuals and organizations where required by the business scope.
10. The model must not imply that PropConnect verifies legal identity or property title.

## 4. Proposed Logical Entity Structure

The following entities are proposed:

| Entity | Purpose |
|---|---|
| Party | Stores common identity information for an individual or organization |
| Customer | Represents the party's customer role |
| Owner | Represents the party's property owner or seller role |
| Property | Stores property information |
| OwnerProperty | Connects an owner with a property and records the association |
| CustomerPreference | Stores customer-specific property preferences |

The model separates identity from business participation.

### 4.1 Party

Party is the central identity entity.

It stores information common to an individual or organization.

Proposed attributes:

| Attribute | Description |
|---|---|
| PartyID | Unique party identifier |
| PartyType | Individual or Organization |
| DisplayName | Name displayed in the application |
| FirstName | Individual's first name, where applicable |
| MiddleName | Individual's middle name, where applicable |
| LastName | Individual's last name, where applicable |
| OrganizationName | Organization name, where applicable |
| PrimaryEmail | Primary email address, where applicable |
| PrimaryPhone | Primary contact number |
| AlternatePhone | Alternative contact number, where applicable |
| AddressLine1 | Primary address line |
| AddressLine2 | Additional address information |
| City | City |
| State | State or region |
| PostalCode | Postal or PIN code |
| Country | Country |
| RecordStatus | Current record status |
| CreatedAt | Record creation timestamp |
| CreatedBy | User who created the record |
| UpdatedAt | Last update timestamp |
| UpdatedBy | User who last updated the record |

The exact mandatory fields, data types, validation rules, and nullability must be finalized in the data dictionary.

**Design note:** Individual-specific and organization-specific fields should be validated according to PartyType. The system must not require individual name fields for an organization record or organization name fields for an individual record.

### 4.2 Customer

Customer represents a party participating in the consultancy's customer-related processes.

Proposed attributes:

| Attribute | Description |
|---|---|
| CustomerID | Unique customer identifier |
| PartyID | Reference to the associated Party |
| CustomerType | Customer classification, where required |
| CustomerStatus | Customer lifecycle status |
| CustomerSince | Date customer relationship was established |
| PreferredContactMethod | Preferred communication method |
| Notes | Relevant customer-related notes |
| CreatedAt | Record creation timestamp |
| CreatedBy | User who created the record |
| UpdatedAt | Last update timestamp |
| UpdatedBy | User who last updated the record |

Customer-specific information must not duplicate common identity details already maintained in Party.

Customer preferences remain in CustomerPreference rather than being stored as identity attributes.

### 4.3 Owner

Owner represents a party participating in the property owner or seller management process.

Proposed attributes:

| Attribute | Description |
|---|---|
| OwnerID | Unique owner identifier |
| PartyID | Reference to the associated Party |
| OwnerType | Owner classification, where required |
| OwnerStatus | Owner relationship status |
| OwnerSince | Date the owner relationship was established |
| PreferredContactMethod | Preferred communication method |
| Notes | Relevant owner-related notes |
| CreatedAt | Record creation timestamp |
| CreatedBy | User who created the record |
| UpdatedAt | Last update timestamp |
| UpdatedBy | User who last updated the record |

Owner-specific information must remain distinct from the common identity attributes held in Party.

### 4.4 OwnerProperty

OwnerProperty represents the association between a property and an owner.

Proposed attributes:

| Attribute | Description |
|---|---|
| OwnerPropertyID | Unique association identifier |
| OwnerID | Reference to the owner |
| PropertyID | Reference to the property |
| AssociationType | Type of owner-property association |
| EffectiveFrom | Association start date |
| EffectiveTo | Association end date, where applicable |
| AssociationStatus | Current or historical association status |
| Notes | Relevant association notes |
| CreatedAt | Record creation timestamp |
| CreatedBy | User who created the record |

The model must allow historical associations to be retained when ownership information changes.

An OwnerProperty record represents information maintained by the consultancy. It is not evidence of verified legal title.

## 5. Proposed Entity Relationship Model

The following logical relationships are proposed:

| Parent Entity | Child Entity | Cardinality | Relationship Description |
|---|---|---|---|
| Party | Customer | 1 to 0..1 | A party may have one customer role record |
| Party | Owner | 1 to 0..1 | A party may have one owner role record |
| Owner | OwnerProperty | 1 to many | An owner may have multiple property associations |
| Property | OwnerProperty | 1 to many | A property may have multiple historical owner associations |
| Customer | CustomerPreference | 1 to many | A customer may maintain multiple preference records |

A Party may have both a Customer record and an Owner record.

The Customer and Owner role records must not be created automatically merely because a Party exists. Each role should be created when the corresponding business relationship is established.

The one-to-one role relationships are proposed for the initial model. Their exact lifecycle and uniqueness rules require confirmation.

## 6. Conceptual ERD

```mermaid
erDiagram
    PARTY ||--o| CUSTOMER : "has customer role"
    PARTY ||--o| OWNER : "has owner role"

    OWNER ||--o{ OWNER_PROPERTY : "has property associations"
    PROPERTY ||--o{ OWNER_PROPERTY : "has ownership history"

    CUSTOMER ||--o{ CUSTOMER_PREFERENCE : "has preferences"

    PARTY {
        uuid PartyID PK
        string PartyType
        string DisplayName
        string PrimaryEmail
        string PrimaryPhone
        string RecordStatus
    }

    CUSTOMER {
        uuid CustomerID PK
        uuid PartyID FK
        string CustomerStatus
        date CustomerSince
    }

    OWNER {
        uuid OwnerID PK
        uuid PartyID FK
        string OwnerStatus
        date OwnerSince
    }

    OWNER_PROPERTY {
        uuid OwnerPropertyID PK
        uuid OwnerID FK
        uuid PropertyID FK
        date EffectiveFrom
        date EffectiveTo
        string AssociationStatus
    }

    PROPERTY {
        uuid PropertyID PK
        string PropertyReference
        string PropertyStatus
    }

    CUSTOMER_PREFERENCE {
        uuid PreferenceID PK
        uuid CustomerID FK
        string PreferenceType
    }
```

This is a conceptual relationship diagram. Attribute types and physical implementation details must be reconciled with the existing database design.

## 7. Business Rules

The following proposed rules apply to the shared identity model.

| Rule ID | Proposed Business Rule |
|---|---|
| DMD-BR-001 | Every Customer record must reference an existing Party record. |
| DMD-BR-002 | Every Owner record must reference an existing Party record. |
| DMD-BR-003 | A Party may have both a Customer role and an Owner role. |
| DMD-BR-004 | A Party must not have duplicate active Customer role records unless an explicitly approved business requirement supports them. |
| DMD-BR-005 | A Party must not have duplicate active Owner role records unless an explicitly approved business requirement supports them. |
| DMD-BR-006 | Common identity information must be maintained in Party. |
| DMD-BR-007 | Customer-specific information must be maintained in Customer or its related entities. |
| DMD-BR-008 | Owner-specific information must be maintained in Owner or its related entities. |
| DMD-BR-009 | Every OwnerProperty association must reference an existing Owner and Property. |
| DMD-BR-010 | Historical owner-property associations must not be overwritten when a new association is recorded. |
| DMD-BR-011 | CustomerPreference records must reference an existing Customer. |
| DMD-BR-012 | Deactivation of a Customer or Owner role must not automatically delete the underlying Party identity. |
| DMD-BR-013 | Deletion of a Party must be restricted when dependent business records require retention. |
| DMD-BR-014 | Changes to common identity information must be reflected consistently wherever the Party is used. |
| DMD-BR-015 | Party identity information must not be treated as independently verified legal identity information. |

These are proposed model-specific rules. They must be reconciled with PC-RA-005 before being incorporated into the authoritative business rules catalogue.

## 8. Example Business Scenarios

### Scenario 1 – Individual as Customer

1. A person contacts Vaishnavi Realty looking for a residential property.
2. The application creates a Party record.
3. A Customer role record is created against the Party.
4. Customer preferences are captured separately.
5. Enquiries and leads reference the appropriate customer record.

**Expected result:** One Party identity supports the customer relationship.

### Scenario 2 – Individual as Owner

1. A property owner contacts the consultancy to provide a property for sale or rent.
2. The application creates or identifies the relevant Party record.
3. An Owner role record is created against that Party.
4. The property is recorded.
5. OwnerProperty establishes the owner-property association.

**Expected result:** The owner relationship is recorded without duplicating common identity information.

### Scenario 3 – Individual as Both Customer and Owner

1. An existing Customer contacts the consultancy to provide another property for sale.
2. The user searches for the person's existing Party record.
3. The existing Party is selected.
4. An Owner role record is created if one does not already exist.
5. The new property association is recorded.

**Expected result:** One Party is associated with both Customer and Owner roles.

### Scenario 4 – Organization as Owner

1. An organization provides a residential property for sale or rental.
2. A Party record is created with PartyType set to Organization.
3. Organization-specific identity fields are recorded.
4. An Owner role record is created.
5. The property association is recorded.

**Expected result:** The model supports organization identity without requiring individual-specific name attributes.

## 9. Data Integrity and Validation Considerations

The physical design should consider the following controls:

| Control | Expected Behaviour |
|---|---|
| Party primary key | Uniquely identifies each Party |
| Customer Party foreign key | References an existing Party |
| Owner Party foreign key | References an existing Party |
| Party role uniqueness | Prevents unintended duplicate role records |
| OwnerProperty foreign keys | Require valid Owner and Property records |
| Effective date validation | Prevents invalid date ranges |
| PartyType validation | Restricts records to supported party types |
| Identity validation | Applies appropriate field requirements based on PartyType |
| Historical retention | Preserves relevant role and association history |
| Record lifecycle | Restricts deletion where dependent records require retention |

Email addresses and phone numbers should not automatically be treated as unique identity keys. Shared contact details, family contact arrangements, and organizational contact points may make such assumptions unsafe.

Duplicate detection should be handled through a defined matching and review process rather than relying exclusively on a single contact field.

## 10. Application Impact Assessment

The shared identity model affects several application areas.

| Application Module | Expected Impact |
|---|---|
| Customer Management | Customer records reference Party identity |
| Owner Management | Owner records reference Party identity |
| Property Management | Property ownership associations reference Owner |
| Enquiry Management | Enquiries identify the appropriate customer role |
| Lead Management | Leads maintain consistent customer relationships |
| Negotiation Management | Negotiating parties can be referenced consistently |
| Transaction Management | Relevant customer and owner relationships can be maintained |
| Reporting | Cross-role reporting can avoid duplicate identity counts |
| Administration | Party identity and role lifecycle controls require appropriate permissions |
| Audit History | Identity and role changes require traceable audit information |

The UI-to-data mapping must be updated to distinguish common Party fields from Customer and Owner role-specific fields.

## 11. Migration and Existing Data Considerations

If Customer and Owner information already exists in separate structures, migration into the proposed shared identity model requires a controlled approach.

The following activities should be considered:

1. Identify potential duplicate individuals and organizations.
2. Compare available identity attributes.
3. Define matching criteria and confidence levels.
4. Review ambiguous matches before merging.
5. Create or identify the appropriate Party record.
6. Associate existing Customer and Owner records with the Party.
7. Preserve existing identifiers where feasible.
8. Retain historical property and business relationships.
9. Validate record counts before and after migration.
10. Reconcile references from enquiries, leads, opportunities, negotiations, and transactions.

No automatic merging should occur solely because two records share a phone number or email address.

Migration must preserve auditability and must not silently discard historical business information.

## 12. Affected Design Artefacts

The following documents require review if this model is accepted.

| Document ID | Document | Required Action |
|---|---|---|
| PC-SD-004 | Logical Data Model and Entity Catalogue | Introduce or revise Party and role entities |
| PC-SD-005 | Entity Relationship Diagram | Update identity and role relationships |
| PC-SD-006 | Data Dictionary | Define Party and role-specific attributes |
| PC-SD-007 | Database Constraints and Integrity Design | Define role uniqueness and relationship constraints |
| PC-SD-008 | Physical Database Schema | Update proposed table and foreign key structures |
| PC-SD-009 | Database Design Consistency Review | Update DCR-001 disposition |
| PC-SD-029 | UI-to-Data Mapping Register | Map common and role-specific fields |
| PC-SD-035 | Data Model Relationship Decision Register | Record DMD-001 outcome |
| PC-SD-014 | Owner and Seller Screen Specifications | Review owner identity field mapping |
| PC-SD-015 | Customer Screen Specifications | Review customer identity field mapping |

## 13. Open Questions

The following questions require validation before the model can be finalized:

| Question ID | Question | Required Review |
|---|---|---|
| Q-001 | Can a single Party have both Customer and Owner roles? | Business validation |
| Q-002 | Must the initial release support both individual and organization parties? | Scope validation |
| Q-003 | Can an organization be both a customer and an owner? | Business validation |
| Q-004 | What identity attributes are mandatory for each PartyType? | Data validation |
| Q-005 | Should a Party support multiple phone numbers and email addresses through separate contact records? | Data design review |
| Q-006 | What is the approved duplicate detection and merge process? | Business and technical review |
| Q-007 | What retention rules apply when a Customer or Owner role is deactivated? | Governance and data retention review |
| Q-008 | How should shared family or organization contact information be represented? | Business validation |

## 14. Recommendation and Decision Status

The shared Party identity model is recommended as the preferred logical design candidate because it separates common identity information from role-specific business information.

It provides a foundation for consistent customer and owner management and reduces the risk of unnecessary duplication.

However, the design remains conditional on:

- Validation of individual and organization support.
- Confirmation of role cardinality.
- Review of existing Customer and Owner attributes.
- Reconciliation with the current ERD and physical schema.
- Confirmation of identity matching and record lifecycle rules.
- Review of affected screen and workflow specifications.

**DMD-001 status: Proposed resolution documented – Pending validation.**

No existing database structure should be replaced until the affected source artefacts have been reconciled and the proposed model has passed design review.

## 15. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 24 February 2027 | Initial shared Party identity and business role data model proposal | Draft – For Design Review and Validation |

**End of Document**
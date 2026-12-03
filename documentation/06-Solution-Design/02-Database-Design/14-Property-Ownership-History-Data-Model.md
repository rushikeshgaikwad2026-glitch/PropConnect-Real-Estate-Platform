# Property Ownership History Data Model

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-042 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Logical Data Model Design Specification |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Date | 2 March 2027 |
| Status | Draft – For Design Review and Validation |
| Related Decision | DMD-007 – Property Ownership Relationship and History |
| Related Documents | PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-007, PC-SD-008, PC-SD-009, PC-SD-035, PC-SD-036 |

---

## 1. Purpose

This document proposes the logical data model for maintaining property-to-owner relationships and their historical changes in PropConnect.

The model aims to distinguish the current recorded owner relationship from previous owner associations while preserving the history of changes.

It addresses:

- Associating properties with owners.
- Supporting multiple owners for a property where applicable.
- Recording ownership relationship start and end dates.
- Maintaining historical owner associations.
- Supporting changes to owner-property relationships.
- Preserving the distinction between business-record ownership information and legally verified title information.
- Supporting property and owner history views.

## 2. Business Context

Property consultancy operations require information about property owners and the properties associated with them.

An owner may be associated with multiple properties. A property may also have multiple recorded owners, depending on the business scenario.

Over time, the owner information associated with a property may change.

If the application simply replaces the current OwnerID on a Property record, previous associations may be lost.

A dedicated OwnerProperty relationship entity provides a way to retain historical association records.

PropConnect is intended to maintain operational information supplied to or recorded by the consultancy. Recording an owner-property association does not establish legal ownership, verify property title, or certify the accuracy of ownership documents.

## 3. Design Objectives

The proposed model must:

1. Maintain Party as the shared identity entity.
2. Maintain Owner as a business role associated with Party.
3. Maintain Property independently from Owner.
4. Support multiple owner-property associations where applicable.
5. Preserve historical relationships.
6. Record effective start and end dates.
7. Support current and historical property-owner views.
8. Prevent unintended duplicate active associations.
9. Maintain auditability of relationship changes.
10. Avoid presenting operational records as legal title verification.

## 4. Existing Entity Review

PC-SD-036 proposed a shared Party identity model and retained Owner as a business role.

The existing design also includes OwnerProperty as an association entity.

The following entities are relevant:

| Entity | Business Purpose |
|---|---|
| Party | Shared identity information |
| Owner | Owner business role |
| Property | Property information |
| OwnerProperty | Association between an owner and property |
| User | Application user responsible for recording changes |
| AuditEvent | Records relevant changes |

The OwnerProperty structure requires reconciliation to determine whether it represents a current relationship only or a full historical association record.

This document proposes using it for both current and historical relationship records.

## 5. Proposed OwnerProperty Entity

### 5.1 Entity Description

OwnerProperty represents an association between an Owner record and a Property record.

Each record describes a recorded owner-property relationship during a defined period.

The entity is intended to retain historical association records rather than physically replacing previous relationships.

### 5.2 Proposed Attributes

| Attribute | Description |
|---|---|
| OwnerPropertyID | Unique relationship identifier |
| OwnerID | Reference to the associated Owner |
| PropertyID | Reference to the associated Property |
| RelationshipType | Type of recorded association |
| OwnershipShare | Optional recorded share, where applicable and validated |
| EffectiveFrom | Start date of the recorded relationship |
| EffectiveTo | End date of the recorded relationship, where applicable |
| RelationshipStatus | Current or historical relationship status |
| RecordedByUserID | User who recorded the association |
| Notes | Additional operational notes |
| CreatedAt | Record creation timestamp |
| UpdatedAt | Last update timestamp |

The field definitions and data types must be reconciled with PC-SD-006.

OwnershipShare must not be treated as a legally verified ownership percentage.

### 5.3 Relationship Types

The following relationship types are proposed for validation:

| Relationship Type | Description |
|---|---|
| Primary Owner | Owner recorded as the primary property contact |
| Co-Owner | Additional recorded owner |
| Previous Owner | Owner associated with the property in an earlier period |
| Authorized Representative | Person recorded as an authorized property representative, subject to scope validation |

An authorized representative is not necessarily a legal owner. If this role is required, it may be better represented through a separate property representative relationship rather than the OwnerProperty entity.

## 6. Proposed Relationship Model

| Parent Entity | Child Entity | Cardinality | Description |
|---|---|---|---|
| Party | Owner | 1 to 0..1 | A Party may have an Owner role |
| Owner | OwnerProperty | 1 to many | An owner may be associated with multiple properties over time |
| Property | OwnerProperty | 1 to many | A property may have multiple owner associations over time |
| User | OwnerProperty | 1 to many | A user may record multiple owner-property associations |

Each OwnerProperty record must reference one existing Owner and one existing Property.

A property may have multiple historical owner relationships.

Whether simultaneous active owner relationships are permitted must be determined by the business rules.

## 7. Conceptual Entity Relationship Diagram

```mermaid id="2po8w1"
erDiagram
    PARTY ||--o| OWNER : "has role"
    OWNER ||--o{ OWNER_PROPERTY : "associated with"
    PROPERTY ||--o{ OWNER_PROPERTY : "has ownership records"
    USER ||--o{ OWNER_PROPERTY : "records relationship"

    PARTY {
        uuid PartyID PK
        string DisplayName
        string Email
        string Phone
    }

    OWNER {
        uuid OwnerID PK
        uuid PartyID FK
        string OwnerStatus
    }

    PROPERTY {
        uuid PropertyID PK
        string PropertyReference
        string PropertyStatus
    }

    OWNER_PROPERTY {
        uuid OwnerPropertyID PK
        uuid OwnerID FK
        uuid PropertyID FK
        string RelationshipType
        decimal OwnershipShare
        date EffectiveFrom
        date EffectiveTo
        string RelationshipStatus
        uuid RecordedByUserID FK
    }

    USER {
        uuid UserID PK
        string Username
        string AccountStatus
    }
```

The diagram represents a proposed logical relationship structure and does not establish legal title relationships.

## 8. Historical Relationship Management

The proposed model retains previous owner-property relationships.

Example:

| Owner | Property | Effective From | Effective To | Status |
|---|---|---|---|---|
| Owner A | Property P-101 | 01-Apr-2024 | 31-Dec-2025 | Historical |
| Owner B | Property P-101 | 01-Jan-2026 | NULL | Active |

The example illustrates how the application may maintain a timeline of recorded associations.

The dates are illustrative and do not represent actual ownership records.

When an owner relationship ends:

1. An authorized user initiates the change.
2. The existing relationship is reviewed.
3. The effective end date is recorded.
4. The previous relationship is retained.
5. A new OwnerProperty record is created if another owner relationship is recorded.
6. The change is captured in the audit history.

The system should not overwrite an old OwnerID or delete the historical association during an ordinary ownership update.

## 9. Proposed Relationship Statuses

| Status | Description |
|---|---|
| Active | Recorded relationship is currently active |
| Historical | Relationship period has ended |
| Pending Confirmation | Relationship has been entered but requires internal confirmation |
| Inactive | Relationship is not currently used for operational purposes |

These are proposed statuses and must be reconciled with PC-SD-031.

Pending Confirmation is an internal data-management status, not a legal verification result.

## 10. Data Integrity and Validation Considerations

| Control | Expected Behaviour |
|---|---|
| Owner foreign key | References an existing Owner |
| Property foreign key | References an existing Property |
| Primary key | Uniquely identifies each relationship |
| Effective date validation | End date must not precede start date |
| Duplicate relationship control | Prevents unintended duplicate associations |
| Active relationship control | Supports approved active relationship rules |
| Historical preservation | Retains previous relationship records |
| Audit control | Records material changes |
| Ownership share validation | Applies permitted numeric ranges where required |

If OwnershipShare is included, the business must define how multiple shares are recorded and whether totals are required to meet a specific rule.

The application must not infer or certify legal ownership from the recorded values.

## 11. Proposed Business Rules

| Rule ID | Business Rule |
|---|---|
| DMD-BR-093 | Every OwnerProperty record must reference an existing Owner. |
| DMD-BR-094 | Every OwnerProperty record must reference an existing Property. |
| DMD-BR-095 | An Owner may be associated with multiple Property records. |
| DMD-BR-096 | A Property may have multiple historical OwnerProperty records. |
| DMD-BR-097 | A recorded owner-property relationship must have an effective start date. |
| DMD-BR-098 | EffectiveTo must not precede EffectiveFrom. |
| DMD-BR-099 | Ending an owner-property relationship must preserve its historical record. |
| DMD-BR-100 | Previous owner associations must not be silently overwritten. |
| DMD-BR-101 | Duplicate active relationships must be prevented unless explicitly permitted. |
| DMD-BR-102 | Only authorized users may create or update owner-property relationships. |
| DMD-BR-103 | Material relationship changes must be auditable. |
| DMD-BR-104 | Ownership information recorded in PropConnect must not be represented as legally verified title information. |
| DMD-BR-105 | OwnershipShare, if implemented, must follow an approved validation rule. |

These are proposed model-specific rules and must be reconciled with PC-RA-005 before inclusion in the authoritative Business Rules Catalogue.

## 12. Application Impact Assessment

| Application Module | Expected Impact |
|---|---|
| Property Management | Displays current and historical owner associations |
| Owner Management | Displays associated properties and relationship history |
| Customer Management | Supports shared Party identity where a party also has a customer role |
| Reporting | Supports property-owner association reporting |
| Audit History | Records material relationship changes |
| Administration | Controls access to owner-property information |

The existing property and owner screen specifications must be reconciled with this model.

## 13. Reporting and Analytics Impact

The proposed model supports:

- Properties with recorded active owner associations.
- Properties with multiple recorded owners.
- Properties with historical owner associations.
- Properties without a recorded owner association.
- Owner-to-property association counts.
- Changes in recorded property-owner relationships over time.

Reports must distinguish recorded operational associations from legally verified ownership information.

## 14. Security and Access Control Considerations

The design must align with PC-SD-030.

- Only authorized users may create owner-property associations.
- Only authorized users may end or update relationships.
- Historical records must be protected against unauthorized changes.
- Owner contact information must follow the applicable record access rules.
- Audit history must be available only to authorized users.
- Relationship exports must follow the relevant data access permissions.

## 15. Open Design Questions

| Question ID | Question | Required Review |
|---|---|---|
| OP-001 | Can a property have multiple active recorded owners? | Business validation |
| OP-002 | Is OwnershipShare required in the initial release? | Scope validation |
| OP-003 | Must ownership shares total 100% when recorded? | Business validation |
| OP-004 | Should authorized representatives be modelled separately? | Data model validation |
| OP-005 | Which roles may end or modify owner-property associations? | Access-control validation |
| OP-006 | Is Pending Confirmation required as a relationship status? | Workflow validation |
| OP-007 | Should owner relationship changes require supporting attachments? | Business validation |
| OP-008 | What history retention requirements apply? | Governance validation |

## 16. Affected Design Artefacts

| Document ID | Document | Required Action |
|---|---|---|
| PC-SD-004 | Logical Data Model and Entity Catalogue | Confirm OwnerProperty attributes |
| PC-SD-005 | Entity Relationship Diagram | Update relationship history |
| PC-SD-006 | Data Dictionary | Reconcile field definitions |
| PC-SD-007 | Database Constraints and Integrity Design | Define date and uniqueness controls |
| PC-SD-008 | Physical Database Schema | Update relationship table design |
| PC-SD-009 | Database Design Consistency Review | Update DCR-007 disposition |
| PC-SD-014 | Owner and Seller Management Screen Specifications | Reconcile relationship history |
| PC-SD-013 | Property Management Screen Specifications | Reconcile owner associations |
| PC-SD-036 | Shared Party Identity and Business Role Data Model | Align Owner and Party relationships |
| PC-SD-035 | Data Model Relationship Decision Register | Record DMD-007 outcome |

## 17. Reconciliation and Validation Plan

The following activities are required before the model can be finalized:

1. Confirm whether multiple active recorded owners are permitted.
2. Confirm whether ownership share is required.
3. Confirm whether representative relationships need a separate entity.
4. Review the existing OwnerProperty structure.
5. Confirm effective-date and historical relationship rules.
6. Define duplicate active relationship controls.
7. Reconcile the Owner and Party model.
8. Update the logical ERD.
9. Update the data dictionary and database constraints.
10. Update the physical schema.
11. Reconcile property and owner screen specifications.
12. Record the final decision in the data model decision register.

## 18. Recommendation and Decision Status

The existing OwnerProperty entity should be retained as the dedicated association between Owner and Property.

It should support historical relationships through effective dates and relationship status rather than storing only a current owner reference.

The model must preserve the distinction between operational ownership information and legal title verification.

**DMD-007 status: Proposed resolution documented – Pending business and technical validation.**

The proposed structure must be reconciled with the shared Party model, logical ERD, data dictionary, constraints, physical schema and relevant UI specifications before implementation.

## 19. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 2 March 2027 | Initial property ownership history data model proposal | Draft – For Design Review and Validation |

**End of Document**
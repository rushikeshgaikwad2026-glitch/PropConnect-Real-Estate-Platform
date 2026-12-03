# Opportunity-to-Transaction Relationship Data Model

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-041 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Logical Data Model Design Specification |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Date | 1 March 2027 |
| Status | Draft – For Design Review and Validation |
| Related Decision | DMD-006 – Opportunity and Transaction Relationship |
| Related Documents | PC-SD-002, PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-007, PC-SD-008, PC-SD-009, PC-SD-022, PC-SD-023, PC-SD-031, PC-SD-035 |

---

## 1. Purpose

This document proposes the logical data model for the relationship between Opportunity and Transaction within PropConnect.

The design establishes how a potential real estate business opportunity progresses into a transaction record while maintaining the distinction between:

- A qualified business opportunity.
- Negotiation activity.
- Offers and counteroffers.
- An accepted offer.
- A transaction record.
- Transaction milestones and closure.

The model is intended to maintain clear business traceability and prevent premature transaction creation or misleading transaction-completion reporting.

## 2. Business Context

PropConnect supports real estate consultancy activities involving buyers, tenants, property owners and agents.

During the business lifecycle, a customer may express interest in a property and progress through qualification, property matching, site visits and negotiation.

An Opportunity represents a potential business outcome. It may involve multiple discussions and offers before an agreement is reached.

A Transaction represents the subsequent business coordination record when the business reaches the defined transaction initiation point.

These entities must remain separate because an opportunity can exist without progressing to a transaction.

Similarly, an accepted offer does not necessarily establish that legal documentation, payment, registration or final transaction completion has occurred.

## 3. Design Objectives

The proposed model must:

1. Maintain Opportunity independently from Transaction.
2. Support traceability from Transaction to its originating Opportunity.
3. Define when a Transaction may be created.
4. Preserve negotiation and offer history.
5. Avoid duplicate transaction creation.
6. Support transaction milestones and blockers.
7. Support cancelled and unsuccessful opportunities.
8. Maintain accurate transaction reporting.
9. Preserve business-record history.
10. Align with the existing workflow and status design.

## 4. Existing Entity Review

The existing logical model identifies:

| Entity | Business Purpose |
|---|---|
| Opportunity | Represents a potential real estate business outcome |
| Negotiation | Records negotiation activity |
| Offer | Records an offer or counteroffer |
| Transaction | Represents transaction coordination |
| TransactionMilestone | Records transaction progress milestones |
| TransactionBlocker | Records issues affecting transaction progression |
| Customer | Identifies the relevant business customer |
| Property | Identifies the property associated with the opportunity |

The existing ERD and database documents require reconciliation regarding the cardinality between Opportunity and Transaction and the relationship between accepted offers and transaction creation.

## 5. Proposed Relationship Decision

### 5.1 Recommended Cardinality

The recommended initial relationship is:

**One Opportunity may have zero or one primary Transaction.**

A Transaction must originate from exactly one Opportunity.

This approach supports the following business scenarios:

- An opportunity is created but does not progress.
- An opportunity progresses through negotiation.
- An offer is accepted and a transaction record is initiated.
- An opportunity is cancelled before transaction initiation.
- A transaction is created and later reaches completion or cancellation.

The one-to-zero-or-one relationship is the proposed initial design direction. It requires validation against the business's treatment of repeat transactions and multiple property outcomes.

### 5.2 Relationship Rationale

Allowing multiple transactions from one opportunity could create ambiguity in the initial operating model.

For example, if one opportunity represents a buyer's requirement for a single property, creating several transaction records against the same opportunity could lead to duplicate reporting and unclear ownership.

The proposed one-to-zero-or-one cardinality provides a controlled starting point.

If the business later supports multiple independently closable transactions from one opportunity, the relationship can be reassessed.

## 6. Proposed Entity Attributes

### 6.1 Opportunity

Opportunity represents a potential business outcome associated with a customer requirement.

Relevant proposed attributes:

| Attribute | Description |
|---|---|
| OpportunityID | Unique opportunity identifier |
| CustomerID | Relevant customer reference |
| EnquiryID | Originating enquiry reference, where applicable |
| OpportunityStatus | Current opportunity status |
| OpportunityType | Buying or renting requirement |
| ExpectedValue | Estimated business value, where applicable |
| ExpectedClosureDate | Estimated closure date |
| AssignedAgentID | Current responsible agent reference, subject to assignment-model reconciliation |
| CreatedAt | Creation timestamp |
| UpdatedAt | Last update timestamp |

The complete attribute definition remains governed by the logical data model and data dictionary.

### 6.2 Transaction

Transaction represents the business coordination record created after the defined transaction initiation condition is met.

Relevant proposed attributes:

| Attribute | Description |
|---|---|
| TransactionID | Unique transaction identifier |
| OpportunityID | Reference to the originating Opportunity |
| AcceptedOfferID | Reference to the offer that triggered transaction initiation, where applicable |
| TransactionReference | Business-readable transaction identifier |
| TransactionType | Sale or rental |
| TransactionStatus | Current transaction status |
| InitiatedAt | Transaction initiation timestamp |
| TargetCompletionDate | Planned completion date |
| ActualCompletionDate | Actual completion date, where applicable |
| ClosureReason | Reason for completion or cancellation, where applicable |
| CreatedAt | Creation timestamp |
| UpdatedAt | Last update timestamp |

The accepted-offer relationship requires reconciliation with the negotiation and offer model before implementation.

### 6.3 Offer

Offer represents a commercial proposal made during negotiation.

Relevant proposed attributes:

| Attribute | Description |
|---|---|
| OfferID | Unique offer identifier |
| NegotiationID | Associated negotiation reference |
| OfferAmount | Proposed commercial amount |
| OfferType | Initial offer or counteroffer |
| OfferStatus | Current offer status |
| SubmittedAt | Submission timestamp |
| RespondedAt | Response timestamp, where applicable |
| CreatedAt | Creation timestamp |

The offer entity must preserve previous offers and responses rather than overwrite negotiation history.

## 7. Proposed Relationship Model

| Parent Entity | Child Entity | Cardinality | Description |
|---|---|---|---|
| Opportunity | Transaction | 1 to 0..1 | An opportunity may generate one primary transaction |
| Opportunity | Negotiation | 1 to many | An opportunity may have multiple negotiation records |
| Negotiation | Offer | 1 to many | A negotiation may contain multiple offers |
| Transaction | TransactionMilestone | 1 to many | A transaction may contain multiple milestones |
| Transaction | TransactionBlocker | 1 to many | A transaction may have multiple blockers |
| Offer | Transaction | 1 to 0..1 | An accepted offer may be referenced by a transaction, subject to validation |

The Offer-to-Transaction relationship is a proposed traceability relationship. It must be validated against whether a transaction can be initiated without an accepted offer in exceptional circumstances.

## 8. Conceptual Entity Relationship Diagram

```mermaid
erDiagram
    OPPORTUNITY ||--o{ NEGOTIATION : "has negotiations"
    NEGOTIATION ||--o{ OFFER : "contains offers"
    OPPORTUNITY ||--o| TRANSACTION : "may generate"
    OFFER o|--o| TRANSACTION : "may trigger"
    TRANSACTION ||--o{ TRANSACTION_MILESTONE : "has milestones"
    TRANSACTION ||--o{ TRANSACTION_BLOCKER : "has blockers"

    OPPORTUNITY {
        uuid OpportunityID PK
        uuid CustomerID FK
        string OpportunityStatus
        string OpportunityType
        decimal ExpectedValue
        date ExpectedClosureDate
    }

    NEGOTIATION {
        uuid NegotiationID PK
        uuid OpportunityID FK
        string NegotiationStatus
    }

    OFFER {
        uuid OfferID PK
        uuid NegotiationID FK
        decimal OfferAmount
        string OfferStatus
        datetime SubmittedAt
    }

    TRANSACTION {
        uuid TransactionID PK
        uuid OpportunityID FK
        uuid AcceptedOfferID FK
        string TransactionReference
        string TransactionStatus
        datetime InitiatedAt
        date TargetCompletionDate
        datetime ActualCompletionDate
    }

    TRANSACTION_MILESTONE {
        uuid TransactionMilestoneID PK
        uuid TransactionID FK
        string MilestoneName
        string MilestoneStatus
    }

    TRANSACTION_BLOCKER {
        uuid TransactionBlockerID PK
        uuid TransactionID FK
        string BlockerDescription
        string BlockerStatus
    }
```

The diagram is conceptual. Exact foreign-key constraints, optionality and cardinality must be reconciled with the consolidated ERD and physical schema.

## 9. Transaction Initiation Conditions

A Transaction should not be created merely because an Opportunity exists.

The proposed transaction initiation process requires:

1. An existing Opportunity.
2. A relevant property or property outcome.
3. A completed negotiation outcome.
4. An accepted offer, where the applicable business process requires one.
5. Authorization to initiate transaction coordination.
6. Validation that a transaction does not already exist for the Opportunity.

The application should validate the applicable conditions before creating the Transaction record.

The exact mandatory conditions must be confirmed through business validation.

## 10. Proposed Opportunity Lifecycle

The following states are proposed for consideration:

| Status | Description |
|---|---|
| Open | Opportunity is active |
| Qualified | Opportunity meets the defined qualification criteria |
| In Progress | Business activities are underway |
| Negotiation | Opportunity has entered negotiation |
| Won | Opportunity has achieved its defined successful outcome |
| Lost | Opportunity did not result in a successful outcome |
| On Hold | Opportunity is temporarily paused |
| Cancelled | Opportunity has been cancelled |

The relationship between Won and Transaction creation requires particular attention.

The system must define whether Won is set at accepted-offer stage or after another business milestone.

## 11. Proposed Transaction Lifecycle

| Status | Description |
|---|---|
| Initiated | Transaction record has been created |
| In Progress | Transaction coordination is ongoing |
| Blocked | A material blocker prevents progression |
| Completed | Defined business completion criteria have been met |
| Cancelled | Transaction coordination has been cancelled |

These statuses are proposed and must be reconciled with PC-SD-031.

A Transaction must not be marked Completed solely because an offer was accepted.

Completion criteria must be explicitly defined and validated.

## 12. Business Scenarios

### Scenario 1 – Opportunity Does Not Progress

1. An opportunity is created.
2. The customer evaluates available properties.
3. The customer decides not to proceed.
4. The opportunity is marked Lost or Cancelled.
5. No Transaction is created.

**Expected result:** The opportunity remains traceable without generating an unnecessary transaction record.

### Scenario 2 – Offer Accepted and Transaction Initiated

1. An opportunity progresses to negotiation.
2. An offer is submitted.
3. The offer is reviewed.
4. The offer is accepted.
5. An authorized user initiates transaction coordination.
6. A Transaction record is created.
7. The accepted offer is referenced.
8. Transaction milestones and blockers are tracked independently.

**Expected result:** The transaction can be traced to the originating opportunity and accepted offer.

### Scenario 3 – Accepted Offer Does Not Complete

1. An offer is accepted.
2. A Transaction is initiated.
3. A blocker arises.
4. Transaction progress is paused.
5. The issue is reviewed.
6. The transaction either resumes or is cancelled.

**Expected result:** The accepted offer and transaction initiation remain recorded even if the transaction does not complete.

### Scenario 4 – Duplicate Transaction Creation Attempt

1. A Transaction already exists for an Opportunity.
2. A user attempts to initiate another Transaction.
3. The system checks the existing relationship.
4. The duplicate creation request is rejected or directed to the existing record.

**Expected result:** The proposed one-to-zero-or-one relationship is enforced.

## 13. Proposed Business Rules

| Rule ID | Business Rule |
|---|---|
| DMD-BR-079 | Every Transaction must reference one existing Opportunity. |
| DMD-BR-080 | An Opportunity may have no more than one primary Transaction under the proposed initial model. |
| DMD-BR-081 | A Transaction must not be created for a non-existent Opportunity. |
| DMD-BR-082 | Transaction creation must satisfy the applicable initiation conditions. |
| DMD-BR-083 | A transaction creation request must check for an existing transaction. |
| DMD-BR-084 | Where an accepted offer is required, the Transaction must reference the relevant accepted Offer. |
| DMD-BR-085 | Previous Offer records must be retained when a new counteroffer is created. |
| DMD-BR-086 | An accepted offer must not automatically imply transaction completion. |
| DMD-BR-087 | Transaction status must be managed independently of Opportunity status. |
| DMD-BR-088 | Transaction completion must satisfy defined business completion criteria. |
| DMD-BR-089 | A cancelled Transaction must retain its historical record. |
| DMD-BR-090 | Transaction milestones must reference an existing Transaction. |
| DMD-BR-091 | Transaction blockers must reference an existing Transaction. |
| DMD-BR-092 | Material changes to Opportunity and Transaction relationships must be auditable. |

These proposed rules must be reconciled with PC-RA-005 before inclusion in the authoritative Business Rules Catalogue.

## 14. Data Integrity and Constraint Considerations

| Control | Expected Behaviour |
|---|---|
| Transaction primary key | Uniquely identifies each transaction |
| Opportunity foreign key | Requires an existing opportunity |
| Opportunity uniqueness | Prevents multiple primary transactions under the proposed model |
| Accepted offer reference | References a valid offer where applicable |
| Offer validation | Ensures the referenced offer belongs to the relevant opportunity's negotiation chain |
| Transaction status | Uses controlled status values |
| Milestone foreign key | Requires an existing transaction |
| Blocker foreign key | Requires an existing transaction |
| Completion validation | Requires defined completion conditions |
| Audit controls | Records material relationship and status changes |

The accepted offer must belong to a negotiation associated with the same Opportunity as the Transaction.

This cross-entity consistency requirement must be enforced through appropriate application or database-supported validation.

## 15. Reporting and Analytics Impact

The proposed relationship supports:

| Reporting Area | Potential Measure |
|---|---|
| Opportunity Conversion | Opportunities that progress to transaction |
| Transaction Initiation | Transactions created during a period |
| Transaction Completion | Transactions meeting defined completion criteria |
| Opportunity Loss | Opportunities that do not progress |
| Offer Acceptance | Accepted offers by period |
| Transaction Duration | Time between initiation and completion |
| Transaction Blockers | Open blockers by transaction |
| Transaction Cancellation | Cancelled transaction count and reasons |

The numerator, denominator, date basis and exclusion rules for conversion metrics must be defined in the reporting specifications.

An accepted offer must not be counted as a completed transaction.

## 16. Security and Access Control Considerations

The design must align with PC-SD-030.

- Only authorized users may initiate transactions.
- Users may view transactions according to their record access scope.
- Offer and negotiation details must be protected according to business permissions.
- Transaction cancellation must require appropriate authorization.
- Completed transactions must be protected from unauthorized modification.
- Material status changes must be recorded in the audit history.
- Transaction history must remain available to authorized users.

## 17. Application Impact Assessment

| Application Module | Expected Impact |
|---|---|
| Opportunity Management | Maintains the originating business opportunity |
| Negotiation Management | Maintains negotiation and offer history |
| Transaction Management | Creates and manages transaction records |
| Dashboard | Displays opportunity and transaction progression |
| Reporting | Supports conversion and transaction performance reporting |
| Audit History | Records important opportunity and transaction changes |

The related screen specifications must be reconciled with the final relationship model.

## 18. Open Design Questions

| Question ID | Question | Required Review |
|---|---|---|
| OT-001 | Can one Opportunity generate more than one transaction in any supported business scenario? | Business validation |
| OT-002 | Is an accepted Offer mandatory before transaction initiation? | Business validation |
| OT-003 | Which user roles may initiate a transaction? | Access-control validation |
| OT-004 | What precise event changes an Opportunity to Won? | Workflow validation |
| OT-005 | Can a Transaction be initiated without a formal Offer record? | Business validation |
| OT-006 | Can a cancelled Transaction be reopened? | Workflow validation |
| OT-007 | Should the accepted offer be mandatory or optional in the Transaction table? | Data model validation |
| OT-008 | What constitutes completed transaction coordination within PropConnect's scope? | Business validation |
| OT-009 | How should multiple property outcomes be represented? | Data model validation |
| OT-010 | Should transaction cancellation automatically update the originating Opportunity? | Workflow validation |

## 19. Affected Design Artefacts

| Document ID | Document | Required Action |
|---|---|---|
| PC-SD-004 | Logical Data Model and Entity Catalogue | Confirm Opportunity and Transaction relationship |
| PC-SD-005 | Entity Relationship Diagram | Reconcile cardinality and foreign keys |
| PC-SD-006 | Data Dictionary | Reconcile Opportunity and Transaction attributes |
| PC-SD-007 | Database Constraints and Integrity Design | Define uniqueness and cross-entity controls |
| PC-SD-008 | Physical Database Schema | Update proposed relationship constraints |
| PC-SD-009 | Database Design Consistency Review | Update DCR-006 disposition |
| PC-SD-022 | Negotiation Management Screen Specifications | Reconcile offer and negotiation behaviour |
| PC-SD-023 | Transaction Management Screen Specifications | Reconcile transaction initiation and lifecycle |
| PC-SD-031 | Business Workflow Status and Transition Matrix | Align Opportunity and Transaction transitions |
| PC-SD-035 | Data Model Relationship Decision Register | Record DMD-006 outcome |

## 20. Reconciliation and Validation Plan

The following activities are required before the model can be finalized:

1. Validate the one-to-zero-or-one Opportunity-to-Transaction cardinality.
2. Confirm the accepted-offer requirement.
3. Define transaction initiation conditions.
4. Define Opportunity Won criteria.
5. Confirm the Transaction completion criteria.
6. Reconcile the Negotiation and Offer relationships.
7. Define uniqueness and foreign-key constraints.
8. Reconcile transaction statuses with PC-SD-031.
9. Update the logical ERD.
10. Update the data dictionary and physical schema.
11. Reconcile related screen specifications.
12. Record the final decision in the data model decision register.

## 21. Recommendation and Decision Status

A separate Transaction entity linked to Opportunity is recommended.

The preferred initial relationship is one Opportunity to zero or one primary Transaction, with each Transaction linked to exactly one Opportunity.

Where required by the business process, the Transaction should also reference the accepted Offer that initiated transaction coordination.

This approach provides traceability while preventing duplicate transaction records and preserving the distinction between opportunity progression, offer acceptance and transaction completion.

**DMD-006 status: Proposed resolution documented – Pending business and technical validation.**

The design must be reconciled with the logical data model, ERD, data dictionary, database constraints, physical schema, negotiation specifications, transaction specifications and workflow matrix before implementation.

## 22. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 1 March 2027 | Initial Opportunity-to-Transaction relationship data model proposal | Draft – For Design Review and Validation |

**End of Document**
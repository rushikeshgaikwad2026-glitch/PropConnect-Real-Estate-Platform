# Negotiation and Offer Relationship Data Model

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-048 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Logical Data Model Design Specification |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Date | 8 March 2027 |
| Status | Draft – For Design Review and Validation |
| Related Decision | DMD-013 – Negotiation and Offer Relationship |
| Related Documents | PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-007, PC-SD-008, PC-SD-009, PC-SD-022, PC-SD-023, PC-SD-031, PC-SD-035, PC-SD-039, PC-SD-041 |

---

## 1. Purpose

This document proposes the logical data model for managing the relationship between Negotiation and Offer records in PropConnect.

The design establishes how multiple offers and counteroffers can be associated with a negotiation while preserving the history of proposed commercial terms and decisions.

It also defines the relationship between an accepted offer and a subsequent transaction, subject to the existing Opportunity-to-Transaction design in PC-SD-041.

## 2. Business Context

During a residential property transaction, a customer and property owner may discuss different commercial terms before reaching an agreement in principle.

For example:

1. A buyer communicates an initial offer.
2. The offer is recorded.
3. The seller responds with different proposed terms.
4. The buyer submits a revised offer.
5. The seller accepts or rejects the revised offer.
6. The consultancy records the outcome.
7. A transaction record may subsequently be initiated where applicable.

A negotiation may therefore contain multiple offer records.

If the application stores only one offer directly on the Negotiation entity, earlier proposed terms may be overwritten or lost.

A separate Offer entity associated with Negotiation provides a structured way to preserve this history.

PropConnect records operational negotiation information. It does not create or certify a legally binding agreement, execute contracts, or verify payment completion.

## 3. Design Objectives

The proposed design should:

1. Separate negotiation records from individual offer records.
2. Support multiple offers within one negotiation.
3. Preserve original and revised offer details.
4. Support buyer and seller counteroffers.
5. Record the party or authorized representative submitting an offer.
6. Maintain offer status and decision history.
7. Identify the final accepted offer, where applicable.
8. Prevent multiple conflicting accepted offers within the same negotiation.
9. Support transaction initiation from an accepted offer.
10. Maintain auditability of negotiation and offer changes.

## 4. Entity Responsibilities

| Entity | Responsibility |
|---|---|
| Opportunity | Represents the business opportunity being pursued |
| Negotiation | Represents a negotiation context associated with an opportunity |
| Offer | Represents an individual proposed set of commercial terms |
| Party | Represents the shared identity of the participating individual |
| Customer | Represents the customer business role |
| Owner | Represents the property owner business role |
| Transaction | Represents the subsequent operational transaction record |
| AuditEvent | Records relevant negotiation and offer changes |

The final design must maintain consistency with the shared Party identity model in PC-SD-036.

## 5. Negotiation Entity

### 5.1 Entity Description

Negotiation represents a structured negotiation context for a business opportunity.

It provides the parent record under which multiple offers and counteroffers can be recorded.

### 5.2 Proposed Attributes

| Attribute | Description |
|---|---|
| NegotiationID | Unique negotiation identifier |
| OpportunityID | Reference to the associated Opportunity |
| PropertyID | Optional reference to the property being negotiated |
| NegotiationStatus | Current negotiation status |
| StartedAt | Date and time negotiation began |
| ClosedAt | Date and time negotiation ended, where applicable |
| Outcome | Recorded negotiation outcome |
| AssignedAgentProfileID | Agent responsible for coordination, where applicable |
| Notes | General negotiation notes |
| CreatedAt | Record creation timestamp |
| CreatedByUserID | User responsible for creation |
| UpdatedAt | Last update timestamp |
| UpdatedByUserID | User responsible for latest update |

The final property relationship must be reconciled with OpportunityProperty and the existing opportunity data model.

### 5.3 Negotiation Responsibilities

Negotiation should:

- Maintain the overall negotiation context.
- Associate the negotiation with the relevant opportunity.
- Maintain a collection of offer records.
- Track the overall negotiation status.
- Record the outcome.
- Provide a reference for subsequent transaction initiation.

Negotiation should not store every offer amount or counteroffer as repeated columns.

## 6. Offer Entity

### 6.1 Entity Description

Offer represents an individual commercial proposal made during a negotiation.

Each Offer record captures a specific set of proposed terms.

A revised proposal should create a new Offer record rather than overwrite an earlier offer.

### 6.2 Proposed Attributes

| Attribute | Description |
|---|---|
| OfferID | Unique offer identifier |
| NegotiationID | Reference to the associated Negotiation |
| OfferReference | Human-readable offer reference |
| SubmittedByPartyID | Party submitting the offer, where available |
| SubmittedByRole | Role of the submitting party |
| OfferType | Initial offer or counteroffer |
| ParentOfferID | Optional reference to the offer being countered |
| ProposedAmount | Proposed commercial amount |
| CurrencyCode | Currency used for the proposed amount |
| ProposedTerms | Description of relevant commercial terms |
| SubmittedAt | Date and time the offer was submitted |
| ValidUntil | Optional offer validity date |
| OfferStatus | Current offer status |
| DecisionAt | Date and time a decision was recorded |
| DecisionReason | Optional reason for rejection or withdrawal |
| CreatedAt | Record creation timestamp |
| CreatedByUserID | User responsible for recording the offer |
| UpdatedAt | Last update timestamp |
| UpdatedByUserID | User responsible for the latest update |

The proposed amount and terms represent recorded proposals, not verified transaction values.

## 7. Proposed Relationship Model

| Parent Entity | Child Entity | Cardinality | Description |
|---|---|---|---|
| Opportunity | Negotiation | 1 to 0..many | An opportunity may have multiple negotiation records over its lifecycle |
| Negotiation | Offer | 1 to 0..many | A negotiation may contain multiple offers |
| Offer | Offer | 1 to 0..many | An offer may have multiple counteroffers referencing it |
| Party | Offer | 1 to 0..many | A party may submit multiple offers |
| Negotiation | Transaction | 1 to 0..1 | A negotiation may result in one transaction under the proposed initial model |
| Offer | Transaction | 1 to 0..1 | An accepted offer may be referenced by one transaction |

The relationship between Negotiation and Transaction must be reconciled with PC-SD-041, which proposes Opportunity as the primary transaction-originating relationship.

The final design should avoid maintaining conflicting transaction relationships.

## 8. Conceptual Entity Relationship Diagram

```mermaid id="no8f3k"
erDiagram
    OPPORTUNITY ||--o{ NEGOTIATION : "has"
    NEGOTIATION ||--o{ OFFER : "contains"
    OFFER o|--o{ OFFER : "may be countered by"
    PARTY ||--o{ OFFER : "submits"
    OFFER o|--o| TRANSACTION : "may be accepted into"

    OPPORTUNITY {
        uuid OpportunityID PK
        string OpportunityStatus
    }

    NEGOTIATION {
        uuid NegotiationID PK
        uuid OpportunityID FK
        string NegotiationStatus
        string Outcome
        datetime StartedAt
        datetime ClosedAt
    }

    OFFER {
        uuid OfferID PK
        uuid NegotiationID FK
        uuid SubmittedByPartyID FK
        uuid ParentOfferID FK
        decimal ProposedAmount
        string OfferType
        string OfferStatus
        datetime SubmittedAt
    }

    PARTY {
        uuid PartyID PK
        string DisplayName
    }

    TRANSACTION {
        uuid TransactionID PK
        uuid OpportunityID FK
        uuid AcceptedOfferID FK
        string TransactionStatus
    }
```

This diagram is conceptual. The final physical model must resolve the exact transaction relationship and referential integrity constraints.

## 9. Offer and Counteroffer Management

A new offer must create a separate Offer record.

Where a counteroffer is submitted, the new record should reference the earlier offer through ParentOfferID.

Illustrative example:

| Offer | Offer Type | Proposed Amount | Parent Offer | Status |
|---|---|---:|---|---|
| OFF-001 | Initial Offer | ₹90,00,000 | — | Countered |
| OFF-002 | Counteroffer | ₹95,00,000 | OFF-001 | Countered |
| OFF-003 | Counteroffer | ₹92,50,000 | OFF-002 | Accepted |

The values and sequence are illustrative only.

This structure provides:

- Preservation of earlier offers.
- Visibility of counteroffer relationships.
- A record of proposed commercial terms.
- A clear reference to the offer that received a decision.

The latest offer must not automatically be treated as accepted.

## 10. Proposed Offer Statuses

| Offer Status | Description |
|---|---|
| Draft | Offer is being prepared |
| Submitted | Offer has been formally recorded as submitted |
| Countered | A counteroffer has been made in response |
| Accepted | Offer has been recorded as accepted |
| Rejected | Offer has been rejected |
| Withdrawn | Offer has been withdrawn |
| Expired | Offer validity period has ended without acceptance |

These statuses must be reconciled with PC-SD-031.

A status transition must follow the approved workflow rules.

## 11. Proposed Negotiation Statuses

| Negotiation Status | Description |
|---|---|
| Not Started | Negotiation has not commenced |
| In Progress | Negotiation is ongoing |
| Awaiting Response | A response to a submitted offer is pending |
| Accepted | A final offer has been recorded as accepted |
| Unsuccessful | Negotiation concluded without an accepted offer |
| Withdrawn | Negotiation was withdrawn |
| Closed | Negotiation has been closed operationally |

The final status catalogue must be reconciled with the existing negotiation workflow.

## 12. Accepted Offer and Transaction Relationship

An accepted offer may provide the basis for initiating a Transaction record.

The following distinction is essential:

- Offer acceptance represents a recorded commercial decision.
- Transaction creation represents initiation of the subsequent operational transaction process.
- Transaction completion represents the recorded completion of the consultancy's defined operational process.

These events are not interchangeable.

PC-SD-041 proposes that a Transaction references its originating Opportunity and optionally its accepted Offer.

This document recommends retaining that structure as the primary relationship.

A direct NegotiationID reference on Transaction should be considered optional and should not create a second conflicting source of transaction origin.

The final implementation should enforce that the accepted offer belongs to the same Opportunity context as the originating Transaction.

## 13. Data Integrity and Validation Considerations

| Control | Proposed Behaviour |
|---|---|
| Negotiation reference | Every Offer must reference an existing Negotiation |
| Opportunity reference | Negotiation must reference an existing Opportunity |
| Offer reference | OfferReference must be unique within the agreed scope |
| ParentOfferID | Must reference an existing Offer in the same Negotiation |
| Counteroffer relationship | A counteroffer must reference the offer it responds to, where applicable |
| Offer amount | Must follow approved numeric and currency validation |
| Decision validation | Accepted or rejected offers must have a valid decision context |
| Accepted offer | Conflicting accepted offers within one negotiation must be prevented |
| Historical preservation | Earlier offers must not be overwritten |
| Transaction linkage | Accepted offer must belong to the transaction's originating opportunity context |
| Audit | Material offer and negotiation changes must be auditable |

The model must also define how expired, withdrawn and rejected offers interact with the overall Negotiation status.

## 14. Proposed Business Rules

| Rule ID | Business Rule |
|---|---|
| DMD-BR-163 | A Negotiation must reference an existing Opportunity. |
| DMD-BR-164 | A Negotiation may contain multiple Offer records. |
| DMD-BR-165 | Every Offer must reference an existing Negotiation. |
| DMD-BR-166 | A revised offer must be recorded as a new Offer record. |
| DMD-BR-167 | A counteroffer should reference the Offer to which it responds. |
| DMD-BR-168 | An Offer must identify the submitting party or an approved submitting actor. |
| DMD-BR-169 | Offer status changes must follow the approved workflow transition rules. |
| DMD-BR-170 | Earlier offers must remain available for historical reference. |
| DMD-BR-171 | Conflicting accepted offers within the same Negotiation must be prevented. |
| DMD-BR-172 | An accepted Offer may be referenced by a subsequent Transaction. |
| DMD-BR-173 | An accepted Offer must belong to the same Opportunity context as the originating Transaction. |
| DMD-BR-174 | Offer acceptance must not automatically indicate legal agreement execution or transaction completion. |
| DMD-BR-175 | Material negotiation and offer changes must be auditable. |

These are proposed model-specific rules and must be reconciled with PC-RA-005 before inclusion in the authoritative Business Rules Catalogue.

## 15. Application Impact Assessment

| Application Module | Expected Impact |
|---|---|
| Opportunity Management | Provides the negotiation context |
| Negotiation Management | Maintains negotiation records and overall outcomes |
| Offer Management | Maintains individual offers and counteroffers |
| Transaction Management | References the accepted offer where applicable |
| Audit History | Records relevant negotiation and offer changes |
| Reporting | Supports negotiation and offer analysis |

PC-SD-022 and PC-SD-023 must be reconciled with this model.

## 16. Reporting and Analytics Impact

The proposed model supports:

- Negotiations by current status.
- Number of offers per negotiation.
- Counteroffer counts.
- Accepted and rejected offer trends.
- Time between offer submission and decision.
- Negotiation outcomes by property or agent.
- Opportunities progressing to transaction initiation.
- Historical offer amount analysis.

Reports must distinguish proposed offer amounts from actual transaction amounts.

No conversion rate, average negotiation duration or performance target is assumed.

## 17. Security and Data Governance Considerations

Offer and negotiation information may contain commercially sensitive information.

The design should:

- Restrict access to offer amounts and terms.
- Apply role-based permissions to offer creation and decisions.
- Prevent unauthorized alteration of submitted offers.
- Preserve previous offers and decisions.
- Record material changes in AuditEvent.
- Avoid representing operational offer records as legally executed agreements.
- Apply approved retention and export controls.

## 18. Open Design Questions

| Question ID | Question | Required Review |
|---|---|---|
| OP-001 | Can an Opportunity have multiple independent Negotiation records? | Business validation |
| OP-002 | Must every counteroffer reference a ParentOfferID? | Business validation |
| OP-003 | Can a negotiation contain multiple accepted offers under exceptional circumstances? | Business validation |
| OP-004 | Should Offer status history use the shared StatusHistory model? | Data model validation |
| OP-005 | Should a Negotiation have a direct Transaction reference? | Technical validation |
| OP-006 | Which roles may submit, accept, reject or withdraw offers? | Access-control validation |
| OP-007 | Which commercial terms must be structured fields rather than free text? | Requirements validation |
| OP-008 | Should offer expiry automatically change Offer status? | Workflow validation |

## 19. Affected Design Artefacts

| Document ID | Document | Required Action |
|---|---|---|
| PC-SD-004 | Logical Data Model and Entity Catalogue | Confirm Negotiation and Offer responsibilities |
| PC-SD-005 | Entity Relationship Diagram | Update Negotiation and Offer relationships |
| PC-SD-006 | Data Dictionary | Reconcile Offer and Negotiation attributes |
| PC-SD-007 | Database Constraints and Integrity Design | Define counteroffer and acceptance controls |
| PC-SD-008 | Physical Database Schema | Update table relationships |
| PC-SD-009 | Database Design Consistency Review | Update DCR-013 disposition |
| PC-SD-022 | Negotiation Management Screen Specifications | Align offer and counteroffer behaviour |
| PC-SD-023 | Transaction Management Screen Specifications | Align accepted offer linkage |
| PC-SD-031 | Business Workflow Status and Transition Matrix | Reconcile negotiation and offer statuses |
| PC-SD-039 | Audit Event and Activity History Data Model | Align audit requirements |
| PC-SD-041 | Opportunity-to-Transaction Relationship Data Model | Confirm transaction origin and accepted offer relationship |
| PC-SD-046 | Business Entity Status History Data Model | Align offer and negotiation status history |
| PC-SD-035 | Data Model Relationship Decision Register | Record DMD-013 outcome |

## 20. Reconciliation and Validation Plan

Before finalizing the design:

1. Confirm whether an Opportunity may have multiple Negotiation records.
2. Confirm counteroffer chain behaviour.
3. Validate Offer and Negotiation status values.
4. Confirm the accepted-offer decision rules.
5. Define controls for multiple accepted offers.
6. Reconcile the Opportunity-to-Transaction relationship.
7. Confirm whether Transaction requires a direct Negotiation reference.
8. Align offer history with StatusHistory and AuditEvent.
9. Update the logical data model and ERD.
10. Update the data dictionary and database constraints.
11. Reconcile the physical database schema.
12. Update the negotiation and transaction screen specifications.
13. Record the final decision in the data model decision register.

## 21. Recommendation and Decision Status

Maintain Negotiation and Offer as separate entities.

A Negotiation should contain multiple Offer records, with counteroffers linked to the preceding offer through ParentOfferID.

Earlier offers must be preserved rather than overwritten.

The accepted Offer may be referenced by a subsequent Transaction, while the Transaction should retain the originating Opportunity relationship established in PC-SD-041.

**DMD-013 status: Proposed resolution documented – Pending business and technical validation.**

The design must be reconciled with the Opportunity, Transaction, workflow status, audit, data dictionary and physical database models before implementation.

## 22. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 8 March 2027 | Initial Negotiation and Offer Relationship Data Model | Draft – For Design Review and Validation |

**End of Document**
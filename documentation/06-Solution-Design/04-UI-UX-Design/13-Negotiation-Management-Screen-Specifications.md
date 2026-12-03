# Negotiation Management Screen Specifications

## Document Control

| Attribute | Details |
|---|---|
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Document ID | PC-SD-022 |
| Document Name | Negotiation Management Screen Specifications |
| Version | 1.0 |
| Date | 10 February 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Document Status | Draft – For Design Review |
| Related Documents | PC-RA-003, PC-RA-004, PC-RA-005, PC-RA-006, PC-RA-007, PC-SD-002, PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-008, PC-SD-010, PC-SD-011, PC-SD-017, PC-SD-018, PC-SD-019, PC-SD-020, PC-SD-021 |

---

## 1. Purpose

This document defines the screen-level UI specifications for Negotiation Management within PropConnect.

The module enables authorized users to initiate and maintain negotiation records, capture offers and counteroffers, track negotiation status, record discussion outcomes and monitor progression towards a potential transaction.

It provides structured visibility into commercial discussions associated with a customer and property.

## 2. Business Context

After property identification and site visits, a customer may express interest in proceeding with a property.

The consultancy may then coordinate commercial discussions between the customer and the property owner or authorized representative.

These discussions may involve:

- Initial customer offers.
- Owner responses.
- Counteroffers.
- Proposed price changes.
- Rental or sale terms.
- Negotiation notes.
- Acceptance or rejection.
- Withdrawal.
- Negotiation closure.

PropConnect will maintain a structured negotiation history to support transparency and continuity between agents and managers.

The system will record information entered by authorized users. It will not independently verify whether an offer or agreement is legally binding.

## 3. Scope

### 3.1 In Scope

- Negotiation record creation.
- Customer and property association.
- Opportunity association.
- Negotiation participant information.
- Offer creation.
- Counteroffer recording.
- Offer amount and commercial term tracking.
- Negotiation status management.
- Negotiation discussion notes.
- Negotiation history.
- Acceptance and rejection recording.
- Negotiation closure.
- Progression towards transaction tracking.

### 3.2 Out of Scope

- Legally binding contract generation.
- Electronic signatures.
- Legal document preparation.
- Legal or title verification.
- Payment collection.
- Escrow management.
- Loan or mortgage processing.
- Tax calculations.
- Automated valuation.
- Automated negotiation recommendations.
- Commission calculation.
- Dispute resolution.

## 4. Screen Inventory

| Screen ID | Screen Name | Purpose |
|---|---|---|
| SCR-073 | Negotiation Dashboard | View negotiation summaries |
| SCR-074 | Negotiation List | Search and manage negotiation records |
| SCR-075 | Create Negotiation | Initiate a negotiation record |
| SCR-076 | Negotiation Details | View negotiation information and history |
| SCR-077 | Edit Negotiation | Update permitted negotiation details |
| SCR-078 | Offer and Counteroffer Management | Create and manage offers |
| SCR-079 | Create Offer | Record a new offer or counteroffer |
| SCR-080 | Offer Details | Review offer information and status |
| SCR-081 | Record Negotiation Outcome | Capture acceptance, rejection or withdrawal |
| SCR-082 | Negotiation History | Review historical negotiation activity |

## 5. User Roles and Access

| User Role | Proposed Access |
|---|---|
| Business Owner / Sponsor | View authorized negotiation summaries |
| Sales Manager | Review and manage negotiations within permitted scope |
| Real Estate Agent | Manage assigned negotiation records |
| Operations Coordinator | View permitted negotiation information |
| System Administrator | Manage relevant system configuration |

Offer amounts and negotiation notes may contain commercially sensitive information. Access must be controlled by role and business responsibility.

## 6. Negotiation Dashboard – SCR-073

### 6.1 Purpose

Provides an overview of active and completed negotiation activities.

### 6.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Negotiations                                [+ Create Negotiation]|
+----------------------------------------------------------------+
| Active | Awaiting Response | Accepted | Rejected | Closed       |
+----------------------------------------------------------------+
| My Negotiations                         | Team Negotiations     |
+----------------------------------------------------------------+
| Recent Negotiations                                              |
| Customer | Property | Latest Offer | Agent | Status              |
+----------------------------------------------------------------+
| Awaiting Response                                                |
| Property | Offer Amount | Submitted Date | Responsible Agent     |
+----------------------------------------------------------------+
| Recently Updated                                                 |
+----------------------------------------------------------------+
```

### 6.3 Dashboard Indicators

| Indicator ID | Indicator | Description |
|---|---|---|
| NDB-001 | Active Negotiations | Negotiations currently in progress |
| NDB-002 | Awaiting Response | Negotiations awaiting a response |
| NDB-003 | Accepted Offers | Offers recorded as accepted |
| NDB-004 | Rejected Offers | Offers recorded as rejected |
| NDB-005 | Closed Negotiations | Negotiations no longer active |
| NDB-006 | My Negotiations | Negotiations assigned to the logged-in agent |

### 6.4 Dashboard Behaviour

- Display negotiation information according to user permissions.
- Allow users to navigate to individual negotiation records.
- Distinguish active negotiations from completed or closed records.
- Use the latest recorded offer information.
- Dashboard totals must follow agreed status definitions.
- Avoid treating accepted offers as completed transactions.

## 7. Negotiation List – SCR-074

### 7.1 Purpose

Provides a searchable and filterable view of negotiation records.

### 7.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Negotiations                                [+ Create Negotiation]|
+----------------------------------------------------------------+
| Search... [Status] [Agent] [Property] [Date Range]               |
| [Customer] [Outcome]                            [Clear Filters]  |
+----------------------------------------------------------------+
| Negotiation ID | Customer | Property | Latest Offer | Status     |
|----------------------------------------------------------------|
| NEG-001        | Example  | Property A | Amount     | Active     |
| NEG-002        | Example  | Property B | Amount     | Accepted   |
+----------------------------------------------------------------+
|                         Pagination                             |
+----------------------------------------------------------------+
```

### 7.3 Screen Elements

| Element ID | Element | Description |
|---|---|---|
| NLS-001 | Page Header | Display negotiation title |
| NLS-002 | Create Negotiation | Open creation form |
| NLS-003 | Search Field | Search negotiation records |
| NLS-004 | Status Filter | Filter negotiation status |
| NLS-005 | Agent Filter | Filter responsible agent |
| NLS-006 | Property Filter | Filter associated property |
| NLS-007 | Customer Filter | Filter associated customer |
| NLS-008 | Date Range | Filter negotiation period |
| NLS-009 | Outcome Filter | Filter negotiation outcome |
| NLS-010 | Negotiation Table | Display matching records |
| NLS-011 | Row Actions | View or edit authorized records |
| NLS-012 | Pagination | Navigate results |

### 7.4 Proposed Table Columns

| Column | Description |
|---|---|
| Negotiation ID | Unique negotiation reference |
| Customer | Associated customer |
| Property | Associated property |
| Opportunity | Related opportunity, where applicable |
| Latest Offer | Latest recorded offer amount |
| Assigned Agent | Responsible agent |
| Last Updated | Latest activity timestamp |
| Negotiation Status | Current negotiation status |
| Outcome | Recorded negotiation outcome |
| Actions | Available operations |

## 8. Create Negotiation – SCR-075

### 8.1 Purpose

Allows an authorized user to create a negotiation record for a customer and property.

### 8.2 Form Sections

1. Negotiation Information.
2. Customer Information.
3. Property Information.
4. Opportunity Association.
5. Participants.
6. Assignment.
7. Negotiation Notes.

### 8.3 Negotiation Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| NGF-001 | Negotiation ID | System Generated | Yes | Unique negotiation reference |
| NGF-002 | Negotiation Title | Text | Yes | Short negotiation description |
| NGF-003 | Negotiation Type | Dropdown | Yes | Sale or rental negotiation |
| NGF-004 | Negotiation Start Date | System Generated | Yes | Record creation date |
| NGF-005 | Negotiation Status | System Controlled | Yes | Initial status |
| NGF-006 | Negotiation Notes | Text Area | No | Initial discussion details |

### 8.4 Customer Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| NGF-007 | Customer | Customer Lookup | Yes | Interested customer |
| NGF-008 | Customer Role | Derived | Yes | Buyer or tenant |
| NGF-009 | Related Enquiry | Lookup | No | Related enquiry |
| NGF-010 | Related Lead | Lookup | No | Related lead |

### 8.5 Property Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| NGF-011 | Property | Property Lookup | Yes | Property under negotiation |
| NGF-012 | Property Owner | Derived / Lookup | Conditional | Associated owner |
| NGF-013 | Owner Representative | Lookup | No | Authorized representative, if recorded |

### 8.6 Opportunity Association

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| NGF-014 | Opportunity | Opportunity Lookup | Conditional | Associated opportunity |

The negotiation should be associated with an appropriate opportunity where the business workflow supports it.

The precise cardinality between opportunity and negotiation must be reconciled with the data model.

### 8.7 Assignment and Participants

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| NGF-015 | Assigned Agent | Agent Lookup | Yes | Responsible agent |
| NGF-016 | Customer Participant | Derived | Yes | Customer |
| NGF-017 | Owner / Representative | Lookup | Conditional | Relevant owner-side participant |
| NGF-018 | Created By | System Generated | Yes | Creating user |

### 8.8 Validation Rules

- Customer must exist and be accessible.
- Property must exist and be accessible.
- Negotiation type must be compatible with the property transaction type.
- Assigned agent must be active.
- Required related opportunity must exist where the workflow requires it.
- Duplicate active negotiations for the same business context should be identified.
- Negotiation creation must be permission-controlled.

## 9. Negotiation Details – SCR-076

### 9.1 Purpose

Displays the full negotiation record, including participants, commercial discussion and offer history.

### 9.2 Proposed Screen Layout

```text
+-----------------------------------------------------------+
| Negotiations > Negotiation Details                              |
+-----------------------------------------------------------+
| Negotiation Reference                     [Edit] [Add Offer]     |
| Customer | Property | Status                                     |
+-----------------------------------------------------------+
| Commercial Summary                                               |
| Asking Amount | Latest Offer | Current Proposed Amount          |
+-----------------------------------------------------------+
| Participants and Assigned Agent                                  |
+-----------------------------------------------------------+
| Offer and Counteroffer Timeline                                  |
+-----------------------------------------------------------+
| Negotiation Notes                                                |
+-----------------------------------------------------------+
| Outcome and Transaction Progression                              |
+-----------------------------------------------------------+
```

### 9.3 Information Sections

| Section | Description |
|---|---|
| Negotiation Summary | Reference, type and status |
| Customer | Customer details |
| Property | Property information |
| Opportunity | Associated opportunity |
| Participants | Customer and owner-side representatives |
| Assignment | Responsible agent |
| Commercial Summary | Recorded asking and offer amounts |
| Offer History | Chronological offer records |
| Negotiation Notes | Discussion information |
| Outcome | Latest recorded outcome |
| Audit History | Negotiation activity history |

### 9.4 Available Actions

Depending on status and permissions:

- Edit Negotiation.
- Add Offer.
- Record Counteroffer.
- Record Outcome.
- View Property.
- View Customer.
- View Opportunity.
- Initiate Transaction Tracking where supported.

## 10. Edit Negotiation – SCR-077

### 10.1 Purpose

Allows authorized users to update permitted negotiation information.

### 10.2 Editable Fields

- Negotiation title.
- Assigned agent.
- Negotiation notes.
- Participant details.
- Relevant related record references, subject to validation.

Offer amounts must be maintained through offer records rather than silently overwritten in the negotiation summary.

### 10.3 Update Workflow

1. User opens negotiation details.
2. User selects Edit.
3. System retrieves existing information.
4. User updates permitted fields.
5. System validates changes.
6. User saves the record.
7. System records the update.
8. Updated information is displayed.

### 10.4 Update Controls

- Negotiation ID must remain immutable.
- Historical offers must not be overwritten.
- Closed negotiations must not be edited through ordinary workflows.
- Changes to related records must preserve data integrity.
- Important updates must be audited.

## 11. Offer and Counteroffer Management – SCR-078

### 11.1 Purpose

Provides a consolidated timeline of offers and counteroffers associated with a negotiation.

### 11.2 Proposed Screen Layout

```text
+-----------------------------------------------------------+
| Offer History                              [+ Add Offer]        |
+-----------------------------------------------------------+
| Initial Offer                                                    |
| Amount | Submitted By | Date | Status                            |
+-----------------------------------------------------------+
| Counteroffer                                                     |
| Amount | Submitted By | Date | Status                            |
+-----------------------------------------------------------+
| Latest Offer                                                     |
| Amount | Submitted By | Date | Status                            |
+-----------------------------------------------------------+
| Offer Timeline                                                   |
+-----------------------------------------------------------+
```

### 11.3 Offer Information

| Information | Description |
|---|---|
| Offer Reference | Unique offer ID |
| Offer Type | Initial offer, counteroffer or revised offer |
| Offer Amount | Recorded commercial amount |
| Submitted By | Recorded submitting party |
| Submitted Date | Offer timestamp |
| Valid Until | Expiry date, if applicable |
| Offer Status | Current offer status |
| Terms and Conditions Notes | Non-binding recorded commercial notes |
| Response Reference | Related response, where applicable |

### 11.4 Offer Timeline Behaviour

- Offers should be displayed chronologically.
- Each offer must have a distinct record.
- Previous offers must remain available.
- The latest offer should be clearly identifiable.
- Offer status must be separate from overall negotiation status.
- Accepted offers must not automatically create a legally binding agreement.

## 12. Create Offer – SCR-079

### 12.1 Purpose

Allows authorized users to record a new offer or counteroffer.

### 12.2 Form Fields

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| OFR-001 | Offer ID | System Generated | Yes | Unique offer reference |
| OFR-002 | Negotiation | Derived | Yes | Parent negotiation |
| OFR-003 | Offer Type | Dropdown | Yes | Initial offer or counteroffer |
| OFR-004 | Submitted By | Dropdown / Lookup | Yes | Recorded submitting party |
| OFR-005 | Offer Amount | Numeric | Yes | Proposed amount |
| OFR-006 | Currency | Configured | Yes | Applicable currency |
| OFR-007 | Offer Date | System Generated | Yes | Submission timestamp |
| OFR-008 | Valid Until | Date | No | Optional validity date |
| OFR-009 | Commercial Notes | Text Area | No | Recorded proposed terms |
| OFR-010 | Response To | Offer Lookup | Conditional | Previous offer being answered |

### 12.3 Proposed Offer Types

- Initial Offer.
- Counteroffer.
- Revised Offer.

### 12.4 Proposed Submitting Parties

- Customer / Buyer.
- Property Owner.
- Authorized Owner Representative.

### 12.5 Offer Workflow

1. User opens a negotiation.
2. User selects Add Offer.
3. System displays the offer form.
4. User selects offer type.
5. User selects the submitting party.
6. User enters offer amount.
7. User enters optional validity and commercial notes.
8. User selects the previous offer being answered, where applicable.
9. System validates the offer.
10. User confirms submission.
11. System creates the offer record.
12. Offer appears in the negotiation timeline.

### 12.6 Validation Rules

- Offer amount must be valid and non-negative.
- Currency must match the configured transaction context.
- Offer type must be valid.
- Submitting party must be identified.
- Counteroffers should reference the relevant preceding offer where required.
- Offer dates must be valid.
- Previous offers must not be overwritten.
- Only authorized users can create offer records.

The application records offers as entered by its users. It does not independently verify that an external party actually submitted or accepted them.

## 13. Offer Details – SCR-080

### 13.1 Purpose

Displays the details and history of an individual offer.

### 13.2 Information Sections

| Section | Description |
|---|---|
| Offer Summary | Offer reference, type and amount |
| Negotiation | Parent negotiation |
| Submitting Party | Customer or owner-side participant |
| Offer Date | Recorded submission timestamp |
| Validity | Optional validity date |
| Commercial Notes | Recorded terms |
| Related Offer | Previous offer or counteroffer |
| Response | Recorded acceptance, rejection or counteroffer |
| Audit History | Changes and recorded events |

### 13.3 Available Actions

- View Offer.
- Add Counteroffer.
- Record Response.
- View Negotiation.

Historical offer information should remain read-only through normal operational workflows.

## 14. Record Negotiation Outcome – SCR-081

### 14.1 Purpose

Allows authorized users to record the outcome of a negotiation or individual offer.

### 14.2 Proposed Outcome Values

| Outcome | Description |
|---|---|
| Accepted | Offer recorded as accepted |
| Rejected | Offer recorded as rejected |
| Counteroffer Received | A revised proposal was recorded |
| Withdrawn | Offer was withdrawn |
| Expired | Offer validity period ended without a recorded response |
| Pending Response | Response has not yet been recorded |

### 14.3 Outcome Form

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| NOC-001 | Negotiation Reference | Derived | Yes | Selected negotiation |
| NOC-002 | Offer Reference | Lookup | Conditional | Offer being updated |
| NOC-003 | Outcome | Dropdown | Yes | Recorded result |
| NOC-004 | Outcome Date | System Generated | Yes | Recorded outcome timestamp |
| NOC-005 | Outcome Notes | Text Area | Conditional | Explanation |
| NOC-006 | Next Action | Dropdown | No | Proposed next activity |
| NOC-007 | Recorded By | System Generated | Yes | Acting user |

### 14.4 Outcome Workflow

1. User opens the negotiation or offer.
2. User selects Record Outcome.
3. System displays relevant offer details.
4. User selects the outcome.
5. User enters notes where required.
6. User selects a next action where applicable.
7. User confirms the outcome.
8. System records the response.
9. System updates the relevant offer status.
10. System updates negotiation status where appropriate.
11. System records the event in history.

### 14.5 Important Controls

- An accepted offer must not automatically mark a transaction completed.
- Rejected offers must remain in historical records.
- A counteroffer should create a separate offer record.
- Negotiation status must be derived or updated according to approved transition rules.
- Outcome changes must be audited.
- Legal acceptance and contract execution remain outside the platform's responsibility.

## 15. Negotiation History – SCR-082

### 15.1 Purpose

Provides a chronological record of negotiation events and offer changes.

### 15.2 Proposed History Columns

| Column | Description |
|---|---|
| Event Reference | Unique event reference |
| Event Type | Offer created, counteroffer, response or status change |
| Offer Reference | Related offer |
| Previous Amount | Previous recorded offer amount, where applicable |
| New Amount | New recorded offer amount, where applicable |
| Recorded By | Acting user |
| Event Date | Timestamp |
| Notes | Additional explanation |

### 15.3 History Behaviour

- History must be chronological.
- Previous offers must remain visible.
- Important negotiation events must be auditable.
- Ordinary users must not delete historical negotiation events.
- Authorized users should be able to review negotiation history from the related opportunity and property records where permitted.

## 16. Negotiation Status Lifecycle

### 16.1 Proposed Status Values

| Status | Description |
|---|---|
| Draft | Negotiation record created but not yet actively progressed |
| Active | Negotiation is in progress |
| Awaiting Response | A recorded offer is awaiting a response |
| Counteroffer Received | A counteroffer has been recorded |
| Accepted | A recorded offer has been accepted |
| Rejected | Negotiation has been rejected |
| Withdrawn | Negotiation has been withdrawn |
| Closed | Negotiation has been formally closed in the system |

### 16.2 Proposed Status Flow

```mermaid
stateDiagram-v2
    [*] --> Draft
    Draft --> Active: Start negotiation
    Active --> AwaitingResponse: Submit offer
    AwaitingResponse --> CounterofferReceived: Record counteroffer
    CounterofferReceived --> AwaitingResponse: Submit revised offer
    AwaitingResponse --> Accepted: Record acceptance
    AwaitingResponse --> Rejected: Record rejection
    Active --> Withdrawn: Withdraw negotiation
    AwaitingResponse --> Withdrawn: Withdraw negotiation
    Accepted --> Closed: Close negotiation record
    Rejected --> Closed: Close negotiation record
    Withdrawn --> Closed: Close negotiation record
```

The exact transition rules and reopening permissions require business validation.

## 17. Commercial Data and Currency Handling

The system should maintain consistent commercial amount information.

- Sale negotiations should record sale-related amounts.
- Rental negotiations should record rental amounts using the configured rental period.
- Currency must be explicit.
- Amounts must use appropriate numeric precision.
- Historical offers must retain their original recorded values.
- Commercial terms should be recorded as notes or structured fields only where approved.

The system must not compare rental and sale amounts as equivalent values.

No commission, tax, registration charge or financing calculations are included in this module.

## 18. Data Relationships

| Entity | Relationship Purpose |
|---|---|
| Negotiation | Main negotiation record |
| Offer | Offer and counteroffer history |
| Customer | Interested customer |
| Property | Property under negotiation |
| Owner | Associated property owner |
| Opportunity | Related business opportunity |
| AgentProfile | Responsible agent |
| Enquiry | Related enquiry, where applicable |
| Lead | Related lead, where applicable |
| SiteVisit | Related property visit |
| Transaction | Potential subsequent transaction |
| User | Negotiation creator and modifier |
| AuditEvent | Negotiation and offer audit history |

The Negotiation and Offer relationships must be reconciled with the logical and physical data models before implementation.

In particular, the model must support a chronological series of offers without overwriting earlier commercial proposals.

## 19. Security and Audit

### 19.1 Security

- Negotiation information must be accessible only to authorized users.
- Commercial offer amounts must follow role-based visibility.
- Agents should access negotiations within their permitted scope.
- Offer creation and outcome recording must be permission-controlled.
- Historical records must be protected.
- Backend authorization must enforce access restrictions.

### 19.2 Audit Events

The system should record:

- Negotiation created.
- Negotiation updated.
- Offer created.
- Counteroffer recorded.
- Offer outcome updated.
- Negotiation status changed.
- Negotiation closed.
- Negotiation withdrawn.

Audit information should include the acting user, timestamp, action and affected record references.

## 20. Screen-to-Requirement Traceability

| Screen | Business Capability | Related Use Case |
|---|---|---|
| SCR-073 | Negotiation Overview | UC-014, UC-003 |
| SCR-074 | Negotiation Search | UC-014 |
| SCR-075 | Create Negotiation | UC-014 |
| SCR-076 | Negotiation Details | UC-014 |
| SCR-077 | Update Negotiation | UC-014 |
| SCR-078 | Offer Management | UC-014 |
| SCR-079 | Create Offer | UC-014 |
| SCR-080 | Offer Details | UC-014 |
| SCR-081 | Record Negotiation Outcome | UC-014 |
| SCR-082 | Negotiation History | UC-014, UC-018 |

Detailed functional requirement, business rule, user story and test case mapping will be completed during consolidated UI traceability.

## 21. Screen-Level Acceptance Criteria

### 21.1 Negotiation Management

| AC ID | Acceptance Criterion |
|---|---|
| AC-NG-001 | Authorized users can access the negotiation dashboard. |
| AC-NG-002 | Users can search and filter negotiation records. |
| AC-NG-003 | Authorized users can create negotiation records. |
| AC-NG-004 | Customer and property associations are validated. |
| AC-NG-005 | Negotiations can be associated with relevant opportunities. |
| AC-NG-006 | Authorized users can update permitted negotiation information. |

### 21.2 Offer Management

| AC ID | Acceptance Criterion |
|---|---|
| AC-NG-007 | Authorized users can create offer records. |
| AC-NG-008 | Offer amount and currency are validated. |
| AC-NG-009 | Counteroffers can reference relevant previous offers. |
| AC-NG-010 | Previous offers remain available in history. |
| AC-NG-011 | Latest offer information is clearly identifiable. |
| AC-NG-012 | Offer status is maintained separately from negotiation status. |

### 21.3 Outcomes and Closure

| AC ID | Acceptance Criterion |
|---|---|
| AC-NG-013 | Authorized users can record offer outcomes. |
| AC-NG-014 | Accepted and rejected outcomes are traceable. |
| AC-NG-015 | Counteroffers create separate offer records. |
| AC-NG-016 | Negotiation status follows approved transition rules. |
| AC-NG-017 | Accepted offers do not automatically complete transactions. |
| AC-NG-018 | Closed negotiations remain accessible in history. |

### 21.4 Security and Audit

| AC ID | Acceptance Criterion |
|---|---|
| AC-NG-019 | Unauthorized users cannot access restricted commercial information. |
| AC-NG-020 | Offer and negotiation changes are auditable. |
| AC-NG-021 | Historical offers cannot be deleted through normal workflows. |
| AC-NG-022 | Negotiation history is accessible according to permissions. |

## 22. Open Design Decisions

| ID | Decision Area | Current Position |
|---|---|---|
| UXD-119 | Negotiation creation trigger | Requires process validation |
| UXD-120 | Negotiation and opportunity cardinality | Requires database reconciliation |
| UXD-121 | Offer submission party model | Requires business validation |
| UXD-122 | Offer validity period | Requires business validation |
| UXD-123 | Offer and counteroffer relationship | Requires data model validation |
| UXD-124 | Rental commercial term structure | Requires business validation |
| UXD-125 | Currency and amount precision | Requires technical validation |
| UXD-126 | Negotiation status transitions | Requires business validation |
| UXD-127 | Accepted offer closure workflow | Requires process validation |
| UXD-128 | Reopening closed negotiations | Requires governance validation |
| UXD-129 | Commercial information visibility | Requires role validation |
| UXD-130 | Negotiation history retention | Requires data governance validation |

## 23. Design Validation Checklist

| Validation Area | Status |
|---|---|
| Negotiation dashboard | Pending |
| Negotiation list | Pending |
| Negotiation creation | Pending |
| Customer and property association | Pending |
| Opportunity association | Pending |
| Agent assignment | Pending |
| Offer creation | Pending |
| Counteroffer management | Pending |
| Offer details | Pending |
| Outcome recording | Pending |
| Negotiation closure | Pending |
| Negotiation history | Pending |
| Commercial amount validation | Pending |
| Role-based access | Pending |
| Audit and data integrity | Pending |

## 24. Conclusion

This document defines the proposed screen-level specifications for Negotiation Management.

It establishes structured negotiation records, offer and counteroffer tracking, commercial discussion history, outcome management and controlled progression towards transaction tracking.

The design preserves historical offer information and clearly separates an accepted offer from a completed transaction or legally executed agreement.

The next activity will address Transaction Management screen specifications, covering transaction records, milestone tracking, blockers, progress monitoring and closure.

---

**End of Document**
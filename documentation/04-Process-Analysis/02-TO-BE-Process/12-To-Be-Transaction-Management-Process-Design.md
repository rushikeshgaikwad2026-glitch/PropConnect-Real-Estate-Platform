# To-Be Transaction Management Process Design

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-040 |
| Document Name | To-Be Transaction Management Process Design |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 09 December 2026 |
| Document Status | Draft – For Analysis and Validation |
| Process Group | PG-011 – Transaction Management |
| Related Process IDs | PR-041 to PR-044 |
| Related Documents | PC-PA-001, PC-PA-029, PC-PA-034, PC-PA-038, PC-PA-039 |

---

## 1. Purpose

This document defines the proposed future-state Transaction Management process for the PropConnect platform.

The process establishes a structured method for coordinating and tracking property transactions after commercial terms have been accepted in principle.

It covers transaction initiation, validation of negotiation handoff information, transaction record creation, milestone planning, document reference tracking, stakeholder coordination, pending action monitoring, status management, exception handling and transaction closure.

The process aims to provide:

- Centralized transaction records.
- Traceability from negotiation to transaction.
- Clear ownership of transaction coordination.
- Structured milestone tracking.
- Visibility into pending documentation and actions.
- Improved communication among relevant participants.
- Consistent transaction status management.
- Better monitoring of delays and exceptions.
- Structured transaction outcome recording.
- Improved management reporting.

PropConnect will support the consultancy's coordination and tracking activities. It will not replace legal professionals, statutory authorities, financial institutions, registration offices or other authorized parties involved in completing property transactions.

---

## 2. Process Context

### 2.1 Process Overview

Transaction Management begins when a negotiation reaches an accepted-in-principle outcome and the required information is submitted from PG-010 – Negotiation Management.

The responsible agent or operations coordinator reviews the handoff information and validates whether the transaction can be initiated.

Once accepted, the system creates a unique Transaction ID and associates it with the relevant customer, property, owner or seller, opportunity, negotiation and accepted offer.

The responsible user prepares a transaction coordination plan, identifies relevant milestones and records the activities requiring follow-up.

Throughout the transaction lifecycle, the agent or coordinator tracks progress, records updates, maintains document references and coordinates communication with the relevant participants.

The system provides visibility into pending actions, incomplete information, delays, exceptions and transaction status.

The transaction is closed when the applicable closure criteria are met and the outcome is recorded.

### 2.2 Process Group and Process Inventory

| Process Group ID | Process Group | Process ID | Process Name |
|---|---|---|---|
| PG-011 | Transaction Management | PR-041 | Transaction Initiation and Handoff Validation |
| PG-011 | Transaction Management | PR-042 | Transaction Planning and Documentation Coordination |
| PG-011 | Transaction Management | PR-043 | Transaction Progress Monitoring and Exception Management |
| PG-011 | Transaction Management | PR-044 | Transaction Completion and Closure |

### 2.3 Process Triggers

The process may be triggered when:

- Negotiation reaches acceptance in principle.
- The latest accepted offer is recorded.
- Required commercial terms are available.
- The negotiation handoff is submitted.
- The transaction coordination activity is authorized to begin.

### 2.4 Process Outcomes

Possible outcomes include:

- Transaction initiated.
- Handoff accepted.
- Transaction coordination plan created.
- Required documentation identified.
- Transaction milestones recorded.
- Stakeholder actions assigned.
- Pending information tracked.
- Transaction placed on hold.
- Transaction cancelled or discontinued.
- Transaction completed as recorded by the relevant parties.
- Transaction closed with a documented outcome.

---

## 3. To-Be Process Objectives

| Objective ID | Objective | Expected Outcome |
|---|---|---|
| TTM-OBJ-001 | Standardize transaction initiation. | Consistent transaction records. |
| TTM-OBJ-002 | Validate negotiation handoff information. | Complete transaction references. |
| TTM-OBJ-003 | Maintain transaction traceability. | Connected business records. |
| TTM-OBJ-004 | Establish clear transaction ownership. | Defined coordination responsibility. |
| TTM-OBJ-005 | Support transaction planning. | Structured milestone visibility. |
| TTM-OBJ-006 | Track documentation requirements. | Better information management. |
| TTM-OBJ-007 | Monitor transaction progress. | Improved status visibility. |
| TTM-OBJ-008 | Manage pending actions. | Better coordination. |
| TTM-OBJ-009 | Identify delays and exceptions. | Timely escalation. |
| TTM-OBJ-010 | Record transaction outcomes. | Reliable operational information. |
| TTM-OBJ-011 | Maintain transaction history. | Improved traceability and accountability. |
| TTM-OBJ-012 | Support management reporting. | Better operational oversight. |

---

## 4. Scope of the To-Be Process

### 4.1 In Scope

1. Transaction initiation.
2. Negotiation handoff validation.
3. Transaction record creation.
4. Customer, property and owner association.
5. Transaction type classification.
6. Responsible agent and coordinator assignment.
7. Accepted commercial term reference.
8. Transaction milestone planning.
9. Documentation requirement tracking.
10. Document reference management.
11. Stakeholder coordination.
12. Pending action management.
13. Transaction status tracking.
14. Transaction follow-up.
15. Exception and delay management.
16. Transaction hold and resumption.
17. Transaction cancellation recording.
18. Transaction completion information capture.
19. Transaction closure.
20. Management reporting.

### 4.2 Out of Scope

The following activities are outside the initial process boundary:

- Legal advice.
- Drafting legally binding sale or rental agreements.
- Legal verification of property ownership.
- Title search and title certification.
- Legal due diligence.
- Preparation or execution of sale deeds.
- Preparation or execution of lease agreements.
- Electronic signature execution.
- Government registration.
- Stamp duty calculation and payment.
- Tax calculation and filing.
- Mortgage approval.
- Loan disbursement.
- Escrow administration.
- Direct collection or transfer of transaction payments.
- Banking reconciliation.
- Property valuation certification.
- Physical property inspection or certification.
- Legal dispute resolution.

The platform may record the status of externally performed activities and maintain references to supporting documents where authorized.

It must not represent an external legal, financial or statutory activity as completed solely because a user updates a status in PropConnect.

---

## 5. Transaction Types

| Type ID | Transaction Type | Description |
|---|---|---|
| TTM-TYP-001 | Property Sale | Consultancy coordination for a property purchase transaction. |
| TTM-TYP-002 | Property Rental | Consultancy coordination for a property rental arrangement. |
| TTM-TYP-003 | Other Approved Residential Transaction | Additional transaction category, if introduced through approved scope change. |

### 5.1 Sale Transaction Considerations

Potential information to track:

- Accepted sale price.
- Buyer and seller references.
- Proposed token or advance amount.
- Proposed payment milestones.
- Expected possession date.
- Required documentation status.
- External professional coordination.
- Registration-related milestone status.
- Completion confirmation received from relevant parties.

### 5.2 Rental Transaction Considerations

Potential information to track:

- Accepted monthly rent.
- Tenant and owner references.
- Security deposit.
- Lease duration.
- Proposed rental commencement date.
- Maintenance-related commercial conditions.
- Brokerage-related coordination, where applicable.
- Rental agreement preparation status.
- Possession or occupancy coordination.

The final field structure must be validated against the business's approved operating procedures.

---

## 6. Transaction Process Architecture

### 6.1 Subprocess 1 – Transaction Initiation and Handoff Validation

The receiving user reviews the negotiation handoff, validates the references and confirms whether the transaction record can be created.

### 6.2 Subprocess 2 – Transaction Planning and Documentation Coordination

The responsible user identifies coordination activities, records expected milestones and maintains documentation requirements and references.

### 6.3 Subprocess 3 – Transaction Progress Monitoring and Exception Management

The responsible agent or coordinator monitors milestone progress, follows up on pending actions and escalates delays or exceptions.

### 6.4 Subprocess 4 – Transaction Completion and Closure

The responsible user records completion information, validates closure criteria and closes the transaction with an appropriate outcome.

---

## 7. Detailed To-Be Workflow

### 7.1 Stage 1 – Receive Negotiation Handoff

**Source:** PG-010 – Negotiation Management

The transaction process receives a handoff containing:

- Negotiation ID.
- Accepted Offer ID.
- Customer ID.
- Property ID.
- Opportunity ID.
- Owner or seller reference.
- Agreed commercial understanding.
- Outstanding conditions.
- Supporting communication references.

The system records the handoff submission date and responsible user.

### 7.2 Stage 2 – Review Handoff Information

The receiving agent or coordinator reviews the submitted information.

Validation includes:

- Valid negotiation reference.
- Accepted-in-principle outcome.
- Valid accepted offer.
- Customer reference.
- Property reference.
- Owner or seller reference, where applicable.
- Transaction type.
- Agreed commercial information.
- Outstanding conditions.
- Supporting references.

If the handoff is incomplete, it is returned to the originating process for correction.

### 7.3 Stage 3 – Accept or Return Handoff

The receiving user records the handoff decision.

Possible outcomes:

- Accepted.
- Returned for Correction.
- Pending Clarification.
- Rejected with Reason.

A returned handoff must include a reason and required corrective information.

### 7.4 Stage 4 – Create Transaction Record

Once the handoff is accepted, the system generates a unique Transaction ID.

The transaction record is associated with the relevant business records.

The system captures:

- Transaction ID.
- Transaction type.
- Negotiation ID.
- Accepted Offer ID.
- Customer ID.
- Property ID.
- Opportunity ID.
- Owner or seller reference.
- Responsible agent.
- Transaction coordinator, where assigned.
- Initiation date.
- Current status.

### 7.5 Stage 5 – Validate Property and Party Information

The responsible user reviews the available property and participant information.

The review may include:

- Property availability information.
- Customer contact details.
- Owner or seller contact details.
- Authorized representative details.
- Current property record.
- Accepted commercial terms.
- Outstanding negotiation conditions.

This is an information consistency check, not legal verification or certification.

### 7.6 Stage 6 – Classify Transaction

The transaction is classified as:

- Property Sale.
- Property Rental.
- Other approved category.

The system applies the appropriate transaction information structure.

### 7.7 Stage 7 – Assign Transaction Ownership

The transaction is assigned to a responsible agent or coordinator.

The assigned user is accountable for maintaining the coordination record, monitoring pending actions and updating transaction progress.

Where required, a manager may oversee the transaction.

### 7.8 Stage 8 – Prepare Transaction Coordination Plan

The responsible user creates a coordination plan.

The plan may include:

- Expected activities.
- Milestones.
- Responsible participants.
- Target dates.
- Required information.
- Pending decisions.
- Follow-up activities.
- External dependencies.

The system should support configurable milestone templates for sale and rental transactions.

### 7.9 Stage 9 – Identify Documentation Requirements

The responsible user records the documents or information expected during the transaction.

Examples may include:

- Identity-related document references.
- Property-related document references.
- Commercial term confirmation.
- Agreement preparation status.
- Supporting correspondence.
- Other information requested by authorized professionals.

The system should record document references and status without claiming that the documents have been legally verified.

### 7.10 Stage 10 – Coordinate Stakeholders

The responsible agent or coordinator manages communication among relevant parties.

Participants may include:

- Buyer.
- Tenant.
- Property owner.
- Seller.
- Authorized representative.
- Real estate agent.
- External legal professional.
- Financial institution representative.
- Other authorized service providers.

The system records coordination activities and relevant updates.

### 7.11 Stage 11 – Track Transaction Milestones

The responsible user updates milestone status as information becomes available.

Potential milestones include:

- Transaction record created.
- Commercial terms confirmed.
- Required information requested.
- Documents received.
- External professional review in progress.
- Agreement preparation in progress.
- Agreement execution status updated.
- Registration status updated, where applicable.
- Payment-related status updated based on confirmation from authorized parties.
- Possession or occupancy coordination.
- Completion confirmation received.

These milestones represent tracking information. The platform does not itself execute the external activities.

### 7.12 Stage 12 – Manage Pending Actions

The responsible user identifies outstanding actions.

Examples include:

- Awaiting document.
- Awaiting customer response.
- Awaiting owner response.
- Awaiting professional review.
- Awaiting agreement status.
- Awaiting external confirmation.
- Awaiting possession coordination.

The system supports follow-up activities through PG-007.

### 7.13 Stage 13 – Monitor Transaction Progress

The agent or coordinator reviews:

- Current transaction status.
- Completed milestones.
- Pending milestones.
- Overdue actions.
- Outstanding documents.
- External dependencies.
- Stakeholder responses.
- Transaction risks.
- Next required action.

Management may review transactions that meet defined escalation criteria.

### 7.14 Stage 14 – Manage Delays and Exceptions

Where a milestone is delayed or an issue is identified, the responsible user records the exception.

Possible actions:

- Create a follow-up.
- Request clarification.
- Reassign an activity.
- Escalate to management.
- Place the transaction on hold.
- Record a revised target date.
- Coordinate with the relevant external party.

### 7.15 Stage 15 – Update Transaction Status

The responsible user updates the transaction status based on verified information received from the relevant participants.

The status must accurately reflect the current coordination position.

For example, a user should not mark a registration milestone as completed unless confirmation has been received from an appropriate source.

### 7.16 Stage 16 – Record Completion Information

When the relevant parties confirm that the transaction has reached the agreed completion point, the responsible user records:

- Completion date.
- Completion outcome.
- Relevant confirmation source.
- Outstanding conditions, if any.
- Final coordination notes.
- Related supporting references.

The platform records the information supplied by authorized users and does not independently certify the legal completion of the transaction.

### 7.17 Stage 17 – Validate Transaction Closure

The responsible user reviews the closure requirements.

Validation may include:

- Required milestones updated.
- Completion information recorded, where applicable.
- Outstanding actions reviewed.
- Relevant document references recorded.
- Transaction outcome selected.
- Closure reason recorded, where applicable.
- Related opportunity status updated.

### 7.18 Stage 18 – Close Transaction

The system changes the transaction status to Closed after the required closure conditions are satisfied.

The record remains available according to the applicable retention and access policy.

### 7.19 Stage 19 – Update Related Business Records

The transaction outcome is reflected in the related opportunity and reporting information.

Where appropriate:

- Opportunity is marked as successfully converted or closed.
- Customer relationship history is updated.
- Property availability information is flagged for review.
- Agent activity records are updated.
- Management reporting data is refreshed.

The platform should not automatically change property availability without the appropriate business validation.

### 7.20 Stage 20 – Update Management Reporting

Transaction information becomes available for management reporting.

Potential measures include:

- Transactions initiated.
- Transactions in progress.
- Transactions completed as recorded.
- Transactions on hold.
- Transactions cancelled.
- Average transaction coordination duration.
- Milestone completion rate.
- Overdue milestone rate.
- Transaction volume by agent.
- Transaction volume by type.

---

## 8. Transaction Lifecycle and Statuses

| Status ID | Status | Description |
|---|---|---|
| TTM-STS-001 | Handoff Received | Negotiation handoff has been submitted. |
| TTM-STS-002 | Under Handoff Review | Handoff information is being validated. |
| TTM-STS-003 | Returned for Correction | Required handoff information is incomplete or incorrect. |
| TTM-STS-004 | Handoff Accepted | Transaction handoff has been accepted. |
| TTM-STS-005 | Initiated | Transaction record has been created. |
| TTM-STS-006 | Planning in Progress | Coordination plan is being prepared. |
| TTM-STS-007 | Documentation Pending | Required information or documents are awaited. |
| TTM-STS-008 | Documentation in Progress | Documentation coordination is underway. |
| TTM-STS-009 | Stakeholder Coordination | Relevant participants are being coordinated. |
| TTM-STS-010 | In Progress | Transaction activities are continuing. |
| TTM-STS-011 | Awaiting External Action | An external party or authority must act. |
| TTM-STS-012 | Awaiting Confirmation | Confirmation is pending. |
| TTM-STS-013 | On Hold | Transaction coordination is temporarily paused. |
| TTM-STS-014 | Exception / Escalated | A significant issue requires attention. |
| TTM-STS-015 | Completion Review | Completion information is being reviewed. |
| TTM-STS-016 | Completed as Recorded | Relevant completion confirmation has been recorded. |
| TTM-STS-017 | Cancelled | Transaction has been cancelled. |
| TTM-STS-018 | Discontinued | Transaction coordination has been discontinued. |
| TTM-STS-019 | Closed | Transaction record is closed. |

The transaction status must not be treated as proof of legal ownership transfer, agreement enforceability or statutory registration.

---

## 9. Transaction Milestone Management

### 9.1 Proposed Milestone Categories

| Milestone ID | Milestone | Description |
|---|---|---|
| TTM-MIL-001 | Handoff Accepted | Negotiation handoff accepted. |
| TTM-MIL-002 | Transaction Initiated | Transaction record created. |
| TTM-MIL-003 | Commercial Terms Confirmed | Accepted commercial information reviewed. |
| TTM-MIL-004 | Required Information Identified | Required information and documents listed. |
| TTM-MIL-005 | Information Collection | Relevant information requested or collected. |
| TTM-MIL-006 | External Review | External professional review status tracked. |
| TTM-MIL-007 | Agreement Preparation | Agreement preparation status tracked. |
| TTM-MIL-008 | Agreement Execution Status | Execution status recorded from relevant parties. |
| TTM-MIL-009 | Registration Status | Registration-related status recorded where applicable. |
| TTM-MIL-010 | Payment Status Confirmation | Payment-related confirmation recorded where applicable. |
| TTM-MIL-011 | Possession Coordination | Possession or occupancy coordination tracked. |
| TTM-MIL-012 | Completion Confirmation | Completion information recorded. |
| TTM-MIL-013 | Transaction Closure | Transaction record closed. |

### 9.2 Milestone Attributes

Each milestone should support:

- Milestone ID.
- Transaction ID.
- Milestone name.
- Description.
- Responsible user.
- Expected date.
- Actual update date.
- Current milestone status.
- Dependency.
- Notes.
- Supporting reference.
- Last updated by.
- Last updated date.

### 9.3 Milestone Statuses

| Status ID | Status | Description |
|---|---|---|
| TTM-MST-001 | Not Started | Milestone has not started. |
| TTM-MST-002 | In Progress | Milestone is being coordinated. |
| TTM-MST-003 | Awaiting Information | Required information is pending. |
| TTM-MST-004 | Awaiting External Party | External action is pending. |
| TTM-MST-005 | Completed as Confirmed | Completion confirmation has been recorded. |
| TTM-MST-006 | Delayed | Expected date has passed without completion. |
| TTM-MST-007 | On Hold | Milestone is temporarily paused. |
| TTM-MST-008 | Not Applicable | Milestone does not apply to the transaction. |
| TTM-MST-009 | Cancelled | Milestone is no longer required. |

---

## 10. Documentation and Reference Management

### 10.1 Documentation Categories

| Category ID | Category | Description |
|---|---|---|
| TTM-DOC-001 | Customer Information | Customer-related document references. |
| TTM-DOC-002 | Owner / Seller Information | Owner or seller-related references. |
| TTM-DOC-003 | Property Information | Property-related document references. |
| TTM-DOC-004 | Commercial Terms | Accepted offer and commercial references. |
| TTM-DOC-005 | Agreement Documentation | Agreement preparation and execution references. |
| TTM-DOC-006 | Registration Information | Registration-related references, where applicable. |
| TTM-DOC-007 | Payment Confirmation | Payment-related confirmation references, where applicable. |
| TTM-DOC-008 | Completion Confirmation | Relevant completion information. |
| TTM-DOC-009 | Other Supporting Information | Other authorized supporting references. |

### 10.2 Documentation Statuses

- Not Requested.
- Requested.
- Awaiting Receipt.
- Received.
- Under External Review.
- Clarification Required.
- Updated.
- Accepted as Recorded by Responsible User.
- Not Applicable.

### 10.3 Documentation Controls

- Documents must be associated with the relevant transaction.
- Document category must be recorded.
- Supporting references must be traceable.
- Access must be restricted according to authorization.
- Replaced documents must not silently overwrite historical references where retention is required.
- Sensitive information must be handled according to the applicable data protection policy.
- A document's uploaded or received status must not be interpreted as legal verification.
- Legal and statutory verification must remain with authorized professionals or authorities.

---

## 11. Decision Gateways

| Decision ID | Decision Point | Evaluation | Possible Outcomes |
|---|---|---|---|
| TTM-DEC-001 | Has a valid negotiation handoff been received? | Review handoff reference. | Continue / Reject or Return. |
| TTM-DEC-002 | Is the negotiation accepted in principle? | Review negotiation outcome. | Continue / Return for Clarification. |
| TTM-DEC-003 | Is the accepted offer available? | Validate accepted offer reference. | Continue / Correct Handoff. |
| TTM-DEC-004 | Are required transaction references valid? | Validate customer, property and opportunity. | Continue / Return for Correction. |
| TTM-DEC-005 | Is the handoff complete? | Review required information. | Accept / Return. |
| TTM-DEC-006 | Is the transaction ready for initiation? | Review readiness conditions. | Initiate / Pending Clarification. |
| TTM-DEC-007 | Which transaction type applies? | Sale or rental classification. | Apply Relevant Structure. |
| TTM-DEC-008 | Is transaction ownership assigned? | Validate responsible user. | Continue / Assign Owner. |
| TTM-DEC-009 | Is a milestone template available? | Review configured transaction type. | Apply Template / Manual Plan. |
| TTM-DEC-010 | Are required documents identified? | Review documentation requirements. | Continue / Request Information. |
| TTM-DEC-011 | Is an external action pending? | Review milestone dependencies. | Await External Action / Continue. |
| TTM-DEC-012 | Is a milestone overdue? | Compare expected and actual status. | Escalate / Continue Monitoring. |
| TTM-DEC-013 | Is the transaction blocked? | Review exception and dependency. | Hold / Resolve / Continue. |
| TTM-DEC-014 | Is completion confirmation available? | Review source and confirmation. | Proceed to Review / Await Confirmation. |
| TTM-DEC-015 | Are closure conditions satisfied? | Validate required closure information. | Close / Return for Action. |
| TTM-DEC-016 | Is transaction cancellation required? | Review cancellation decision and reason. | Cancel / Continue. |
| TTM-DEC-017 | Has the related opportunity been updated? | Review opportunity status. | Complete / Request Update. |

---

## 12. Business Rules

| Rule ID | Business Rule | Enforcement |
|---|---|---|
| TTM-BR-001 | Every transaction must have a unique system-generated Transaction ID. | System generation. |
| TTM-BR-002 | A transaction must originate from an accepted negotiation handoff. | Process validation. |
| TTM-BR-003 | A transaction must reference a valid negotiation. | Relationship validation. |
| TTM-BR-004 | A transaction must reference the accepted offer. | Relationship validation. |
| TTM-BR-005 | A transaction must reference a valid customer. | Relationship validation. |
| TTM-BR-006 | A transaction must reference a valid property. | Relationship validation. |
| TTM-BR-007 | A transaction must reference the related opportunity. | Relationship validation. |
| TTM-BR-008 | Transaction type must be identified before applying transaction-specific fields. | Mandatory classification. |
| TTM-BR-009 | Every active transaction must have an assigned responsible user. | Mandatory validation. |
| TTM-BR-010 | Handoff information must be validated before transaction initiation. | Handoff control. |
| TTM-BR-011 | Incomplete handoffs must be returned with a recorded reason. | Exception control. |
| TTM-BR-012 | Accepted commercial terms must remain traceable to the accepted offer. | Data relationship. |
| TTM-BR-013 | Transaction milestones must be associated with a transaction. | Relationship validation. |
| TTM-BR-014 | Each milestone must have a defined status. | Mandatory validation. |
| TTM-BR-015 | Expected milestone dates must be recorded where the date is known and applicable. | Data validation. |
| TTM-BR-016 | Milestone completion must be based on information received from an appropriate source. | Status governance. |
| TTM-BR-017 | External activities must not be represented as completed without confirmation. | Process control. |
| TTM-BR-018 | Documentation status must be distinguished from legal verification. | Process boundary control. |
| TTM-BR-019 | Each transaction must maintain a record of relevant documentation references. | Data governance. |
| TTM-BR-020 | Sensitive transaction information must be restricted to authorized users. | Access control. |
| TTM-BR-021 | Pending transaction actions must be assigned to responsible users. | Accountability. |
| TTM-BR-022 | Overdue milestones must be identifiable. | Monitoring control. |
| TTM-BR-023 | Transactions on hold must have a recorded reason. | Mandatory validation. |
| TTM-BR-024 | Resumption from hold must be recorded. | Audit control. |
| TTM-BR-025 | Material changes to commercial terms must retain traceability to the negotiation record. | History control. |
| TTM-BR-026 | Transaction cancellation must have a recorded reason. | Mandatory validation. |
| TTM-BR-027 | Transaction closure must have a recorded outcome. | Mandatory validation. |
| TTM-BR-028 | Transaction completion status must not imply legal certification by the platform. | Process boundary control. |
| TTM-BR-029 | Transaction closure must not automatically delete customer or property records. | Data integrity. |
| TTM-BR-030 | Related opportunity information must be updated after transaction outcome determination. | Integration control. |
| TTM-BR-031 | Only authorized users may update transaction status. | Role-based access. |
| TTM-BR-032 | Transaction status and milestone changes must be auditable. | Audit control. |
| TTM-BR-033 | A closed transaction must remain available according to retention policy. | Record retention. |
| TTM-BR-034 | Transaction handoff must preserve the originating negotiation and offer references. | Traceability. |
| TTM-BR-035 | Property availability changes must be reviewed before the property record is updated. | Data governance. |
| TTM-BR-036 | Payment information may be recorded as a reference or confirmation but must not be treated as payment processing. | Scope control. |
| TTM-BR-037 | Sale and rental transactions must use the relevant approved milestone configuration. | Configuration control. |
| TTM-BR-038 | Transaction records must retain the identity of the user making material updates. | Audit control. |

---

## 13. Data Requirements

### 13.1 Transaction Master Data

| Data ID | Attribute | Description | Requirement |
|---|---|---|---|
| TTM-D-001 | Transaction ID | Unique transaction reference. | Mandatory, system-generated. |
| TTM-D-002 | Negotiation ID | Originating negotiation reference. | Mandatory. |
| TTM-D-003 | Accepted Offer ID | Accepted-in-principle offer reference. | Mandatory. |
| TTM-D-004 | Opportunity ID | Related opportunity reference. | Mandatory. |
| TTM-D-005 | Customer ID | Buyer or tenant reference. | Mandatory. |
| TTM-D-006 | Property ID | Property associated with transaction. | Mandatory. |
| TTM-D-007 | Owner / Seller ID | Owner or seller reference. | Where applicable. |
| TTM-D-008 | Agent ID | Responsible agent. | Mandatory. |
| TTM-D-009 | Coordinator ID | Assigned transaction coordinator. | Optional. |
| TTM-D-010 | Transaction Type | Sale or rental. | Mandatory. |
| TTM-D-011 | Transaction Status | Current transaction status. | Mandatory. |
| TTM-D-012 | Initiation Date | Transaction creation date. | System-generated. |
| TTM-D-013 | Expected Completion Date | Expected coordination completion date. | Optional. |
| TTM-D-014 | Actual Completion Date | Recorded completion date. | Conditional. |
| TTM-D-015 | Transaction Priority | Priority classification. | Optional. |
| TTM-D-016 | Transaction Notes | General transaction notes. | Optional. |
| TTM-D-017 | Hold Reason | Reason for hold. | Conditional. |
| TTM-D-018 | Closure Reason | Reason for closure. | Conditional. |
| TTM-D-019 | Completion Source | Source of completion confirmation. | Conditional. |
| TTM-D-020 | Last Updated Date | Latest update timestamp. | System-generated. |

### 13.2 Commercial Information

| Data ID | Attribute | Description |
|---|---|---|
| TTM-D-021 | Accepted Sale Price | Accepted sale price reference. |
| TTM-D-022 | Accepted Monthly Rent | Accepted monthly rent reference. |
| TTM-D-023 | Security Deposit | Deposit amount, where applicable. |
| TTM-D-024 | Payment Conditions | Recorded commercial payment conditions. |
| TTM-D-025 | Lease Duration | Rental duration, where applicable. |
| TTM-D-026 | Proposed Possession Date | Proposed possession date. |
| TTM-D-027 | Proposed Commencement Date | Proposed rental or transaction commencement date. |
| TTM-D-028 | Other Commercial Conditions | Additional accepted commercial terms. |
| TTM-D-029 | Currency | Currency of monetary values. |
| TTM-D-030 | Commercial Term Reference | Link to accepted offer. |

### 13.3 Milestone Data

| Data ID | Attribute | Description |
|---|---|---|
| TTM-D-031 | Milestone ID | Unique milestone reference. |
| TTM-D-032 | Transaction ID | Parent transaction. |
| TTM-D-033 | Milestone Name | Name of milestone. |
| TTM-D-034 | Milestone Description | Activity or expected outcome. |
| TTM-D-035 | Responsible User | Person responsible for coordination. |
| TTM-D-036 | Expected Date | Planned date. |
| TTM-D-037 | Actual Update Date | Date of recorded update. |
| TTM-D-038 | Milestone Status | Current status. |
| TTM-D-039 | Dependency | Related milestone or external dependency. |
| TTM-D-040 | Milestone Notes | Additional information. |

### 13.4 Documentation Data

| Data ID | Attribute | Description |
|---|---|---|
| TTM-D-041 | Document Reference ID | Unique document reference. |
| TTM-D-042 | Transaction ID | Related transaction. |
| TTM-D-043 | Document Category | Document classification. |
| TTM-D-044 | Document Name | Document name or reference. |
| TTM-D-045 | Document Status | Current tracking status. |
| TTM-D-046 | Received Date | Date received, where applicable. |
| TTM-D-047 | Source | Source of document or information. |
| TTM-D-048 | Supporting Reference | File or external reference. |
| TTM-D-049 | Last Updated By | User who updated the record. |
| TTM-D-050 | Last Updated Date | Latest update timestamp. |

### 13.5 Coordination and Closure Data

| Data ID | Attribute | Description |
|---|---|---|
| TTM-D-051 | Follow-up ID | Related follow-up reference. |
| TTM-D-052 | Stakeholder Reference | Relevant participant. |
| TTM-D-053 | Communication Reference | Related communication. |
| TTM-D-054 | Pending Action | Outstanding coordination activity. |
| TTM-D-055 | Escalation Reference | Related escalation. |
| TTM-D-056 | Completion Outcome | Recorded completion outcome. |
| TTM-D-057 | Closure Date | Transaction closure date. |
| TTM-D-058 | Closure Notes | Closure summary. |
| TTM-D-059 | Closure User | User closing the transaction. |
| TTM-D-060 | Audit Reference | Related audit history. |

---

## 14. Transaction Priority

| Priority ID | Priority | Description |
|---|---|---|
| TTM-PRI-001 | High | Transaction has an urgent pending action or significant time-sensitive dependency. |
| TTM-PRI-002 | Medium | Transaction requires normal coordination and monitoring. |
| TTM-PRI-003 | Low | Transaction has flexible timelines or limited immediate activity. |

Priority must remain separate from transaction status.

---

## 15. Roles and Responsibilities

| Role | Responsibilities |
|---|---|
| Real Estate Agent | Coordinates the transaction, communicates with participants and maintains updates. |
| Operations Coordinator | Supports milestone monitoring, documentation tracking and follow-ups where assigned. |
| Sales Manager | Oversees transaction progress and handles escalations according to business authority. |
| Business Owner / Sponsor | Provides business-level direction and governance. |
| Buyer | Provides required information and responds to transaction coordination requests. |
| Tenant | Provides required information and responds to rental transaction coordination requests. |
| Property Owner / Seller | Coordinates owner-side activities and provides relevant information. |
| Authorized Representative | Acts within the authority granted by the owner or relevant party. |
| External Legal Professional | Performs legal activities outside the platform's responsibility. |
| Financial Institution Representative | Handles applicable financial or banking activities externally. |
| System Administrator | Maintains system access and configuration. |
| Business Analyst | Defines and maintains process and requirement specifications. |

### 15.1 Responsibility Principles

- The assigned agent or coordinator owns the transaction coordination record.
- External parties remain responsible for their professional and statutory activities.
- Users must record the source of significant status updates.
- Management escalation must follow approved authority rules.
- No user should imply that a legal or financial milestone has been completed without suitable confirmation.
- The platform must not create legal or financial commitments on behalf of participants.

---

## 16. Exception and Alternative Flow Management

| Exception ID | Scenario | Expected Response |
|---|---|---|
| TTM-EX-001 | Negotiation handoff is missing. | Request handoff from PG-010. |
| TTM-EX-002 | Negotiation is not accepted in principle. | Return or reject handoff. |
| TTM-EX-003 | Accepted offer reference is invalid. | Return handoff for correction. |
| TTM-EX-004 | Customer record is unavailable. | Correct customer reference. |
| TTM-EX-005 | Property record is unavailable. | Correct property reference. |
| TTM-EX-006 | Property availability has changed. | Place transaction under review and coordinate next action. |
| TTM-EX-007 | Owner or seller details are incomplete. | Request updated information. |
| TTM-EX-008 | Transaction owner is not assigned. | Assign responsible user. |
| TTM-EX-009 | Required milestone information is missing. | Request clarification. |
| TTM-EX-010 | Required document has not been received. | Create follow-up and track pending status. |
| TTM-EX-011 | Document requires external clarification. | Record clarification request and follow up. |
| TTM-EX-012 | External professional review is delayed. | Record dependency and escalate where appropriate. |
| TTM-EX-013 | Customer does not respond. | Create follow-up and notify responsible user. |
| TTM-EX-014 | Owner or seller does not respond. | Create follow-up and monitor delay. |
| TTM-EX-015 | A milestone becomes overdue. | Mark delayed and evaluate escalation. |
| TTM-EX-016 | Transaction is placed on hold. | Record reason and review date where known. |
| TTM-EX-017 | Transaction must be cancelled. | Record cancellation reason and update related records. |
| TTM-EX-018 | Commercial terms require revision. | Refer to PG-010 for negotiation review. |
| TTM-EX-019 | Accepted commercial terms are disputed. | Escalate and refer to the relevant parties. |
| TTM-EX-020 | Possession or occupancy is delayed. | Record exception and coordinate follow-up. |
| TTM-EX-021 | Completion confirmation is unavailable. | Keep completion review pending. |
| TTM-EX-022 | Transaction handoff information is inconsistent. | Return to originating process for correction. |
| TTM-EX-023 | Transaction is discontinued after initiation. | Record outcome and closure reason. |
| TTM-EX-024 | System is unavailable during an update. | Follow approved contingency and reconciliation procedure. |
| TTM-EX-025 | Unauthorized user attempts a restricted update. | Deny action and record security event where supported. |

---

## 17. Functional Capabilities

| Capability ID | Functional Capability | Description |
|---|---|---|
| TTM-FC-001 | Transaction Handoff Receipt | Receive negotiation handoff information. |
| TTM-FC-002 | Handoff Validation | Validate required transaction references. |
| TTM-FC-003 | Handoff Acceptance | Accept or return handoff. |
| TTM-FC-004 | Transaction Record Creation | Generate unique Transaction ID. |
| TTM-FC-005 | Transaction Classification | Classify sale and rental transactions. |
| TTM-FC-006 | Customer and Property Association | Link relevant records. |
| TTM-FC-007 | Negotiation and Offer Traceability | Preserve source references. |
| TTM-FC-008 | Transaction Ownership Assignment | Assign responsible agent or coordinator. |
| TTM-FC-009 | Transaction Planning | Create coordination plan. |
| TTM-FC-010 | Milestone Management | Create and update milestones. |
| TTM-FC-011 | Documentation Tracking | Record required document references and status. |
| TTM-FC-012 | Stakeholder Coordination | Maintain participant and coordination information. |
| TTM-FC-013 | Pending Action Management | Track outstanding activities. |
| TTM-FC-014 | Follow-up Integration | Connect transaction actions to PG-007. |
| TTM-FC-015 | Transaction Status Management | Maintain lifecycle status. |
| TTM-FC-016 | Delay Monitoring | Identify overdue milestones. |
| TTM-FC-017 | Exception Management | Record and track exceptions. |
| TTM-FC-018 | Escalation Management | Support escalation to authorized users. |
| TTM-FC-019 | Transaction Hold and Resumption | Manage temporary holds. |
| TTM-FC-020 | Completion Information Capture | Record completion information. |
| TTM-FC-021 | Transaction Closure | Close transactions with appropriate outcome. |
| TTM-FC-022 | Related Record Updates | Update related opportunity information. |
| TTM-FC-023 | Transaction History | Maintain transaction activity history. |
| TTM-FC-024 | Transaction Reporting | Provide operational reports. |
| TTM-FC-025 | Role-Based Access and Audit | Restrict access and preserve update history. |

---

## 18. Process Controls

| Control ID | Control | Purpose |
|---|---|---|
| TTM-CTRL-001 | Handoff source validation | Ensure transaction originates from a valid negotiation. |
| TTM-CTRL-002 | Accepted offer validation | Ensure commercial terms are traceable. |
| TTM-CTRL-003 | Customer reference validation | Maintain valid customer association. |
| TTM-CTRL-004 | Property reference validation | Maintain valid property association. |
| TTM-CTRL-005 | Opportunity relationship control | Preserve opportunity traceability. |
| TTM-CTRL-006 | Transaction ID uniqueness | Prevent duplicate transaction identifiers. |
| TTM-CTRL-007 | Transaction ownership control | Ensure accountability. |
| TTM-CTRL-008 | Transaction type validation | Apply relevant transaction structure. |
| TTM-CTRL-009 | Milestone completeness control | Maintain milestone information. |
| TTM-CTRL-010 | Milestone date control | Support delay monitoring. |
| TTM-CTRL-011 | Documentation reference control | Maintain document traceability. |
| TTM-CTRL-012 | Document status control | Distinguish receipt from verification. |
| TTM-CTRL-013 | External confirmation control | Prevent unsupported completion updates. |
| TTM-CTRL-014 | Pending action control | Maintain visibility into outstanding tasks. |
| TTM-CTRL-015 | Overdue milestone control | Identify delays. |
| TTM-CTRL-016 | Hold reason control | Maintain traceability of paused transactions. |
| TTM-CTRL-017 | Cancellation reason control | Preserve cancellation information. |
| TTM-CTRL-018 | Completion validation | Support reliable closure. |
| TTM-CTRL-019 | Related opportunity update control | Maintain lifecycle consistency. |
| TTM-CTRL-020 | Role-based access control | Protect transaction information. |
| TTM-CTRL-021 | Audit trail control | Preserve update history. |
| TTM-CTRL-022 | Retention control | Maintain historical transaction information. |

---

## 19. Performance Measurement and KPIs

| KPI ID | KPI | Measurement Approach |
|---|---|---|
| TTM-KPI-001 | Transaction Initiation Volume | Total transactions initiated during the reporting period. |
| TTM-KPI-002 | Handoff Acceptance Rate | Accepted handoffs ÷ submitted handoffs × 100. |
| TTM-KPI-003 | Handoff Return Rate | Returned handoffs ÷ submitted handoffs × 100. |
| TTM-KPI-004 | Active Transaction Volume | Total transactions currently in active statuses. |
| TTM-KPI-005 | Transaction Completion Rate | Transactions recorded as completed ÷ transactions closed during the period × 100. |
| TTM-KPI-006 | Transaction Cancellation Rate | Cancelled transactions ÷ transactions initiated during the period × 100. |
| TTM-KPI-007 | Average Transaction Coordination Duration | Average time between transaction initiation and recorded closure. |
| TTM-KPI-008 | Milestone Completion Rate | Completed applicable milestones ÷ total applicable milestones × 100. |
| TTM-KPI-009 | Overdue Milestone Rate | Overdue milestones ÷ milestones due during the period × 100. |
| TTM-KPI-010 | Pending Documentation Rate | Transactions with pending documentation ÷ active transactions × 100. |
| TTM-KPI-011 | Transactions on Hold | Number of transactions currently on hold. |
| TTM-KPI-012 | Average Hold Duration | Average duration of transactions in hold status. |
| TTM-KPI-013 | Exception Rate | Transactions with recorded exceptions ÷ active transactions × 100. |
| TTM-KPI-014 | Follow-up Completion Rate | Completed transaction follow-ups ÷ due transaction follow-ups × 100. |
| TTM-KPI-015 | Transactions by Agent | Transaction count grouped by responsible agent. |
| TTM-KPI-016 | Transactions by Type | Transaction count grouped by sale and rental. |

### KPI Governance

- Completion metrics must use recorded completion information.
- Cancellation metrics must distinguish cancellation from unsuccessful negotiation.
- Milestone completion must exclude milestones marked Not Applicable.
- Delayed milestones must use defined expected dates.
- Average duration must use consistent initiation and closure timestamps.
- Baselines and targets must be determined from validated business data.

---

## 20. Integration with Other Process Groups

| Related Process Group | Integration | Information Exchanged |
|---|---|---|
| PG-001 – Property Acquisition and Management | Provides property records and availability information. | Property ID and current property status. |
| PG-002 – Property Owner and Seller Management | Provides owner and seller references. | Owner information and authorized representative references. |
| PG-003 – Customer Management | Provides buyer and tenant information. | Customer ID and contact references. |
| PG-005 – Lead and Opportunity Management | Receives transaction outcome updates. | Opportunity status and transaction outcome. |
| PG-006 – Agent Assignment and Coordination | Supports transaction ownership. | Agent assignment and responsibility. |
| PG-007 – Follow-up Management | Supports pending transaction actions. | Follow-up activity and due date. |
| PG-010 – Negotiation Management | Provides accepted-in-principle negotiation handoff. | Negotiation ID, accepted offer and commercial terms. |
| PG-012 – Management Reporting | Receives transaction performance information. | Transaction status, milestones and outcomes. |
| PG-013 – User and Access Administration | Controls access and permissions. | User roles and access rights. |

### 20.1 Key Handoffs

| Handoff ID | From | To | Handoff Event | Information |
|---|---|---|---|---|
| TTM-HO-001 | PG-010 | PG-011 | Negotiation accepted in principle. | Negotiation and accepted offer details. |
| TTM-HO-002 | PG-011 | PG-007 | Transaction action requires follow-up. | Transaction and pending action reference. |
| TTM-HO-003 | PG-011 | PG-002 | Owner information or coordination is required. | Owner and representative references. |
| TTM-HO-004 | PG-011 | PG-003 | Customer information requires review or update. | Customer reference and required update. |
| TTM-HO-005 | PG-011 | PG-005 | Transaction outcome is determined. | Opportunity and transaction outcome. |
| TTM-HO-006 | PG-011 | PG-001 | Property availability requires review. | Property reference and requested status review. |
| TTM-HO-007 | PG-011 | PG-012 | Transaction activity becomes reportable. | Milestones, status and outcome. |
| TTM-HO-008 | PG-011 | PG-013 | User access or role changes are required. | User and permission request. |

---

## 21. AS-IS to To-Be Improvement Mapping

| AS-IS Observation / Potential Issue | To-Be Improvement | Expected Benefit |
|---|---|---|
| Transaction details may be transferred manually after negotiation. | Standardized handoff from PG-010. | Better continuity. |
| Transaction records may be distributed across separate sources. | Centralized transaction records. | Improved visibility. |
| Transaction ownership may be unclear. | Responsible user assignment. | Improved accountability. |
| Milestones may not be tracked consistently. | Structured milestone management. | Better progress monitoring. |
| Documentation requirements may be difficult to track. | Document reference and status tracking. | Improved information management. |
| External dependencies may cause delays. | Pending action and dependency monitoring. | Better coordination. |
| Transaction status may not reflect current progress. | Defined transaction lifecycle. | Improved reporting. |
| Delays may not be escalated consistently. | Exception and escalation management. | Improved oversight. |
| Completion information may not be recorded systematically. | Standardized completion and closure process. | Better records. |
| Transaction outcomes may not be reflected in opportunity records. | Integration with PG-005. | Improved lifecycle consistency. |

---

## 22. Proposed User Experience Considerations

### 22.1 Transaction Dashboard

Should display:

- Total transactions.
- Active transactions.
- Transactions awaiting handoff review.
- Transactions awaiting documentation.
- Transactions on hold.
- Overdue milestones.
- Transactions under exception.
- Transactions completed.
- Transactions cancelled.

### 22.2 Transaction Creation Screen

Should display or capture:

- Transaction ID.
- Negotiation ID.
- Accepted Offer ID.
- Customer.
- Property.
- Owner or seller.
- Transaction type.
- Responsible agent.
- Coordinator.
- Initiation date.
- Transaction status.

### 22.3 Transaction Detail Screen

Should display:

- Transaction summary.
- Customer and property information.
- Accepted commercial terms.
- Negotiation history reference.
- Current transaction status.
- Assigned users.
- Milestones.
- Documentation status.
- Pending actions.
- Exceptions.
- Transaction notes.

### 22.4 Milestone Management Screen

Should allow authorized users to:

- View transaction milestones.
- Create additional milestones where permitted.
- Assign responsible users.
- Set expected dates.
- Update milestone status.
- Record dependencies.
- Add supporting references.
- Identify overdue activities.

### 22.5 Documentation Tracking Screen

Should allow users to:

- View required documentation categories.
- Record requested documents.
- Update document status.
- Maintain supporting references.
- Record received dates.
- Identify clarification requirements.
- Review outstanding documentation.

### 22.6 Transaction Closure Screen

Should allow authorized users to:

- Review completion information.
- Confirm outstanding actions have been reviewed.
- Record completion source.
- Record closure outcome.
- Enter closure notes.
- Submit the transaction for closure.

### 22.7 Transaction History

Should display a chronological history of:

- Handoff receipt.
- Handoff acceptance.
- Transaction creation.
- Ownership assignment.
- Milestone creation and updates.
- Documentation updates.
- Follow-up activities.
- Exceptions and escalations.
- Hold and resumption events.
- Completion information.
- Transaction closure.

---

## 23. Non-Functional Considerations

| Category | Requirement Consideration |
|---|---|
| Security | Restrict access to transaction information according to assigned roles. |
| Privacy | Protect personal and commercial information. |
| Data Integrity | Maintain valid relationships between transactions and source records. |
| Auditability | Preserve material status and milestone changes. |
| Performance | Support efficient retrieval of transaction records and history. |
| Usability | Present transaction progress and pending actions clearly. |
| Reliability | Protect transaction information against unintended loss. |
| Maintainability | Support configurable milestone templates and statuses. |
| Availability | Provide access to transaction information during business operations. |
| Compatibility | Support approved browsers and devices. |
| Retention | Preserve closed transaction records according to policy. |

---

## 24. Dependencies

| Dependency ID | Dependency | Related Process / Area |
|---|---|---|
| TTM-DEP-001 | Accepted-in-principle negotiation must exist. | PG-010 |
| TTM-DEP-002 | Accepted offer information must be available. | PG-010 |
| TTM-DEP-003 | Customer information must be maintained. | PG-003 |
| TTM-DEP-004 | Property information must be maintained. | PG-001 |
| TTM-DEP-005 | Owner and seller information must be available. | PG-002 |
| TTM-DEP-006 | Related opportunity must be maintained. | PG-005 |
| TTM-DEP-007 | Responsible agent must be assigned. | PG-006 |
| TTM-DEP-008 | Follow-up management must support pending actions. | PG-007 |
| TTM-DEP-009 | User roles and permissions must be configured. | PG-013 |
| TTM-DEP-010 | Reporting must consume transaction information. | PG-012 |
| TTM-DEP-011 | Business milestone definitions must be validated. | Business Governance |
| TTM-DEP-012 | Documentation requirements must be defined. | Business Governance |
| TTM-DEP-013 | External coordination responsibilities must be established. | Business Operations |
| TTM-DEP-014 | Transaction completion criteria must be agreed. | Business Governance |

---

## 25. Assumptions

| Assumption ID | Assumption | Validation Requirement |
|---|---|---|
| TTM-ASM-001 | Transactions are initiated after negotiation acceptance in principle. | Confirm process trigger. |
| TTM-ASM-002 | Every transaction originates from a negotiation record. | Confirm relationship model. |
| TTM-ASM-003 | A transaction is associated with one primary property. | Confirm transaction structure. |
| TTM-ASM-004 | Sale and rental transactions require different milestone structures. | Confirm workflow configuration. |
| TTM-ASM-005 | Agents or coordinators manage transaction coordination. | Confirm role responsibilities. |
| TTM-ASM-006 | External parties may perform legal, financial and statutory activities. | Confirm responsibility boundaries. |
| TTM-ASM-007 | The platform records document references and status information. | Confirm document management scope. |
| TTM-ASM-008 | Milestone dates are determined through business coordination. | Confirm planning rules. |
| TTM-ASM-009 | Transaction completion information is received from relevant parties. | Confirm completion evidence requirements. |
| TTM-ASM-010 | The initial release does not process transaction payments. | Confirm scope. |
| TTM-ASM-011 | The initial release does not prepare or execute legal agreements. | Confirm scope. |
| TTM-ASM-012 | Closed transaction information remains available according to retention policy. | Confirm retention requirements. |

---

## 26. Constraints

| Constraint ID | Constraint | Impact |
|---|---|---|
| TTM-CON-001 | External legal and statutory processes are outside platform responsibility. | Only coordination status can be recorded. |
| TTM-CON-002 | External document verification capability is not established. | Uploaded documents cannot be treated as legally verified. |
| TTM-CON-003 | Banking integration is not included in initial scope. | Payment status may require manual confirmation. |
| TTM-CON-004 | Government registration integration is not included in initial scope. | Registration status requires external confirmation. |
| TTM-CON-005 | External professional availability may affect transaction timelines. | Milestone delays may occur. |
| TTM-CON-006 | Approved milestone templates are not yet confirmed. | Configuration requires business validation. |
| TTM-CON-007 | Document storage and access policies require technical and business definition. | Document capabilities remain subject to design. |
| TTM-CON-008 | Completion criteria are not yet formally approved. | Closure rules require validation. |
| TTM-CON-009 | Property availability may change during transaction coordination. | Revalidation may be required. |

---

## 27. Open Questions for Business Validation

| Question ID | Open Question | Area |
|---|---|---|
| TTM-OQ-001 | Who is authorized to accept a negotiation handoff? | Governance |
| TTM-OQ-002 | Should every accepted negotiation automatically create a transaction record? | Initiation |
| TTM-OQ-003 | What information is mandatory for transaction initiation? | Data Requirements |
| TTM-OQ-004 | Who owns transaction coordination after handoff? | Roles |
| TTM-OQ-005 | Should a separate transaction coordinator role be introduced? | Organization |
| TTM-OQ-006 | What milestone templates are required for property sales? | Process Design |
| TTM-OQ-007 | What milestone templates are required for property rentals? | Process Design |
| TTM-OQ-008 | Which milestones are mandatory for each transaction type? | Process Design |
| TTM-OQ-009 | Who determines expected milestone dates? | Planning |
| TTM-OQ-010 | What documentation categories must be tracked? | Documentation |
| TTM-OQ-011 | Should the system store document files or only document references in the initial release? | Solution Design |
| TTM-OQ-012 | What document access restrictions are required? | Security |
| TTM-OQ-013 | Who can update documentation status? | Roles |
| TTM-OQ-014 | What confirmation is required before recording a milestone as completed? | Controls |
| TTM-OQ-015 | What are the approved transaction escalation conditions? | Escalation |
| TTM-OQ-016 | Should overdue milestones generate automatic reminders? | Automation |
| TTM-OQ-017 | What conditions allow a transaction to be placed on hold? | Status Management |
| TTM-OQ-018 | Who can resume a transaction from hold? | Governance |
| TTM-OQ-019 | What conditions allow a transaction to be cancelled? | Closure |
| TTM-OQ-020 | What information is mandatory for transaction closure? | Closure |
| TTM-OQ-021 | What evidence should be recorded for completion? | Completion |
| TTM-OQ-022 | Should property availability be updated automatically after completion? | Property Management |
| TTM-OQ-023 | What should happen when commercial terms change after handoff? | Negotiation Integration |
| TTM-OQ-024 | What reports are required for transaction monitoring? | Reporting |
| TTM-OQ-025 | What retention period applies to closed transactions? | Data Governance |
| TTM-OQ-026 | What external communication integrations are required in future releases? | Integration |

---

## 28. Traceability

| Related Reference | Relationship |
|---|---|
| PC-PI-002 | Addresses potential issues in transaction coordination and tracking. |
| PC-PI-003 | Supports objectives relating to operational efficiency and transaction visibility. |
| PC-PI-005 | Aligns with the defined Transaction Management scope. |
| PC-BAP-001 | Follows the approved Business Analysis approach framework. |
| PC-BAP-005 | Applies requirements traceability and change management principles. |
| PC-PA-001 | Aligns with PG-011 and process IDs PR-041 to PR-044. |
| PC-PA-023 | Uses the AS-IS Transaction Management analysis as the current-state reference. |
| PC-PA-029 | Follows the To-Be Business Process Framework. |
| PC-PA-034 | Uses related opportunity information. |
| PC-PA-036 | Integrates follow-up management. |
| PC-PA-039 | Receives accepted-in-principle negotiation handoff and commercial terms. |

---

## 29. Entry and Exit Criteria

### 29.1 Process Entry Criteria

The process may begin when:

- A valid negotiation handoff has been received.
- Acceptance in principle is recorded.
- An accepted offer is available.
- Customer and property references are valid.
- Required commercial information is available.

### 29.2 Handoff Validation Exit Criteria

Handoff validation is complete when:

- Required source references are checked.
- Customer and property information is validated.
- Accepted offer information is available.
- Transaction type is identified.
- Handoff is accepted or returned with a reason.

### 29.3 Transaction Initiation Exit Criteria

Transaction initiation is complete when:

- A unique Transaction ID is generated.
- Related business records are linked.
- Responsible user is assigned.
- Transaction type and status are recorded.
- Initiation date is available.

### 29.4 Transaction Planning Exit Criteria

Planning is complete when:

- Applicable milestones are identified.
- Responsible participants are assigned where known.
- Expected dates are recorded where applicable.
- Required documentation is identified.
- Pending actions are visible.

### 29.5 Transaction Monitoring Exit Criteria

Monitoring is complete for a review cycle when:

- Current status is reviewed.
- Milestone progress is updated.
- Pending actions are reviewed.
- Delays and exceptions are recorded.
- Required follow-ups or escalations are initiated.

### 29.6 Transaction Closure Exit Criteria

Transaction closure is complete when:

- Closure conditions are reviewed.
- Outcome is recorded.
- Relevant completion information is available where applicable.
- Outstanding actions are reviewed.
- Related opportunity information is updated.
- Transaction is marked Closed by an authorized user.

---

## 30. Expected Business Benefits

The proposed future-state process is expected to support:

1. Standardized transaction initiation.
2. Improved negotiation-to-transaction handoff.
3. Centralized transaction information.
4. Clear responsibility for coordination.
5. Better milestone tracking.
6. Improved documentation visibility.
7. Structured stakeholder coordination.
8. Better management of pending actions.
9. Earlier identification of delays.
10. Improved transaction history and accountability.
11. More consistent transaction closure.
12. Better reporting and operational oversight.

Benefits will be assessed after implementation using validated baselines and agreed targets.

---

## 31. Validation and Approval

### 31.1 Validation Checklist

| Validation Area | Validation Status |
|---|---|
| Transaction initiation criteria | Proposed – Pending validation |
| Negotiation handoff requirements | Proposed – Pending validation |
| Transaction types | Proposed – Pending validation |
| Transaction ownership | Pending business validation |
| Milestone definitions | Pending business validation |
| Sale transaction milestones | Pending business validation |
| Rental transaction milestones | Pending business validation |
| Documentation requirements | Pending business validation |
| Document storage approach | Pending solution design |
| Stakeholder coordination | Proposed – Pending validation |
| Follow-up and escalation rules | Pending business validation |
| Transaction hold and cancellation rules | Proposed – Pending validation |
| Completion confirmation criteria | Pending business validation |
| Transaction closure criteria | Pending business validation |
| Reporting requirements | Pending business validation |
| Legal and statutory responsibility boundaries | Proposed – Pending validation |

### 31.2 Review and Approval

| Role | Name | Status | Date |
|---|---|---|---|
| Business Analyst | Rushikesh Gaikwad | Prepared | 09 December 2026 |
| Business Owner / Sponsor | To be confirmed | Pending Review | TBD |
| Sales Manager | To be confirmed | Pending Review | TBD |
| Project Manager / Delivery Lead | To be confirmed | Pending Review | TBD |

---

## 32. Conclusion

The proposed To-Be Transaction Management process establishes a structured framework for managing consultancy-led coordination after commercial terms have been accepted in principle.

It introduces standardized transaction initiation, handoff validation, transaction ownership, milestone planning, documentation tracking, stakeholder coordination, exception management, completion recording and transaction closure.

The process creates continuity between Negotiation Management and the subsequent transaction lifecycle while preserving traceability across customer, property, opportunity, offer and transaction records.

It also establishes a clear responsibility boundary between PropConnect's coordination capabilities and external legal, financial, banking, tax and statutory activities.

This document will serve as the future-state business reference for detailed requirements, process diagrams, user stories, acceptance criteria and solution design.

**Next Process Design:** To-Be Management Reporting Process Design (PG-012).
# To-Be Negotiation Management Process Design

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-039 |
| Document Name | To-Be Negotiation Management Process Design |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 08 December 2026 |
| Document Status | Draft – For Analysis and Validation |
| Process Group | PG-010 – Negotiation Management |
| Related Process IDs | PR-037 to PR-040 |
| Related Documents | PC-PA-001, PC-PA-029, PC-PA-034, PC-PA-036, PC-PA-038 |

---

## 1. Purpose

This document defines the proposed future-state Negotiation Management process for the PropConnect platform.

The process establishes a structured approach for managing commercial discussions between prospective buyers or tenants and property owners or sellers, through the coordination activities performed by the real estate consultancy.

It defines how negotiation opportunities are initiated, offers are captured, counteroffers are recorded, communication is tracked, commercial terms are reviewed, negotiation outcomes are determined and successful negotiations are handed over to Transaction Management.

The process aims to provide:

- Centralized negotiation records.
- Clear association between customers, properties and opportunities.
- Structured offer and counteroffer management.
- Improved visibility into negotiation progress.
- Traceable communication and decisions.
- Controlled negotiation status transitions.
- Consistent recording of agreed commercial terms.
- Clear handoff to Transaction Management.
- Management reporting on negotiation performance.

## 2. Process Context

### 2.1 Process Overview

Negotiation Management begins when a customer demonstrates sufficient interest in a property and wishes to discuss commercial terms.

The responsible agent initiates a negotiation record linked to the relevant customer, property and opportunity.

The agent captures the customer's initial offer or commercial expectations and coordinates communication with the property owner or authorized representative.

The owner or representative may accept the offer, reject it or propose revised terms.

The agent records each offer and counteroffer as a separate negotiation event, preserving the sequence of discussions.

The negotiation continues until one of the following outcomes is reached:

- Commercial terms are accepted in principle.
- The customer withdraws.
- The owner or representative declines further discussion.
- The parties fail to reach an agreement.
- The opportunity is placed on hold.
- The negotiation is closed for another documented reason.

Where the parties reach an agreement in principle, the negotiation is handed over to Transaction Management for subsequent coordination.

### 2.2 Process Group and Process Inventory

| Process Group ID | Process Group | Process ID | Process Name |
|---|---|---|---|
| PG-010 | Negotiation Management | PR-037 | Negotiation Initiation and Commercial Requirement Capture |
| PG-010 | Negotiation Management | PR-038 | Offer and Counteroffer Management |
| PG-010 | Negotiation Management | PR-039 | Negotiation Review and Outcome Management |
| PG-010 | Negotiation Management | PR-040 | Negotiation Closure and Transaction Handoff |

### 2.3 Process Triggers

The process may be initiated when:

- A customer expresses interest after a site visit.
- A customer submits an offer for a property.
- A customer requests a discussion on the asking price.
- An owner or seller proposes revised commercial terms.
- An opportunity reaches the negotiation stage.
- An agent identifies a commercially viable opportunity requiring structured discussions.

### 2.4 Process Outcomes

Possible outcomes include:

- Negotiation initiated.
- Initial offer recorded.
- Offer communicated to the owner or representative.
- Counteroffer received.
- Revised offer recorded.
- Commercial terms accepted in principle.
- Negotiation placed on hold.
- Negotiation withdrawn.
- Negotiation unsuccessful.
- Negotiation closed.
- Transaction handoff initiated.

---

## 3. To-Be Process Objectives

| Objective ID | Objective | Expected Outcome |
|---|---|---|
| TNM-OBJ-001 | Standardize negotiation initiation. | Consistent negotiation records. |
| TNM-OBJ-002 | Link negotiations to customers, properties and opportunities. | Improved traceability. |
| TNM-OBJ-003 | Capture initial offers and commercial expectations. | Centralized offer information. |
| TNM-OBJ-004 | Support counteroffer management. | Structured negotiation history. |
| TNM-OBJ-005 | Record communication between relevant parties. | Improved accountability. |
| TNM-OBJ-006 | Track negotiation stages and status. | Better process visibility. |
| TNM-OBJ-007 | Support commercial term comparison. | Improved decision support. |
| TNM-OBJ-008 | Capture acceptance, rejection and withdrawal outcomes. | Reliable negotiation records. |
| TNM-OBJ-009 | Identify pending negotiation actions. | Improved follow-up management. |
| TNM-OBJ-010 | Maintain negotiation history. | Better auditability. |
| TNM-OBJ-011 | Support management oversight. | Improved negotiation monitoring. |
| TNM-OBJ-012 | Standardize successful negotiation handoff. | Better transaction continuity. |

---

## 4. Scope of the To-Be Process

### 4.1 In Scope

1. Negotiation initiation.
2. Customer and property association.
3. Opportunity association.
4. Initial commercial expectation capture.
5. Offer creation.
6. Offer submission and communication tracking.
7. Owner or representative response recording.
8. Counteroffer creation.
9. Revised offer management.
10. Negotiation status tracking.
11. Negotiation history.
12. Offer comparison.
13. Negotiation follow-up activities.
14. Negotiation escalation.
15. Acceptance and rejection recording.
16. Withdrawal and unsuccessful negotiation management.
17. Commercial understanding capture.
18. Negotiation closure.
19. Handoff to Transaction Management.
20. Negotiation reporting.

### 4.2 Out of Scope

The following activities are outside the initial process boundary:

- Legally binding contract preparation.
- Legal advice.
- Property title verification.
- Legal due diligence.
- Drafting or execution of sale deeds.
- Drafting or execution of rental agreements.
- Electronic signatures.
- Escrow management.
- Advance payment collection.
- Brokerage commission invoicing and accounting.
- Loan or mortgage processing.
- Tax calculation and filing.
- Government registration.
- Stamp duty processing.
- Automated property valuation.
- AI-driven negotiation recommendations.
- Automatic negotiation or communication without user authorization.

PropConnect supports the recording and coordination of negotiation information. It does not establish legal enforceability of offers or guarantee that a recorded commercial understanding will result in a completed transaction.

---

## 5. Negotiation Process Architecture

### 5.1 Subprocess 1 – Negotiation Initiation

The agent reviews the related opportunity and determines whether it is appropriate to initiate negotiation.

The agent creates a negotiation record and links it to the customer, property and opportunity.

The system validates the required information and assigns an initial negotiation status.

### 5.2 Subprocess 2 – Offer and Counteroffer Management

The agent captures the initial offer and coordinates its communication to the owner or authorized representative.

Responses are recorded as accepted, rejected or counteroffered.

Each new commercial proposal is recorded as a separate event rather than overwriting previous information.

### 5.3 Subprocess 3 – Negotiation Review and Outcome Management

The agent monitors the negotiation and coordinates further discussions.

The process evaluates whether the parties are willing to continue and whether the commercial terms are acceptable in principle.

The negotiation may continue, be placed on hold or reach an unsuccessful outcome.

### 5.4 Subprocess 4 – Negotiation Closure and Transaction Handoff

When commercial terms are accepted in principle, the agent records the outcome and prepares the handoff information.

The negotiation is then transferred to PG-011 – Transaction Management.

If no agreement is reached, the agent records the closure reason and updates the related opportunity.

---

## 6. Detailed To-Be Workflow

### 6.1 Stage 1 – Identify Negotiation Opportunity

**Responsible Role:** Real Estate Agent

The agent identifies a potential negotiation opportunity based on customer interest.

Possible sources include:

- Completed property visit.
- Customer's initial offer.
- Customer request for price discussion.
- Follow-up discussion.
- Opportunity review.

The agent reviews the related opportunity and customer requirements before initiating negotiation.

### 6.2 Stage 2 – Validate Negotiation Readiness

The agent checks whether sufficient information is available.

Validation includes:

- Valid customer record.
- Valid property record.
- Valid opportunity record.
- Current property availability information.
- Customer interest and intent.
- Responsible agent.
- Relevant owner or representative contact.
- Initial commercial expectations, where available.

If the opportunity is not ready, the agent may create a follow-up activity or return it to the relevant process.

### 6.3 Stage 3 – Create Negotiation Record

The agent creates a new negotiation record.

The system generates a unique Negotiation ID.

The record is associated with:

- Customer ID.
- Property ID.
- Opportunity ID.
- Lead ID, where applicable.
- Site Visit ID, where applicable.
- Responsible Agent ID.
- Property Owner or Representative reference.

The initial negotiation details are captured.

### 6.4 Stage 4 – Capture Initial Commercial Expectations

The agent records the customer's expectations.

Depending on the transaction type, the information may include:

**For property sale:**

- Property asking price.
- Customer's proposed purchase price.
- Expected negotiation range.
- Payment-related expectations, where relevant.
- Proposed commercial conditions.

**For property rental:**

- Advertised monthly rent.
- Customer's proposed monthly rent.
- Security deposit expectations.
- Lease duration expectations.
- Proposed occupancy or commencement date.
- Other commercial conditions.

Additional fields may be configured based on the approved business model.

The platform should distinguish advertised property terms from customer-proposed terms.

### 6.5 Stage 5 – Create Initial Offer

The agent creates an offer record.

The system captures:

- Offer ID.
- Negotiation ID.
- Offer sequence number.
- Offer amount.
- Currency.
- Commercial term type.
- Offer date.
- Offer validity period, where specified.
- Additional conditions.
- Submitted by.
- Current offer status.

The system retains the original offer even when a revised offer is created.

### 6.6 Stage 6 – Review Offer Before Communication

The agent reviews the offer details for completeness.

Where internal review is required by business policy, the offer is submitted to the appropriate manager.

The agent confirms that the offer is ready for communication.

The system should distinguish:

- Draft offer.
- Offer ready for communication.
- Offer communicated.
- Offer awaiting response.

### 6.7 Stage 7 – Communicate Offer to Owner or Representative

The agent communicates the offer to the relevant owner or authorized representative through an approved channel.

The agent records:

- Communication date.
- Communication method.
- Recipient.
- Offer reference.
- Communication outcome.
- Additional notes.

The system should not assume an offer was communicated merely because it was saved.

### 6.8 Stage 8 – Record Owner or Representative Response

The agent records the response received.

Possible responses include:

- Accepted.
- Rejected.
- Counteroffer proposed.
- More information requested.
- Response pending.
- Further discussion required.

The response must be linked to the relevant offer.

Where a counteroffer is received, a new offer record is created with the appropriate direction and relationship to the previous offer.

### 6.9 Stage 9 – Evaluate Counteroffer

Where a counteroffer is received, the agent reviews the revised commercial terms with the customer.

The agent may:

- Present the counteroffer.
- Request clarification.
- Discuss revised expectations.
- Capture customer acceptance.
- Capture customer rejection.
- Submit another revised offer.

Each counteroffer must retain its own record and reference the previous offer where applicable.

### 6.10 Stage 10 – Continue Negotiation Cycle

The process continues through successive offer and counteroffer events.

The agent maintains the communication history and records the current position of each party.

The system should display the negotiation sequence chronologically.

The latest offer must be clearly identifiable without deleting historical offers.

### 6.11 Stage 11 – Manage Negotiation Follow-up

Where a response is pending, the agent creates or schedules a follow-up activity.

Follow-up may include:

- Contacting the customer.
- Contacting the owner.
- Requesting a response to an offer.
- Clarifying commercial terms.
- Discussing revised expectations.
- Confirming whether the parties wish to continue.

Follow-up activities are managed through PG-007.

### 6.12 Stage 12 – Review Negotiation Progress

The agent reviews:

- Number of offers exchanged.
- Latest offer status.
- Current proposed commercial terms.
- Outstanding questions.
- Pending responses.
- Negotiation history.
- Customer willingness to proceed.
- Owner or representative willingness to proceed.

Where the negotiation is delayed or requires management attention, it may be escalated according to business policy.

### 6.13 Stage 13 – Determine Negotiation Outcome

The agent records the negotiation outcome based on the available response and business decision.

Possible outcomes include:

- Accepted in Principle.
- Rejected by Customer.
- Rejected by Owner.
- Withdrawn by Customer.
- Withdrawn by Owner.
- No Agreement Reached.
- On Hold.
- Pending Further Discussion.

Acceptance in principle is a commercial process outcome and must not be represented as a legally executed agreement.

### 6.14 Stage 14 – Capture Agreed Commercial Understanding

Where the parties accept the proposed terms in principle, the agent records the agreed commercial understanding.

The information may include:

- Agreed price or rent.
- Agreed deposit, where applicable.
- Proposed payment conditions.
- Proposed lease duration, where applicable.
- Expected commencement date.
- Other agreed commercial conditions.
- Acceptance date.
- Parties involved.
- Supporting communication references.

The agent records the source and confirmation details where available.

Any terms requiring formal legal documentation are handled through the appropriate external or professional process.

### 6.15 Stage 15 – Initiate Transaction Handoff

Once the negotiation outcome is accepted in principle, the agent initiates a handoff to PG-011 – Transaction Management.

The handoff includes:

- Negotiation ID.
- Customer ID.
- Property ID.
- Opportunity ID.
- Latest accepted offer.
- Agreed commercial understanding.
- Negotiation history.
- Outstanding conditions.
- Relevant documents or communication references.

The receiving process validates the handoff information.

### 6.16 Stage 16 – Manage Unsuccessful Negotiation

Where the parties cannot reach agreement, the agent records the unsuccessful outcome.

The reason may include:

- Price disagreement.
- Deposit disagreement.
- Unacceptable commercial conditions.
- Customer withdrawal.
- Owner withdrawal.
- Property unavailability.
- No response.
- Opportunity no longer relevant.
- Other documented reason.

The related opportunity is updated through PG-005.

The customer may return to Property Search and Matching for alternative options.

### 6.17 Stage 17 – Close Negotiation

The agent closes the negotiation after:

- Successful handoff to Transaction Management.
- Confirmed withdrawal.
- Final rejection.
- No agreement reached.
- Approved closure for another reason.

The system retains the complete offer and communication history.

Closing a negotiation must not automatically delete or close the customer, property or opportunity records.

### 6.18 Stage 18 – Update Management Reporting

Negotiation data becomes available for reporting.

Potential reporting measures include:

- Negotiations initiated.
- Negotiations in progress.
- Offers submitted.
- Counteroffers received.
- Negotiations accepted in principle.
- Negotiations unsuccessful.
- Negotiation duration.
- Offer-to-acceptance rate.
- Negotiations by agent.
- Negotiations by property.
- Successful transaction handoffs.

---

## 7. Negotiation Types and Classification

### 7.1 Negotiation Types

| Type ID | Negotiation Type | Description |
|---|---|---|
| TNM-TYP-001 | Sale Price Negotiation | Commercial discussions relating to a property purchase. |
| TNM-TYP-002 | Rental Negotiation | Discussions relating to rent and rental conditions. |
| TNM-TYP-003 | Deposit Negotiation | Discussions relating to security deposit or advance amount. |
| TNM-TYP-004 | Commercial Terms Negotiation | Discussions relating to other commercial conditions. |
| TNM-TYP-005 | Revised Terms Negotiation | Further discussions following an earlier offer or counteroffer. |

### 7.2 Negotiation Priority

| Priority ID | Priority | Description |
|---|---|---|
| TNM-PRI-001 | High | Time-sensitive negotiation with an immediate required action. |
| TNM-PRI-002 | Medium | Normal negotiation requiring regular monitoring. |
| TNM-PRI-003 | Low | Negotiation with flexible timelines or limited urgency. |

Priority must be separate from negotiation status.

---

## 8. Negotiation Lifecycle and Statuses

| Status ID | Status | Description |
|---|---|---|
| TNM-STS-001 | Draft | Negotiation record is being prepared. |
| TNM-STS-002 | Initiated | Negotiation has been formally recorded. |
| TNM-STS-003 | Pending Initial Offer | Initial commercial offer is awaited. |
| TNM-STS-004 | Offer Drafted | Offer has been created but not communicated. |
| TNM-STS-005 | Offer Communicated | Offer communication has been recorded. |
| TNM-STS-006 | Awaiting Response | Response to the latest offer is pending. |
| TNM-STS-007 | Counteroffer Received | A revised proposal has been received. |
| TNM-STS-008 | Counteroffer Under Review | Counteroffer is being evaluated. |
| TNM-STS-009 | Revised Offer Prepared | A revised offer has been created. |
| TNM-STS-010 | Negotiation in Progress | Commercial discussions are continuing. |
| TNM-STS-011 | Pending Customer Decision | Customer decision is awaited. |
| TNM-STS-012 | Pending Owner Decision | Owner or representative decision is awaited. |
| TNM-STS-013 | On Hold | Negotiation is temporarily paused. |
| TNM-STS-014 | Accepted in Principle | Commercial terms have been accepted in principle. |
| TNM-STS-015 | Rejected | The relevant proposal has been rejected. |
| TNM-STS-016 | Withdrawn | A party has withdrawn from negotiation. |
| TNM-STS-017 | No Agreement Reached | Negotiation ended without an agreement. |
| TNM-STS-018 | Pending Transaction Handoff | Successful negotiation requires handoff. |
| TNM-STS-019 | Handed Over | Transaction handoff has been accepted. |
| TNM-STS-020 | Closed | Negotiation process is closed. |

A negotiation may move between active statuses according to the latest event.

Historical offer statuses must remain available even when the overall negotiation status changes.

---

## 9. Offer and Counteroffer Management

### 9.1 Offer Direction

| Direction ID | Direction | Description |
|---|---|---|
| TNM-DIR-001 | Customer to Owner | Offer submitted by or on behalf of the customer. |
| TNM-DIR-002 | Owner to Customer | Counteroffer submitted by or on behalf of the owner. |

### 9.2 Offer Status

| Offer Status ID | Status | Description |
|---|---|---|
| TNM-OFS-001 | Draft | Offer is being prepared. |
| TNM-OFS-002 | Submitted for Review | Offer is awaiting internal review where required. |
| TNM-OFS-003 | Ready for Communication | Offer is ready to be communicated. |
| TNM-OFS-004 | Communicated | Offer has been communicated. |
| TNM-OFS-005 | Awaiting Response | Response is pending. |
| TNM-OFS-006 | Countered | A counteroffer has been received. |
| TNM-OFS-007 | Accepted | Offer has been accepted as recorded. |
| TNM-OFS-008 | Rejected | Offer has been rejected. |
| TNM-OFS-009 | Withdrawn | Offer has been withdrawn. |
| TNM-OFS-010 | Superseded | A newer offer has replaced the current offer for active consideration. |
| TNM-OFS-011 | Expired | Offer validity period has ended. |

### 9.3 Offer History Principles

- Every offer must have a unique Offer ID.
- Offers must be linked to a Negotiation ID.
- Each revised proposal must create a new offer record.
- The previous offer must remain accessible.
- Each counteroffer must reference the offer it responds to, where known.
- Offer direction must identify which party proposed the terms.
- The system must identify the latest active offer.
- Accepted offers must retain their acceptance information.
- Offer expiry must not automatically mean the negotiation is closed.
- Offer acceptance must not automatically create a legally binding agreement.

---

## 10. Commercial Term Categories

| Term ID | Commercial Term | Applicability |
|---|---|---|
| TNM-TERM-001 | Sale Price | Property sale. |
| TNM-TERM-002 | Monthly Rent | Property rental. |
| TNM-TERM-003 | Security Deposit | Rental or other applicable arrangement. |
| TNM-TERM-004 | Advance Payment | Where applicable and agreed. |
| TNM-TERM-005 | Lease Duration | Rental. |
| TNM-TERM-006 | Proposed Commencement Date | Sale or rental, as applicable. |
| TNM-TERM-007 | Payment Conditions | Where commercially discussed. |
| TNM-TERM-008 | Other Commercial Conditions | Additional agreed terms. |

The actual term set should be configurable according to the transaction type.

The system should preserve the distinction between proposed, counterproposed and accepted-in-principle terms.

---

## 11. Decision Gateways

| Decision ID | Decision Point | Evaluation | Possible Outcomes |
|---|---|---|---|
| TNM-DEC-001 | Is the opportunity valid? | Validate opportunity reference. | Continue / Return for Correction. |
| TNM-DEC-002 | Is the customer valid? | Validate customer reference. | Continue / Correct Reference. |
| TNM-DEC-003 | Is the property valid and available? | Review property record and availability. | Continue / Hold / Stop. |
| TNM-DEC-004 | Is negotiation readiness established? | Review customer intent and supporting information. | Initiate / Follow-up Required. |
| TNM-DEC-005 | Is the initial offer complete? | Validate required offer details. | Proceed / Request Information. |
| TNM-DEC-006 | Is internal review required? | Apply configured approval policy. | Submit for Review / Communicate. |
| TNM-DEC-007 | Has the offer been communicated? | Review communication record. | Await Response / Complete Communication. |
| TNM-DEC-008 | Has a response been received? | Review latest offer response. | Continue / Follow-up. |
| TNM-DEC-009 | Is the offer accepted? | Review recorded response. | Accepted / Rejected / Counteroffer. |
| TNM-DEC-010 | Is a counteroffer received? | Review revised proposal. | Evaluate / Continue Waiting. |
| TNM-DEC-011 | Does the customer accept the counteroffer? | Record customer response. | Accept / Revise / Reject. |
| TNM-DEC-012 | Does the owner accept the revised offer? | Record owner response. | Accept / Counter / Reject. |
| TNM-DEC-013 | Should negotiation continue? | Review willingness of parties. | Continue / Hold / Close. |
| TNM-DEC-014 | Is escalation required? | Review delay, value or exception criteria. | Escalate / Continue. |
| TNM-DEC-015 | Have terms been accepted in principle? | Validate acceptance information. | Prepare Handoff / Continue Negotiation. |
| TNM-DEC-016 | Is handoff information complete? | Validate transaction handoff data. | Submit / Return for Correction. |
| TNM-DEC-017 | Has transaction handoff been accepted? | Review receiving process status. | Close Negotiation / Resolve Handoff Issue. |
| TNM-DEC-018 | Has negotiation failed or been withdrawn? | Review outcome and reason. | Close / Continue Alternative Action. |

---

## 12. Business Rules

| Rule ID | Business Rule | Enforcement |
|---|---|---|
| TNM-BR-001 | Every negotiation must have a unique system-generated Negotiation ID. | System generation. |
| TNM-BR-002 | Every negotiation must reference a valid customer. | Relationship validation. |
| TNM-BR-003 | Every negotiation must reference a valid property. | Relationship validation. |
| TNM-BR-004 | Every negotiation must reference a valid opportunity. | Relationship validation. |
| TNM-BR-005 | Every active negotiation must have an assigned responsible agent. | Mandatory validation. |
| TNM-BR-006 | Negotiation initiation must follow an identified customer interest or commercial discussion trigger. | Process validation. |
| TNM-BR-007 | Initial offers must contain the required commercial information for the transaction type. | Mandatory validation. |
| TNM-BR-008 | Sale and rental offers must use the appropriate commercial term structure. | Data validation. |
| TNM-BR-009 | Advertised property terms and customer offers must be stored separately. | Data integrity. |
| TNM-BR-010 | Each offer must have a unique Offer ID. | System generation. |
| TNM-BR-011 | Every offer must be associated with a negotiation record. | Relationship validation. |
| TNM-BR-012 | Revised offers must not overwrite previous offer records. | History preservation. |
| TNM-BR-013 | Counteroffers must identify the responding party where known. | Mandatory classification. |
| TNM-BR-014 | The latest active offer must be identifiable. | Offer sequencing. |
| TNM-BR-015 | Offer communication must be recorded separately from offer creation. | Communication control. |
| TNM-BR-016 | An offer must not be marked communicated without communication evidence or confirmation. | Status validation. |
| TNM-BR-017 | Offer responses must be linked to the relevant offer. | Relationship validation. |
| TNM-BR-018 | Rejected offers must retain the rejection status and available reason. | History preservation. |
| TNM-BR-019 | Offer withdrawal must be recorded with the initiating party where known. | Mandatory classification. |
| TNM-BR-020 | Expired offers must remain available in negotiation history. | Record retention. |
| TNM-BR-021 | Negotiation follow-ups must be linked to the relevant negotiation. | Relationship validation. |
| TNM-BR-022 | Negotiation status must reflect the latest valid process event. | Status governance. |
| TNM-BR-023 | Negotiations on hold must have a recorded reason. | Mandatory validation. |
| TNM-BR-024 | Negotiations closed without agreement must have an outcome reason. | Mandatory validation. |
| TNM-BR-025 | Acceptance in principle must be distinguished from formal legal execution. | Process boundary control. |
| TNM-BR-026 | Accepted commercial terms must be recorded with the relevant acceptance details. | Data validation. |
| TNM-BR-027 | Only authorized users may update negotiation and offer information. | Role-based access. |
| TNM-BR-028 | Material changes to commercial terms must be traceable. | Audit control. |
| TNM-BR-029 | Negotiation closure must not automatically close the related customer record. | Process separation. |
| TNM-BR-030 | Successful negotiation must be handed over to PG-011. | Handoff validation. |
| TNM-BR-031 | Transaction handoff must include the latest accepted-in-principle commercial terms. | Mandatory validation. |
| TNM-BR-032 | Negotiation handoff must retain references to the relevant offers and communication history. | Traceability. |
| TNM-BR-033 | Failed negotiation outcomes must be communicated to the related opportunity process. | Integration control. |
| TNM-BR-034 | Customer and owner contact information must be visible only to authorized users. | Privacy control. |
| TNM-BR-035 | Historical negotiation records must be retained according to the applicable retention policy. | Data governance. |

---

## 13. Data Requirements

### 13.1 Negotiation Master Data

| Data ID | Attribute | Description | Requirement |
|---|---|---|---|
| TNM-D-001 | Negotiation ID | Unique negotiation reference. | Mandatory, system-generated. |
| TNM-D-002 | Customer ID | Customer associated with negotiation. | Mandatory. |
| TNM-D-003 | Property ID | Property under negotiation. | Mandatory. |
| TNM-D-004 | Opportunity ID | Related opportunity reference. | Mandatory. |
| TNM-D-005 | Lead ID | Related lead reference. | Optional. |
| TNM-D-006 | Site Visit ID | Related site visit reference. | Optional. |
| TNM-D-007 | Agent ID | Responsible agent. | Mandatory. |
| TNM-D-008 | Owner / Representative ID | Relevant owner or representative. | Where applicable. |
| TNM-D-009 | Negotiation Type | Sale, rental or other approved type. | Mandatory. |
| TNM-D-010 | Negotiation Priority | High, Medium or Low. | Optional. |
| TNM-D-011 | Negotiation Status | Current lifecycle status. | Mandatory. |
| TNM-D-012 | Initiation Date | Date negotiation was initiated. | System-generated. |
| TNM-D-013 | Negotiation Objective | Purpose of the commercial discussion. | Mandatory. |
| TNM-D-014 | Negotiation Notes | Relevant discussion information. | Optional. |
| TNM-D-015 | Negotiation Closure Date | Date of closure. | Conditional. |
| TNM-D-016 | Closure Reason | Reason negotiation ended. | Conditional. |

### 13.2 Offer Data

| Data ID | Attribute | Description |
|---|---|---|
| TNM-D-017 | Offer ID | Unique offer reference. |
| TNM-D-018 | Offer Sequence Number | Sequence within negotiation. |
| TNM-D-019 | Offer Direction | Customer to owner or owner to customer. |
| TNM-D-020 | Offer Amount | Proposed monetary amount. |
| TNM-D-021 | Currency | Currency of the offer. |
| TNM-D-022 | Commercial Term Type | Sale price, rent, deposit or other term. |
| TNM-D-023 | Offer Date | Date offer was created. |
| TNM-D-024 | Offer Validity Date | Expiry date, where specified. |
| TNM-D-025 | Offer Status | Current offer status. |
| TNM-D-026 | Previous Offer ID | Reference to preceding offer. |
| TNM-D-027 | Responding Party | Party providing the response. |
| TNM-D-028 | Offer Conditions | Additional commercial conditions. |
| TNM-D-029 | Created By | User who created the offer. |
| TNM-D-030 | Created Date | Offer creation timestamp. |

### 13.3 Communication and Response Data

| Data ID | Attribute | Description |
|---|---|---|
| TNM-D-031 | Communication ID | Unique communication reference, where maintained. |
| TNM-D-032 | Offer ID | Offer associated with communication. |
| TNM-D-033 | Communication Method | Approved communication channel. |
| TNM-D-034 | Communication Date | Date of communication. |
| TNM-D-035 | Recipient | Intended recipient. |
| TNM-D-036 | Communication Status | Sent, delivered, failed or manually confirmed, as supported. |
| TNM-D-037 | Response Date | Date response was received. |
| TNM-D-038 | Response Type | Accepted, rejected, counteroffer or other response. |
| TNM-D-039 | Response Notes | Additional response information. |
| TNM-D-040 | Supporting Reference | Reference to relevant correspondence or attachment. |

### 13.4 Accepted Commercial Understanding Data

| Data ID | Attribute | Description |
|---|---|---|
| TNM-D-041 | Accepted Offer ID | Offer accepted in principle. |
| TNM-D-042 | Accepted Amount | Accepted commercial amount. |
| TNM-D-043 | Accepted Commercial Terms | Summary of accepted terms. |
| TNM-D-044 | Acceptance Date | Date acceptance was recorded. |
| TNM-D-045 | Acceptance Source | Source of acceptance information. |
| TNM-D-046 | Outstanding Conditions | Conditions requiring further action. |
| TNM-D-047 | Transaction Handoff Status | Status of handoff to PG-011. |
| TNM-D-048 | Transaction Reference | Related transaction reference, where created. |

All monetary values must use appropriate currency and decimal precision. The applicable currency and commercial data conventions must be confirmed during requirements validation.

---

## 14. Roles and Responsibilities

| Role | Responsibilities |
|---|---|
| Real Estate Agent | Initiates negotiations, captures offers, coordinates discussions and records responses. |
| Sales Manager | Reviews negotiations, supports escalations and oversees commercial coordination. |
| Operations Coordinator | Supports documentation and coordination where assigned. |
| Property Owner / Seller | Provides commercial responses through the established communication process. |
| Authorized Property Representative | Communicates owner-approved commercial responses where applicable. |
| Buyer / Tenant | Provides offers, evaluates counteroffers and communicates decisions. |
| Business Owner / Sponsor | Provides business-level direction and defines applicable commercial authority. |
| System Administrator | Maintains configuration and access permissions. |
| Business Analyst | Defines requirements, process rules and traceability. |

### 14.1 Responsibility Principles

- The agent is responsible for maintaining the negotiation record.
- The agent must distinguish customer proposals from owner proposals.
- The agent must record the source of important commercial decisions.
- Sales management may review or escalate negotiations according to business policy.
- Commercial commitments must only be communicated by appropriately authorized persons.
- Legal execution remains with the relevant parties and authorized professionals.

---

## 15. Exception and Alternative Flow Management

| Exception ID | Scenario | Expected Response |
|---|---|---|
| TNM-EX-001 | Opportunity reference is invalid. | Prevent initiation and request correction. |
| TNM-EX-002 | Customer record is unavailable. | Create or correct customer information before proceeding. |
| TNM-EX-003 | Property is no longer available. | Hold or stop negotiation and update opportunity. |
| TNM-EX-004 | Negotiation readiness is not established. | Return to follow-up or opportunity review. |
| TNM-EX-005 | Initial offer is incomplete. | Request missing commercial information. |
| TNM-EX-006 | Offer requires internal review. | Route for review according to configured policy. |
| TNM-EX-007 | Offer communication fails. | Record failure and retry through an approved channel. |
| TNM-EX-008 | Owner does not respond. | Create follow-up and retain Awaiting Response status. |
| TNM-EX-009 | Customer does not respond to counteroffer. | Create follow-up and monitor response. |
| TNM-EX-010 | Counteroffer contains incomplete terms. | Request clarification before proceeding. |
| TNM-EX-011 | Multiple counteroffers are exchanged. | Retain each offer in sequence. |
| TNM-EX-012 | Customer rejects the counteroffer. | Record rejection and evaluate alternative action. |
| TNM-EX-013 | Owner rejects the customer offer. | Record rejection and update negotiation status. |
| TNM-EX-014 | Customer withdraws from negotiation. | Record withdrawal and reason. |
| TNM-EX-015 | Owner withdraws from negotiation. | Record withdrawal and notify relevant participants. |
| TNM-EX-016 | Commercial expectations cannot be aligned. | Record unsuccessful outcome. |
| TNM-EX-017 | Offer validity period expires. | Update offer status and review whether negotiation continues. |
| TNM-EX-018 | Negotiation is delayed. | Escalate or create follow-up according to policy. |
| TNM-EX-019 | Agreed terms require clarification. | Keep handoff pending until required details are clarified. |
| TNM-EX-020 | Accepted offer is later withdrawn. | Record withdrawal and review negotiation and opportunity status. |
| TNM-EX-021 | Property becomes unavailable after acceptance in principle. | Escalate and coordinate appropriate closure or alternative. |
| TNM-EX-022 | Transaction handoff information is incomplete. | Return handoff for correction. |
| TNM-EX-023 | Receiving process rejects the handoff. | Record reason and resolve outstanding information. |
| TNM-EX-024 | System is unavailable during negotiation updates. | Follow approved contingency procedure and reconcile records. |

---

## 16. Functional Capabilities

| Capability ID | Functional Capability | Description |
|---|---|---|
| TNM-FC-001 | Negotiation Initiation | Create negotiation records. |
| TNM-FC-002 | Customer Association | Link negotiation to customer. |
| TNM-FC-003 | Property Association | Link negotiation to property. |
| TNM-FC-004 | Opportunity Association | Link negotiation to opportunity. |
| TNM-FC-005 | Negotiation Classification | Classify sale, rental and other approved types. |
| TNM-FC-006 | Negotiation Status Management | Maintain negotiation lifecycle. |
| TNM-FC-007 | Initial Offer Creation | Capture customer or owner proposal. |
| TNM-FC-008 | Offer Review | Support internal review where required. |
| TNM-FC-009 | Offer Communication Tracking | Record communication events. |
| TNM-FC-010 | Counteroffer Management | Capture counteroffers. |
| TNM-FC-011 | Offer Version History | Maintain chronological offer records. |
| TNM-FC-012 | Offer Comparison | Display differences between proposals. |
| TNM-FC-013 | Response Management | Record acceptance, rejection and other responses. |
| TNM-FC-014 | Negotiation Follow-up | Create follow-up activities. |
| TNM-FC-015 | Negotiation Escalation | Support escalation of delayed or exceptional cases. |
| TNM-FC-016 | Commercial Term Capture | Record proposed and accepted commercial terms. |
| TNM-FC-017 | Negotiation Outcome Management | Record successful and unsuccessful outcomes. |
| TNM-FC-018 | Negotiation Closure | Close completed negotiation records. |
| TNM-FC-019 | Transaction Handoff | Transfer successful negotiations to PG-011. |
| TNM-FC-020 | Opportunity Update | Communicate negotiation outcomes to PG-005. |
| TNM-FC-021 | Negotiation History | Maintain offer and communication history. |
| TNM-FC-022 | Negotiation Reporting | Provide management reports. |
| TNM-FC-023 | Access and Audit Controls | Restrict updates and maintain accountability. |

---

## 17. Process Controls

| Control ID | Control | Purpose |
|---|---|---|
| TNM-CTRL-001 | Negotiation ID validation | Ensure unique negotiation identification. |
| TNM-CTRL-002 | Customer and property validation | Maintain valid relationships. |
| TNM-CTRL-003 | Opportunity association control | Ensure negotiation traceability. |
| TNM-CTRL-004 | Negotiation readiness validation | Prevent premature initiation. |
| TNM-CTRL-005 | Offer completeness validation | Prevent incomplete commercial proposals. |
| TNM-CTRL-006 | Offer sequence control | Maintain offer chronology. |
| TNM-CTRL-007 | Counteroffer relationship control | Preserve offer relationships. |
| TNM-CTRL-008 | Offer communication control | Distinguish creation from communication. |
| TNM-CTRL-009 | Response recording control | Preserve party responses. |
| TNM-CTRL-010 | Commercial term history control | Maintain proposed and revised terms. |
| TNM-CTRL-011 | Negotiation follow-up control | Track pending actions. |
| TNM-CTRL-012 | Escalation control | Support timely management intervention. |
| TNM-CTRL-013 | Acceptance validation | Record acceptance information accurately. |
| TNM-CTRL-014 | Commercial authority control | Restrict unauthorized commitments. |
| TNM-CTRL-015 | Closure reason control | Ensure unsuccessful outcomes are traceable. |
| TNM-CTRL-016 | Transaction handoff validation | Ensure required handoff information is available. |
| TNM-CTRL-017 | Offer history retention | Prevent loss of previous proposals. |
| TNM-CTRL-018 | Role-based access control | Prevent unauthorized updates. |
| TNM-CTRL-019 | Audit trail control | Preserve user and timestamp information. |
| TNM-CTRL-020 | Reporting definition control | Maintain consistent negotiation measurements. |

---

## 18. Performance Measurement and KPIs

| KPI ID | KPI | Measurement Approach |
|---|---|---|
| TNM-KPI-001 | Negotiation Initiation Volume | Total negotiations initiated during the reporting period. |
| TNM-KPI-002 | Active Negotiation Volume | Total negotiations currently in active statuses. |
| TNM-KPI-003 | Offer Submission Rate | Negotiations with at least one communicated offer ÷ negotiations initiated × 100. |
| TNM-KPI-004 | Counteroffer Rate | Negotiations with counteroffers ÷ negotiations with communicated offers × 100. |
| TNM-KPI-005 | Acceptance-in-Principle Rate | Negotiations reaching acceptance in principle ÷ negotiations closed or decided during the period × 100. |
| TNM-KPI-006 | Negotiation Success Rate | Negotiations accepted in principle ÷ negotiations closed during the period × 100. |
| TNM-KPI-007 | Negotiation Failure Rate | Negotiations closed without agreement ÷ negotiations closed during the period × 100. |
| TNM-KPI-008 | Average Negotiation Duration | Average time between initiation and final negotiation outcome. |
| TNM-KPI-009 | Average Offer Response Time | Average time between offer communication and recorded response. |
| TNM-KPI-010 | Average Offers per Negotiation | Total offers recorded ÷ total negotiations. |
| TNM-KPI-011 | Pending Response Volume | Number of offers awaiting response. |
| TNM-KPI-012 | Overdue Negotiation Follow-up Rate | Overdue negotiation follow-ups ÷ due negotiation follow-ups × 100. |
| TNM-KPI-013 | Transaction Handoff Rate | Accepted-in-principle negotiations handed over ÷ accepted-in-principle negotiations × 100. |
| TNM-KPI-014 | Handoff Acceptance Rate | Handoffs accepted by PG-011 ÷ handoffs submitted × 100. |
| TNM-KPI-015 | Negotiations by Agent | Number of negotiations managed by each agent. |
| TNM-KPI-016 | Negotiations by Transaction Type | Negotiations grouped by sale and rental. |

### KPI Governance

- Negotiation success must be based on recorded acceptance in principle, not assumed transaction completion.
- Offer response time should use recorded communication and response timestamps.
- Negotiation duration should use consistent start and end events.
- Failed, withdrawn and on-hold negotiations must be reported separately.
- Transaction handoff rate must distinguish submitted handoffs from accepted handoffs.
- KPI baselines and targets must be established using validated business data.

---

## 19. Integration with Other Process Groups

| Related Process Group | Integration | Information Exchanged |
|---|---|---|
| PG-001 – Property Acquisition and Management | Provides property information and availability. | Property ID, listing status and relevant details. |
| PG-002 – Property Owner and Seller Management | Provides owner and representative information. | Owner and authorized contact references. |
| PG-003 – Customer Management | Provides customer information. | Customer ID and contact details. |
| PG-005 – Lead and Opportunity Management | Initiates negotiation from a qualified opportunity and receives outcomes. | Opportunity ID and progression status. |
| PG-006 – Agent Assignment and Coordination | Provides responsible agent information. | Agent ID and assignment. |
| PG-007 – Follow-up Management | Supports pending responses and negotiation follow-ups. | Follow-up activity and due date. |
| PG-008 – Property Search and Matching | Provides property alternatives when negotiation fails. | Property and requirement references. |
| PG-009 – Site Visit Management | Provides visit outcomes and customer feedback. | Site Visit ID and visit outcome. |
| PG-011 – Transaction Management | Receives successful negotiation handoffs. | Accepted offer and commercial understanding. |
| PG-012 – Management Reporting | Receives negotiation performance information. | Negotiation status, offers and outcomes. |
| PG-013 – User and Access Administration | Controls access to negotiation records. | Roles and permissions. |

### 19.1 Key Handoffs

| Handoff ID | From | To | Handoff Event | Information |
|---|---|---|---|---|
| TNM-HO-001 | PG-005 | PG-010 | Opportunity reaches negotiation readiness. | Opportunity, customer and property references. |
| TNM-HO-002 | PG-009 | PG-010 | Customer expresses commercial interest after visit. | Visit outcome and customer feedback. |
| TNM-HO-003 | PG-002 | PG-010 | Owner or representative information is required. | Authorized contact reference. |
| TNM-HO-004 | PG-006 | PG-010 | Responsible agent is identified. | Agent assignment. |
| TNM-HO-005 | PG-010 | PG-007 | Offer response or negotiation action is pending. | Negotiation and offer references. |
| TNM-HO-006 | PG-010 | PG-005 | Negotiation outcome affects opportunity progression. | Negotiation outcome and reason. |
| TNM-HO-007 | PG-010 | PG-008 | Negotiation fails and alternatives are required. | Customer requirement and rejection context. |
| TNM-HO-008 | PG-010 | PG-011 | Commercial terms are accepted in principle. | Accepted offer and negotiation information. |
| TNM-HO-009 | PG-010 | PG-012 | Negotiation information becomes reportable. | Offers, statuses and outcomes. |

---

## 20. AS-IS to To-Be Improvement Mapping

| AS-IS Observation / Potential Issue | To-Be Improvement | Expected Benefit |
|---|---|---|
| Negotiation discussions may occur across separate communication channels. | Centralized negotiation records. | Improved visibility. |
| Initial offers may not be recorded consistently. | Structured offer capture. | Better information quality. |
| Counteroffers may be difficult to trace. | Separate offer and counteroffer records. | Improved history. |
| Earlier commercial proposals may be overwritten. | Offer sequence and version history. | Better traceability. |
| Pending responses may not be systematically monitored. | Negotiation follow-up integration. | Improved response management. |
| Negotiation status may be unclear. | Defined negotiation lifecycle. | Better management oversight. |
| Commercial acceptance may be confused with transaction completion. | Explicit acceptance-in-principle status and handoff. | Clear process boundaries. |
| Failed negotiations may not capture structured reasons. | Outcome and closure reason management. | Better reporting. |
| Successful negotiations may require manual information transfer. | Standardized transaction handoff. | Improved continuity. |
| Management may lack consolidated negotiation information. | Negotiation dashboard and KPIs. | Better decision support. |

---

## 21. Proposed User Experience Considerations

### 21.1 Negotiation Overview Screen

Should display:

- Negotiation ID.
- Customer.
- Property.
- Opportunity.
- Assigned agent.
- Negotiation type.
- Current status.
- Latest offer.
- Pending action.
- Initiation date.
- Last updated date.

### 21.2 Create Negotiation Screen

Should allow the agent to:

- Select an opportunity.
- Identify the customer.
- Select the property.
- Associate a related site visit.
- Select negotiation type.
- Assign responsible agent.
- Enter initial commercial expectations.
- Add relevant notes.

### 21.3 Offer and Counteroffer Screen

Should allow the agent to:

- Create an offer.
- Select offer direction.
- Enter proposed amount.
- Select commercial term type.
- Record additional conditions.
- Specify validity period.
- Record communication.
- Record response.
- Create a counteroffer.

### 21.4 Negotiation History Screen

Should display a chronological timeline containing:

- Offer creation.
- Offer communication.
- Response received.
- Counteroffer submitted.
- Revised terms.
- Customer decision.
- Owner decision.
- Follow-up activities.
- Negotiation status changes.

Previous offers must remain accessible.

### 21.5 Negotiation Detail Screen

Should display:

- Customer and property information.
- Related opportunity.
- Current commercial position.
- Latest offer.
- Previous offers.
- Pending responses.
- Follow-up activities.
- Negotiation notes.
- Outcome and closure details.

### 21.6 Negotiation Handoff Screen

Should allow the responsible agent to:

- Review the accepted offer.
- Confirm commercial terms.
- Identify outstanding conditions.
- Attach or reference supporting information.
- Submit the handoff to Transaction Management.
- Track handoff acceptance or return for correction.

### 21.7 Negotiation Dashboard

Should provide visibility into:

- Active negotiations.
- Offers awaiting response.
- Counteroffers under review.
- Negotiations on hold.
- Negotiations accepted in principle.
- Negotiations without agreement.
- Pending follow-ups.
- Handoffs awaiting acceptance.
- Negotiation activity by agent.

These are proposed interface capabilities and will be refined during solution design.

---

## 22. Non-Functional Considerations

| Category | Requirement Consideration |
|---|---|
| Security | Restrict negotiation and commercial information to authorized users. |
| Privacy | Protect customer and owner contact information. |
| Data Integrity | Maintain valid relationships among offers, negotiations and opportunities. |
| Auditability | Preserve all material offer and status changes. |
| Performance | Support efficient retrieval of negotiation history. |
| Usability | Present offers and counteroffers in a clear chronological format. |
| Reliability | Prevent unintended loss or overwriting of commercial information. |
| Maintainability | Allow approved updates to negotiation statuses and term categories. |
| Availability | Support access to active negotiation records during business operations. |
| Compatibility | Support agreed web browsers and devices. |

---

## 23. Dependencies

| Dependency ID | Dependency | Related Process / Area |
|---|---|---|
| TNM-DEP-001 | Customer records must be available. | PG-003 |
| TNM-DEP-002 | Property records and availability must be maintained. | PG-001 |
| TNM-DEP-003 | Owner and representative contact information must be available. | PG-002 |
| TNM-DEP-004 | Qualified opportunities must be maintained. | PG-005 |
| TNM-DEP-005 | Responsible agents must be assigned. | PG-006 |
| TNM-DEP-006 | Follow-up activities must support negotiation monitoring. | PG-007 |
| TNM-DEP-007 | Site visit outcomes must be available where negotiation follows a visit. | PG-009 |
| TNM-DEP-008 | Alternative property search must be supported. | PG-008 |
| TNM-DEP-009 | Transaction Management must accept negotiation handoffs. | PG-011 |
| TNM-DEP-010 | User permissions must support negotiation activities. | PG-013 |
| TNM-DEP-011 | Management reporting must consume negotiation information. | PG-012 |
| TNM-DEP-012 | Approved communication methods must be defined. | Communication / Administration |
| TNM-DEP-013 | Business authority and approval rules must be defined. | Business Governance |

---

## 24. Assumptions

| Assumption ID | Assumption | Validation Requirement |
|---|---|---|
| TNM-ASM-001 | Negotiations are coordinated by assigned real estate agents. | Confirm responsibility model. |
| TNM-ASM-002 | Each negotiation is associated with one primary customer and one property. | Confirm relationship model. |
| TNM-ASM-003 | A negotiation is associated with an opportunity. | Confirm process relationship. |
| TNM-ASM-004 | Multiple offers and counteroffers may occur within one negotiation. | Confirm offer model. |
| TNM-ASM-005 | Offers are recorded by agents on behalf of the relevant parties. | Confirm operational procedure. |
| TNM-ASM-006 | Owner or representative responses may be received outside the platform. | Confirm communication approach. |
| TNM-ASM-007 | Commercial acceptance can be recorded before formal transaction documentation. | Confirm process boundary. |
| TNM-ASM-008 | Sales management may review or escalate negotiations. | Confirm approval and escalation authority. |
| TNM-ASM-009 | Sale and rental negotiations require different commercial term attributes. | Confirm data requirements. |
| TNM-ASM-010 | The initial release will not automate negotiation decisions. | Confirm solution scope. |
| TNM-ASM-011 | Transaction handoff occurs after acceptance in principle and completion of required handoff information. | Confirm handoff criteria. |
| TNM-ASM-012 | Historical offers should remain available after negotiation closure. | Confirm retention policy. |

---

## 25. Constraints

| Constraint ID | Constraint | Impact |
|---|---|---|
| TNM-CON-001 | External communication integration is not confirmed. | Offer communication may require manual tracking. |
| TNM-CON-002 | Commercial approval authority is not yet defined. | Internal review rules require validation. |
| TNM-CON-003 | Legal acceptance and agreement execution are outside platform responsibility. | The system records commercial understanding only. |
| TNM-CON-004 | Property availability may change during negotiation. | Availability must be reviewed before handoff. |
| TNM-CON-005 | Customer and owner responses may be received through different channels. | Communication history may require manual entry. |
| TNM-CON-006 | Automated valuation is outside initial scope. | Offer evaluation is based on business and user input. |
| TNM-CON-007 | AI-driven negotiation recommendations are outside initial scope. | Negotiation remains user-managed. |
| TNM-CON-008 | Payment collection is outside the negotiation process. | Payment activities are handled separately. |
| TNM-CON-009 | Formal contract generation and e-signature are outside initial scope. | External documentation processes remain applicable. |

---

## 26. Open Questions for Business Validation

| Question ID | Open Question | Area |
|---|---|---|
| TNM-OQ-001 | Who is authorized to initiate a negotiation? | Roles |
| TNM-OQ-002 | Is manager approval required before an offer is communicated? | Approval |
| TNM-OQ-003 | Which offer types must be supported in the initial release? | Offer Classification |
| TNM-OQ-004 | Should sale and rental negotiations use different workflows? | Process Design |
| TNM-OQ-005 | What mandatory fields should be captured for a sale offer? | Data Requirements |
| TNM-OQ-006 | What mandatory fields should be captured for a rental offer? | Data Requirements |
| TNM-OQ-007 | Should offer validity dates be mandatory? | Offer Management |
| TNM-OQ-008 | How should the system handle expired offers? | Offer Lifecycle |
| TNM-OQ-009 | Can multiple counteroffers be recorded within one negotiation? | Counteroffer Management |
| TNM-OQ-010 | Should offers be reviewed by a manager before communication? | Governance |
| TNM-OQ-011 | Which communication channels should be supported? | Communication |
| TNM-OQ-012 | Should communication records include attachments or external references? | Documentation |
| TNM-OQ-013 | What are the approved negotiation escalation conditions? | Escalation |
| TNM-OQ-014 | Should negotiation follow-up reminders be automated? | Follow-up |
| TNM-OQ-015 | Who can record acceptance on behalf of the customer or owner? | Authority |
| TNM-OQ-016 | What evidence is required to record acceptance in principle? | Acceptance |
| TNM-OQ-017 | Which commercial terms are mandatory before transaction handoff? | Handoff |
| TNM-OQ-018 | Who validates successful negotiation handoffs? | Transaction Management |
| TNM-OQ-019 | Should an unsuccessful negotiation automatically return the opportunity to property search? | Opportunity Management |
| TNM-OQ-020 | Which closure reasons should be available? | Closure |
| TNM-OQ-021 | Should the system support negotiation comparison across multiple properties? | Future Capability |
| TNM-OQ-022 | What management reports are required for negotiation performance? | Reporting |
| TNM-OQ-023 | What is the retention period for historical offers and communications? | Data Governance |
| TNM-OQ-024 | What currency and monetary precision rules should apply? | Data Standards |

---

## 27. Traceability

| Related Reference | Relationship |
|---|---|
| PC-PI-002 | Addresses potential challenges in deal coordination and commercial tracking. |
| PC-PI-003 | Supports business objectives relating to transaction visibility and operational efficiency. |
| PC-PI-005 | Aligns with the defined Negotiation Management scope. |
| PC-BAP-001 | Follows the agreed Business Analysis Approach. |
| PC-BAP-005 | Applies requirements traceability and change management principles. |
| PC-PA-001 | Aligns with PG-010 and process IDs PR-037 to PR-040. |
| PC-PA-021 | Uses the AS-IS Negotiation Management analysis as the current-state reference. |
| PC-PA-029 | Follows the To-Be Business Process Framework. |
| PC-PA-034 | Uses lead and opportunity information. |
| PC-PA-036 | Integrates negotiation follow-up activities. |
| PC-PA-038 | Uses site visit outcomes and customer feedback. |

---

## 28. Entry and Exit Criteria

### 28.1 Process Entry Criteria

The process may begin when:

- A valid opportunity is ready for negotiation.
- A customer has expressed commercial interest.
- A property has been identified.
- Relevant customer and property records are available.
- A responsible agent has been assigned.

### 28.2 Negotiation Initiation Exit Criteria

Negotiation initiation is complete when:

- A unique Negotiation ID is generated.
- Customer and property references are validated.
- The opportunity is linked.
- The responsible agent is assigned.
- Negotiation type and initial details are recorded.

### 28.3 Offer Management Exit Criteria

Offer management is complete for a particular negotiation stage when:

- The offer has been recorded.
- Required commercial information is captured.
- Communication has been recorded where applicable.
- The response is recorded or identified as pending.
- Counteroffers are retained in sequence.

### 28.4 Negotiation Outcome Exit Criteria

Negotiation outcome is determined when:

- Acceptance in principle is recorded; or
- A final rejection, withdrawal or no-agreement outcome is recorded; or
- The negotiation is placed on hold with a defined next action.

### 28.5 Successful Handoff Exit Criteria

A successful handoff is complete when:

- The accepted-in-principle offer is identified.
- Relevant commercial terms are recorded.
- Outstanding conditions are documented.
- Required supporting references are available.
- Transaction Management accepts the handoff.

### 28.6 Process Closure Criteria

The negotiation may be closed when:

- Successful transaction handoff is accepted; or
- Negotiation is withdrawn; or
- No agreement is reached; or
- The negotiation is otherwise closed with an appropriate reason.

The related opportunity must be updated independently according to PG-005.

---

## 29. Expected Business Benefits

The proposed future-state process is expected to support:

1. Centralized negotiation records.
2. Consistent offer and counteroffer capture.
3. Better visibility into commercial discussions.
4. Improved traceability of revised proposals.
5. Clear ownership of negotiation activities.
6. Better monitoring of pending responses.
7. Improved follow-up coordination.
8. Structured negotiation outcome recording.
9. Clear distinction between acceptance in principle and formal transaction completion.
10. Improved handoff to Transaction Management.
11. Better visibility into unsuccessful negotiations.
12. Improved management reporting and performance measurement.

Benefits should be assessed after implementation using agreed business baselines and targets.

---

## 30. Validation and Approval

### 30.1 Validation Checklist

| Validation Area | Validation Status |
|---|---|
| Negotiation initiation criteria | Proposed – Pending validation |
| Negotiation roles and responsibilities | Pending business validation |
| Sale and rental negotiation types | Proposed – Pending validation |
| Initial offer information | Proposed – Pending validation |
| Counteroffer handling | Proposed – Pending validation |
| Offer sequence and history | Proposed – Pending validation |
| Offer communication requirements | Pending business validation |
| Internal offer approval | Pending business validation |
| Negotiation status lifecycle | Proposed – Pending validation |
| Follow-up and escalation rules | Pending business validation |
| Acceptance-in-principle criteria | Pending business validation |
| Negotiation closure reasons | Proposed – Pending validation |
| Transaction handoff requirements | Proposed – Pending validation |
| Commercial authority boundaries | Pending business validation |
| Reporting requirements | Pending business validation |

### 30.2 Review and Approval

| Role | Name | Status | Date |
|---|---|---|---|
| Business Analyst | Rushikesh Gaikwad | Prepared | 08 December 2026 |
| Business Owner / Sponsor | To be confirmed | Pending Review | TBD |
| Sales Manager | To be confirmed | Pending Review | TBD |
| Project Manager / Delivery Lead | To be confirmed | Pending Review | TBD |

---

## 31. Conclusion

The proposed To-Be Negotiation Management process provides a structured framework for managing commercial discussions between customers and property owners or their authorized representatives.

It introduces centralized negotiation records, structured offer and counteroffer management, communication tracking, negotiation status management, outcome recording and standardized transaction handoff.

The process ensures that each commercial proposal remains traceable and that successful negotiations can move into Transaction Management with the necessary supporting information.

It also establishes an important responsibility boundary: PropConnect supports consultancy-led negotiation coordination and information management but does not replace legal agreements, professional due diligence, payment processing or statutory transaction activities.

This document will serve as the future-state business reference for detailed requirements, process diagrams, user stories, acceptance criteria and solution design.

**Next Process Design:** To-Be Transaction Management Process Design (PG-011).
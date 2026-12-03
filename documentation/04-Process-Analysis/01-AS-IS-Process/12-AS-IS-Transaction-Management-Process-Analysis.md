# AS-IS Transaction Management Process Analysis

## 1. Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-023 |
| Document Name | AS-IS Transaction Management Process Analysis |
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Business Location | Kharadi, Pune, Maharashtra, India |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Document Classification | Business Analysis – Process Analysis |
| Process Group | PG-011 – Transaction Management |
| Process IDs | PR-041 to PR-044 |
| Related Process Group | PG-010 – Negotiation Management |
| Created Date | 01 December 2026 |
| Approval Status | Pending |

### 1.1 Version History

| Version | Date | Author | Description |
|---|---|---|---|
| 1.0 | 01 December 2026 | Rushikesh Gaikwad | Initial AS-IS Transaction Management Process Analysis |

### 1.2 Document Review and Approval

| Role | Responsibility | Status |
|---|---|---|
| Business Analyst | Prepare and maintain process analysis | Prepared |
| Business Owner / Sponsor | Review business process accuracy | Pending |
| Sales Manager | Validate operational activities | Pending |
| Operations Coordinator | Validate coordination and record-keeping activities | Pending |

**Important:** This is a simulated portfolio case study. The process descriptions are hypothetical reference models and are not based on verified interviews, observations, operational records or formal stakeholder approvals from Vaishnavi Realty.

---

## 2. Purpose of the Document

The purpose of this document is to analyse the proposed current-state reference model for Transaction Management within the PropConnect Real Estate Consultancy Operations Management Platform.

Transaction Management represents the operational activities performed after a successful negotiation, when the consultancy must coordinate the parties and monitor progress towards completion of the property sale or rental transaction.

The analysis examines:

- How successful negotiations are handed over to transaction coordination.
- How transaction records are initiated and registered.
- How customer, property and owner information is associated with the transaction.
- How transaction-related documents and information are collected and tracked.
- How transaction milestones and pending activities are monitored.
- How coordination takes place between customers, property owners, agents and external representatives.
- How delays, missing information and transaction exceptions are handled.
- How successful, cancelled or unsuccessful transactions are closed.
- How transaction outcomes are recorded for operational reporting.

The analysis will provide a foundation for identifying process gaps, defining future-state improvements and deriving business and functional requirements.

---

## 3. Business Context

### 3.1 Process Background

Within the proposed business model, Vaishnavi Realty operates as a residential real estate consultancy facilitating property sale and rental transactions.

Once a buyer or tenant and the property owner/seller reach an acceptable commercial understanding, the negotiation moves towards transaction coordination.

The consultancy may need to coordinate multiple activities before the transaction reaches its final outcome. These may include:

1. Confirming the agreed commercial terms.
2. Registering the transaction within the consultancy's operational records.
3. Verifying the availability and completeness of required information.
4. Coordinating document collection and information exchange.
5. Communicating with the buyer/tenant and owner/seller.
6. Coordinating with external representatives where applicable.
7. Monitoring transaction milestones and pending actions.
8. Recording completion, cancellation or other closure outcomes.

The consultancy's role in this process is assumed to be primarily coordination, communication, information tracking and operational monitoring.

Legal verification, statutory registration, banking activities, loan approvals, tax advice and execution of legally binding documents are not assumed to be services performed by the consultancy.

### 3.2 Business Importance

Transaction Management is important because it connects successful negotiation with the final business outcome.

A successful negotiation does not necessarily mean that a property transaction has been completed. Additional coordination, documentation, decisions and external dependencies may remain.

Without appropriate transaction tracking, the consultancy may face potential challenges such as:

- Incomplete transaction information.
- Unclear responsibility for pending activities.
- Delayed communication between parties.
- Difficulty identifying transaction bottlenecks.
- Limited visibility into transaction progress.
- Missing closure information.
- Inconsistent transaction outcome reporting.

These are potential business risks and require validation before being treated as actual operational problems.

### 3.3 Relationship with Other Process Groups

| Process Group | Relationship |
|---|---|
| PG-001 – Property Acquisition and Management | Supplies property information and availability |
| PG-002 – Property Owner and Seller Management | Supplies owner/seller information |
| PG-003 – Customer Management | Supplies buyer/tenant information |
| PG-005 – Lead and Opportunity Management | Provides qualified business opportunity context |
| PG-006 – Agent Assignment and Coordination | Provides responsible agent information |
| PG-007 – Follow-up Management | Supports pending communication and follow-up activities |
| PG-009 – Site Visit Management | Provides visit outcome and customer interest context |
| PG-010 – Negotiation Management | Provides final agreed commercial terms and negotiation outcome |
| PG-011 – Transaction Management | Coordinates transaction progression and closure |
| PG-012 – Management Reporting | Consumes transaction status and outcome information |

---

## 4. Process Identification

### 4.1 Process Group Details

| Attribute | Details |
|---|---|
| Process Group ID | PG-011 |
| Process Group Name | Transaction Management |
| Process Category | Core Business Process |
| Proposed Process Owner | Sales Manager |
| Primary Operational Role | Real Estate Agent |
| Supporting Operational Role | Operations Coordinator |
| Primary Trigger | Successful negotiation and agreement on commercial terms |
| Primary Outcome | Transaction completed, cancelled or otherwise closed with a recorded outcome |
| Process Frequency | Event-driven |
| Business Priority | High |
| Process Analysis Priority | High |

### 4.2 Process Inventory

| Process ID | Process Name | Description |
|---|---|---|
| PR-041 | Transaction Initiation and Registration | Initiating a transaction record following successful negotiation and associating relevant business information |
| PR-042 | Transaction Documentation and Information Coordination | Coordinating the collection, review, availability and tracking of transaction-related information and documents |
| PR-043 | Transaction Progress Monitoring and Coordination | Monitoring milestones, pending actions, dependencies, communication and exceptions |
| PR-044 | Transaction Completion and Closure Management | Recording transaction completion, cancellation or other closure outcomes and completing the operational record |

### 4.3 Process Hierarchy

**PG-011 – Transaction Management**

- PR-041 – Transaction Initiation and Registration
- PR-042 – Transaction Documentation and Information Coordination
- PR-043 – Transaction Progress Monitoring and Coordination
- PR-044 – Transaction Completion and Closure Management

---

## 5. Process Objectives

The proposed Transaction Management process is intended to achieve the following objectives:

| Objective ID | Process Objective |
|---|---|
| TMG-OBJ-001 | Ensure successful negotiations are formally handed over for transaction coordination |
| TMG-OBJ-002 | Establish a centralized transaction record |
| TMG-OBJ-003 | Maintain associations between customers, properties, owners, agents and negotiations |
| TMG-OBJ-004 | Improve visibility of required transaction information and documentation |
| TMG-OBJ-005 | Establish clear ownership of transaction coordination activities |
| TMG-OBJ-006 | Monitor transaction milestones and pending actions |
| TMG-OBJ-007 | Improve communication and coordination between involved parties |
| TMG-OBJ-008 | Identify and manage transaction delays and exceptions |
| TMG-OBJ-009 | Record transaction outcomes consistently |
| TMG-OBJ-010 | Improve transaction reporting and operational visibility |

These objectives are proposed process-analysis objectives and remain subject to stakeholder validation.

---

## 6. Process Scope and Boundaries

### 6.1 In-Scope Activities

The analysis includes:

- Receiving successful negotiation handoffs.
- Reviewing final agreed commercial terms.
- Checking transaction initiation information.
- Creating and maintaining transaction records.
- Linking transaction records to relevant customer, owner, property, agent and negotiation records.
- Identifying transaction-related information and documentation requirements.
- Coordinating document and information collection.
- Recording document availability and review status.
- Assigning transaction coordination activities.
- Monitoring milestones and pending activities.
- Coordinating communication between involved parties.
- Recording delays, issues and exceptions.
- Escalating unresolved operational issues.
- Recording completion, cancellation or unsuccessful closure.
- Maintaining transaction history and closure information.

### 6.2 Out-of-Scope Activities

The following activities are outside the assumed operational scope of the consultancy's transaction coordination process:

| Activity | Scope Treatment |
|---|---|
| Legal title verification | Performed by qualified legal professionals or authorized parties |
| Drafting legal agreements | External legal responsibility unless separately established |
| Execution of sale deed or lease agreement | Performed by the relevant parties under applicable legal procedures |
| Government property registration | Statutory process outside the consultancy's direct control |
| Stamp duty and registration fee payment | Financial/statutory responsibility of relevant parties |
| Home loan approval | Bank or financial institution responsibility |
| Loan disbursement | Bank or financial institution responsibility |
| Tax and legal advice | Qualified professional responsibility |
| Property possession and physical handover | Coordinated by relevant parties; consultancy involvement requires validation |
| Accounting and financial settlement | Outside the initial operational platform scope unless separately approved |

The platform may track the status of externally performed activities where required, but tracking does not imply that the consultancy performs or approves those activities.

### 6.3 Process Start and End Boundaries

**Start condition:**

A negotiation is recorded as successful and the relevant parties have confirmed their intention to proceed based on agreed commercial terms.

**End conditions:**

The transaction reaches one of the following outcomes:

- Completed.
- Cancelled.
- Terminated or discontinued.
- Unable to proceed.
- Closed under another approved business outcome.

A transaction record may remain active while external activities or confirmations are pending.

---

## 7. Process Participants and Roles

| Stakeholder ID | Participant | Process Responsibility |
|---|---|---|
| STK-001 | Business Owner / Sponsor | Provides business oversight and strategic direction |
| STK-002 | Sales Manager | Oversees transaction progress and handles escalations |
| STK-003 | Real Estate Agent | Coordinates customer and owner/seller communication |
| STK-004 | Operations Coordinator | Maintains transaction records and monitors pending activities |
| STK-010 | Property Owner / Seller | Provides required property-related information and confirmations |
| STK-011 | Buyer | Provides required information and participates in transaction coordination |
| STK-012 | Tenant | Provides required information and participates in rental transaction coordination |
| STK-013 | External Property Representative | May support coordination where authorized |
| External Party | Legal Professional | Handles legal review or documentation where engaged |
| External Party | Bank / Financial Institution | Handles financing-related activities where applicable |
| STK-005 | Business Analyst | Analyses and documents the process; not an operational transaction participant |

### 7.1 Responsibility Considerations

- The Real Estate Agent is proposed as the primary coordination owner for an assigned transaction.
- The Operations Coordinator may support record creation, status maintenance and milestone monitoring.
- The Sales Manager may review escalated transactions.
- Customers and property owners/sellers are responsible for providing information and decisions relevant to their participation.
- External parties perform activities within their professional or statutory responsibilities.
- The exact division of responsibilities requires stakeholder validation.

---

## 8. Process Inputs and Outputs

### 8.1 Process Inputs

| Input ID | Input | Source |
|---|---|---|
| TMG-IN-001 | Successful negotiation outcome | Negotiation Management |
| TMG-IN-002 | Final agreed commercial terms | Negotiation Management |
| TMG-IN-003 | Negotiation reference | Negotiation Management |
| TMG-IN-004 | Customer information | Customer Management |
| TMG-IN-005 | Property owner/seller information | Owner and Seller Management |
| TMG-IN-006 | Property information | Property Management |
| TMG-IN-007 | Assigned agent information | Agent Assignment and Coordination |
| TMG-IN-008 | Customer contact information | Customer Management |
| TMG-IN-009 | Property availability information | Property Management |
| TMG-IN-010 | Site visit and negotiation history | Site Visit and Negotiation Management |
| TMG-IN-011 | Preliminary documentation requirements | Relevant business participants |
| TMG-IN-012 | External coordination information | Relevant external representatives |

### 8.2 Process Outputs

| Output ID | Output | Consumer |
|---|---|---|
| TMG-OUT-001 | Registered transaction record | Transaction Management |
| TMG-OUT-002 | Transaction reference number | Relevant business participants |
| TMG-OUT-003 | Customer-property-owner association | Transaction Management |
| TMG-OUT-004 | Transaction information checklist | Agent / Operations Coordinator |
| TMG-OUT-005 | Documentation status information | Agent / Operations Coordinator |
| TMG-OUT-006 | Transaction milestone record | Sales Manager |
| TMG-OUT-007 | Pending activity and issue information | Follow-up Management |
| TMG-OUT-008 | Transaction progress updates | Management Reporting |
| TMG-OUT-009 | Transaction completion record | Management Reporting |
| TMG-OUT-010 | Transaction cancellation or unsuccessful closure record | Management Reporting |
| TMG-OUT-011 | Transaction history and audit information | Authorized users |
| TMG-OUT-012 | Updated customer and property relationship information | Relevant business processes |

---

## 9. Detailed AS-IS Process Workflow

The following workflow is a hypothetical reference model for analysis and validation.

### 9.1 Stage 1 – Transaction Initiation

**Process ID:** PR-041

The process begins when a successful negotiation is handed over to Transaction Management.

Proposed activities:

1. The Real Estate Agent confirms that the negotiation outcome is recorded as successful.
2. The agent reviews the agreed commercial terms.
3. The agent checks the associated customer and property records.
4. The agent confirms the relevant property owner/seller details.
5. The agent reviews whether the property remains available for the intended transaction.
6. The transaction initiation information is shared with the Operations Coordinator where applicable.
7. A transaction record is created or registered.
8. The transaction is assigned a unique transaction reference.
9. Relevant customer, property, owner, agent and negotiation records are linked.
10. The transaction is assigned an initial status.
11. Responsibility for transaction coordination is confirmed.

**Potential decision points:**

- Is the negotiation outcome formally recorded as successful?
- Are final commercial terms available?
- Is the property still available?
- Are the minimum transaction initiation details complete?
- Is a transaction record already present?

**Expected output:** A registered transaction record linked to the relevant business entities.

### 9.2 Stage 2 – Transaction Information and Documentation Coordination

**Process ID:** PR-042

After transaction initiation, the involved parties may need to provide information or documents to support the next stages of the transaction.

Proposed activities:

1. Review the transaction information checklist.
2. Identify information or documents required for the transaction type.
3. Identify the responsible party for each requirement.
4. Communicate requirements to the relevant customer, owner/seller or external representative.
5. Receive submitted information or documents.
6. Record document receipt.
7. Review whether the submitted information is complete for coordination purposes.
8. Identify missing, incomplete or inconsistent information.
9. Request clarification or additional information.
10. Record the latest document or information status.
11. Coordinate external professional review where applicable.
12. Update the transaction record.

**Important boundary:** The consultancy may record whether information or documents have been received and whether coordination checks are complete. This does not establish that the consultancy has performed legal verification or certified document validity.

**Expected output:** Updated transaction information and documentation status.

### 9.3 Stage 3 – Transaction Progress Monitoring and Coordination

**Process ID:** PR-043

The transaction may depend on multiple activities involving customers, property owners/sellers and external parties.

Proposed activities:

1. Review the current transaction status.
2. Review outstanding transaction milestones.
3. Identify pending activities and responsible parties.
4. Coordinate communication between involved participants.
5. Record updates received from customers or external representatives.
6. Monitor expected completion dates where available.
7. Identify delayed or overdue activities.
8. Follow up with the responsible participant.
9. Record reasons for delays where known.
10. Escalate unresolved issues to the Sales Manager where necessary.
11. Record management guidance or decisions.
12. Update milestone and transaction statuses.
13. Repeat monitoring until the transaction reaches a closure condition.

**Potential monitoring areas:**

- Information and documentation collection.
- External professional coordination.
- Customer confirmations.
- Owner/seller confirmations.
- Financing-related progress where applicable.
- Agreement-related progress.
- Registration-related progress where applicable.
- Possession or handover coordination where included in the consultancy's service.

**Expected output:** Updated transaction progress, pending activities, issues and milestone information.

### 9.4 Stage 4 – Transaction Completion and Closure

**Process ID:** PR-044

The transaction reaches the closure stage when the relevant completion conditions have been confirmed or when the transaction can no longer proceed.

Proposed activities:

1. Receive a transaction completion update from the relevant parties.
2. Review the transaction's outstanding activities.
3. Confirm whether the required completion evidence or confirmation is available.
4. Verify that the final transaction outcome is recorded.
5. Identify unresolved issues or pending items.
6. Request missing confirmation where necessary.
7. Record the final transaction outcome.
8. Update the transaction status.
9. Record the completion or closure date.
10. Record the closure reason where applicable.
11. Update relevant customer, property and opportunity records where required.
12. Complete the operational transaction record.
13. Make transaction information available for management reporting.

**Potential outcomes:**

- Completed.
- Cancelled.
- Terminated.
- Unable to proceed.
- Closed for another documented reason.

**Expected output:** A closed transaction record with a documented outcome and relevant history.

---

## 10. Proposed Transaction Status Model

The following status model is proposed for analysis. Final status definitions and transition permissions require validation.

| Status ID | Status | Description |
|---|---|---|
| TMG-STS-001 | Initiation Pending | Successful negotiation received but transaction not yet registered |
| TMG-STS-002 | Under Registration | Transaction record is being created |
| TMG-STS-003 | Information Pending | Required initiation information is incomplete |
| TMG-STS-004 | Registered | Transaction record has been created |
| TMG-STS-005 | Documentation Pending | Required information or documents are awaited |
| TMG-STS-006 | Documentation In Progress | Information or documents are being collected and coordinated |
| TMG-STS-007 | External Review Pending | External professional or representative review is awaited |
| TMG-STS-008 | Coordination In Progress | Transaction activities are being coordinated |
| TMG-STS-009 | Milestone Pending | One or more transaction milestones remain incomplete |
| TMG-STS-010 | On Hold | Transaction progression is temporarily suspended |
| TMG-STS-011 | Escalated | An issue has been escalated for management attention |
| TMG-STS-012 | Completion Verification Pending | Completion confirmation is awaited |
| TMG-STS-013 | Completed | Transaction completion has been confirmed and recorded |
| TMG-STS-014 | Cancelled | Transaction has been cancelled |
| TMG-STS-015 | Terminated | Transaction has been discontinued after initiation |
| TMG-STS-016 | Closed – Unable to Proceed | Transaction cannot proceed and has been formally closed |

### 10.1 Proposed Status Transition Considerations

- A transaction should not be marked completed solely because negotiation was successful.
- Registration should follow the minimum required transaction information checks.
- Documentation status should be distinguishable from legal validity.
- A transaction on hold should retain its pending activities and ownership.
- Escalation should not automatically imply transaction termination.
- A completed transaction should retain its final outcome and relevant history.
- Cancelled or terminated transactions should retain a closure reason where available.
- Reopening a closed transaction should be governed by an authorized process.

---

## 11. Decision Gateway Register

| Decision ID | Decision Point | Possible Outcomes | Business Significance |
|---|---|---|---|
| TMG-DEC-001 | Is the negotiation outcome successful? | Yes / No | Determines whether transaction initiation can proceed |
| TMG-DEC-002 | Are agreed commercial terms available? | Yes / No | Determines readiness for registration |
| TMG-DEC-003 | Is the property still available? | Yes / No | Confirms whether transaction progression remains possible |
| TMG-DEC-004 | Is the transaction information complete? | Yes / No | Determines whether registration can proceed |
| TMG-DEC-005 | Does a transaction record already exist? | Yes / No | Helps prevent duplicate transaction creation |
| TMG-DEC-006 | Are required documents or information available? | Yes / No / Partially | Determines documentation progress |
| TMG-DEC-007 | Is external review or confirmation required? | Yes / No | Identifies external dependencies |
| TMG-DEC-008 | Are transaction milestones progressing? | Yes / No | Identifies possible delays |
| TMG-DEC-009 | Is management escalation required? | Yes / No | Determines escalation |
| TMG-DEC-010 | Has transaction completion been confirmed? | Yes / No | Determines whether completion can be recorded |
| TMG-DEC-011 | Can the transaction proceed? | Yes / No | Determines continuation or closure |
| TMG-DEC-012 | Is the transaction ready for final closure? | Yes / No | Ensures closure information is sufficiently complete |

---

## 12. Proposed Business Rules

| Rule ID | Business Rule | Rationale |
|---|---|---|
| TMG-BR-001 | A transaction should originate from a successful negotiation or another authorized business initiation. | Establishes valid transaction origin |
| TMG-BR-002 | Every registered transaction should have a unique transaction reference. | Supports identification and traceability |
| TMG-BR-003 | A transaction should be associated with the relevant customer and property. | Maintains business relationships |
| TMG-BR-004 | Owner/seller information should be associated where applicable. | Supports transaction coordination |
| TMG-BR-005 | The final agreed commercial terms should be retained in the transaction record. | Preserves negotiation context |
| TMG-BR-006 | Transaction creation should include an assigned coordination owner. | Establishes accountability |
| TMG-BR-007 | Required transaction information should be identified according to transaction type. | Supports consistent coordination |
| TMG-BR-008 | Document receipt and coordination status should be recorded separately from legal verification. | Prevents misrepresentation of professional checks |
| TMG-BR-009 | Every pending milestone should have an identifiable responsible participant where possible. | Improves ownership |
| TMG-BR-010 | Transaction status should be updated when a material milestone or outcome changes. | Maintains current information |
| TMG-BR-011 | Delayed activities should be reviewed and followed up according to the agreed business process. | Supports timely coordination |
| TMG-BR-012 | Escalated issues should retain their issue details and management outcome. | Maintains accountability |
| TMG-BR-013 | A transaction should not be marked completed without an appropriate completion confirmation. | Prevents premature closure |
| TMG-BR-014 | Cancelled or terminated transactions should retain a documented closure reason where available. | Supports analysis and reporting |
| TMG-BR-015 | Transaction history should be retained for authorized business reference. | Supports traceability |
| TMG-BR-016 | Closed transactions should not be modified without appropriate authorization. | Protects historical integrity |
| TMG-BR-017 | Reopening a transaction should preserve its previous status and closure history. | Maintains auditability |
| TMG-BR-018 | Access to sensitive transaction information should be restricted according to assigned user permissions. | Supports information security |

These are proposed business rules, not confirmed client policies.

---

## 13. Data and Information Requirements

The following information attributes are candidates for transaction analysis and future requirements elicitation.

| Data ID | Data Attribute | Description |
|---|---|---|
| TMG-D-001 | Transaction ID | Unique transaction identifier |
| TMG-D-002 | Transaction Reference Number | Human-readable reference |
| TMG-D-003 | Transaction Type | Sale or rental |
| TMG-D-004 | Transaction Status | Current transaction status |
| TMG-D-005 | Transaction Initiation Date | Date transaction was registered or initiated |
| TMG-D-006 | Transaction Closure Date | Date transaction was closed |
| TMG-D-007 | Negotiation ID | Associated negotiation reference |
| TMG-D-008 | Opportunity ID | Associated opportunity reference |
| TMG-D-009 | Property ID | Associated property reference |
| TMG-D-010 | Customer ID | Associated buyer or tenant |
| TMG-D-011 | Owner ID | Associated property owner/seller |
| TMG-D-012 | Agent ID | Responsible agent |
| TMG-D-013 | Operations Coordinator ID | Assigned operations coordinator where applicable |
| TMG-D-014 | Agreed Transaction Value | Agreed sale price or rental value, as applicable |
| TMG-D-015 | Agreed Deposit Amount | Deposit amount where applicable |
| TMG-D-016 | Agreed Payment Terms | Commercial payment terms |
| TMG-D-017 | Agreed Possession Date | Expected possession date where applicable |
| TMG-D-018 | Expected Completion Date | Expected transaction completion date |
| TMG-D-019 | Actual Completion Date | Confirmed completion date |
| TMG-D-020 | Transaction Milestone | Identified milestone |
| TMG-D-021 | Milestone Owner | Participant responsible for milestone |
| TMG-D-022 | Milestone Due Date | Expected milestone date |
| TMG-D-023 | Milestone Completion Date | Actual milestone completion date |
| TMG-D-024 | Milestone Status | Current milestone status |
| TMG-D-025 | Documentation Requirement | Information or document requirement |
| TMG-D-026 | Document Category | Type of document or information |
| TMG-D-027 | Document Received Date | Date information or document was received |
| TMG-D-028 | Document Status | Pending, received, incomplete or other status |
| TMG-D-029 | External Review Status | Status of review by an external professional |
| TMG-D-030 | Pending Activity | Outstanding transaction activity |
| TMG-D-031 | Pending Activity Owner | Responsible participant |
| TMG-D-032 | Pending Activity Due Date | Expected completion date |
| TMG-D-033 | Transaction Issue | Identified transaction issue |
| TMG-D-034 | Issue Severity | Business-defined issue classification |
| TMG-D-035 | Escalation Status | Whether escalation has occurred |
| TMG-D-036 | Escalation Date | Date of escalation |
| TMG-D-037 | Escalation Owner | Person responsible for resolution |
| TMG-D-038 | Transaction Outcome | Final transaction outcome |
| TMG-D-039 | Closure Reason | Reason for cancellation or termination |
| TMG-D-040 | Completion Confirmation Reference | Reference to completion confirmation |
| TMG-D-041 | Last Updated Date | Latest record update |
| TMG-D-042 | Last Updated By | User responsible for latest update |
| TMG-D-043 | Transaction Notes | Relevant coordination notes |
| TMG-D-044 | Transaction Activity History | Chronological activity information |
| TMG-D-045 | External Representative Details | Relevant external contact information |

Sensitive personal or financial information should only be collected where there is a justified business need, appropriate authorization and an approved information-handling approach.

---

## 14. Exception and Alternative Scenario Analysis

| Exception ID | Exception Scenario | Potential Handling |
|---|---|---|
| TMG-EX-001 | Successful negotiation information is incomplete | Request clarification from Negotiation Management |
| TMG-EX-002 | Property becomes unavailable after negotiation | Place transaction on hold or close according to business decision |
| TMG-EX-003 | Duplicate transaction record is identified | Review and prevent duplicate registration |
| TMG-EX-004 | Customer information is inconsistent | Refer for clarification and correction |
| TMG-EX-005 | Owner/seller information is incomplete | Request missing information |
| TMG-EX-006 | Agreed commercial terms are disputed | Refer back to relevant parties and negotiation history |
| TMG-EX-007 | Required documents are not received | Record pending status and initiate follow-up |
| TMG-EX-008 | Submitted information is incomplete | Request additional information |
| TMG-EX-009 | External professional review is delayed | Monitor dependency and communicate delay |
| TMG-EX-010 | Customer becomes unresponsive | Initiate follow-up and record communication attempts |
| TMG-EX-011 | Owner/seller becomes unresponsive | Initiate follow-up and assess escalation |
| TMG-EX-012 | Agent becomes unavailable | Consider reassignment |
| TMG-EX-013 | Transaction milestone is overdue | Review pending activity and escalate where appropriate |
| TMG-EX-014 | External financing is not approved | Record impact and seek business decision on continuation |
| TMG-EX-015 | Parties disagree on transaction terms | Return to negotiation or close according to outcome |
| TMG-EX-016 | Transaction is placed on hold | Record reason, owner and expected review date |
| TMG-EX-017 | Transaction is cancelled by a party | Record cancellation and reason |
| TMG-EX-018 | Transaction completion confirmation is unavailable | Keep completion verification pending |
| TMG-EX-019 | Transaction is completed but record is not updated | Update the transaction record based on appropriate confirmation |
| TMG-EX-020 | Transaction is reopened after closure | Apply authorized reopening and preserve historical information |

---

## 15. Potential Process Observations

The following observations represent possible weaknesses to investigate during stakeholder validation.

| Observation ID | Potential Observation | Business Implication |
|---|---|---|
| TMG-OBS-001 | Successful negotiation handoff may rely on informal communication | Transaction initiation may be delayed |
| TMG-OBS-002 | Transaction information may be maintained across separate records | Difficulty obtaining a complete transaction view |
| TMG-OBS-003 | Transaction ownership may not be consistently visible | Accountability challenges |
| TMG-OBS-004 | Documentation requirements may vary by agent | Inconsistent coordination |
| TMG-OBS-005 | Document receipt and review status may not be centrally recorded | Limited documentation visibility |
| TMG-OBS-006 | External dependencies may not have clear target dates | Difficulty identifying delays |
| TMG-OBS-007 | Pending milestones may not be monitored systematically | Missed or overdue activities |
| TMG-OBS-008 | Communication history may be fragmented | Reduced traceability |
| TMG-OBS-009 | Escalation practices may be inconsistent | Delayed issue resolution |
| TMG-OBS-010 | Completion confirmation may not be recorded consistently | Inaccurate transaction status |
| TMG-OBS-011 | Cancellation reasons may not be categorized | Limited loss and cancellation analysis |
| TMG-OBS-012 | Transaction reporting may require manual consolidation | Increased reporting effort |

These observations are hypotheses, not confirmed findings about actual Vaishnavi Realty operations.

---

## 16. Potential Root Cause Analysis

| Root Cause ID | Potential Root Cause | Category |
|---|---|---|
| TMG-RCA-001 | No standardized transaction handoff mechanism | Process |
| TMG-RCA-002 | Transaction information maintained in multiple locations | Technology / Data |
| TMG-RCA-003 | Unclear ownership of transaction activities | People / Process |
| TMG-RCA-004 | No common transaction documentation checklist | Process |
| TMG-RCA-005 | Limited milestone tracking and notification capability | Technology |
| TMG-RCA-006 | Inconsistent recording of communication and decisions | Data / Process |
| TMG-RCA-007 | No clearly defined escalation criteria | Governance |
| TMG-RCA-008 | Inconsistent transaction closure procedures | Process |
| TMG-RCA-009 | External dependencies are outside direct consultancy control | External |
| TMG-RCA-010 | Limited standardized transaction performance measures | Measurement |

### 16.1 Root Cause Validation Approach

The potential root causes should be investigated through:

- Stakeholder interviews.
- Review of transaction records where available.
- Walkthroughs of representative sale and rental transactions.
- Review of existing checklists and communication practices.
- Analysis of transaction delays and closure reasons.
- Comparison of practices across agents and transaction types.

No root cause should be treated as established without supporting evidence.

---

## 17. Potential Business Impacts

| Impact ID | Potential Business Impact | Affected Area |
|---|---|---|
| TMG-IMP-001 | Delayed transaction initiation | Operations |
| TMG-IMP-002 | Incomplete transaction information | Data Quality |
| TMG-IMP-003 | Reduced accountability for pending activities | Management |
| TMG-IMP-004 | Delayed communication between parties | Customer Experience |
| TMG-IMP-005 | Difficulty identifying transaction bottlenecks | Operations |
| TMG-IMP-006 | Increased manual coordination effort | Productivity |
| TMG-IMP-007 | Inaccurate transaction status reporting | Management Reporting |
| TMG-IMP-008 | Delayed identification of unsuccessful transactions | Business Performance |
| TMG-IMP-009 | Reduced visibility of transaction outcomes | Management |
| TMG-IMP-010 | Incomplete transaction history | Governance and Traceability |

---

## 18. Proposed Process Controls

| Control ID | Proposed Control | Control Objective |
|---|---|---|
| TMG-CTRL-001 | Validate successful negotiation handoff | Ensure valid transaction initiation |
| TMG-CTRL-002 | Assign a unique transaction reference | Support identification |
| TMG-CTRL-003 | Associate customer, property and owner records | Maintain data relationships |
| TMG-CTRL-004 | Assign transaction coordination ownership | Establish accountability |
| TMG-CTRL-005 | Maintain a transaction information checklist | Support completeness |
| TMG-CTRL-006 | Record document receipt and status | Improve documentation visibility |
| TMG-CTRL-007 | Maintain transaction milestone records | Support progress monitoring |
| TMG-CTRL-008 | Identify overdue activities | Support timely intervention |
| TMG-CTRL-009 | Record escalation details and outcomes | Maintain issue traceability |
| TMG-CTRL-010 | Require completion confirmation before closure | Prevent premature completion |
| TMG-CTRL-011 | Record cancellation and termination reasons | Support outcome analysis |
| TMG-CTRL-012 | Preserve transaction activity history | Support auditability |
| TMG-CTRL-013 | Restrict access to sensitive transaction information | Support security |
| TMG-CTRL-014 | Validate transaction closure information | Improve record completeness |

---

## 19. Key Performance Indicators

The following KPIs are proposed for measuring Transaction Management performance.

| KPI ID | KPI Name | Formula / Measurement |
|---|---|---|
| TMG-KPI-001 | Transaction Initiation Rate | Registered transactions / Successful negotiation handoffs × 100 |
| TMG-KPI-002 | Transaction Registration Completeness Rate | Complete transaction records / Registered transactions × 100 |
| TMG-KPI-003 | Transaction Handoff Processing Time | Average time from successful negotiation handoff to transaction registration |
| TMG-KPI-004 | Documentation Collection Completion Rate | Completed documentation requirements / Total applicable requirements × 100 |
| TMG-KPI-005 | Pending Documentation Rate | Pending documentation requirements / Total applicable requirements × 100 |
| TMG-KPI-006 | Milestone Completion Rate | Completed milestones / Total due milestones × 100 |
| TMG-KPI-007 | Overdue Milestone Rate | Overdue milestones / Total due milestones × 100 |
| TMG-KPI-008 | Transaction On-Hold Rate | Transactions on hold / Active transactions × 100 |
| TMG-KPI-009 | Average Transaction Cycle Time | Average time from transaction initiation to closure |
| TMG-KPI-010 | Transaction Completion Rate | Completed transactions / Closed transactions × 100 |
| TMG-KPI-011 | Transaction Cancellation Rate | Cancelled transactions / Closed transactions × 100 |
| TMG-KPI-012 | Transaction Closure Completeness Rate | Complete closure records / Closed transactions × 100 |
| TMG-KPI-013 | Transaction Escalation Rate | Escalated transactions / Active transactions × 100 |
| TMG-KPI-014 | Transaction Information Retrieval Time | Average time required to retrieve a complete transaction record |

### 19.1 KPI Measurement Considerations

- Baseline values are currently unknown.
- Target values must be established after business validation.
- Sale and rental transactions may require separate measurement.
- External delays should be distinguishable from delays attributable to internal coordination.
- KPI definitions should specify the reporting period and treatment of reopened or cancelled transactions.
- Transaction completion should be based on a clearly defined business confirmation.

No actual performance values or targets are assumed in this document.

---

## 20. Process Dependencies

| Dependency ID | Dependency | Description |
|---|---|---|
| TMG-DEP-001 | Successful negotiation handoff | Required to initiate a transaction |
| TMG-DEP-002 | Customer information availability | Required for transaction association |
| TMG-DEP-003 | Property information availability | Required for transaction association |
| TMG-DEP-004 | Owner/seller information availability | Required for relevant sale and rental coordination |
| TMG-DEP-005 | Assigned agent availability | Required for transaction coordination |
| TMG-DEP-006 | Final commercial terms | Required for transaction registration |
| TMG-DEP-007 | Documentation information | Required for tracking transaction readiness |
| TMG-DEP-008 | Customer and owner/seller cooperation | Required for information exchange and confirmations |
| TMG-DEP-009 | External professional availability | May affect legal or other external review |
| TMG-DEP-010 | External financial institution processes | May affect financed transactions |
| TMG-DEP-011 | Property availability | Required for transaction continuation |
| TMG-DEP-012 | Completion confirmation | Required for transaction closure |

### 20.1 Validation Dependencies

The following dependencies must be investigated:

- Whether sale and rental transactions follow different coordination procedures.
- Whether a standard transaction checklist exists.
- Whether external professionals are regularly involved.
- Whether transaction milestone dates are formally agreed.
- Whether transaction progress is tracked through a central system.
- Whether the agent or operations team owns final closure.
- What evidence is accepted as transaction completion confirmation.

---

## 21. Potential Risks

| Risk ID | Risk Description | Potential Impact | Proposed Mitigation |
|---|---|---|---|
| TMG-RSK-001 | Incomplete handoff from Negotiation Management | Delayed initiation | Standardized handoff checklist |
| TMG-RSK-002 | Duplicate transaction creation | Data inconsistency | Duplicate checks |
| TMG-RSK-003 | Incorrect transaction information | Coordination errors | Information validation |
| TMG-RSK-004 | Missing document status updates | Reduced visibility | Centralized documentation tracking |
| TMG-RSK-005 | Delayed external activities | Longer transaction cycle | Dependency monitoring |
| TMG-RSK-006 | Unclear activity ownership | Delayed actions | Assigned responsibility |
| TMG-RSK-007 | Transaction status not updated | Inaccurate reporting | Status update controls |
| TMG-RSK-008 | Premature transaction closure | Incorrect business records | Completion confirmation control |
| TMG-RSK-009 | Sensitive information accessed by unauthorized users | Privacy and security exposure | Role-based access |
| TMG-RSK-010 | Missing closure reasons | Reduced analytical value | Mandatory closure classification where appropriate |

---

## 22. Improvement Opportunities

The following opportunities may be considered during To-Be process design.

| Improvement ID | Improvement Opportunity | Expected Business Benefit |
|---|---|---|
| TMG-IO-001 | Standardized transaction initiation workflow | Consistent transaction registration |
| TMG-IO-002 | Centralized transaction repository | Single view of transaction information |
| TMG-IO-003 | Automated transaction reference generation | Improved identification |
| TMG-IO-004 | Structured transaction information checklist | Better information completeness |
| TMG-IO-005 | Document receipt and status tracking | Improved documentation visibility |
| TMG-IO-006 | Transaction milestone management | Improved progress monitoring |
| TMG-IO-007 | Assigned ownership for pending activities | Better accountability |
| TMG-IO-008 | Automated reminders for due and overdue activities | Reduced manual monitoring |
| TMG-IO-009 | Escalation workflow for unresolved issues | Faster management intervention |
| TMG-IO-010 | Standardized transaction closure workflow | Consistent outcome recording |
| TMG-IO-011 | Transaction dashboards and reports | Better management visibility |
| TMG-IO-012 | Transaction history and activity audit trail | Improved traceability |

These opportunities are candidates for further assessment, prioritization and requirements definition.

---

## 23. Traceability to Business Objectives and Problems

### 23.1 Business Objective Traceability

| Objective ID | Business Objective | Transaction Management Contribution |
|---|---|---|
| OBJ-001 | Centralize property information | Maintains property association with transactions |
| OBJ-002 | Improve customer information management | Associates transaction with customer records |
| OBJ-003 | Improve enquiry and lead tracking | Maintains opportunity-to-transaction relationship |
| OBJ-004 | Improve follow-up management | Identifies pending transaction coordination activities |
| OBJ-005 | Improve agent coordination | Assigns transaction ownership |
| OBJ-007 | Improve negotiation and transaction tracking | Tracks agreed terms and transaction outcomes |
| OBJ-008 | Improve management reporting | Provides transaction status and outcome information |
| OBJ-009 | Reduce manual operational effort | Identifies opportunities to standardize and automate coordination |

### 23.2 Problem Hypothesis Traceability

| Problem ID | Potential Problem | Relationship |
|---|---|---|
| BP-001 | Property information management challenges | Transaction depends on accurate property information |
| BP-002 | Customer information management challenges | Transaction depends on accurate customer information |
| BP-004 | Follow-up management challenges | Pending transaction activities require follow-up |
| BP-005 | Agent coordination challenges | Transaction activities require clear ownership |
| BP-007 | Negotiation tracking challenges | Transaction initiation depends on negotiation handoff |
| BP-008 | Transaction tracking challenges | Directly related to transaction progress and closure |

These relationships represent analytical traceability, not proof that the problems have been observed.

---

## 24. Stakeholder Elicitation Questions

The following questions should be used during future stakeholder discussions and process validation.

### 24.1 Transaction Initiation

| Question ID | Elicitation Question |
|---|---|
| OQ-319 | What event formally initiates transaction coordination after successful negotiation? |
| OQ-320 | Who is responsible for creating the transaction record? |
| OQ-321 | What information must be available before a transaction can be registered? |
| OQ-322 | Is a unique transaction reference currently assigned? |
| OQ-323 | How are customer, property, owner and negotiation records associated? |
| OQ-324 | How are duplicate transaction records identified and handled? |

### 24.2 Documentation and Information Coordination

| Question ID | Elicitation Question |
|---|---|
| OQ-325 | What information and documents are typically coordinated for a sale transaction? |
| OQ-326 | What information and documents are typically coordinated for a rental transaction? |
| OQ-327 | Are separate documentation checklists maintained for sale and rental transactions? |
| OQ-328 | Who is responsible for collecting information from customers and property owners? |
| OQ-329 | How is document receipt currently recorded? |
| OQ-330 | How are incomplete or inconsistent documents handled? |
| OQ-331 | Which activities are performed by external legal professionals or representatives? |
| OQ-332 | Does the consultancy track external review status without performing the review itself? |

### 24.3 Transaction Monitoring and Coordination

| Question ID | Elicitation Question |
|---|---|
| OQ-333 | What milestones are normally tracked during a property transaction? |
| OQ-334 | Who is responsible for monitoring transaction progress? |
| OQ-335 | How are pending activities assigned to responsible participants? |
| OQ-336 | How are expected milestone dates established? |
| OQ-337 | How are overdue activities identified? |
| OQ-338 | How are customers and property owners informed about progress? |
| OQ-339 | What types of transaction issues require Sales Manager intervention? |
| OQ-340 | How are external dependencies and delays monitored? |

### 24.4 Transaction Completion and Closure

| Question ID | Elicitation Question |
|---|---|
| OQ-341 | What conditions must be satisfied before a transaction is considered completed? |
| OQ-342 | Who confirms that a transaction has been completed? |
| OQ-343 | What evidence or confirmation is recorded for transaction completion? |
| OQ-344 | How are cancelled transactions handled? |
| OQ-345 | What closure reasons should be recorded? |
| OQ-346 | Can a closed transaction be reopened? |
| OQ-347 | How are transaction outcomes communicated to management? |
| OQ-348 | What transaction reports are required by the business? |

### 24.5 Systems and Reporting

| Question ID | Elicitation Question |
|---|---|
| OQ-349 | Which tools or records are currently used to track transactions? |
| OQ-350 | Is transaction information maintained centrally or across multiple locations? |
| OQ-351 | What transaction information should be visible to agents? |
| OQ-352 | What transaction information should be available to management? |
| OQ-353 | Which transaction activities should generate reminders or alerts? |
| OQ-354 | What historical transaction information must be retained? |

---

## 25. Assumptions

| Assumption ID | Assumption Description |
|---|---|
| TMG-ASM-001 | Successful negotiation is the primary trigger for transaction initiation |
| TMG-ASM-002 | Both sale and rental transactions are within the proposed business model |
| TMG-ASM-003 | Transaction coordination is performed by an assigned agent |
| TMG-ASM-004 | An Operations Coordinator may support transaction record maintenance |
| TMG-ASM-005 | Transaction information is associated with existing customer and property records |
| TMG-ASM-006 | A transaction may involve external legal or financial representatives |
| TMG-ASM-007 | The consultancy tracks coordination status rather than performing all external activities |
| TMG-ASM-008 | Transaction milestones may differ by transaction type |
| TMG-ASM-009 | Transaction completion requires confirmation from relevant parties |
| TMG-ASM-010 | Cancelled and unsuccessful transactions should retain closure information |
| TMG-ASM-011 | Management may require visibility into active and completed transactions |
| TMG-ASM-012 | Transaction information requires controlled access |

All assumptions remain subject to validation.

---

## 26. Constraints

| Constraint ID | Constraint Description |
|---|---|
| TMG-CON-001 | The process model is based on a simulated business scenario |
| TMG-CON-002 | Actual transaction records are not available for verification in this case study |
| TMG-CON-003 | External legal and statutory activities are outside the consultancy's direct control |
| TMG-CON-004 | External financial institution timelines may affect transaction progress |
| TMG-CON-005 | Documentation requirements may vary by sale and rental transaction |
| TMG-CON-006 | The consultancy's exact transaction coordination responsibilities are unconfirmed |
| TMG-CON-007 | Baseline transaction performance data is unavailable |
| TMG-CON-008 | Actual organizational roles and approval authority require validation |
| TMG-CON-009 | Applicable legal and regulatory obligations must be confirmed by qualified professionals |

---

## 27. Entry and Exit Criteria for Process Analysis

### 27.1 Entry Criteria

- Business process inventory is available.
- SIPOC analysis has identified the transaction process boundary.
- Negotiation Management process analysis is documented.
- Relevant stakeholders and process relationships have been identified.
- Initial transaction management assumptions are documented.

### 27.2 Exit Criteria

- Transaction Management process group is documented.
- Four constituent processes are identified.
- Process boundaries and participants are defined.
- Inputs and outputs are documented.
- Proposed workflow stages are described.
- Decision points and status model are identified.
- Business rules and data requirements are documented.
- Exceptions, controls, risks and potential gaps are analysed.
- Performance measures are proposed.
- Stakeholder elicitation questions are documented.
- Traceability to business objectives and problem hypotheses is established.
- The process analysis is ready for diagram development and subsequent validation.

---

## 28. Validation and Approval Status

| Validation Area | Status |
|---|---|
| Process inventory alignment | Drafted |
| Process scope and boundaries | Drafted |
| Participant identification | Proposed |
| Process workflow | Hypothetical |
| Inputs and outputs | Proposed |
| Business rules | Proposed |
| Status model | Proposed |
| Data requirements | Proposed |
| Exception handling | Proposed |
| Process controls | Proposed |
| KPI definitions | Proposed |
| Stakeholder validation | Pending |
| Current-state confirmation | Pending |
| Formal business approval | Pending |

---

## 29. Related Documents

| Document ID | Document Name | Relationship |
|---|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework | Defines process hierarchy and analysis standards |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment | Defines high-level process boundaries |
| PC-PA-019 | AS-IS Site Visit Management Process Analysis | Provides upstream customer interest and visit context |
| PC-PA-021 | AS-IS Negotiation Management Process Analysis | Defines negotiation outcome and transaction handoff context |
| PC-PA-022 | AS-IS Negotiation Management BPMN Process Diagram | Visualizes the upstream negotiation workflow |
| PC-PA-023 | AS-IS Transaction Management Process Analysis | Current document |
| PC-PI-003 | Business Objectives and Success Measures | Defines business objectives and KPIs |
| PC-PI-005 | Project Scope Statement | Defines project scope boundaries |
| PC-PI-006 | Project Charter | Establishes project purpose and governance |

---

## 30. Conclusion

Transaction Management is a critical operational process within the proposed PropConnect platform because it connects successful negotiation with the final transaction outcome.

The analysis establishes a structured reference model covering:

1. Transaction Initiation and Registration.
2. Transaction Documentation and Information Coordination.
3. Transaction Progress Monitoring and Coordination.
4. Transaction Completion and Closure Management.

The analysis also identifies proposed business rules, transaction statuses, data requirements, decision points, exceptions, controls, performance measures, risks and improvement opportunities.

The findings will support the development of a visual AS-IS process model and provide a foundation for subsequent To-Be process design and gap analysis.

**Document Status:** Draft – For Analysis and Validation

**Prepared By:** Rushikesh Gaikwad – Business Analyst

**Approval Status:** Pending stakeholder validation.

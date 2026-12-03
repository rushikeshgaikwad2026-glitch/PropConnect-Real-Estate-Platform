# Transaction Management Screen Specifications

## Document Control

| Attribute | Details |
|---|---|
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Document ID | PC-SD-023 |
| Document Name | Transaction Management Screen Specifications |
| Version | 1.0 |
| Date | 11 February 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Document Status | Draft – For Design Review |
| Related Documents | PC-RA-003, PC-RA-004, PC-RA-005, PC-RA-006, PC-RA-007, PC-SD-002, PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-008, PC-SD-010, PC-SD-011, PC-SD-017, PC-SD-018, PC-SD-019, PC-SD-020, PC-SD-021, PC-SD-022 |

---

## 1. Purpose

This document defines the screen-level UI specifications for Transaction Management within PropConnect.

The module enables authorized users to create and maintain transaction records arising from accepted negotiations, monitor transaction progress, track milestones, record blockers and maintain a centralized view of transaction status.

It provides operational visibility into the consultancy's involvement in sale and rental transactions.

## 2. Business Context

After an offer is recorded as accepted during negotiation, the parties may proceed with further activities before a property sale or rental arrangement is completed.

These activities may include:

- Confirming the next steps with relevant parties.
- Coordinating property-related discussions.
- Recording required documentation milestones.
- Tracking external professional or administrative activities.
- Monitoring pending actions.
- Recording blockers and delays.
- Maintaining transaction progress.
- Recording the reported completion outcome.

PropConnect will support the consultancy in coordinating and tracking these activities.

The platform will not itself execute legal agreements, transfer ownership, verify statutory compliance or process financial transactions.

## 3. Scope

### 3.1 In Scope

- Transaction record creation.
- Association with accepted negotiation and relevant opportunity.
- Customer, property and owner references.
- Sale or rental transaction classification.
- Transaction status tracking.
- Transaction milestone management.
- Milestone due dates and completion dates.
- Responsible user assignment.
- Transaction blocker identification and tracking.
- Transaction notes and activity history.
- Transaction progress dashboard.
- Transaction closure recording.
- Audit history.

### 3.2 Out of Scope

- Legal agreement generation.
- Contract drafting or execution.
- Electronic signatures.
- Property title verification.
- Ownership transfer processing.
- Government registration.
- Stamp duty and tax calculation.
- Payment collection or disbursement.
- Escrow services.
- Mortgage and loan processing.
- Legal advice.
- Automated legal compliance verification.
- Commission and brokerage calculation.
- Property possession certification.

## 4. Screen Inventory

| Screen ID | Screen Name | Purpose |
|---|---|---|
| SCR-083 | Transaction Dashboard | View transaction summaries |
| SCR-084 | Transaction List | Search and manage transactions |
| SCR-085 | Create Transaction | Create a transaction record |
| SCR-086 | Transaction Details | View complete transaction information |
| SCR-087 | Edit Transaction | Update permitted transaction information |
| SCR-088 | Transaction Milestone Management | View and manage milestones |
| SCR-089 | Create Transaction Milestone | Add a transaction milestone |
| SCR-090 | Edit Transaction Milestone | Update milestone information |
| SCR-091 | Transaction Blocker Management | View and manage blockers |
| SCR-092 | Create Transaction Blocker | Record a blocker |
| SCR-093 | Resolve Transaction Blocker | Record blocker resolution |
| SCR-094 | Transaction Closure | Record transaction closure information |
| SCR-095 | Transaction History | Review transaction activity |

## 5. User Roles and Access

| User Role | Proposed Access |
|---|---|
| Business Owner / Sponsor | View authorized transaction summaries and reports |
| Sales Manager | Review and manage transactions within permitted scope |
| Real Estate Agent | View and update assigned transaction activities |
| Operations Coordinator | Coordinate milestones and operational activities |
| System Administrator | Manage relevant system configuration |

Transaction records may contain commercially sensitive information. Access must follow role-based permissions and the user's assigned responsibilities.

## 6. Transaction Dashboard – SCR-083

### 6.1 Purpose

Provides an overview of active and completed transaction records.

### 6.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Transactions                              [+ Create Transaction] |
+----------------------------------------------------------------+
| Total | In Progress | Awaiting Action | Blocked | Completed      |
+----------------------------------------------------------------+
| My Transactions                      | Team Transactions        |
+----------------------------------------------------------------+
| Transaction Progress                                            |
| Transaction | Property | Customer | Stage | Status              |
+----------------------------------------------------------------+
| Upcoming Milestones                                              |
| Milestone | Transaction | Due Date | Responsible User            |
+----------------------------------------------------------------+
| Open Blockers                                                    |
| Blocker | Transaction | Priority | Owner | Age                    |
+----------------------------------------------------------------+
| Recently Updated Transactions                                    |
+----------------------------------------------------------------+
```

### 6.3 Dashboard Indicators

| Indicator ID | Indicator | Description |
|---|---|---|
| TDB-001 | Total Transactions | Total accessible transaction records |
| TDB-002 | In Progress | Transactions currently progressing |
| TDB-003 | Awaiting Action | Transactions with pending actions |
| TDB-004 | Blocked Transactions | Transactions with unresolved blockers |
| TDB-005 | Completed Transactions | Transactions recorded as completed |
| TDB-006 | My Transactions | Transactions assigned to the logged-in user |
| TDB-007 | Upcoming Milestones | Milestones approaching their due dates |
| TDB-008 | Overdue Milestones | Pending milestones past their due dates |

### 6.4 Dashboard Behaviour

- Display transaction information according to user permissions.
- Allow navigation to individual transaction records.
- Highlight overdue milestones and unresolved blockers.
- Distinguish active, on-hold, cancelled and completed transactions.
- Use consistent status definitions.
- Do not interpret a completed internal milestone as proof of legal completion.

## 7. Transaction List – SCR-084

### 7.1 Purpose

Provides a searchable and filterable list of transaction records.

### 7.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Transactions                              [+ Create Transaction] |
+----------------------------------------------------------------+
| Search... [Status] [Type] [Agent] [Customer] [Date Range]       |
| [Property] [Milestone Status] [Blocker Status]                  |
+----------------------------------------------------------------+
| Transaction ID | Customer | Property | Type | Status | Agent    |
|----------------------------------------------------------------|
| TXN-001        | Example  | Property A | Sale | Active | Agent A |
| TXN-002        | Example  | Property B | Rent | Completed | B   |
+----------------------------------------------------------------+
|                         Pagination                             |
+----------------------------------------------------------------+
```

### 7.3 Screen Elements

| Element ID | Element | Description |
|---|---|---|
| TLS-001 | Page Header | Display transaction title |
| TLS-002 | Create Transaction | Open creation form |
| TLS-003 | Search Field | Search transaction records |
| TLS-004 | Status Filter | Filter by transaction status |
| TLS-005 | Transaction Type Filter | Filter sale or rental |
| TLS-006 | Agent Filter | Filter responsible agent |
| TLS-007 | Customer Filter | Filter associated customer |
| TLS-008 | Property Filter | Filter associated property |
| TLS-009 | Date Range | Filter transaction period |
| TLS-010 | Milestone Filter | Filter milestone progress |
| TLS-011 | Blocker Filter | Filter blocker status |
| TLS-012 | Transaction Table | Display matching records |
| TLS-013 | Row Actions | View or edit permitted records |
| TLS-014 | Pagination | Navigate search results |

### 7.4 Proposed Table Columns

| Column | Description |
|---|---|
| Transaction ID | Unique transaction reference |
| Customer | Associated customer |
| Property | Associated property |
| Transaction Type | Sale or rental |
| Accepted Offer | Related accepted offer |
| Assigned Agent | Responsible agent |
| Current Stage | Current transaction stage |
| Transaction Status | Current status |
| Open Blockers | Number of unresolved blockers |
| Target Completion Date | Planned completion date, if recorded |
| Actions | Available operations |

## 8. Create Transaction – SCR-085

### 8.1 Purpose

Allows an authorized user to create a transaction record following an accepted negotiation outcome.

### 8.2 Transaction Creation Conditions

A transaction should normally be initiated from a negotiation with a recorded accepted offer.

The application must validate that the selected negotiation and accepted offer are eligible for transaction creation.

A transaction must not be created solely because an offer exists or because a negotiation is active.

### 8.3 Form Sections

1. Transaction Information.
2. Accepted Negotiation and Offer.
3. Customer Information.
4. Property Information.
5. Owner Information.
6. Assignment.
7. Initial Transaction Details.

### 8.4 Transaction Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| TXF-001 | Transaction ID | System Generated | Yes | Unique transaction reference |
| TXF-002 | Transaction Type | Derived / Dropdown | Yes | Sale or rental |
| TXF-003 | Transaction Title | Text | Yes | Transaction description |
| TXF-004 | Transaction Creation Date | System Generated | Yes | Record creation date |
| TXF-005 | Transaction Status | System Controlled | Yes | Initial transaction status |
| TXF-006 | Target Completion Date | Date | No | Planned completion date |
| TXF-007 | Transaction Notes | Text Area | No | Initial notes |

### 8.5 Negotiation and Offer Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| TXF-008 | Negotiation | Negotiation Lookup | Yes | Accepted negotiation |
| TXF-009 | Accepted Offer | Offer Lookup | Yes | Offer recorded as accepted |
| TXF-010 | Accepted Offer Amount | Derived | Yes | Recorded accepted amount |
| TXF-011 | Acceptance Date | Derived | Yes | Recorded acceptance date |

### 8.6 Customer and Property Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| TXF-012 | Customer | Derived | Yes | Associated customer |
| TXF-013 | Property | Derived | Yes | Associated property |
| TXF-014 | Owner | Derived / Lookup | Conditional | Associated owner |
| TXF-015 | Opportunity | Derived / Lookup | Conditional | Associated opportunity |

### 8.7 Assignment

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| TXF-016 | Assigned Agent | Agent Lookup | Yes | Responsible agent |
| TXF-017 | Operations Coordinator | User Lookup | No | Supporting coordinator |
| TXF-018 | Created By | System Generated | Yes | Creating user |

### 8.8 Validation Rules

- Selected negotiation must exist and be accessible.
- Selected offer must belong to the selected negotiation.
- Offer must have a recorded accepted outcome.
- Customer and property references must be consistent with the negotiation.
- Transaction type must be compatible with the property and negotiation.
- Assigned agent must be active.
- Duplicate transaction creation for the same accepted offer must be prevented unless an authorized exception workflow exists.
- Target completion date must be valid.
- Creation must be permission-controlled.

## 9. Transaction Details – SCR-086

### 9.1 Purpose

Displays the full transaction record, progress, participants, milestones and blockers.

### 9.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Transactions > Transaction Details                 [Edit]       |
+----------------------------------------------------------------+
| Transaction ID | Transaction Type | Current Status              |
+----------------------------------------------------------------+
| Customer | Property | Owner | Assigned Agent                    |
+----------------------------------------------------------------+
| Accepted Negotiation and Offer                                  |
+----------------------------------------------------------------+
| Transaction Progress                                            |
| Stage 1 ---- Stage 2 ---- Stage 3 ---- Stage 4                   |
+----------------------------------------------------------------+
| Milestones                                     [+ Add Milestone] |
+----------------------------------------------------------------+
| Open Blockers                                 [+ Add Blocker]    |
+----------------------------------------------------------------+
| Transaction Notes                                                |
+----------------------------------------------------------------+
| Activity History                                                 |
+----------------------------------------------------------------+
```

### 9.3 Information Sections

| Section | Description |
|---|---|
| Transaction Summary | Reference, type, status and dates |
| Customer | Associated customer |
| Property | Property details |
| Owner | Associated owner |
| Negotiation | Related negotiation |
| Accepted Offer | Recorded accepted offer |
| Assignment | Responsible agent and coordinator |
| Progress | Transaction stage and completion summary |
| Milestones | Milestone records |
| Blockers | Open and resolved blockers |
| Notes | Transaction-specific notes |
| History | Recorded transaction activities |

### 9.4 Available Actions

Depending on status and permissions:

- Edit Transaction.
- Add Milestone.
- Update Milestone.
- Add Blocker.
- Resolve Blocker.
- View Negotiation.
- View Customer.
- View Property.
- View Transaction History.
- Record Transaction Closure.

## 10. Edit Transaction – SCR-087

### 10.1 Purpose

Allows authorized users to update permitted transaction information.

### 10.2 Editable Fields

- Transaction title.
- Assigned agent.
- Operations coordinator.
- Target completion date.
- Transaction notes.
- Permitted operational references.

### 10.3 Update Workflow

1. User opens transaction details.
2. User selects Edit.
3. System retrieves existing information.
4. User updates permitted fields.
5. System validates changes.
6. User saves the record.
7. System records the changes.
8. Updated information is displayed.

### 10.4 Update Controls

- Transaction ID must remain immutable.
- Accepted offer details must remain traceable to the source offer.
- Transaction type must not be changed casually after creation.
- Changes to key commercial information must be handled through the source negotiation and offer records.
- Completed and cancelled transactions must have restricted editing.
- Changes must be audited.

## 11. Transaction Milestone Management – SCR-088

### 11.1 Purpose

Provides a structured view of activities and milestones required to monitor transaction progress.

### 11.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Transaction Milestones                        [+ Add Milestone] |
+----------------------------------------------------------------+
| Milestone | Responsible User | Due Date | Status | Completed On |
+----------------------------------------------------------------+
| Initial Coordination | Agent A | Date | Completed | Date        |
| Documentation Follow-up | User B | Date | Pending | -           |
| External Registration | External Party | Date | In Progress | - |
+----------------------------------------------------------------+
```

### 11.3 Proposed Milestone Categories

| Category | Description |
|---|---|
| Initial Coordination | Initial post-acceptance coordination |
| Customer Follow-up | Communication with customer |
| Owner Follow-up | Communication with owner or representative |
| Documentation Follow-up | Tracking documentation-related actions |
| External Process Coordination | Tracking external professional or administrative activities |
| Financial Coordination | Recording follow-up status only; no payment processing |
| Final Coordination | Final operational follow-up |
| Other | Configurable milestone category |

These categories are proposed operational classifications, not mandatory legal steps.

### 11.4 Milestone Information

| Field | Description |
|---|---|
| Milestone ID | Unique milestone reference |
| Milestone Title | Activity or milestone name |
| Category | Milestone classification |
| Description | Details |
| Responsible User | Assigned internal user |
| External Responsible Party | Optional external party reference or description |
| Planned Start Date | Planned start date |
| Due Date | Expected completion date |
| Actual Completion Date | Recorded completion date |
| Status | Milestone status |
| Notes | Additional details |

### 11.5 Milestone Status Values

- Not Started.
- In Progress.
- Awaiting External Action.
- Completed.
- On Hold.
- Cancelled.

### 11.6 Milestone Behaviour

- Milestones belong to a transaction.
- Each milestone must have a unique identifier.
- Due dates must be validated.
- Overdue status may be derived when a pending milestone passes its due date.
- Completed milestones must retain completion information.
- Reopening a completed milestone should require appropriate permission and audit history.
- External activity completion must be recorded as reported or confirmed by an authorized user, not inferred by the system.

## 12. Create Transaction Milestone – SCR-089

### 12.1 Purpose

Allows authorized users to create a milestone under a transaction.

### 12.2 Form Fields

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| MLF-001 | Milestone ID | System Generated | Yes | Unique reference |
| MLF-002 | Transaction | Derived | Yes | Parent transaction |
| MLF-003 | Milestone Title | Text | Yes | Milestone name |
| MLF-004 | Category | Dropdown | Yes | Milestone category |
| MLF-005 | Description | Text Area | No | Activity details |
| MLF-006 | Responsible User | User Lookup | Conditional | Internal responsible user |
| MLF-007 | External Responsible Party | Text / Lookup | No | External party |
| MLF-008 | Planned Start Date | Date | No | Planned start |
| MLF-009 | Due Date | Date | No | Expected completion |
| MLF-010 | Status | Dropdown | Yes | Initial milestone status |
| MLF-011 | Notes | Text Area | No | Additional notes |

### 12.3 Validation Rules

- Milestone title is mandatory.
- Category must be valid.
- Parent transaction must exist and be accessible.
- Responsible user must be active when assigned.
- Due date must not precede planned start date.
- Completed status requires completion information.
- Milestone creation must be permission-controlled.

## 13. Edit Transaction Milestone – SCR-090

### 13.1 Purpose

Allows permitted users to update milestone details and progress.

### 13.2 Editable Information

- Milestone title.
- Category.
- Description.
- Responsible user.
- External responsible party.
- Planned dates.
- Due date.
- Status.
- Notes.

### 13.3 Update Behaviour

- Existing milestone identity must remain unchanged.
- Status updates must follow approved transitions.
- Completion date must be recorded when marked completed.
- Changes to due dates must be audited.
- Completed milestones must retain their previous history.
- Cancelled milestones must remain available for historical review.

## 14. Transaction Blocker Management – SCR-091

### 14.1 Purpose

Provides visibility into issues that may delay or prevent transaction progression.

### 14.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Transaction Blockers                          [+ Add Blocker]   |
+----------------------------------------------------------------+
| Blocker | Category | Priority | Owner | Status | Target Date    |
+----------------------------------------------------------------+
| Pending document | Documentation | High | Agent A | Open | Date |
| External response | Coordination | Medium | User B | In Progress |
+----------------------------------------------------------------+
```

### 14.3 Proposed Blocker Categories

- Documentation.
- Customer Response.
- Owner Response.
- Scheduling.
- External Coordination.
- Commercial Clarification.
- Operational Dependency.
- Other.

### 14.4 Blocker Priority

| Priority | Description |
|---|---|
| Low | Limited impact on progress |
| Medium | Requires attention |
| High | Materially delays transaction progression |
| Critical | Prevents further progression until addressed |

### 14.5 Blocker Status

- Open.
- In Progress.
- Awaiting External Action.
- Resolved.
- Closed.
- Not Applicable.

### 14.6 Blocker Information

| Field | Description |
|---|---|
| Blocker ID | Unique reference |
| Blocker Title | Short issue description |
| Category | Blocker classification |
| Description | Detailed explanation |
| Priority | Severity |
| Responsible User | Internal owner |
| Raised Date | Recorded date |
| Target Resolution Date | Expected resolution date |
| Status | Current blocker status |
| Resolution Notes | Resolution details |

## 15. Create Transaction Blocker – SCR-092

### 15.1 Purpose

Allows authorized users to record a blocker affecting transaction progress.

### 15.2 Form Fields

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| BLF-001 | Blocker ID | System Generated | Yes | Unique reference |
| BLF-002 | Transaction | Derived | Yes | Parent transaction |
| BLF-003 | Blocker Title | Text | Yes | Issue summary |
| BLF-004 | Category | Dropdown | Yes | Blocker category |
| BLF-005 | Description | Text Area | Yes | Blocker details |
| BLF-006 | Priority | Dropdown | Yes | Blocker priority |
| BLF-007 | Responsible User | User Lookup | No | Internal owner |
| BLF-008 | Raised Date | System Generated | Yes | Record creation date |
| BLF-009 | Target Resolution Date | Date | No | Expected resolution date |
| BLF-010 | Status | Dropdown | Yes | Initial blocker status |

### 15.3 Validation Rules

- Blocker title and description are mandatory.
- Priority must be selected.
- Parent transaction must exist.
- Assigned user must be active.
- Target resolution date must be valid.
- Blocker creation must be audited.

## 16. Resolve Transaction Blocker – SCR-093

### 16.1 Purpose

Allows authorized users to update a blocker and record its resolution.

### 16.2 Resolution Form

| Field | Description |
|---|---|
| Blocker Reference | Selected blocker |
| Current Status | Existing status |
| Resolution Status | Resolved or other permitted outcome |
| Resolution Notes | Explanation |
| Resolution Date | Recorded date |
| Resolved By | Acting user |

### 16.3 Resolution Workflow

1. User opens blocker details.
2. User selects Resolve.
3. System displays the resolution form.
4. User records resolution details.
5. System validates the information.
6. User confirms the update.
7. System updates blocker status.
8. System records resolution history.
9. Updated blocker status appears in the transaction details.

### 16.4 Resolution Controls

- Resolution notes should be mandatory when marking a blocker resolved.
- Resolved blockers must remain available in history.
- Reopening blockers must require permission.
- Blocker resolution must not automatically mark the transaction completed.
- Changes must be audited.

## 17. Transaction Closure – SCR-094

### 17.1 Purpose

Allows authorized users to record the operational closure outcome of a transaction.

Transaction closure represents the status recorded by the consultancy. It is not an independent legal certification or verification of ownership transfer.

### 17.2 Proposed Closure Outcomes

| Outcome | Description |
|---|---|
| Completed | Transaction completion reported and recorded |
| Cancelled | Transaction did not proceed |
| Terminated | Transaction was stopped after progression |
| Closed – Other | Closed for another recorded reason |

### 17.3 Closure Form

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| CLF-001 | Transaction Reference | Derived | Yes | Selected transaction |
| CLF-002 | Closure Outcome | Dropdown | Yes | Closure classification |
| CLF-003 | Closure Date | Date | Yes | Recorded closure date |
| CLF-004 | Closure Notes | Text Area | Yes | Explanation |
| CLF-005 | Final Milestone Status | Derived | Yes | Summary of milestones |
| CLF-006 | Outstanding Blockers | Derived | Yes | Summary of open blockers |
| CLF-007 | Recorded By | System Generated | Yes | Acting user |

### 17.4 Closure Validation

For a transaction marked Completed:

- Required operational milestones must be reviewed.
- Open blockers must be reviewed and addressed or explicitly documented as accepted exceptions.
- Closure notes must be provided.
- The accepted negotiation and offer must remain traceable.
- Completion date must be recorded.
- Closure must be permission-controlled.

For a transaction marked Cancelled or Terminated:

- A reason must be recorded.
- Existing milestones and blockers must remain in history.
- Related property and opportunity statuses must not be changed automatically without an approved business rule.

### 17.5 Closure Workflow

1. Authorized user opens transaction details.
2. User selects Record Closure.
3. System displays current transaction progress.
4. System displays outstanding milestones and blockers.
5. User reviews the information.
6. User selects closure outcome.
7. User enters closure date and notes.
8. System validates closure conditions.
9. User confirms closure.
10. System updates transaction status.
11. System records closure history.
12. Transaction becomes available in historical records.

## 18. Transaction History – SCR-095

### 18.1 Purpose

Provides a chronological audit-oriented view of transaction activity.

### 18.2 History Events

- Transaction created.
- Transaction updated.
- Agent assigned or reassigned.
- Milestone created.
- Milestone updated.
- Milestone completed.
- Blocker raised.
- Blocker updated.
- Blocker resolved.
- Transaction status changed.
- Transaction closed.
- Transaction cancelled or terminated.

### 18.3 Proposed History Columns

| Column | Description |
|---|---|
| Event Reference | Unique event reference |
| Event Type | Activity classification |
| Related Record | Milestone, blocker or transaction |
| Previous Value | Previous recorded value, where relevant |
| New Value | Updated value, where relevant |
| Recorded By | Acting user |
| Event Date | Timestamp |
| Notes | Additional details |

### 18.4 History Behaviour

- History must be chronological.
- Historical events must not be silently overwritten.
- Users must only see events within their access permissions.
- Important transaction changes must be auditable.
- Related milestone and blocker histories must be accessible from the transaction record.

## 19. Proposed Transaction Status Lifecycle

### 19.1 Status Values

| Status | Description |
|---|---|
| Initiated | Transaction record created |
| In Progress | Transaction activities are underway |
| Awaiting Action | Pending internal or external action |
| On Hold | Progress temporarily paused |
| Completed | Completion reported and recorded |
| Cancelled | Transaction did not proceed |
| Terminated | Transaction stopped after progression |

### 19.2 Proposed Status Flow

```mermaid
stateDiagram-v2
    [*] --> Initiated
    Initiated --> InProgress: Start activities
    InProgress --> AwaitingAction: Pending action
    AwaitingAction --> InProgress: Action recorded
    InProgress --> OnHold: Pause
    AwaitingAction --> OnHold: Pause
    OnHold --> InProgress: Resume
    InProgress --> Completed: Record completion
    AwaitingAction --> Completed: Record completion
    Initiated --> Cancelled: Cancel
    InProgress --> Cancelled: Cancel
    AwaitingAction --> Cancelled: Cancel
    OnHold --> Cancelled: Cancel
    InProgress --> Terminated: Terminate
    AwaitingAction --> Terminated: Terminate
    OnHold --> Terminated: Terminate
```

Exact status transition permissions and reopening behaviour require business validation.

## 20. Data Relationships

| Entity | Relationship Purpose |
|---|---|
| Transaction | Main transaction record |
| Negotiation | Source negotiation |
| Offer | Accepted offer |
| Opportunity | Related business opportunity |
| Customer | Buyer or tenant |
| Property | Property involved |
| Owner | Associated property owner |
| AgentProfile | Responsible agent |
| User | Internal responsible users |
| TransactionMilestone | Transaction milestones |
| TransactionBlocker | Transaction blockers |
| AuditEvent | Recorded transaction activity |
| DocumentReference | Reference to supporting documents, where permitted |

### 20.1 Relationship Controls

- Transaction must reference its source negotiation.
- Accepted offer must belong to that negotiation.
- Customer and property must be consistent with the source negotiation.
- A transaction should not reference an unrelated offer.
- Milestones and blockers must belong to a valid transaction.
- Historical references must be retained.
- The transaction-to-opportunity relationship must follow the approved data model.

The current logical and physical models must be reconciled to confirm whether a negotiation can produce more than one transaction and whether an accepted offer can be associated with more than one transaction. Duplicate transaction creation for the same accepted offer should be prevented unless an approved exception is defined.

## 21. Notifications and Reminders

Potential notifications include:

- New transaction assignment.
- Upcoming milestone due date.
- Overdue milestone.
- New blocker.
- High or critical blocker.
- Blocker resolution.
- Transaction placed on hold.
- Transaction resumed.
- Transaction closure.

Notification channels, reminder intervals and escalation rules require separate business and technical validation.

## 22. Security and Audit

### 22.1 Security

- Transaction records must be accessible only to authorized users.
- Agents should access transactions within their permitted assignment scope.
- Managers should have broader visibility according to approved permissions.
- Sensitive customer and commercial information must be protected.
- Transaction closure must be restricted to authorized roles.
- Backend authorization must enforce all access restrictions.

### 22.2 Audit Events

The system should record:

- Transaction creation.
- Transaction updates.
- Assignment changes.
- Milestone creation and updates.
- Milestone completion.
- Blocker creation and resolution.
- Status changes.
- Transaction closure.
- Cancellation or termination.

Audit information should include the acting user, timestamp, action and affected record references.

## 23. Screen-to-Requirement Traceability

| Screen | Business Capability | Related Use Case |
|---|---|---|
| SCR-083 | Transaction Overview | UC-015, UC-003 |
| SCR-084 | Transaction Search | UC-015 |
| SCR-085 | Create Transaction | UC-015 |
| SCR-086 | Transaction Details | UC-015 |
| SCR-087 | Update Transaction | UC-015 |
| SCR-088 | Milestone Management | UC-015 |
| SCR-089 | Create Milestone | UC-015 |
| SCR-090 | Update Milestone | UC-015 |
| SCR-091 | Blocker Management | UC-015 |
| SCR-092 | Create Blocker | UC-015 |
| SCR-093 | Resolve Blocker | UC-015 |
| SCR-094 | Transaction Closure | UC-015 |
| SCR-095 | Transaction History | UC-015, UC-018 |

Detailed functional requirement, business rule, user story and test case mapping will be completed during consolidated UI traceability.

## 24. Screen-Level Acceptance Criteria

### 24.1 Transaction Management

| AC ID | Acceptance Criterion |
|---|---|
| AC-TX-001 | Authorized users can access the transaction dashboard. |
| AC-TX-002 | Users can search and filter transaction records. |
| AC-TX-003 | Transactions can be created from eligible accepted negotiations. |
| AC-TX-004 | Accepted offer must belong to the selected negotiation. |
| AC-TX-005 | Customer and property associations must be validated. |
| AC-TX-006 | Duplicate transaction creation for the same accepted offer is prevented unless an approved exception applies. |
| AC-TX-007 | Authorized users can update permitted transaction information. |

### 24.2 Milestone Management

| AC ID | Acceptance Criterion |
|---|---|
| AC-TX-008 | Authorized users can create transaction milestones. |
| AC-TX-009 | Milestones must be associated with a valid transaction. |
| AC-TX-010 | Milestone due dates are validated. |
| AC-TX-011 | Users can update milestone progress. |
| AC-TX-012 | Completed milestones retain completion information. |
| AC-TX-013 | Overdue milestones are identifiable. |

### 24.3 Blocker Management

| AC ID | Acceptance Criterion |
|---|---|
| AC-TX-014 | Authorized users can create transaction blockers. |
| AC-TX-015 | Blockers must have a valid category and priority. |
| AC-TX-016 | Users can update blocker status. |
| AC-TX-017 | Resolved blockers retain resolution history. |
| AC-TX-018 | Open blockers remain visible during transaction review. |

### 24.4 Closure and History

| AC ID | Acceptance Criterion |
|---|---|
| AC-TX-019 | Authorized users can record transaction closure outcomes. |
| AC-TX-020 | Closure validation identifies outstanding milestones and blockers. |
| AC-TX-021 | Cancellation and termination require a recorded reason. |
| AC-TX-022 | Completed transactions remain available in historical records. |
| AC-TX-023 | Transaction activity is auditable. |
| AC-TX-024 | Transaction completion does not imply legal certification by the platform. |

### 24.5 Security

| AC ID | Acceptance Criterion |
|---|---|
| AC-TX-025 | Unauthorized users cannot access restricted transaction information. |
| AC-TX-026 | Transaction closure is permission-controlled. |
| AC-TX-027 | Historical transaction records cannot be deleted through ordinary workflows. |

## 25. Open Design Decisions

| ID | Decision Area | Current Position |
|---|---|---|
| UXD-131 | Transaction creation eligibility | Requires process validation |
| UXD-132 | Negotiation-to-transaction cardinality | Requires data model reconciliation |
| UXD-133 | Accepted offer uniqueness | Requires technical validation |
| UXD-134 | Transaction status transitions | Requires business validation |
| UXD-135 | Default milestone templates | Requires business validation |
| UXD-136 | Milestone completion evidence | Requires business validation |
| UXD-137 | External responsible party representation | Requires data model validation |
| UXD-138 | Blocker escalation rules | Requires business validation |
| UXD-139 | Blocker priority definitions | Requires business validation |
| UXD-140 | Transaction completion conditions | Requires business validation |
| UXD-141 | Cancellation and termination rules | Requires governance validation |
| UXD-142 | Transaction reopening permissions | Requires governance validation |
| UXD-143 | Supporting document references | Requires security and data validation |
| UXD-144 | Transaction history retention | Requires data governance validation |
| UXD-145 | Property status update after transaction | Requires cross-module rule validation |

## 26. Design Validation Checklist

| Validation Area | Status |
|---|---|
| Transaction dashboard | Pending |
| Transaction list | Pending |
| Transaction creation | Pending |
| Accepted offer validation | Pending |
| Customer and property association | Pending |
| Transaction assignment | Pending |
| Transaction details | Pending |
| Milestone management | Pending |
| Blocker management | Pending |
| Blocker resolution | Pending |
| Transaction closure | Pending |
| Transaction history | Pending |
| Status lifecycle | Pending |
| Role-based access | Pending |
| Audit and data integrity | Pending |
| Negotiation and transaction relationship | Pending |

## 27. Conclusion

This document defines the proposed screen-level specifications for Transaction Management.

It establishes a structured operational process for tracking transactions arising from accepted negotiations, managing milestones, monitoring blockers, recording progress and maintaining closure history.

The design preserves the distinction between consultancy-level transaction tracking and legal or financial execution.

The next activity will address Management Reporting and Analytics screen specifications, covering operational dashboards, performance indicators, report filters, exports and role-based reporting access.

---

**End of Document**
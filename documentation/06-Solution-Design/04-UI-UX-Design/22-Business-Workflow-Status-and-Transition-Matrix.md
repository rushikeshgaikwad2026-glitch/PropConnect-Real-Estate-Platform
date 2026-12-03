# Business Workflow Status and Transition Matrix

## Document Control

| Attribute | Details |
|---|---|
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Document ID | PC-SD-031 |
| Document Name | Business Workflow Status and Transition Matrix |
| Version | 1.0 |
| Date | 19 February 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Document Status | Draft – For Design Review |
| Related Documents | PC-RA-003, PC-RA-005, PC-RA-006, PC-RA-007, PC-SD-004, PC-SD-006, PC-SD-008, PC-SD-018 to PC-SD-025, PC-SD-029, PC-SD-030 |

---

## 1. Purpose

This document defines the proposed lifecycle statuses and permitted status transitions for the major business entities and operational workflows within PropConnect.

It establishes:

- The proposed lifecycle statuses for each business entity.
- Permitted transitions between statuses.
- Business conditions for each transition.
- Roles authorized to perform transitions.
- Actions that should be restricted.
- Historical tracking expectations.
- Dependencies between related business workflows.

The objective is to ensure that users cannot perform business-invalid actions even when they have general permission to update a record.

## 2. Objectives

1. Standardize status values across business modules.
2. Define valid business workflow progression.
3. Prevent invalid or unintended status changes.
4. Align workflow transitions with business rules.
5. Establish role-based transition authorization.
6. Preserve historical status information.
7. Support consistent UI actions and backend validation.
8. Provide a foundation for workflow implementation and QA test cases.

## 3. Workflow Design Principles

### 3.1 Explicit Status Values

Every status-controlled entity should have a documented set of permitted values.

### 3.2 Controlled Transitions

A user must not be able to move a record into an arbitrary status.

### 3.3 Business Preconditions

Each transition must satisfy its relevant business conditions.

### 3.4 Role-Based Authorization

Only authorized users may perform protected transitions.

### 3.5 Historical Traceability

Important status changes should retain the previous status, new status, actor and timestamp.

### 3.6 No Silent Workflow Changes

Changes to critical business statuses should be explicit and traceable.

### 3.7 Separation of Business Lifecycles

Related entities must maintain separate lifecycles. For example, accepting an offer must not automatically mark a transaction as completed.

## 4. Status Transition Notation

| Notation | Meaning |
|---|---|
| → | Proposed permitted transition |
| Conditional | Transition requires defined business conditions |
| Restricted | Transition requires elevated authorization |
| Terminal | No ordinary forward transition |
| Reopen | Special controlled action requiring authorization |

The transitions in this document are proposed. Final status values and conditions require reconciliation with the Business Rules Catalogue and relevant requirements.

## 5. Enquiry Lifecycle

### 5.1 Proposed Status Catalogue

| Status ID | Status | Description |
|---|---|---|
| ENQ-STS-001 | New | Enquiry has been captured |
| ENQ-STS-002 | Assigned | Enquiry has been assigned |
| ENQ-STS-003 | In Progress | Initial handling has started |
| ENQ-STS-004 | Qualified | Enquiry meets qualification conditions |
| ENQ-STS-005 | Converted | Enquiry has progressed into the defined downstream lead workflow |
| ENQ-STS-006 | On Hold | Enquiry handling is temporarily paused |
| ENQ-STS-007 | Closed – Not Converted | Enquiry is closed without conversion |
| ENQ-STS-008 | Duplicate | Enquiry has been identified as a duplicate |

### 5.2 Proposed Transition Matrix

| Current Status | Next Status | Preconditions | Authorized Role |
|---|---|---|---|
| New | Assigned | Valid agent or responsible user selected | Sales Manager / authorized Coordinator |
| New | Closed – Not Converted | Closure reason recorded | Sales Manager |
| New | Duplicate | Duplicate evidence or reference recorded | Sales Manager / authorized Coordinator |
| Assigned | In Progress | Assigned user begins handling | Assigned Agent / Sales Manager |
| Assigned | On Hold | Valid hold reason recorded | Assigned Agent / Sales Manager |
| In Progress | Qualified | Qualification criteria satisfied | Authorized Agent / Sales Manager |
| In Progress | On Hold | Valid hold reason recorded | Authorized Agent / Sales Manager |
| In Progress | Closed – Not Converted | Closure reason recorded | Sales Manager |
| Qualified | Converted | Required downstream lead record created and linked | Authorized Agent / Sales Manager |
| On Hold | In Progress | Hold condition resolved | Assigned Agent / Sales Manager |
| On Hold | Closed – Not Converted | Closure reason recorded | Sales Manager |

### 5.3 Business Controls

- A converted enquiry must retain its relationship to the downstream lead.
- Duplicate enquiries should not be silently deleted.
- Closed enquiries should not be reopened through ordinary editing.
- Reopening requires an authorized action and reason.
- A qualified enquiry must satisfy the approved qualification criteria.

## 6. Lead Lifecycle

### 6.1 Proposed Status Catalogue

| Status ID | Status | Description |
|---|---|---|
| LEAD-STS-001 | New | Lead has been created |
| LEAD-STS-002 | Assigned | Lead has been assigned |
| LEAD-STS-003 | Contact Attempted | Initial contact attempt recorded |
| LEAD-STS-004 | Contacted | Customer has been contacted |
| LEAD-STS-005 | Qualified | Lead meets qualification criteria |
| LEAD-STS-006 | Converted to Opportunity | Lead has progressed to an opportunity |
| LEAD-STS-007 | Nurturing | Lead requires continued engagement |
| LEAD-STS-008 | Disqualified | Lead does not meet qualification conditions |
| LEAD-STS-009 | Closed | Lead handling has ended |

### 6.2 Proposed Transition Matrix

| Current Status | Next Status | Preconditions | Authorized Role |
|---|---|---|---|
| New | Assigned | Valid assignment exists | Sales Manager / authorized Coordinator |
| Assigned | Contact Attempted | Contact activity recorded | Assigned Agent |
| Contact Attempted | Contacted | Contact outcome recorded | Assigned Agent |
| Contacted | Qualified | Qualification criteria satisfied | Assigned Agent / Sales Manager |
| Contacted | Nurturing | Future engagement required | Assigned Agent |
| Contacted | Disqualified | Disqualification reason recorded | Sales Manager / authorized Agent |
| Qualified | Converted to Opportunity | Opportunity created and linked | Sales Manager / authorized Agent |
| Qualified | Nurturing | Additional engagement required | Assigned Agent |
| Nurturing | Contact Attempted | New contact attempt recorded | Assigned Agent |
| Nurturing | Disqualified | Disqualification reason recorded | Sales Manager |
| Disqualified | Closed | Closure conditions satisfied | Sales Manager |

### 6.3 Business Controls

- Lead qualification must use documented criteria.
- Conversion to opportunity must preserve the source lead relationship.
- A lead must not be marked converted without a valid downstream opportunity.
- Disqualification requires a reason.
- Lead history must preserve important status changes.

## 7. Opportunity Lifecycle

### 7.1 Proposed Status Catalogue

| Status ID | Status | Description |
|---|---|---|
| OPP-STS-001 | Open | Opportunity is active |
| OPP-STS-002 | Property Identification | Suitable properties are being identified |
| OPP-STS-003 | Property Shortlisted | One or more properties have been shortlisted |
| OPP-STS-004 | Site Visit Planned | Site visit activity has been planned |
| OPP-STS-005 | Site Visit Completed | Relevant site visit has been completed |
| OPP-STS-006 | Negotiation | Negotiation activity has started |
| OPP-STS-007 | Offer Accepted | An offer has been accepted |
| OPP-STS-008 | Converted to Transaction | Transaction has been created and linked |
| OPP-STS-009 | On Hold | Opportunity is temporarily paused |
| OPP-STS-010 | Lost | Opportunity has ended without success |
| OPP-STS-011 | Closed | Opportunity has been closed |

### 7.2 Proposed Transition Matrix

| Current Status | Next Status | Preconditions | Authorized Role |
|---|---|---|---|
| Open | Property Identification | Search activity begins | Assigned Agent |
| Property Identification | Property Shortlisted | At least one property shortlisted | Assigned Agent |
| Property Shortlisted | Site Visit Planned | Valid visit scheduled | Assigned Agent / Coordinator |
| Site Visit Planned | Site Visit Completed | Visit completed and outcome recorded | Assigned Agent / Coordinator |
| Site Visit Completed | Negotiation | Negotiation initiated | Sales Manager / authorized Agent |
| Negotiation | Offer Accepted | Offer acceptance recorded and validated | Authorized Sales Manager |
| Negotiation | Property Shortlisted | Further property search required | Assigned Agent |
| Any active status | On Hold | Valid reason recorded | Sales Manager |
| On Hold | Open | Hold condition resolved | Sales Manager |
| On Hold | Lost | Loss reason recorded | Sales Manager |
| Offer Accepted | Converted to Transaction | Eligible accepted offer linked to a transaction | Authorized Sales Manager |
| Any eligible active status | Lost | Loss reason recorded | Sales Manager |
| Converted to Transaction | Closed | Closure conditions satisfied | Sales Manager |

### 7.3 Business Controls

- Opportunity stages must reflect actual workflow progress.
- Site visit completion must not automatically imply negotiation.
- Offer acceptance must be supported by an accepted offer record.
- Transaction creation must preserve opportunity and offer references.
- Lost opportunities require a documented reason.
- An opportunity linked to a transaction must not be independently closed in a way that conflicts with the transaction lifecycle.

## 8. Property Lifecycle

### 8.1 Proposed Status Catalogue

| Status ID | Status | Description |
|---|---|---|
| PROP-STS-001 | Draft | Property record is being created |
| PROP-STS-002 | Pending Review | Record requires review |
| PROP-STS-003 | Active | Property is available for operational consideration |
| PROP-STS-004 | On Hold | Property is temporarily unavailable |
| PROP-STS-005 | Under Offer | Property is associated with an active accepted or progressing offer, subject to business definition |
| PROP-STS-006 | Closed / Transacted | Relevant transaction has been completed |
| PROP-STS-007 | Withdrawn | Property is withdrawn from active consideration |
| PROP-STS-008 | Archived | Property is retained for historical reference |

### 8.2 Proposed Transition Matrix

| Current Status | Next Status | Preconditions | Authorized Role |
|---|---|---|---|
| Draft | Pending Review | Required property information captured | Property Data Coordinator / Sales Manager |
| Pending Review | Active | Required review conditions satisfied | Authorized Sales Manager |
| Pending Review | Draft | Corrections required | Authorized Coordinator |
| Active | On Hold | Valid reason recorded | Sales Manager |
| Active | Under Offer | Applicable offer condition satisfied | Sales Manager |
| Active | Withdrawn | Withdrawal reason recorded | Sales Manager / authorized Coordinator |
| On Hold | Active | Hold condition resolved | Sales Manager |
| Under Offer | Active | Offer no longer applies and property is available | Sales Manager |
| Under Offer | Closed / Transacted | Relevant transaction closure confirmed | Authorized Sales Manager |
| Active | Archived | Archival conditions satisfied | Authorized Sales Manager |
| Withdrawn | Archived | Retention and archival conditions satisfied | Authorized Sales Manager |

### 8.3 Business Controls

- Property availability must be distinct from transaction status.
- Shortlisting a property must not automatically reserve it.
- Offer acceptance and property closure are separate business events.
- Property withdrawal must retain historical information.
- The platform does not certify property ownership, title or legal status.

## 9. Agent Assignment Lifecycle

### 9.1 Proposed Status Catalogue

| Status ID | Status | Description |
|---|---|---|
| ASN-STS-001 | Pending | Assignment is awaiting confirmation or activation |
| ASN-STS-002 | Active | Assignment is active |
| ASN-STS-003 | Reassigned | Responsibility has been transferred |
| ASN-STS-004 | Completed | Assignment work has been completed |
| ASN-STS-005 | Cancelled | Assignment has been cancelled |

### 9.2 Proposed Transition Matrix

| Current Status | Next Status | Preconditions | Authorized Role |
|---|---|---|---|
| Pending | Active | Assigned user and assignment details confirmed | Sales Manager / authorized Coordinator |
| Pending | Cancelled | Cancellation reason recorded | Sales Manager |
| Active | Reassigned | Replacement agent and reason recorded | Sales Manager |
| Active | Completed | Assignment completion conditions satisfied | Sales Manager / authorized Coordinator |
| Active | Cancelled | Cancellation reason recorded | Sales Manager |
| Reassigned | Active | New assignment activated | Sales Manager / authorized Coordinator |

### 9.3 Business Controls

- Assignment changes must preserve previous assignment history.
- An agent must not independently transfer an assignment.
- Reassignment must identify the new responsible user.
- Assignment status and the status of the underlying business record must remain distinct.

## 10. Follow-up Activity Lifecycle

### 10.1 Proposed Status Catalogue

| Status ID | Status | Description |
|---|---|---|
| FUP-STS-001 | Scheduled | Activity has been planned |
| FUP-STS-002 | In Progress | Activity handling has started |
| FUP-STS-003 | Completed | Activity has been completed |
| FUP-STS-004 | Rescheduled | Activity date or time has changed |
| FUP-STS-005 | Overdue | Activity has passed its due time without completion |
| FUP-STS-006 | Cancelled | Activity has been cancelled |

### 10.2 Proposed Transition Matrix

| Current Status | Next Status | Preconditions | Authorized Role |
|---|---|---|---|
| Scheduled | In Progress | Activity begins | Assigned User |
| Scheduled | Rescheduled | New date or time recorded | Assigned User / authorized Coordinator |
| Scheduled | Cancelled | Cancellation reason recorded | Assigned User / Sales Manager |
| Scheduled | Overdue | Due time passed and completion not recorded | System-derived |
| In Progress | Completed | Completion outcome recorded | Assigned User |
| In Progress | Rescheduled | New schedule recorded | Assigned User |
| In Progress | Cancelled | Cancellation reason recorded | Assigned User / Sales Manager |
| Overdue | Completed | Completion outcome recorded | Assigned User |
| Overdue | Rescheduled | New schedule recorded | Assigned User / authorized Coordinator |
| Overdue | Cancelled | Cancellation reason recorded | Sales Manager |

### 10.3 Business Controls

- Overdue should preferably be derived from due date and completion status rather than treated as an unrestricted manual status.
- Completion requires an outcome or appropriate activity note.
- Rescheduling must preserve the original schedule history.
- Cancelled activities must retain a reason.

## 11. Site Visit Lifecycle

### 11.1 Proposed Status Catalogue

| Status ID | Status | Description |
|---|---|---|
| SV-STS-001 | Scheduled | Site visit is scheduled |
| SV-STS-002 | Confirmed | Visit arrangements have been confirmed |
| SV-STS-003 | Rescheduled | Visit date or time has changed |
| SV-STS-004 | In Progress | Visit is taking place |
| SV-STS-005 | Completed | Visit has been completed |
| SV-STS-006 | Cancelled | Visit has been cancelled |
| SV-STS-007 | No Show | Expected participant did not attend |

### 11.2 Proposed Transition Matrix

| Current Status | Next Status | Preconditions | Authorized Role |
|---|---|---|---|
| Scheduled | Confirmed | Required arrangements confirmed | Assigned Agent / Coordinator |
| Scheduled | Rescheduled | New schedule recorded | Assigned Agent / Coordinator |
| Scheduled | Cancelled | Cancellation reason recorded | Authorized Agent / Coordinator |
| Confirmed | In Progress | Visit begins | Assigned Agent |
| Confirmed | Rescheduled | Updated schedule recorded | Assigned Agent / Coordinator |
| Confirmed | Cancelled | Cancellation reason recorded | Authorized Agent / Coordinator |
| Confirmed | No Show | Attendance outcome recorded | Assigned Agent / Coordinator |
| In Progress | Completed | Visit outcome recorded | Assigned Agent |
| In Progress | Cancelled | Exceptional cancellation reason recorded | Sales Manager |
| Rescheduled | Confirmed | New arrangements confirmed | Assigned Agent / Coordinator |
| Rescheduled | Cancelled | Cancellation reason recorded | Authorized Agent / Coordinator |

### 11.3 Business Controls

- Site visit completion requires an appropriate outcome.
- No-show status must be supported by attendance information.
- Rescheduling must preserve the previous schedule.
- Participant changes should be traceable.
- A completed visit should not be reopened through ordinary editing.

## 12. Negotiation Lifecycle

### 12.1 Proposed Status Catalogue

| Status ID | Status | Description |
|---|---|---|
| NEG-STS-001 | Initiated | Negotiation record created |
| NEG-STS-002 | In Progress | Negotiation is active |
| NEG-STS-003 | Offer Submitted | Offer has been submitted |
| NEG-STS-004 | Counteroffer Received | A counteroffer has been recorded |
| NEG-STS-005 | Offer Accepted | Offer has been accepted |
| NEG-STS-006 | Offer Rejected | Offer has been rejected |
| NEG-STS-007 | On Hold | Negotiation temporarily paused |
| NEG-STS-008 | Failed | Negotiation ended without agreement |
| NEG-STS-009 | Converted to Transaction | Eligible accepted offer has progressed to transaction |

### 12.2 Proposed Transition Matrix

| Current Status | Next Status | Preconditions | Authorized Role |
|---|---|---|---|
| Initiated | In Progress | Negotiation activity begins | Sales Manager / authorized Agent |
| In Progress | Offer Submitted | Valid offer record created | Authorized Agent / Sales Manager |
| Offer Submitted | Counteroffer Received | Counteroffer recorded | Authorized Agent / Sales Manager |
| Offer Submitted | Offer Accepted | Acceptance recorded against the relevant offer | Authorized Sales Manager |
| Offer Submitted | Offer Rejected | Rejection outcome recorded | Authorized Sales Manager |
| Counteroffer Received | Offer Submitted | Revised offer submitted | Authorized Agent / Sales Manager |
| Counteroffer Received | Offer Accepted | Relevant offer accepted | Authorized Sales Manager |
| Counteroffer Received | Offer Rejected | Relevant offer rejected | Authorized Sales Manager |
| In Progress | On Hold | Valid reason recorded | Sales Manager |
| On Hold | In Progress | Hold condition resolved | Sales Manager |
| In Progress | Failed | Failure reason recorded | Sales Manager |
| Offer Accepted | Converted to Transaction | Eligible transaction created and linked | Authorized Sales Manager |

### 12.3 Business Controls

- Every offer and counteroffer must remain individually traceable.
- Acceptance must refer to a specific offer.
- Rejection must not erase previous offers.
- Offer acceptance does not represent legal completion.
- A negotiation should not be converted to a transaction without satisfying transaction creation conditions.

## 13. Transaction Lifecycle

### 13.1 Proposed Status Catalogue

| Status ID | Status | Description |
|---|---|---|
| TRN-STS-001 | Initiated | Transaction record has been created |
| TRN-STS-002 | In Progress | Transaction activities are ongoing |
| TRN-STS-003 | Pending Documentation | Required documentation activity remains outstanding |
| TRN-STS-004 | Pending Milestones | Defined milestones remain incomplete |
| TRN-STS-005 | Blocked | A material blocker prevents progress |
| TRN-STS-006 | Ready for Closure Review | Required completion conditions appear satisfied |
| TRN-STS-007 | Completed | Transaction has been recorded as completed |
| TRN-STS-008 | Cancelled | Transaction has been cancelled |
| TRN-STS-009 | On Hold | Transaction temporarily paused |

### 13.2 Proposed Transition Matrix

| Current Status | Next Status | Preconditions | Authorized Role |
|---|---|---|---|
| Initiated | In Progress | Transaction details confirmed | Sales Manager / authorized Coordinator |
| Initiated | Pending Documentation | Required information outstanding | Authorized Coordinator |
| In Progress | Pending Documentation | Documentation activity remains outstanding | Authorized Coordinator |
| In Progress | Pending Milestones | Defined milestones remain outstanding | Authorized Coordinator |
| In Progress | Blocked | Material blocker recorded | Sales Manager |
| Pending Documentation | In Progress | Required documentation activity updated | Authorized Coordinator |
| Pending Milestones | In Progress | Outstanding milestones resolved or progressed | Authorized Coordinator |
| Blocked | In Progress | Blocker resolved or accepted resolution recorded | Sales Manager |
| In Progress | Ready for Closure Review | Completion criteria appear satisfied | Sales Manager |
| Ready for Closure Review | Completed | Authorized closure review completed | Authorized Sales Manager |
| Any eligible active status | On Hold | Hold reason recorded | Sales Manager |
| On Hold | In Progress | Hold condition resolved | Sales Manager |
| Any eligible active status | Cancelled | Cancellation reason and authorization recorded | Authorized Sales Manager |

### 13.3 Business Controls

- Transaction creation must follow the accepted-offer workflow.
- Milestone completion must be tracked independently.
- Blockers must have defined ownership and resolution information.
- Completion must satisfy approved closure conditions.
- The application tracks operational transaction progress; it does not perform legal conveyancing, payment settlement or title verification.
- A completed transaction must not be silently reopened or deleted.
- Cancellation requires an authorized action and reason.

## 14. Property Match and Shortlist Lifecycle

### 14.1 Property Match

| Status | Description |
|---|---|
| Generated | Matching result has been generated |
| Reviewed | Result has been reviewed |
| Selected | Result has been selected for further consideration |
| Not Selected | Result was not selected |
| Expired | Result is no longer considered current |

### 14.2 Property Shortlist

| Status | Description |
|---|---|
| Active | Property remains on the shortlist |
| Removed | Property has been removed |
| Archived | Shortlist entry retained for historical reference |

### 14.3 Business Controls

- Matching results must use defined search criteria.
- Selecting a matching property does not reserve it.
- Removing a shortlist entry must not delete the underlying property.
- Matching and shortlist history should be retained where required.

## 15. User Account Lifecycle

### 15.1 Proposed Status Catalogue

| Status | Description |
|---|---|
| Invited | User invitation or account setup initiated |
| Active | User account is enabled |
| Inactive | Account is disabled |
| Locked | Account is temporarily restricted |
| Deactivated | Account access has been revoked |

### 15.2 Proposed Transition Matrix

| Current Status | Next Status | Preconditions | Authorized Role |
|---|---|---|---|
| Invited | Active | Required account setup completed | System Administrator / approved activation process |
| Invited | Deactivated | Invitation cancelled or expired | System Administrator |
| Active | Locked | Approved security condition occurs | Approved security process / System Administrator |
| Locked | Active | Lock condition resolved | Approved security process / System Administrator |
| Active | Inactive | Authorized account suspension | System Administrator |
| Inactive | Active | Reinstatement authorized | System Administrator |
| Active | Deactivated | Authorized account deactivation | System Administrator |
| Inactive | Deactivated | Deactivation confirmed | System Administrator |

### 15.3 Business Controls

- Deactivation must not automatically delete business records created by the user.
- User-role assignments must be reviewed when access is revoked.
- Administrative status changes should be audited.
- Account lockout and authentication rules require technical security validation.

## 16. Consolidated Workflow Dependency Map

```mermaid
flowchart TD
    A[Enquiry Created] --> B[Enquiry Assigned]
    B --> C[Enquiry In Progress]
    C --> D[Enquiry Qualified]
    D --> E[Lead Created or Linked]
    E --> F[Lead Qualified]
    F --> G[Opportunity Created]
    G --> H[Property Search and Matching]
    H --> I[Property Shortlisted]
    I --> J[Site Visit Scheduled]
    J --> K[Site Visit Completed]
    K --> L[Negotiation Initiated]
    L --> M[Offer Submitted]
    M --> N{Offer Accepted?}
    N -->|No| O[Further Negotiation or Closure]
    O --> M
    N -->|Yes| P[Transaction Created]
    P --> Q[Milestones and Blockers Managed]
    Q --> R[Closure Review]
    R --> S[Transaction Completed]
```

The diagram represents the proposed primary business journey. Alternative paths, cancellations, holds, unsuccessful outcomes and exceptional scenarios are governed by the individual transition matrices.

## 17. Common Transition Controls

The following controls should apply across relevant entities:

| Control ID | Control | Expected Behaviour |
|---|---|---|
| WFC-001 | Valid Current Status | Transition must start from a recognized current status |
| WFC-002 | Valid Target Status | Target status must be permitted |
| WFC-003 | Role Authorization | User must have the required transition permission |
| WFC-004 | Record-Level Authorization | User must be authorized for the specific record |
| WFC-005 | Business Preconditions | Required conditions must be satisfied |
| WFC-006 | Reason Capture | Mandatory reasons must be recorded for specified transitions |
| WFC-007 | Historical Tracking | Important transitions must be recorded |
| WFC-008 | Duplicate Prevention | Repeated or conflicting transitions must be controlled |
| WFC-009 | Concurrency Control | Conflicting updates must not silently overwrite one another |
| WFC-010 | Error Feedback | Invalid transitions must produce clear feedback |
| WFC-011 | Derived Status Handling | System-derived statuses must not be freely edited |
| WFC-012 | Terminal Status Protection | Terminal records must follow controlled reopening procedures |

## 18. UI and Backend Responsibilities

| Area | UI Responsibility | Backend Responsibility |
|---|---|---|
| Status display | Show current status clearly | Return authoritative status |
| Available actions | Display permitted actions | Validate requested transition |
| Preconditions | Guide users on missing information | Enforce all required conditions |
| Reasons | Capture required reason text | Validate and persist reason |
| History | Display permitted transition history | Record transition event |
| Authorization | Hide unavailable actions | Enforce role and record-level access |
| Derived status | Indicate system-calculated status | Calculate and maintain authoritative value |
| Errors | Display clear feedback | Return controlled error response |

The UI must never be treated as the sole enforcement layer for workflow rules.

## 19. Status History Requirements

For important transitions, the proposed status history should capture:

| Data Element | Description |
|---|---|
| History ID | Unique history record identifier |
| Entity Type | Type of business record |
| Entity Reference | Identifier of the affected record |
| Previous Status | Status before transition |
| New Status | Status after transition |
| Changed By | User or system actor |
| Changed At | Date and time of transition |
| Change Reason | Reason where applicable |
| Source Action | UI, approved backend process or system-generated event |

The exact persistence design must be reconciled with the current AuditEvent and entity-history model.

## 20. Open Decisions and Reconciliation Register

| Issue ID | Area | Open Decision | Required Action | Status |
|---|---|---|---|---|
| WFM-ISS-001 | Enquiry | Final enquiry status values | Reconcile with business rules | Open |
| WFM-ISS-002 | Lead | Qualification and nurturing criteria | Define measurable conditions | Open |
| WFM-ISS-003 | Opportunity | Whether all proposed stages are necessary | Validate with business workflow | Open |
| WFM-ISS-004 | Property | Exact meaning of Under Offer | Align with offer and property availability rules | Open |
| WFM-ISS-005 | Assignment | Whether reassignment creates a new record or updates an existing one | Reconcile data model and history | Open |
| WFM-ISS-006 | Follow-up | Whether Overdue is stored or derived | Confirm technical approach | Open |
| WFM-ISS-007 | Site Visit | Whether confirmation is mandatory | Validate scheduling workflow | Open |
| WFM-ISS-008 | Negotiation | Whether acceptance belongs to Offer, Negotiation or both | Define authoritative status ownership | Open |
| WFM-ISS-009 | Transaction | Exact closure conditions | Validate business and operational requirements | Open |
| WFM-ISS-010 | User Account | Account status and authentication lockout relationship | Validate security design | Open |
| WFM-ISS-011 | Status History | Dedicated history tables versus audit events | Reconcile data architecture | Open |
| WFM-ISS-012 | Reopening | Which terminal statuses may be reopened | Define authorization and reason requirements | Open |
| WFM-ISS-013 | Status Catalogue | Align all proposed values with BRL-001 to BRL-166 | Perform business rule reconciliation | Open |
| WFM-ISS-014 | Physical Schema | Confirm status fields, constraints and reference values | Review PC-SD-006 and PC-SD-008 | Open |

## 21. Acceptance Criteria

| AC ID | Acceptance Criterion |
|---|---|
| AC-WF-001 | Each status-controlled entity has a documented status catalogue. |
| AC-WF-002 | Valid transitions are explicitly defined. |
| AC-WF-003 | Each protected transition has authorization requirements. |
| AC-WF-004 | Required business preconditions are documented. |
| AC-WF-005 | Invalid transitions are rejected by the backend. |
| AC-WF-006 | Required transition reasons are captured. |
| AC-WF-007 | Important status changes are traceable. |
| AC-WF-008 | Related entity lifecycles remain logically independent. |
| AC-WF-009 | Terminal statuses cannot be changed through ordinary editing. |
| AC-WF-010 | Derived statuses are calculated using documented rules. |
| AC-WF-011 | UI actions are aligned with permitted transitions. |
| AC-WF-012 | Status definitions are reconciled with business rules and database design. |

## 22. Conclusion

This document establishes the proposed workflow status and transition model for PropConnect.

It covers enquiry, lead, opportunity, property, assignment, follow-up, site visit, negotiation, transaction, matching, shortlist and user-account lifecycles.

It also defines transition controls, authorization expectations, history requirements and cross-process dependencies.

The status catalogues and transitions remain subject to business validation and technical reconciliation. They should not be treated as a formally approved workflow baseline.

The next activity is to consolidate the design decisions and unresolved dependencies across the UI/UX specifications, data mapping, role permissions and workflow transition model before proceeding to wireframes and prototypes.

---

**End of Document**
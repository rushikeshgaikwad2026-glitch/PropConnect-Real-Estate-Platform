

# User Stories Catalogue

## PropConnect – Real Estate Consultancy Operations Management Platform

---

## 1. Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-RA-006 |
| Document Name | User Stories Catalogue |
| Project Name | PropConnect |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 16 January 2027 |
| Last Updated | 16 January 2027 |
| Document Status | Draft – For Analysis and Validation |
| Review Status | Pending Review |
| Approval Status | Pending Business Validation |
| Classification | Project Documentation |

### 1.1 Version History

| Version | Date | Author | Description |
|---|---|---|---|
| 1.0 | 16 January 2027 | Rushikesh Gaikwad | Initial consolidated user stories catalogue. |

---

## 2. Purpose

This document defines the Agile user stories for the PropConnect platform.

User stories describe business needs from the perspective of the users who interact with the platform.

They translate business requirements into manageable units of business value that can be:

- Refined into a product backlog.
- Prioritized for implementation.
- Discussed during sprint planning.
- Validated through acceptance criteria.
- Converted into development and testing tasks.
- Traced to business requirements and business rules.

The catalogue provides a structured starting point for Agile backlog management.

## 3. Scope

The user stories cover the following business capabilities:

1. Authentication and access management.
2. Dashboard and operational overview.
3. Property management.
4. Property owner management.
5. Customer management.
6. Enquiry management.
7. Lead and opportunity management.
8. Agent assignment and coordination.
9. Follow-up management.
10. Property search and matching.
11. Site visit management.
12. Negotiation management.
13. Transaction management.
14. Reports and analytics.
15. Administrative configuration.

The initial release focuses on internal users supporting residential property sales and rentals.

Direct self-service access for property owners, buyers and tenants is not included in the initial release scope.

---

## 4. User Story Standards

### 4.1 User Story Format

Each user story follows this structure:

**As a** [user or role],

**I want** [capability or action],

**So that** [business value or benefit].

### 4.2 User Story Identification

Each story has a unique identifier using the prefix `US-`.

Examples:

- US-001
- US-002
- US-003

### 4.3 Acceptance Criteria

Acceptance criteria define the conditions that must be satisfied for a story to be accepted.

They use clear, observable outcomes and, where appropriate, Given–When–Then statements.

### 4.4 Priority

| Priority | Meaning |
|---|---|
| Must Have | Essential for the initial usable release. |
| Should Have | Important but may follow core capabilities. |
| Could Have | Desirable enhancement. |
| Won't Have – Initial Release | Explicitly excluded from the initial release. |

### 4.5 Story Status

| Status | Meaning |
|---|---|
| Draft | Initially documented. |
| Ready for Refinement | Sufficiently understood for backlog discussion. |
| Ready for Development | Refined and accepted into a development-ready backlog. |
| In Progress | Being implemented. |
| In Testing | Under verification. |
| Done | Meets agreed Definition of Done and acceptance criteria. |
| Deferred | Postponed to a later release. |

All stories in this document are initially Draft.

---

# 5. User Roles

The following proposed user roles are used throughout the catalogue.

| Role ID | User Role | Description |
|---|---|---|
| ROLE-001 | Business Owner / Sponsor | Oversees business performance and strategic decisions. |
| ROLE-002 | Sales Manager | Oversees sales and rental operations, assignments and performance. |
| ROLE-003 | Real Estate Agent | Handles customers, enquiries, property discovery and follow-ups. |
| ROLE-004 | Operations Coordinator | Coordinates operational activities and transaction progress. |
| ROLE-005 | System Administrator | Manages user accounts, roles and system configuration. |
| ROLE-006 | Business Analyst | Supports requirement analysis and process validation. |
| ROLE-007 | Internal Management User | Views authorized dashboards and management reports. |

These roles are proposed for the application design and require final business validation.

---

# 6. Epic Catalogue

The user stories are grouped into business epics.

| Epic ID | Epic Name | Description |
|---|---|---|
| EP-001 | Authentication and Access Management | Secure access and user authorization. |
| EP-002 | Dashboard and Overview | Operational summaries and work visibility. |
| EP-003 | Property Management | Property inventory creation and maintenance. |
| EP-004 | Property Owner Management | Owner profiles and owner-property relationships. |
| EP-005 | Customer Management | Centralized customer information. |
| EP-006 | Enquiry Management | Capture and manage incoming customer enquiries. |
| EP-007 | Lead and Opportunity Management | Qualification and potential transaction tracking. |
| EP-008 | Agent Assignment and Coordination | Assignment ownership and workload visibility. |
| EP-009 | Follow-up Management | Scheduled activities, reminders and outcomes. |
| EP-010 | Property Search and Matching | Identify suitable properties for customer requirements. |
| EP-011 | Site Visit Management | Coordinate and track property visits. |
| EP-012 | Negotiation Management | Record offers, counteroffers and commercial decisions. |
| EP-013 | Transaction Management | Track transaction milestones and outcomes. |
| EP-014 | Reports and Analytics | Operational and management reporting. |
| EP-015 | Administrative Configuration | Govern business settings and reference data. |

---

# 7. Epic EP-001 – Authentication and Access Management

**Epic Objective:** Ensure that authorized internal users can access the platform securely according to their assigned permissions.

### US-001 – User Login

**As a** registered internal user,

**I want** to log in using my authorized credentials,

**So that** I can securely access the PropConnect platform.

**Priority:** Must Have

**Acceptance Criteria:**

1. Given an active user account, when valid credentials are submitted, then access is granted.
2. Given invalid credentials, when a login attempt is made, then access is denied.
3. Given an inactive account, when login is attempted, then access is denied.
4. Successful authentication must establish an authenticated user session.
5. The system must not expose sensitive authentication information in error messages.

**Traceability:** BR-001, BR-002, BR-006, BRL-001, BRL-002, BRL-006.

### US-002 – Role-Based Access

**As a** system administrator,

**I want** to assign authorized roles to internal users,

**So that** users receive access appropriate to their responsibilities.

**Priority:** Must Have

**Acceptance Criteria:**

1. An authorized administrator can assign an available role to a user.
2. A user must have an assigned role before accessing protected business functionality.
3. Users must only access functionality permitted by their assigned role.
4. Unauthorized access attempts must be denied.
5. Role changes must preserve an audit history.

**Traceability:** BR-001, BR-002, BR-003, BR-008, BRL-002, BRL-003, BRL-008.

### US-003 – User Account Administration

**As a** system administrator,

**I want** to create, update, deactivate and manage internal user accounts,

**So that** platform access remains aligned with current business responsibilities.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized administrators can create an internal user account.
2. Each account must have a unique user identity.
3. Administrators can update permitted user information.
4. Administrators can deactivate an account.
5. Deactivated users cannot authenticate.
6. Existing business records associated with a deactivated user remain preserved.

**Traceability:** BRL-001, BRL-005, BRL-006, BRL-007, BRL-011.

### US-004 – Record-Level Access Control

**As a** business manager,

**I want** business records to be visible according to authorized access rules,

**So that** confidential business information is protected.

**Priority:** Must Have

**Acceptance Criteria:**

1. Users can access records permitted by their assigned access rights.
2. Restricted records must not be exposed through unauthorized navigation or search.
3. Record-level permissions must be applied consistently to relevant business modules.
4. Administrative privileges must not automatically bypass all business record restrictions.

**Traceability:** BRL-003, BRL-010, BRL-045, BRL-150, BRL-163.

---

# 8. Epic EP-002 – Dashboard and Overview

**Epic Objective:** Provide users with a useful overview of operational activity and pending work.

### US-005 – Role-Based Dashboard

**As a** business user,

**I want** to view a dashboard relevant to my role,

**So that** I can understand important operational information without navigating through every module.

**Priority:** Must Have

**Acceptance Criteria:**

1. The dashboard displays information relevant to the authenticated user's role.
2. Dashboard information respects user access permissions.
3. The dashboard presents available operational summaries.
4. Missing or unavailable information must not be presented as a confirmed business result.

**Traceability:** OBJ-008, BRL-150, BRL-151, BRL-156.

### US-006 – Pending Activities Overview

**As a** real estate agent,

**I want** to view my pending and overdue follow-up activities,

**So that** I can prioritize my work and avoid missing scheduled customer interactions.

**Priority:** Must Have

**Acceptance Criteria:**

1. The dashboard displays pending activities assigned to the authenticated agent.
2. Overdue activities are distinguishable from upcoming activities.
3. Users can navigate to the relevant activity.
4. Activity status reflects the latest recorded information.

**Traceability:** OBJ-004, OBJ-005, BRL-089, BRL-091, BRL-096.

### US-007 – Management Overview

**As a** sales manager,

**I want** to view a summary of enquiries, leads, opportunities, property inventory and transaction progress,

**So that** I can monitor business operations and identify areas requiring attention.

**Priority:** Must Have

**Acceptance Criteria:**

1. The dashboard displays authorized operational summaries.
2. Information can be filtered by applicable reporting dimensions.
3. The displayed reporting period is identifiable.
4. The dashboard distinguishes recorded actuals from estimates or forecasts.

**Traceability:** OBJ-008, BRL-147, BRL-149, BRL-152.

---

# 9. Epic EP-003 – Property Management

**Epic Objective:** Maintain centralized and reliable property inventory information.

### US-008 – Create Property Record

**As a** real estate agent,

**I want** to create a property record,

**So that** property information can be centrally maintained and used in business activities.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can create a property record.
2. The system generates a unique property identifier.
3. Mandatory property information is validated.
4. Property type and transaction purpose can be recorded.
5. The property record is associated with an owner or an explicitly recorded ownership-information exception.
6. The new record receives an appropriate initial status.

**Traceability:** OBJ-001, BR-013 to BR-017, BRL-013 to BRL-017.

### US-009 – Update Property Information

**As a** real estate agent,

**I want** to update property details,

**So that** property information remains accurate and useful for customer interactions.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can update permitted property attributes.
2. Mandatory fields are validated.
3. Material changes are recorded in the property history.
4. The update does not create a new property record unnecessarily.
5. The latest property information is visible to authorized users.

**Traceability:** OBJ-001, BRL-020, BRL-022.

### US-010 – Manage Property Availability

**As a** real estate agent,

**I want** to update the availability status of a property,

**So that** customers are not presented with properties that are no longer available.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can update property availability.
2. The system supports approved property availability statuses.
3. Unavailable or withdrawn properties are excluded from eligible current recommendations.
4. Changes to availability preserve history.
5. Availability can be reviewed before a property is shared with a customer.

**Traceability:** OBJ-001, OBJ-007, BRL-018, BRL-019, BRL-023, BRL-103, BRL-104.

### US-011 – Search Property Inventory

**As a** real estate agent,

**I want** to search property inventory using relevant filters,

**So that** I can quickly identify properties matching a customer's requirement.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can search properties using supported search criteria.
2. Search results display relevant property information.
3. Users can filter by applicable property attributes and business availability.
4. Restricted records are not exposed.
5. Users can open an authorized property record from search results.

**Traceability:** OBJ-001, OBJ-009, BRL-018, BRL-103, BRL-150.

---

# 10. Epic EP-004 – Property Owner Management

**Epic Objective:** Maintain owner profiles and their relationships with property records.

### US-012 – Create Owner Profile

**As a** real estate agent,

**I want** to create a property owner profile,

**So that** owner information can be maintained separately from property information.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can create an owner profile.
2. Each owner profile receives a unique identifier.
3. Mandatory owner information is validated.
4. The owner profile remains separate from property records.
5. Relevant contact and communication details can be recorded.

**Traceability:** OBJ-001, BRL-027, BRL-028, BRL-033.

### US-013 – Associate Owner with Property

**As a** real estate agent,

**I want** to associate an owner with one or more properties,

**So that** ownership-related business information can be maintained consistently.

**Priority:** Must Have

**Acceptance Criteria:**

1. An owner can be associated with multiple properties.
2. A property can be associated with multiple owners or representatives where applicable.
3. The relationship type can be recorded.
4. Changes to owner-property relationships preserve relevant history.
5. The relationship record does not represent legal title verification.

**Traceability:** OBJ-001, BRL-029, BRL-030, BRL-031, BRL-036.

### US-014 – Maintain Owner Authorization Information

**As a** real estate agent,

**I want** to record relevant representative and authorization information,

**So that** the consultancy can identify who is authorized to communicate or act in relation to a property.

**Priority:** Should Have

**Acceptance Criteria:**

1. Authorized users can record representative details.
2. The representative's relationship with the owner or property is identifiable.
3. Available supporting references can be recorded.
4. Missing authorization information can be identified for follow-up.
5. The system does not represent captured information as a legal ownership certification.

**Traceability:** OBJ-001, BRL-031, BRL-032, BRL-036.

---

# 11. Epic EP-005 – Customer Management

**Epic Objective:** Maintain centralized customer profiles and business interaction relationships.

### US-015 – Create Customer Profile

**As a** real estate agent,

**I want** to create a customer profile,

**So that** customer information can be reused across enquiries and business activities.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can create customer profiles.
2. Each customer profile receives a unique identifier.
3. Mandatory customer information is validated.
4. Potential duplicate records can be identified for review.
5. The customer profile can be associated with multiple business interactions.

**Traceability:** OBJ-002, BRL-037, BRL-040, BRL-041, BRL-042.

### US-016 – Update Customer Information

**As a** real estate agent,

**I want** to update customer contact information and preferences,

**So that** customer information remains current.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can update permitted customer information.
2. Contact details are validated according to applicable rules.
3. Communication preferences can be recorded.
4. Material changes preserve relevant history.
5. Customer information is accessible only to authorized users.

**Traceability:** OBJ-002, BRL-040, BRL-044, BRL-045, BRL-046.

### US-017 – View Customer Interaction History

**As a** real estate agent,

**I want** to view a customer's relevant enquiry, lead, follow-up and site visit history,

**So that** I can understand previous interactions before contacting the customer.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can view associated customer interactions.
2. Interactions are linked to the correct customer profile.
3. The history distinguishes different interaction types.
4. The displayed information respects access permissions.
5. Closed enquiries and opportunities remain traceable.

**Traceability:** OBJ-002, OBJ-004, OBJ-005, BRL-042, BRL-043, BRL-047.

---

# 12. Epic EP-006 – Enquiry Management

**Epic Objective:** Capture and manage incoming customer enquiries consistently.

### US-018 – Capture Enquiry

**As a** real estate agent,

**I want** to record a new customer enquiry,

**So that** every incoming business request can be tracked.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can create an enquiry.
2. Each enquiry receives a unique identifier.
3. The enquiry is associated with an existing or newly created customer profile.
4. Enquiry purpose and transaction type can be recorded.
5. Available source and channel information can be captured.
6. The enquiry receives an appropriate initial status.

**Traceability:** OBJ-003, BRL-048, BRL-049, BRL-050, BRL-051, BRL-054.

### US-019 – Assign Enquiry

**As a** sales manager,

**I want** to assign an enquiry to an eligible agent,

**So that** responsibility for responding to the customer is clear.

**Priority:** Must Have

**Acceptance Criteria:**

1. An authorized manager can assign an enquiry.
2. The assigned agent must be active and eligible.
3. The assigned agent is identifiable on the enquiry.
4. Reassignment preserves previous assignment history.
5. Unassigned enquiries remain visible to authorized managers.

**Traceability:** OBJ-003, OBJ-005, BRL-055, BRL-056, BRL-078, BRL-082, BRL-085.

### US-020 – Track Enquiry Status

**As a** real estate agent,

**I want** to update and track the status of an enquiry,

**So that** I can understand its current progress and next required action.

**Priority:** Must Have

**Acceptance Criteria:**

1. Enquiries have defined lifecycle statuses.
2. Authorized users can perform permitted status transitions.
3. Relevant status changes are recorded.
4. Enquiry closure requires an appropriate outcome or reason.
5. Closed enquiries remain available for authorized historical review.

**Traceability:** OBJ-003, BRL-054, BRL-059, BRL-060.

### US-021 – Qualify Enquiry

**As a** real estate agent,

**I want** to assess whether an enquiry meets the approved lead qualification criteria,

**So that** qualified prospective customers can progress into lead management.

**Priority:** Must Have

**Acceptance Criteria:**

1. The agent can record relevant qualification information.
2. Qualification conditions are evaluated according to approved business rules.
3. An enquiry that does not meet the conditions cannot be converted as a qualified lead.
4. The original enquiry history remains traceable after conversion.
5. The qualification outcome is recorded.

**Traceability:** OBJ-003, BRL-057, BRL-058, BRL-062, BRL-063.

---

# 13. Epic EP-007 – Lead and Opportunity Management

**Epic Objective:** Track qualified prospective customers and specific potential transactions.

### US-022 – Create Lead

**As a** real estate agent,

**I want** to create a lead from a qualified enquiry,

**So that** qualified customer engagements can be managed separately from incoming enquiries.

**Priority:** Must Have

**Acceptance Criteria:**

1. A lead can be created from an eligible enquiry.
2. Each lead receives a unique identifier.
3. The source enquiry remains linked to the lead.
4. The lead has an identifiable owner.
5. The lead receives an appropriate initial status.

**Traceability:** OBJ-003, BRL-062, BRL-063, BRL-064, BRL-065, BRL-067.

### US-023 – Manage Lead Status

**As a** real estate agent,

**I want** to update and track lead progression,

**So that** I can understand the current qualification and engagement stage.

**Priority:** Must Have

**Acceptance Criteria:**

1. The lead has a defined lifecycle status.
2. Only permitted status transitions are available.
3. Lead disqualification requires a reason.
4. Status changes preserve history.
5. Authorized managers can view lead progression.

**Traceability:** OBJ-003, BRL-067, BRL-068.

### US-024 – Create Opportunity

**As a** real estate agent,

**I want** to create a specific opportunity linked to a customer or lead,

**So that** each potential property purchase or rental transaction can be tracked independently.

**Priority:** Must Have

**Acceptance Criteria:**

1. An opportunity can be created for an eligible business engagement.
2. Each opportunity receives a unique identifier.
3. The opportunity is associated with a customer and relevant requirement.
4. A property can be associated when identified.
5. Multiple opportunities can exist for the same customer or lead.

**Traceability:** OBJ-003, BRL-069, BRL-070, BRL-071, BRL-072.

### US-025 – Track Opportunity Progression

**As a** sales manager,

**I want** to monitor opportunity stages and outcomes,

**So that** I can understand the potential transaction pipeline.

**Priority:** Must Have

**Acceptance Criteria:**

1. Opportunities have defined lifecycle stages.
2. Permitted transitions follow approved conditions.
3. Lost opportunities require a recorded reason.
4. Successful outcomes are not inferred solely from shortlisting or site visit completion.
5. Historical stage changes remain traceable.

**Traceability:** OBJ-003, OBJ-008, BRL-073, BRL-074, BRL-075.

---

# 14. Epic EP-008 – Agent Assignment and Coordination

**Epic Objective:** Improve ownership visibility and agent workload coordination.

### US-026 – View Agent Workload

**As a** sales manager,

**I want** to view the active workload assigned to each agent,

**So that** I can make informed assignment and workload-balancing decisions.

**Priority:** Should Have

**Acceptance Criteria:**

1. Authorized managers can view relevant agent assignments.
2. Workload information distinguishes relevant record and activity types.
3. Inactive agents are distinguishable from active agents.
4. Restricted business records are not exposed.
5. Workload information reflects available recorded data.

**Traceability:** OBJ-005, BRL-078, BRL-080, BRL-085.

### US-027 – Reassign Business Records

**As a** sales manager,

**I want** to reassign enquiries, leads or opportunities between agents,

**So that** operational responsibility can be adjusted when required.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized managers can reassign eligible records.
2. The new agent must be active and eligible.
3. The reason for reassignment can be recorded.
4. Previous assignment history is preserved.
5. Existing follow-up and interaction history remains intact.

**Traceability:** OBJ-005, BRL-081, BRL-082, BRL-083.

### US-028 – View Assigned Work

**As a** real estate agent,

**I want** to view the enquiries, leads, opportunities and activities assigned to me,

**So that** I can understand my current responsibilities.

**Priority:** Must Have

**Acceptance Criteria:**

1. The agent can view authorized assigned records.
2. Records are distinguishable by business type and status.
3. The agent can open permitted records.
4. The displayed assignment reflects the latest recorded ownership.
5. Assignment visibility does not imply permission to modify every related record.

**Traceability:** OBJ-005, BRL-079, BRL-084, BRL-086.

---

# 15. Epic EP-009 – Follow-up Management

**Epic Objective:** Schedule, execute and monitor customer follow-up activities.

### US-029 – Schedule Follow-up

**As a** real estate agent,

**I want** to schedule a follow-up activity against a customer or business record,

**So that** future customer interactions are planned and traceable.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can create a follow-up activity.
2. The activity is associated with an applicable business record or customer interaction.
3. A responsible user is identified.
4. A planned date and time are recorded.
5. The activity receives an appropriate status.

**Traceability:** OBJ-004, BRL-087, BRL-088, BRL-089, BRL-090, BRL-091.

### US-030 – Record Follow-up Outcome

**As a** real estate agent,

**I want** to record the outcome of a follow-up activity,

**So that** the result of each attempted customer interaction is available for future reference.

**Priority:** Must Have

**Acceptance Criteria:**

1. The agent can record an activity outcome.
2. The outcome is associated with the relevant activity.
3. A failed contact attempt can be recorded as a completed activity.
4. Activity completion does not automatically imply opportunity progression.
5. The activity history remains available.

**Traceability:** OBJ-004, BRL-092, BRL-093, BRL-098.

### US-031 – Reschedule Follow-up

**As a** real estate agent,

**I want** to reschedule a pending follow-up,

**So that** changes to planned customer interactions can be managed without losing history.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can reschedule eligible activities.
2. The revised date and time are recorded.
3. Previous schedule information remains traceable.
4. The activity status reflects its current state.
5. Rescheduling does not automatically alter the associated opportunity status.

**Traceability:** OBJ-004, BRL-094, BRL-095.

### US-032 – Monitor Overdue Activities

**As a** sales manager,

**I want** to identify overdue follow-up activities,

**So that** I can monitor outstanding work and intervene when required.

**Priority:** Must Have

**Acceptance Criteria:**

1. Overdue activities are identifiable.
2. Authorized managers can view relevant overdue activities.
3. The assigned responsible user is identifiable.
4. Resolved activities are no longer presented as outstanding.
5. Overdue reporting uses the recorded planned date and activity status.

**Traceability:** OBJ-004, OBJ-008, BRL-096, BRL-097.

---

# 16. Epic EP-010 – Property Search and Matching

**Epic Objective:** Help agents identify suitable property options using recorded customer requirements.

### US-033 – Record Customer Property Requirements

**As a** real estate agent,

**I want** to record a customer's property requirements and preferences,

**So that** suitable properties can be identified more consistently.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can record customer property requirements.
2. Transaction type is identifiable.
3. Mandatory requirements are distinguishable from preferred criteria.
4. Applicable property preferences can be recorded.
5. Requirements can be associated with the relevant customer or opportunity.

**Traceability:** OBJ-002, OBJ-007, BRL-070, BRL-099, BRL-100.

### US-034 – Search Matching Properties

**As a** real estate agent,

**I want** to search for properties that match a customer's requirements,

**So that** I can identify potentially suitable options.

**Priority:** Must Have

**Acceptance Criteria:**

1. The system can identify properties using supported requirement criteria.
2. Mandatory criteria are applied according to approved rules.
3. Properties failing mandatory criteria are not presented as full matches.
4. Availability status is considered.
5. Authorized users can review matching property details.

**Traceability:** OBJ-007, BRL-099, BRL-100, BRL-101, BRL-103.

### US-035 – Review and Shortlist Property Matches

**As a** real estate agent,

**I want** to review and shortlist suitable properties,

**So that** I can prepare relevant property options for a customer.

**Priority:** Must Have

**Acceptance Criteria:**

1. Agents can review matching property information.
2. Relevant matching criteria are identifiable.
3. A property can be shortlisted against the relevant customer requirement.
4. Shortlisted properties retain their customer or opportunity relationship.
5. Shortlisting does not reserve the property.

**Traceability:** OBJ-007, BRL-106, BRL-107, BRL-108.

### US-036 – Record Property Recommendation Outcome

**As a** real estate agent,

**I want** to record customer feedback on recommended properties,

**So that** future property recommendations can reflect the customer's response.

**Priority:** Should Have

**Acceptance Criteria:**

1. Authorized users can record a recommendation outcome.
2. The outcome is associated with the relevant customer and property.
3. Feedback can be distinguished from a confirmed transaction outcome.
4. Previous recommendation history remains traceable.

**Traceability:** OBJ-002, OBJ-007, BRL-105, BRL-107.

---

# 17. Epic EP-011 – Site Visit Management

**Epic Objective:** Coordinate property visits and maintain visit outcomes.

### US-037 – Schedule Site Visit

**As a** real estate agent,

**I want** to schedule a property visit for a customer,

**So that** the customer and relevant participants can coordinate the visit.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can create a site visit.
2. The visit is associated with a customer and property.
3. A planned date and time are recorded.
4. Relevant participant and access arrangements can be recorded.
5. The visit receives an appropriate initial status.

**Traceability:** OBJ-006, BRL-110, BRL-111, BRL-112, BRL-113.

### US-038 – Confirm Site Visit

**As a** real estate agent,

**I want** to record site visit confirmation information,

**So that** I can distinguish planned visits from confirmed visits.

**Priority:** Must Have

**Acceptance Criteria:**

1. Applicable confirmation information can be recorded.
2. The visit is not treated as confirmed until the approved conditions are satisfied.
3. Confirmation status is visible to authorized users.
4. Changes to confirmation status preserve relevant history.

**Traceability:** OBJ-006, BRL-114, BRL-115.

### US-039 – Reschedule or Cancel Site Visit

**As a** real estate agent,

**I want** to reschedule or cancel a planned site visit,

**So that** changes to visit arrangements can be managed transparently.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can reschedule eligible visits.
2. Previous scheduling information is preserved.
3. Cancellation requires an appropriate reason where applicable.
4. The updated visit status is visible.
5. The associated lead or opportunity remains independently managed.

**Traceability:** OBJ-006, BRL-116, BRL-117, BRL-119.

### US-040 – Record Site Visit Outcome

**As a** real estate agent,

**I want** to record the outcome and customer feedback after a site visit,

**So that** the result can support subsequent customer engagement and decision-making.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can record a visit outcome.
2. Customer feedback can be captured where available.
3. The outcome is linked to the relevant visit.
4. The visit history remains available.
5. Visit completion does not automatically close the associated opportunity.

**Traceability:** OBJ-006, BRL-118, BRL-119, BRL-120.

---

# 18. Epic EP-012 – Negotiation Management

**Epic Objective:** Track commercial negotiation activities and preserve offer history.

### US-041 – Initiate Negotiation

**As a** real estate agent,

**I want** to initiate a negotiation record against an eligible opportunity,

**So that** commercial discussions can be tracked systematically.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can initiate a negotiation record.
2. The negotiation is associated with the relevant customer, property and opportunity where applicable.
3. The negotiation receives a unique identifier.
4. Sale and rental negotiation types are distinguishable.
5. The negotiation receives an appropriate initial status.

**Traceability:** OBJ-007, BRL-122, BRL-123, BRL-124.

### US-042 – Record Offer and Counteroffer

**As a** real estate agent,

**I want** to record offers and counteroffers with their commercial terms,

**So that** negotiation history remains transparent and traceable.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can record an offer.
2. The relevant transaction type and commercial terms are captured.
3. Counteroffers are recorded as distinct versions or sequences.
4. Previous offer information is not overwritten.
5. Each offer has an identifiable status.

**Traceability:** OBJ-007, BRL-125, BRL-126.

### US-043 – Record Negotiation Decisions

**As a** sales manager,

**I want** to record internal approvals and external party responses separately,

**So that** negotiation decisions are accurately represented.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can record internal approval decisions.
2. External party acceptance or rejection is recorded separately.
3. Approval authority follows applicable permissions.
4. Decision history is preserved.
5. Internal approval is not treated as external acceptance.

**Traceability:** OBJ-007, BRL-127, BRL-128, BRL-131.

### US-044 – Close Negotiation

**As a** real estate agent,

**I want** to close a negotiation with an appropriate outcome,

**So that** the negotiation lifecycle is completed accurately.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can close an eligible negotiation.
2. A closure outcome is recorded.
3. Relevant reasons are captured where applicable.
4. A successful negotiation can be handed over to transaction management.
5. Commercial acceptance is not represented as legal execution.

**Traceability:** OBJ-007, BRL-129, BRL-130, BRL-132, BRL-133.

---

# 19. Epic EP-013 – Transaction Management

**Epic Objective:** Track transaction coordination, milestones and outcomes.

### US-045 – Create Transaction Record

**As an** operations coordinator,

**I want** to create a transaction record from an eligible opportunity and negotiation,

**So that** the transaction coordination process can be tracked.

**Priority:** Must Have

**Acceptance Criteria:**

1. An eligible business opportunity can be linked to a transaction record.
2. Each transaction receives a unique identifier.
3. Sale and rental transaction types are distinguishable.
4. The relevant customer, property and negotiation references are maintained.
5. The transaction receives an appropriate initial status.

**Traceability:** OBJ-007, BRL-134, BRL-135, BRL-136.

### US-046 – Track Transaction Milestones

**As an** operations coordinator,

**I want** to record and monitor transaction milestones,

**So that** outstanding activities and dependencies remain visible.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can record transaction milestones.
2. Each milestone has an identifiable status.
3. Pending activities and external dependencies can be recorded.
4. Milestone changes preserve relevant history.
5. Transaction status remains distinguishable from individual milestone status.

**Traceability:** OBJ-007, OBJ-008, BRL-137, BRL-138, BRL-139, BRL-143.

### US-047 – Record External Coordination

**As an** operations coordinator,

**I want** to record the progress and references of relevant external professional activities,

**So that** the consultancy can monitor dependencies without taking responsibility for external professional work.

**Priority:** Should Have

**Acceptance Criteria:**

1. Relevant external parties can be identified.
2. External milestone status can be recorded.
3. Supporting references or communication notes can be maintained.
4. The platform does not claim to perform external legal, statutory, tax or banking activities.
5. External completion information does not automatically close the transaction.

**Traceability:** OBJ-007, BRL-139, BRL-140, BRL-145, BRL-146.

### US-048 – Close Transaction

**As an** operations coordinator,

**I want** to record the final transaction outcome,

**So that** completed, unsuccessful and otherwise closed transactions are distinguishable.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can close an eligible transaction.
2. An appropriate outcome is recorded.
3. Closure conditions follow approved business rules.
4. Relevant transaction history remains available.
5. Negotiation completion alone cannot trigger transaction completion.

**Traceability:** OBJ-007, BRL-141, BRL-142, BRL-143, BRL-146.

---

# 20. Epic EP-014 – Reports and Analytics

**Epic Objective:** Provide reliable operational and management information.

### US-049 – View Operational Reports

**As a** sales manager,

**I want** to view operational reports covering enquiries, leads, follow-ups and property inventory,

**So that** I can monitor business activities and identify operational issues.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can access relevant operational reports.
2. Reports display their reporting period.
3. Applicable filters are available.
4. Reports use defined business data sources.
5. Information respects user access permissions.

**Traceability:** OBJ-008, BRL-147, BRL-150, BRL-152.

### US-050 – Monitor Business KPIs

**As a** business owner,

**I want** to view approved business KPIs,

**So that** I can assess business performance against agreed measures.

**Priority:** Must Have

**Acceptance Criteria:**

1. Each displayed KPI has a documented definition.
2. Calculation logic is consistent with its approved definition.
3. The reporting period is identifiable.
4. Missing data is not treated as a positive outcome.
5. Targets are displayed only when approved.

**Traceability:** OBJ-008, BRL-148, BRL-151, BRL-153.

### US-051 – Review Historical Trends

**As a** business owner,

**I want** to compare business performance across reporting periods,

**So that** I can identify trends and changes in operational performance.

**Priority:** Should Have

**Acceptance Criteria:**

1. Historical reporting data can be reviewed where available.
2. Reporting periods are distinguishable.
3. Changes in KPI definitions are identifiable.
4. Historical comparisons use consistent definitions or clearly disclose differences.

**Traceability:** OBJ-008, BRL-154.

### US-052 – Export Authorized Reports

**As a** business manager,

**I want** to export reports that I am authorized to access,

**So that** I can use business information for management review and planning.

**Priority:** Should Have

**Acceptance Criteria:**

1. Authorized users can export supported reports.
2. Exported data follows the same access restrictions as the displayed report.
3. The reporting period and relevant context are identifiable.
4. Unauthorized users cannot export restricted reports.

**Traceability:** OBJ-008, BRL-150, BRL-155.

---

# 21. Epic EP-015 – Administrative Configuration

**Epic Objective:** Enable controlled management of application reference data and business configuration.

### US-053 – Manage Reference Data

**As a** system administrator,

**I want** to maintain approved reference values such as property types, enquiry categories and status options,

**So that** business information remains consistent across the platform.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized administrators can manage permitted reference data.
2. Reference values used by existing records are not removed in a way that invalidates historical information.
3. Changes to reference data preserve relevant history.
4. Only authorized users can modify administrative settings.

**Traceability:** OBJ-009, BRL-160, BRL-164, BRL-165.

### US-054 – Maintain Business Configuration

**As a** system administrator,

**I want** to manage approved business configuration values,

**So that** the application can support controlled business changes.

**Priority:** Should Have

**Acceptance Criteria:**

1. Only authorized administrators can modify configuration.
2. Configuration changes are traceable.
3. Changes are assessed for their effect on existing business processes.
4. Changes do not silently override approved business rules.

**Traceability:** OBJ-009, BRL-165, BRL-166.

### US-055 – Review Audit History

**As a** business manager,

**I want** to review authorized audit history for important business changes,

**So that** I can understand who changed relevant information and when.

**Priority:** Must Have

**Acceptance Criteria:**

1. Authorized users can view applicable audit information.
2. Relevant changes identify the user and timestamp.
3. Previous and updated values are available where required.
4. Audit history is protected from unauthorized modification.
5. Access to audit information follows applicable permissions.

**Traceability:** OBJ-008, BRL-008, BRL-020, BRL-046, BRL-159, BRL-166.

---

# 22. User Story Summary

## 22.1 Story Count by Epic

| Epic | Story Range | Count |
|---|---|---:|
| EP-001 Authentication and Access Management | US-001 to US-004 | 4 |
| EP-002 Dashboard and Overview | US-005 to US-007 | 3 |
| EP-003 Property Management | US-008 to US-011 | 4 |
| EP-004 Property Owner Management | US-012 to US-014 | 3 |
| EP-005 Customer Management | US-015 to US-017 | 3 |
| EP-006 Enquiry Management | US-018 to US-021 | 4 |
| EP-007 Lead and Opportunity Management | US-022 to US-025 | 4 |
| EP-008 Agent Assignment and Coordination | US-026 to US-028 | 3 |
| EP-009 Follow-up Management | US-029 to US-032 | 4 |
| EP-010 Property Search and Matching | US-033 to US-036 | 4 |
| EP-011 Site Visit Management | US-037 to US-040 | 4 |
| EP-012 Negotiation Management | US-041 to US-044 | 4 |
| EP-013 Transaction Management | US-045 to US-048 | 4 |
| EP-014 Reports and Analytics | US-049 to US-052 | 4 |
| EP-015 Administrative Configuration | US-053 to US-055 | 3 |
| **Total** | **US-001 to US-055** | **55** |

## 22.2 Story Count by Priority

| Priority | Count |
|---|---:|
| Must Have | 45 |
| Should Have | 10 |
| Could Have | 0 |
| **Total** | **55** |

These priorities are proposed initial-release priorities and require backlog refinement.

---

# 23. Initial Release Backlog Recommendation

The following delivery grouping is proposed to support incremental Agile implementation.

| Proposed Release Group | Included Epics | Business Value |
|---|---|---|
| Foundation | EP-001, EP-015 | Secure access and controlled configuration. |
| Core Data Management | EP-003, EP-004, EP-005 | Establish property, owner and customer information. |
| Enquiry and Sales Operations | EP-006, EP-007, EP-008 | Track enquiries, qualified leads, opportunities and ownership. |
| Activity Management | EP-009, EP-002 | Coordinate follow-ups and provide operational visibility. |
| Property Discovery | EP-010, EP-011 | Support matching, shortlisting and site visits. |
| Commercial Progression | EP-012, EP-013 | Track negotiations and transaction coordination. |
| Management Intelligence | EP-014 | Provide reporting and performance visibility. |

This is a proposed sequencing model, not an approved sprint schedule or fixed release commitment.

## 23.1 Suggested Initial MVP Capabilities

The first usable increment should establish:

- Secure internal login and role-based access.
- Property, owner and customer records.
- Enquiry capture and assignment.
- Lead and opportunity tracking.
- Follow-up scheduling and outcome recording.
- Basic operational dashboard.

Subsequent increments can extend the platform with matching, site visits, negotiation, transaction coordination and advanced reporting.

---

# 24. Dependencies

| Dependency ID | Dependency | Related Stories |
|---|---|---|
| US-DEP-001 | User and role definitions | US-001 to US-004 |
| US-DEP-002 | Property data model | US-008 to US-011 |
| US-DEP-003 | Owner-property relationship model | US-012 to US-014 |
| US-DEP-004 | Customer identity model | US-015 to US-017 |
| US-DEP-005 | Enquiry lifecycle and qualification criteria | US-018 to US-021 |
| US-DEP-006 | Lead and opportunity lifecycle | US-022 to US-025 |
| US-DEP-007 | Agent assignment policy | US-026 to US-028 |
| US-DEP-008 | Follow-up lifecycle and outcomes | US-029 to US-032 |
| US-DEP-009 | Customer requirement and matching criteria | US-033 to US-036 |
| US-DEP-010 | Site visit scheduling and confirmation policy | US-037 to US-040 |
| US-DEP-011 | Negotiation approval authority | US-041 to US-044 |
| US-DEP-012 | Transaction closure criteria | US-045 to US-048 |
| US-DEP-013 | KPI definitions and reporting data | US-049 to US-052 |
| US-DEP-014 | Reference data and audit governance | US-053 to US-055 |

---

# 25. Risks and Considerations

| Risk ID | Risk | Potential Impact | Mitigation |
|---|---|---|---|
| US-RSK-001 | Stories may be too broad for sprint implementation. | Difficult estimation and delivery. | Decompose stories during backlog refinement. |
| US-RSK-002 | Acceptance criteria may not reflect final business policies. | Rework during testing. | Validate criteria with relevant process owners. |
| US-RSK-003 | Cross-module dependencies may be overlooked. | Incomplete workflows. | Maintain dependency and traceability records. |
| US-RSK-004 | Role definitions may change. | Access-related rework. | Validate role-permission mapping before implementation. |
| US-RSK-005 | Business rules may evolve during delivery. | Changes to acceptance criteria. | Maintain controlled rule and backlog updates. |
| US-RSK-006 | KPI definitions and targets may remain unconfirmed. | Inconsistent reporting expectations. | Separate approved calculations from pending targets. |

---

# 26. Definition of Ready

A user story should be considered ready for development when:

1. The business need is understood.
2. The user role is identifiable.
3. The story describes a clear business outcome.
4. Acceptance criteria are documented.
5. Dependencies are identified.
6. Relevant business rules are referenced.
7. Related functional requirements are identifiable.
8. Priority is agreed.
9. The story is sufficiently small for the intended delivery increment.
10. Open questions affecting implementation are resolved or explicitly accepted.

# 27. Definition of Done

A user story should be considered complete when:

1. The agreed functionality is implemented.
2. Acceptance criteria are satisfied.
3. Relevant functional and regression tests pass.
4. Applicable authorization and validation controls are verified.
5. No unresolved critical defect remains.
6. Relevant documentation is updated.
7. The product owner or authorized reviewer accepts the outcome.
8. Traceability is updated.
9. The completed increment is integrated into the intended product environment.

---

# 28. Assumptions

| ID | Assumption | Validation Required |
|---|---|---|
| ASM-US-001 | Initial platform users are internal business users. | Confirm user scope. |
| ASM-US-002 | Sales managers oversee agent assignments. | Confirm operational responsibility. |
| ASM-US-003 | Real estate agents manage customer interactions and follow-ups. | Confirm role responsibilities. |
| ASM-US-004 | Operations coordinators oversee transaction coordination. | Confirm role responsibilities. |
| ASM-US-005 | The platform supports residential property sales and rentals. | Confirm business scope. |
| ASM-US-006 | User stories will be refined iteratively during Agile delivery. | Confirm delivery governance. |
| ASM-US-007 | Acceptance criteria will be updated when validated business rules change. | Confirm change process. |

---

# 29. Traceability

## 29.1 User Stories to Business Objectives

| Business Objective | Related User Stories |
|---|---|
| OBJ-001 Centralize Property Information | US-008 to US-014 |
| OBJ-002 Improve Customer Information Management | US-015 to US-017, US-033, US-036 |
| OBJ-003 Improve Enquiry and Lead Tracking | US-018 to US-025 |
| OBJ-004 Improve Follow-up Management | US-006, US-029 to US-032 |
| OBJ-005 Improve Agent Coordination | US-019, US-026 to US-028 |
| OBJ-006 Standardize Site Visit Coordination | US-037 to US-040 |
| OBJ-007 Improve Negotiation and Transaction Tracking | US-033 to US-048 |
| OBJ-008 Improve Management Reporting | US-005 to US-007, US-025, US-032, US-049 to US-052, US-055 |
| OBJ-009 Reduce Manual Operational Effort | US-001 to US-055 through centralized and controlled workflows |

## 29.2 Related Documents

| Document ID | Document Name | Relationship |
|---|---|---|
| PC-PI-003 | Business Objectives and Success Measures | Provides business objectives. |
| PC-PI-005 | Project Scope Statement | Establishes scope boundaries. |
| PC-PA-029 | To-Be Business Process Framework and Future-State Design Principles | Defines future-state process architecture. |
| PC-PA-072 | Consolidated Gap Prioritization and Improvement Roadmap | Provides improvement priorities. |
| PC-RA-001 | Requirements Derivation and Traceability Framework | Defines requirements governance. |
| PC-RA-002 | Business Requirements Document | Provides business requirements. |
| PC-RA-003 | Functional Requirements Document | Defines detailed system capabilities. |
| PC-RA-004 | Non-Functional Requirements Specification | Defines quality requirements. |
| PC-RA-005 | Business Rules Catalogue | Provides business rules. |

---

# 30. Open Questions

| Question ID | Open Question | Impacted Stories |
|---|---|---|
| OQ-US-001 | What exact user roles and permission levels will be approved? | US-001 to US-004 |
| OQ-US-002 | What mandatory information is required for each property type? | US-008 to US-011 |
| OQ-US-003 | What owner and representative information must be recorded? | US-012 to US-014 |
| OQ-US-004 | What customer fields and duplicate identification criteria are required? | US-015 to US-017 |
| OQ-US-005 | What enquiry qualification criteria must be satisfied before lead creation? | US-018 to US-021 |
| OQ-US-006 | What lifecycle stages and exit criteria apply to leads and opportunities? | US-022 to US-025 |
| OQ-US-007 | What criteria govern agent assignment and reassignment? | US-019, US-026 to US-028 |
| OQ-US-008 | What follow-up reminders and escalation policies are required? | US-029 to US-032 |
| OQ-US-009 | Which property attributes are mandatory matching criteria? | US-033 to US-036 |
| OQ-US-010 | What constitutes a confirmed site visit? | US-037 to US-040 |
| OQ-US-011 | What commercial approval authority applies to negotiation decisions? | US-041 to US-044 |
| OQ-US-012 | What evidence is required for transaction closure? | US-045 to US-048 |
| OQ-US-013 | Which KPIs and reporting dimensions will be approved? | US-049 to US-052 |
| OQ-US-014 | What audit retention and administrative configuration policies apply? | US-053 to US-055 |

---

# 31. Review and Approval

## 31.1 Review Checklist

| Review Item | Status |
|---|---|
| User roles identified | Completed – Proposed |
| Epic structure established | Completed |
| User stories documented | Completed |
| Acceptance criteria documented | Completed |
| Priorities assigned | Completed – Proposed |
| Dependencies identified | Completed |
| Business objective traceability documented | Completed |
| Business rule traceability documented | Completed |
| Initial release grouping proposed | Completed |
| Backlog refinement | Pending |
| Stakeholder validation | Pending |
| Formal approval | Pending |

## 31.2 Approval Record

| Role | Name | Decision | Date |
|---|---|---|---|
| Business Owner / Sponsor | To be confirmed | Pending | Pending |
| Business Analyst | Rushikesh Gaikwad | Prepared | 16 January 2027 |
| Sales Manager | To be confirmed | Pending | Pending |
| Development Lead | To be confirmed | Pending | Pending |
| QA Lead | To be confirmed | Pending | Pending |

---

# 32. Conclusion

This catalogue establishes 55 proposed Agile user stories across 15 business epics.

Each story includes a defined user perspective, business value, priority, acceptance criteria and traceability references.

The catalogue provides a foundation for:

- Product backlog creation.
- Story refinement and decomposition.
- Sprint planning.
- Development estimation.
- Acceptance testing.
- Requirement traceability.
- Incremental product delivery.

The stories will be refined as business policies, functional requirements and acceptance expectations are validated.

**Document Status: Draft – For Analysis and Validation**

**End of Document**


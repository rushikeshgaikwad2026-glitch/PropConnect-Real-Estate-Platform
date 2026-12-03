# Agent Assignment and Reassignment Data Model

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-037 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Logical Data Model Design Specification |
| Prepared By | Rushikesh Gaikwad - Business Analyst |
| Version | 1.0 |
| Date | 25 February 2027 |
| Status | Draft – For Design Review and Validation |
| Related Decision | DMD-002 – Agent Assignment Relationships |
| Related Documents | PC-SD-002, PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-007, PC-SD-008, PC-SD-009, PC-SD-018, PC-SD-030, PC-SD-031, PC-SD-035 |

---

## 1. Purpose

This document proposes the logical data model for agent assignment and reassignment within PropConnect.

The model is intended to maintain a structured record of which agent is assigned to a business record, who performed the assignment, when the assignment occurred, and how the assignment changed over time.

The design addresses the need to:

- Assign enquiries, leads, and opportunities to agents.
- Record the user responsible for making an assignment.
- Track assignment dates and status.
- Preserve previous assignment records.
- Support reassignment by authorized users.
- Identify the current responsible agent.
- Maintain assignment history for operational reporting and audit purposes.
- Prevent conflicting or invalid assignment relationships.

The proposed model supports manager-directed or authorized-user assignment. Automatic agent allocation algorithms are not included in the initial design scope.

## 2. Business Context

PropConnect is intended to support coordination between agents and the internal team handling property enquiries and sales opportunities.

A business record may initially be unassigned and subsequently allocated to an agent.

During its lifecycle, an assignment may change because of:

- Agent workload.
- Agent availability.
- Customer requirements.
- Business priorities.
- Managerial decisions.
- Changes in responsibility.
- Agent departure or account deactivation.

If the system stores only the currently assigned agent directly on the enquiry, lead, or opportunity record, previous assignments may be overwritten.

This creates difficulties when the business needs to understand:

- Who handled a record previously.
- When an assignment changed.
- Who authorized the reassignment.
- How long an agent was responsible for a record.
- Whether an assignment was cancelled or completed.
- Which agent was responsible at a particular point in time.

A dedicated AgentAssignment entity provides a structured approach to retaining this information.

## 3. Design Objectives

The proposed model must:

1. Separate agent identity from assignment history.
2. Identify the agent responsible for a business record.
3. Record the user who created or changed an assignment.
4. Support assignment and reassignment.
5. Preserve historical assignment records.
6. Prevent unintended duplicate active assignments.
7. Support authorized reassignment.
8. Maintain referential integrity.
9. Support assignment-related reporting.
10. Align with the role-based access control model.
11. Support the proposed workflow statuses.
12. Remain within the agreed initial project scope.

## 4. Existing Entities

The current database design identifies the following relevant entities:

| Entity | Business Purpose |
|---|---|
| User | Represents an application user |
| AgentProfile | Stores agent-specific operational information |
| AgentAssignment | Represents an assignment relationship |
| Enquiry | Stores customer enquiry information |
| Lead | Stores qualified sales or rental lead information |
| Opportunity | Represents a potential business opportunity |

The proposed design builds on these entities rather than introducing duplicate agent or assignment records.

## 5. Proposed Entity Structure

### 5.1 User

User represents the application account associated with an individual using PropConnect.

Relevant proposed attributes include:

| Attribute | Description |
|---|---|
| UserID | Unique application user identifier |
| Username | Application login identifier |
| DisplayName | Name displayed in the application |
| Email | User email address |
| AccountStatus | Current account status |
| CreatedAt | Account creation timestamp |
| UpdatedAt | Last account update timestamp |

User is the application identity. Agent-specific operational details should not be duplicated in this entity.

### 5.2 AgentProfile

AgentProfile represents the operational agent profile associated with an application user.

Proposed attributes:

| Attribute | Description |
|---|---|
| AgentProfileID | Unique agent profile identifier |
| UserID | Reference to the associated User |
| AgentCode | Business agent reference, where required |
| AgentStatus | Agent operational status |
| JoiningDate | Date the agent relationship began, where applicable |
| Specialization | Relevant property or business specialization |
| Notes | Relevant operational notes |
| CreatedAt | Record creation timestamp |
| UpdatedAt | Last update timestamp |

**Proposed relationship:** One User may have zero or one AgentProfile in the initial design.

The exact cardinality and lifecycle rules will be finalized through DMD-009.

An inactive AgentProfile must not automatically delete or invalidate historical assignment records.

### 5.3 AgentAssignment

AgentAssignment represents an individual assignment event between an agent and a supported business record.

Proposed attributes:

| Attribute | Description |
|---|---|
| AgentAssignmentID | Unique assignment identifier |
| AgentProfileID | Reference to the assigned agent |
| EnquiryID | Optional reference to an Enquiry |
| LeadID | Optional reference to a Lead |
| OpportunityID | Optional reference to an Opportunity |
| AssignedByUserID | Reference to the user who performed the assignment |
| AssignmentDate | Date and time the assignment was created |
| EffectiveFrom | Date and time the assignment became effective |
| EffectiveTo | Date and time the assignment ended, where applicable |
| AssignmentStatus | Current or historical assignment status |
| AssignmentReason | Reason for assignment or reassignment, where applicable |
| Notes | Additional assignment information |
| CreatedAt | Record creation timestamp |
| CreatedBy | Record creator |
| UpdatedAt | Last update timestamp |
| UpdatedBy | User who last updated the record |

The exact field set, nullability, and data types must be reconciled with the existing data dictionary and physical schema.

**Important relationship rule:** The proposed initial model uses explicit optional foreign keys for supported business record types. Exactly one target relationship must be populated for an assignment record. This must be enforced through appropriate database constraints.

The supported target types must be confirmed against the actual business assignment scope before the schema is finalized.

## 6. Proposed Relationship Model

| Parent Entity | Child Entity | Cardinality | Description |
|---|---|---|---|
| User | AgentProfile | 1 to 0..1 | A user may have an agent profile |
| AgentProfile | AgentAssignment | 1 to many | An agent may receive multiple assignments |
| User | AgentAssignment | 1 to many | A user may create multiple assignments |
| Enquiry | AgentAssignment | 1 to many | An enquiry may have multiple historical assignment records |
| Lead | AgentAssignment | 1 to many | A lead may have multiple historical assignment records |
| Opportunity | AgentAssignment | 1 to many | An opportunity may have multiple historical assignment records |

The business record references in AgentAssignment are optional individually, but exactly one must be populated for each assignment.

A business record may have multiple historical assignment records while having no more than one current assignment under the proposed initial rule.

The final relationship constraints must be checked against the business lifecycle and the physical database's capabilities.

## 7. Conceptual Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o| AGENT_PROFILE : "has profile"
    USER ||--o{ AGENT_ASSIGNMENT : "creates assignment"
    AGENT_PROFILE ||--o{ AGENT_ASSIGNMENT : "receives assignment"

    ENQUIRY ||--o{ AGENT_ASSIGNMENT : "has assignment history"
    LEAD ||--o{ AGENT_ASSIGNMENT : "has assignment history"
    OPPORTUNITY ||--o{ AGENT_ASSIGNMENT : "has assignment history"

    USER {
        uuid UserID PK
        string Username
        string DisplayName
        string AccountStatus
    }

    AGENT_PROFILE {
        uuid AgentProfileID PK
        uuid UserID FK
        string AgentCode
        string AgentStatus
    }

    AGENT_ASSIGNMENT {
        uuid AgentAssignmentID PK
        uuid AgentProfileID FK
        uuid EnquiryID FK
        uuid LeadID FK
        uuid OpportunityID FK
        uuid AssignedByUserID FK
        datetime AssignmentDate
        datetime EffectiveFrom
        datetime EffectiveTo
        string AssignmentStatus
    }

    ENQUIRY {
        uuid EnquiryID PK
        string EnquiryStatus
    }

    LEAD {
        uuid LeadID PK
        string LeadStatus
    }

    OPPORTUNITY {
        uuid OpportunityID PK
        string OpportunityStatus
    }
```

This is a conceptual relationship diagram. It illustrates the proposed assignment structure and does not replace the detailed ERD or physical schema.

## 8. Assignment Lifecycle

The proposed assignment lifecycle is:

1. A business record is created or becomes eligible for assignment.
2. An authorized user identifies an available and eligible agent.
3. The user creates an assignment record.
4. The assignment becomes active according to its effective date.
5. The assigned agent becomes responsible for the relevant business activity.
6. If responsibility changes, an authorized user initiates reassignment.
7. The previous assignment is ended and retained as history.
8. A new assignment record is created for the replacement agent.
9. The application displays the current assignment and historical assignment records according to user permissions.

The system must not overwrite the previous assignment record during reassignment.

## 9. Assignment Status Catalogue

The following status values are proposed for the assignment lifecycle.

| Status | Description |
|---|---|
| Pending | Assignment has been recorded but is not yet effective |
| Active | Agent is currently responsible for the business record |
| Reassigned | Assignment has ended because responsibility moved to another agent |
| Completed | Assignment responsibility ended following completion of the relevant work |
| Cancelled | Assignment was cancelled before or during its lifecycle |
| Expired | Assignment ended because its defined validity period elapsed, where applicable |

These values are proposed and must be reconciled with PC-SD-031 before implementation.

An assignment status must be distinguished from the status of the underlying enquiry, lead, or opportunity.

For example, an enquiry may remain Open while its previous assignment is Reassigned and a new assignment is Active.

## 10. Assignment and Reassignment Scenarios

### Scenario 1 – Initial Assignment

1. An enquiry is received.
2. The enquiry is recorded in PropConnect.
3. An authorized manager opens the assignment function.
4. An eligible agent is selected.
5. The assignment is recorded.
6. The assignment status becomes Active.
7. The application records the assigning user and assignment timestamp.

**Expected result:** The enquiry has a traceable active agent assignment.

### Scenario 2 – Reassignment

1. An enquiry is currently assigned to Agent A.
2. A manager determines that the enquiry should be handled by Agent B.
3. The manager initiates reassignment.
4. The system ends Agent A's active assignment.
5. The system creates a new assignment for Agent B.
6. The previous assignment is retained with its reassignment status.
7. The new assignment becomes Active.
8. The assigning user and reassignment details are recorded.

**Expected result:** The current assignment changes while the previous assignment remains available for history and reporting.

### Scenario 3 – Assignment Cancellation

1. An assignment is created.
2. Before the assignment becomes effective, the manager cancels it.
3. The assignment status becomes Cancelled.
4. The cancellation reason is recorded where required.
5. A replacement assignment may be created independently.

**Expected result:** The cancelled assignment remains traceable and is not silently deleted.

### Scenario 4 – Agent Deactivation

1. An agent's operational profile is deactivated.
2. The system identifies any active assignments associated with the agent.
3. Authorized users review and reassign affected business records.
4. Previous assignment records are retained.
5. The deactivated agent cannot receive new assignments unless reactivated through the appropriate process.

**Expected result:** Agent deactivation does not destroy assignment history or leave unresolved responsibility unnoticed.

## 11. Proposed Business Rules

| Rule ID | Business Rule |
|---|---|
| DMD-BR-016 | Every AgentAssignment must reference an existing AgentProfile. |
| DMD-BR-017 | Every AgentAssignment must reference an existing assigning User. |
| DMD-BR-018 | Every AgentAssignment must reference exactly one supported business record type. |
| DMD-BR-019 | An AgentAssignment must not reference a non-existent business record. |
| DMD-BR-020 | Only an eligible agent may receive a new active assignment. |
| DMD-BR-021 | Only an authorized user may create or reassign an assignment. |
| DMD-BR-022 | Reassignment must retain the previous assignment record. |
| DMD-BR-023 | A business record must not have multiple active primary assignments unless an explicitly approved business rule permits it. |
| DMD-BR-024 | The previous assignment must have an effective end date when responsibility changes. |
| DMD-BR-025 | Assignment effective end time must not precede its effective start time. |
| DMD-BR-026 | A cancelled assignment must not be treated as an active assignment. |
| DMD-BR-027 | Agent deactivation must not automatically delete historical assignments. |
| DMD-BR-028 | An inactive agent must not receive new active assignments. |
| DMD-BR-029 | Assignment changes must be recorded for audit purposes. |
| DMD-BR-030 | Assignment history must remain available according to the user's access permissions. |
| DMD-BR-031 | Assignment status must be maintained independently of the underlying business record status. |
| DMD-BR-032 | Assignment creation and reassignment must record the responsible application user and timestamp. |

These are proposed model-specific rules. They must be reconciled with PC-RA-005 before being incorporated into the authoritative Business Rules Catalogue.

## 12. Data Integrity and Constraint Considerations

The physical database design should evaluate the following controls.

| Control | Expected Behaviour |
|---|---|
| AgentAssignment primary key | Uniquely identifies each assignment |
| AgentProfile foreign key | Requires a valid agent profile |
| AssignedByUser foreign key | Requires a valid assigning user |
| Business target foreign keys | Require valid target records |
| Target exclusivity constraint | Exactly one supported target reference is populated |
| Active assignment uniqueness | Prevents unintended multiple active primary assignments |
| Effective date validation | Prevents invalid assignment date ranges |
| Assignment status validation | Restricts values to the controlled status catalogue |
| Historical preservation | Retains ended and cancelled assignments |
| Agent eligibility | Prevents assignment to an inactive agent |
| Audit controls | Records assignment changes and responsible users |

Some controls, such as checking whether an agent is operationally eligible, may require application-level validation or database-supported mechanisms.

The implementation must not rely solely on the UI to enforce critical data integrity.

## 13. Reporting and Analytics Impact

The proposed model supports several operational reporting requirements.

| Reporting Area | Potential Measure |
|---|---|
| Current Agent Workload | Count of currently active assignments by agent |
| Assignment Volume | Number of assignments created during a reporting period |
| Reassignment Frequency | Number of assignments that ended through reassignment |
| Assignment History | Historical assignments by business record |
| Assignment Duration | Time between assignment start and end |
| Unassigned Workload | Eligible records without an active assignment |
| Agent Responsibility | Records currently assigned to each agent |
| Assignment Activity | Assignment changes by authorized user |

Calculation definitions and reporting filters must be documented before these measures are treated as final KPIs.

Assignment duration should account for the applicable effective dates and reporting time zone.

## 14. Security and Access Control Considerations

The assignment model must align with PC-SD-030.

The following controls are proposed:

- Only authorized roles may assign business records.
- Only authorized roles may reassign an existing record.
- Agents may view assignment information according to their record access scope.
- Agents must not modify assignment ownership unless explicitly permitted.
- Assignment history must be protected from unauthorized modification.
- Assignment cancellation must require the appropriate permission.
- Deactivated users must not perform new assignment actions.
- Historical records must remain available to authorized users.

The exact permissions must be reconciled with the role and action matrix.

## 15. Application Impact Assessment

| Application Module | Expected Impact |
|---|---|
| Enquiry Management | Displays current assigned agent and assignment history |
| Lead Management | Supports agent responsibility throughout lead progression |
| Opportunity Management | Displays assigned agent and supports reassignment |
| Agent Management | Provides agent assignment visibility |
| Dashboard | Supports current workload and unassigned record counts |
| Reporting | Supports assignment history and workload measures |
| Administration | Supports agent profile lifecycle and access restrictions |
| Audit History | Records assignment and reassignment actions |

The corresponding screen specifications and UI-to-data mappings must be reviewed after the relationship model is reconciled.

## 16. Open Design Questions

| Question ID | Question | Required Review |
|---|---|---|
| AA-001 | Are assignments required only for Enquiry, Lead and Opportunity records? | Business validation |
| AA-002 | Can a business record have more than one active agent simultaneously? | Business validation |
| AA-003 | Should one active agent be designated as primary when multiple agents are permitted? | Business validation |
| AA-004 | Which roles are authorized to assign and reassign records? | Access-control validation |
| AA-005 | Must every reassignment include a reason? | Business validation |
| AA-006 | Should assignments have an optional planned end date? | Process validation |
| AA-007 | What should happen to assignments when an agent is deactivated? | Workflow validation |
| AA-008 | Is assignment history visible to all managers or restricted by record scope? | Security validation |
| AA-009 | Should completed assignments be retained indefinitely or follow a defined retention policy? | Governance validation |
| AA-010 | Should agent workload limits be recorded in the initial release? | Scope validation |

## 17. Affected Design Artefacts

| Document ID | Document | Required Action |
|---|---|---|
| PC-SD-004 | Logical Data Model and Entity Catalogue | Confirm AgentAssignment attributes and relationships |
| PC-SD-005 | Entity Relationship Diagram | Update assignment relationships |
| PC-SD-006 | Data Dictionary | Reconcile assignment field definitions |
| PC-SD-007 | Database Constraints and Integrity Design | Define assignment integrity controls |
| PC-SD-008 | Physical Database Schema | Update proposed table and constraints |
| PC-SD-009 | Database Design Consistency Review | Update DCR-002 disposition |
| PC-SD-018 | Agent Management and Assignment Screen Specifications | Reconcile assignment interactions |
| PC-SD-029 | UI-to-Data Mapping Register | Map assignment fields and history views |
| PC-SD-030 | Role-Based Access Control and Permission Matrix | Confirm assignment permissions |
| PC-SD-031 | Business Workflow Status and Transition Matrix | Reconcile assignment statuses |
| PC-SD-035 | Data Model Relationship Decision Register | Record DMD-002 outcome |

## 18. Reconciliation and Validation Plan

The following activities are required before the model can be finalized:

1. Confirm the supported business record types eligible for assignment.
2. Confirm whether simultaneous multiple-agent assignments are permitted.
3. Confirm the agent profile relationship with User.
4. Review existing AgentAssignment fields in PC-SD-006.
5. Review the existing AgentAssignment relationships in PC-SD-005.
6. Define the target foreign-key structure.
7. Define uniqueness and effective-date constraints.
8. Reconcile assignment statuses with PC-SD-031.
9. Reconcile assignment actions with PC-SD-030.
10. Update the physical schema after the logical structure is agreed.
11. Review the corresponding UI-to-data mappings.
12. Record the final decision and affected document updates.

## 19. Recommendation and Decision Status

A dedicated AgentAssignment entity is recommended because it separates assignment history from the lifecycle of the underlying enquiry, lead, or opportunity.

For the initial scope, explicit foreign-key relationships to supported business record types are preferred for evaluation because they provide clearer referential integrity than an unrestricted generic entity reference.

The design should preserve previous assignments, record the assigning user, and maintain one active primary assignment per business record unless the business explicitly validates a different operating model.

**DMD-002 status: Proposed resolution documented – Pending business and technical validation.**

The proposed model must be reconciled with the existing ERD, data dictionary, constraints, physical schema, access matrix, and workflow matrix before implementation.

## 20. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 25 February 2027 | Initial agent assignment and reassignment data model proposal | Draft – For Design Review and Validation |

**End of Document**
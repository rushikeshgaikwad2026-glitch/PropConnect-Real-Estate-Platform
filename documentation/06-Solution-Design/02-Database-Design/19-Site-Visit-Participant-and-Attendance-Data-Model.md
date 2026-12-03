# Site Visit Participant and Attendance Data Model

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-047 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Logical Data Model Design Specification |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Date | 7 March 2027 |
| Status | Draft – For Design Review and Validation |
| Related Decision | DMD-012 – Site Visit Participant Relationship |
| Related Documents | PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-007, PC-SD-008, PC-SD-009, PC-SD-015, PC-SD-021, PC-SD-035, PC-SD-036, PC-SD-039, PC-SD-046 |

---

## 1. Purpose

This document proposes a data model for associating multiple participants with a SiteVisit record and maintaining their individual participation and attendance information.

The design aims to ensure that participant details are not restricted to a single customer or agent field on the SiteVisit entity.

It also supports attendance tracking, participant roles, visit-specific notes and historical preservation.

## 2. Business Context

A property site visit may involve multiple individuals.

Examples include:

- A customer interested in a property.
- A family member accompanying the customer.
- An assigned real estate agent.
- A property owner or seller.
- An authorized property representative.

A single SiteVisit record should represent the scheduled visit, while a separate participant association should represent the individuals involved.

This separation allows PropConnect to support multiple participants without adding repeated customer, agent or representative columns to the SiteVisit table.

The design concerns operational coordination and attendance recording. It does not establish property access rights, legal authority or participant identity verification.

## 3. Design Objectives

The proposed design should:

1. Support multiple participants for a single site visit.
2. Distinguish the participant's business role from their identity.
3. Record individual attendance status.
4. Preserve participant history when visits are rescheduled or cancelled.
5. Support customer, agent and property representative participation.
6. Avoid duplicating Party identity information.
7. Maintain referential integrity where technically possible.
8. Support visit-level and participant-level reporting.
9. Align with the existing SiteVisit screen specifications.
10. Maintain auditability of participation changes.

## 4. Existing Entity Review

The existing data model includes:

| Entity | Responsibility |
|---|---|
| SiteVisit | Stores visit scheduling and overall status |
| Customer | Represents the customer business role |
| Party | Stores shared individual identity information |
| AgentProfile | Represents an operational agent |
| Owner | Represents a property owner business role |
| Property | Represents the property being visited |
| User | Represents an application account |

PC-SD-021 includes participant-related functionality. The proposed model must reconcile with the existing SiteVisitParticipant entity identified in PC-SD-005.

## 5. Proposed SiteVisitParticipant Entity

### 5.1 Entity Description

SiteVisitParticipant represents the association between one SiteVisit and one participant.

Each participant record captures the individual's role and visit-specific attendance information.

A SiteVisit may have multiple SiteVisitParticipant records.

### 5.2 Proposed Attributes

| Attribute | Description |
|---|---|
| SiteVisitParticipantID | Unique participant association identifier |
| SiteVisitID | Reference to the associated SiteVisit |
| PartyID | Optional shared identity reference, where applicable |
| CustomerID | Optional Customer role reference |
| AgentProfileID | Optional AgentProfile reference |
| OwnerID | Optional Owner role reference |
| ParticipantRole | Role performed during the visit |
| AttendanceStatus | Participant-level attendance status |
| ResponseRecordedAt | Date and time attendance information was recorded |
| Notes | Visit-specific participant notes |
| CreatedAt | Record creation timestamp |
| CreatedByUserID | User responsible for creating the record |
| UpdatedAt | Last update timestamp |
| UpdatedByUserID | User responsible for the latest update |

The exact relationship structure requires reconciliation with PC-SD-036.

PartyID is proposed as the shared identity reference. Role-specific identifiers may be retained only where required for operational integrity and access to role-specific information.

The design should avoid storing multiple independent identity copies for the same participant.

## 6. Participant Roles

The following participant roles are proposed:

| Participant Role | Description |
|---|---|
| Customer | Customer interested in the property |
| Accompanying Person | Person accompanying the customer |
| Assigned Agent | Agent coordinating or attending the visit |
| Property Owner | Owner associated with the property |
| Property Representative | Representative recorded for property coordination |
| Other Authorized Participant | Other participant permitted by the business process |

The permitted participant roles must be confirmed during business validation.

An accompanying person may not necessarily have a Customer, Owner or AgentProfile record. The final identity-handling approach for such participants must be agreed before implementation.

## 7. Proposed Attendance Statuses

| Attendance Status | Description |
|---|---|
| Invited | Participant has been added to the visit |
| Confirmed | Participant has confirmed participation |
| Attended | Participant attended the visit |
| Not Attended | Participant did not attend |
| Cancelled | Participant's participation was cancelled |
| Not Required | Participant is no longer expected to participate |

These are proposed participant-level statuses.

They must remain separate from the overall SiteVisit status defined in PC-SD-031.

For example, a SiteVisit may be Completed while one participant has an attendance status of Not Attended.

## 8. Proposed Relationship Model

| Parent Entity | Child Entity | Cardinality | Description |
|---|---|---|---|
| SiteVisit | SiteVisitParticipant | 1 to 0..many | A visit may have multiple participants |
| Party | SiteVisitParticipant | 1 to 0..many | A party may participate in multiple visits |
| Customer | SiteVisitParticipant | 1 to 0..many | A customer may participate in multiple visits |
| AgentProfile | SiteVisitParticipant | 1 to 0..many | An agent may participate in multiple visits |
| Owner | SiteVisitParticipant | 1 to 0..many | An owner may participate in multiple visits |
| User | SiteVisitParticipant | 1 to 0..many | A user may record participation information |

The exact relationship between Party and the role-specific entities must follow the shared Party identity model.

## 9. Conceptual Entity Relationship Diagram

```mermaid id="sv7p3a"
erDiagram
    SITE_VISIT ||--o{ SITE_VISIT_PARTICIPANT : "includes"
    PARTY o|--o{ SITE_VISIT_PARTICIPANT : "participates"
    USER ||--o{ SITE_VISIT_PARTICIPANT : "records"

    SITE_VISIT {
        uuid SiteVisitID PK
        uuid PropertyID FK
        datetime ScheduledStartAt
        datetime ScheduledEndAt
        string SiteVisitStatus
    }

    SITE_VISIT_PARTICIPANT {
        uuid SiteVisitParticipantID PK
        uuid SiteVisitID FK
        uuid PartyID FK
        string ParticipantRole
        string AttendanceStatus
        datetime ResponseRecordedAt
        uuid CreatedByUserID FK
    }

    PARTY {
        uuid PartyID PK
        string DisplayName
        string Email
        string Phone
    }

    USER {
        uuid UserID PK
        string Username
        string AccountStatus
    }
```

The diagram shows the conceptual association. The final physical design must determine whether role-specific foreign keys or a separate participant identity structure are necessary.

## 10. Site Visit Participant Workflow

The proposed workflow is:

1. An authorized user creates or opens a SiteVisit.
2. The user identifies the required participants.
3. Existing Party or role records are selected where available.
4. A participant role is assigned.
5. The participant is added to the SiteVisit.
6. The attendance status is initially set according to the approved workflow.
7. Confirmation or attendance information is recorded.
8. Visit completion is updated independently at the SiteVisit level.
9. Participant attendance history remains associated with the visit.
10. Material changes are captured through the audit mechanism.

## 11. Participant Management Scenarios

| Scenario | Expected Behaviour |
|---|---|
| One customer attends | One customer participant record |
| Customer brings family member | Additional participant record |
| Agent attends | Agent participant record |
| Owner attends | Owner participant record |
| Owner representative attends | Representative participant record, subject to identity model |
| Participant cancels | Update participant attendance status |
| Visit rescheduled | Preserve visit identity and update scheduling details |
| Visit cancelled | Preserve participant records and apply appropriate visit lifecycle rules |
| Participant replaced | Retain the previous association history and record the replacement |

These scenarios are proposed operational behaviours and require validation.

## 12. Data Integrity and Validation Considerations

| Control | Proposed Behaviour |
|---|---|
| SiteVisit reference | Must reference an existing SiteVisit |
| Participant identity | Must reference an approved participant identity or role record |
| Participant role | Must use an approved role value |
| Attendance status | Must use an approved attendance value |
| Duplicate participant | Prevent unintended duplicate participation records |
| Role consistency | Participant role must align with the associated identity |
| Visit cancellation | Must not silently delete participant history |
| Audit | Material participant changes must be recorded |
| Identity consistency | Avoid duplicating Party identity information |

A participant uniqueness rule may be based on SiteVisitID and PartyID where PartyID is available.

The handling of participants without a Party record must be resolved before the physical schema is finalized.

## 13. Proposed Business Rules

| Rule ID | Business Rule |
|---|---|
| DMD-BR-151 | A SiteVisit may have multiple participant records. |
| DMD-BR-152 | Every SiteVisitParticipant record must reference an existing SiteVisit. |
| DMD-BR-153 | Each participant must have an identifiable participant reference or an approved alternative identity record. |
| DMD-BR-154 | Each participant record must have an approved ParticipantRole. |
| DMD-BR-155 | Participant attendance status must be maintained separately from SiteVisit status. |
| DMD-BR-156 | A participant may be associated with multiple SiteVisit records. |
| DMD-BR-157 | Duplicate active participation records for the same participant and visit must be prevented unless explicitly permitted. |
| DMD-BR-158 | Cancelling a participant's attendance must not delete the historical association. |
| DMD-BR-159 | SiteVisit cancellation must preserve participant history. |
| DMD-BR-160 | Material participant and attendance changes must be auditable. |
| DMD-BR-161 | Participant identity information must follow the shared Party identity design. |
| DMD-BR-162 | Attendance records must not be represented as proof of legal authority or property ownership. |

These are proposed model-specific rules and must be reconciled with PC-RA-005 before inclusion in the authoritative Business Rules Catalogue.

## 14. Reporting and Analytics Impact

The proposed model supports:

- Participants per site visit.
- Customer attendance history.
- Agent participation history.
- Owner and representative participation.
- Confirmed versus actual attendance.
- Participant cancellation trends.
- Site visit completion and attendance comparison.
- Repeated participation across different properties.

Reporting should distinguish scheduled participants from confirmed and actual attendees.

No attendance performance baseline or target is assumed.

## 15. Security and Privacy Considerations

Participant information may include personal contact information.

The design should:

- Restrict access to participant details.
- Avoid unnecessary duplication of identity and contact data.
- Apply role-based access controls.
- Restrict modification of attendance records to authorized users.
- Avoid storing sensitive identity documents unless explicitly approved and supported by the scope.
- Preserve relevant audit history.
- Apply approved data retention and privacy controls.

## 16. Open Design Questions

| Question ID | Question | Required Review |
|---|---|---|
| OP-001 | Can accompanying persons be recorded without an existing Party record? | Business and data model validation |
| OP-002 | Should every participant require PartyID? | Data model validation |
| OP-003 | Should participant role-specific foreign keys be retained? | Technical validation |
| OP-004 | Can a participant have more than one role in the same visit? | Business validation |
| OP-005 | What is the expected initial attendance status? | Workflow validation |
| OP-006 | Should participant attendance require a timestamp for all status changes? | Technical validation |
| OP-007 | How should participant changes be handled after visit completion? | Business validation |
| OP-008 | Should attendance history be stored in StatusHistory, AuditEvent or both? | Architecture validation |

## 17. Affected Design Artefacts

| Document ID | Document | Required Action |
|---|---|---|
| PC-SD-004 | Logical Data Model and Entity Catalogue | Confirm SiteVisitParticipant entity |
| PC-SD-005 | Entity Relationship Diagram | Update participant relationships |
| PC-SD-006 | Data Dictionary | Reconcile participant fields |
| PC-SD-007 | Database Constraints and Integrity Design | Define participant uniqueness and validation |
| PC-SD-008 | Physical Database Schema | Update participant table structure |
| PC-SD-009 | Database Design Consistency Review | Update DCR-012 disposition |
| PC-SD-015 | Customer Management Screen Specifications | Align customer participation context |
| PC-SD-021 | Site Visit Management Screen Specifications | Align participant and attendance features |
| PC-SD-030 | Role-Based Access Control and Permission Matrix | Confirm participant access |
| PC-SD-036 | Shared Party Identity and Business Role Data Model | Align participant identity |
| PC-SD-039 | Audit Event and Activity History Data Model | Align audit events |
| PC-SD-046 | Business Entity Status History Data Model | Align attendance status history |
| PC-SD-035 | Data Model Relationship Decision Register | Record DMD-012 outcome |

## 18. Reconciliation and Validation Plan

Before finalizing the model:

1. Confirm the participant types required in the initial release.
2. Determine how accompanying persons without existing records will be represented.
3. Confirm whether PartyID is mandatory.
4. Define the participant uniqueness rule.
5. Confirm participant role and attendance status values.
6. Reconcile participant attendance with overall SiteVisit status.
7. Confirm the interaction with StatusHistory and AuditEvent.
8. Update the logical data model and ERD.
9. Update the data dictionary and database constraints.
10. Reconcile the SiteVisit screen specifications.
11. Update the physical database schema.
12. Record the final decision in the data model decision register.

## 19. Recommendation and Decision Status

Retain SiteVisitParticipant as a dedicated association entity between SiteVisit and its participants.

Use the shared Party identity model where possible, while allowing the final design to accommodate participants who do not yet have an existing operational role record.

Maintain participant attendance independently from the overall SiteVisit lifecycle status.

Preserve participant history when attendance is cancelled or the visit is rescheduled.

**DMD-012 status: Proposed resolution documented – Pending business and technical validation.**

The design must be reconciled with the Party model, SiteVisit workflow, status history, audit model, data dictionary and physical schema before implementation.

## 20. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 7 March 2027 | Initial Site Visit Participant and Attendance Data Model | Draft – For Design Review and Validation |

**End of Document**
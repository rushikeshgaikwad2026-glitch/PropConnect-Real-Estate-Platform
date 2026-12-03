# Agent Profile and User Account Relationship Data Model

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-043 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Logical Data Model Design Specification |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Date | 3 March 2027 |
| Status | Draft – For Design Review and Validation |
| Related Decision | DMD-009 – Agent Profile and User Account Cardinality |
| Related Documents | PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-007, PC-SD-008, PC-SD-009, PC-SD-018, PC-SD-030, PC-SD-035, PC-SD-037 |

---

## 1. Purpose

This document proposes the relationship between the AgentProfile and User entities in PropConnect.

The design distinguishes an individual's operational identity as a real estate agent from their application login account.

The objective is to support agent operations without requiring every system user to be an agent or every recorded agent to have an application login.

## 2. Business Context

PropConnect supports internal real estate consultancy operations.

Different people may interact with the platform in different capacities:

- Real estate agents handle enquiries, leads, property coordination and follow-ups.
- Managers supervise operations and assign work.
- Operations coordinators maintain business records.
- Administrators manage application access and configuration.

An agent profile represents operational information used by business processes. A User record represents an account that can authenticate and access the application.

Treating these as the same entity could create unnecessary restrictions.

For example, a manager may require application access without being a real estate agent. Similarly, an agent may need to be recorded in operational records before receiving a login account.

## 3. Design Objectives

The proposed design should:

1. Separate agent operational profiles from login accounts.
2. Allow non-agent users to access the system.
3. Allow agent profiles to exist independently of login accounts.
4. Support linking an agent profile to a User account.
5. Prevent unintended duplicate links.
6. Support agent activation and deactivation.
7. Preserve historical agent assignments.
8. Maintain consistency with the role-based access model.
9. Support agent assignment and reassignment.
10. Maintain auditability of account and profile changes.

## 4. Entity Responsibilities

| Entity | Responsibility |
|---|---|
| User | Stores application account and authentication-related information |
| AgentProfile | Stores agent-specific operational information |
| Role | Defines the user's application role |
| UserRole | Associates users with application roles |
| AgentAssignment | Records assignment of an agent to an enquiry, lead or opportunity |

### 4.1 User Entity

User represents an individual application account.

It may contain:

- UserID
- Username
- Email
- AccountStatus
- LastLoginAt
- CreatedAt
- UpdatedAt

The User entity must not be restricted to agents.

### 4.2 AgentProfile Entity

AgentProfile represents the operational profile of an agent.

Proposed attributes include:

| Attribute | Description |
|---|---|
| AgentProfileID | Unique agent profile identifier |
| UserID | Optional reference to a linked User account |
| AgentCode | Unique operational agent reference |
| AgentDisplayName | Name used in operational records |
| AgentStatus | Operational availability status |
| ContactDetails | Agent contact information, subject to Party model reconciliation |
| JoiningDate | Optional date when the agent joined the organization |
| Notes | Additional operational information |
| CreatedAt | Record creation timestamp |
| UpdatedAt | Last update timestamp |

The exact fields must be reconciled with the existing data dictionary and shared Party identity design.

## 5. Proposed Cardinality

The recommended relationship is:

- A User may have zero or one AgentProfile.
- An AgentProfile may be linked to zero or one User.
- A User account may exist without an AgentProfile.
- An AgentProfile may exist without a User account.

This creates an optional one-to-one relationship between User and AgentProfile.

The design supports both operational-only agents and non-agent application users.

## 6. Proposed Entity Relationship Diagram

```mermaid
erDiagram
    USER o|--o| AGENT_PROFILE : "optionally linked to"
    AGENT_PROFILE ||--o{ AGENT_ASSIGNMENT : "receives"
    USER ||--o{ USER_ROLE : "has"
    ROLE ||--o{ USER_ROLE : "assigned through"

    USER {
        uuid UserID PK
        string Username
        string Email
        string AccountStatus
    }

    AGENT_PROFILE {
        uuid AgentProfileID PK
        uuid UserID FK
        string AgentCode
        string AgentDisplayName
        string AgentStatus
    }

    AGENT_ASSIGNMENT {
        uuid AgentAssignmentID PK
        uuid AgentProfileID FK
        uuid EnquiryID FK
        uuid LeadID FK
        uuid OpportunityID FK
    }

    USER_ROLE {
        uuid UserRoleID PK
        uuid UserID FK
        uuid RoleID FK
    }

    ROLE {
        uuid RoleID PK
        string RoleName
    }
```

The diagram represents the proposed relationship. It does not replace the detailed AgentAssignment design in PC-SD-037.

## 7. Business Scenarios

| Scenario | User Account | Agent Profile | Expected Behaviour |
|---|---|---|---|
| Manager | Yes | No | Can manage operations without being an agent |
| Administrator | Yes | No | Can administer the application |
| Active agent with login | Yes | Yes | Can access permitted agent functions |
| Agent without login | No | Yes | Can be maintained in operational records, subject to access controls |
| Operations coordinator | Yes | No | Can coordinate business operations |
| Deactivated agent | Optional | Yes | Must not receive new assignments when inactive |

These are proposed scenarios and require business validation.

## 8. Agent Account Linking

When an existing agent is given application access:

1. An authorized administrator creates or identifies the User account.
2. The agent's existing AgentProfile is located.
3. The User account is linked to the AgentProfile.
4. The system validates that neither record is already linked elsewhere.
5. The relationship is saved.
6. The change is recorded in the audit history.
7. Application permissions are controlled through the User's assigned roles.

The system must not create duplicate agent profiles merely because a login account is created.

## 9. Agent Deactivation and Account Deactivation

Agent operational status and application account status must remain separate.

| Situation | AgentProfile Status | User Account Status |
|---|---|---|
| Agent actively working | Active | Active, if linked |
| Agent temporarily unavailable | Inactive or unavailable status, subject to workflow design | May remain Active |
| Agent no longer operational | Inactive | May remain Active if another role applies |
| Login access withdrawn | May remain Active | Disabled |
| Agent profile exists without login | Active or inactive | No linked account |

Deactivating an agent must not automatically delete the User account.

Likewise, disabling an application account must not automatically erase the agent's operational history.

## 10. Agent Assignment Impact

PC-SD-037 defines AgentAssignment as the relationship between an agent and an operational business record.

The assignment should reference AgentProfile rather than relying exclusively on UserID.

This allows an operational agent to be represented independently of login access.

Before implementation, the assignment design must confirm:

- Whether only active agents can receive new assignments.
- Whether an inactive agent can remain on historical assignments.
- Whether reassignment requires an explicit reason.
- Whether a manager must authorize reassignment.
- How assignments are handled when an agent is deactivated.

Historical assignment records must be retained.

## 11. Data Integrity Controls

| Control | Proposed Behaviour |
|---|---|
| AgentProfile primary key | Uniquely identifies each agent profile |
| User foreign key | Optional and references an existing User |
| Unique User link | Prevents one User from being linked to multiple AgentProfiles |
| Unique AgentCode | Prevents duplicate operational agent references |
| Agent status validation | Restricts values to approved statuses |
| Account status validation | Follows User account status rules |
| Assignment validation | Prevents new assignments to ineligible agents |
| History preservation | Retains existing assignments after deactivation |
| Audit control | Captures material profile and linking changes |

A unique constraint on AgentProfile.UserID should apply to non-null values.

The database implementation must use the appropriate nullable unique constraint behaviour for the selected database engine.

## 12. Proposed Business Rules

| Rule ID | Business Rule |
|---|---|
| DMD-BR-106 | A User account may exist without an associated AgentProfile. |
| DMD-BR-107 | An AgentProfile may exist without an associated User account. |
| DMD-BR-108 | A User account may be linked to no more than one AgentProfile. |
| DMD-BR-109 | An AgentProfile may be linked to no more than one User account. |
| DMD-BR-110 | Agent operational status must be maintained independently of User account status. |
| DMD-BR-111 | Deactivating an AgentProfile must not delete its historical assignments. |
| DMD-BR-112 | New assignments must follow the approved agent eligibility rules. |
| DMD-BR-113 | Agent-to-User linking and unlinking must be auditable. |
| DMD-BR-114 | Application access must be controlled through User authentication and assigned permissions. |
| DMD-BR-115 | AgentProfile records must not be duplicated solely to accommodate multiple application roles. |

These are proposed model-specific rules and must be reconciled with PC-RA-005 before inclusion in the authoritative Business Rules Catalogue.

## 13. Security and Access Control Considerations

The design must align with PC-SD-030.

- User authentication must be managed independently of AgentProfile.
- AgentProfile access must follow the relevant application permissions.
- Only authorized administrators may link or unlink accounts.
- Agent operational records must remain available to authorized users after account deactivation.
- Sensitive account credentials must not be stored in AgentProfile.
- Changes to agent identity, status and account linkage must be auditable.

## 14. Application Impact Assessment

| Application Module | Expected Impact |
|---|---|
| User Administration | Manages login accounts independently |
| Agent Management | Maintains operational agent profiles |
| Agent Assignment | References AgentProfile |
| Dashboard | Displays agent-related operational summaries |
| Reporting | Supports agent performance reporting |
| Audit History | Tracks account and profile changes |

PC-SD-018 and PC-SD-025 must be reviewed to ensure the UI distinguishes user accounts from agent profiles.

## 15. Open Design Questions

| Question ID | Question | Required Review |
|---|---|---|
| OP-001 | Can an agent profile exist without a login account? | Business validation |
| OP-002 | Can a manager also have an AgentProfile? | Business validation |
| OP-003 | Should agent contact details come from Party or remain in AgentProfile? | Data model validation |
| OP-004 | Which roles may link or unlink agent accounts? | Access-control validation |
| OP-005 | Which statuses make an agent eligible for new assignments? | Workflow validation |
| OP-006 | Can a disabled User account remain linked to an active AgentProfile? | Business validation |
| OP-007 | Should AgentProfile contain a separate employment or engagement status? | Business validation |

## 16. Affected Design Artefacts

| Document ID | Document | Required Action |
|---|---|---|
| PC-SD-004 | Logical Data Model and Entity Catalogue | Confirm entity responsibilities |
| PC-SD-005 | Entity Relationship Diagram | Update User-AgentProfile cardinality |
| PC-SD-006 | Data Dictionary | Reconcile AgentProfile fields |
| PC-SD-007 | Database Constraints and Integrity Design | Define optional unique UserID constraint |
| PC-SD-008 | Physical Database Schema | Update AgentProfile schema |
| PC-SD-009 | Database Design Consistency Review | Update DCR-009 disposition |
| PC-SD-018 | Agent Management and Assignment Screen Specifications | Reconcile profile and account management |
| PC-SD-025 | Administrative Configuration and User Management Screen Specifications | Reconcile account administration |
| PC-SD-030 | Role-Based Access Control and Permission Matrix | Validate role separation |
| PC-SD-037 | Agent Assignment and Reassignment Data Model | Align assignment foreign key |
| PC-SD-035 | Data Model Relationship Decision Register | Record DMD-009 outcome |

## 17. Reconciliation and Validation Plan

Before finalizing the model:

1. Confirm optional one-to-one cardinality.
2. Confirm that non-agent users can exist without AgentProfile.
3. Confirm that agents can exist without User accounts.
4. Review AgentProfile contact attributes against the Party model.
5. Confirm agent eligibility and deactivation rules.
6. Validate the AgentAssignment foreign key.
7. Reconcile agent and user management screen specifications.
8. Update the ERD, data dictionary and physical schema.
9. Update the role-permission matrix where necessary.
10. Record the final decision in the data model decision register.

## 18. Recommendation and Decision Status

Maintain User and AgentProfile as separate entities with an optional one-to-one relationship.

This approach separates authentication and authorization from operational agent management and supports users who perform non-agent functions.

AgentAssignment should reference AgentProfile so that operational assignment history is independent of login-account status.

**DMD-009 status: Proposed resolution documented – Pending business and technical validation.**

The design must be reconciled with the shared Party model, AgentAssignment model, user administration screens, access-control matrix and physical database schema before implementation.

## 19. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 3 March 2027 | Initial Agent Profile and User Account Relationship Data Model | Draft – For Design Review and Validation |

**End of Document**
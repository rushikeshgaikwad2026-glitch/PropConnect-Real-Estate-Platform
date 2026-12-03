# Role-Based Access Control and Permission Matrix

## Document Control

| Attribute | Details |
|---|---|
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Document ID | PC-SD-030 |
| Document Name | Role-Based Access Control and Permission Matrix |
| Version | 1.0 |
| Date | 18 February 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Document Status | Draft – For Design Review |
| Related Documents | PC-PI-004, PC-PI-005, PC-BAP-003, PC-RA-003, PC-RA-005, PC-SD-002, PC-SD-004, PC-SD-010, PC-SD-025, PC-SD-028, PC-SD-029 |

---

## 1. Purpose

This document defines the proposed role-based access control model for PropConnect.

It establishes the relationship between application roles, business responsibilities, screen access and permitted operations.

The matrix is intended to guide:

- Application navigation visibility.
- Screen-level authorization.
- Record-level access.
- Create, read, update and delete permissions.
- Business workflow actions.
- Administrative access.
- Backend authorization.
- Security testing.

The permissions documented here are proposed design decisions and require business and technical validation before implementation.

## 2. Objectives

1. Establish a consistent access-control model.
2. Align permissions with business responsibilities.
3. Restrict sensitive operations to authorized roles.
4. Prevent unauthorized access to business records.
5. Separate routine operational access from administration.
6. Support controlled creation and modification of records.
7. Protect historical and audit information.
8. Provide a reference for backend authorization and QA testing.

## 3. Access Control Approach

PropConnect will use a proposed Role-Based Access Control (RBAC) approach.

Under this approach:

1. Users are assigned one or more roles.
2. Roles are associated with permissions.
3. Permissions control access to application functions.
4. Record-level rules further restrict access where required.
5. Backend services enforce authorization independently of the user interface.

The logical authorization model uses the following entities from the current data design:

- User
- Role
- Permission
- UserRole
- RolePermission

The physical implementation and permission granularity require technical validation.

## 4. Roles in Scope

| Role ID | Role Name | Primary Responsibility |
|---|---|---|
| ROLE-001 | Business Owner / Sponsor | Business oversight and management visibility |
| ROLE-002 | Sales Manager | Sales operations and team supervision |
| ROLE-003 | Real Estate Agent | Customer interaction and assigned operational activities |
| ROLE-004 | Operations Coordinator | Operational coordination and administrative support |
| ROLE-005 | System Administrator | Application administration and access configuration |

These roles are proposed application roles. Their final definitions, user assignments and separation of responsibilities require validation.

## 5. Permission Definitions

### 5.1 Standard Data Permissions

| Permission Code | Permission | Description |
|---|---|---|
| PERM-C | Create | Create a new record |
| PERM-R | Read | View a record |
| PERM-U | Update | Modify an existing record |
| PERM-D | Delete | Delete a record where permitted |
| PERM-X | Export | Export permitted information |
| PERM-A | Approve | Perform an explicitly authorized approval action |
| PERM-ASG | Assign | Assign records or work items |
| PERM-CFG | Configure | Change application or reference configuration |
| PERM-AUD | Audit View | View audit history |

### 5.2 Workflow Permissions

| Permission Code | Permission | Description |
|---|---|---|
| PERM-QUAL | Qualify | Perform lead qualification |
| PERM-STS | Change Status | Change a record's workflow status |
| PERM-SCH | Schedule | Schedule or reschedule an activity |
| PERM-OFF | Manage Offers | Create or update offers and counteroffers |
| PERM-CLS | Close | Perform an authorized closure action |
| PERM-RPT | View Reports | Access authorized reports and dashboards |

A workflow permission must be independently authorized. General update permission does not automatically grant approval, assignment, offer acceptance or closure authority.

## 6. Permission Notation

| Notation | Meaning |
|---|---|
| Y | Proposed permission |
| N | Not proposed |
| C | Conditional; depends on record ownership, assignment or business context |
| V | Requires business validation |
| — | Not applicable |

A permission marked Y is not a confirmed business approval. All entries remain proposed until reviewed.

## 7. Module-Level Role Permission Matrix

### 7.1 Dashboard and Reporting

| Module | Business Owner | Sales Manager | Agent | Operations Coordinator | System Administrator |
|---|---|---|---|---|---|
| Dashboard – View | Y | Y | Y | Y | Y |
| Management Dashboard | Y | Y | C | C | C |
| Reports and Analytics – View | Y | Y | C | C | C |
| Report Export | Y | Y | C | C | C |
| Report Configuration | V | V | N | N | C |

**Considerations:**

- Dashboard content should be relevant to the user's responsibilities.
- Agents should not automatically receive organization-wide performance information.
- Report access must respect record-level restrictions.
- System administration does not automatically imply business reporting access.

### 7.2 Property Management

| Operation | Business Owner | Sales Manager | Agent | Operations Coordinator | System Administrator |
|---|---|---|---|---|---|
| View Properties | Y | Y | C | Y | C |
| Create Property | C | Y | C | Y | N |
| Edit Property | C | Y | C | Y | N |
| Delete Property | V | V | N | V | N |
| Manage Property Images | C | Y | C | Y | N |
| View Property History | Y | Y | C | Y | C |

**Considerations:**

- Agents may access properties relevant to their assigned work.
- Property deletion requires a separately validated business policy.
- Record deactivation or archival may be preferable to permanent deletion.

### 7.3 Owner Management

| Operation | Business Owner | Sales Manager | Agent | Operations Coordinator | System Administrator |
|---|---|---|---|---|---|
| View Owners | Y | Y | C | Y | C |
| Create Owner | C | Y | C | Y | N |
| Edit Owner | C | Y | C | Y | N |
| Delete Owner | V | V | N | V | N |
| View Owner Properties | Y | Y | C | Y | C |

**Considerations:**

- Owner information may contain personal and contact details.
- Access should be limited to legitimate operational requirements.
- Property-owner relationships should be maintained consistently.

### 7.4 Customer Management

| Operation | Business Owner | Sales Manager | Agent | Operations Coordinator | System Administrator |
|---|---|---|---|---|---|
| View Customers | Y | Y | C | C | C |
| Create Customer | C | Y | Y | Y | N |
| Edit Customer | C | Y | C | C | N |
| Delete Customer | V | V | N | V | N |
| View Customer Preferences | Y | Y | C | C | C |
| Update Customer Preferences | C | Y | C | C | N |

**Considerations:**

- Agents should access customers relevant to their assignments or authorized operational responsibilities.
- Sensitive customer information should be protected.
- Customer deletion and retention rules require explicit business validation.

### 7.5 Enquiry Management

| Operation | Business Owner | Sales Manager | Agent | Operations Coordinator | System Administrator |
|---|---|---|---|---|---|
| View Enquiries | Y | Y | C | Y | C |
| Create Enquiry | C | Y | Y | Y | N |
| Edit Enquiry | C | Y | C | C | N |
| Assign Enquiry | C | Y | N | C | N |
| Change Enquiry Status | C | Y | C | C | N |
| Delete Enquiry | V | V | N | V | N |

**Considerations:**

- Enquiry assignment should follow the approved assignment policy.
- Agents should not be able to reassign work without authorization.
- Status changes must follow defined workflow rules.

### 7.6 Lead and Opportunity Management

| Operation | Business Owner | Sales Manager | Agent | Operations Coordinator | System Administrator |
|---|---|---|---|---|---|
| View Leads | Y | Y | C | C | C |
| Create Leads | C | Y | Y | C | N |
| Qualify Leads | C | Y | C | N | N |
| Update Leads | C | Y | C | C | N |
| View Opportunities | Y | Y | C | C | C |
| Create Opportunities | C | Y | C | N | N |
| Update Opportunities | C | Y | C | C | N |
| Delete Opportunities | V | V | N | N | N |
| View Opportunity Pipeline | Y | Y | C | C | C |

**Considerations:**

- Lead qualification and opportunity creation are distinct business actions.
- Agent access should be limited according to assigned responsibility.
- Opportunity stage changes must follow defined transition rules.

### 7.7 Agent Management and Assignment

| Operation | Business Owner | Sales Manager | Agent | Operations Coordinator | System Administrator |
|---|---|---|---|---|---|
| View Agent Profiles | Y | Y | C | C | C |
| Create Agent Profile | C | Y | N | C | N |
| Edit Agent Profile | C | Y | N | C | N |
| Assign Agents | C | Y | N | C | N |
| View Assignment Details | Y | Y | C | C | C |
| View Assignment History | Y | Y | C | C | C |
| Reassign Agent | C | Y | N | C | N |

**Considerations:**

- Agent assignment is proposed as a manager-directed or authorized coordination activity.
- Agents should not change their own assignments.
- Assignment history should remain available for audit and operational review.

### 7.8 Follow-up Management

| Operation | Business Owner | Sales Manager | Agent | Operations Coordinator | System Administrator |
|---|---|---|---|---|---|
| View Follow-ups | Y | Y | C | Y | C |
| Create Follow-ups | C | Y | Y | Y | N |
| Edit Follow-ups | C | Y | C | C | N |
| Complete Follow-ups | C | Y | C | C | N |
| View Overdue Follow-ups | Y | Y | C | Y | C |
| Delete Follow-ups | V | V | N | V | N |

**Considerations:**

- Agents should manage their permitted assigned activities.
- Managers and coordinators may require broader visibility.
- Historical follow-up records should not be silently removed.

### 7.9 Property Search and Matching

| Operation | Business Owner | Sales Manager | Agent | Operations Coordinator | System Administrator |
|---|---|---|---|---|---|
| Search Properties | Y | Y | Y | C | C |
| Apply Advanced Filters | Y | Y | Y | C | C |
| View Matching Results | Y | Y | C | C | C |
| Manage Search Criteria | C | Y | C | C | N |
| Create Shortlist | C | Y | Y | C | N |
| View Shortlists | Y | Y | C | C | C |
| Delete Shortlist Entries | V | C | C | N | N |

**Considerations:**

- Matching access should follow customer and property record permissions.
- Shortlisting does not reserve or block a property.
- Matching rules are business-driven and do not imply AI functionality.

### 7.10 Site Visit Management

| Operation | Business Owner | Sales Manager | Agent | Operations Coordinator | System Administrator |
|---|---|---|---|---|---|
| View Site Visits | Y | Y | C | Y | C |
| Schedule Site Visit | C | Y | C | Y | N |
| Reschedule Site Visit | C | Y | C | C | N |
| Cancel Site Visit | C | Y | C | C | N |
| Record Visit Feedback | C | Y | C | C | N |
| Manage Participants | C | Y | C | C | N |
| View Visit History | Y | Y | C | Y | C |

**Considerations:**

- Scheduling authority may be shared between agents and operations coordinators.
- Changes must preserve relevant visit history.
- Participant access should be limited to the required visit context.

### 7.11 Negotiation Management

| Operation | Business Owner | Sales Manager | Agent | Operations Coordinator | System Administrator |
|---|---|---|---|---|---|
| View Negotiations | Y | Y | C | C | C |
| Create Negotiation | C | Y | C | N | N |
| Update Negotiation | C | Y | C | N | N |
| Create Offer | C | Y | C | N | N |
| Create Counteroffer | C | Y | C | N | N |
| Record Negotiation Outcome | C | Y | C | N | N |
| View Offer History | Y | Y | C | C | C |
| Delete Offers | V | V | N | N | N |

**Considerations:**

- Offer creation and negotiation outcome recording must follow approved business rules.
- Previous offers must remain traceable.
- Offer acceptance does not establish legal completion or transaction closure.

### 7.12 Transaction Management

| Operation | Business Owner | Sales Manager | Agent | Operations Coordinator | System Administrator |
|---|---|---|---|---|---|
| View Transactions | Y | Y | C | C | C |
| Create Transaction | C | Y | N | C | N |
| Update Transaction | C | Y | N | C | N |
| Manage Milestones | C | Y | N | C | N |
| Manage Blockers | C | Y | C | C | N |
| Close Transaction | V | Y | N | C | N |
| View Transaction History | Y | Y | C | C | C |
| Delete Transaction | N | N | N | N | N |

**Considerations:**

- Transaction creation must follow eligibility rules.
- Transaction closure must follow approved completion criteria.
- Permanent transaction deletion is not proposed.
- Historical and milestone information must be preserved.

### 7.13 Administration

| Operation | Business Owner | Sales Manager | Agent | Operations Coordinator | System Administrator |
|---|---|---|---|---|---|
| View User List | C | C | N | N | Y |
| Create User | V | V | N | N | Y |
| Edit User | V | V | N | N | Y |
| Deactivate User | V | V | N | N | Y |
| Manage Roles | V | N | N | N | Y |
| Manage Permissions | N | N | N | N | Y |
| Assign User Roles | V | V | N | N | Y |
| Manage Reference Data | V | V | N | C | Y |
| Manage Application Settings | N | N | N | N | Y |
| View Administrative Audit History | C | C | N | N | Y |

**Considerations:**

- Administrative permissions must be separated from routine business operations.
- System administrators should not automatically receive unrestricted access to customer, negotiation or transaction data.
- High-impact administrative changes should be audited.
- Business-owner oversight of administrative access requires validation.

## 8. Record-Level Access Considerations

Module-level permissions alone are insufficient for records containing customer, owner and transaction information.

The following record-level access dimensions are proposed.

| Access Scope ID | Access Scope | Description |
|---|---|---|
| SCOPE-001 | Assigned Records | Records explicitly assigned to the current user |
| SCOPE-002 | Team Records | Records belonging to the user's authorized team |
| SCOPE-003 | Organization Records | Records within the authorized organization |
| SCOPE-004 | Related Records | Records accessible through an authorized business relationship |
| SCOPE-005 | Administrative Records | Records required for approved administration |
| SCOPE-006 | Restricted Records | Records requiring additional permission or explicit authorization |

### 8.1 Proposed Role Scope

| Role | Proposed Default Scope |
|---|---|
| Business Owner / Sponsor | Organization-level oversight, subject to data restrictions |
| Sales Manager | Authorized team and operational records |
| Real Estate Agent | Assigned and explicitly related records |
| Operations Coordinator | Operational records required for coordination |
| System Administrator | Administrative records and configuration |

Final scope rules must be defined for each entity and validated with business stakeholders.

## 9. Screen-Level Access Mapping

The following rules apply across the screen inventory.

| Screen Category | View | Create | Update | Delete |
|---|---|---|---|---|
| List screens | Based on module permission | Through authorized actions | Not normally performed directly | Not normally performed directly |
| Create screens | Based on module permission | Requires Create permission | Not applicable | Not applicable |
| Detail screens | Requires Read permission | Contextual actions only | Through authorized actions | Not normally available |
| Edit screens | Requires Read and Update permissions | Not applicable | Requires Update permission | Not applicable |
| History screens | Requires relevant history permission | N | N | N |
| Administrative screens | Requires administrative permission | Based on function | Based on function | Restricted |

The exact screen-to-permission mapping should be maintained in the authorization configuration and tested independently.

## 10. Authorization Enforcement Standards

### 10.1 Frontend

The frontend should:

- Hide unauthorized navigation items.
- Disable unauthorized actions where appropriate.
- Display clear access-denied feedback.
- Avoid exposing sensitive information in unauthorized views.
- Avoid relying on hidden buttons as the only security mechanism.

### 10.2 Backend

The backend must:

- Validate permissions for every protected operation.
- Validate record-level access.
- Reject unauthorized requests.
- Validate status transitions and business conditions.
- Prevent unauthorized changes through direct API calls.
- Apply consistent authorization across all application entry points.

### 10.3 Database

The database design should:

- Enforce referential integrity.
- Preserve required audit information.
- Support the approved access model.
- Restrict direct database access to authorized technical roles.
- Apply database-level controls where technically appropriate.

## 11. Separation of Duties

The following separation-of-duty controls are proposed for review:

| Control ID | Control | Rationale |
|---|---|---|
| SOD-001 | User administration should be separate from routine sales operations | Reduce unnecessary privilege |
| SOD-002 | Permission changes should be restricted to authorized administrators | Protect access configuration |
| SOD-003 | Offer acceptance and transaction closure should follow separate business conditions | Avoid inappropriate workflow shortcuts |
| SOD-004 | Agent assignment should be controlled by authorized managers or coordinators | Maintain assignment accountability |
| SOD-005 | Historical records should not be freely deleted by operational users | Preserve business traceability |
| SOD-006 | Administrative changes should be auditable | Support accountability |

These controls are design proposals and require validation against actual organizational responsibilities.

## 12. Access Denied and Exception Handling

| Scenario | Expected Behaviour |
|---|---|
| User opens an unauthorized screen | Display access-denied response |
| User calls a protected API without permission | Reject the request |
| User attempts to access an unauthorized record | Deny access without exposing restricted details |
| User attempts an unauthorized status transition | Reject the action and explain the permitted workflow where appropriate |
| User session is no longer valid | Redirect to the authentication workflow |
| User role has been deactivated | Apply the approved access revocation process |
| Permission configuration is unavailable | Fail securely for protected operations |

## 13. Audit Requirements

The following activities should be considered for audit logging:

- User creation and deactivation.
- Role creation and modification.
- User-role assignment changes.
- Permission configuration changes.
- Property creation and important updates.
- Customer information changes.
- Enquiry and lead assignment changes.
- Opportunity stage changes.
- Negotiation and offer updates.
- Transaction status and closure changes.
- Administrative configuration changes.

AuditEvent is the proposed logical data entity for audit information. Exact event attributes, retention requirements and access controls must be reconciled with the data design.

## 14. Permission Catalogue Governance

Permissions should use a consistent naming convention.

Illustrative examples:

| Permission ID | Permission Name | Description |
|---|---|---|
| PRM-001 | property.read | View permitted property records |
| PRM-002 | property.create | Create property records |
| PRM-003 | property.update | Update property records |
| PRM-004 | customer.read | View permitted customer records |
| PRM-005 | customer.create | Create customer records |
| PRM-006 | enquiry.assign | Assign enquiries |
| PRM-007 | lead.qualify | Qualify leads |
| PRM-008 | followup.create | Create follow-up activities |
| PRM-009 | sitevisit.schedule | Schedule site visits |
| PRM-010 | negotiation.offer.create | Create offers |
| PRM-011 | transaction.close | Close eligible transactions |
| PRM-012 | report.export | Export authorized reports |
| PRM-013 | user.manage | Manage application users |
| PRM-014 | role.manage | Manage application roles |
| PRM-015 | permission.manage | Manage permission definitions |
| PRM-016 | audit.view | View authorized audit history |

This is an initial naming proposal, not the complete permission catalogue. The final catalogue must cover all protected operations and align with the Permission entity and physical schema.

## 15. Security and Privacy Considerations

1. Apply least-privilege access.
2. Avoid granting broad access by default.
3. Restrict customer and owner information according to operational need.
4. Protect authentication and account-management operations.
5. Validate all protected operations on the backend.
6. Preserve required audit information.
7. Review access when user responsibilities change.
8. Revoke access when a user account is deactivated.
9. Avoid exposing sensitive record details through error messages.
10. Apply approved data retention and privacy requirements.

Applicable legal, privacy and security obligations must be confirmed through appropriate review rather than assumed by this document.

## 16. Open Decisions and Reconciliation Register

| Issue ID | Area | Open Question or Concern | Required Action | Status |
|---|---|---|---|---|
| RBAC-ISS-001 | Role definitions | Are the five proposed roles sufficient? | Validate stakeholder responsibilities | Open |
| RBAC-ISS-002 | Agent access | Should agents access only assigned records or selected team records? | Confirm record-level scope | Open |
| RBAC-ISS-003 | Manager access | Which organization-wide and team-wide records may managers view? | Confirm access boundaries | Open |
| RBAC-ISS-004 | Operations Coordinator | Which assignment, scheduling and transaction activities may this role perform? | Validate operational responsibilities | Open |
| RBAC-ISS-005 | Business Owner | Which administrative and sensitive business information should be visible? | Confirm oversight permissions | Open |
| RBAC-ISS-006 | System Administrator | Should administrative access be separated from business data access? | Confirm separation of duties | Open |
| RBAC-ISS-007 | Delete operations | Which records may be deleted, archived or deactivated? | Define retention and deletion policy | Open |
| RBAC-ISS-008 | Transaction closure | Who can authorize final closure? | Confirm workflow authority | Open |
| RBAC-ISS-009 | Export | Which reports and fields may each role export? | Define export permissions | Open |
| RBAC-ISS-010 | Audit history | Which roles may access business and administrative audit records? | Define audit visibility | Open |
| RBAC-ISS-011 | Permission granularity | Is module-level permission sufficient for all functions? | Review operation-level permissions | Open |
| RBAC-ISS-012 | Multiple roles | How should conflicting permissions from multiple roles be handled? | Define permission resolution rules | Open |

## 17. Acceptance Criteria

| AC ID | Acceptance Criterion |
|---|---|
| AC-RBAC-001 | Every application role has a documented business purpose. |
| AC-RBAC-002 | Every protected module has defined access permissions. |
| AC-RBAC-003 | Create, read, update and delete permissions are distinguishable. |
| AC-RBAC-004 | Workflow actions have explicit permissions. |
| AC-RBAC-005 | Record-level access is supported where required. |
| AC-RBAC-006 | Unauthorized frontend actions are not presented as available functions. |
| AC-RBAC-007 | Backend services enforce authorization independently. |
| AC-RBAC-008 | Administrative operations are restricted to authorized users. |
| AC-RBAC-009 | Required administrative and business changes are auditable. |
| AC-RBAC-010 | Access-denied responses do not expose restricted information. |
| AC-RBAC-011 | Role and permission assignments can be reviewed and maintained. |
| AC-RBAC-012 | The permission matrix is reconciled with the final role and permission data model. |

## 18. Conclusion

This document establishes the proposed role-based authorization model for PropConnect.

It defines five application roles, module-level permission expectations, record-level access considerations, administrative controls, audit requirements and unresolved authorization decisions.

The matrix is a design proposal and is not a confirmed organizational access policy.

Before implementation, the role definitions, permission catalogue, record-level scopes and sensitive workflow permissions must be validated and reconciled with the data model.

The next activity is to define the application-level workflow state and status transition matrix, ensuring that permissions, business rules and screen actions follow consistent operational workflows.

---

**End of Document**
# PG-013 – User and Access Administration Gap Analysis

| Document Attribute | Details |
|---|---|
| Document ID | PC-PA-070 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Process Group | PG-013 – User and Access Administration |
| Process IDs | PR-049 to PR-052 |
| Document Type | Process Gap Analysis |
| Version | 1.0 |
| Created Date | 08 January 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Status | Draft – For Analysis and Validation |
| Review Status | Pending Review |
| Approval Status | Pending Approval |

---

## 1. Purpose

The purpose of this document is to identify and assess gaps between the documented reference process for User and Access Administration and the proposed future-state process design for PropConnect.

The assessment examines how internal users are created, assigned roles, granted permissions, monitored, updated, suspended and deactivated.

It also evaluates authentication, authorization, role-based access control, record-level visibility, audit history, account security and administrative governance.

The findings will provide input to business requirements, functional requirements, security requirements, solution architecture and implementation planning.

## 2. Objectives

The objectives are to:

1. Compare the AS-IS User and Access Administration process with the proposed To-Be process.
2. Identify gaps in user onboarding and account creation.
3. Assess role and permission assignment requirements.
4. Identify gaps in access authorization and record-level visibility.
5. Evaluate authentication and account security requirements.
6. Assess user updates, suspension and deactivation.
7. Identify access review and audit requirements.
8. Evaluate administrator responsibilities and governance.
9. Identify security and operational risks.
10. Establish improvement priorities, validation questions and closure criteria.

## 3. Scope

### 3.1 In Scope

This assessment covers:

- Internal user account creation.
- User onboarding and activation.
- User identity and profile information.
- Role assignment.
- Permission assignment.
- Role-based access control.
- Record-level access considerations.
- Authentication and password security.
- Session and account security.
- User profile updates.
- Role changes and reassignment.
- Account suspension and deactivation.
- Access revocation.
- Administrator activities.
- Access history and audit logging.
- Periodic access review.
- Security-related exceptions and reporting.

### 3.2 Out of Scope

The following are outside the initial process scope unless separately approved:

- Public user registration.
- Direct buyer or tenant accounts.
- External property owner self-service accounts.
- Enterprise single sign-on integration.
- Third-party identity federation.
- Biometric authentication.
- Advanced privileged access management.
- External identity governance platforms.
- Security operations centre implementation.
- Formal cybersecurity certification.

These capabilities may be evaluated during solution design if business or security requirements justify them.

## 4. Reference Documents

| Reference | Document | Purpose |
|---|---|---|
| PC-PA-027 | AS-IS User and Access Administration Process Analysis | Current-state reference model |
| PC-PA-028 | AS-IS User and Access Administration BPMN | Current-state process diagram |
| PC-PA-042 | To-Be User and Access Administration Process Design | Future-state process design |
| PC-PA-055 | To-Be User and Access Administration BPMN | Future-state process diagram |
| PC-PA-056 | Gap Analysis Framework and Assessment Methodology | Gap assessment standards |
| PC-PA-057 | Consolidated Gap Register | Central gap tracking |
| PC-PA-004 | Stakeholder Identification and Analysis | Stakeholder roles |
| PC-PA-005 | Project Scope Statement | Project scope and boundaries |
| PC-PA-006 | Project Charter | Governance and project authorization reference |
| PC-PA-068 | PG-011 Transaction Management Gap Analysis | Transaction information access dependencies |
| PC-PA-069 | PG-012 Management Reporting Gap Analysis | Reporting access dependencies |

## 5. Process Overview

### 5.1 Process Group

**PG-013 – User and Access Administration**

This process group governs internal user accounts, roles, permissions and access throughout the user lifecycle.

The process is responsible for ensuring that users can perform their authorized business activities while protecting confidential information from unauthorized access.

### 5.2 Process Inventory

| Process ID | Process Name | Assessment Focus |
|---|---|---|
| PR-049 | User Account Creation and Onboarding | User registration and activation |
| PR-050 | Role and Permission Management | Role assignment and access authorization |
| PR-051 | User Account Maintenance and Deactivation | Profile changes, suspension and deactivation |
| PR-052 | Access Monitoring and Administration | Access review, audit and administrative oversight |

### 5.3 Process Trigger

The process may be triggered by:

- A new employee or internal user requiring platform access.
- A role change.
- A department or responsibility change.
- A permission request.
- A security incident.
- A user leaving the organization.
- An account suspension request.
- A periodic access review.
- An administrative configuration change.

### 5.4 Expected Process Outcome

The proposed process should ensure:

- Authorized user accounts.
- Controlled role assignment.
- Appropriate permissions.
- Secure authentication.
- Consistent account lifecycle management.
- Timely access changes and revocation.
- Traceable administrative actions.
- Restricted access to sensitive business information.
- Reliable user and access administration reporting.

## 6. Assessment Methodology

The assessment follows the methodology defined in PC-PA-056.

The steps include:

1. Review the AS-IS process.
2. Review the To-Be process.
3. Identify user lifecycle activities.
4. Compare access management capabilities.
5. Identify candidate gaps.
6. Assess security and operational impact.
7. Identify possible root-cause hypotheses.
8. Establish preliminary priorities.
9. Define improvement opportunities.
10. Identify validation questions and closure criteria.

### 6.1 Gap Categories

| Category | Description |
|---|---|
| Process | User lifecycle and administrative workflow |
| People and Responsibility | Account ownership and authorization |
| Technology and Automation | Authentication and access-control capabilities |
| Data and Information | User profile and permission information |
| Control and Governance | Access approval, audit and security controls |
| Reporting and Performance | Access monitoring and administration reporting |
| Integration and Dependency | Dependencies on business process groups |
| Customer Experience | Usability of authorized user access |

### 6.2 Priority Definitions

| Priority | Meaning |
|---|---|
| P1 – Critical | A gap creating significant unauthorized-access or account-security exposure |
| P2 – High | A gap with substantial access-control or operational impact |
| P3 – Medium | A gap affecting administrative efficiency or governance |
| P4 – Low | A limited improvement opportunity |

Priorities are preliminary and subject to validation.

## 7. AS-IS and To-Be Comparison

### 7.1 User Account Creation

**AS-IS Reference**

The reference process includes user account administration, but the exact onboarding information, approval requirements and activation conditions require validation.

**To-Be Reference**

The proposed process introduces structured account creation with required user details, role assignment and activation controls.

**Identified Difference**

A standardized onboarding and account activation workflow is required.

### 7.2 Role and Permission Assignment

**AS-IS Reference**

Different users may require different access depending on their responsibilities.

**To-Be Reference**

The future-state design introduces role-based access control and a defined permission model.

**Identified Difference**

A centralized role and permission structure is required to ensure consistent authorization.

### 7.3 Record-Level Access

**AS-IS Reference**

Different users may require access to different customer, property, enquiry and transaction records.

**To-Be Reference**

The proposed process considers record-level visibility in addition to general role permissions.

**Identified Difference**

Access rules must consider both the user's role and the business records the user is authorized to view or manage.

### 7.4 Authentication and Account Security

**AS-IS Reference**

Authentication and account security requirements require further definition.

**To-Be Reference**

The future-state design includes secure authentication, password protection and session management.

**Identified Difference**

Security requirements must be defined and incorporated into the solution.

### 7.5 User Account Maintenance

**AS-IS Reference**

User details and responsibilities may change over time.

**To-Be Reference**

The proposed process supports user profile updates and role changes.

**Identified Difference**

A controlled account maintenance process is required to ensure access reflects current responsibilities.

### 7.6 Account Suspension and Deactivation

**AS-IS Reference**

Account access may need to be removed when a user leaves the organization or no longer requires access.

**To-Be Reference**

The future-state design introduces controlled suspension and deactivation.

**Identified Difference**

A standardized account deactivation and access-revocation process is required.

### 7.7 Access Monitoring and Audit

**AS-IS Reference**

Administrative changes and access activities may require traceability.

**To-Be Reference**

The proposed design includes access history and audit logging.

**Identified Difference**

A consistent audit and access review framework is required.

### 7.8 Administrative Governance

**AS-IS Reference**

Administrative responsibilities and authorization boundaries require clarification.

**To-Be Reference**

The future-state design defines system administration activities and permission governance.

**Identified Difference**

Administrator responsibilities, approval authority and privileged access boundaries need formal definition.

## 8. Identified Candidate Gap Register

| Gap ID | Gap Title | Category | Priority |
|---|---|---|---|
| GAP-137 | Standardized User Onboarding and Account Creation | Process / Data | P2 |
| GAP-138 | Controlled User Identity and Account Verification | Security / Data | P2 |
| GAP-139 | Centralized Role Definition and Permission Management | Governance / Security | P1 |
| GAP-140 | Record-Level Access and Data Visibility Control | Security / Control | P1 |
| GAP-141 | Controlled Access Request and Approval Management | Process / Governance | P2 |
| GAP-142 | Secure Authentication and Password Management | Security / Technology | P1 |
| GAP-143 | Session Management and Account Protection | Security / Technology | P2 |
| GAP-144 | Standardized User Profile and Role Maintenance | Process / Data | P2 |
| GAP-145 | Timely Account Suspension and Access Revocation | Security / Control | P1 |
| GAP-146 | User Deactivation and Historical Record Preservation | Process / Data | P2 |
| GAP-147 | Administrative Activity Audit and Traceability | Control / Governance | P2 |
| GAP-148 | Periodic User Access Review and Recertification | Governance / Control | P2 |
| GAP-149 | Privileged Administrator Access Governance | Security / Governance | P1 |
| GAP-150 | User Access Monitoring and Administration Reporting | Reporting / Performance | P3 |

**Total candidate gaps: 14**

### 8.1 Preliminary Priority Distribution

| Priority | Count |
|---|---:|
| P1 – Critical | 5 |
| P2 – High | 8 |
| P3 – Medium | 1 |
| P4 – Low | 0 |

The P1 classifications are preliminary risk-based assessments. They should be confirmed through security and business validation.

## 9. Detailed Gap Analysis

### GAP-137 – Standardized User Onboarding and Account Creation

**Category:** Process / Data  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

A standardized user onboarding process is required to capture user information, establish account identity and activate authorized access.

**AS-IS Consideration**

The reference process includes account administration, but required onboarding information and activation rules need further definition.

**To-Be Expectation**

The future-state design provides structured account creation and activation.

**Business Impact**

- Incomplete user records.
- Inconsistent account creation.
- Incorrect role assignment.
- Administrative rework.

**Possible Root Cause Hypotheses**

- Missing onboarding data requirements.
- Undefined account activation criteria.
- Inconsistent account creation procedures.

**Recommended Improvement**

Define the onboarding workflow, mandatory user attributes and activation conditions.

**Closure Criteria**

- User information requirements are documented.
- Account creation responsibilities are defined.
- Role assignment is controlled.
- Activation conditions are established.
- Duplicate account handling is defined.

### GAP-138 – Controlled User Identity and Account Verification

**Category:** Security / Data  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

The platform requires a reliable method to associate accounts with the intended internal users.

**AS-IS Consideration**

User identity information and account ownership require appropriate validation.

**To-Be Expectation**

The future-state process establishes unique user identity information and controlled account activation.

**Business Impact**

- Duplicate accounts.
- Incorrect account ownership.
- Unauthorized account creation.
- Difficulty tracing user activities.

**Possible Root Cause Hypotheses**

- Missing unique account identification rules.
- Insufficient account verification.
- Inconsistent user information.

**Recommended Improvement**

Define unique account identifiers, identity verification requirements and account ownership rules.

**Closure Criteria**

- Unique account identification is established.
- User identity verification requirements are documented.
- Account ownership is traceable.
- Duplicate account prevention is implemented.
- Verification responsibilities are assigned.

### GAP-139 – Centralized Role Definition and Permission Management

**Category:** Governance / Security  
**Priority:** P1 – Critical  
**Status:** Candidate – Pending Validation

**Gap Description**

The platform requires a centralized role and permission model to control the actions users can perform.

**AS-IS Consideration**

Users may perform different business activities according to their responsibilities.

**To-Be Expectation**

The proposed process introduces role-based access control with a defined role-permission matrix.

**Business Impact**

- Unauthorized actions.
- Inconsistent access assignment.
- Excessive permissions.
- Difficulty maintaining access governance.

**Possible Root Cause Hypotheses**

- Undefined role definitions.
- Missing permission catalogue.
- Inconsistent access assignment.
- Lack of centralized permission governance.

**Recommended Improvement**

Define the role catalogue, permission catalogue and role-permission matrix.

Potential internal roles include:

- Business Owner / Sponsor.
- Sales Manager.
- Real Estate Agent.
- Operations Coordinator.
- System Administrator.

Final roles and permissions require validation.

**Closure Criteria**

- Roles are documented.
- Permissions are defined by business function.
- Role-permission mapping is approved.
- Unauthorized actions are prevented.
- Permission changes are traceable.

### GAP-140 – Record-Level Access and Data Visibility Control

**Category:** Security / Control  
**Priority:** P1 – Critical  
**Status:** Candidate – Pending Validation

**Gap Description**

General role permissions may not be sufficient to control visibility of individual business records.

**AS-IS Consideration**

Users may need access to only specific enquiries, customers, properties or transactions according to their responsibilities.

**To-Be Expectation**

The proposed process supports record-level visibility and access restrictions.

**Business Impact**

- Exposure of confidential information.
- Unauthorized viewing or modification.
- Inappropriate access to customer details.
- Reduced control over business records.

**Possible Root Cause Hypotheses**

- Missing record ownership rules.
- No record-level access model.
- Role permissions applied too broadly.

**Recommended Improvement**

Define record-level access rules in addition to role-based permissions.

Potential access dimensions include:

- Assigned user.
- Assigned agent.
- Managerial responsibility.
- Business function.
- Record ownership.
- Administrative responsibility.

**Closure Criteria**

- Record-level access requirements are documented.
- Visibility rules are defined.
- Unauthorized record access is restricted.
- Access behaviour is tested for each role.
- Administrative exceptions are governed.

### GAP-141 – Controlled Access Request and Approval Management

**Category:** Process / Governance  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

Access requests and permission changes require a defined authorization process.

**AS-IS Consideration**

Account creation and access changes may require business authorization.

**To-Be Expectation**

The future-state design provides controlled access assignment and role changes.

**Business Impact**

- Unapproved access.
- Inconsistent permission changes.
- Lack of accountability.
- Difficulty investigating access decisions.

**Possible Root Cause Hypotheses**

- Undefined approval authority.
- Missing access request workflow.
- Inconsistent permission-change documentation.

**Recommended Improvement**

Define access request, approval, implementation and recording procedures.

**Closure Criteria**

- Access request categories are defined.
- Approval responsibilities are documented.
- Role changes require appropriate authorization.
- Request and approval history is retained.
- Emergency access changes have defined controls.

### GAP-142 – Secure Authentication and Password Management

**Category:** Security / Technology  
**Priority:** P1 – Critical  
**Status:** Candidate – Pending Validation

**Gap Description**

The platform requires secure authentication and password management to protect user accounts.

**AS-IS Consideration**

Authentication requirements require further definition.

**To-Be Expectation**

The future-state design includes secure login, password protection and account security controls.

**Business Impact**

- Unauthorized account access.
- Credential compromise.
- Exposure of sensitive business information.
- Security incidents.

**Possible Root Cause Hypotheses**

- Undefined authentication standards.
- Inadequate password controls.
- Missing account protection requirements.

**Recommended Improvement**

Define authentication requirements, secure password storage, password reset procedures and account protection controls.

Passwords must never be stored in plaintext. Secure, purpose-built password hashing must be used.

**Closure Criteria**

- Authentication requirements are documented.
- Password storage uses secure hashing.
- Password reset is controlled.
- Credential exposure is prevented.
- Security behaviour is tested.

### GAP-143 – Session Management and Account Protection

**Category:** Security / Technology  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

The platform requires session controls to reduce unauthorized access from unattended or compromised sessions.

**AS-IS Consideration**

Session duration, logout behaviour and account protection requirements require clarification.

**To-Be Expectation**

The future-state design includes session management and security controls.

**Business Impact**

- Unauthorized use of unattended sessions.
- Continued access after account changes.
- Increased exposure from compromised devices.

**Possible Root Cause Hypotheses**

- Undefined session timeout rules.
- Missing session invalidation requirements.
- Inconsistent logout behaviour.

**Recommended Improvement**

Define session expiry, logout, session invalidation and account protection requirements.

**Closure Criteria**

- Session timeout rules are documented.
- Logout behaviour is established.
- Sessions can be invalidated where required.
- Account security events are traceable.
- Session behaviour is tested.

### GAP-144 – Standardized User Profile and Role Maintenance

**Category:** Process / Data  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

User profiles and assigned roles require controlled updates when responsibilities change.

**AS-IS Consideration**

User information and responsibilities may change during employment.

**To-Be Expectation**

The future-state process supports profile maintenance and role reassignment.

**Business Impact**

- Outdated user information.
- Incorrect permissions.
- Inappropriate access after role changes.
- Administrative inconsistencies.

**Possible Root Cause Hypotheses**

- No standardized profile maintenance workflow.
- Missing role-change controls.
- Inconsistent update responsibility.

**Recommended Improvement**

Define profile update rules, role reassignment procedures and permission recalculation requirements.

**Closure Criteria**

- Profile attributes are documented.
- Update permissions are defined.
- Role changes trigger appropriate access updates.
- Changes are recorded.
- Historical user information is preserved where required.

### GAP-145 – Timely Account Suspension and Access Revocation

**Category:** Security / Control  
**Priority:** P1 – Critical  
**Status:** Candidate – Pending Validation

**Gap Description**

The platform requires a controlled process to suspend accounts and revoke access when users no longer require access or when security conditions require it.

**AS-IS Consideration**

Access may need to be removed following role changes, employment changes or security incidents.

**To-Be Expectation**

The future-state design supports account suspension and access revocation.

**Business Impact**

- Former users retaining access.
- Unauthorized system activity.
- Continued exposure of confidential information.
- Security and governance risks.

**Possible Root Cause Hypotheses**

- Undefined account suspension triggers.
- Delayed administrative action.
- Missing access-revocation procedures.

**Recommended Improvement**

Define suspension triggers, authorized roles, response expectations and revocation procedures.

**Closure Criteria**

- Suspension triggers are documented.
- Authorized suspension roles are identified.
- Access is revoked according to approved rules.
- Active sessions are handled appropriately.
- Suspension and revocation history is retained.

### GAP-146 – User Deactivation and Historical Record Preservation

**Category:** Process / Data  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

User deactivation must remove access without unnecessarily deleting business history associated with that user.

**AS-IS Consideration**

Historical activities may remain relevant after a user leaves the organization.

**To-Be Expectation**

The future-state process preserves relevant historical records while preventing inactive accounts from accessing the platform.

**Business Impact**

- Loss of historical accountability.
- Broken activity references.
- Incomplete operational history.
- Inappropriate deletion of business information.

**Possible Root Cause Hypotheses**

- Confusion between account deactivation and record deletion.
- Missing user lifecycle rules.
- No historical reference preservation policy.

**Recommended Improvement**

Define deactivation, archival, record ownership reassignment and historical reference rules.

**Closure Criteria**

- Deactivation rules are documented.
- Access is removed.
- Relevant historical records are retained.
- Record ownership can be reassigned where required.
- Audit history remains traceable.

### GAP-147 – Administrative Activity Audit and Traceability

**Category:** Control / Governance  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

Administrative and access-related actions require traceable history.

**AS-IS Consideration**

Account creation, role changes, permission updates and deactivation may require accountability.

**To-Be Expectation**

The proposed process records important administrative changes and access events.

**Business Impact**

- Difficulty investigating security incidents.
- Limited accountability.
- Incomplete administrative history.
- Reduced governance.

**Possible Root Cause Hypotheses**

- Missing audit event definitions.
- Inconsistent administrative logging.
- No standard audit review process.

**Recommended Improvement**

Define audit events, logging attributes, access restrictions and retention requirements.

**Closure Criteria**

- Relevant administrative events are identified.
- User and timestamp details are captured.
- Permission changes are traceable.
- Audit records are protected from unauthorized alteration.
- Audit history can be reviewed by authorized roles.

### GAP-148 – Periodic User Access Review and Recertification

**Category:** Governance / Control  
**Priority:** P2 – High  
**Status:** Candidate – Pending Validation

**Gap Description**

User permissions require periodic review to ensure they remain appropriate for current responsibilities.

**AS-IS Consideration**

Access needs may change as users move between responsibilities or leave the organization.

**To-Be Expectation**

The future-state design supports access monitoring and administrative review.

**Business Impact**

- Accumulation of unnecessary permissions.
- Inappropriate access.
- Increased security exposure.
- Reduced governance visibility.

**Possible Root Cause Hypotheses**

- No periodic access review schedule.
- Missing permission ownership.
- No review evidence.

**Recommended Improvement**

Establish a periodic access review process with defined reviewers, review frequency and remediation tracking.

**Closure Criteria**

- Review frequency is approved.
- Review responsibilities are assigned.
- Access decisions are recorded.
- Unnecessary permissions can be removed.
- Review completion is traceable.

### GAP-149 – Privileged Administrator Access Governance

**Category:** Security / Governance  
**Priority:** P1 – Critical  
**Status:** Candidate – Pending Validation

**Gap Description**

System administrator permissions require specific governance because privileged access may affect user accounts, permissions and business information.

**AS-IS Consideration**

Administrative responsibilities and permission boundaries require clarification.

**To-Be Expectation**

The future-state design defines administrator roles and controlled administrative capabilities.

**Business Impact**

- Excessive administrative privileges.
- Unauthorized configuration changes.
- Inappropriate access to business records.
- Difficulty identifying privileged actions.

**Possible Root Cause Hypotheses**

- Undefined privileged roles.
- Excessive administrator permissions.
- Missing separation of responsibilities.
- Inadequate administrative audit controls.

**Recommended Improvement**

Define privileged roles, administrative permission boundaries and audit requirements.

Administrative access should not automatically grant unrestricted business-record visibility.

**Closure Criteria**

- Privileged roles are documented.
- Administrative permissions are limited to defined responsibilities.
- High-impact actions are traceable.
- Administrative access is reviewed.
- Separation of responsibilities is considered.

### GAP-150 – User Access Monitoring and Administration Reporting

**Category:** Reporting / Performance  
**Priority:** P3 – Medium  
**Status:** Candidate – Pending Validation

**Gap Description**

Management requires visibility into user accounts, role assignments, inactive accounts and administrative activities.

**AS-IS Consideration**

Access administration information may require consolidation for management review.

**To-Be Expectation**

The proposed process supports access monitoring and administration reporting.

**Business Impact**

- Limited access oversight.
- Difficulty identifying inactive accounts.
- Reduced visibility into permission changes.
- Administrative reporting effort.

**Possible Root Cause Hypotheses**

- No standardized access reporting.
- Missing user account status indicators.
- Limited access review visibility.

**Recommended Improvement**

Define access administration dashboards and reports.

Potential report information includes:

- Active users.
- Inactive users.
- Suspended accounts.
- Role distribution.
- Recent permission changes.
- Pending access requests.
- Completed access reviews.
- Administrative activity history.

**Closure Criteria**

- Access reporting requirements are documented.
- Account statuses are reportable.
- Administrative changes can be reviewed.
- Report access is restricted.
- Reporting definitions are approved.

## 10. Root Cause Analysis

The following root causes are hypotheses requiring validation.

| Root Cause ID | Potential Root Cause | Related Gaps |
|---|---|---|
| PG013-RCA-001 | User onboarding requirements may not be standardized | GAP-137 |
| PG013-RCA-002 | Account identity and verification rules may be insufficiently defined | GAP-138 |
| PG013-RCA-003 | Role and permission governance may not be centralized | GAP-139 |
| PG013-RCA-004 | Record-level visibility rules may not be formally defined | GAP-140 |
| PG013-RCA-005 | Access request and approval responsibilities may be unclear | GAP-141 |
| PG013-RCA-006 | Authentication and credential security requirements may require further definition | GAP-142 |
| PG013-RCA-007 | Session security requirements may not be standardized | GAP-143 |
| PG013-RCA-008 | User profile and role maintenance may lack controlled workflows | GAP-144 |
| PG013-RCA-009 | Account suspension and access revocation may lack defined triggers | GAP-145 |
| PG013-RCA-010 | Account deactivation and historical record preservation may not be differentiated | GAP-146 |
| PG013-RCA-011 | Administrative actions may lack consistent audit controls | GAP-147 |
| PG013-RCA-012 | Periodic access review responsibilities may not be established | GAP-148 |
| PG013-RCA-013 | Privileged administrator access may lack sufficient governance | GAP-149 |
| PG013-RCA-014 | Access monitoring and reporting requirements may not be standardized | GAP-150 |

## 11. Business Impact Assessment

| Impact Area | Potential Impact | Related Gaps |
|---|---|---|
| Information Security | Unauthorized access to business information | GAP-139, GAP-140, GAP-142, GAP-145 |
| User Administration | Inconsistent account creation and maintenance | GAP-137, GAP-138, GAP-144 |
| Operational Continuity | Incorrect access following role changes | GAP-144, GAP-145 |
| Data Confidentiality | Exposure of customer and transaction information | GAP-140, GAP-149 |
| Governance | Uncontrolled permission assignment | GAP-141, GAP-148 |
| Auditability | Difficulty tracing administrative actions | GAP-147 |
| Historical Integrity | Loss of business activity history | GAP-146 |
| Administrative Oversight | Limited visibility into user access | GAP-150 |
| Security Management | Excessive privileged access | GAP-149 |

## 12. Recommended Improvement Roadmap

| Improvement ID | Improvement Area | Related Gaps | Recommended Action |
|---|---|---|---|
| PG013-IMP-001 | User Onboarding | GAP-137 | Define onboarding and account creation workflow |
| PG013-IMP-002 | Identity Verification | GAP-138 | Establish unique account identity and verification rules |
| PG013-IMP-003 | Role and Permission Governance | GAP-139 | Establish role catalogue and permission matrix |
| PG013-IMP-004 | Record-Level Security | GAP-140 | Define record visibility and access rules |
| PG013-IMP-005 | Access Request Governance | GAP-141 | Define authorization and approval workflow |
| PG013-IMP-006 | Authentication Security | GAP-142 | Establish secure authentication requirements |
| PG013-IMP-007 | Session Security | GAP-143 | Define session and account protection rules |
| PG013-IMP-008 | User Maintenance | GAP-144 | Standardize profile and role updates |
| PG013-IMP-009 | Access Revocation | GAP-145 | Define account suspension and revocation procedures |
| PG013-IMP-010 | Account Deactivation | GAP-146 | Preserve historical records during deactivation |
| PG013-IMP-011 | Administrative Audit | GAP-147 | Establish administrative audit requirements |
| PG013-IMP-012 | Access Review | GAP-148 | Introduce periodic permission reviews |
| PG013-IMP-013 | Privileged Access Governance | GAP-149 | Define administrator access boundaries |
| PG013-IMP-014 | Access Reporting | GAP-150 | Create access monitoring reports |

### 12.1 Suggested Implementation Sequence

**Security Foundation**

- Role catalogue.
- Permission catalogue.
- Authentication requirements.
- Record-level access rules.
- Privileged administrator controls.

**User Lifecycle Management**

- User onboarding.
- Identity verification.
- Access request approval.
- User profile maintenance.
- Suspension and deactivation.

**Governance and Monitoring**

- Administrative audit.
- Periodic access reviews.
- Access monitoring reports.
- Governance and accountability.

Security requirements should be considered foundational to the initial release rather than postponed as optional enhancements.

## 13. Cross-Process Dependencies

PG-013 supports access control across the entire PropConnect platform.

| Process Group | Access Management Dependency | Related Gaps |
|---|---|---|
| PG-001 Property Acquisition and Management | Property record visibility and update permissions | GAP-139, GAP-140 |
| PG-002 Property Owner and Seller Management | Owner and representative information access | GAP-140 |
| PG-003 Customer Management | Customer profile visibility and modification permissions | GAP-140 |
| PG-004 Enquiry Management | Enquiry assignment and access permissions | GAP-139, GAP-140 |
| PG-005 Lead and Opportunity Management | Lead and opportunity access control | GAP-140 |
| PG-006 Agent Assignment and Coordination | Agent responsibility and management access | GAP-139, GAP-140 |
| PG-007 Follow-up Management | Activity ownership and follow-up permissions | GAP-140 |
| PG-008 Property Search and Matching | Search and matching information access | GAP-140 |
| PG-009 Site Visit Management | Visit schedule and customer information access | GAP-140 |
| PG-010 Negotiation Management | Commercial negotiation information access | GAP-140, GAP-149 |
| PG-011 Transaction Management | Transaction and milestone information access | GAP-140, GAP-149 |
| PG-012 Management Reporting | Dashboard and report visibility | GAP-140, GAP-150 |

### 13.1 Critical Security Dependencies

1. Every internal user should have a defined account identity.
2. Every user should be assigned an authorized role.
3. Role permissions should determine permitted system actions.
4. Record-level restrictions should control access to relevant business records.
5. Administrative access should be limited to defined responsibilities.
6. User deactivation should remove access without deleting relevant business history.
7. Administrative changes should remain traceable.
8. Reporting permissions should align with the central access-control model.

## 14. Requirement Implications

| Requirement Area | Expected Requirement Implication | Related Gaps |
|---|---|---|
| User Onboarding | System should support controlled user account creation | GAP-137 |
| Identity Verification | System should maintain unique and verified user identities | GAP-138 |
| Role Management | System should support a controlled role-permission model | GAP-139 |
| Record-Level Access | System should enforce record visibility restrictions | GAP-140 |
| Access Requests | System should support controlled access authorization | GAP-141 |
| Authentication | System should provide secure authentication | GAP-142 |
| Session Management | System should enforce session security rules | GAP-143 |
| User Maintenance | System should support controlled profile and role changes | GAP-144 |
| Access Revocation | System should support timely suspension and revocation | GAP-145 |
| Account Deactivation | System should preserve relevant historical records | GAP-146 |
| Audit Logging | System should maintain administrative change history | GAP-147 |
| Access Reviews | System should support periodic access review | GAP-148 |
| Administrator Governance | System should restrict privileged administrative actions | GAP-149 |
| Access Reporting | System should provide user and access monitoring reports | GAP-150 |

Formal functional and non-functional requirement IDs will be assigned during requirements analysis.

## 15. Security and Access Governance Considerations

### 15.1 Role-Based Access Control

The proposed solution should use a centralized role-permission model.

Permissions should be defined by business action rather than relying only on broad user categories.

Potential permission types include:

- View.
- Create.
- Edit.
- Assign.
- Reassign.
- Approve.
- Export.
- Deactivate.
- Configure.
- Administer.

### 15.2 Record-Level Access

Role-based permissions should be supplemented by record-level visibility where necessary.

For example:

- An agent may access assigned enquiries and related customer information.
- A sales manager may require visibility across the sales team's operational records.
- An operations coordinator may require access to relevant coordination records.
- A system administrator may administer accounts and configuration without automatically receiving unrestricted access to every business record.

The final rules require business and security validation.

### 15.3 Authentication and Credential Protection

The solution should consider:

- Secure password hashing.
- Controlled password reset.
- Authentication failure handling.
- Session expiration.
- Logout and session invalidation.
- Secure handling of authentication tokens.
- Protection against common authentication vulnerabilities.

The specific implementation controls will be defined during solution design and security analysis.

### 15.4 Account Lifecycle

The user account lifecycle should distinguish:

1. Requested.
2. Pending Approval.
3. Created.
4. Active.
5. Suspended.
6. Deactivated.

These are proposed lifecycle states and require confirmation.

Account suspension and deactivation should not delete historical business records or activity references.

### 15.5 Audit and Governance

The system should retain appropriate information about:

- Account creation.
- Role assignment.
- Permission changes.
- Account suspension.
- Account reactivation.
- Account deactivation.
- Administrative configuration changes.
- Access review decisions.

Audit access should itself be controlled.

## 16. Data and Information Requirements

| Data Group | Example Attributes |
|---|---|
| User Identity | User ID, name, email, employee reference |
| Account Information | Username, account status, creation date |
| User Profile | Contact information, department, designation |
| Role Information | Role ID, role name, role status |
| Permission Information | Permission ID, action, resource |
| Role Assignment | User ID, role ID, assignment date |
| Access Request | Request ID, requested role, reason |
| Approval Information | Approver, decision, approval date |
| Record-Level Access | Record type, record reference, access rule |
| Authentication | Authentication status, security event reference |
| Session Information | Session reference, creation and expiry timestamps |
| Account Lifecycle | Status, suspension reason, deactivation date |
| Audit Information | Actor, action, timestamp, affected record |
| Access Review | Reviewer, review date, decision |
| Administration | Administrator reference, configuration change |

Sensitive credentials, such as plaintext passwords, must not be stored in user profile or audit records.

## 17. Validation Questions

### 17.1 User Onboarding

- PG013-OQ-001: Who is authorized to request a new user account?
- PG013-OQ-002: Who approves account creation?
- PG013-OQ-003: Which user details are mandatory?
- PG013-OQ-004: What verification is required before activation?
- PG013-OQ-005: Can an account be created before a role is assigned?

### 17.2 Roles and Permissions

- PG013-OQ-006: Which internal roles are required for the initial release?
- PG013-OQ-007: Who approves changes to the role catalogue?
- PG013-OQ-008: Which permissions belong to each role?
- PG013-OQ-009: Can users have multiple roles?
- PG013-OQ-010: Are temporary or delegated permissions required?
- PG013-OQ-011: Which actions require additional approval?

### 17.3 Record-Level Access

- PG013-OQ-012: Should agents access only records assigned to them?
- PG013-OQ-013: What records should sales managers access across their teams?
- PG013-OQ-014: What information should operations coordinators access?
- PG013-OQ-015: Should system administrators have restricted access to business records?
- PG013-OQ-016: Are there any records requiring additional confidentiality restrictions?

### 17.4 Authentication and Security

- PG013-OQ-017: What authentication method is required for the initial release?
- PG013-OQ-018: What password policy should apply?
- PG013-OQ-019: Is multi-factor authentication required?
- PG013-OQ-020: What session timeout behaviour is required?
- PG013-OQ-021: How should repeated unsuccessful login attempts be handled?
- PG013-OQ-022: What password reset and recovery procedures are required?

### 17.5 User Maintenance and Deactivation

- PG013-OQ-023: Who can update user profiles?
- PG013-OQ-024: Who approves role changes?
- PG013-OQ-025: What events trigger account suspension?
- PG013-OQ-026: How quickly must access be revoked following an approved deactivation request?
- PG013-OQ-027: How should records owned by a deactivated user be reassigned?
- PG013-OQ-028: Should suspended users be eligible for reactivation?

### 17.6 Audit and Administration

- PG013-OQ-029: Which administrative actions require audit logging?
- PG013-OQ-030: How long should audit records be retained?
- PG013-OQ-031: How frequently should access reviews occur?
- PG013-OQ-032: Who performs periodic access reviews?
- PG013-OQ-033: Which administrator actions require additional approval?
- PG013-OQ-034: What access administration reports are required?

## 18. Assumptions

| Assumption ID | Description | Status |
|---|---|---|
| PG013-ASM-001 | The initial release will primarily support internal organizational users | Working Assumption |
| PG013-ASM-002 | Public user registration is outside the initial scope | Scope Assumption |
| PG013-ASM-003 | User accounts will be associated with defined roles | Proposed |
| PG013-ASM-004 | Role-based access control will form the foundation of authorization | Proposed |
| PG013-ASM-005 | Record-level access restrictions may be required | To Be Validated |
| PG013-ASM-006 | Account deactivation will preserve relevant historical records | Proposed |
| PG013-ASM-007 | Administrative actions will be subject to audit requirements | Proposed |
| PG013-ASM-008 | Authentication implementation details will be finalized during solution design | Working Assumption |

## 19. Constraints

| Constraint ID | Description |
|---|---|
| PG013-CON-001 | Access permissions must align with approved business responsibilities |
| PG013-CON-002 | Sensitive customer and transaction information must be protected |
| PG013-CON-003 | Passwords must not be stored in plaintext |
| PG013-CON-004 | Deactivated accounts must not retain active access |
| PG013-CON-005 | Historical business records must remain traceable after user deactivation |
| PG013-CON-006 | Administrative privileges must be restricted to defined responsibilities |
| PG013-CON-007 | Reporting access must align with the central permission model |
| PG013-CON-008 | External user accounts are not assumed for the initial release |

## 20. Risks

| Risk ID | Risk Description | Potential Impact | Proposed Mitigation |
|---|---|---|---|
| PG013-RSK-001 | Excessive permissions assigned to users | Unauthorized access | Apply least-privilege principles |
| PG013-RSK-002 | Incorrect role assignment | Inappropriate system actions | Introduce controlled role approval |
| PG013-RSK-003 | Record-level access is not enforced | Confidential data exposure | Define and test record visibility rules |
| PG013-RSK-004 | Weak authentication controls | Account compromise | Apply secure authentication standards |
| PG013-RSK-005 | Delayed account deactivation | Former users retain access | Establish timely revocation procedures |
| PG013-RSK-006 | Historical records are deleted during deactivation | Loss of accountability | Separate account lifecycle from record retention |
| PG013-RSK-007 | Administrator access is excessive | Privileged misuse | Restrict and audit administrator permissions |
| PG013-RSK-008 | Access reviews are not performed | Unnecessary permissions remain active | Establish periodic access reviews |
| PG013-RSK-009 | Audit history is incomplete | Difficult security investigation | Define and test audit events |

## 21. Gap Validation and Closure Approach

Each candidate gap should be reviewed with the appropriate business and technical stakeholders.

Validation should confirm:

1. Whether the capability is required.
2. Whether the proposed To-Be design addresses the need.
3. Whether the permission model supports business responsibilities.
4. Whether security controls are sufficient.
5. Whether account lifecycle activities are clearly defined.
6. Whether administrative responsibilities are appropriate.
7. Whether the proposed priority reflects business risk.
8. Whether the solution can be implemented within project scope.

### 21.1 Gap Status

| Status | Meaning |
|---|---|
| Candidate | Identified through process comparison |
| Pending Validation | Awaiting business review |
| Validated | Confirmed by the appropriate reviewer |
| Accepted | Accepted for solution planning |
| Deferred | Recognized but planned for a later phase |
| Rejected | Determined not to be a valid gap |
| Closed | Addressed and closure criteria satisfied |

All GAP-137 to GAP-150 records currently remain candidate gaps pending validation.

## 22. Consolidated Findings

The PG-013 assessment identifies 14 candidate gaps across account onboarding, identity verification, role and permission management, record-level access, authentication, session security, user maintenance, access revocation, account deactivation, auditability and administrative governance.

The most important improvement themes are:

1. Establishing a centralized role and permission model.
2. Enforcing record-level visibility controls.
3. Implementing secure authentication and session management.
4. Introducing controlled user onboarding and access approval.
5. Ensuring timely account suspension and access revocation.
6. Preserving business history after account deactivation.
7. Maintaining administrative audit history.
8. Establishing periodic access reviews.
9. Restricting and monitoring privileged administrator access.
10. Providing access administration reporting.

These capabilities are foundational to protecting the business information managed by PropConnect.

## 23. Traceability Summary

| Business Objective | Related Gap Areas |
|---|---|
| OBJ-001 – Centralize Property Information | GAP-139, GAP-140 |
| OBJ-002 – Improve Customer Information Management | GAP-139, GAP-140 |
| OBJ-003 – Improve Enquiry and Lead Tracking | GAP-139, GAP-140 |
| OBJ-004 – Improve Follow-up Management | GAP-139, GAP-140 |
| OBJ-005 – Improve Agent Coordination | GAP-139, GAP-140, GAP-144 |
| OBJ-006 – Standardize Site Visit Coordination | GAP-140 |
| OBJ-007 – Improve Negotiation and Transaction Tracking | GAP-140, GAP-149 |
| OBJ-008 – Improve Management Reporting | GAP-140, GAP-150 |
| OBJ-009 – Reduce Manual Operational Effort | GAP-137, GAP-141, GAP-144, GAP-150 |

## 24. Consolidated Gap Register Update

The following records should be added to PC-PA-057.

| Gap ID | Process Group | Gap Title | Priority | Status |
|---|---|---|---|---|
| GAP-137 | PG-013 | Standardized User Onboarding and Account Creation | P2 | Candidate |
| GAP-138 | PG-013 | Controlled User Identity and Account Verification | P2 | Candidate |
| GAP-139 | PG-013 | Centralized Role Definition and Permission Management | P1 | Candidate |
| GAP-140 | PG-013 | Record-Level Access and Data Visibility Control | P1 | Candidate |
| GAP-141 | PG-013 | Controlled Access Request and Approval Management | P2 | Candidate |
| GAP-142 | PG-013 | Secure Authentication and Password Management | P1 | Candidate |
| GAP-143 | PG-013 | Session Management and Account Protection | P2 | Candidate |
| GAP-144 | PG-013 | Standardized User Profile and Role Maintenance | P2 | Candidate |
| GAP-145 | PG-013 | Timely Account Suspension and Access Revocation | P1 | Candidate |
| GAP-146 | PG-013 | User Deactivation and Historical Record Preservation | P2 | Candidate |
| GAP-147 | PG-013 | Administrative Activity Audit and Traceability | P2 | Candidate |
| GAP-148 | PG-013 | Periodic User Access Review and Recertification | P2 | Candidate |
| GAP-149 | PG-013 | Privileged Administrator Access Governance | P1 | Candidate |
| GAP-150 | PG-013 | User Access Monitoring and Administration Reporting | P3 | Candidate |

### 24.1 Process Coverage Update

| Process Group | Assessment Document | Coverage Status |
|---|---|---|
| PG-013 – User and Access Administration | PC-PA-070 | Assessment Prepared – Validation Pending |

The master register should be updated with these records while preserving all previously allocated gap IDs.

## 25. Review and Approval

| Review Role | Responsibility | Status |
|---|---|---|
| Business Analyst | Prepare and maintain gap assessment | Prepared |
| Business Owner / Sponsor | Validate business access governance | Pending |
| Sales Manager / Process Owner | Review role and operational access needs | Pending |
| System Administrator | Review technical administration and access controls | Pending |
| Project Manager / Delivery Lead | Review delivery and implementation implications | Pending |

### Document Approval

| Approval Attribute | Details |
|---|---|
| Document ID | PC-PA-070 |
| Version | 1.0 |
| Approval Status | Pending Approval |
| Approved By | To Be Confirmed |
| Approval Date | To Be Confirmed |

---

**End of Document**
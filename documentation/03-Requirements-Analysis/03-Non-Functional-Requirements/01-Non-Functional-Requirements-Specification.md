

# Non-Functional Requirements Specification

## PropConnect – Real Estate Consultancy Operations Management Platform

---

## 1. Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-RA-004 |
| Document Name | Non-Functional Requirements Specification |
| Project Name | PropConnect |
| Client Organization | Vaishnavi Realty |
| Business Domain | Residential Real Estate Consultancy |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 14 January 2027 |
| Last Updated | 14 January 2027 |
| Document Status | Draft – For Analysis and Validation |
| Review Status | Pending Review |
| Approval Status | Pending Business and Technical Validation |
| Classification | Project Documentation |

### 1.1 Version History

| Version | Date | Author | Description |
|---|---|---|---|
| 1.0 | 14 January 2027 | Rushikesh Gaikwad | Initial non-functional requirements specification. |

### 1.2 Review and Approval

| Role | Responsibility | Name | Status |
|---|---|---|---|
| Business Owner / Sponsor | Business quality expectations | To be confirmed | Pending |
| Business Analyst | Requirements preparation | Rushikesh Gaikwad | Prepared |
| Development Lead | Technical feasibility review | To be confirmed | Pending |
| QA Lead | Quality and testability review | To be confirmed | Pending |
| System Administrator | Security and operational review | To be confirmed | Pending |

---

## 2. Purpose

This document defines the non-functional requirements for the PropConnect platform.

Non-functional requirements specify the quality attributes, operational conditions, security expectations and technical constraints that the solution must satisfy.

The requirements in this document will guide:

- Application architecture and technology decisions.
- Security and access-control design.
- User interface and usability design.
- Application performance planning.
- Data integrity and reliability controls.
- Availability and recovery planning.
- Compatibility and responsive design.
- Maintainability and supportability.
- Testing and quality assurance.
- Deployment and operational readiness.

The NFRs complement the Functional Requirements Document (PC-RA-003). They do not replace or duplicate the functional behaviour defined there.

## 3. Scope

### 3.1 In-Scope Quality Attributes

The following quality areas are covered:

1. Performance and response time.
2. Security and access protection.
3. Usability and accessibility.
4. Availability and reliability.
5. Data integrity and consistency.
6. Privacy and data protection.
7. Compatibility and responsiveness.
8. Maintainability and supportability.
9. Scalability and capacity.
10. Auditability and traceability.
11. Backup and recovery.
12. Error handling and operational monitoring.
13. Data retention and archival.
14. Localization and time handling.

### 3.2 Out of Scope

The following are not defined as committed capabilities in this specification:

- Guaranteed 24-hour availability.
- A fixed infrastructure or cloud provider.
- A specific programming language or framework.
- A specific database product.
- A formal disaster recovery service-level agreement.
- Native mobile application performance.
- Advanced artificial intelligence processing.
- External marketplace integration performance.
- Payment processing security requirements.

These may be considered during architecture and implementation planning if the approved scope changes.

---

## 4. NFR Definition and Prioritization Standards

### 4.1 Requirement ID Convention

All non-functional requirements use the prefix `NFR-`.

Examples:

- NFR-001
- NFR-002
- NFR-003

### 4.2 Priority Definitions

| Priority | Description |
|---|---|
| Must Have | Essential quality or control requirement for the initial release. |
| Should Have | Important requirement that should be implemented where feasible. |
| Could Have | Desirable enhancement that may be deferred. |
| Won't Have – Initial Release | Not included in the initial release. |

### 4.3 Requirement Status

| Status | Description |
|---|---|
| Draft | Initially documented. |
| Under Review | Awaiting stakeholder or technical review. |
| Validated | Reviewed and confirmed. |
| Approved | Formally accepted. |
| Deferred | Postponed to a future release. |
| Rejected | Not accepted. |

All requirements in this document are initially Draft.

### 4.4 Measurement Principles

Each NFR should be measurable or objectively assessable wherever practical.

Measurement values proposed in this document are initial acceptance recommendations, not established service commitments.

Final thresholds must be reviewed against:

- Expected user volume.
- Expected business data volume.
- Hosting and infrastructure capability.
- Application architecture.
- Business criticality.
- Implementation budget.
- Operational support arrangements.

---

# 5. Performance Requirements

Performance requirements define how efficiently the application should respond to user actions and process business information.

| ID | Requirement | Measurement / Acceptance Criteria | Priority |
|---|---|---|---|
| NFR-001 | The application shall provide responsive interaction for common user operations. | Common actions such as opening a dashboard or viewing a record should complete within 3 seconds under the agreed normal test load. | Must Have |
| NFR-002 | The application shall execute standard business record searches efficiently. | Standard searches should return results within 3 seconds under the agreed normal test load. | Must Have |
| NFR-003 | The application shall support efficient retrieval of paginated business records. | Initial and subsequent result pages should load within 3 seconds under the agreed normal test load. | Must Have |
| NFR-004 | The application shall process routine business record creation and updates within an acceptable response time. | Standard save and update operations should complete within 3 seconds under the agreed normal test load. | Must Have |
| NFR-005 | The application shall generate standard operational summaries within an acceptable time. | Standard dashboard summaries should load within 5 seconds under the agreed normal test load. | Should Have |
| NFR-006 | The application shall avoid unnecessary repeated data retrieval during normal navigation. | Performance testing should identify and address avoidable duplicate requests and inefficient data loading. | Should Have |
| NFR-007 | The application shall provide appropriate feedback during operations that require longer processing. | Users should receive a visible processing indicator or equivalent feedback for operations exceeding the agreed interaction threshold. | Must Have |
| NFR-008 | The application shall support efficient filtering and sorting of business records. | Agreed search and filtering test scenarios should complete within defined performance thresholds. | Should Have |

### 5.1 Performance Measurement Conditions

Performance testing should define:

- Representative test data volume.
- Concurrent user assumptions.
- Network conditions.
- Browser and device conditions.
- Application environment.
- Test execution method.
- Response-time measurement points.

The proposed response-time values should be confirmed during technical design and performance testing.

---

# 6. Security Requirements

Security requirements protect user accounts, business records and sensitive operational information.

| ID | Requirement | Measurement / Acceptance Criteria | Priority |
|---|---|---|---|
| NFR-009 | The application shall require authentication before access to protected business functionality. | Unauthenticated users must not access protected application pages or business data. | Must Have |
| NFR-010 | The application shall enforce role-based access control. | Users must only access functions permitted by their assigned roles. | Must Have |
| NFR-011 | The application shall enforce applicable record-level access restrictions. | Users must not access restricted records through direct navigation, search, API requests or other access paths. | Must Have |
| NFR-012 | The application shall protect user credentials using secure password storage practices. | Passwords must never be stored or logged in plaintext. Approved secure password hashing practices must be used. | Must Have |
| NFR-013 | The application shall protect data transmitted between the browser and application services. | Production traffic must use HTTPS with an appropriately configured TLS connection. | Must Have |
| NFR-014 | The application shall protect against common web application security vulnerabilities. | Security testing should cover relevant OWASP risks, including injection, broken access control and cross-site scripting. | Must Have |
| NFR-015 | The application shall manage authenticated sessions securely. | Session expiry, logout and session invalidation behaviour must be tested. | Must Have |
| NFR-016 | The application shall restrict privileged administrative operations to authorized users. | Unauthorized attempts to perform administrative operations must be denied. | Must Have |
| NFR-017 | The application shall protect sensitive information from unnecessary exposure. | Sensitive values must not be exposed in URLs, application logs or unauthorized responses. | Must Have |
| NFR-018 | The application shall maintain secure configuration practices. | Production configuration must not expose credentials, secrets or administrative settings. | Must Have |
| NFR-019 | The application shall provide protection against repeated unauthorized authentication attempts. | An agreed rate-limiting or account-protection control must be implemented and tested. | Should Have |
| NFR-020 | The application shall support periodic review of access permissions. | Authorized administrators should be able to review current users, roles and access assignments. | Should Have |

### 6.1 Security Design Considerations

Security design should consider:

- Authentication and session management.
- Authorization and least privilege.
- Secure password handling.
- Input validation.
- Protection against common web vulnerabilities.
- Secure error handling.
- Administrative access restrictions.
- Sensitive data exposure.
- Secure configuration and secrets management.
- Access revocation.
- Security event logging.

The final security control set should be assessed during solution design.

---

# 7. Usability and Accessibility Requirements

Usability requirements ensure that internal users can perform their work efficiently and understand the application's behaviour.

| ID | Requirement | Measurement / Acceptance Criteria | Priority |
|---|---|---|---|
| NFR-021 | The application shall provide a consistent user interface across functional modules. | Common navigation, layout patterns and interaction conventions should be maintained. | Must Have |
| NFR-022 | The application shall use clear and understandable labels for business fields and actions. | Business terminology should be reviewed for clarity and consistency. | Must Have |
| NFR-023 | The application shall provide clear validation messages when user input is invalid. | Messages should identify the affected field or issue and indicate the corrective action where possible. | Must Have |
| NFR-024 | The application shall provide understandable confirmation feedback after successful user operations. | Successful create, update, assignment and status-change operations should provide visible confirmation. | Must Have |
| NFR-025 | The application shall provide a consistent navigation structure. | Users should be able to navigate between related modules without unnecessary navigation complexity. | Must Have |
| NFR-026 | The application shall minimize unnecessary data entry. | Relevant existing customer, property and business record information should be reusable where appropriate. | Should Have |
| NFR-027 | The application shall support keyboard navigation for essential operations. | Key workflows should be operable using a keyboard without requiring pointer-only interaction. | Should Have |
| NFR-028 | The application shall provide accessible text labels and meaningful control names. | Essential controls should expose understandable labels to assistive technologies. | Should Have |
| NFR-029 | The application shall use visual indicators that do not rely on colour alone. | Status and validation information should also be represented through text or another distinguishable indicator. | Should Have |
| NFR-030 | The application shall provide a consistent experience across supported modules. | Common components and interaction patterns should be used where appropriate. | Must Have |

### 7.1 Accessibility Considerations

The application should consider relevant WCAG 2.2 Level AA guidance during design and testing.

Assessment should cover:

- Text alternatives and labels.
- Keyboard accessibility.
- Focus visibility.
- Colour contrast.
- Form labels and instructions.
- Error identification.
- Responsive content.
- Accessible navigation.
- Screen-reader compatibility for essential workflows.

Formal accessibility conformance remains subject to a dedicated assessment.

---

# 8. Availability and Reliability Requirements

| ID | Requirement | Measurement / Acceptance Criteria | Priority |
|---|---|---|---|
| NFR-031 | The application shall operate reliably during its agreed business operating periods. | Availability expectations must be defined and monitored after the hosting environment is selected. | Must Have |
| NFR-032 | The application shall handle unexpected errors without causing unnecessary loss of user data. | Error scenarios should be tested to verify safe failure behaviour. | Must Have |
| NFR-033 | The application shall preserve successfully committed business record changes. | Committed records must remain available after normal navigation, session changes and application restart. | Must Have |
| NFR-034 | The application shall prevent incomplete operations from creating inconsistent business records. | Failed or interrupted transactions should not leave partially committed data where atomic processing is required. | Must Have |
| NFR-035 | The application shall provide appropriate error messages when an operation cannot be completed. | Error messages must be understandable and must not expose technical secrets. | Must Have |
| NFR-036 | The application shall support controlled recovery after an application failure. | Recovery procedures should be documented and tested in the agreed environment. | Should Have |
| NFR-037 | The application shall handle temporary service interruptions gracefully. | Users should receive clear feedback and be able to retry appropriate operations safely. | Should Have |
| NFR-038 | The application shall maintain consistent business record relationships during routine operations. | Referential integrity and relationship consistency should be verified through testing. | Must Have |

### 8.1 Reliability Considerations

Reliability assessment should consider:

- Application errors.
- Database connectivity failures.
- Interrupted user sessions.
- Failed record updates.
- Concurrent record changes.
- Partial transaction processing.
- Service restarts.
- Recovery procedures.

---

# 9. Data Integrity and Consistency Requirements

| ID | Requirement | Measurement / Acceptance Criteria | Priority |
|---|---|---|---|
| NFR-039 | The application shall maintain unique identifiers for major business record types. | Duplicate primary references must not be permitted. | Must Have |
| NFR-040 | The application shall maintain valid relationships between related business records. | Invalid references must be prevented through appropriate validation and data integrity controls. | Must Have |
| NFR-041 | The application shall validate mandatory business information before committing relevant records. | Required fields must be checked according to approved business rules. | Must Have |
| NFR-042 | The application shall maintain consistent status values across applicable modules. | Configured status definitions must be used consistently. | Must Have |
| NFR-043 | The application shall preserve relevant historical information when business records are updated. | Required history must remain accessible to authorized users. | Must Have |
| NFR-044 | The application shall prevent unauthorized or accidental deletion of protected business records. | Deletion controls must be tested for relevant record types and roles. | Must Have |
| NFR-045 | The application shall support identification of potential duplicate business records. | Configured duplicate detection scenarios should be tested against representative data. | Should Have |
| NFR-046 | The application shall maintain consistency between transaction-related information and associated business records. | Relationship and milestone consistency should be verified during testing. | Must Have |
| NFR-047 | The application shall maintain appropriate creation and modification metadata. | Relevant records should retain created-by, created-date, modified-by and modified-date information. | Must Have |

---

# 10. Privacy and Data Protection Requirements

| ID | Requirement | Measurement / Acceptance Criteria | Priority |
|---|---|---|---|
| NFR-048 | The application shall collect and maintain only business information necessary for its intended functions. | Data fields should be reviewed for business necessity. | Must Have |
| NFR-049 | The application shall restrict personal information to authorized users. | Access to customer and owner information must follow approved access rules. | Must Have |
| NFR-050 | The application shall avoid exposing unnecessary personal information in reports and dashboards. | Reports should display only information required for their intended purpose. | Must Have |
| NFR-051 | The application shall support recording relevant communication preferences and consent information where applicable. | Consent and preference information should be retrievable by authorized users. | Should Have |
| NFR-052 | The application shall support appropriate data retention and archival controls. | Retention and archival rules must be defined before production deployment. | Must Have |
| NFR-053 | The application shall protect sensitive information during data export. | Export permissions and exported information must follow applicable access controls. | Must Have |
| NFR-054 | The application shall support correction of inaccurate business information by authorized users. | Authorized corrections should preserve relevant change history. | Must Have |

### 10.1 Privacy Considerations

Privacy design should consider:

- Purpose limitation.
- Data minimization.
- Access restrictions.
- Secure storage and transmission.
- Consent and communication preferences where applicable.
- Retention and archival.
- Data correction.
- Export controls.
- Incident response.
- Applicable Indian data protection obligations.

Legal applicability and compliance obligations must be reviewed by appropriate qualified professionals.

---

# 11. Compatibility and Responsiveness Requirements

| ID | Requirement | Measurement / Acceptance Criteria | Priority |
|---|---|---|---|
| NFR-055 | The application shall support agreed modern desktop web browsers. | Browser compatibility testing must be completed for the selected supported browser versions. | Must Have |
| NFR-056 | The application shall provide a responsive layout for supported screen sizes. | Essential business workflows should remain usable on supported desktop, tablet and mobile browser viewports. | Must Have |
| NFR-057 | The application shall maintain consistent functionality across supported browsers. | Core functional test scenarios should pass on the agreed browser matrix. | Must Have |
| NFR-058 | The application shall avoid unnecessary horizontal scrolling in common supported screen layouts. | Essential forms, tables and navigation should adapt to the supported viewport sizes. | Should Have |
| NFR-059 | The application shall support consistent date, time and currency presentation. | Configured formats should be applied consistently across relevant modules. | Must Have |

### 11.1 Initial Compatibility Considerations

The proposed browser coverage includes:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox.

Specific versions and support policy will be confirmed during technical design.

The initial application is a responsive web platform. Native mobile applications are not included in the initial scope.

---

# 12. Maintainability and Supportability Requirements

| ID | Requirement | Measurement / Acceptance Criteria | Priority |
|---|---|---|---|
| NFR-060 | The application shall use a maintainable and modular solution structure. | Functional modules should have clear responsibilities and manageable dependencies. | Must Have |
| NFR-061 | The application shall support controlled configuration of business master data. | Authorized configuration changes should not require unnecessary code modifications. | Should Have |
| NFR-062 | The application shall use consistent naming and coding conventions. | Development review should verify compliance with agreed standards. | Must Have |
| NFR-063 | The application shall maintain appropriate technical documentation. | Architecture, configuration and deployment documentation should be available. | Should Have |
| NFR-064 | The application shall support controlled application updates. | Changes should be deployable through an agreed release process. | Must Have |
| NFR-065 | The application shall support identification and diagnosis of application errors. | Relevant errors should be logged with sufficient diagnostic context without exposing sensitive information. | Must Have |
| NFR-066 | The application shall support maintainable automated testing where appropriate. | Core business logic and critical workflows should have suitable automated test coverage. | Should Have |

---

# 13. Scalability and Capacity Requirements

| ID | Requirement | Measurement / Acceptance Criteria | Priority |
|---|---|---|---|
| NFR-067 | The application shall support growth in business records without requiring fundamental redesign for normal anticipated growth. | Architecture review should consider expected property, customer, enquiry and transaction growth. | Should Have |
| NFR-068 | The application shall support the agreed initial number of concurrent internal users. | Concurrent-user capacity must be established and verified through load testing. | Must Have |
| NFR-069 | The application shall support growth in historical business information. | Data storage and retrieval design should account for increasing historical records. | Should Have |
| NFR-070 | The application shall support efficient retrieval as business record volume increases. | Performance tests should include representative larger datasets. | Should Have |

### 13.1 Capacity Planning Inputs

The following inputs remain to be confirmed:

- Number of internal users.
- Number of agents.
- Average daily enquiries.
- Expected property inventory.
- Customer record volume.
- Expected site visit volume.
- Transaction volume.
- Historical data retention period.
- Expected image and attachment storage.
- Concurrent usage patterns.

No actual operational volume has been established in this specification.

---

# 14. Auditability and Traceability Requirements

| ID | Requirement | Measurement / Acceptance Criteria | Priority |
|---|---|---|---|
| NFR-071 | The application shall maintain audit information for significant business record changes. | Auditable changes should identify the relevant user, record, action and timestamp. | Must Have |
| NFR-072 | The application shall maintain history for relevant assignment and reassignment activities. | Authorized users should be able to review previous and current responsibility where required. | Must Have |
| NFR-073 | The application shall maintain relevant status-change history for key business records. | Historical status transitions should be available for review. | Must Have |
| NFR-074 | The application shall maintain administrative activity logs for privileged operations. | Relevant administrative actions should be recorded and reviewable. | Must Have |
| NFR-075 | The application shall protect audit information from unauthorized modification. | Audit records must not be modifiable by ordinary business users. | Must Have |
| NFR-076 | The application shall support retrieval of audit information for authorized review. | Authorized users should be able to search or review relevant audit history. | Should Have |

---

# 15. Backup and Recovery Requirements

| ID | Requirement | Measurement / Acceptance Criteria | Priority |
|---|---|---|---|
| NFR-077 | The application shall support regular backup of business data. | A backup schedule must be defined and configured before production deployment. | Must Have |
| NFR-078 | The application shall protect backups against unauthorized access. | Backup access must be restricted to authorized personnel and services. | Must Have |
| NFR-079 | The application shall support restoration of business data from available backups. | A restoration test must be completed before production readiness approval. | Must Have |
| NFR-080 | The application shall maintain documented backup and restoration procedures. | Procedures must identify responsibility, execution steps and verification activities. | Should Have |
| NFR-081 | The application shall define recovery expectations for business-critical data and services. | Recovery Point Objective and Recovery Time Objective must be agreed before production deployment. | Must Have |
| NFR-082 | The application shall protect backup data using appropriate security controls. | Backup storage and transfer must use approved access and protection mechanisms. | Must Have |

### 15.1 Recovery Planning

The following values are intentionally not fixed at this stage:

- Recovery Point Objective (RPO).
- Recovery Time Objective (RTO).
- Backup frequency.
- Backup retention duration.
- Backup storage location.
- Restoration testing frequency.

These depend on business continuity expectations, hosting architecture and operational support arrangements.

---

# 16. Error Handling and Operational Monitoring Requirements

| ID | Requirement | Measurement / Acceptance Criteria | Priority |
|---|---|---|---|
| NFR-083 | The application shall handle unexpected errors in a controlled manner. | Errors must not expose stack traces or sensitive technical information to ordinary users. | Must Have |
| NFR-084 | The application shall provide understandable user-facing error messages. | Messages should explain the issue and provide an appropriate next action where possible. | Must Have |
| NFR-085 | The application shall maintain technical logs for relevant application errors. | Logs should include sufficient context for troubleshooting without recording passwords or unnecessary personal information. | Must Have |
| NFR-086 | The application shall support monitoring of relevant application health indicators. | Agreed health indicators should be observable in the deployed environment. | Should Have |
| NFR-087 | The application shall support identification of repeated application failures. | Repeated failures should be detectable through logs or monitoring mechanisms. | Should Have |
| NFR-088 | The application shall distinguish validation errors from system errors. | Users should receive different appropriate feedback for invalid input and unexpected failures. | Must Have |

---

# 17. Data Retention and Archival Requirements

| ID | Requirement | Measurement / Acceptance Criteria | Priority |
|---|---|---|---|
| NFR-089 | The application shall support controlled archival of inactive business records. | Authorized archival operations must preserve required historical references. | Should Have |
| NFR-090 | The application shall maintain business record history for the agreed retention period. | Retention periods must be configured according to approved policy. | Must Have |
| NFR-091 | The application shall restrict permanent deletion of records to authorized and approved operations. | Permanent deletion controls must be documented and tested. | Must Have |
| NFR-092 | The application shall support retrieval of archived records by authorized users where required. | Archived records should be searchable or retrievable according to approved access rules. | Should Have |

---

# 18. Localization and Time Handling Requirements

| ID | Requirement | Measurement / Acceptance Criteria | Priority |
|---|---|---|---|
| NFR-093 | The application shall support consistent presentation of dates using an agreed format. | The date format should be configured and consistently applied. | Must Have |
| NFR-094 | The application shall maintain consistent time handling for follow-ups, visits and transaction milestones. | Stored and displayed time values must be handled consistently using an agreed time-zone strategy. | Must Have |
| NFR-095 | The application shall support Indian Rupee currency presentation for relevant financial information. | Currency values should use the agreed INR format. | Must Have |
| NFR-096 | The application shall use clear and consistent terminology across the interface. | Labels and messages should use the approved business glossary. | Should Have |

---

# 19. NFR Priority Summary

## 19.1 Requirements by Category

| Category | Requirement Range | Count |
|---|---|---:|
| Performance | NFR-001 to NFR-008 | 8 |
| Security | NFR-009 to NFR-020 | 12 |
| Usability and Accessibility | NFR-021 to NFR-030 | 10 |
| Availability and Reliability | NFR-031 to NFR-038 | 8 |
| Data Integrity and Consistency | NFR-039 to NFR-047 | 9 |
| Privacy and Data Protection | NFR-048 to NFR-054 | 7 |
| Compatibility and Responsiveness | NFR-055 to NFR-059 | 5 |
| Maintainability and Supportability | NFR-060 to NFR-066 | 7 |
| Scalability and Capacity | NFR-067 to NFR-070 | 4 |
| Auditability and Traceability | NFR-071 to NFR-076 | 6 |
| Backup and Recovery | NFR-077 to NFR-082 | 6 |
| Error Handling and Monitoring | NFR-083 to NFR-088 | 6 |
| Data Retention and Archival | NFR-089 to NFR-092 | 4 |
| Localization and Time Handling | NFR-093 to NFR-096 | 4 |
| **Total** | **NFR-001 to NFR-096** | **96** |

## 19.2 Requirements by Priority

| Priority | Count |
|---|---:|
| Must Have | 69 |
| Should Have | 27 |
| Could Have | 0 |
| Won't Have – Initial Release | 0 |
| **Total** | **96** |

Priorities are proposed and remain subject to validation.

---

# 20. NFR Verification Approach

The following verification methods will be used to assess compliance.

| Verification Method | Purpose | Applicable Areas |
|---|---|---|
| Functional Testing | Confirm quality-related behaviour alongside functional workflows. | Security, validation, error handling |
| Performance Testing | Measure response time and processing efficiency. | Performance, scalability |
| Load Testing | Assess behaviour under expected concurrent usage. | Performance, capacity |
| Security Testing | Identify vulnerabilities and access-control weaknesses. | Security, privacy |
| Usability Testing | Assess ease of use and interaction consistency. | Usability, accessibility |
| Compatibility Testing | Verify supported browser and viewport behaviour. | Compatibility |
| Accessibility Testing | Evaluate applicable accessibility expectations. | Accessibility |
| Data Integrity Testing | Verify relationships, consistency and preservation. | Data integrity |
| Recovery Testing | Verify backup restoration and recovery procedures. | Backup and recovery |
| Audit Testing | Confirm completeness and protection of audit records. | Auditability |
| Reliability Testing | Assess controlled behaviour during failures and interruptions. | Reliability, error handling |

## 20.1 NFR Acceptance Evidence

Each validated NFR should have appropriate evidence, such as:

- Test execution results.
- Performance measurements.
- Security assessment reports.
- Accessibility evaluation results.
- Backup restoration evidence.
- Browser compatibility results.
- Audit log verification.
- Architecture review findings.
- Configuration evidence.

The acceptance evidence and responsible reviewer should be identified before final sign-off.

---

# 21. Assumptions

| ID | Assumption | Validation Required |
|---|---|---|
| ASM-NFR-001 | PropConnect will initially be delivered as a web application. | Confirm solution platform. |
| ASM-NFR-002 | Initial application usage will primarily be by internal business users. | Confirm user access scope. |
| ASM-NFR-003 | The platform will handle customer and property-related business information. | Confirm data classification. |
| ASM-NFR-004 | Secure authentication and role-based access are essential. | Confirm access policy. |
| ASM-NFR-005 | Modern desktop browsers will be supported. | Confirm browser matrix. |
| ASM-NFR-006 | Responsive browser access is expected. | Confirm supported viewport requirements. |
| ASM-NFR-007 | Business records require controlled history and traceability. | Confirm audit scope. |
| ASM-NFR-008 | Backup and recovery arrangements will be established before production deployment. | Confirm operational ownership. |
| ASM-NFR-009 | The initial solution will use Indian Rupee presentation for relevant financial information. | Confirm financial display requirements. |
| ASM-NFR-010 | The initial business operating context is India Standard Time. | Confirm time-zone policy. |

---

# 22. Constraints

| ID | Constraint | Impact |
|---|---|---|
| CON-NFR-001 | Final hosting infrastructure has not been selected. | Availability and recovery targets remain provisional. |
| CON-NFR-002 | Expected concurrent user volume is not confirmed. | Load and capacity targets require validation. |
| CON-NFR-003 | Expected business data volume is unknown. | Storage and scalability estimates require further analysis. |
| CON-NFR-004 | Technology stack is not finalized. | Technical security and performance controls remain technology-neutral. |
| CON-NFR-005 | No formal service-level agreement is established. | Availability commitments cannot be finalized. |
| CON-NFR-006 | Data retention requirements are not approved. | Retention and archival implementation requires further policy definition. |
| CON-NFR-007 | Recovery objectives are not approved. | RPO and RTO remain open. |
| CON-NFR-008 | Formal accessibility conformance has not been established. | Accessibility acceptance criteria require confirmation. |

---

# 23. Dependencies

| ID | Dependency | Related NFR Areas |
|---|---|---|
| DEP-NFR-001 | Final solution architecture | Performance, scalability, reliability |
| DEP-NFR-002 | Hosting and infrastructure selection | Availability, backup, recovery |
| DEP-NFR-003 | Approved role-permission model | Security, privacy |
| DEP-NFR-004 | Data classification and sensitivity assessment | Privacy, security |
| DEP-NFR-005 | Approved data retention policy | Archival, backup, privacy |
| DEP-NFR-006 | Expected user and data volume estimates | Performance, scalability |
| DEP-NFR-007 | Browser support decision | Compatibility |
| DEP-NFR-008 | Approved user interface standards | Usability, accessibility |
| DEP-NFR-009 | Operational support model | Monitoring, reliability |
| DEP-NFR-010 | Business continuity expectations | Backup, recovery |
| DEP-NFR-011 | Approved business glossary | Localization, usability |
| DEP-NFR-012 | Final security assessment approach | Security verification |

---

# 24. Risks

| ID | Risk | Potential Impact | Proposed Mitigation |
|---|---|---|---|
| RSK-NFR-001 | Performance thresholds may not reflect actual operational expectations. | Poor user experience or unnecessary infrastructure cost. | Validate response-time expectations against representative workloads. |
| RSK-NFR-002 | Security requirements may be incomplete. | Unauthorized access or data exposure. | Perform security review and testing. |
| RSK-NFR-003 | User volume may be underestimated. | Performance degradation. | Establish capacity assumptions and conduct load testing. |
| RSK-NFR-004 | Backup and recovery expectations may remain undefined. | Extended service disruption or data loss. | Agree RPO, RTO and restoration responsibilities. |
| RSK-NFR-005 | Privacy and retention controls may be insufficient. | Compliance and operational risks. | Obtain appropriate policy and legal review. |
| RSK-NFR-006 | Accessibility requirements may be considered too late. | Costly redesign and usability barriers. | Include accessibility considerations in design and testing. |
| RSK-NFR-007 | Audit information may be incomplete. | Limited accountability and investigation capability. | Define auditable events and verify audit coverage. |
| RSK-NFR-008 | Browser compatibility may vary. | Inconsistent user experience. | Define and test a supported browser matrix. |
| RSK-NFR-009 | Error handling may expose technical details. | Security and usability issues. | Establish secure error-handling standards. |
| RSK-NFR-010 | Data growth may affect reporting performance. | Slow operational reporting. | Include data-volume considerations in architecture and testing. |

---

# 25. Traceability

## 25.1 NFR-to-Business Requirement Mapping

| Business Requirement Area | Related NFRs |
|---|---|
| Centralized property information | NFR-001 to NFR-008, NFR-039 to NFR-047 |
| Owner and seller information management | NFR-039 to NFR-054, NFR-071 to NFR-076 |
| Customer information management | NFR-009 to NFR-020, NFR-048 to NFR-054 |
| Enquiry and lead management | NFR-001 to NFR-008, NFR-039 to NFR-047 |
| Agent coordination and follow-ups | NFR-021 to NFR-030, NFR-071 to NFR-076 |
| Property matching and site visits | NFR-001 to NFR-008, NFR-031 to NFR-047 |
| Negotiation and transaction tracking | NFR-039 to NFR-047, NFR-071 to NFR-076 |
| Reporting and operational visibility | NFR-001 to NFR-008, NFR-048 to NFR-054 |
| Secure access and administration | NFR-009 to NFR-020, NFR-071 to NFR-076 |
| Operational efficiency | NFR-001 to NFR-008, NFR-021 to NFR-030 |

## 25.2 FRD-to-NFR Relationship

| Functional Area | Relevant NFR Categories |
|---|---|
| Authentication and User Access | Security, privacy, auditability, reliability |
| Property Management | Performance, data integrity, auditability |
| Customer Management | Security, privacy, data integrity |
| Enquiry and Lead Management | Performance, reliability, data integrity |
| Agent Assignment | Security, auditability, usability |
| Follow-up Management | Performance, reliability, usability |
| Property Matching | Performance, data integrity |
| Site Visit Management | Reliability, data integrity, usability |
| Negotiation Management | Auditability, data integrity, security |
| Transaction Management | Reliability, data integrity, auditability |
| Reporting | Performance, privacy, access control |
| Administrative Configuration | Security, maintainability, auditability |

Detailed requirement-to-requirement links will be maintained in the Requirements Traceability Matrix.

---

# 26. Review and Approval

## 26.1 Review Checklist

| Review Item | Status |
|---|---|
| NFR categories identified | Completed |
| NFR identifiers assigned | Completed |
| Initial performance expectations documented | Completed |
| Security expectations documented | Completed |
| Usability and accessibility expectations documented | Completed |
| Reliability and availability expectations documented | Completed |
| Data integrity requirements documented | Completed |
| Privacy requirements documented | Completed |
| Backup and recovery requirements documented | Completed |
| Verification methods identified | Completed |
| Technical feasibility review | Pending |
| Business validation | Pending |
| Security review | Pending |
| QA review | Pending |
| Formal approval | Pending |

## 26.2 Approval Record

| Approval Role | Name | Decision | Date |
|---|---|---|---|
| Business Owner / Sponsor | To be confirmed | Pending | Pending |
| Business Analyst | Rushikesh Gaikwad | Prepared | 14 January 2027 |
| Development Lead | To be confirmed | Pending | Pending |
| QA Lead | To be confirmed | Pending | Pending |
| System Administrator | To be confirmed | Pending | Pending |

## 26.3 Document Status

**Draft – For Analysis and Validation**

The NFRs in this document are proposed quality expectations. They must be reviewed for business relevance, technical feasibility, measurable acceptance criteria and operational ownership before being accepted as an approved baseline.

---

# 27. Conclusion

This Non-Functional Requirements Specification establishes the initial quality expectations for PropConnect.

It defines 96 non-functional requirements across 14 quality categories, including performance, security, usability, reliability, data integrity, privacy, compatibility, maintainability, scalability, auditability, backup, recovery and operational monitoring.

These requirements will guide solution design and quality assurance, ensuring that PropConnect is not only functionally capable but also secure, reliable, maintainable and usable.

The next requirements activity will formalize the business rules that govern property, customer, enquiry, lead, opportunity, follow-up, negotiation and transaction operations.

**End of Document**


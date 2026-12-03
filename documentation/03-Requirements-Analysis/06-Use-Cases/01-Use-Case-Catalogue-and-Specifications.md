

# Use Case Catalogue and Specifications

## PropConnect – Real Estate Consultancy Operations Management Platform

---

## 1. Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-RA-007 |
| Document Name | Use Case Catalogue and Specifications |
| Project Name | PropConnect |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 17 January 2027 |
| Last Updated | 17 January 2027 |
| Document Status | Draft – For Analysis and Validation |
| Review Status | Pending Review |
| Approval Status | Pending Business Validation |
| Classification | Project Documentation |

### 1.1 Version History

| Version | Date | Author | Description |
|---|---|---|---|
| 1.0 | 17 January 2027 | Rushikesh Gaikwad | Initial use case catalogue and detailed specifications. |

---

## 2. Purpose

This document defines the use cases for the PropConnect platform.

Use cases describe how actors interact with the system to achieve specific business objectives.

They provide a structured view of:

- Actors and their responsibilities.
- System functionality and boundaries.
- Preconditions and triggering events.
- Main success scenarios.
- Alternative and exception scenarios.
- Postconditions and resulting system states.
- Relationships between use cases.
- Traceability to business requirements, functional requirements, user stories and business rules.

The document will support solution design, process modelling, wireframe creation, development planning and test case preparation.

## 3. Scope

The use cases cover the initial proposed capabilities of PropConnect:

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

The initial release is intended for authorized internal users.

Property owners, buyers and tenants are represented as business participants and customer records. They are not assumed to have direct self-service accounts in the initial release.

---

## 4. Use Case Modelling Standards

### 4.1 Use Case Format

Each use case follows a consistent specification structure:

| Attribute | Description |
|---|---|
| Use Case ID | Unique identifier. |
| Use Case Name | Short description of the system capability. |
| Primary Actor | Main user initiating the interaction. |
| Supporting Actors | Other participants or external parties involved. |
| Description | Purpose and expected outcome. |
| Trigger | Event that initiates the use case. |
| Preconditions | Conditions required before execution. |
| Main Success Scenario | Normal sequence of interactions. |
| Alternative Flows | Valid variations from the main flow. |
| Exception Flows | Error or unsuccessful scenarios. |
| Postconditions | Result after successful or unsuccessful execution. |
| Business Rules | Applicable business rules. |
| Related Requirements | Traceability to related requirements and stories. |

### 4.2 Use Case Identification

Use cases use the prefix `UC-`.

Examples:

- UC-001
- UC-002
- UC-003

### 4.3 Actor Types

**Primary Actor:** Initiates the use case to achieve a business objective.

**Supporting Actor:** Participates in or supports the interaction.

**External Participant:** A person or organization involved in the business process but not necessarily a direct system user.

### 4.4 Flow Definitions

- **Main Success Scenario:** The expected successful interaction.
- **Alternative Flow:** A valid variation that still supports the business objective.
- **Exception Flow:** A condition that prevents normal completion or requires corrective action.

---

# 5. Actor Catalogue

| Actor ID | Actor | Type | Responsibilities |
|---|---|---|---|
| ACT-001 | Business Owner / Sponsor | Internal User | Reviews business performance and strategic information. |
| ACT-002 | Sales Manager | Internal User | Oversees sales operations, agent assignments and opportunities. |
| ACT-003 | Real Estate Agent | Internal User | Manages customers, enquiries, properties and customer interactions. |
| ACT-004 | Operations Coordinator | Internal User | Coordinates site visits and transaction progress. |
| ACT-005 | System Administrator | Internal User | Manages accounts, roles and system configuration. |
| ACT-006 | Property Owner / Seller | External Participant | Provides property information and participates in property-related discussions. |
| ACT-007 | Buyer | External Participant | Expresses property purchase requirements and participates in visits and negotiations. |
| ACT-008 | Tenant | External Participant | Expresses rental requirements and participates in visits and negotiations. |
| ACT-009 | External Professional / Representative | External Participant | Supports external activities associated with a property or transaction. |

External participants may interact with internal users through business communication. Direct application access is not included in the initial release.

---

# 6. Use Case Catalogue

## 6.1 Summary

| Use Case ID | Use Case Name | Primary Actor | Priority |
|---|---|---|---|
| UC-001 | Authenticate User | Internal User | Must Have |
| UC-002 | Manage User Accounts and Roles | System Administrator | Must Have |
| UC-003 | View Role-Based Dashboard | Internal User | Must Have |
| UC-004 | Create and Maintain Property | Real Estate Agent | Must Have |
| UC-005 | Manage Property Owner Profile | Real Estate Agent | Must Have |
| UC-006 | Manage Customer Profile | Real Estate Agent | Must Have |
| UC-007 | Capture and Manage Enquiry | Real Estate Agent | Must Have |
| UC-008 | Qualify Enquiry and Create Lead | Real Estate Agent | Must Have |
| UC-009 | Create and Manage Opportunity | Real Estate Agent | Must Have |
| UC-010 | Assign and Reassign Business Records | Sales Manager | Must Have |
| UC-011 | Schedule and Manage Follow-up | Real Estate Agent | Must Have |
| UC-012 | Search and Match Properties | Real Estate Agent | Must Have |
| UC-013 | Schedule and Manage Site Visit | Real Estate Agent | Must Have |
| UC-014 | Manage Negotiation | Real Estate Agent | Must Have |
| UC-015 | Manage Transaction Coordination | Operations Coordinator | Must Have |
| UC-016 | Generate and View Reports | Sales Manager | Must Have |
| UC-017 | Manage Reference Data and Configuration | System Administrator | Should Have |
| UC-018 | Review Audit History | Business Manager / Administrator | Must Have |

**Total use cases: 18**

---

# 7. Use Case Specifications

## UC-001 – Authenticate User

### 7.1 Basic Information

| Attribute | Details |
|---|---|
| Use Case ID | UC-001 |
| Use Case Name | Authenticate User |
| Epic | EP-001 – Authentication and Access Management |
| Primary Actor | Authorized Internal User |
| Supporting Actor | Authentication Service |
| Priority | Must Have |
| Related User Stories | US-001 |
| Related Business Rules | BRL-001, BRL-002, BRL-006 |

### 7.2 Description

Allows an authorized internal user to authenticate and access the PropConnect platform using valid credentials.

### 7.3 Trigger

The user opens the application and submits login credentials.

### 7.4 Preconditions

1. The user account exists.
2. The account is active.
3. The application is available.
4. The user has valid authentication credentials.

### 7.5 Main Success Scenario

| Step | Actor Action | System Response |
|---|---|---|
| 1 | User opens the application. | System displays the login screen. |
| 2 | User enters login credentials. | System accepts the submitted information. |
| 3 | User submits the login form. | System validates the credentials. |
| 4 | — | System verifies the account status. |
| 5 | — | System identifies the user's assigned role and permissions. |
| 6 | — | System establishes an authenticated session. |
| 7 | — | System displays the authorized dashboard. |

### 7.6 Alternative Flows

**A1 – Invalid Credentials**

1. User submits incorrect credentials.
2. System rejects authentication.
3. System displays an appropriate error message.
4. User may attempt authentication again.

**A2 – User Account Inactive**

1. User submits credentials.
2. System identifies an inactive account.
3. Authentication is denied.
4. The user is informed that access is unavailable.

### 7.7 Exception Flows

**E1 – Authentication Service Unavailable**

1. User submits credentials.
2. Authentication service cannot complete validation.
3. System does not establish a session.
4. System displays an appropriate service error.

### 7.8 Postconditions

**Success:**
- User is authenticated.
- Session is established.
- Authorized dashboard is displayed.

**Failure:**
- No authenticated session is established.

### 7.9 Security Considerations

- Passwords must never be stored in plaintext.
- Authentication failures must not expose sensitive account information.
- Session handling must follow applicable security requirements.
- Access must be checked on protected operations, not only during login.

---

## UC-002 – Manage User Accounts and Roles

### 7.10 Basic Information

| Attribute | Details |
|---|---|
| Use Case ID | UC-002 |
| Use Case Name | Manage User Accounts and Roles |
| Epic | EP-001 |
| Primary Actor | System Administrator |
| Supporting Actors | Internal User |
| Priority | Must Have |
| Related User Stories | US-002, US-003, US-004 |
| Related Business Rules | BRL-001 to BRL-012 |

### 7.11 Description

Allows an authorized administrator to create, update, assign roles to and deactivate internal user accounts.

### 7.12 Trigger

The administrator selects user administration from the authorized administrative interface.

### 7.13 Preconditions

1. Administrator is authenticated.
2. Administrator has the required administrative permission.
3. User administration functionality is available.

### 7.14 Main Success Scenario – Create User

| Step | Actor Action | System Response |
|---|---|---|
| 1 | Administrator opens user administration. | System displays the user management interface. |
| 2 | Administrator selects Create User. | System displays the user creation form. |
| 3 | Administrator enters user information. | System validates mandatory fields. |
| 4 | Administrator selects an authorized role. | System validates the role selection. |
| 5 | Administrator submits the form. | System checks for duplicate user identity. |
| 6 | — | System creates the user account. |
| 7 | — | System records the account creation event. |
| 8 | — | System displays confirmation. |

### 7.15 Alternative Flows

**A1 – Update Existing User**

1. Administrator selects an existing user.
2. System displays available user information.
3. Administrator updates permitted fields.
4. System validates the changes.
5. System saves the updated information.
6. System records the modification.

**A2 – Change User Role**

1. Administrator selects an existing user.
2. Administrator selects a new role.
3. System validates authorization.
4. System updates the role assignment.
5. System records the change.

**A3 – Deactivate User**

1. Administrator selects a user.
2. Administrator requests deactivation.
3. System requests confirmation.
4. Administrator confirms.
5. System deactivates the account.
6. Existing business records remain preserved.

### 7.16 Exception Flows

- Duplicate user identity is detected.
- Mandatory information is missing.
- Administrator lacks required permission.
- Selected role is unavailable or invalid.
- The system cannot save the requested change.

### 7.17 Postconditions

- User account is created, updated or deactivated as requested.
- Role assignment reflects the latest authorized change.
- Relevant administrative history is retained.

---

## UC-003 – View Role-Based Dashboard

### 7.18 Basic Information

| Attribute | Details |
|---|---|
| Use Case ID | UC-003 |
| Use Case Name | View Role-Based Dashboard |
| Epic | EP-002 – Dashboard and Overview |
| Primary Actor | Authenticated Internal User |
| Supporting Actor | Reporting/Data Services |
| Priority | Must Have |
| Related User Stories | US-005, US-006, US-007 |
| Related Business Rules | BRL-147, BRL-149, BRL-150, BRL-151, BRL-156 |

### 7.19 Description

Displays operational information relevant to the authenticated user's role and permissions.

### 7.20 Trigger

The authenticated user opens the dashboard.

### 7.21 Preconditions

1. User is authenticated.
2. User has an active account.
3. Dashboard access is permitted.

### 7.22 Main Success Scenario

| Step | Actor Action | System Response |
|---|---|---|
| 1 | User opens the dashboard. | System identifies the authenticated user. |
| 2 | — | System retrieves role and access permissions. |
| 3 | — | System identifies applicable dashboard components. |
| 4 | — | System retrieves authorized operational information. |
| 5 | — | System displays relevant dashboard summaries. |
| 6 | User selects a dashboard item. | System opens the corresponding authorized record or report. |

### 7.23 Alternative Flows

**A1 – No Pending Activities**

1. System retrieves the user's activities.
2. No pending activities are found.
3. System displays an appropriate empty state.

**A2 – Limited Dashboard Permissions**

1. System identifies restricted dashboard components.
2. System displays only authorized information.
3. Restricted information is not exposed.

### 7.24 Exception Flows

- Reporting data service is unavailable.
- Dashboard data cannot be retrieved.
- User session has expired.

### 7.25 Postconditions

- Authorized dashboard information is displayed.
- No unauthorized information is exposed.

---

## UC-004 – Create and Maintain Property

### 7.26 Basic Information

| Attribute | Details |
|---|---|
| Use Case ID | UC-004 |
| Use Case Name | Create and Maintain Property |
| Epic | EP-003 – Property Management |
| Primary Actor | Real Estate Agent |
| Supporting Actor | Property Owner / Seller |
| Priority | Must Have |
| Related User Stories | US-008, US-009, US-010, US-011 |
| Related Business Rules | BRL-013 to BRL-026 |

### 7.27 Description

Allows authorized users to create property records, maintain property information and manage property lifecycle and availability.

### 7.28 Trigger

An agent receives property information or needs to update an existing property record.

### 7.29 Preconditions

1. User is authenticated.
2. User has property management permissions.
3. Required property information is available or can be recorded as pending.

### 7.30 Main Success Scenario – Create Property

| Step | Actor Action | System Response |
|---|---|---|
| 1 | Agent opens Property Management. | System displays the property inventory. |
| 2 | Agent selects Add Property. | System displays the property form. |
| 3 | Agent enters property details. | System validates mandatory information. |
| 4 | Agent selects property type and transaction purpose. | System validates supported values. |
| 5 | Agent associates an owner profile. | System validates the owner relationship. |
| 6 | Agent submits the record. | System checks for potential duplicate properties. |
| 7 | — | System creates a unique property record. |
| 8 | — | System assigns an initial property status. |
| 9 | — | System records the creation event. |
| 10 | — | System displays the new property record. |

### 7.31 Alternative Flows

**A1 – Update Existing Property**

1. Agent searches for the property.
2. Agent opens the existing record.
3. Agent selects Edit.
4. Agent updates permitted information.
5. System validates the changes.
6. System saves the updated information.
7. System retains the change history.

**A2 – Potential Duplicate Detected**

1. Agent submits a new property record.
2. System identifies a possible duplicate.
3. System displays matching records.
4. Agent reviews the records.
5. Agent selects an appropriate action:
   - Open an existing record.
   - Continue after confirming it is a distinct property, subject to applicable permissions.
   - Cancel the creation.

**A3 – Update Availability**

1. Agent opens the property record.
2. Agent selects an availability status.
3. System validates the permitted status transition.
4. System updates the property.
5. System preserves the previous status history.

### 7.32 Exception Flows

- Mandatory property information is missing.
- Property identifier cannot be generated.
- Selected owner relationship is invalid.
- User lacks permission to update the property.
- Property record cannot be saved.

### 7.33 Postconditions

**Success:**
- Property information is stored.
- Property identifier is available.
- Relevant lifecycle and ownership relationships are maintained.

**Failure:**
- No unauthorized or invalid property change is committed.

### 7.34 Business Boundary

Property information capture does not constitute legal title verification, ownership certification or physical property inspection.

---

## UC-005 – Manage Property Owner Profile

### 7.35 Basic Information

| Attribute | Details |
|---|---|
| Use Case ID | UC-005 |
| Use Case Name | Manage Property Owner Profile |
| Epic | EP-004 – Property Owner Management |
| Primary Actor | Real Estate Agent |
| Supporting Actor | Property Owner / Seller |
| Priority | Must Have |
| Related User Stories | US-012, US-013, US-014 |
| Related Business Rules | BRL-027 to BRL-036 |

### 7.36 Description

Allows agents to maintain owner profiles, representative details and relationships between owners and property records.

### 7.37 Trigger

An agent receives owner information or needs to update an existing owner profile.

### 7.38 Preconditions

1. Agent is authenticated.
2. Agent has owner management permissions.
3. Relevant owner information is available.

### 7.39 Main Success Scenario

| Step | Actor Action | System Response |
|---|---|---|
| 1 | Agent opens Owner Management. | System displays available owner profiles. |
| 2 | Agent selects Add Owner. | System displays the owner form. |
| 3 | Agent enters owner information. | System validates mandatory information. |
| 4 | Agent records contact and communication details. | System validates the information. |
| 5 | Agent records representative details, where applicable. | System captures the representative relationship. |
| 6 | Agent submits the form. | System checks for possible duplicates. |
| 7 | — | System creates the owner profile. |
| 8 | — | System generates a unique owner identifier. |
| 9 | — | System displays the saved profile. |

### 7.40 Alternative Flows

**A1 – Associate Owner with Property**

1. Agent opens an owner profile.
2. Agent selects Associate Property.
3. System displays eligible property records.
4. Agent selects the relevant property.
5. Agent records the relationship type.
6. System saves the relationship.

**A2 – Multiple Owners or Representatives**

1. Agent opens the relevant property relationship section.
2. Agent adds another owner or representative.
3. System validates the relationship information.
4. System saves the additional relationship.

### 7.41 Exception Flows

- Potential duplicate owner is detected.
- Mandatory owner information is missing.
- The property relationship is invalid.
- User lacks permission to create or update the profile.

### 7.42 Postconditions

- Owner profile is created or updated.
- Owner-property relationships are recorded.
- Relevant history is preserved.

---

## UC-006 – Manage Customer Profile

### 7.43 Basic Information

| Attribute | Details |
|---|---|
| Use Case ID | UC-006 |
| Use Case Name | Manage Customer Profile |
| Epic | EP-005 – Customer Management |
| Primary Actor | Real Estate Agent |
| Supporting Actor | Buyer / Tenant / Property Owner |
| Priority | Must Have |
| Related User Stories | US-015, US-016, US-017 |
| Related Business Rules | BRL-037 to BRL-047 |

### 7.44 Description

Allows agents to create and maintain customer profiles and view relevant customer interaction history.

### 7.45 Trigger

An agent receives customer information or needs to review an existing customer.

### 7.46 Preconditions

1. Agent is authenticated.
2. Agent has customer management permissions.

### 7.47 Main Success Scenario

| Step | Actor Action | System Response |
|---|---|---|
| 1 | Agent opens Customer Management. | System displays customer records. |
| 2 | Agent selects Add Customer. | System displays the customer form. |
| 3 | Agent enters customer details. | System validates mandatory fields. |
| 4 | Agent records contact information and preferences. | System validates available information. |
| 5 | Agent submits the form. | System checks for potential duplicates. |
| 6 | — | System creates the customer profile. |
| 7 | — | System assigns a unique customer identifier. |
| 8 | — | System displays the saved profile. |

### 7.48 Alternative Flows

**A1 – Existing Customer Identified**

1. Agent searches for the customer.
2. System displays possible matches.
3. Agent reviews the existing profile.
4. Agent opens the relevant record.
5. Agent updates information if authorized.

**A2 – View Customer History**

1. Agent opens a customer profile.
2. Agent selects Interaction History.
3. System retrieves authorized associated records.
4. System displays relevant enquiries, leads, opportunities, activities and visits.

**A3 – Customer Has Multiple Business Roles**

1. Agent opens the customer profile.
2. Agent records an additional applicable business role.
3. System preserves the shared person identity.
4. System maintains role-specific information separately.

### 7.49 Exception Flows

- Customer information is incomplete.
- Potential duplicate is detected.
- User attempts to access a restricted customer record.
- Customer information cannot be saved.

### 7.50 Postconditions

- Customer profile is created or updated.
- Relevant business relationships remain traceable.
- Customer information is protected according to access permissions.

---

## UC-007 – Capture and Manage Enquiry

### 7.51 Basic Information

| Attribute | Details |
|---|---|
| Use Case ID | UC-007 |
| Use Case Name | Capture and Manage Enquiry |
| Epic | EP-006 – Enquiry Management |
| Primary Actor | Real Estate Agent |
| Supporting Actor | Buyer / Tenant / Property Owner |
| Priority | Must Have |
| Related User Stories | US-018, US-019, US-020 |
| Related Business Rules | BRL-048 to BRL-061 |

### 7.52 Description

Allows agents to capture incoming enquiries, associate them with customers and track their status and outcomes.

### 7.53 Trigger

A customer contacts the consultancy with a property-related request.

### 7.54 Preconditions

1. Agent is authenticated.
2. Agent has enquiry management permissions.
3. Customer information is available or can be captured.

### 7.55 Main Success Scenario

| Step | Actor Action | System Response |
|---|---|---|
| 1 | Agent opens Enquiry Management. | System displays the enquiry list. |
| 2 | Agent selects Create Enquiry. | System displays the enquiry form. |
| 3 | Agent selects an existing customer or creates a new profile. | System associates the customer. |
| 4 | Agent records enquiry details. | System validates mandatory information. |
| 5 | Agent records source and channel information where available. | System captures attribution information. |
| 6 | Agent submits the enquiry. | System validates the submitted data. |
| 7 | — | System generates a unique enquiry identifier. |
| 8 | — | System assigns the initial status. |
| 9 | — | System saves the enquiry. |
| 10 | — | System displays the saved enquiry. |

### 7.56 Alternative Flows

**A1 – Assign Enquiry During Creation**

1. Agent selects an eligible assigned user where permitted.
2. System validates assignment eligibility.
3. System records the assignment.
4. System displays the assigned owner.

**A2 – Update Enquiry Status**

1. Agent opens an existing enquiry.
2. Agent selects a permitted status.
3. System validates the transition.
4. System records the status change.

**A3 – Close Enquiry**

1. Agent selects Close Enquiry.
2. System requests the applicable outcome and reason.
3. Agent submits the closure information.
4. System validates closure conditions.
5. System closes the enquiry.

### 7.57 Exception Flows

- Required enquiry information is missing.
- Customer association is invalid.
- Potential duplicate enquiry is detected.
- Invalid status transition is attempted.
- User lacks permission to modify the enquiry.

### 7.58 Postconditions

- Enquiry is recorded and traceable.
- Customer association is maintained.
- Status and ownership are available for monitoring.

---

## UC-008 – Qualify Enquiry and Create Lead

### 7.59 Basic Information

| Attribute | Details |
|---|---|
| Use Case ID | UC-008 |
| Use Case Name | Qualify Enquiry and Create Lead |
| Epic | EP-007 – Lead and Opportunity Management |
| Primary Actor | Real Estate Agent |
| Supporting Actor | Sales Manager |
| Priority | Must Have |
| Related User Stories | US-021, US-022 |
| Related Business Rules | BRL-057, BRL-058, BRL-062 to BRL-067 |

### 7.60 Description

Allows agents to assess an enquiry against approved qualification criteria and convert eligible enquiries into lead records.

### 7.61 Trigger

An agent determines that an enquiry is ready for qualification.

### 7.62 Preconditions

1. Enquiry exists.
2. Enquiry is accessible to the agent.
3. Enquiry has sufficient information for qualification.
4. Agent has the required permission.

### 7.63 Main Success Scenario

| Step | Actor Action | System Response |
|---|---|---|
| 1 | Agent opens an enquiry. | System displays enquiry details. |
| 2 | Agent selects Qualify Enquiry. | System displays qualification information. |
| 3 | Agent reviews customer requirements. | System displays available information. |
| 4 | Agent records qualification details. | System validates mandatory information. |
| 5 | Agent submits the qualification assessment. | System evaluates the approved qualification conditions. |
| 6 | — | System confirms that the enquiry is eligible for conversion. |
| 7 | Agent confirms conversion. | System creates a lead record. |
| 8 | — | System links the lead to the source enquiry and customer. |
| 9 | — | System preserves enquiry history. |
| 10 | — | System displays the created lead. |

### 7.64 Alternative Flows

**A1 – Enquiry Not Yet Qualified**

1. System evaluates the available information.
2. Required qualification conditions are not satisfied.
3. System does not convert the enquiry.
4. Agent records additional information or schedules follow-up.

**A2 – Enquiry Disqualified**

1. Agent selects Disqualify.
2. System requests a disqualification reason.
3. Agent records the reason.
4. System closes or updates the enquiry according to approved rules.

### 7.65 Exception Flows

- Enquiry is already converted.
- Mandatory qualification information is missing.
- Lead creation fails.
- Agent lacks conversion permission.

### 7.66 Postconditions

**Success:**
- A lead record is created.
- Source enquiry and customer relationships are maintained.
- Enquiry history remains traceable.

**Unsuccessful qualification:**
- No lead is created.
- Enquiry remains available for the permitted next action.

---

## UC-009 – Create and Manage Opportunity

### 7.67 Basic Information

| Attribute | Details |
|---|---|
| Use Case ID | UC-009 |
| Use Case Name | Create and Manage Opportunity |
| Epic | EP-007 |
| Primary Actor | Real Estate Agent |
| Supporting Actor | Sales Manager |
| Priority | Must Have |
| Related User Stories | US-024, US-025 |
| Related Business Rules | BRL-069 to BRL-077 |

### 7.68 Description

Allows agents to create and manage specific potential property purchase or rental transactions associated with a customer and lead where applicable.

### 7.69 Trigger

A qualified customer requirement is identified as a specific potential transaction.

### 7.70 Preconditions

1. Relevant customer record exists.
2. Relevant lead exists where required by the approved process.
3. Agent has opportunity management permissions.
4. Required opportunity information is available.

### 7.71 Main Success Scenario

| Step | Actor Action | System Response |
|---|---|---|
| 1 | Agent opens Lead Management. | System displays eligible leads. |
| 2 | Agent selects a lead. | System displays lead details. |
| 3 | Agent selects Create Opportunity. | System displays the opportunity form. |
| 4 | Agent enters transaction requirement information. | System validates mandatory information. |
| 5 | Agent selects purchase or rental purpose. | System validates the transaction type. |
| 6 | Agent associates a property if identified. | System validates the property association. |
| 7 | Agent submits the opportunity. | System validates the information. |
| 8 | — | System generates an opportunity identifier. |
| 9 | — | System establishes customer and lead relationships. |
| 10 | — | System assigns an initial opportunity stage. |
| 11 | — | System displays the created opportunity. |

### 7.72 Alternative Flows

**A1 – Opportunity Without Identified Property**

1. Agent creates an opportunity based on customer requirements.
2. No specific property is selected.
3. System permits the opportunity to remain unassociated with a specific property where allowed.
4. Agent can later associate a suitable property.

**A2 – Multiple Opportunities for One Customer**

1. Agent opens an existing customer or lead.
2. Agent creates another opportunity for a distinct potential transaction.
3. System generates a separate opportunity record.
4. Existing opportunity records remain unchanged.

**A3 – Opportunity Lost or Disqualified**

1. Agent selects the relevant closure action.
2. System requests the outcome and reason.
3. Agent records the required information.
4. System updates the opportunity status.

### 7.73 Exception Flows

- Duplicate opportunity is identified.
- Required customer or lead relationship is invalid.
- Invalid stage transition is attempted.
- Opportunity cannot be saved.

### 7.74 Postconditions

- Opportunity is created or updated.
- Its customer, lead and property relationships remain traceable.
- Its lifecycle status is recorded.

---

## UC-010 – Assign and Reassign Business Records

### 7.75 Basic Information

| Attribute | Details |
|---|---|
| Use Case ID | UC-010 |
| Use Case Name | Assign and Reassign Business Records |
| Epic | EP-008 – Agent Assignment and Coordination |
| Primary Actor | Sales Manager |
| Supporting Actor | Real Estate Agent |
| Priority | Must Have |
| Related User Stories | US-019, US-026, US-027, US-028 |
| Related Business Rules | BRL-078 to BRL-086 |

### 7.76 Description

Allows authorized managers to assign or reassign enquiries, leads and opportunities to eligible agents.

### 7.77 Trigger

A new record requires ownership or an existing assignment needs to change.

### 7.78 Preconditions

1. Manager is authenticated.
2. Manager has assignment permission.
3. Target record exists.
4. Eligible agents are available for selection.

### 7.79 Main Success Scenario

| Step | Actor Action | System Response |
|---|---|---|
| 1 | Manager opens assignment management. | System displays eligible business records. |
| 2 | Manager selects a record. | System displays current assignment information. |
| 3 | Manager selects Assign or Reassign. | System displays eligible agents. |
| 4 | Manager selects an agent. | System validates agent eligibility. |
| 5 | Manager records a reason where applicable. | System validates the assignment details. |
| 6 | Manager confirms assignment. | System updates record ownership. |
| 7 | — | System preserves assignment history. |
| 8 | — | System displays the updated assignment. |

### 7.80 Alternative Flows

**A1 – Reassign to Another Agent**

1. Manager opens an assigned record.
2. Manager selects another eligible agent.
3. System validates the new assignment.
4. System updates the responsible agent.
5. Previous assignment remains traceable.

**A2 – No Eligible Agent**

1. Manager opens the assignment interface.
2. System identifies that no eligible agent is available.
3. System displays the exception.
4. Record remains unassigned or retains its previous assignment.

### 7.81 Exception Flows

- Selected agent is inactive.
- Manager lacks assignment permission.
- Target record is no longer eligible for assignment.
- Assignment update fails.

### 7.82 Postconditions

- Record ownership is updated only after successful validation.
- Assignment history is retained.
- Existing business activity history remains intact.

---

## UC-011 – Schedule and Manage Follow-up

### 7.83 Basic Information

| Attribute | Details |
|---|---|
| Use Case ID | UC-011 |
| Use Case Name | Schedule and Manage Follow-up |
| Epic | EP-009 – Follow-up Management |
| Primary Actor | Real Estate Agent |
| Supporting Actor | Sales Manager |
| Priority | Must Have |
| Related User Stories | US-029, US-030, US-031, US-032 |
| Related Business Rules | BRL-087 to BRL-098 |

### 7.84 Description

Allows agents to schedule, complete, reschedule and monitor follow-up activities associated with customers and business records.

### 7.85 Trigger

An agent identifies a required customer interaction or operational follow-up.

### 7.86 Preconditions

1. User is authenticated.
2. User has follow-up management permission.
3. Relevant customer or business record exists.

### 7.87 Main Success Scenario – Schedule Follow-up

| Step | Actor Action | System Response |
|---|---|---|
| 1 | Agent opens the relevant customer or business record. | System displays the record. |
| 2 | Agent selects Schedule Follow-up. | System displays the activity form. |
| 3 | Agent selects an activity type. | System displays applicable fields. |
| 4 | Agent enters planned date and time. | System validates scheduling information. |
| 5 | Agent selects the responsible user. | System validates assignment eligibility. |
| 6 | Agent enters activity details. | System validates required information. |
| 7 | Agent saves the activity. | System creates the follow-up record. |
| 8 | — | System assigns an activity identifier. |
| 9 | — | System displays the scheduled activity. |

### 7.88 Alternative Flows

**A1 – Complete Follow-up**

1. Agent opens a pending activity.
2. Agent records the interaction outcome.
3. Agent enters relevant notes.
4. Agent marks the activity as completed.
5. System records completion information.

**A2 – Failed Contact Attempt**

1. Agent attempts to contact the customer.
2. Contact is unsuccessful.
3. Agent records the failed attempt outcome.
4. System marks the activity completed with the recorded outcome.
5. A new follow-up may be scheduled if required.

**A3 – Reschedule Follow-up**

1. Agent opens a pending activity.
2. Agent selects Reschedule.
3. Agent enters the revised date and time.
4. System validates the changes.
5. System updates the activity schedule.
6. Previous schedule information remains traceable.

**A4 – Manager Reviews Overdue Activities**

1. Manager opens activity monitoring.
2. System identifies overdue activities.
3. Manager reviews responsible users and activity details.
4. Manager takes an appropriate operational action.

### 7.89 Exception Flows

- Responsible user is inactive.
- Activity is already closed.
- Scheduling information is invalid.
- User lacks permission to modify the activity.
- Activity cannot be saved.

### 7.90 Postconditions

- Activity is created, updated or completed.
- Activity history is maintained.
- Associated customer or opportunity status is not automatically changed solely because an activity is completed.

---

## UC-012 – Search and Match Properties

### 7.91 Basic Information

| Attribute | Details |
|---|---|
| Use Case ID | UC-012 |
| Use Case Name | Search and Match Properties |
| Epic | EP-010 – Property Search and Matching |
| Primary Actor | Real Estate Agent |
| Supporting Actors | Buyer / Tenant |
| Priority | Must Have |
| Related User Stories | US-033, US-034, US-035, US-036 |
| Related Business Rules | BRL-099 to BRL-109 |

### 7.92 Description

Allows agents to identify properties that may satisfy a customer's recorded property requirements.

### 7.93 Trigger

An agent needs to identify suitable properties for a customer.

### 7.94 Preconditions

1. Customer profile exists.
2. Relevant customer requirements are available.
3. Agent has property search permissions.
4. Property inventory is available.

### 7.95 Main Success Scenario

| Step | Actor Action | System Response |
|---|---|---|
| 1 | Agent opens the customer or opportunity record. | System displays customer information. |
| 2 | Agent opens Property Requirements. | System displays recorded requirements. |
| 3 | Agent selects Search Matching Properties. | System retrieves eligible property inventory. |
| 4 | — | System applies supported mandatory criteria. |
| 5 | — | System evaluates preferred criteria where applicable. |
| 6 | — | System displays potentially matching properties. |
| 7 | Agent reviews the results. | System displays relevant property and matching information. |
| 8 | Agent selects a suitable property. | System displays detailed property information. |
| 9 | Agent shortlists the property. | System records the shortlist relationship. |

### 7.96 Alternative Flows

**A1 – No Matching Properties**

1. System evaluates available inventory.
2. No suitable properties are identified.
3. System displays an appropriate no-results message.
4. Agent may revise search criteria or review new inventory later.

**A2 – Customer Requirements Updated**

1. Agent updates customer requirements.
2. System validates the changes.
3. Agent performs a new search.
4. System generates results using the revised criteria.

**A3 – Property Availability Changes**

1. Agent opens a previously shortlisted property.
2. System retrieves the latest recorded availability status.
3. If the property is unavailable, the system identifies the status.
4. The agent reviews alternative properties.

### 7.97 Exception Flows

- Customer requirements are incomplete.
- Property inventory cannot be retrieved.
- User lacks access to a property record.
- Search service is unavailable.

### 7.98 Postconditions

- Potentially matching properties are identified.
- Shortlist relationships are maintained where created.
- Customer requirements and matching outcomes remain traceable.

### 7.99 Business Boundary

A matching result is an indication of suitability based on recorded information. It is not a guarantee of availability, legal ownership, physical condition or property suitability.

---

## UC-013 – Schedule and Manage Site Visit

### 7.100 Basic Information

| Attribute | Details |
|---|---|
| Use Case ID | UC-013 |
| Use Case Name | Schedule and Manage Site Visit |
| Epic | EP-011 – Site Visit Management |
| Primary Actor | Real Estate Agent |
| Supporting Actors | Buyer / Tenant, Property Owner / Representative |
| Priority | Must Have |
| Related User Stories | US-037, US-038, US-039, US-040 |
| Related Business Rules | BRL-110 to BRL-121 |

### 7.101 Description

Allows agents to coordinate site visits, maintain scheduling information and record visit outcomes.

### 7.102 Trigger

A customer expresses interest in visiting a selected property.

### 7.103 Preconditions

1. Customer record exists.
2. Property record exists.
3. The property is eligible for visit coordination.
4. Agent has site visit permissions.

### 7.104 Main Success Scenario

| Step | Actor Action | System Response |
|---|---|---|
| 1 | Agent opens a customer or opportunity record. | System displays relevant details. |
| 2 | Agent selects Schedule Site Visit. | System displays the visit form. |
| 3 | Agent selects the property. | System validates property eligibility. |
| 4 | Agent enters the proposed date and time. | System validates scheduling information. |
| 5 | Agent records relevant participants. | System stores participant details. |
| 6 | Agent records access coordination information. | System stores the arrangement details. |
| 7 | Agent saves the visit. | System creates a site visit record. |
| 8 | — | System assigns a unique visit identifier. |
| 9 | — | System sets the appropriate initial status. |
| 10 | — | System displays the saved visit. |

### 7.105 Alternative Flows

**A1 – Confirm Visit**

1. Agent opens the visit record.
2. Agent records confirmation information.
3. System validates the confirmation conditions.
4. System updates the confirmation status.

**A2 – Reschedule Visit**

1. Agent selects Reschedule.
2. Agent enters a new date and time.
3. System validates the updated schedule.
4. System preserves the previous schedule.
5. System updates the visit status.

**A3 – Cancel Visit**

1. Agent selects Cancel Visit.
2. System requests a cancellation reason where applicable.
3. Agent confirms cancellation.
4. System updates the visit status.
5. Visit history is retained.

**A4 – Record Visit Outcome**

1. Agent opens a completed visit.
2. Agent records the outcome.
3. Agent captures customer feedback where available.
4. System saves the visit outcome.

### 7.106 Exception Flows

- Property is no longer eligible for visit coordination.
- Required scheduling information is missing.
- Visit confirmation conditions are not met.
- User lacks permission to update the visit.
- Visit cannot be saved.

### 7.107 Postconditions

- Visit is scheduled, updated, cancelled or completed.
- Visit history remains available.
- Associated customer and opportunity records remain independently managed.

### 7.108 Business Boundary

PropConnect coordinates visit information. It does not guarantee physical access, inspect or certify property condition, or verify legal status.

---

## UC-014 – Manage Negotiation

### 7.109 Basic Information

| Attribute | Details |
|---|---|
| Use Case ID | UC-014 |
| Use Case Name | Manage Negotiation |
| Epic | EP-012 – Negotiation Management |
| Primary Actor | Real Estate Agent |
| Supporting Actor | Sales Manager |
| Priority | Must Have |
| Related User Stories | US-041, US-042, US-043, US-044 |
| Related Business Rules | BRL-122 to BRL-133 |

### 7.110 Description

Allows agents to initiate negotiation records, capture offers and counteroffers, track decisions and record negotiation outcomes.

### 7.111 Trigger

A customer and relevant property reach a stage where commercial negotiation begins.

### 7.112 Preconditions

1. Relevant customer and opportunity records exist.
2. Relevant property is identified where applicable.
3. User has negotiation management permission.
4. Negotiation initiation conditions are satisfied.

### 7.113 Main Success Scenario

| Step | Actor Action | System Response |
|---|---|---|
| 1 | Agent opens an eligible opportunity. | System displays opportunity information. |
| 2 | Agent selects Initiate Negotiation. | System displays the negotiation form. |
| 3 | Agent records negotiation details. | System validates mandatory information. |
| 4 | Agent records the initial offer. | System captures commercial terms. |
| 5 | Agent submits the offer. | System creates an offer record. |
| 6 | — | System associates the offer with the negotiation. |
| 7 | — | System assigns the appropriate negotiation status. |
| 8 | Agent records responses and counteroffers as they occur. | System preserves each offer version. |
| 9 | Agent records applicable internal decisions. | System validates decision authority. |
| 10 | Agent records the final negotiation outcome. | System updates the negotiation status. |

### 7.114 Alternative Flows

**A1 – Counteroffer Received**

1. Agent opens the negotiation.
2. Agent selects Record Counteroffer.
3. Agent enters the revised commercial terms.
4. System creates a new offer version.
5. Previous offers remain available.

**A2 – Internal Approval Required**

1. Agent submits the relevant offer for internal approval.
2. System routes the decision to an authorized approver.
3. Approver reviews the offer.
4. Approver records an approval or rejection.
5. System records the internal decision separately from external acceptance.

**A3 – Negotiation Unsuccessful**

1. Agent selects Close Negotiation.
2. Agent records the unsuccessful outcome and reason.
3. System updates the negotiation status.
4. System preserves the negotiation history.

**A4 – Negotiation Successful**

1. Agent records the applicable external acceptance information.
2. System validates required closure information.
3. System records the negotiation outcome.
4. System makes the negotiation eligible for transaction handoff, subject to applicable conditions.

### 7.115 Exception Flows

- Negotiation is associated with an invalid opportunity.
- Required commercial terms are missing.
- User lacks approval authority.
- Invalid offer status transition is attempted.
- Offer history cannot be saved.

### 7.116 Postconditions

- Negotiation and offer history are maintained.
- Internal and external decisions remain distinguishable.
- Eligible successful negotiations can progress to transaction coordination.

### 7.117 Business Boundary

Recording commercial acceptance does not establish that a legally binding contract has been executed. Legal documentation and other professional responsibilities remain external.

---

## UC-015 – Manage Transaction Coordination

### 7.118 Basic Information

| Attribute | Details |
|---|---|
| Use Case ID | UC-015 |
| Use Case Name | Manage Transaction Coordination |
| Epic | EP-013 – Transaction Management |
| Primary Actor | Operations Coordinator |
| Supporting Actors | Real Estate Agent, External Professional / Representative |
| Priority | Must Have |
| Related User Stories | US-045, US-046, US-047, US-048 |
| Related Business Rules | BRL-134 to BRL-146 |

### 7.119 Description

Allows operations coordinators to create transaction records, track milestones, record external dependencies and maintain transaction outcomes.

### 7.120 Trigger

A negotiation reaches an eligible outcome and is ready for transaction coordination.

### 7.121 Preconditions

1. Eligible opportunity exists.
2. Relevant negotiation record exists where required.
3. Applicable transaction information is available.
4. User has transaction management permissions.

### 7.122 Main Success Scenario

| Step | Actor Action | System Response |
|---|---|---|
| 1 | Coordinator opens an eligible negotiation or opportunity. | System displays relevant business information. |
| 2 | Coordinator selects Create Transaction. | System displays the transaction form. |
| 3 | Coordinator enters transaction information. | System validates mandatory fields. |
| 4 | Coordinator confirms sale or rental transaction type. | System validates the transaction type. |
| 5 | Coordinator submits the record. | System creates a transaction identifier. |
| 6 | — | System links relevant customer, property, opportunity and negotiation records. |
| 7 | Coordinator records transaction milestones. | System stores milestone information. |
| 8 | Coordinator records pending external activities and dependencies. | System maintains coordination information. |
| 9 | Coordinator updates milestone progress. | System updates milestone statuses. |
| 10 | Coordinator records the transaction outcome. | System validates closure conditions. |
| 11 | — | System updates the transaction status and preserves history. |

### 7.123 Alternative Flows

**A1 – Record Pending External Activity**

1. Coordinator opens the transaction.
2. Coordinator selects Add External Dependency.
3. Coordinator records the external party and activity.
4. Coordinator records the expected milestone or reference information.
5. System saves the external dependency.

**A2 – Record Transaction Delay**

1. Coordinator identifies a delayed milestone.
2. Coordinator records the delay reason.
3. System updates the milestone status.
4. The relevant outstanding activity becomes visible for monitoring.

**A3 – Record Transaction Blocker**

1. Coordinator identifies an outstanding issue.
2. Coordinator records the issue and relevant details.
3. System links the issue to the transaction.
4. Authorized users can review the blocker.

**A4 – Close Unsuccessful Transaction**

1. Coordinator selects Close Transaction.
2. Coordinator records the unsuccessful outcome and reason.
3. System validates the closure conditions.
4. System closes the transaction.
5. Transaction history remains available.

### 7.124 Exception Flows

- Required negotiation or opportunity relationship is missing.
- Transaction information is incomplete.
- Milestone update is invalid.
- User lacks transaction closure permission.
- Transaction cannot be saved.

### 7.125 Postconditions

- Transaction record is created and maintained.
- Milestones and external dependencies are traceable.
- Transaction outcome is recorded.

### 7.126 Business Boundary

The platform tracks consultancy coordination and recorded transaction milestones. It does not:

- Draft or execute legal agreements.
- Verify legal title.
- Perform statutory or regulatory certification.
- Process payments.
- Provide tax, legal or financial advice.
- Perform mortgage processing.
- Guarantee transaction completion.

---

## UC-016 – Generate and View Reports

### 7.127 Basic Information

| Attribute | Details |
|---|---|
| Use Case ID | UC-016 |
| Use Case Name | Generate and View Reports |
| Epic | EP-014 – Reports and Analytics |
| Primary Actor | Sales Manager |
| Supporting Actors | Business Owner / Sponsor, Internal Management User |
| Priority | Must Have |
| Related User Stories | US-049, US-050, US-051, US-052 |
| Related Business Rules | BRL-147 to BRL-156 |

### 7.128 Description

Allows authorized users to view operational and management reports based on recorded business information.

### 7.129 Trigger

A manager needs to review operational activity or business performance.

### 7.130 Preconditions

1. User is authenticated.
2. User has report access permissions.
3. Relevant reporting data is available.

### 7.131 Main Success Scenario

| Step | Actor Action | System Response |
|---|---|---|
| 1 | Manager opens Reports and Analytics. | System displays available reports. |
| 2 | Manager selects a report. | System displays report criteria. |
| 3 | Manager selects the reporting period and applicable filters. | System validates the criteria. |
| 4 | Manager requests the report. | System retrieves authorized reporting data. |
| 5 | — | System applies approved calculation definitions. |
| 6 | — | System generates the report. |
| 7 | — | System displays report results and reporting context. |
| 8 | Manager reviews the information. | System allows authorized navigation or export where supported. |

### 7.132 Alternative Flows

**A1 – Filter Report**

1. Manager selects additional filters.
2. System validates filter values.
3. Manager refreshes the report.
4. System displays the filtered results.

**A2 – Export Report**

1. Manager selects Export.
2. System checks export permission.
3. System generates the supported export.
4. Manager receives the authorized report output.

**A3 – No Data Available**

1. System retrieves report data.
2. No matching data is found.
3. System displays an appropriate no-data result.
4. The system does not fabricate or infer missing values.

### 7.133 Exception Flows

- Reporting service is unavailable.
- Requested data cannot be retrieved.
- User lacks report access.
- Invalid reporting criteria are submitted.

### 7.134 Postconditions

- Report is displayed or exported where authorized.
- Reporting definitions and access restrictions are respected.

---

## UC-017 – Manage Reference Data and Configuration

### 7.135 Basic Information

| Attribute | Details |
|---|---|
| Use Case ID | UC-017 |
| Use Case Name | Manage Reference Data and Configuration |
| Epic | EP-015 – Administrative Configuration |
| Primary Actor | System Administrator |
| Supporting Actor | Business Owner / Authorized Manager |
| Priority | Should Have |
| Related User Stories | US-053, US-054 |
| Related Business Rules | BRL-160, BRL-164, BRL-165, BRL-166 |

### 7.136 Description

Allows authorized administrators to maintain approved reference values and configurable application settings.

### 7.137 Trigger

A business configuration change is required.

### 7.138 Preconditions

1. Administrator is authenticated.
2. Administrator has configuration permissions.
3. The requested configuration change is authorized.

### 7.139 Main Success Scenario

| Step | Actor Action | System Response |
|---|---|---|
| 1 | Administrator opens Configuration Management. | System displays available configuration categories. |
| 2 | Administrator selects a category. | System displays current values. |
| 3 | Administrator selects Add or Update. | System displays the configuration form. |
| 4 | Administrator enters the new value. | System validates the proposed configuration. |
| 5 | Administrator submits the change. | System checks applicable constraints. |
| 6 | — | System saves the approved configuration. |
| 7 | — | System records the change history. |
| 8 | — | System displays confirmation. |

### 7.140 Alternative Flows

**A1 – Deactivate Reference Value**

1. Administrator selects an existing reference value.
2. Administrator requests deactivation.
3. System checks existing usage and dependencies.
4. System applies the permitted deactivation action.
5. Historical records retain their original reference context.

### 7.141 Exception Flows

- Duplicate reference value is detected.
- Configuration conflicts with an existing rule.
- Administrator lacks required permission.
- Configuration cannot be saved.

### 7.142 Postconditions

- Configuration is updated where permitted.
- Historical information is preserved.
- Changes remain traceable.

---

## UC-018 – Review Audit History

### 7.143 Basic Information

| Attribute | Details |
|---|---|
| Use Case ID | UC-018 |
| Use Case Name | Review Audit History |
| Epic | EP-015 – Administrative Configuration |
| Primary Actor | Authorized Business Manager |
| Supporting Actor | System Administrator |
| Priority | Must Have |
| Related User Stories | US-055 |
| Related Business Rules | BRL-008, BRL-020, BRL-046, BRL-159, BRL-166 |

### 7.144 Description

Allows authorized users to review recorded changes to relevant business and administrative information.

### 7.145 Trigger

A user needs to investigate a change or review the history of a business record.

### 7.146 Preconditions

1. User is authenticated.
2. User has audit history access.
3. Relevant audit records are available.

### 7.147 Main Success Scenario

| Step | Actor Action | System Response |
|---|---|---|
| 1 | User opens Audit History. | System displays the audit search interface. |
| 2 | User selects a record or relevant filter. | System validates search criteria. |
| 3 | User submits the search. | System retrieves authorized audit records. |
| 4 | — | System displays available change information. |
| 5 | User selects an audit entry. | System displays relevant audit details. |
| 6 | User reviews the information. | System maintains audit access controls. |

### 7.148 Alternative Flows

**A1 – No Audit Records Found**

1. User submits a valid search.
2. System finds no matching audit entries.
3. System displays an appropriate no-results message.

### 7.149 Exception Flows

- User lacks audit access.
- Search criteria are invalid.
- Audit service is unavailable.
- Requested audit information is outside the user's permitted visibility.

### 7.150 Postconditions

- Authorized audit information is displayed.
- Audit history remains protected from unauthorized modification.

---

# 8. Use Case Relationships

## 8.1 Primary Business Lifecycle

The following conceptual sequence represents the principal business lifecycle supported by PropConnect.

1. Authenticate User – UC-001.
2. Create and Maintain Property – UC-004.
3. Manage Property Owner Profile – UC-005.
4. Manage Customer Profile – UC-006.
5. Capture and Manage Enquiry – UC-007.
6. Qualify Enquiry and Create Lead – UC-008.
7. Create and Manage Opportunity – UC-009.
8. Assign and Reassign Business Records – UC-010.
9. Schedule and Manage Follow-up – UC-011.
10. Search and Match Properties – UC-012.
11. Schedule and Manage Site Visit – UC-013.
12. Manage Negotiation – UC-014.
13. Manage Transaction Coordination – UC-015.
14. Generate and View Reports – UC-016.

This is a conceptual lifecycle, not a mandatory linear sequence. Some activities can occur independently or repeatedly.

## 8.2 Use Case Dependencies

| Source Use Case | Related Use Case | Relationship |
|---|---|---|
| UC-001 | UC-002 to UC-018 | Authentication is a prerequisite for protected interactions. |
| UC-004 | UC-005 | Property records use owner relationship information where applicable. |
| UC-006 | UC-007 | Enquiries are associated with customer profiles. |
| UC-007 | UC-008 | Eligible enquiries may be qualified and converted into leads. |
| UC-008 | UC-009 | Qualified leads can support opportunity creation. |
| UC-009 | UC-010 | Opportunities may require assignment or reassignment. |
| UC-009 | UC-011 | Opportunities can have associated follow-up activities. |
| UC-004 | UC-012 | Property inventory supports property matching. |
| UC-006 | UC-012 | Customer requirements drive property search and matching. |
| UC-012 | UC-013 | Shortlisted properties may progress to site visit coordination. |
| UC-009 | UC-014 | Eligible opportunities can progress to negotiation. |
| UC-014 | UC-015 | Eligible negotiation outcomes can progress to transaction coordination. |
| UC-001 | UC-003 | Authentication provides the context for dashboard access. |
| UC-002 | UC-018 | User administration changes may generate audit records. |
| UC-004 to UC-017 | UC-018 | Relevant business and administrative changes may be audited. |
| UC-004 to UC-015 | UC-016 | Operational records provide data for management reporting. |

## 8.3 Conceptual Use Case Flow

The following Mermaid diagram represents the major interaction sequence.

```mermaid
flowchart TD
    A["User Authentication"] --> B["Property and Owner Management"]
    A --> C["Customer Management"]

    B --> D["Enquiry Management"]
    C --> D

    D --> E["Enquiry Qualification"]
    E --> F["Lead Management"]
    F --> G["Opportunity Management"]

    G --> H["Agent Assignment"]
    G --> I["Follow-up Management"]
    G --> J["Property Search and Matching"]

    J --> K["Site Visit Management"]
    K --> L["Negotiation Management"]
    L --> M["Transaction Coordination"]

    A --> N["Dashboard and Reporting"]
    B --> N
    C --> N
    D --> N
    F --> N
    G --> N
    I --> N
    K --> N
    L --> N
    M --> N

    A --> O["User and Access Administration"]
    O --> P["Audit History"]
    B --> P
    C --> P
    D --> P
    G --> P
    I --> P
    K --> P
    L --> P
    M --> P
```

---

# 9. Actor-to-Use-Case Matrix

| Actor | Main Use Cases |
|---|---|
| Business Owner / Sponsor | UC-003, UC-016, UC-018 |
| Sales Manager | UC-003, UC-008, UC-009, UC-010, UC-011, UC-014, UC-016, UC-018 |
| Real Estate Agent | UC-001, UC-003, UC-004, UC-005, UC-006, UC-007, UC-008, UC-009, UC-010, UC-011, UC-012, UC-013, UC-014 |
| Operations Coordinator | UC-003, UC-013, UC-015, UC-016, UC-018 |
| System Administrator | UC-001, UC-002, UC-017, UC-018 |
| Property Owner / Seller | External participant in UC-004, UC-005, UC-013 and UC-014 |
| Buyer | External participant in UC-006, UC-007, UC-012, UC-013 and UC-014 |
| Tenant | External participant in UC-006, UC-007, UC-012, UC-013 and UC-014 |
| External Professional / Representative | External participant in UC-015 |

---

# 10. Business Rules and Validation Considerations

The use cases must comply with the following business principles:

1. A customer, enquiry, lead and opportunity are separate business records.
2. An enquiry may be converted into a lead only when the applicable qualification conditions are met.
3. A customer may have multiple enquiries, leads and opportunities.
4. A property record is separate from its owner profile.
5. One owner may be associated with multiple properties.
6. Multiple owners or representatives may be associated with a property where applicable.
7. Property matching does not guarantee availability.
8. Shortlisting does not reserve a property.
9. A site visit does not automatically close an opportunity.
10. A completed follow-up does not automatically mean the associated opportunity has progressed.
11. Rescheduling an activity must preserve relevant history.
12. Negotiation offer versions must remain traceable.
13. Internal approval and external acceptance are distinct.
14. Commercial acceptance does not constitute legal execution.
15. Negotiation closure and transaction closure are separate events.
16. Transaction milestones may depend on external professional activities.
17. Transaction coordination does not imply performance of legal, statutory, tax or banking services.
18. User access must be controlled through applicable permissions.
19. Deactivated user accounts must not erase historical business records.
20. Reporting must use approved KPI definitions and authorized information.

The detailed rules are maintained in PC-RA-005.

---

# 11. Non-Functional Considerations

The use cases must also comply with applicable non-functional requirements in PC-RA-004.

| NFR Area | Application to Use Cases |
|---|---|
| Security | Protected functionality must require authentication and authorization. |
| Privacy | Customer and owner information must be visible only to authorized users. |
| Performance | Search, record retrieval and reporting must meet approved performance expectations. |
| Usability | Forms and workflows should be understandable and consistent. |
| Reliability | Business operations should not result in partial or inconsistent record updates. |
| Data Integrity | Relationships between customers, properties and business records must remain valid. |
| Auditability | Important business and administrative changes must be traceable. |
| Maintainability | Business rules and configurable reference data should be governed. |
| Availability | Application availability must meet approved operational expectations. |
| Recovery | Relevant business data must be protected through approved backup and recovery controls. |

Numeric thresholds and service levels remain subject to validation.

---

# 12. Traceability Matrix

| Use Case | Related User Stories | Related Business Objectives |
|---|---|---|
| UC-001 | US-001 | OBJ-009 |
| UC-002 | US-002, US-003, US-004 | OBJ-009 |
| UC-003 | US-005, US-006, US-007 | OBJ-004, OBJ-008 |
| UC-004 | US-008, US-009, US-010, US-011 | OBJ-001 |
| UC-005 | US-012, US-013, US-014 | OBJ-001 |
| UC-006 | US-015, US-016, US-017 | OBJ-002 |
| UC-007 | US-018, US-019, US-020 | OBJ-003 |
| UC-008 | US-021, US-022 | OBJ-003 |
| UC-009 | US-024, US-025 | OBJ-003, OBJ-007 |
| UC-010 | US-019, US-026, US-027, US-028 | OBJ-005 |
| UC-011 | US-029, US-030, US-031, US-032 | OBJ-004 |
| UC-012 | US-033, US-034, US-035, US-036 | OBJ-007 |
| UC-013 | US-037, US-038, US-039, US-040 | OBJ-006 |
| UC-014 | US-041, US-042, US-043, US-044 | OBJ-007 |
| UC-015 | US-045, US-046, US-047, US-048 | OBJ-007 |
| UC-016 | US-049, US-050, US-051, US-052 | OBJ-008 |
| UC-017 | US-053, US-054 | OBJ-009 |
| UC-018 | US-055 | OBJ-008, OBJ-009 |

---

# 13. Assumptions

| ID | Assumption | Validation Required |
|---|---|---|
| ASM-UC-001 | The initial application supports internal user authentication. | Confirm user access scope. |
| ASM-UC-002 | Role-based permissions govern access to application capabilities. | Confirm role and permission model. |
| ASM-UC-003 | Property and owner information are maintained as separate records. | Confirm data model. |
| ASM-UC-004 | Enquiry qualification precedes lead conversion. | Confirm qualification policy. |
| ASM-UC-005 | Opportunities represent distinct potential transactions. | Confirm opportunity lifecycle. |
| ASM-UC-006 | Follow-up activities can be linked to relevant business records. | Confirm activity relationship model. |
| ASM-UC-007 | Property matching initially uses defined criteria and rules. | Confirm matching approach. |
| ASM-UC-008 | Site visit coordination is managed by internal users. | Confirm operational responsibility. |
| ASM-UC-009 | Negotiation and transaction records are separate. | Confirm lifecycle governance. |
| ASM-UC-010 | External legal and professional activities remain outside platform execution. | Confirm responsibility boundaries. |
| ASM-UC-011 | Management reports use approved business definitions. | Confirm KPI governance. |

---

# 14. Open Questions

| Question ID | Open Question | Impacted Use Cases |
|---|---|---|
| OQ-UC-001 | What authentication and account recovery methods are required? | UC-001, UC-002 |
| OQ-UC-002 | What exact roles and record-level permissions are required? | UC-001, UC-002, UC-018 |
| OQ-UC-003 | What are the mandatory property information fields? | UC-004 |
| OQ-UC-004 | What owner and representative information must be captured? | UC-005 |
| OQ-UC-005 | What customer duplicate identification criteria will be used? | UC-006 |
| OQ-UC-006 | What enquiry qualification criteria must be satisfied? | UC-007, UC-008 |
| OQ-UC-007 | What lead and opportunity lifecycle stages will be approved? | UC-008, UC-009 |
| OQ-UC-008 | What agent assignment and workload policies apply? | UC-010 |
| OQ-UC-009 | What reminder and escalation policies are required? | UC-011 |
| OQ-UC-010 | What property attributes are mandatory matching criteria? | UC-012 |
| OQ-UC-011 | What conditions constitute a confirmed site visit? | UC-013 |
| OQ-UC-012 | What approval authority applies to negotiation decisions? | UC-014 |
| OQ-UC-013 | What transaction milestones and closure conditions are required? | UC-015 |
| OQ-UC-014 | What KPI definitions, filters and reporting periods are approved? | UC-003, UC-016 |
| OQ-UC-015 | What configuration changes require business approval? | UC-017 |
| OQ-UC-016 | What audit retention and review requirements apply? | UC-018 |

---

# 15. Review and Validation

## 15.1 Review Checklist

| Review Item | Status |
|---|---|
| Actors identified | Completed – Proposed |
| Use case catalogue established | Completed |
| Main use case specifications documented | Completed |
| Main success scenarios documented | Completed |
| Alternative flows documented | Completed |
| Exception flows documented | Completed |
| Preconditions and postconditions documented | Completed |
| Use case relationships identified | Completed |
| Actor-to-use-case mapping documented | Completed |
| User story traceability documented | Completed |
| Business rule references included | Completed |
| Detailed stakeholder validation | Pending |
| Functional requirement cross-validation | Pending |
| Formal approval | Pending |

## 15.2 Approval Record

| Role | Name | Decision | Date |
|---|---|---|---|
| Business Owner / Sponsor | To be confirmed | Pending | Pending |
| Business Analyst | Rushikesh Gaikwad | Prepared | 17 January 2027 |
| Sales Manager | To be confirmed | Pending | Pending |
| Development Lead | To be confirmed | Pending | Pending |
| QA Lead | To be confirmed | Pending | Pending |

---

# 16. Conclusion

This document establishes 18 proposed use cases covering the major functional capabilities of PropConnect.

The use cases provide a structured view of user-system interactions, including normal business flows, alternative scenarios, exception handling and expected outcomes.

They provide a foundation for the next stages of solution design and delivery, including:

- Use case diagrams.
- Detailed activity and sequence diagrams.
- User interface wireframes.
- Data model and entity relationship design.
- Technical and infrastructure architecture.
- Functional test scenario development.
- Agile backlog refinement.

The use cases will be updated as business rules, functional requirements and stakeholder expectations are validated.

**Document Status: Draft – For Analysis and Validation**

**End of Document**


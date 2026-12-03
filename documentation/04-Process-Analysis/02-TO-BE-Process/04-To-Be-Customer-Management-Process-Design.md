# PC-PA-032 – To-Be Customer Management Process Design

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-032 |
| Document Name | To-Be Customer Management Process Design |
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Business Domain | Residential Real Estate Consultancy |
| Process Group | PG-003 – Customer Management |
| Related Process IDs | PR-009 to PR-012 |
| Document Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Created Date | 01 December 2026 |
| Review Status | Pending Review |
| Approval Status | Pending Approval |
| Related Framework | PC-PA-029 – To-Be Business Process Framework and Future-State Design Principles |
| Related Process Designs | PC-PA-030 – To-Be Property Acquisition and Management; PC-PA-031 – To-Be Property Owner and Seller Management |

---

## 1. Purpose

This document defines the proposed future-state Customer Management process for the PropConnect platform.

The process establishes a centralized approach to customer identification, registration, profile management, requirement capture, classification, communication history and customer lifecycle management.

It is intended to ensure that buyer and tenant information is captured consistently, maintained accurately and made available to authorized internal users throughout the real estate consultancy lifecycle.

The process also establishes the relationship between customer records and operational records such as enquiries, leads, opportunities, follow-ups, property recommendations, site visits, negotiations and transactions.

## 2. Business Context

Customer information is a core business asset for a real estate consultancy.

A customer may approach the consultancy to purchase or rent a residential property. The same customer may submit multiple enquiries over time, explore different properties, revise requirements or engage with the consultancy for more than one transaction.

PropConnect must therefore distinguish the customer master record from individual enquiries, leads and opportunities.

A customer profile should represent the person or organization, while each enquiry or business opportunity should represent a separate operational interaction or requirement.

This separation will enable the consultancy to maintain a consistent customer history without creating unnecessary duplicate customer records.

### 2.1 Future-State Vision

To establish a centralized customer information management capability that enables authorized users to register customers, maintain accurate profiles, capture property requirements and access relevant customer history across connected business processes.

### 2.2 Business Value

The proposed process is expected to support:

- Centralized buyer and tenant information.
- Reduced duplicate customer records.
- Consistent customer registration.
- Structured capture of property preferences and requirements.
- Improved customer information retrieval.
- Better visibility of customer interactions.
- Reuse of customer information across multiple enquiries.
- Improved coordination between agents and operations teams.
- Better customer information quality for management reporting.

## 3. Process Objectives

| Objective ID | Process Objective | Expected Outcome |
|---|---|---|
| TCM-OBJ-001 | Centralize customer information | A common customer profile is maintained in PropConnect. |
| TCM-OBJ-002 | Standardize customer registration | Customer information follows a consistent capture structure. |
| TCM-OBJ-003 | Reduce duplicate customer records | Potential duplicate customer profiles are identified and reviewed. |
| TCM-OBJ-004 | Improve customer profile completeness | Required customer information is captured and maintained. |
| TCM-OBJ-005 | Capture customer requirements systematically | Property preferences are maintained in a structured format. |
| TCM-OBJ-006 | Improve customer classification | Customers can be categorized according to their business relationship and requirements. |
| TCM-OBJ-007 | Improve customer interaction visibility | Relevant communication history is recorded and accessible. |
| TCM-OBJ-008 | Support downstream processes | Customer information is available to authorized connected processes. |
| TCM-OBJ-009 | Improve customer information maintenance | Profile changes are recorded with appropriate traceability. |

## 4. Process Scope

### 4.1 In Scope

The proposed future-state process includes:

1. Customer identification.
2. Customer information collection.
3. Customer registration.
4. Existing customer identification and retrieval.
5. Duplicate customer identification and review.
6. Customer profile validation.
7. Customer classification.
8. Buyer and tenant profile management.
9. Customer contact information maintenance.
10. Customer requirement and preference capture.
11. Customer communication and interaction history.
12. Customer profile updates.
13. Customer lifecycle status management.
14. Customer information retrieval and reuse.
15. Customer profile suspension and archival.
16. Integration with enquiry, lead and opportunity management.

### 4.2 Out of Scope

The following activities are outside the scope of this process:

- Property search and matching execution.
- Enquiry qualification and lead conversion.
- Negotiation management.
- Transaction execution.
- Financial assessment or lending decisions.
- Independent identity verification by external authorities.
- Credit scoring or financial eligibility assessment.
- Marketing automation and bulk promotional campaigns.
- Legal or financial advisory services.

These activities may consume customer information through their respective processes.

## 5. Process Identification

| Attribute | Description |
|---|---|
| Process Group | PG-003 – Customer Management |
| Related Process IDs | PR-009 to PR-012 |
| Proposed Process Owner | Sales Manager / Business Owner |
| Operational Participants | Real Estate Agent, Operations Coordinator |
| Supporting Participant | System Administrator |
| External Participants | Buyer, Tenant, Customer Representative |
| Process Trigger | A new customer is identified or an existing customer profile requires maintenance. |
| Process Input | Customer identity and contact details, property requirements and interaction information. |
| Process Output | A registered and maintained customer profile with relevant requirements and interaction history. |
| Primary System | PropConnect |
| Process Frequency | Event-driven |

## 6. Future-State Process Architecture

The process will consist of four connected subprocesses.

| Process ID | Subprocess | Description |
|---|---|---|
| PR-009 | Customer Identification and Registration | Identify customers, search existing profiles and register new customers. |
| PR-010 | Customer Profile Validation and Classification | Validate customer information and assign appropriate classifications. |
| PR-011 | Customer Requirement and Preference Management | Capture, maintain and update customer property requirements. |
| PR-012 | Customer Information Maintenance and Interaction Management | Maintain customer information, interaction history and lifecycle status. |

### 6.1 Customer Information Management Principles

The proposed process will follow these principles:

1. One customer should have one primary customer profile wherever identity matching permits.
2. A customer may have multiple enquiries and opportunities.
3. Customer information must be maintained independently from enquiry and lead records.
4. Customer requirements may change over time and should be maintained as dated or versioned business information where necessary.
5. Customer classifications should support the consultancy's residential sales and rental activities.
6. Customer interactions should be traceable.
7. Customer information must be accessible only to authorized users.
8. Historical information should be retained according to approved data retention rules.

## 7. Future-State Process Workflow

### 7.1 Stage 1 – Customer Identification

**Trigger:** A buyer or tenant approaches the consultancy through a direct enquiry, referral, agent interaction or another supported communication channel.

1. An agent or authorized internal user identifies the customer.
2. The user collects available customer information.
3. The user identifies the source of the customer interaction.
4. The user determines the customer's broad requirement category, such as buying or renting.
5. The user searches PropConnect for an existing customer profile.
6. The system performs a potential matching search using configured identification attributes.
7. If an existing profile is identified, the user reviews the record.
8. If no suitable profile is identified, the user initiates customer registration.
9. If multiple possible matches exist, the records are referred for duplicate review.

**Expected Outcome:** The customer is identified and an existing profile is reused wherever appropriate.

### 7.2 Stage 2 – Customer Registration

1. The authorized user opens the customer registration interface.
2. The user selects the appropriate customer category.
3. The user enters the customer's name and available contact information.
4. The user captures the customer source.
5. The user records the initial business requirement category.
6. The system validates mandatory information.
7. The system checks for potential duplicate customer records.
8. The user reviews any possible matching profiles.
9. The user confirms whether an existing profile should be reused or a new profile created.
10. The system creates a new customer record where required.
11. The system generates a unique Customer ID.
12. The customer profile is assigned an appropriate initial status.

**Expected Outcome:** A unique customer profile is created or an existing profile is retrieved.

### 7.3 Stage 3 – Customer Information Validation

1. The Operations Coordinator or authorized reviewer reviews the submitted customer information.
2. The reviewer checks mandatory fields and contact information.
3. The reviewer identifies missing or inconsistent details.
4. If clarification is required, the customer profile is marked as Information Required.
5. The responsible agent coordinates with the customer to obtain the missing information.
6. The agent updates the customer profile.
7. The system records the update history.
8. Once the applicable information is complete, the profile is marked as validated for operational use.

**Expected Outcome:** Customer information is sufficiently complete for the intended business activity.

### 7.4 Stage 4 – Customer Classification

1. The user reviews the customer's business requirement.
2. The user selects the appropriate customer classification.
3. The system records the classification.
4. Where the customer has both buying and rental requirements, the applicable classifications are recorded.
5. The user may record additional customer categories where the business rules permit.
6. The system maintains the customer classification for search, reporting and operational visibility.

**Expected Outcome:** Customers can be identified and categorized according to their consultancy requirements.

### 7.5 Stage 5 – Customer Requirement Capture

1. The agent discusses the customer's property requirement.
2. The agent captures the requirement category: purchase or rental.
3. The agent records preferred property type.
4. The agent records preferred location or locality.
5. The agent records budget or expected rental range.
6. The agent records preferred property configuration, such as bedroom count.
7. The agent records additional preferences and constraints.
8. The agent clarifies mandatory requirements versus flexible preferences.
9. The system saves the requirement information.
10. The requirement is made available to Property Search and Matching.
11. If the customer changes the requirement, the updated information is recorded without unnecessarily losing relevant history.

**Expected Outcome:** Customer requirements are structured and available for downstream property search and matching.

### 7.6 Stage 6 – Customer Interaction Management

1. An agent or authorized user communicates with the customer.
2. The user records the interaction against the customer profile.
3. The interaction date, channel and purpose are recorded.
4. The user captures the interaction outcome.
5. If further action is required, a follow-up activity is created or associated.
6. The responsible agent and expected due date are recorded.
7. Relevant interaction history is made available to authorized users.
8. Where the interaction creates a new enquiry, the enquiry is registered through PG-004.

**Expected Outcome:** Customer interactions and follow-up requirements are traceable.

### 7.7 Stage 7 – Customer Profile Maintenance

1. The agent receives updated customer information.
2. The agent retrieves the existing customer profile.
3. The agent updates the applicable fields.
4. The system validates the updated information.
5. The system records the user, timestamp and changed information.
6. If customer requirements have changed, the relevant requirement record is updated.
7. Connected operational processes can retrieve the updated information according to their permissions.

**Expected Outcome:** Customer information remains current and reusable.

### 7.8 Stage 8 – Customer Profile Suspension and Archival

1. An authorized user identifies a reason to suspend or archive a customer profile.
2. The user selects the applicable reason.
3. The system checks for active enquiries, leads, opportunities, follow-ups, site visits or transactions.
4. If active business records exist, the system identifies the dependencies for review.
5. The responsible user determines the required action.
6. The authorized user confirms the appropriate lifecycle change.
7. The system updates the customer profile status.
8. Historical interactions and linked business records remain available according to access and retention rules.

**Expected Outcome:** Customer profiles are managed through controlled lifecycle actions without losing relevant business history.

## 8. Proposed Customer Profile Information Structure

| Data ID | Attribute | Description | Mandatory / Conditional |
|---|---|---|---|
| TCM-D-001 | Customer ID | Unique system-generated customer identifier | Mandatory |
| TCM-D-002 | Customer Type | Individual or organization, where supported | Mandatory |
| TCM-D-003 | Customer Name | Full customer name or organization name | Mandatory |
| TCM-D-004 | Primary Contact Number | Primary contact number | Mandatory for operational contact |
| TCM-D-005 | Alternate Contact Number | Additional contact number | Optional |
| TCM-D-006 | Email Address | Customer email address | Conditional |
| TCM-D-007 | Communication Address | Customer communication address, where provided | Optional |
| TCM-D-008 | Preferred Communication Channel | Preferred communication method | Optional |
| TCM-D-009 | Customer Source | Source through which the customer was identified | Mandatory |
| TCM-D-010 | Customer Category | Buyer, tenant or other supported classification | Mandatory |
| TCM-D-011 | Customer Profile Status | Current profile lifecycle status | Mandatory |
| TCM-D-012 | Contact Verification Status | Contact information review status | Mandatory |
| TCM-D-013 | Assigned Agent ID | Reference to the responsible agent | Conditional |
| TCM-D-014 | Customer Remarks | Relevant operational remarks | Optional |
| TCM-D-015 | Created By | User who created the profile | System maintained |
| TCM-D-016 | Created Date | Profile creation timestamp | System maintained |
| TCM-D-017 | Last Updated By | User who last modified the profile | System maintained |
| TCM-D-018 | Last Updated Date | Last update timestamp | System maintained |
| TCM-D-019 | Interaction History | References to customer interactions | System maintained |
| TCM-D-020 | Requirement References | References to associated customer requirements | System maintained |

## 9. Customer Requirement Information Structure

Customer requirements must be maintained as structured information associated with the customer profile.

A customer may have more than one requirement over time. Requirements should therefore be represented separately from the customer master record.

### 9.1 Proposed Requirement Attributes

| Data ID | Attribute | Description |
|---|---|---|
| TCM-REQ-001 | Requirement ID | Unique requirement identifier. |
| TCM-REQ-002 | Customer ID | Related customer profile. |
| TCM-REQ-003 | Requirement Type | Purchase or rental. |
| TCM-REQ-004 | Property Type | Apartment, flat, independent house or other supported type. |
| TCM-REQ-005 | Preferred Location | Preferred locality or geographic area. |
| TCM-REQ-006 | Budget Minimum | Minimum expected purchase or rental amount, where applicable. |
| TCM-REQ-007 | Budget Maximum | Maximum expected purchase or rental amount, where applicable. |
| TCM-REQ-008 | Bedroom Configuration | Preferred bedroom count or configuration. |
| TCM-REQ-009 | Furnishing Preference | Furnished, semi-furnished, unfurnished or other supported values. |
| TCM-REQ-010 | Preferred Possession Timeline | Expected occupancy or possession timeline. |
| TCM-REQ-011 | Additional Preferences | Other relevant customer preferences. |
| TCM-REQ-012 | Mandatory Criteria | Requirements that must be satisfied. |
| TCM-REQ-013 | Flexible Criteria | Preferences that may be adjusted. |
| TCM-REQ-014 | Requirement Status | Current requirement lifecycle status. |
| TCM-REQ-015 | Requirement Created Date | Date the requirement was captured. |
| TCM-REQ-016 | Last Updated Date | Last requirement update timestamp. |
| TCM-REQ-017 | Requirement Source | Source of requirement information. |

### 9.2 Requirement Management Principles

- Requirements must be linked to a valid Customer ID.
- Requirements must be maintained separately from customer master information.
- A customer may have multiple requirements.
- Purchase and rental requirements must be distinguishable.
- Budget values must be interpreted according to the requirement type.
- Mandatory criteria and flexible preferences should be distinguishable.
- Requirement changes should be traceable.
- Requirements should be made available to PG-008 – Property Search and Matching.
- A requirement should not automatically be treated as a qualified lead or opportunity.

## 10. Proposed Customer Classification Model

| Classification ID | Customer Classification | Description |
|---|---|---|
| TCM-CLS-001 | Buyer | Customer seeking to purchase a residential property. |
| TCM-CLS-002 | Tenant | Customer seeking to rent a residential property. |
| TCM-CLS-003 | Buyer and Tenant | Customer with both purchase and rental requirements. |
| TCM-CLS-004 | Other Customer Category | Additional classification if approved by the business. |

The classification model should remain configurable to support future business requirements.

## 11. Proposed Customer Profile Status Model

| Status ID | Status | Description |
|---|---|---|
| TCM-STS-001 | Draft | Customer information is being captured. |
| TCM-STS-002 | Submitted | Customer profile has been submitted for review. |
| TCM-STS-003 | Validation Pending | Customer information is awaiting validation. |
| TCM-STS-004 | Information Required | Additional customer information is required. |
| TCM-STS-005 | Active | Customer profile is available for authorized operational use. |
| TCM-STS-006 | Pending Review | Customer information requires further review. |
| TCM-STS-007 | On Hold | Customer profile is temporarily suspended. |
| TCM-STS-008 | Inactive | Customer profile is no longer actively used for current operations. |
| TCM-STS-009 | Archived | Customer profile is retained for historical reference. |

**Status governance:** Customer profile status, requirement status, enquiry status and lead status are separate business concepts and must not be treated as interchangeable.

## 12. Decision Gateway Register

| Gateway ID | Decision Point | Condition | Proposed Outcome |
|---|---|---|---|
| TCM-DEC-001 | Does a customer profile already exist? | Matching profile found | Retrieve and review existing profile. |
| TCM-DEC-002 | Is a potential duplicate identified? | Multiple possible matches | Route for duplicate review. |
| TCM-DEC-003 | Is mandatory customer information complete? | Required fields missing | Request additional information. |
| TCM-DEC-004 | Is customer information sufficiently validated? | Required information accepted | Proceed with operational use. |
| TCM-DEC-005 | What is the customer's requirement category? | Purchase, rental or both | Apply relevant classification. |
| TCM-DEC-006 | Is customer requirement information complete? | Required criteria missing | Request clarification. |
| TCM-DEC-007 | Has the customer requirement changed? | Updated requirements received | Update the applicable requirement record. |
| TCM-DEC-008 | Does the customer interaction require follow-up? | Further action required | Create or associate follow-up activity. |
| TCM-DEC-009 | Has the interaction created a new enquiry? | New property-related enquiry identified | Initiate PG-004 – Enquiry Management. |
| TCM-DEC-010 | Does the customer have active business dependencies? | Active linked records exist | Review dependencies before archival. |

## 13. Proposed Business Rules

| Rule ID | Business Rule |
|---|---|
| TCM-BR-001 | Every customer profile must have a unique system-generated Customer ID. |
| TCM-BR-002 | Customer profiles must be maintained independently from enquiry and lead records. |
| TCM-BR-003 | Potential duplicate customer records must be identified before creating a new profile. |
| TCM-BR-004 | Existing customer profiles should be reused where identity matching is sufficiently established. |
| TCM-BR-005 | Mandatory customer information must be captured before profile activation. |
| TCM-BR-006 | Customer contact information must follow configured validation rules. |
| TCM-BR-007 | A customer may have multiple enquiries over time. |
| TCM-BR-008 | A customer may have multiple property requirements. |
| TCM-BR-009 | Purchase and rental requirements must be distinguishable. |
| TCM-BR-010 | Customer requirements must be linked to a valid Customer ID. |
| TCM-BR-011 | Customer requirement updates must not unnecessarily overwrite historical information. |
| TCM-BR-012 | Mandatory criteria and flexible preferences should be separately identifiable. |
| TCM-BR-013 | Customer interactions must be recorded against the relevant customer profile. |
| TCM-BR-014 | Follow-up activities must be linked to the relevant customer and operational context. |
| TCM-BR-015 | An enquiry must be registered through PG-004 rather than represented only as a customer profile update. |
| TCM-BR-016 | Customer profile changes must be traceable. |
| TCM-BR-017 | Customer information must be accessible according to assigned user permissions. |
| TCM-BR-018 | Customer profile archival must not automatically delete linked enquiries, leads or transactions. |
| TCM-BR-019 | Active business dependencies must be reviewed before profile archival. |
| TCM-BR-020 | Customer information must be used only for authorized business purposes. |
| TCM-BR-021 | Customer profile status and requirement status must be managed independently. |
| TCM-BR-022 | Customer records must retain their unique identifiers even when profile information is updated. |

## 14. Customer Interaction Management

### 14.1 Interaction Information

| Data ID | Attribute | Description |
|---|---|---|
| TCM-INT-001 | Interaction ID | Unique interaction identifier. |
| TCM-INT-002 | Customer ID | Related customer profile. |
| TCM-INT-003 | Requirement ID | Related requirement, where applicable. |
| TCM-INT-004 | Enquiry ID | Related enquiry, where applicable. |
| TCM-INT-005 | Agent ID | Internal user responsible for the interaction. |
| TCM-INT-006 | Interaction Date | Date and time of interaction. |
| TCM-INT-007 | Interaction Channel | Phone, email, in-person meeting or another supported channel. |
| TCM-INT-008 | Interaction Purpose | Reason for communication. |
| TCM-INT-009 | Interaction Outcome | Result of the interaction. |
| TCM-INT-010 | Follow-up Required | Indicates whether additional action is required. |
| TCM-INT-011 | Follow-up Reference | Reference to a related follow-up activity. |
| TCM-INT-012 | Interaction Remarks | Relevant operational notes. |

### 14.2 Interaction Management Principles

- Interactions should be linked to the relevant customer.
- Requirement-specific interactions should reference the applicable requirement.
- Enquiry-specific interactions should reference the relevant enquiry.
- Follow-up requirements should be linked to PG-007.
- Interaction history should be available to authorized users.
- Sensitive personal information should not be unnecessarily recorded in free-text remarks.

## 15. Exception Handling

| Exception ID | Scenario | Proposed Process Response |
|---|---|---|
| TCM-EX-001 | Incomplete customer information | Keep the profile in Information Required status. |
| TCM-EX-002 | Potential duplicate customer record | Route the record for duplicate review. |
| TCM-EX-003 | Conflicting contact information | Request clarification and record the correction history. |
| TCM-EX-004 | Customer cannot be contacted | Record the interaction outcome and initiate appropriate follow-up. |
| TCM-EX-005 | Customer has both purchase and rental requirements | Maintain distinct requirement records under the same customer profile. |
| TCM-EX-006 | Customer changes property requirements | Update the applicable requirement and retain relevant history. |
| TCM-EX-007 | Customer provides incomplete requirement details | Save available information and request clarification. |
| TCM-EX-008 | Customer submits a new enquiry | Initiate a separate enquiry record linked to the customer. |
| TCM-EX-009 | Customer interaction is not recorded | Provide a mechanism for authorized users to record the missing interaction. |
| TCM-EX-010 | Customer requests correction of personal information | Update the profile through the authorized maintenance process. |
| TCM-EX-011 | Customer profile has active enquiries or opportunities | Review dependencies before archival. |
| TCM-EX-012 | Unauthorized profile modification is attempted | Prevent the action and record the security event. |
| TCM-EX-013 | Customer has multiple similar profiles | Refer the records for duplicate assessment and authorized resolution. |
| TCM-EX-014 | Customer requirement becomes inactive | Update the requirement status without automatically deactivating the customer profile. |
| TCM-EX-015 | Customer profile is no longer operationally active | Update the appropriate lifecycle status while retaining required history. |

## 16. System Functional Capabilities

| Capability ID | Functional Capability | Description |
|---|---|---|
| TCM-FC-001 | Customer Registration | Create and maintain customer profiles. |
| TCM-FC-002 | Unique Customer Reference | Generate unique Customer IDs. |
| TCM-FC-003 | Duplicate Customer Detection | Identify potential duplicate profiles. |
| TCM-FC-004 | Customer Profile Search | Search and retrieve customer records. |
| TCM-FC-005 | Customer Information Validation | Validate mandatory fields and permitted values. |
| TCM-FC-006 | Customer Classification | Classify buyers, tenants and supported categories. |
| TCM-FC-007 | Customer Requirement Management | Capture and maintain property requirements. |
| TCM-FC-008 | Multiple Requirement Support | Support multiple requirements under one customer profile. |
| TCM-FC-009 | Requirement History | Retain relevant requirement changes and history. |
| TCM-FC-010 | Customer Interaction History | Maintain customer communication records. |
| TCM-FC-011 | Customer Profile Maintenance | Update customer information with change history. |
| TCM-FC-012 | Customer Lifecycle Management | Manage customer profile statuses. |
| TCM-FC-013 | Follow-up Integration | Support customer-related follow-up activities. |
| TCM-FC-014 | Enquiry Integration | Associate customer profiles with separate enquiry records. |
| TCM-FC-015 | Role-Based Access | Restrict customer information access based on permissions. |
| TCM-FC-016 | Customer Activity Reporting | Provide visibility into customer profiles and activities. |

## 17. Proposed Process Controls

| Control ID | Control Description | Control Type |
|---|---|---|
| TCM-CTRL-001 | Unique customer reference generation | Preventive |
| TCM-CTRL-002 | Duplicate customer identification | Preventive |
| TCM-CTRL-003 | Mandatory customer information validation | Preventive |
| TCM-CTRL-004 | Customer requirement completeness validation | Preventive |
| TCM-CTRL-005 | Customer and enquiry record separation | Preventive |
| TCM-CTRL-006 | Role-based customer information access | Preventive |
| TCM-CTRL-007 | Customer profile change history | Detective |
| TCM-CTRL-008 | Requirement update traceability | Detective |
| TCM-CTRL-009 | Customer interaction recording | Detective |
| TCM-CTRL-010 | Active dependency review before archival | Preventive |
| TCM-CTRL-011 | Authorized profile modification | Preventive |
| TCM-CTRL-012 | Customer information completeness review | Detective |

## 18. Performance Measurement and KPIs

| KPI ID | KPI | Measurement Formula |
|---|---|---|
| TCM-KPI-001 | Customer Profile Completeness Rate | Complete customer profiles / Total customer profiles assessed × 100 |
| TCM-KPI-002 | Customer Registration Processing Time | Average time between registration initiation and profile creation |
| TCM-KPI-003 | Duplicate Customer Identification Rate | Potential duplicate profiles identified / Total profiles submitted × 100 |
| TCM-KPI-004 | Customer Contact Information Completeness | Customer profiles with required contact information / Total profiles assessed × 100 |
| TCM-KPI-005 | Customer Requirement Completeness Rate | Complete requirement records / Total requirement records assessed × 100 |
| TCM-KPI-006 | Customer Information Update Time | Average time between receipt of updated information and profile update |
| TCM-KPI-007 | Customer Interaction Recording Rate | Recorded customer interactions / Total interactions required to be recorded × 100 |
| TCM-KPI-008 | Customer Information Retrieval Time | Average time required to retrieve a customer profile |
| TCM-KPI-009 | Customer Requirement Update Compliance | Required requirement updates completed / Total required requirement updates × 100 |
| TCM-KPI-010 | Customer Profile Validation Rate | Profiles validated for operational use / Total profiles submitted for validation × 100 |

Baselines, targets, reporting frequency and accountable KPI owners must be established through business validation and reliable operational data.

## 19. AS-IS to To-Be Improvement Assessment

| AS-IS Improvement Area | Proposed To-Be Design Response | Expected Benefit |
|---|---|---|
| Customer information may be maintained across different records or channels. | Centralized customer profile. | Improved information accessibility. |
| Duplicate customer profiles may be created. | Duplicate identification and existing profile reuse. | Reduced duplication. |
| Customer and enquiry information may be mixed. | Separate customer master and enquiry records. | Clearer data ownership and process boundaries. |
| Customer requirements may be captured inconsistently. | Structured requirement records. | Improved requirement quality. |
| Customer requirements may change without traceability. | Requirement history and controlled updates. | Better requirement continuity. |
| Customer interactions may not be consistently recorded. | Centralized interaction history. | Improved coordination. |
| Follow-up responsibilities may be unclear. | Integration with Follow-up Management. | Better action visibility. |
| Customer information may not be reused across processes. | Shared customer profile references. | Reduced repeated data capture. |
| Customer archival may affect linked operational records. | Controlled archival with dependency checks. | Improved historical record integrity. |

## 20. Dependencies and Process Handoffs

### 20.1 Upstream Dependencies

| Dependency ID | Dependency | Related Process |
|---|---|---|
| TCM-DEP-001 | User must have appropriate permissions to create or maintain customer profiles. | PG-013 – User and Access Administration |
| TCM-DEP-002 | Agent information must be available for customer responsibility assignment. | PG-006 – Agent Assignment and Coordination |
| TCM-DEP-003 | Customer information may originate from direct enquiries. | PG-004 – Enquiry Management |

### 20.2 Downstream Handoffs

| Handoff ID | From | To | Information Transferred |
|---|---|---|---|
| TCM-HO-001 | PG-003 | PG-004 | Customer profile reference for enquiry registration. |
| TCM-HO-002 | PG-003 | PG-005 | Customer information and related requirement references for lead and opportunity management. |
| TCM-HO-003 | PG-003 | PG-007 | Customer communication and follow-up requirements. |
| TCM-HO-004 | PG-003 | PG-008 | Structured customer requirements for property search and matching. |
| TCM-HO-005 | PG-003 | PG-009 | Customer and requirement information for site visit coordination. |
| TCM-HO-006 | PG-003 | PG-010 | Relevant customer and requirement information for negotiation coordination. |
| TCM-HO-007 | PG-003 | PG-011 | Customer information required for transaction coordination. |
| TCM-HO-008 | PG-003 | PG-012 | Customer profile and activity information for reporting. |

## 21. Traceability

### 21.1 Business Objective Traceability

| Business Objective | To-Be Design Contribution |
|---|---|
| OBJ-002 – Improve Customer Information Management | Establishes centralized customer profiles, validation and maintenance. |
| OBJ-003 – Improve Enquiry and Lead Tracking | Provides consistent customer references for enquiries and leads. |
| OBJ-004 – Improve Follow-up Management | Enables customer interaction and follow-up traceability. |
| OBJ-005 – Improve Agent Coordination | Provides shared customer information to authorized agents. |
| OBJ-006 – Standardize Site Visit Coordination | Makes customer requirements available for site visit planning. |
| OBJ-007 – Improve Negotiation and Transaction Tracking | Provides relevant customer and requirement information to downstream processes. |
| OBJ-008 – Improve Management Reporting | Provides structured customer information for operational reporting. |
| OBJ-009 – Reduce Manual Operational Effort | Reduces repeated customer data capture and reconciliation. |

### 21.2 Related Process Documents

| Reference | Related Document |
|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment |
| PC-PA-009 | AS-IS Customer Management Process Analysis |
| PC-PA-010 | AS-IS Customer Management BPMN Process Diagram |
| PC-PA-029 | To-Be Business Process Framework and Future-State Design Principles |
| PC-PA-030 | To-Be Property Acquisition and Management Process Design |
| PC-PA-031 | To-Be Property Owner and Seller Management Process Design |

## 22. Implementation Considerations

The following considerations should guide subsequent solution and requirements design:

1. Customer profiles and enquiry records should be separate entities.
2. A customer should be able to have multiple enquiries and requirements.
3. Customer profiles should support both buyer and tenant classifications.
4. Duplicate identification should use configurable matching attributes.
5. Customer requirements should be stored in structured fields.
6. Requirement changes should preserve relevant historical information.
7. Customer interactions should be linked to the relevant profile.
8. Follow-up activities should reference the relevant customer and operational context.
9. Customer information should be available to connected processes through controlled access.
10. Customer profile archival should preserve linked historical business records.
11. The system should support searching customer profiles using suitable identification and contact attributes.
12. Data retention, privacy and access requirements should be incorporated into detailed requirements.

## 23. Open Design Decisions and Validation Questions

| Question ID | Design Question | Impact Area |
|---|---|---|
| TCM-OQ-001 | What customer information is mandatory during initial registration? | Data design |
| TCM-OQ-002 | Which attributes should be used for duplicate customer identification? | Duplicate detection |
| TCM-OQ-003 | Should individual and organizational customers both be supported in the initial release? | Customer model |
| TCM-OQ-004 | What customer categories are required for the consultancy? | Classification |
| TCM-OQ-005 | What property requirement attributes should be mandatory? | Requirement capture |
| TCM-OQ-006 | How should purchase and rental requirements be differentiated? | Requirement model |
| TCM-OQ-007 | Can a customer maintain multiple active requirements simultaneously? | Requirement management |
| TCM-OQ-008 | How should historical customer requirements be retained? | Data governance |
| TCM-OQ-009 | Which roles may create, update and archive customer profiles? | Access control |
| TCM-OQ-010 | What communication channels should be recorded? | Interaction management |
| TCM-OQ-011 | Should customer interactions be captured manually or through supported integrations? | System integration |
| TCM-OQ-012 | What customer information should be visible to different internal roles? | Security |
| TCM-OQ-013 | What conditions should trigger customer profile suspension or archival? | Lifecycle management |
| TCM-OQ-014 | What data retention and privacy requirements apply to customer information? | Data governance |
| TCM-OQ-015 | How should customer profile changes affect active enquiries and opportunities? | Cross-process integration |

## 24. Assumptions and Constraints

### 24.1 Assumptions

| Assumption ID | Assumption |
|---|---|
| TCM-ASM-001 | Customer information will be maintained centrally in PropConnect. |
| TCM-ASM-002 | Customer profiles will be maintained independently from enquiries and leads. |
| TCM-ASM-003 | A customer may have multiple enquiries over time. |
| TCM-ASM-004 | A customer may have multiple property requirements. |
| TCM-ASM-005 | Purchase and rental requirements will be supported. |
| TCM-ASM-006 | Customer information will be maintained by authorized internal users. |
| TCM-ASM-007 | Customer interactions may require follow-up activities. |
| TCM-ASM-008 | Customer requirement changes will be traceable. |
| TCM-ASM-009 | Customer profile and requirement lifecycle statuses will be managed independently. |

### 24.2 Constraints

| Constraint ID | Constraint |
|---|---|
| TCM-CON-001 | Customer information quality depends on the information received from relevant parties. |
| TCM-CON-002 | Identity matching cannot guarantee that two records refer to the same individual without appropriate review. |
| TCM-CON-003 | External identity verification integrations are not included in the initial process design. |
| TCM-CON-004 | Data retention and privacy requirements require confirmation. |
| TCM-CON-005 | Advanced marketing automation and customer engagement campaigns are outside the initial process scope. |

## 25. Entry and Exit Criteria

### Entry Criteria

- A buyer, tenant or prospective customer has been identified.
- Initial customer information is available.
- An authorized internal user can initiate customer registration.
- The user has appropriate access permissions.

### Exit Criteria

The process reaches an appropriate controlled outcome when:

- A new customer profile has been registered.
- An existing customer profile has been retrieved and updated.
- Customer information has been validated for operational use.
- Customer classification has been recorded.
- Customer requirements have been captured or updated.
- Customer interactions have been recorded where applicable.
- Relevant enquiry and follow-up references have been established.
- A customer profile has been placed on hold, made inactive or archived through an authorized process.

## 26. Expected Business Benefits

The proposed future-state process is expected to provide:

- A centralized customer information repository.
- Reduced duplicate customer records.
- Improved customer information completeness.
- Clear separation between customer, enquiry and lead records.
- Structured customer requirement management.
- Better visibility of customer preferences and changes.
- Improved continuity of customer interactions.
- Better agent coordination.
- Reusable customer information across operational processes.
- Improved reporting and traceability.

## 27. Review and Validation

| Review Area | Review Responsibility | Status |
|---|---|---|
| Customer registration process | Business Owner / Sales Manager | Pending |
| Customer information requirements | Operations Coordinator / Real Estate Agent | Pending |
| Customer classification model | Business Owner / Sales Manager | Pending |
| Customer requirement information structure | Sales Manager / Real Estate Agent | Pending |
| Customer interaction management | Sales Manager / Real Estate Agent | Pending |
| Enquiry and lead integration | Relevant Process Owners | Pending |
| Access and data protection | System Administrator / Technical Team | Pending |
| KPI definitions | Business Owner / Management | Pending |

## 28. Conclusion

The proposed To-Be Customer Management process establishes a centralized and structured approach to customer registration, classification, requirement capture, profile maintenance and interaction management.

By maintaining customer profiles independently from enquiries and leads, supporting multiple requirements under a single customer profile and integrating customer information with downstream operational processes, PropConnect will provide a more consistent and reusable customer information management capability.

The process will serve as the foundation for detailed functional requirements, business rules, user stories, acceptance criteria and the future-state process diagram for PG-003.

**Document Status:** Draft – For Analysis and Validation  
**Prepared By:** Rushikesh Gaikwad – Business Analyst  
**Approval Status:** Pending Approval
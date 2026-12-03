# AS-IS Customer Management Process Analysis

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | AS-IS Customer Management Process Analysis |
| Document ID | PC-PA-009 |
| Version | 1.0 |
| Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Process Group | PG-003 – Customer Management |
| Process IDs | PR-009 to PR-012 |
| Reference Framework | PC-PA-001 |
| Related Process Analysis | PC-PA-002, PC-PA-003, PC-PA-005, PC-PA-007 |
| Classification | Simulated Portfolio Case Study |

---

## 1. Purpose of the Document

The purpose of this document is to conduct a detailed analysis of the proposed current-state reference process for Customer Management within Vaishnavi Realty.

Customer Management is a foundational business process that supports the real estate consultancy lifecycle. Customer information is required across enquiry handling, lead qualification, property matching, follow-up management, site visit coordination, negotiation, and transaction tracking.

The analysis examines how customer information may enter the business environment, how customer records may be established and maintained, how customer requirements and preferences may be captured, and how customer information may be retrieved and reused across related activities.

The document aims to:

- Establish the proposed customer information lifecycle.
- Identify customer management activities and participating roles.
- Examine customer record creation and maintenance.
- Understand potential customer identification and duplicate handling practices.
- Identify customer classification and profile management needs.
- Examine customer information updates and interaction history.
- Identify potential process weaknesses and information management risks.
- Establish inputs for gap analysis and future-state process design.
- Support the identification of business and functional requirements.

**Evidence classification:** This is a hypothetical AS-IS reference model developed for the PropConnect simulated portfolio case study. The process has not been observed at Vaishnavi Realty or validated through actual stakeholder interviews. Potential issues and observations are analysis hypotheses, not confirmed operational findings.

## 2. Business Context

Vaishnavi Realty is represented in this case study as a residential real estate consultancy operating in Kharadi, Pune, and potentially serving nearby residential markets.

The business scenario assumes that the consultancy interacts with different customer categories, including:

- Individuals looking to purchase residential properties.
- Individuals looking to rent residential properties.
- Property owners and sellers.
- Existing customers returning with new requirements.
- Customers referred through agents or other business contacts.

Customer information may be received through enquiries, telephone conversations, direct visits, referrals, online channels, and other business interactions.

For effective operations, customer information needs to be available to authorized business users and associated with relevant enquiries, leads, follow-ups, property requirements, site visits, and transaction activities.

The proposed reference model assumes that customer information may be captured and maintained through a combination of manual records and existing business practices. The actual tools, systems, and methods currently used have not been confirmed.

## 3. Process Identification

### 3.1 Process Hierarchy

| Level | Identifier | Description |
|---|---|---|
| Level 1 | PG-003 | Customer Management |
| Level 2 | PR-009 | Customer Identification and Registration |
| Level 2 | PR-010 | Customer Profile and Requirement Management |
| Level 2 | PR-011 | Customer Information Maintenance |
| Level 2 | PR-012 | Customer Record Retrieval and Relationship History |

### 3.2 Process Descriptions

| Process ID | Process Name | Description |
|---|---|---|
| PR-009 | Customer Identification and Registration | Identify an existing customer or establish a new customer record using available information. |
| PR-010 | Customer Profile and Requirement Management | Capture and maintain customer classification, preferences, property requirements, and relevant profile details. |
| PR-011 | Customer Information Maintenance | Update customer information, communication preferences, contact details, and record status when changes occur. |
| PR-012 | Customer Record Retrieval and Relationship History | Retrieve customer information and review relevant previous interactions and associated business activities. |

### 3.3 Process Objective

The primary objective is to establish a consistent customer information management approach that supports accurate identification, reliable customer profiles, effective information retrieval, and continuity of customer engagement.

Supporting objectives include:

1. Reduce fragmented customer information.
2. Improve customer record completeness.
3. Minimize duplicate customer records.
4. Maintain relevant customer preferences and requirements.
5. Enable authorized users to retrieve customer information.
6. Maintain a useful history of customer interactions.
7. Support consistent customer information across related business processes.

## 4. Process Scope and Boundaries

### 4.1 In Scope

The analysis covers:

- Identification of customer information sources.
- Existing customer identification.
- New customer registration.
- Customer profile creation.
- Customer category classification.
- Contact information capture.
- Property requirement and preference capture.
- Customer information verification.
- Duplicate customer identification and handling.
- Customer profile updates.
- Customer communication preference maintenance.
- Customer record status management.
- Customer information retrieval.
- Customer interaction history review.
- Customer information handoffs to related processes.

### 4.2 Out of Scope

The following activities are not analyzed as primary Customer Management activities:

- Enquiry qualification and conversion.
- Lead scoring and opportunity progression.
- Property acquisition and inventory management.
- Agent performance management.
- Follow-up execution.
- Site visit scheduling and execution.
- Negotiation and transaction closure.
- Financial accounting and payment processing.
- Marketing campaign execution.
- External customer self-service portal operations.

These activities may consume or update customer-related information but are covered under their respective process analyses.

### 4.3 Process Triggers

| Trigger ID | Trigger | Expected Process Response |
|---|---|---|
| CUS-TRG-001 | New customer enquiry is received. | Identify customer and determine whether registration is required. |
| CUS-TRG-002 | A customer is introduced through referral. | Capture customer information and establish a profile where appropriate. |
| CUS-TRG-003 | An existing customer provides a new property requirement. | Retrieve the existing customer record and update relevant information. |
| CUS-TRG-004 | Customer contact details change. | Update the customer profile. |
| CUS-TRG-005 | Customer preferences or requirements change. | Update relevant profile attributes. |
| CUS-TRG-006 | A business user needs customer information. | Retrieve the relevant customer record. |
| CUS-TRG-007 | Duplicate customer information is suspected. | Review records and determine an appropriate resolution. |
| CUS-TRG-008 | A customer relationship becomes inactive or is no longer pursued. | Review and update the customer record status according to applicable policy. |

## 5. Stakeholders and Process Participants

The following roles are proposed based on the project stakeholder model. Actual role assignments and organizational structure remain unconfirmed.

| Stakeholder ID | Participant | Process Responsibility |
|---|---|---|
| STK-001 | Business Owner / Sponsor | Provides business direction and oversight. |
| STK-002 | Sales Manager | Oversees customer management practices and resolves business-level issues. |
| STK-003 | Real Estate Agent | Captures customer information and maintains customer engagement details. |
| STK-004 | Operations Coordinator | May support customer record administration and information maintenance. |
| STK-010 | Property Owner / Seller | Provides property-related information relevant to customer interactions. |
| STK-011 | Buyer | Provides purchase-related personal information and property requirements. |
| STK-012 | Tenant | Provides rental-related personal information and property requirements. |
| STK-013 | External Property Representative | May provide customer or property-related information where applicable. |

**Note:** STK-005, the Business Analyst, is responsible for analyzing and documenting the process, not performing operational customer management activities.

## 6. Process Inputs and Outputs

### 6.1 Inputs

| Input ID | Input | Potential Source | Purpose |
|---|---|---|---|
| CUS-IN-001 | Customer name | Customer / Agent | Customer identification. |
| CUS-IN-002 | Contact number | Customer / Agent | Communication and record identification. |
| CUS-IN-003 | Email address | Customer / Agent | Communication and customer profile. |
| CUS-IN-004 | Customer category | Customer / Agent | Buyer, tenant, owner, or seller classification. |
| CUS-IN-005 | Property requirements | Customer | Understand customer needs. |
| CUS-IN-006 | Budget information | Customer | Support property matching. |
| CUS-IN-007 | Preferred location | Customer | Identify relevant property locations. |
| CUS-IN-008 | Property preferences | Customer | Capture property type and features. |
| CUS-IN-009 | Existing customer reference | Existing business records | Identify previously registered customers. |
| CUS-IN-010 | Interaction information | Agent / Customer | Maintain customer relationship history. |
| CUS-IN-011 | Communication preferences | Customer | Support appropriate communication. |
| CUS-IN-012 | Referral information | Customer / External source | Record customer acquisition context. |

### 6.2 Outputs

| Output ID | Output | Consuming Process |
|---|---|---|
| CUS-OUT-001 | New customer record | Enquiry Management |
| CUS-OUT-002 | Existing customer reference | Enquiry Management |
| CUS-OUT-003 | Customer profile | Lead and Opportunity Management |
| CUS-OUT-004 | Customer property requirements | Property Search and Matching |
| CUS-OUT-005 | Updated customer contact information | Follow-up Management |
| CUS-OUT-006 | Customer communication preferences | Follow-up Management |
| CUS-OUT-007 | Customer interaction history | Lead and Opportunity Management |
| CUS-OUT-008 | Customer record status | Management Reporting |
| CUS-OUT-009 | Duplicate review outcome | Customer Management |
| CUS-OUT-010 | Updated customer profile | Site Visit and Negotiation Management |

## 7. Detailed AS-IS Process Description

The following workflow represents the proposed reference process for customer information management.

### 7.1 Stage 1 – Customer Information Receipt

The process begins when customer information becomes available through a business interaction.

Potential sources include:

- Direct customer enquiry.
- Telephone conversation.
- Walk-in customer.
- Website or online enquiry.
- Referral from an existing customer.
- Agent-generated business contact.
- Previous customer returning with a new requirement.

The receiving business user obtains the information needed to identify the customer and understand the nature of the interaction.

**Potential information captured:**

- Customer name.
- Contact number.
- Email address, where available.
- Customer category.
- Enquiry or interaction source.
- Initial property requirement.
- Date of interaction.

The actual information capture method remains to be validated.

### 7.2 Stage 2 – Customer Identification

The receiving user attempts to determine whether the customer already exists in the available business records.

Potential identification attributes include:

- Mobile number.
- Email address.
- Customer name.
- Previous enquiry reference.
- Existing customer record reference.

A customer may have multiple interactions over time, so identifying the existing customer before creating a new record is important.

**Decision:** Does an existing customer record appear to match the incoming information?

- If yes, retrieve the existing customer record for review.
- If no, proceed with new customer registration.
- If multiple possible matches exist, further verification is required.

A matching phone number or email address should be treated as an identification indicator rather than automatic proof that two records represent the same person.

### 7.3 Stage 3 – New Customer Registration

When no suitable existing record is identified, the receiving user may establish a new customer record.

The registration activity may involve:

1. Capturing the customer's basic identity information.
2. Recording available contact information.
3. Identifying the customer category.
4. Capturing the interaction source.
5. Recording the date of registration.
6. Associating the responsible agent or business user, where applicable.
7. Recording initial customer requirements.
8. Saving the customer information.

A customer reference or unique identifier is expected to support subsequent retrieval and association with other business records.

The actual identifier generation and registration mechanism remain unconfirmed.

### 7.4 Stage 4 – Existing Customer Record Review

When a matching record is identified, the receiving user reviews the available customer information.

The review may include:

- Name and contact details.
- Customer category.
- Existing property requirements.
- Previous enquiries.
- Existing lead or opportunity references.
- Previous communication history.
- Existing follow-up activities.
- Current customer record status.

The user determines whether the existing information is sufficiently accurate for the current business interaction.

If information is incomplete or outdated, the record may require updating.

### 7.5 Stage 5 – Customer Profile Classification

Customer information is classified to support business activities.

Potential customer categories include:

| Category ID | Customer Category | Business Context |
|---|---|---|
| CUS-CAT-001 | Buyer | Individual seeking to purchase a residential property. |
| CUS-CAT-002 | Tenant | Individual seeking to rent a residential property. |
| CUS-CAT-003 | Property Owner | Individual or entity owning a property. |
| CUS-CAT-004 | Seller | Property owner seeking to sell a property. |
| CUS-CAT-005 | Other / Unclassified | Customer whose business relationship requires further classification. |

The category model is proposed and must be validated. A person may participate in more than one customer role over time.

### 7.6 Stage 6 – Customer Requirement and Preference Capture

For buyers and tenants, relevant property requirements may be captured.

Potential attributes include:

- Preferred property location.
- Property type.
- Budget range.
- Number of bedrooms.
- Preferred furnishing status.
- Preferred possession or availability date.
- Required amenities.
- Parking requirements.
- Other customer-specific preferences.

For property owners and sellers, relevant information may include:

- Property ownership context.
- Property location.
- Property type.
- Selling or rental intention.
- Expected price or rental value.
- Property availability.

The customer profile may be updated as requirements change.

**Important distinction:** Customer profile information and individual property requirements should not automatically be treated as the same record. A customer may have multiple requirements at different points in time.

### 7.7 Stage 7 – Customer Information Verification

The receiving user reviews available information for completeness and consistency.

Potential verification checks include:

- Customer name is available.
- At least one usable contact method is recorded, where required by business policy.
- Customer category is identified.
- Important property requirements are recorded where applicable.
- Existing customer references are reviewed.
- Duplicate records are considered.
- Information is associated with the correct customer.

If information is missing, the user may seek clarification from the customer or retain the record with an appropriate incomplete-information status.

The actual mandatory fields and verification rules require stakeholder confirmation.

### 7.8 Stage 8 – Customer Record Maintenance

Customer information may change during the relationship.

Examples include:

- Change in mobile number.
- Change in email address.
- Change in preferred location.
- Revised purchase or rental budget.
- Change in property requirements.
- Change in customer category.
- Updated communication preferences.
- Change in assigned agent.

The receiving user may update the relevant customer profile.

Where appropriate, the previous information and update context should remain traceable.

### 7.9 Stage 9 – Customer Record Retrieval

Authorized business users may need to retrieve customer information during different stages of the consultancy lifecycle.

Typical retrieval scenarios include:

- Registering a new enquiry.
- Reviewing a lead.
- Scheduling a follow-up.
- Matching properties.
- Coordinating a site visit.
- Discussing negotiation.
- Reviewing customer history.

Potential search criteria include customer name, contact number, email address, customer reference, and associated enquiry or lead reference.

The actual search methods and information access controls remain to be validated.

### 7.10 Stage 10 – Customer Relationship History Review

Where previous customer interactions are available, the user may review the interaction history to understand the business relationship.

Potential history information includes:

- Previous enquiries.
- Customer requirements.
- Communication attempts.
- Follow-up outcomes.
- Property recommendations.
- Site visit participation.
- Negotiation activity.
- Transaction outcome.

Maintaining a connected interaction history can reduce repeated information collection and improve continuity of customer engagement.

### 7.11 Stage 11 – Customer Record Status Management

Customer records may require a status to indicate their current business relevance.

The following status model is proposed for analysis.

| Status ID | Proposed Status | Description |
|---|---|---|
| CUS-STS-001 | Active | Customer record is available for ongoing business activity. |
| CUS-STS-002 | Inactive | No current active business engagement is associated with the record. |
| CUS-STS-003 | Pending Verification | Important information requires confirmation. |
| CUS-STS-004 | Duplicate Under Review | Record is being reviewed for a possible duplicate. |
| CUS-STS-005 | Archived | Record is retained for historical reference under applicable policy. |

The proposed statuses are not confirmed existing business statuses.

### 7.12 Stage 12 – Customer Information Handoff

Customer information is made available to relevant business processes.

Examples include:

- Enquiry Management uses customer identity and contact details.
- Lead and Opportunity Management uses customer profile and requirement information.
- Follow-up Management uses customer contact details and communication preferences.
- Property Search and Matching uses customer property requirements.
- Site Visit Management uses customer and visit-related information.
- Negotiation Management uses relevant customer and opportunity references.
- Management Reporting uses appropriate customer and activity information.

The receiving process should use a consistent customer reference to reduce fragmented or duplicated information.

## 8. Proposed AS-IS Workflow Summary

| Step | Activity | Responsible Role | Expected Output |
|---|---|---|---|
| 1 | Receive customer information | Agent / Operations Coordinator | Customer information received |
| 2 | Identify customer | Agent / Operations Coordinator | Existing or potential new customer identified |
| 3 | Search existing records | Agent / Operations Coordinator | Matching record or no-match result |
| 4 | Register new customer or retrieve existing record | Agent / Operations Coordinator | Customer record available |
| 5 | Review customer profile | Agent | Existing information assessed |
| 6 | Classify customer | Agent | Customer category identified |
| 7 | Capture requirements and preferences | Agent | Customer profile enriched |
| 8 | Verify information | Agent / Operations Coordinator | Information completeness reviewed |
| 9 | Update customer record | Authorized user | Updated customer information |
| 10 | Retrieve customer information when required | Authorized business user | Customer information available |
| 11 | Review relationship history | Authorized business user | Previous interaction context available |
| 12 | Maintain customer status | Authorized user | Customer record status updated |
| 13 | Share information with related processes | Relevant business user | Customer information handed off |

## 9. Decision Gateway Analysis

| Gateway ID | Decision | Positive Path | Alternative Path |
|---|---|---|---|
| CUS-DEC-001 | Does an existing customer record match? | Retrieve existing record. | Register a new customer. |
| CUS-DEC-002 | Are multiple possible matches identified? | Perform additional verification. | Continue with identified record or new registration. |
| CUS-DEC-003 | Is the existing profile sufficiently accurate? | Continue with current information. | Update the profile. |
| CUS-DEC-004 | Is the customer category identifiable? | Record customer classification. | Retain as unclassified or seek clarification. |
| CUS-DEC-005 | Is sufficient customer information available? | Continue with verification outcome. | Request missing information or retain as pending verification. |
| CUS-DEC-006 | Has customer information changed? | Update relevant customer attributes. | Retain current information. |
| CUS-DEC-007 | Is the customer record currently relevant? | Retain active status. | Review inactive or archived status. |
| CUS-DEC-008 | Is a possible duplicate confirmed? | Follow an approved duplicate resolution process. | Retain separate records. |

## 10. Customer Data Requirements

The following data attributes are proposed for analysis. They are not a finalized database design.

| Data ID | Data Attribute | Description | Priority |
|---|---|---|---|
| CUS-D-001 | Customer ID | Unique customer reference. | Must Have |
| CUS-D-002 | Customer Name | Customer's recorded name. | Must Have |
| CUS-D-003 | Mobile Number | Customer contact number. | Must Have – subject to policy |
| CUS-D-004 | Email Address | Customer email address. | Should Have |
| CUS-D-005 | Customer Category | Buyer, tenant, owner, seller, or other. | Must Have |
| CUS-D-006 | Customer Source | Origin of customer relationship. | Should Have |
| CUS-D-007 | Customer Status | Current customer record status. | Must Have |
| CUS-D-008 | Assigned Agent | Responsible agent reference. | Should Have |
| CUS-D-009 | Preferred Location | Customer's preferred property location. | Conditional |
| CUS-D-010 | Budget Minimum | Lower budget boundary. | Conditional |
| CUS-D-011 | Budget Maximum | Upper budget boundary. | Conditional |
| CUS-D-012 | Property Type | Preferred residential property type. | Conditional |
| CUS-D-013 | Bedroom Requirement | Preferred number of bedrooms. | Conditional |
| CUS-D-014 | Furnishing Preference | Furnishing requirement. | Conditional |
| CUS-D-015 | Availability Requirement | Desired possession or rental availability. | Conditional |
| CUS-D-016 | Communication Preference | Preferred communication method. | Should Have |
| CUS-D-017 | Created Date | Date customer record was created. | Must Have |
| CUS-D-018 | Created By | User who created the record. | Must Have |
| CUS-D-019 | Last Updated Date | Date of most recent update. | Must Have |
| CUS-D-020 | Updated By | User responsible for the latest update. | Must Have |
| CUS-D-021 | Interaction History Reference | Link to customer interaction records. | Should Have |
| CUS-D-022 | Duplicate Review Status | Indicates possible duplicate review. | Should Have |
| CUS-D-023 | Record Notes | Relevant customer information. | Should Have |
| CUS-D-024 | Inactivation Reason | Reason for marking a record inactive. | Conditional |

### 10.1 Data Management Considerations

1. Customer records should have a stable unique identifier.
2. Contact details should be validated according to defined business rules.
3. Duplicate identification should consider more than customer name alone.
4. Customer requirements should be maintained separately from individual enquiry records where appropriate.
5. Customer updates should preserve relevant audit information.
6. Access to personal information should be restricted to authorized users.
7. Sensitive personal information should only be collected where necessary and handled according to applicable privacy requirements.
8. Record retention and deletion rules require business and legal validation.

## 11. Proposed Business Rules

| Rule ID | Business Rule | Classification |
|---|---|---|
| CUS-BR-001 | Each customer record should have a unique customer reference. | Data Integrity |
| CUS-BR-002 | An existing customer record should be searched before creating a new record. | Process Control |
| CUS-BR-003 | Customer name alone should not be sufficient to automatically confirm a duplicate. | Data Quality |
| CUS-BR-004 | Multiple potential matches should be reviewed before selecting an existing customer record. | Process Control |
| CUS-BR-005 | Customer category should be recorded where the business relationship is known. | Classification |
| CUS-BR-006 | Customer requirements should be associated with the relevant customer reference. | Data Integrity |
| CUS-BR-007 | Changes to customer contact information should update the relevant customer record. | Data Maintenance |
| CUS-BR-008 | Customer interaction history should be associated with the relevant customer record. | Traceability |
| CUS-BR-009 | Customer records should have a defined status. | Record Management |
| CUS-BR-010 | Only authorized users should be able to view or update customer information. | Security |
| CUS-BR-011 | Customer information should be updated when a verified change is received. | Data Quality |
| CUS-BR-012 | Customer requirements should not be overwritten without considering their relationship to existing enquiries or opportunities. | Data Integrity |
| CUS-BR-013 | A possible duplicate should be reviewed before any record consolidation. | Data Integrity |
| CUS-BR-014 | Historical customer information should remain traceable according to approved retention policy. | Auditability |
| CUS-BR-015 | Customer communication preferences should be respected where applicable. | Customer Management |
| CUS-BR-016 | Customer records should not be permanently deleted solely because the customer is currently inactive. | Record Governance |

**Note:** These are proposed business rules for analysis and future validation, not confirmed current organizational policies.

## 12. Proposed Customer Record Lifecycle

The following lifecycle is proposed to support customer record governance.

| Lifecycle Stage | Description | Potential Transition |
|---|---|---|
| Identification | Customer information is received. | Registration or existing-record retrieval |
| Registration | A new customer record is created. | Pending Verification or Active |
| Verification | Available information is reviewed. | Active or Pending Verification |
| Active | Record is available for business activities. | Updated, Inactive, or Duplicate Under Review |
| Update | Customer details or requirements are changed. | Active |
| Duplicate Review | Potential duplicate is being assessed. | Retained, linked, or resolved under approved policy |
| Inactive | No current active engagement is identified. | Active or Archived |
| Archived | Historical record is retained according to policy. | Reopened only where permitted |

The actual lifecycle and permissible transitions must be established through business validation.

## 13. Exception Scenarios

| Exception ID | Scenario | Potential Impact | Proposed Handling |
|---|---|---|---|
| CUS-EX-001 | Customer provides incomplete information. | Incomplete profile. | Record available information and request missing details where necessary. |
| CUS-EX-002 | Customer cannot be identified confidently. | Incorrect record association. | Seek clarification before linking records. |
| CUS-EX-003 | Multiple matching records are found. | Duplicate or incorrect customer association. | Perform additional verification. |
| CUS-EX-004 | Customer provides an incorrect contact number. | Communication failure. | Reconfirm contact information. |
| CUS-EX-005 | Customer contact details change. | Outdated information. | Update verified contact details. |
| CUS-EX-006 | Two records are suspected to represent the same customer. | Fragmented customer history. | Initiate duplicate review. |
| CUS-EX-007 | Customer has multiple requirements. | Loss of requirement context. | Maintain separately identifiable requirement records where appropriate. |
| CUS-EX-008 | Customer category is unclear. | Incorrect classification. | Retain unclassified status pending clarification. |
| CUS-EX-009 | Customer information conflicts across records. | Data inconsistency. | Review available sources and determine the appropriate value. |
| CUS-EX-010 | User cannot access the customer record. | Delayed business activity. | Verify access permissions and follow the authorized support process. |
| CUS-EX-011 | Customer requests a correction to personal information. | Incorrect customer data. | Review and update according to the applicable verification process. |
| CUS-EX-012 | Customer is no longer actively engaged. | Outdated active records. | Review record status and retention requirements. |
| CUS-EX-013 | Customer has both buyer and tenant requirements. | Incomplete classification. | Allow multiple customer roles or relationship classifications if approved. |
| CUS-EX-014 | Customer interaction history is unavailable. | Reduced business context. | Continue using verified available information and record the history limitation. |
| CUS-EX-015 | Customer information is associated with the wrong record. | Incorrect downstream activity. | Correct the association and review affected business records. |

## 14. Potential Process Observations

The following observations are hypotheses derived from the proposed process model. They must not be treated as verified findings.

| Observation ID | Potential Observation | Possible Business Impact | Related Area |
|---|---|---|---|
| CUS-OBS-001 | Customer information may be maintained across multiple records or locations. | Fragmented information. | Registration |
| CUS-OBS-002 | Existing customer identification may depend on manual searching. | Duplicate creation risk. | Identification |
| CUS-OBS-003 | Customer profile fields may not follow a standardized structure. | Inconsistent customer information. | Profile Management |
| CUS-OBS-004 | Customer requirements may be recorded within general notes. | Difficult requirement retrieval. | Requirement Management |
| CUS-OBS-005 | Customer contact updates may not be reflected across related records. | Outdated communication information. | Maintenance |
| CUS-OBS-006 | Duplicate customer records may fragment interaction history. | Incomplete customer relationship view. | Duplicate Management |
| CUS-OBS-007 | Customer interaction history may not be consistently linked. | Repeated information collection. | Relationship History |
| CUS-OBS-008 | Customer record status may not have standardized definitions. | Inconsistent record management. | Status Management |
| CUS-OBS-009 | Customer data ownership may not be clearly established. | Delayed or inconsistent updates. | Accountability |
| CUS-OBS-010 | Customer information may be accessible without sufficiently defined access controls. | Privacy and security exposure. | Data Governance |

## 15. Potential Root Cause Areas

| Root Cause ID | Potential Cause | Category | Related Observation |
|---|---|---|---|
| CUS-RCA-001 | Absence of a standardized customer information structure. | Process / Data | CUS-OBS-003 |
| CUS-RCA-002 | Lack of consistent customer identification controls. | Process / Technology | CUS-OBS-002, CUS-OBS-006 |
| CUS-RCA-003 | Unclear ownership of customer information maintenance. | People / Governance | CUS-OBS-005, CUS-OBS-009 |
| CUS-RCA-004 | Inconsistent capture of customer requirements. | Process / Data | CUS-OBS-004 |
| CUS-RCA-005 | Limited linkage between customer and interaction records. | Technology / Data | CUS-OBS-007 |
| CUS-RCA-006 | Inadequately defined customer data governance. | Management / Governance | CUS-OBS-008, CUS-OBS-010 |

These potential causes require investigation before they can be treated as actual root causes.

## 16. Potential Business Impact

| Impact ID | Potential Impact | Business Area |
|---|---|---|
| CUS-IMP-001 | Duplicate customer records may increase administrative effort. | Operations |
| CUS-IMP-002 | Incomplete profiles may affect property recommendations. | Property Matching |
| CUS-IMP-003 | Outdated contact details may reduce communication effectiveness. | Follow-up Management |
| CUS-IMP-004 | Fragmented interaction history may reduce customer engagement continuity. | Customer Experience |
| CUS-IMP-005 | Incorrect customer associations may affect lead and opportunity records. | Sales Operations |
| CUS-IMP-006 | Inconsistent customer categories may affect reporting. | Management Reporting |
| CUS-IMP-007 | Poor information governance may create privacy and security risks. | Compliance |
| CUS-IMP-008 | Repeated information collection may increase processing time. | Operational Efficiency |

No monetary values, time savings, or percentage impacts have been assumed.

## 17. Process Performance Measures

The following measures are proposed to assess customer information management effectiveness.

| KPI ID | KPI Name | Measurement Formula |
|---|---|---|
| CUS-KPI-001 | Customer Record Completeness Rate | Complete customer records ÷ Total customer records × 100 |
| CUS-KPI-002 | Duplicate Customer Record Rate | Confirmed duplicate records ÷ Total customer records × 100 |
| CUS-KPI-003 | Customer Information Update Timeliness | Updates completed within defined time ÷ Total updates × 100 |
| CUS-KPI-004 | Customer Identification Success Rate | Existing customers correctly identified ÷ Existing-customer search attempts × 100 |
| CUS-KPI-005 | Customer Requirement Completeness Rate | Customer requirements with mandatory attributes recorded ÷ Total applicable requirement records × 100 |
| CUS-KPI-006 | Customer Record Retrieval Time | Average time required to locate a customer record |
| CUS-KPI-007 | Customer Information Error Rate | Records containing confirmed information errors ÷ Total records reviewed × 100 |
| CUS-KPI-008 | Customer Interaction History Coverage | Customer records with linked interaction history ÷ Applicable customer records × 100 |
| CUS-KPI-009 | Customer Record Status Completeness | Customer records with a valid status ÷ Total customer records × 100 |
| CUS-KPI-010 | Customer Update Traceability Rate | Customer updates with recorded user and timestamp ÷ Total updates × 100 |

### 17.1 KPI Baseline and Target Considerations

Actual baseline values and target values are currently unavailable.

They should be established after:

1. Understanding the actual customer management process.
2. Identifying available customer records.
3. Reviewing data quality.
4. Establishing measurement definitions.
5. Determining the measurement period.
6. Confirming business expectations with stakeholders.

## 18. Process Dependencies and Handoffs

| Dependency ID | Related Process | Dependency Description |
|---|---|---|
| CUS-DEP-001 | Enquiry Management | Enquiry registration requires customer identification and contact information. |
| CUS-DEP-002 | Lead and Opportunity Management | Lead records require customer profile and requirement references. |
| CUS-DEP-003 | Follow-up Management | Follow-up activities require customer contact information. |
| CUS-DEP-004 | Property Search and Matching | Matching activities require structured customer requirements. |
| CUS-DEP-005 | Site Visit Management | Site visit coordination requires customer identity and relevant preferences. |
| CUS-DEP-006 | Negotiation Management | Negotiation activities require accurate customer and opportunity references. |
| CUS-DEP-007 | Transaction Management | Transaction records require customer references and relevant business information. |
| CUS-DEP-008 | Management Reporting | Reporting requires consistent customer classification and record status. |
| CUS-DEP-009 | User and Access Administration | Customer information requires controlled access. |

## 19. Risks and Controls

| Risk ID | Risk Description | Potential Consequence | Proposed Control |
|---|---|---|---|
| CUS-RSK-001 | Duplicate customer records are created. | Fragmented information. | Customer identification and duplicate review. |
| CUS-RSK-002 | Customer details are inaccurate. | Failed communication and incorrect business decisions. | Information verification. |
| CUS-RSK-003 | Customer requirements are not updated. | Irrelevant property recommendations. | Requirement maintenance process. |
| CUS-RSK-004 | Customer records are associated incorrectly. | Incorrect downstream activities. | Record association validation. |
| CUS-RSK-005 | Unauthorized users access customer information. | Privacy and security exposure. | Role-based access control. |
| CUS-RSK-006 | Customer history is not retained consistently. | Loss of business context. | Interaction history governance. |
| CUS-RSK-007 | Customer updates are not traceable. | Accountability gaps. | Audit logging. |
| CUS-RSK-008 | Customer records are archived or deleted incorrectly. | Loss of business records. | Approved retention and archival policy. |

## 20. Traceability to Business Objectives

| Customer Management Area | Related Objective | Traceability Rationale |
|---|---|---|
| Customer registration | OBJ-002 – Improve Customer Information Management | Establish consistent customer records. |
| Customer identification | OBJ-002 | Improve customer identification and reduce duplication. |
| Profile management | OBJ-002 | Maintain structured customer information. |
| Requirement management | OBJ-003 – Improve Enquiry and Lead Tracking | Support relevant customer requirements associated with business opportunities. |
| Customer updates | OBJ-002 | Maintain accurate customer information. |
| Interaction history | OBJ-004 – Improve Follow-up Management | Support continuity of customer engagement. |
| Customer information retrieval | OBJ-005 – Improve Agent Coordination | Improve access to relevant customer context. |
| Customer reporting | OBJ-008 – Improve Management Reporting | Support reliable management information. |
| Reduced repeated information capture | OBJ-009 – Reduce Manual Operational Effort | Reduce unnecessary manual work. |

## 21. Stakeholder Elicitation and Validation Questions

The following questions are intended for future stakeholder validation. They do not imply that interviews have already taken place.

| Question ID | Question | Intended Stakeholder |
|---|---|---|
| OQ-161 | How is customer information currently received and captured? | STK-002, STK-003, STK-004 |
| OQ-162 | What channels generate most customer information? | STK-002, STK-003 |
| OQ-163 | How do users identify whether a customer already exists? | STK-003, STK-004 |
| OQ-164 | What customer attributes are mandatory during registration? | STK-002, STK-004 |
| OQ-165 | Can one customer have multiple customer categories, such as buyer and tenant? | STK-002 |
| OQ-166 | How are customer requirements captured and maintained? | STK-002, STK-003 |
| OQ-167 | Are multiple requirements maintained separately for the same customer? | STK-002, STK-003 |
| OQ-168 | How are duplicate customer records identified and resolved? | STK-002, STK-004 |
| OQ-169 | Who is responsible for updating customer contact details? | STK-002, STK-003, STK-004 |
| OQ-170 | How are customer communication preferences recorded? | STK-002, STK-003 |
| OQ-171 | What customer record statuses are currently used? | STK-002, STK-004 |
| OQ-172 | How are inactive customer records handled? | STK-001, STK-002 |
| OQ-173 | Can agents view customer information maintained by other agents? | STK-002 |
| OQ-174 | How is customer interaction history maintained? | STK-002, STK-003, STK-004 |
| OQ-175 | Are customer records linked to enquiries, leads, and follow-ups? | STK-002, STK-003 |
| OQ-176 | What search methods are used to retrieve customer records? | STK-003, STK-004 |
| OQ-177 | Are there customer information privacy or retention policies? | STK-001, STK-002 |
| OQ-178 | What customer information should be visible to each user role? | STK-001, STK-002 |
| OQ-179 | How should conflicting customer information be resolved? | STK-002, STK-004 |
| OQ-180 | What customer information should be available in management reports? | STK-001, STK-002 |

## 22. Assumptions

| Assumption ID | Assumption | Validation Requirement |
|---|---|---|
| CUS-ASM-001 | The consultancy maintains customer information for buyers, tenants, owners, and sellers. | Confirm customer categories. |
| CUS-ASM-002 | Customer information may originate from multiple communication channels. | Identify actual sources. |
| CUS-ASM-003 | Customers may interact with the consultancy more than once. | Confirm repeat-customer scenarios. |
| CUS-ASM-004 | Customer details may change during the business relationship. | Confirm update practices. |
| CUS-ASM-005 | Customer requirements may evolve over time. | Confirm requirement maintenance. |
| CUS-ASM-006 | Multiple business users may need access to customer information. | Confirm access model. |
| CUS-ASM-007 | Customer information is associated with enquiry and follow-up activities. | Validate record relationships. |
| CUS-ASM-008 | Customer interaction history has business value. | Confirm history requirements. |
| CUS-ASM-009 | Customer records require a defined lifecycle. | Confirm status and retention policies. |
| CUS-ASM-010 | Customer identification may involve manual review. | Confirm actual identification mechanism. |

## 23. Constraints

| Constraint ID | Constraint | Potential Impact |
|---|---|---|
| CUS-CON-001 | Actual customer data structures are unavailable. | Data requirements remain provisional. |
| CUS-CON-002 | Existing tools and systems have not been confirmed. | Current-state technology analysis remains limited. |
| CUS-CON-003 | Actual duplicate rates are unknown. | No verified duplicate baseline can be established. |
| CUS-CON-004 | Customer privacy requirements require validation. | Data access and retention design cannot be finalized. |
| CUS-CON-005 | Actual user responsibilities are unconfirmed. | Ownership and accountability remain proposed. |
| CUS-CON-006 | Customer information quality has not been measured. | KPI baselines cannot yet be determined. |

## 24. Dependencies

| Dependency ID | Dependency | Reason |
|---|---|---|
| CUS-DEP-010 | Stakeholder validation | Confirm actual customer management practices. |
| CUS-DEP-011 | Data requirement validation | Confirm mandatory and optional customer attributes. |
| CUS-DEP-012 | User and access governance | Establish authorized access to customer information. |
| CUS-DEP-013 | Enquiry process alignment | Maintain consistent customer identification during enquiry registration. |
| CUS-DEP-014 | Lead and opportunity alignment | Maintain customer relationships across business opportunities. |
| CUS-DEP-015 | Follow-up process alignment | Ensure customer contact details and interaction history are reusable. |
| CUS-DEP-016 | Future-state data design | Define customer, requirement, and interaction relationships. |
| CUS-DEP-017 | Data migration assessment | Assess whether existing customer records need migration. |

## 25. Entry and Exit Criteria

### 25.1 Entry Criteria

- Business context and project scope are documented.
- Stakeholder categories are identified.
- Business process inventory is available.
- Customer Management is identified as a relevant process group.
- Related process boundaries have been established at a high level.

### 25.2 Exit Criteria

- Customer Management process scope is documented.
- Proposed process activities are described.
- Process participants are identified.
- Inputs and outputs are established.
- Customer information needs are identified.
- Business rules are documented as proposals.
- Exceptions and risks are identified.
- Process performance measures are proposed.
- Dependencies and handoffs are documented.
- Validation questions are prepared.
- Potential observations are distinguished from verified findings.

**Current assessment:** The document meets the proposed analytical documentation criteria for this simulated case study. Actual AS-IS validation remains pending.

## 26. Conclusion

Customer Management is a foundational process within the PropConnect business scenario because customer information is reused throughout the real estate consultancy lifecycle.

The analysis establishes a proposed customer information lifecycle covering customer identification, registration, classification, requirement capture, information verification, maintenance, retrieval, relationship history, and record status management.

The analysis also identifies potential areas requiring further investigation, particularly customer duplication, data completeness, customer requirement maintenance, interaction history, information ownership, and data governance.

The documented process provides a foundation for the corresponding AS-IS process diagram, subsequent gap analysis, future-state process design, and functional requirements development.

All process activities, roles, rules, and observations remain subject to validation. No actual stakeholder approval or operational verification is claimed.

---

**End of Document**

**Document ID:** PC-PA-009  
**Version:** 1.0  
**Prepared By:** Rushikesh Gaikwad – Business Analyst  
**Project:** PropConnect – Real Estate Consultancy Operations Management Platform
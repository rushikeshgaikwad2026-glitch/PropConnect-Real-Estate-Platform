

# Functional Requirements Document (FRD)

## PropConnect – Real Estate Consultancy Operations Management Platform

---

## 1. Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-RA-003 |
| Document Name | Functional Requirements Document |
| Project Name | PropConnect |
| Client Organization | Vaishnavi Realty |
| Business Domain | Residential Real Estate Consultancy |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 13 January 2027 |
| Last Updated | 13 January 2027 |
| Document Status | Draft – For Analysis and Validation |
| Review Status | Pending Review |
| Approval Status | Pending Business Validation and Approval |
| Classification | Project Documentation |

### 1.1 Version History

| Version | Date | Author | Description |
|---|---|---|---|
| 1.0 | 13 January 2027 | Rushikesh Gaikwad | Initial functional requirements derived from the approved project scope, business requirements and future-state process analysis. |

### 1.2 Review and Approval

| Role | Responsibility | Name | Status |
|---|---|---|---|
| Business Owner / Sponsor | Business requirement review | To be confirmed | Pending |
| Sales Manager | Operational review | To be confirmed | Pending |
| Business Analyst | Requirements preparation | Rushikesh Gaikwad | Prepared |
| Development Lead | Technical feasibility review | To be confirmed | Pending |
| QA Lead | Testability review | To be confirmed | Pending |

---

## 2. Purpose

This Functional Requirements Document defines the functional capabilities and expected system behaviour of PropConnect.

It translates the business requirements documented in PC-RA-002 into more detailed functional requirements that can guide:

- Solution design and application architecture.
- User interface and interaction design.
- Application development.
- Data model and business entity design.
- Workflow and business rule implementation.
- Integration and notification design.
- Quality assurance and functional testing.
- User acceptance testing.
- Requirements traceability and change management.

The document defines what the application must allow authorized users to do and how the system must respond to business activities and events.

It does not prescribe a final technology stack, database platform, hosting provider or detailed technical architecture.

## 3. Scope

### 3.1 Functional Scope

The FRD covers the following functional modules:

| Module ID | Functional Module | Related Process Group |
|---|---|---|
| MOD-001 | Authentication and User Access | PG-013 |
| MOD-002 | Dashboard and Operational Overview | PG-012 |
| MOD-003 | Property Management | PG-001 |
| MOD-004 | Property Owner and Seller Management | PG-002 |
| MOD-005 | Customer Management | PG-003 |
| MOD-006 | Enquiry Management | PG-004 |
| MOD-007 | Lead and Opportunity Management | PG-005 |
| MOD-008 | Agent Management and Assignment | PG-006 |
| MOD-009 | Follow-up Management | PG-007 |
| MOD-010 | Property Search and Matching | PG-008 |
| MOD-011 | Site Visit Management | PG-009 |
| MOD-012 | Negotiation Management | PG-010 |
| MOD-013 | Transaction Management | PG-011 |
| MOD-014 | Reports and Analytics | PG-012 |
| MOD-015 | Administrative Configuration | PG-013 |

### 3.2 User Categories

The following internal user categories are considered:

| User Role | Description |
|---|---|
| Business Owner / Sponsor | Reviews business performance and overall operations. |
| Sales Manager | Oversees sales activities, agents, leads, enquiries and operational progress. |
| Real Estate Agent | Handles assigned customers, properties, enquiries, follow-ups and site visits. |
| Operations Coordinator | Supports operational coordination and monitors pending activities. |
| System Administrator | Manages user accounts, access and system configuration. |

Actual permissions and record-level access rules will be refined in the access-control specification.

### 3.3 Functional Boundaries

PropConnect will support internal consultancy operations.

The system will not independently:

- Verify legal property ownership or title.
- Certify property condition or structural safety.
- Provide legal or financial advice.
- Draft or execute legal agreements.
- Perform statutory or regulatory verification.
- Process property purchase or rental payments.
- Process mortgage or loan applications.
- Guarantee property availability or transaction completion.

---

## 4. Functional Requirement Standards

### 4.1 Requirement ID Convention

Functional requirements use the prefix `FR-`.

Examples:

- FR-001
- FR-002
- FR-003

Each functional requirement has a unique identifier.

### 4.2 Requirement Statement Format

Functional requirements use the following structure:

**The system shall + functional behaviour + relevant condition or outcome.**

Requirements must be:

- Clear and unambiguous.
- Necessary to support a business requirement.
- Individually identifiable.
- Traceable.
- Verifiable through testing or inspection.
- Consistent with the project scope.
- Independent of unnecessary implementation assumptions.

### 4.3 Priority Definitions

| Priority | Definition |
|---|---|
| Must Have | Essential functional capability for the initial solution. |
| Should Have | Important capability that may be scheduled after essential functions. |
| Could Have | Optional enhancement. |
| Won't Have – Initial Release | Excluded from the initial release. |

### 4.4 Requirement Status Definitions

| Status | Description |
|---|---|
| Draft | Requirement initially documented. |
| Under Review | Requirement undergoing stakeholder or technical review. |
| Validated | Requirement reviewed and confirmed by the relevant authority. |
| Approved | Requirement formally accepted into the baseline. |
| Deferred | Requirement postponed for a later release. |
| Rejected | Requirement not accepted. |
| Superseded | Requirement replaced by a newer approved requirement. |

All requirements in this initial document are Draft unless subsequently reviewed and updated.

---

# 5. Functional Requirements

## 5.1 Module 01 – Authentication and User Access

**Module ID:** MOD-001

**Related Process Group:** PG-013 – User and Access Administration

**Related Business Requirements:** BR-064 to BR-068

### 5.1.1 User Authentication

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-001 | The system shall provide a login interface for authorized internal users. | Must Have |
| FR-002 | The system shall authenticate users using their registered login credentials. | Must Have |
| FR-003 | The system shall prevent unauthorized users from accessing protected application functionality. | Must Have |
| FR-004 | The system shall provide a logout function that terminates the user's authenticated session. | Must Have |
| FR-005 | The system shall provide a controlled password reset or recovery process. | Must Have |
| FR-006 | The system shall provide appropriate feedback when authentication fails without exposing sensitive authentication information. | Must Have |

### 5.1.2 User Account Management

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-007 | The system shall allow authorized administrators to create internal user accounts. | Must Have |
| FR-008 | The system shall allow authorized administrators to update user profile information. | Must Have |
| FR-009 | The system shall allow authorized administrators to activate, suspend and deactivate user accounts. | Must Have |
| FR-010 | The system shall associate each active user account with an assigned role. | Must Have |
| FR-011 | The system shall maintain the status and relevant history of user accounts. | Should Have |

### 5.1.3 Role-Based Access

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-012 | The system shall restrict application functionality according to the permissions assigned to the authenticated user's role. | Must Have |
| FR-013 | The system shall restrict access to business records according to applicable record-level visibility rules. | Must Have |
| FR-014 | The system shall prevent users from performing actions for which they do not have permission. | Must Have |
| FR-015 | The system shall allow authorized administrators to manage role and permission assignments. | Must Have |
| FR-016 | The system shall record relevant administrative changes to user roles and access permissions. | Should Have |

---

## 5.2 Module 02 – Dashboard and Operational Overview

**Module ID:** MOD-002

**Related Process Group:** PG-012 – Management Reporting

**Related Business Requirements:** BR-058 to BR-063

### 5.2.1 Dashboard Access

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-017 | The system shall provide a dashboard after successful authentication. | Must Have |
| FR-018 | The system shall display dashboard information according to the authenticated user's permissions. | Must Have |
| FR-019 | The system shall provide relevant operational summaries based on available business records. | Must Have |
| FR-020 | The system shall allow authorized users to navigate from dashboard summaries to relevant detailed records. | Should Have |

### 5.2.2 Operational Indicators

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-021 | The system shall display the total number of property records accessible to the user. | Must Have |
| FR-022 | The system shall display relevant customer and enquiry summaries. | Must Have |
| FR-023 | The system shall display relevant lead and opportunity summaries. | Must Have |
| FR-024 | The system shall display pending and overdue follow-up activity summaries. | Must Have |
| FR-025 | The system shall display relevant site visit summaries. | Should Have |
| FR-026 | The system shall display relevant negotiation and transaction progress summaries. | Should Have |
| FR-027 | The system shall display relevant agent assignment and workload summaries to authorized managers. | Should Have |

### 5.2.3 Dashboard Filtering

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-028 | The system shall allow authorized users to filter dashboard information using supported business dimensions. | Should Have |
| FR-029 | The system shall apply the user's access permissions when retrieving dashboard information. | Must Have |
| FR-030 | The system shall distinguish actual recorded values from estimates or forecasts where such information is displayed. | Should Have |

---

## 5.3 Module 03 – Property Management

**Module ID:** MOD-003

**Related Process Group:** PG-001 – Property Acquisition and Management

**Related Business Requirements:** BR-001 to BR-006

### 5.3.1 Property Record Creation

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-031 | The system shall allow authorized users to create a residential property record. | Must Have |
| FR-032 | The system shall generate or assign a unique property reference for each property record. | Must Have |
| FR-033 | The system shall capture property information including property title or reference name, property type, transaction type, location and relevant descriptive information. | Must Have |
| FR-034 | The system shall capture relevant property specifications such as area, bedrooms, bathrooms, furnishing status and other applicable attributes. | Must Have |
| FR-035 | The system shall capture the expected sale price or rental amount, as applicable. | Must Have |
| FR-036 | The system shall capture relevant property images or image references where supported. | Should Have |
| FR-037 | The system shall allow authorized users to record the source of property information. | Should Have |

### 5.3.2 Property Record Maintenance

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-038 | The system shall allow authorized users to view property details. | Must Have |
| FR-039 | The system shall allow authorized users to update property information. | Must Have |
| FR-040 | The system shall maintain property status using defined lifecycle values. | Must Have |
| FR-041 | The system shall allow authorized users to update property availability information. | Must Have |
| FR-042 | The system shall allow authorized users to search property records using supported search criteria. | Must Have |
| FR-043 | The system shall allow authorized users to filter properties by relevant attributes and status. | Must Have |
| FR-044 | The system shall identify potential duplicate property records using configured matching criteria. | Should Have |
| FR-045 | The system shall maintain relevant property information change history. | Should Have |
| FR-046 | The system shall support property archival or inactive status without unnecessarily deleting historical references. | Should Have |

### 5.3.3 Property and Owner Relationship

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-047 | The system shall allow authorized users to associate one or more owner records with a property. | Must Have |
| FR-048 | The system shall allow authorized users to view the properties associated with an owner record. | Must Have |
| FR-049 | The system shall maintain the relationship between property records and relevant owner or representative records. | Must Have |

---

## 5.4 Module 04 – Property Owner and Seller Management

**Module ID:** MOD-004

**Related Process Group:** PG-002 – Property Owner and Seller Management

**Related Business Requirements:** BR-007 to BR-010

### 5.4.1 Owner Profile Management

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-050 | The system shall allow authorized users to create property owner or seller profiles. | Must Have |
| FR-051 | The system shall assign a unique reference to each owner profile. | Must Have |
| FR-052 | The system shall capture owner name, contact information and other relevant profile details. | Must Have |
| FR-053 | The system shall allow authorized users to view and update owner profiles. | Must Have |
| FR-054 | The system shall allow authorized users to search and filter owner records. | Must Have |
| FR-055 | The system shall identify potential duplicate owner profiles using configured matching criteria. | Should Have |
| FR-056 | The system shall maintain relevant owner communication preferences and consent information where applicable. | Should Have |

### 5.4.2 Owner Relationship Management

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-057 | The system shall display properties associated with an owner profile. | Must Have |
| FR-058 | The system shall allow authorized users to associate an owner with an existing property record. | Must Have |
| FR-059 | The system shall allow authorized users to record relevant representative information associated with an owner or property. | Should Have |
| FR-060 | The system shall maintain relevant changes to owner-property relationships. | Should Have |

---

## 5.5 Module 05 – Customer Management

**Module ID:** MOD-005

**Related Process Group:** PG-003 – Customer Management

**Related Business Requirements:** BR-011 to BR-015

### 5.5.1 Customer Profile Management

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-061 | The system shall allow authorized users to create customer profiles. | Must Have |
| FR-062 | The system shall assign a unique reference to each customer profile. | Must Have |
| FR-063 | The system shall capture customer name, contact details and relevant identification information permitted for business use. | Must Have |
| FR-064 | The system shall allow authorized users to update customer profile information. | Must Have |
| FR-065 | The system shall allow authorized users to search and filter customer records. | Must Have |
| FR-066 | The system shall identify potential duplicate customer records using configured matching criteria. | Should Have |
| FR-067 | The system shall maintain relevant customer preferences and communication information. | Must Have |
| FR-068 | The system shall maintain customer profile status using defined lifecycle values. | Should Have |

### 5.5.2 Customer Requirement Management

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-069 | The system shall allow authorized users to record customer property requirements. | Must Have |
| FR-070 | The system shall capture relevant requirements such as preferred location, property type, budget range and transaction type. | Must Have |
| FR-071 | The system shall support the recording of mandatory and preferred customer property criteria. | Should Have |
| FR-072 | The system shall allow authorized users to update customer requirements when preferences change. | Must Have |

### 5.5.3 Customer Relationship History

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-073 | The system shall display relevant enquiries associated with a customer. | Must Have |
| FR-074 | The system shall display relevant leads and opportunities associated with a customer. | Must Have |
| FR-075 | The system shall display relevant follow-up activities and interaction history associated with a customer. | Must Have |
| FR-076 | The system shall display relevant site visits, negotiations and transaction references associated with a customer. | Should Have |
| FR-077 | The system shall preserve relevant customer relationship history when customer profile information is updated. | Should Have |

---

## 5.6 Module 06 – Enquiry Management

**Module ID:** MOD-006

**Related Process Group:** PG-004 – Enquiry Management

**Related Business Requirements:** BR-016 to BR-021

### 5.6.1 Enquiry Capture

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-078 | The system shall allow authorized users to create an enquiry record. | Must Have |
| FR-079 | The system shall assign a unique reference to each enquiry. | Must Have |
| FR-080 | The system shall capture the enquiry date, source, channel and relevant request details. | Must Have |
| FR-081 | The system shall allow an enquiry to be associated with an existing customer record. | Must Have |
| FR-082 | The system shall allow authorized users to create or associate a customer record during enquiry capture, subject to applicable validation. | Must Have |
| FR-083 | The system shall allow an enquiry to reference a relevant property where applicable. | Must Have |
| FR-084 | The system shall capture the customer's stated interest, requirements and relevant communication details. | Must Have |

### 5.6.2 Enquiry Classification and Assignment

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-085 | The system shall allow authorized users to classify enquiries using configured categories. | Must Have |
| FR-086 | The system shall allow authorized users to assign an enquiry to a responsible internal user. | Must Have |
| FR-087 | The system shall record the current owner or responsible user of an enquiry. | Must Have |
| FR-088 | The system shall maintain enquiry assignment and reassignment history. | Should Have |
| FR-089 | The system shall allow authorized users to update enquiry priority according to defined business criteria. | Should Have |

### 5.6.3 Enquiry Lifecycle

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-090 | The system shall maintain enquiry status using configured lifecycle values. | Must Have |
| FR-091 | The system shall allow authorized users to update enquiry progress and outcome information. | Must Have |
| FR-092 | The system shall identify potential duplicate enquiries using configured matching criteria. | Should Have |
| FR-093 | The system shall maintain relevant enquiry interaction history. | Must Have |
| FR-094 | The system shall support controlled progression of a qualified enquiry into a lead record. | Must Have |
| FR-095 | The system shall preserve the source enquiry reference when a lead is created from an enquiry. | Must Have |
| FR-096 | The system shall capture a reason when an enquiry is closed or marked unsuccessful. | Must Have |

---

## 5.7 Module 07 – Lead and Opportunity Management

**Module ID:** MOD-007

**Related Process Group:** PG-005 – Lead and Opportunity Management

**Related Business Requirements:** BR-022 to BR-026

### 5.7.1 Lead Management

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-097 | The system shall allow authorized users to create a lead record from a qualified enquiry or an authorized business entry point. | Must Have |
| FR-098 | The system shall assign a unique reference to each lead. | Must Have |
| FR-099 | The system shall associate a lead with the relevant customer record. | Must Have |
| FR-100 | The system shall maintain the source enquiry reference where a lead originates from an enquiry. | Must Have |
| FR-101 | The system shall capture lead qualification information according to configured criteria. | Must Have |
| FR-102 | The system shall maintain lead status using configured lifecycle values. | Must Have |
| FR-103 | The system shall maintain lead ownership and relevant assignment history. | Must Have |
| FR-104 | The system shall allow authorized users to record lead disqualification or closure reasons. | Must Have |
| FR-105 | The system shall allow authorized users to review and update lead information. | Must Have |

### 5.7.2 Opportunity Management

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-106 | The system shall allow authorized users to create an opportunity associated with a qualified lead or customer engagement. | Must Have |
| FR-107 | The system shall assign a unique reference to each opportunity. | Must Have |
| FR-108 | The system shall associate an opportunity with its relevant customer and lead records where applicable. | Must Have |
| FR-109 | The system shall allow an opportunity to be associated with a specific property or property requirement. | Must Have |
| FR-110 | The system shall support multiple opportunities associated with the same customer or lead where applicable. | Must Have |
| FR-111 | The system shall maintain opportunity type, such as purchase or rental. | Must Have |
| FR-112 | The system shall maintain opportunity stage and status using configured lifecycle values. | Must Have |
| FR-113 | The system shall allow authorized users to update opportunity progress and relevant outcomes. | Must Have |
| FR-114 | The system shall capture opportunity loss or closure reasons where applicable. | Must Have |
| FR-115 | The system shall maintain relevant opportunity history and associated activities. | Should Have |

---

## 5.8 Module 08 – Agent Management and Assignment

**Module ID:** MOD-008

**Related Process Group:** PG-006 – Agent Assignment and Coordination

**Related Business Requirements:** BR-027 to BR-030

### 5.8.1 Agent Profile Management

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-116 | The system shall allow authorized administrators to maintain internal agent profiles. | Must Have |
| FR-117 | The system shall associate an agent profile with the relevant internal user account. | Must Have |
| FR-118 | The system shall maintain relevant agent status and availability information. | Should Have |
| FR-119 | The system shall allow authorized users to view agent information according to access permissions. | Must Have |

### 5.8.2 Assignment Management

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-120 | The system shall allow authorized users to assign enquiries, leads and opportunities to eligible agents. | Must Have |
| FR-121 | The system shall allow authorized users to reassign an enquiry, lead or opportunity when required. | Must Have |
| FR-122 | The system shall maintain the assignment history of relevant business records. | Must Have |
| FR-123 | The system shall display assigned records for the responsible agent. | Must Have |
| FR-124 | The system shall provide authorized managers with visibility into agent assignments and workload. | Should Have |
| FR-125 | The system shall prevent assignment to inactive or ineligible users according to configured rules. | Must Have |
| FR-126 | The system shall maintain relevant reassignment reasons where required by business policy. | Should Have |

---

## 5.9 Module 09 – Follow-up Management

**Module ID:** MOD-009

**Related Process Group:** PG-007 – Follow-up Management

**Related Business Requirements:** BR-031 to BR-035

### 5.9.1 Follow-up Creation

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-127 | The system shall allow authorized users to create a follow-up activity. | Must Have |
| FR-128 | The system shall assign a unique reference to each follow-up activity. | Must Have |
| FR-129 | The system shall associate a follow-up activity with a relevant customer, enquiry, lead or opportunity. | Must Have |
| FR-130 | The system shall capture activity type, description, priority and planned date. | Must Have |
| FR-131 | The system shall allow authorized users to assign follow-up responsibility to an eligible internal user. | Must Have |
| FR-132 | The system shall allow authorized users to update the scheduled date and time of a follow-up activity. | Must Have |

### 5.9.2 Follow-up Execution

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-133 | The system shall display follow-up activities assigned to the authenticated user. | Must Have |
| FR-134 | The system shall allow authorized users to record follow-up outcomes. | Must Have |
| FR-135 | The system shall allow authorized users to mark a follow-up activity as completed. | Must Have |
| FR-136 | The system shall allow authorized users to reschedule a follow-up activity while preserving relevant scheduling history. | Must Have |
| FR-137 | The system shall allow authorized users to cancel a follow-up activity with an appropriate reason where required. | Must Have |
| FR-138 | The system shall maintain follow-up status using configured lifecycle values. | Must Have |

### 5.9.3 Follow-up Monitoring

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-139 | The system shall identify follow-up activities that are overdue according to their planned date and status. | Must Have |
| FR-140 | The system shall display pending, overdue, completed and cancelled follow-up activities. | Must Have |
| FR-141 | The system shall provide authorized managers with visibility into outstanding follow-up activities. | Should Have |
| FR-142 | The system shall support reminders for scheduled follow-up activities according to configured notification rules. | Should Have |
| FR-143 | The system shall maintain relevant follow-up activity history. | Must Have |

---

## 5.10 Module 10 – Property Search and Matching

**Module ID:** MOD-010

**Related Process Group:** PG-008 – Property Search and Matching

**Related Business Requirements:** BR-036 to BR-040

### 5.10.1 Property Search

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-144 | The system shall allow authorized users to search properties using supported property attributes. | Must Have |
| FR-145 | The system shall support filtering by location, property type, transaction type, price range and relevant property specifications. | Must Have |
| FR-146 | The system shall allow authorized users to apply multiple search filters together. | Must Have |
| FR-147 | The system shall restrict search results according to the user's access permissions and property status rules. | Must Have |

### 5.10.2 Property Matching

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-148 | The system shall allow authorized users to identify properties based on recorded customer requirements. | Must Have |
| FR-149 | The system shall support comparison of property attributes against customer mandatory and preferred criteria. | Must Have |
| FR-150 | The system shall distinguish properties that satisfy mandatory criteria from those that satisfy only preferred criteria. | Should Have |
| FR-151 | The system shall display the criteria used to identify matching properties. | Should Have |
| FR-152 | The system shall allow authorized users to review matching properties before adding them to a customer shortlist. | Must Have |
| FR-153 | The system shall allow authorized users to add or remove properties from a customer shortlist. | Must Have |
| FR-154 | The system shall maintain relevant shortlist history and property references. | Should Have |
| FR-155 | The system shall allow authorized users to record customer feedback about shortlisted properties. | Should Have |
| FR-156 | The system shall support rechecking property availability before relevant matching or visit coordination activities. | Must Have |

---

## 5.11 Module 11 – Site Visit Management

**Module ID:** MOD-011

**Related Process Group:** PG-009 – Site Visit Management

**Related Business Requirements:** BR-041 to BR-045

### 5.11.1 Site Visit Scheduling

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-157 | The system shall allow authorized users to create a site visit record. | Must Have |
| FR-158 | The system shall assign a unique reference to each site visit. | Must Have |
| FR-159 | The system shall associate the site visit with a relevant customer and property. | Must Have |
| FR-160 | The system shall allow authorized users to assign a responsible agent to the site visit. | Must Have |
| FR-161 | The system shall capture proposed visit date, time and relevant coordination details. | Must Have |
| FR-162 | The system shall maintain the confirmation status of a site visit. | Must Have |

### 5.11.2 Site Visit Changes

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-163 | The system shall allow authorized users to reschedule a site visit. | Must Have |
| FR-164 | The system shall allow authorized users to cancel a site visit with an appropriate reason where required. | Must Have |
| FR-165 | The system shall maintain relevant site visit scheduling and status history. | Should Have |
| FR-166 | The system shall identify site visits that are pending confirmation or require further coordination. | Should Have |

### 5.11.3 Site Visit Outcomes

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-167 | The system shall allow authorized users to record the outcome of a completed or attempted site visit. | Must Have |
| FR-168 | The system shall allow authorized users to record customer feedback after a site visit. | Must Have |
| FR-169 | The system shall allow authorized users to record relevant next actions arising from a site visit. | Must Have |
| FR-170 | The system shall maintain the relationship between site visit records and relevant customer, lead and opportunity records. | Should Have |

---

## 5.12 Module 12 – Negotiation Management

**Module ID:** MOD-012

**Related Process Group:** PG-010 – Negotiation Management

**Related Business Requirements:** BR-046 to BR-051

### 5.12.1 Negotiation Initiation

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-171 | The system shall allow authorized users to create a negotiation record for an eligible opportunity. | Must Have |
| FR-172 | The system shall assign a unique reference to each negotiation record. | Must Have |
| FR-173 | The system shall associate a negotiation with the relevant customer, property and opportunity. | Must Have |
| FR-174 | The system shall identify whether the negotiation relates to a sale or rental transaction. | Must Have |

### 5.12.2 Offer and Counteroffer Management

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-175 | The system shall allow authorized users to record an initial commercial offer. | Must Have |
| FR-176 | The system shall capture relevant offer information, including amount and applicable commercial terms. | Must Have |
| FR-177 | The system shall allow authorized users to record counteroffers. | Must Have |
| FR-178 | The system shall maintain separate versions of offers and counteroffers without overwriting previous records. | Must Have |
| FR-179 | The system shall record the date, source and relevant party associated with an offer or counteroffer. | Should Have |
| FR-180 | The system shall maintain the response and decision status of each offer version. | Must Have |

### 5.12.3 Negotiation Lifecycle and Closure

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-181 | The system shall maintain negotiation status using configured lifecycle values. | Must Have |
| FR-182 | The system shall allow authorized users to record internal negotiation approval decisions where applicable. | Should Have |
| FR-183 | The system shall distinguish internal approval from external party acceptance. | Must Have |
| FR-184 | The system shall allow authorized users to record negotiation outcomes and closure reasons. | Must Have |
| FR-185 | The system shall maintain relevant negotiation communication and change history. | Should Have |
| FR-186 | The system shall support controlled handoff from a concluded negotiation to transaction management. | Must Have |

---

## 5.13 Module 13 – Transaction Management

**Module ID:** MOD-013

**Related Process Group:** PG-011 – Transaction Management

**Related Business Requirements:** BR-052 to BR-057

### 5.13.1 Transaction Creation

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-187 | The system shall allow authorized users to create a transaction record from an eligible business opportunity or concluded negotiation. | Must Have |
| FR-188 | The system shall assign a unique reference to each transaction record. | Must Have |
| FR-189 | The system shall associate the transaction with relevant customer, property and opportunity records. | Must Have |
| FR-190 | The system shall identify whether the transaction relates to a property sale or rental. | Must Have |
| FR-191 | The system shall capture relevant transaction information required for consultancy coordination. | Must Have |

### 5.13.2 Transaction Progress Tracking

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-192 | The system shall maintain transaction status using configured lifecycle values. | Must Have |
| FR-193 | The system shall allow authorized users to record transaction milestones. | Must Have |
| FR-194 | The system shall maintain milestone dates and relevant progress information. | Must Have |
| FR-195 | The system shall allow authorized users to record pending transaction activities and dependencies. | Must Have |
| FR-196 | The system shall allow authorized users to record outstanding issues or blockers affecting transaction progress. | Should Have |
| FR-197 | The system shall maintain references to relevant external documents and professional activities where applicable. | Should Have |
| FR-198 | The system shall maintain transaction communication and activity history. | Should Have |

### 5.13.3 Transaction Closure

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-199 | The system shall allow authorized users to record transaction outcomes. | Must Have |
| FR-200 | The system shall require relevant closure information according to configured business rules. | Must Have |
| FR-201 | The system shall allow authorized users to record unsuccessful, withdrawn or cancelled transaction outcomes. | Must Have |
| FR-202 | The system shall preserve relevant transaction history after closure. | Must Have |

---

## 5.14 Module 14 – Reports and Analytics

**Module ID:** MOD-014

**Related Process Group:** PG-012 – Management Reporting

**Related Business Requirements:** BR-058 to BR-063

### 5.14.1 Operational Reports

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-203 | The system shall provide an operational summary of property records. | Must Have |
| FR-204 | The system shall provide customer and enquiry reports. | Must Have |
| FR-205 | The system shall provide lead and opportunity pipeline reports. | Must Have |
| FR-206 | The system shall provide follow-up activity and overdue activity reports. | Must Have |
| FR-207 | The system shall provide site visit reports. | Should Have |
| FR-208 | The system shall provide negotiation and transaction progress reports. | Should Have |
| FR-209 | The system shall provide agent assignment and workload reports to authorized users. | Should Have |

### 5.14.2 Management Reporting

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-210 | The system shall provide management dashboards based on available operational information. | Must Have |
| FR-211 | The system shall support filtering of reports by relevant date ranges and business dimensions. | Should Have |
| FR-212 | The system shall calculate configured operational indicators using documented definitions. | Must Have |
| FR-213 | The system shall apply access restrictions when displaying or exporting report data. | Must Have |
| FR-214 | The system shall allow authorized users to export supported reports in an agreed format. | Should Have |
| FR-215 | The system shall maintain consistent reporting definitions across relevant dashboards and reports. | Must Have |

---

## 5.15 Module 15 – Administrative Configuration

**Module ID:** MOD-015

**Related Process Group:** PG-013 – User and Access Administration

**Related Business Requirements:** BR-064 to BR-068

### 5.15.1 Business Configuration

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-216 | The system shall allow authorized administrators to manage approved master data values used across the application. | Must Have |
| FR-217 | The system shall support configuration of relevant property types and transaction categories. | Must Have |
| FR-218 | The system shall support configuration of enquiry, lead, opportunity and activity status values. | Must Have |
| FR-219 | The system shall support configuration of relevant priorities and outcome categories. | Should Have |
| FR-220 | The system shall restrict configuration changes to authorized users. | Must Have |

### 5.15.2 Audit and Administration

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-221 | The system shall maintain relevant administrative activity history. | Should Have |
| FR-222 | The system shall record the user and timestamp associated with significant business record changes. | Must Have |
| FR-223 | The system shall maintain appropriate history when business records are deactivated or archived. | Should Have |
| FR-224 | The system shall provide authorized administrators with visibility into relevant user and access administration information. | Should Have |

---

# 6. Cross-Module Functional Requirements

The following requirements apply across multiple modules.

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-225 | The system shall assign a unique business reference to each major business record type. | Must Have |
| FR-226 | The system shall maintain relationships between relevant business records across modules. | Must Have |
| FR-227 | The system shall allow authorized users to search relevant business records using supported identifiers and search criteria. | Must Have |
| FR-228 | The system shall validate mandatory information before accepting relevant business record creation or updates. | Must Have |
| FR-229 | The system shall provide appropriate feedback when a user attempts an invalid or unauthorized operation. | Must Have |
| FR-230 | The system shall maintain relevant creation and modification timestamps for business records. | Must Have |
| FR-231 | The system shall maintain relevant record ownership or responsibility information. | Must Have |
| FR-232 | The system shall prevent unauthorized modification or deletion of protected business records. | Must Have |
| FR-233 | The system shall preserve relevant historical relationships when a record is updated, archived or deactivated. | Must Have |
| FR-234 | The system shall support consistent status and lifecycle handling across related modules. | Must Have |
| FR-235 | The system shall provide relevant notifications or alerts according to approved business events and configuration. | Should Have |
| FR-236 | The system shall maintain traceability between business activities and their related records. | Should Have |

---

# 7. Business Entity and Relationship Requirements

## 7.1 Core Business Entities

The following entities are required to support the functional scope.

| Entity ID | Business Entity | Description |
|---|---|---|
| ENT-001 | User | Internal application user account. |
| ENT-002 | Role | User role and associated permission grouping. |
| ENT-003 | Property | Residential property record. |
| ENT-004 | Property Owner | Property owner or seller profile. |
| ENT-005 | Customer | Buyer, tenant or other relevant customer profile. |
| ENT-006 | Enquiry | Incoming customer request. |
| ENT-007 | Lead | Qualified prospective customer or engagement record. |
| ENT-008 | Opportunity | Specific potential purchase or rental transaction. |
| ENT-009 | Agent | Internal real estate agent profile. |
| ENT-010 | Follow-up Activity | Planned or completed business follow-up activity. |
| ENT-011 | Property Match / Shortlist | Property identified for a customer requirement. |
| ENT-012 | Site Visit | Scheduled or completed property visit. |
| ENT-013 | Negotiation | Commercial negotiation record. |
| ENT-014 | Offer Version | Individual offer or counteroffer version. |
| ENT-015 | Transaction | Transaction coordination record. |
| ENT-016 | Transaction Milestone | A milestone associated with transaction progress. |
| ENT-017 | Notification | System-generated notification or alert. |
| ENT-018 | Audit Record | Record of relevant system or business activity. |

## 7.2 Key Entity Relationships

| Relationship | Description |
|---|---|
| Owner – Property | One owner may be associated with multiple properties. A property may have multiple owners or representatives where applicable. |
| Customer – Enquiry | One customer may have multiple enquiries. |
| Enquiry – Lead | A qualified enquiry may progress into a lead. |
| Customer – Lead | One customer may have multiple lead records where justified by business context. |
| Lead – Opportunity | One lead may be associated with multiple opportunities. |
| Customer – Opportunity | One customer may have multiple opportunities. |
| Agent – Enquiry | An agent may be responsible for multiple enquiries. |
| Agent – Follow-up | An agent may own multiple follow-up activities. |
| Customer – Property Match | A customer requirement may have multiple property matches. |
| Property – Site Visit | A property may have multiple site visits. |
| Customer – Site Visit | A customer may participate in multiple site visits. |
| Opportunity – Negotiation | An opportunity may have one or more negotiation records as required by business policy. |
| Negotiation – Offer Version | A negotiation may contain multiple offer and counteroffer versions. |
| Opportunity – Transaction | An eligible opportunity may progress to a transaction record. |
| Transaction – Milestone | A transaction may contain multiple milestone records. |
| User – Audit Record | Relevant user activities may be associated with audit records. |

These relationships are conceptual functional requirements. Detailed cardinality, optionality, keys and database constraints will be defined during data modelling.

---

# 8. Functional Business Workflows

## 8.1 Enquiry-to-Transaction Workflow

The system must support the following overall business progression:

1. Capture a customer enquiry.
2. Identify or create the associated customer record.
3. Classify the enquiry.
4. Assign responsibility.
5. Assess and qualify the enquiry.
6. Create a lead where qualification criteria are satisfied.
7. Create one or more opportunities where applicable.
8. Schedule and record follow-up activities.
9. Identify and shortlist suitable properties.
10. Coordinate property visits.
11. Record customer feedback.
12. Initiate and track commercial negotiations.
13. Record offer and counteroffer history.
14. Progress eligible opportunities to transaction management.
15. Track transaction milestones and dependencies.
16. Record the final transaction outcome.

The workflow must preserve the distinction between enquiry, lead, opportunity, negotiation and transaction records.

## 8.2 Property Acquisition-to-Matching Workflow

The system must support:

1. Property information capture.
2. Property record creation.
3. Owner association.
4. Property information validation.
5. Property readiness and availability status recording.
6. Property publication within the internal operational inventory.
7. Property search and matching against customer requirements.
8. Agent review and shortlisting.
9. Availability rechecking before relevant coordination activities.

## 8.3 Follow-up Workflow

The system must support:

1. Follow-up creation.
2. Association with a relevant business record.
3. Assignment to a responsible user.
4. Scheduling.
5. Activity execution.
6. Outcome recording.
7. Completion, rescheduling or cancellation.
8. Overdue monitoring.
9. Manager review and escalation where required.

---

# 9. Functional Validation and Exception Handling

## 9.1 Data Validation

The system should validate relevant information before creating or updating records.

Examples include:

- Mandatory fields.
- Valid contact information formats.
- Required relationships between business records.
- Valid date and time values.
- Permitted status transitions.
- Valid monetary values where applicable.
- Duplicate record warnings.
- User permission checks.

The exact validation rules and field-level constraints will be defined in the detailed requirements and business rules catalogue.

## 9.2 Exception Handling

| Exception ID | Scenario | Expected Functional Behaviour |
|---|---|---|
| EX-001 | Mandatory information missing | System should identify missing required information and prevent invalid submission. |
| EX-002 | Potential duplicate record detected | System should alert the user and allow an authorized decision according to business rules. |
| EX-003 | Unauthorized action attempted | System should deny the action and provide appropriate feedback. |
| EX-004 | Inactive user assigned to a record | System should prevent invalid assignment. |
| EX-005 | Invalid status transition attempted | System should prevent the transition according to configured rules. |
| EX-006 | Property is no longer available | System should indicate the availability status and prevent inappropriate matching progression. |
| EX-007 | Follow-up becomes overdue | System should identify the activity as overdue. |
| EX-008 | Site visit cancelled | System should maintain the cancellation status and relevant history. |
| EX-009 | Negotiation is unsuccessful | System should allow an appropriate outcome and closure reason to be recorded. |
| EX-010 | Transaction is withdrawn | System should maintain the outcome and relevant transaction history. |
| EX-011 | Related business record is archived | System should preserve relevant historical relationships. |
| EX-012 | Report access is not permitted | System should restrict the report or underlying data. |

---

# 10. Notification and Alert Requirements

The following notification capabilities are proposed for further refinement.

| ID | Functional Requirement | Priority |
|---|---|---|
| FR-237 | The system shall notify responsible users when relevant business records are assigned to them, subject to configured notification preferences. | Should Have |
| FR-238 | The system shall support notifications for upcoming follow-up activities. | Should Have |
| FR-239 | The system shall support alerts for overdue follow-up activities. | Should Have |
| FR-240 | The system shall support notifications for relevant site visit scheduling changes. | Should Have |
| FR-241 | The system shall support notifications for relevant transaction or negotiation status changes. | Could Have |
| FR-242 | The system shall restrict notification content according to applicable user access permissions. | Must Have |

Notification channels, delivery mechanisms and timing rules remain to be defined.

---

# 11. Functional Requirement Summary

## 11.1 Requirement Count

| Module | Requirement Range | Count |
|---|---|---:|
| Authentication and User Access | FR-001 to FR-016 | 16 |
| Dashboard and Operational Overview | FR-017 to FR-030 | 14 |
| Property Management | FR-031 to FR-049 | 19 |
| Owner and Seller Management | FR-050 to FR-060 | 11 |
| Customer Management | FR-061 to FR-077 | 17 |
| Enquiry Management | FR-078 to FR-096 | 19 |
| Lead and Opportunity Management | FR-097 to FR-115 | 19 |
| Agent Management and Assignment | FR-116 to FR-126 | 11 |
| Follow-up Management | FR-127 to FR-143 | 17 |
| Property Search and Matching | FR-144 to FR-156 | 13 |
| Site Visit Management | FR-157 to FR-170 | 14 |
| Negotiation Management | FR-171 to FR-186 | 16 |
| Transaction Management | FR-187 to FR-202 | 16 |
| Reports and Analytics | FR-203 to FR-215 | 13 |
| Administrative Configuration | FR-216 to FR-224 | 9 |
| Cross-Module Requirements | FR-225 to FR-236 | 12 |
| Notifications and Alerts | FR-237 to FR-242 | 6 |
| **Total** | **FR-001 to FR-242** | **242** |

## 11.2 Priority Summary

| Priority | Count |
|---|---:|
| Must Have | 194 |
| Should Have | 47 |
| Could Have | 1 |
| Won't Have – Initial Release | 0 |
| **Total** | **242** |

These priorities are initial recommendations and must be reviewed during functional validation and release planning.

---

# 12. Assumptions

| ID | Assumption | Validation |
|---|---|---|
| ASM-FRD-001 | The initial solution will be a web-based application. | Confirm platform expectations. |
| ASM-FRD-002 | Initial users will be internal employees or authorized representatives. | Confirm user categories. |
| ASM-FRD-003 | Each major business record will have a unique reference. | Confirm reference format and governance. |
| ASM-FRD-004 | Property, owner and customer records will be maintained separately but related where appropriate. | Validate entity relationships. |
| ASM-FRD-005 | Enquiries may progress into leads after qualification. | Confirm qualification rules. |
| ASM-FRD-006 | Leads may be associated with multiple opportunities. | Confirm business policy. |
| ASM-FRD-007 | Agents will be associated with internal user accounts. | Confirm agent account model. |
| ASM-FRD-008 | Notifications will initially be limited to relevant operational events. | Confirm notification channels. |
| ASM-FRD-009 | Reporting will rely primarily on information maintained within PropConnect. | Confirm data sources. |
| ASM-FRD-010 | Detailed business rules will be defined separately. | Confirm rule ownership and approval. |

---

# 13. Constraints

| ID | Constraint | Impact |
|---|---|---|
| CON-FRD-001 | Final technology stack is not established. | FRD remains technology-neutral. |
| CON-FRD-002 | Detailed data model is not finalized. | Entity relationships require further refinement. |
| CON-FRD-003 | Actual user roles and permission levels require validation. | Access design remains provisional. |
| CON-FRD-004 | External customer self-service access is outside initial scope. | No external account functionality is assumed. |
| CON-FRD-005 | Integration requirements are not yet confirmed. | External integration capabilities remain undecided. |
| CON-FRD-006 | Detailed field-level validation rules are not finalized. | Further business rule definition is required. |
| CON-FRD-007 | KPI baselines and targets are not established. | Reporting targets cannot be finalized. |

---

# 14. Dependencies

| ID | Dependency | Related Requirements |
|---|---|---|
| DEP-FRD-001 | Approved business requirements baseline | All functional requirements |
| DEP-FRD-002 | Confirmed user roles and permission model | FR-001 to FR-016 |
| DEP-FRD-003 | Approved business entity relationships | FR-031 to FR-077 |
| DEP-FRD-004 | Confirmed property information standards | FR-031 to FR-049 |
| DEP-FRD-005 | Confirmed enquiry qualification rules | FR-078 to FR-115 |
| DEP-FRD-006 | Confirmed assignment and ownership rules | FR-116 to FR-126 |
| DEP-FRD-007 | Approved follow-up activity definitions | FR-127 to FR-143 |
| DEP-FRD-008 | Confirmed property matching criteria | FR-144 to FR-156 |
| DEP-FRD-009 | Confirmed site visit coordination practices | FR-157 to FR-170 |
| DEP-FRD-010 | Confirmed negotiation approval and outcome rules | FR-171 to FR-186 |
| DEP-FRD-011 | Confirmed transaction milestones | FR-187 to FR-202 |
| DEP-FRD-012 | Approved KPI definitions and reporting needs | FR-203 to FR-215 |
| DEP-FRD-013 | Approved business rules catalogue | All applicable modules |
| DEP-FRD-014 | Confirmed notification and communication requirements | FR-235 to FR-242 |

---

# 15. Functional Risks

| ID | Risk | Impact | Proposed Mitigation |
|---|---|---|---|
| RSK-FRD-001 | Functional requirements may contain unresolved business assumptions. | Incorrect system behaviour. | Validate requirements with business stakeholders. |
| RSK-FRD-002 | Requirements may overlap across modules. | Duplicate implementation and inconsistent behaviour. | Maintain cross-module traceability and common entity definitions. |
| RSK-FRD-003 | User permissions may be insufficiently defined. | Security and data visibility issues. | Develop a role-permission matrix. |
| RSK-FRD-004 | Lifecycle transitions may not be sufficiently defined. | Invalid or inconsistent record progression. | Define business rules and transition criteria. |
| RSK-FRD-005 | Data relationships may be incomplete. | Fragmented operational information. | Validate conceptual data relationships. |
| RSK-FRD-006 | Notification expectations may expand. | Increased implementation complexity. | Confirm notification scope and channels. |
| RSK-FRD-007 | Functional requirements may be too broad for development estimation. | Uncertain effort and acceptance criteria. | Refine high-priority requirements into user stories and detailed acceptance criteria. |

---

# 16. Requirements Traceability

## 16.1 BRD-to-FRD Traceability

The following mapping connects functional requirements to the relevant business requirements.

| Business Requirement | Functional Requirement Range |
|---|---|
| BR-001 to BR-006 | FR-031 to FR-049 |
| BR-007 to BR-010 | FR-050 to FR-060 |
| BR-011 to BR-015 | FR-061 to FR-077 |
| BR-016 to BR-021 | FR-078 to FR-096 |
| BR-022 to BR-026 | FR-097 to FR-115 |
| BR-027 to BR-030 | FR-116 to FR-126 |
| BR-031 to BR-035 | FR-127 to FR-143 |
| BR-036 to BR-040 | FR-144 to FR-156 |
| BR-041 to BR-045 | FR-157 to FR-170 |
| BR-046 to BR-051 | FR-171 to FR-186 |
| BR-052 to BR-057 | FR-187 to FR-202 |
| BR-058 to BR-063 | FR-017 to FR-030 and FR-203 to FR-215 |
| BR-064 to BR-068 | FR-001 to FR-016 and FR-216 to FR-224 |
| BR-069 to BR-072 | FR-225 to FR-242 and applicable module requirements |

This is an initial mapping. Detailed many-to-many traceability will be maintained in the Requirements Traceability Matrix.

## 16.2 Process Group Traceability

| Process Group | Functional Modules |
|---|---|
| PG-001 | MOD-003 |
| PG-002 | MOD-004 |
| PG-003 | MOD-005 |
| PG-004 | MOD-006 |
| PG-005 | MOD-007 |
| PG-006 | MOD-008 |
| PG-007 | MOD-009 |
| PG-008 | MOD-010 |
| PG-009 | MOD-011 |
| PG-010 | MOD-012 |
| PG-011 | MOD-013 |
| PG-012 | MOD-002, MOD-014 |
| PG-013 | MOD-001, MOD-015 |

---

# 17. Functional Testing Considerations

Functional requirements will be used as a basis for test scenario development.

Testing should cover:

- Successful and unsuccessful user authentication.
- Role and record-level access restrictions.
- Business record creation, update, search and archival.
- Duplicate detection and validation.
- Relationships between property, owner and customer records.
- Enquiry qualification and lead conversion.
- Opportunity creation and progression.
- Agent assignment and reassignment.
- Follow-up scheduling, completion and overdue handling.
- Property search and matching.
- Site visit scheduling and outcome recording.
- Negotiation offer versioning.
- Transaction milestone tracking and closure.
- Dashboard and report accuracy.
- Notification triggering and access restrictions.
- Audit history and administrative changes.

Detailed test cases, expected results and test data will be developed during the Testing and Quality Assurance stage.

---

# 18. Open Questions

| ID | Open Question | Related Module |
|---|---|---|
| OQ-FRD-001 | What exact fields are mandatory when creating a property record? | Property |
| OQ-FRD-002 | What property types and transaction categories should be configured? | Property |
| OQ-FRD-003 | What owner and representative relationships must be supported? | Owner |
| OQ-FRD-004 | What customer information is mandatory? | Customer |
| OQ-FRD-005 | What criteria should be used for duplicate identification? | Customer / Property |
| OQ-FRD-006 | Which enquiry sources and channels must be supported? | Enquiry |
| OQ-FRD-007 | What conditions permit an enquiry to be converted into a lead? | Enquiry / Lead |
| OQ-FRD-008 | Which opportunity stages and transition rules are required? | Opportunity |
| OQ-FRD-009 | What agent assignment criteria should be applied? | Agent |
| OQ-FRD-010 | Which follow-up activity types and reminder intervals are required? | Follow-up |
| OQ-FRD-011 | Which property attributes should be used for matching? | Matching |
| OQ-FRD-012 | Should matching results include a configurable suitability score? | Matching |
| OQ-FRD-013 | What site visit confirmation information is required? | Site Visit |
| OQ-FRD-014 | What internal negotiation approval levels are required? | Negotiation |
| OQ-FRD-015 | Which transaction milestones are mandatory for sale and rental transactions? | Transaction |
| OQ-FRD-016 | Which reports are required for each internal user role? | Reporting |
| OQ-FRD-017 | What record-level visibility restrictions are required? | Access |
| OQ-FRD-018 | Which notification channels are required for the initial release? | Notifications |
| OQ-FRD-019 | Which business record changes require audit history? | Audit |
| OQ-FRD-020 | Are data import or migration capabilities required for the initial release? | Administration |

---

# 19. Related Documents

| Document ID | Document Name | Relationship |
|---|---|---|
| PC-PI-003 | Business Objectives and Success Measures | Business objectives |
| PC-PI-004 | Stakeholder Identification and Analysis | Stakeholder needs |
| PC-PI-005 | Project Scope Statement | Scope boundaries |
| PC-BAP-005 | Requirements Management Plan | Requirements management |
| PC-PA-029 | To-Be Business Process Framework and Future-State Design Principles | Future-state process direction |
| PC-PA-030 to PC-PA-042 | To-Be Process Design Documents | Functional process basis |
| PC-PA-043 to PC-PA-055 | To-Be Process Diagrams | Process workflow references |
| PC-PA-056 | Gap Analysis Framework and Assessment Methodology | Gap analysis method |
| PC-PA-057 | Consolidated Gap Register | Candidate business gaps |
| PC-PA-071 | Cross-Process Gap Dependency and Root Cause Analysis | Cross-process dependencies |
| PC-PA-072 | Consolidated Gap Prioritization and Improvement Roadmap | Improvement priorities |
| PC-RA-001 | Requirements Derivation and Traceability Framework | Requirement standards |
| PC-RA-002 | Business Requirements Document | Business requirements |

---

# 20. Review and Approval

## 20.1 Review Checklist

| Review Item | Status |
|---|---|
| Functional scope established | Completed |
| Functional modules identified | Completed |
| Functional requirements documented | Completed |
| Requirement identifiers assigned | Completed |
| Initial priorities proposed | Completed |
| Business entity relationships identified | Initial definition completed |
| Workflows documented | Initial definition completed |
| Exception scenarios identified | Initial definition completed |
| BRD traceability established | Initial mapping completed |
| Process group traceability established | Completed |
| Stakeholder validation | Pending |
| Technical feasibility review | Pending |
| QA testability review | Pending |
| Formal approval | Pending |

## 20.2 Approval Record

| Approval Role | Name | Decision | Date |
|---|---|---|---|
| Business Owner / Sponsor | To be confirmed | Pending | Pending |
| Sales Manager | To be confirmed | Pending | Pending |
| Development Lead | To be confirmed | Pending | Pending |
| QA Lead | To be confirmed | Pending | Pending |

## 20.3 Document Status

**Draft – For Analysis and Validation**

The functional requirements in this document represent the initial functional specification for PropConnect. They require further business validation, technical feasibility assessment, refinement and formal approval before being treated as an approved functional baseline.

---

## 21. Conclusion

This Functional Requirements Document translates the business requirements of PropConnect into a structured set of application capabilities.

It defines 242 functional requirements across 15 functional modules, supported by cross-module requirements, business entity relationships, workflow expectations, exception handling and traceability.

The document provides a foundation for subsequent non-functional requirement definition, business rule formalization, user story development, use case modelling, solution design and functional testing.

The next analysis activity will establish the quality attributes and operational constraints that the system must satisfy, including security, performance, usability, reliability, availability, maintainability and data protection.

**End of Document**


# PC-PA-033 – To-Be Enquiry Management Process Design

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-033 |
| Document Name | To-Be Enquiry Management Process Design |
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Business Domain | Residential Real Estate Consultancy |
| Process Group | PG-004 – Enquiry Management |
| Related Process IDs | PR-013 to PR-016 |
| Document Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Created Date | 02 December 2026 |
| Review Status | Pending Review |
| Approval Status | Pending Approval |
| Related Framework | PC-PA-029 – To-Be Business Process Framework and Future-State Design Principles |
| Related Process Designs | PC-PA-030, PC-PA-031 and PC-PA-032 |

---

## 1. Purpose

This document defines the proposed future-state Enquiry Management process for the PropConnect platform.

The process establishes a standardized approach for receiving, registering, validating, classifying, assigning, tracking and closing customer enquiries.

It defines how enquiries will be linked to customer profiles, property requirements, relevant properties and responsible agents.

The proposed process will provide centralized visibility into incoming business enquiries and establish controlled handoffs to lead and opportunity management, follow-up management and other connected processes.

The objective is to ensure that every relevant enquiry is captured, assigned, monitored and resolved through a traceable operational workflow.

## 2. Business Context

Enquiries represent potential business demand received by the real estate consultancy.

A prospective buyer or tenant may approach the consultancy through different channels, including direct communication, telephone calls, referrals, agent interactions, website enquiry forms or other supported sources.

An enquiry may relate to:

- Purchasing a residential property.
- Renting a residential property.
- Obtaining information about a specific property.
- Finding properties within a specified locality or budget.
- Understanding property availability or pricing.
- Requesting further assistance from the consultancy.

An enquiry is not automatically a qualified lead or business opportunity.

The proposed PropConnect solution will maintain enquiries as separate operational records linked to customer profiles. This will allow the consultancy to monitor initial demand before determining whether the enquiry should progress into lead and opportunity management.

### 2.1 Future-State Vision

To establish a centralized enquiry management capability that enables authorized users to capture, validate, assign, track and resolve enquiries through a consistent and measurable workflow.

### 2.2 Business Value

The proposed process is expected to support:

- Centralized enquiry registration.
- Improved enquiry information completeness.
- Reduced loss of incoming enquiries.
- Better visibility into enquiry ownership and status.
- Consistent assignment of enquiries to agents.
- Improved response and follow-up coordination.
- Clear separation between enquiries and qualified leads.
- Better enquiry ageing and status monitoring.
- Improved management reporting.

## 3. Process Objectives

| Objective ID | Process Objective | Expected Outcome |
|---|---|---|
| TEM-OBJ-001 | Centralize enquiry information | Enquiries are registered in a common system. |
| TEM-OBJ-002 | Standardize enquiry registration | Enquiry information follows a consistent structure. |
| TEM-OBJ-003 | Improve enquiry completeness | Required information is captured and validated. |
| TEM-OBJ-004 | Improve enquiry classification | Enquiries are categorized according to business requirements. |
| TEM-OBJ-005 | Improve enquiry assignment | Each actionable enquiry has an identifiable responsible owner. |
| TEM-OBJ-006 | Improve enquiry status tracking | Enquiry progress is visible throughout its lifecycle. |
| TEM-OBJ-007 | Improve response coordination | Enquiry acknowledgement and initial response activities are traceable. |
| TEM-OBJ-008 | Improve lead conversion control | Qualified enquiries can be transferred into lead management. |
| TEM-OBJ-009 | Improve enquiry closure management | Unsuccessful, duplicate and completed enquiries are closed with appropriate outcomes. |
| TEM-OBJ-010 | Improve management visibility | Enquiry volumes, ageing, assignment and outcomes can be reported. |

## 4. Process Scope

### 4.1 In Scope

The proposed future-state process includes:

1. Enquiry receipt through supported channels.
2. Enquiry identification and registration.
3. Customer identification and profile association.
4. Potential duplicate enquiry identification.
5. Enquiry information validation.
6. Enquiry classification.
7. Property and requirement association.
8. Enquiry prioritization.
9. Agent assignment.
10. Enquiry acknowledgement and initial response tracking.
11. Enquiry status monitoring.
12. Enquiry reassignment.
13. Enquiry follow-up coordination.
14. Enquiry qualification assessment.
15. Qualified enquiry handoff to lead management.
16. Enquiry closure and disposition.
17. Enquiry history and audit trail.
18. Enquiry reporting and monitoring.

### 4.2 Out of Scope

The following activities are outside the scope of this process:

- Detailed lead qualification and opportunity progression.
- Property search and matching execution.
- Site visit scheduling and execution.
- Negotiation and offer management.
- Transaction coordination.
- Marketing campaign execution.
- Automated external lead acquisition from third-party portals unless separately approved.
- Automated customer communication through unsupported external channels.
- Financial or legal eligibility assessment.

These activities are managed through their respective process groups.

## 5. Process Identification

| Attribute | Description |
|---|---|
| Process Group | PG-004 – Enquiry Management |
| Related Process IDs | PR-013 to PR-016 |
| Proposed Process Owner | Sales Manager |
| Operational Participants | Real Estate Agent, Operations Coordinator |
| Supporting Participant | System Administrator |
| External Participants | Buyer, Tenant, Customer Representative |
| Process Trigger | A new customer enquiry is received or an existing enquiry requires further action. |
| Process Input | Customer information, enquiry details, property requirements and source information. |
| Process Output | A registered, classified, assigned and tracked enquiry with an appropriate outcome. |
| Primary System | PropConnect |
| Process Frequency | Event-driven |

## 6. Future-State Process Architecture

The process will consist of four connected subprocesses.

| Process ID | Subprocess | Description |
|---|---|---|
| PR-013 | Enquiry Receipt and Registration | Capture incoming enquiries and create enquiry records. |
| PR-014 | Enquiry Validation and Classification | Validate information and classify enquiries. |
| PR-015 | Enquiry Assignment and Monitoring | Assign enquiries to responsible agents and monitor progress. |
| PR-016 | Enquiry Qualification and Closure | Assess enquiry outcomes and transfer qualified demand to lead management or close the enquiry. |

### 6.1 End-to-End Process Sequence

Enquiry Received  
→ Enquiry Source Identified  
→ Customer Profile Identified or Created  
→ Existing Enquiry Search  
→ Enquiry Registered  
→ Information Validated  
→ Enquiry Classified  
→ Property or Requirement Associated  
→ Priority Determined  
→ Agent Assigned  
→ Enquiry Acknowledgement and Initial Response  
→ Enquiry Activity Monitoring  
→ Follow-up Coordination  
→ Enquiry Qualification Assessment  
→ Qualified Enquiry Transferred to PG-005  
OR  
→ Enquiry Closed with Appropriate Disposition

## 7. Enquiry Lifecycle and Business Record Distinction

### 7.1 Customer, Enquiry, Lead and Opportunity

PropConnect must maintain clear distinctions between these business records.

| Business Record | Definition | Primary Purpose |
|---|---|---|
| Customer | A buyer, tenant or other customer profile maintained in the system. | Represents the person or organization interacting with the consultancy. |
| Enquiry | A recorded expression of interest or request for assistance. | Captures and manages incoming customer demand. |
| Lead | An enquiry or customer demand that has met defined qualification criteria. | Represents a business prospect requiring structured progression. |
| Opportunity | A potential property transaction being actively pursued. | Tracks a specific business opportunity toward a commercial outcome. |

### 7.2 Key Process Rules

1. A customer may submit multiple enquiries.
2. Each enquiry must have a unique Enquiry ID.
3. An enquiry must be associated with a customer profile wherever customer identification is available.
4. A single customer may have multiple enquiries for different requirements.
5. An enquiry must not automatically become a lead upon registration.
6. Lead creation must follow the qualification criteria established by PG-005.
7. An enquiry may be closed without becoming a lead.
8. An enquiry may be linked to an existing customer without creating a duplicate customer profile.
9. Enquiry closure must not automatically deactivate the customer profile.

## 8. Future-State Process Workflow

### 8.1 Stage 1 – Enquiry Receipt

**Trigger:** A prospective buyer or tenant communicates a request or expression of interest to the consultancy.

1. The enquiry is received through a supported communication channel.
2. The receiving user identifies the source of the enquiry.
3. The user captures available customer information.
4. The user identifies the nature of the request.
5. The user determines whether the enquiry relates to an existing property or a general property requirement.
6. Available information is recorded for registration.
7. Where the enquiry is received through a supported integrated channel, the system may create a preliminary enquiry record.
8. Where the enquiry is received through a manual channel, an authorized user initiates registration.

**Expected Outcome:** The incoming enquiry is identified and ready for registration.

### 8.2 Stage 2 – Customer Identification and Association

1. The user searches for the customer using available identification attributes.
2. The system retrieves potential matching customer profiles.
3. If a suitable existing customer profile is found, the user selects the record.
4. If no suitable profile exists, the user initiates customer registration through PG-003.
5. If multiple possible matches are identified, the user reviews the records.
6. The user resolves the customer association through the applicable process.
7. The Enquiry ID is associated with the appropriate Customer ID.

**Expected Outcome:** The enquiry is linked to the correct customer profile wherever identification is possible.

### 8.3 Stage 3 – Enquiry Registration

1. The user opens the enquiry registration interface.
2. The system generates a unique Enquiry ID.
3. The user selects the enquiry category.
4. The user records the enquiry source.
5. The user captures the enquiry description.
6. The user records the relevant property requirement.
7. Where a specific property is involved, the user associates the Property ID.
8. The user records the preferred location, budget and other available requirements.
9. The system records the enquiry creation timestamp and originating user.
10. The enquiry is saved in an appropriate initial status.

**Expected Outcome:** A unique enquiry record is created with customer and requirement references.

### 8.4 Stage 4 – Enquiry Validation

1. The system checks mandatory enquiry information.
2. The system validates the Customer ID and relevant property reference, where provided.
3. The system checks for potential duplicate enquiries using configured matching criteria.
4. The user reviews any potential duplicate records.
5. If information is incomplete, the enquiry is marked as Information Required.
6. The responsible user obtains the missing information.
7. The enquiry is updated.
8. The system records the validation outcome.

**Expected Outcome:** The enquiry contains sufficient information for classification and assignment.

### 8.5 Stage 5 – Enquiry Classification and Prioritization

1. The user reviews the enquiry details.
2. The enquiry is classified according to its business requirement.
3. The user identifies whether the enquiry relates to purchase, rental or another supported category.
4. The user determines whether a specific property is involved.
5. The user records the customer's urgency or expected timeline, where available.
6. The enquiry is assigned an appropriate priority based on configured business criteria.
7. The classification and priority are recorded.

**Expected Outcome:** The enquiry is categorized and prioritized for operational handling.

### 8.6 Stage 6 – Agent Assignment

1. The system identifies the pool of eligible agents.
2. The system may consider configured assignment criteria such as:
   - Agent availability.
   - Current workload.
   - Property or locality familiarity.
   - Enquiry category.
   - Relevant business specialization.
3. The system presents suitable assignment options or applies an approved assignment rule.
4. The authorized user confirms the assignment where manual confirmation is required.
5. The system records the responsible agent.
6. The assigned agent receives an in-system notification.
7. The assignment date and time are recorded.

**Expected Outcome:** Each actionable enquiry has a clearly identified responsible agent.

### 8.7 Stage 7 – Enquiry Acknowledgement and Initial Response

1. The assigned agent reviews the enquiry.
2. The agent checks the customer information and enquiry details.
3. The agent initiates contact through an appropriate communication channel.
4. The agent records the acknowledgement or initial response.
5. The agent records the communication outcome.
6. If further information is required, the agent records the pending information.
7. If additional action is required, a follow-up activity is created through PG-007.
8. The system updates the enquiry activity history.

**Expected Outcome:** The enquiry has an identifiable response history and next action where required.

### 8.8 Stage 8 – Enquiry Monitoring and Reassignment

1. The system maintains the current enquiry status.
2. The assigned agent updates progress after relevant interactions.
3. The Sales Manager monitors enquiry assignment, ageing and pending activities.
4. Where an enquiry remains unassigned or overdue, it is highlighted for review according to configured rules.
5. If the assigned agent becomes unavailable or reassignment is necessary, an authorized user initiates reassignment.
6. The system records the previous and new assignment.
7. The new agent receives the relevant enquiry context.
8. The enquiry continues through the workflow.

**Expected Outcome:** Enquiry ownership and progress remain visible and controlled.

### 8.9 Stage 9 – Enquiry Qualification Assessment

1. The assigned agent reviews the customer's requirement and interaction history.
2. The agent gathers additional information where necessary.
3. The agent evaluates whether the enquiry meets the qualification criteria defined by the business.
4. The assessment may consider:
   - Clarity of customer requirement.
   - Purchase or rental intent.
   - Budget information.
   - Preferred location.
   - Property preferences.
   - Customer readiness and expected timeline.
   - Availability of sufficient information for further engagement.
5. The agent records the qualification assessment.
6. If the enquiry meets the defined criteria, the agent initiates a lead creation or conversion action.
7. The system transfers the relevant enquiry and customer references to PG-005.
8. If the enquiry does not meet the criteria, it remains in an appropriate status or is closed with a recorded reason.

**Expected Outcome:** Enquiries are either progressed to lead management or retained/closed with an appropriate outcome.

### 8.10 Stage 10 – Enquiry Closure

1. The user identifies that the enquiry has reached a closure condition.
2. The user selects the appropriate closure outcome.
3. The system checks whether any required activities remain pending.
4. The user records the closure reason and relevant remarks.
5. The system updates the enquiry status to Closed.
6. The enquiry history is retained.
7. Where a lead has been created, the enquiry remains traceable to the downstream lead record.

**Expected Outcome:** The enquiry is closed with an identifiable outcome and retained history.

## 9. Proposed Enquiry Information Structure

| Data ID | Attribute | Description | Mandatory / Conditional |
|---|---|---|---|
| TEM-D-001 | Enquiry ID | Unique system-generated enquiry identifier | Mandatory |
| TEM-D-002 | Customer ID | Reference to the associated customer profile | Mandatory where customer identity is available |
| TEM-D-003 | Enquiry Date | Date and time the enquiry was received or registered | Mandatory |
| TEM-D-004 | Enquiry Source | Source through which the enquiry was received | Mandatory |
| TEM-D-005 | Enquiry Category | Purchase, rental or another approved category | Mandatory |
| TEM-D-006 | Enquiry Description | Description of the customer's request | Mandatory |
| TEM-D-007 | Property ID | Reference to a specific property, where applicable | Conditional |
| TEM-D-008 | Requirement ID | Reference to customer requirement information | Conditional |
| TEM-D-009 | Preferred Location | Requested property locality | Conditional |
| TEM-D-010 | Budget Range | Customer's expected budget or rental range | Conditional |
| TEM-D-011 | Property Type | Preferred property category | Conditional |
| TEM-D-012 | Priority | Assigned enquiry priority | Mandatory |
| TEM-D-013 | Enquiry Status | Current lifecycle status | Mandatory |
| TEM-D-014 | Assigned Agent ID | Responsible agent reference | Conditional |
| TEM-D-015 | Assigned Date | Date and time of assignment | Conditional |
| TEM-D-016 | First Response Date | Date and time of first recorded response | Conditional |
| TEM-D-017 | Last Activity Date | Most recent recorded activity timestamp | System maintained |
| TEM-D-018 | Qualification Outcome | Qualification assessment result | Conditional |
| TEM-D-019 | Lead ID | Reference to the created lead, where applicable | Conditional |
| TEM-D-020 | Closure Reason | Reason for enquiry closure | Conditional |
| TEM-D-021 | Created By | User who created the enquiry | System maintained |
| TEM-D-022 | Created Date | Record creation timestamp | System maintained |
| TEM-D-023 | Last Updated By | User who last modified the record | System maintained |
| TEM-D-024 | Last Updated Date | Last update timestamp | System maintained |
| TEM-D-025 | Enquiry Remarks | Relevant operational remarks | Optional |

## 10. Proposed Enquiry Classification Model

| Classification ID | Classification | Description |
|---|---|---|
| TEM-CLS-001 | Purchase Enquiry | Customer is interested in purchasing a residential property. |
| TEM-CLS-002 | Rental Enquiry | Customer is interested in renting a residential property. |
| TEM-CLS-003 | Specific Property Enquiry | Customer has asked about an identified property. |
| TEM-CLS-004 | General Property Requirement | Customer has a requirement but has not identified a specific property. |
| TEM-CLS-005 | Availability Enquiry | Customer requests information about property availability. |
| TEM-CLS-006 | Pricing Enquiry | Customer requests pricing or commercial information. |
| TEM-CLS-007 | Other Enquiry | An enquiry that does not fit the configured categories and requires review. |

Classification categories may overlap where the business requires multiple attributes to describe an enquiry. The final data model should distinguish enquiry type, requirement type and enquiry subject rather than forcing all information into one field.

## 11. Proposed Enquiry Priority Model

| Priority ID | Priority | Description |
|---|---|---|
| TEM-PRI-001 | High | Enquiry requires prompt attention based on defined business criteria. |
| TEM-PRI-002 | Medium | Enquiry requires normal operational handling. |
| TEM-PRI-003 | Low | Enquiry can be handled within the standard workflow without immediate escalation. |

Priority assignment should be governed by approved business criteria. The system should not assume that a customer's budget alone determines priority.

## 12. Proposed Enquiry Status Model

| Status ID | Status | Description |
|---|---|---|
| TEM-STS-001 | New | Enquiry has been received or registered. |
| TEM-STS-002 | Validation Pending | Enquiry information is awaiting validation. |
| TEM-STS-003 | Information Required | Additional information is required. |
| TEM-STS-004 | Ready for Assignment | Enquiry has sufficient information for assignment. |
| TEM-STS-005 | Assigned | Enquiry has been assigned to an agent. |
| TEM-STS-006 | Acknowledged | Initial acknowledgement or response has been recorded. |
| TEM-STS-007 | In Progress | Enquiry is being actively handled. |
| TEM-STS-008 | Follow-up Pending | Further customer action or communication is required. |
| TEM-STS-009 | Qualification Pending | Enquiry is awaiting qualification assessment. |
| TEM-STS-010 | Qualified | Enquiry has met the applicable qualification criteria. |
| TEM-STS-011 | Converted to Lead | A corresponding lead record has been created. |
| TEM-STS-012 | On Hold | Enquiry is temporarily paused. |
| TEM-STS-013 | Unsuccessful | Enquiry did not progress and has an unsuccessful outcome. |
| TEM-STS-014 | Duplicate | Enquiry has been identified as a duplicate of another record. |
| TEM-STS-015 | Closed | Enquiry has been formally closed. |

**Status governance:** The status model represents proposed business states. Permitted transitions, role permissions and automatic status changes must be defined in the detailed requirements.

## 13. Decision Gateway Register

| Gateway ID | Decision Point | Condition | Proposed Outcome |
|---|---|---|---|
| TEM-DEC-001 | Is customer information available? | Existing customer identified | Associate existing Customer ID. |
| TEM-DEC-002 | Does a customer profile exist? | No suitable profile found | Initiate customer registration through PG-003. |
| TEM-DEC-003 | Is the enquiry potentially duplicated? | Matching enquiry identified | Route for duplicate review. |
| TEM-DEC-004 | Is mandatory enquiry information complete? | Required fields missing | Mark Information Required. |
| TEM-DEC-005 | Is the enquiry classification identifiable? | Classification established | Continue to prioritization. |
| TEM-DEC-006 | Is the enquiry ready for assignment? | Required information available | Proceed with agent assignment. |
| TEM-DEC-007 | Is a suitable agent available? | Eligible agent identified | Assign or present assignment options. |
| TEM-DEC-008 | Has the enquiry received an initial response? | Response recorded | Update acknowledgement and activity history. |
| TEM-DEC-009 | Is further customer action required? | Additional interaction needed | Create or associate follow-up activity. |
| TEM-DEC-010 | Does the enquiry meet qualification criteria? | Qualification criteria satisfied | Initiate lead creation through PG-005. |
| TEM-DEC-011 | Should the enquiry remain active? | Further action is expected | Continue monitoring or place on hold. |
| TEM-DEC-012 | Is the enquiry eligible for closure? | Closure conditions satisfied | Record outcome and close enquiry. |

## 14. Proposed Business Rules

| Rule ID | Business Rule |
|---|---|
| TEM-BR-001 | Every enquiry must have a unique system-generated Enquiry ID. |
| TEM-BR-002 | Enquiry records must be maintained separately from customer profiles. |
| TEM-BR-003 | Each enquiry must reference an existing Customer ID wherever customer identity is available. |
| TEM-BR-004 | If no customer profile exists, customer registration must be initiated through PG-003. |
| TEM-BR-005 | A customer may have multiple enquiries. |
| TEM-BR-006 | Potential duplicate enquiries must be identified before creating unnecessary records. |
| TEM-BR-007 | Mandatory enquiry information must be captured before the enquiry progresses to assignment. |
| TEM-BR-008 | Every enquiry must have a recorded source. |
| TEM-BR-009 | Enquiry category and customer requirement type must be maintained as distinguishable attributes. |
| TEM-BR-010 | Each actionable enquiry must have an identifiable responsible agent after assignment. |
| TEM-BR-011 | Agent assignment must follow approved assignment rules and access permissions. |
| TEM-BR-012 | Enquiry reassignment must retain the previous assignment history. |
| TEM-BR-013 | Enquiry status changes must be recorded in the activity history. |
| TEM-BR-014 | Initial response information must be recorded when the relevant interaction occurs. |
| TEM-BR-015 | Follow-up activities must be created or associated through PG-007 where additional action is required. |
| TEM-BR-016 | An enquiry must not automatically become a lead upon registration. |
| TEM-BR-017 | Lead creation must follow the qualification criteria established by PG-005. |
| TEM-BR-018 | An enquiry converted to a lead must retain a reference to the resulting Lead ID. |
| TEM-BR-019 | An enquiry may be closed without being converted to a lead. |
| TEM-BR-020 | Enquiry closure must include an appropriate outcome or reason. |
| TEM-BR-021 | Closing an enquiry must not automatically deactivate its associated customer profile. |
| TEM-BR-022 | Enquiry information must be accessible according to assigned user permissions. |
| TEM-BR-023 | Enquiry records must retain their historical activity and assignment information. |
| TEM-BR-024 | Reopening a closed enquiry, if permitted, must be controlled by approved business rules. |
| TEM-BR-025 | The system must maintain creation and modification timestamps for enquiry records. |

## 15. Exception Handling

| Exception ID | Scenario | Proposed Process Response |
|---|---|---|
| TEM-EX-001 | Enquiry received with incomplete customer information | Capture available information and initiate customer identification or clarification. |
| TEM-EX-002 | Customer profile cannot be identified | Initiate customer registration through PG-003. |
| TEM-EX-003 | Potential duplicate enquiry identified | Route for review and prevent unnecessary duplicate creation. |
| TEM-EX-004 | Enquiry lacks mandatory information | Place the enquiry in Information Required status. |
| TEM-EX-005 | Enquiry source is unknown | Record an approved Unknown or Other source value and flag for review. |
| TEM-EX-006 | Specific property cannot be identified | Retain the enquiry as a general property requirement. |
| TEM-EX-007 | No suitable agent is available | Keep the enquiry pending assignment and notify the responsible manager. |
| TEM-EX-008 | Assigned agent becomes unavailable | Initiate controlled reassignment. |
| TEM-EX-009 | Customer cannot be contacted | Record the unsuccessful contact attempt and initiate appropriate follow-up. |
| TEM-EX-010 | Customer changes the requirement | Update the enquiry or create a separate requirement-linked record according to business rules. |
| TEM-EX-011 | Enquiry is not qualified | Retain it in an appropriate status or close it with a reason. |
| TEM-EX-012 | Enquiry is converted to a lead but transfer fails | Retain the enquiry and flag the failed handoff for resolution. |
| TEM-EX-013 | Enquiry is closed with pending activities | Require review or resolution of relevant activities before closure. |
| TEM-EX-014 | Customer submits multiple enquiries for different requirements | Create separate enquiry records linked to the same customer. |
| TEM-EX-015 | Unauthorized user attempts enquiry modification | Prevent the action and record the security event. |
| TEM-EX-016 | Enquiry requires management intervention | Escalate to the designated manager according to approved rules. |
| TEM-EX-017 | Enquiry is identified as irrelevant or outside the consultancy's service scope | Record the disposition and close with an appropriate reason. |
| TEM-EX-018 | Enquiry requires reopening after closure | Apply the approved reopening process and retain historical status information. |

## 16. System Functional Capabilities

| Capability ID | Functional Capability | Description |
|---|---|---|
| TEM-FC-001 | Enquiry Registration | Create and maintain enquiry records. |
| TEM-FC-002 | Unique Enquiry Reference | Generate unique Enquiry IDs. |
| TEM-FC-003 | Customer Association | Link enquiries to customer profiles. |
| TEM-FC-004 | Duplicate Enquiry Detection | Identify potential duplicate enquiries. |
| TEM-FC-005 | Enquiry Information Validation | Validate mandatory information and configured field rules. |
| TEM-FC-006 | Enquiry Classification | Categorize enquiries by type and requirement. |
| TEM-FC-007 | Enquiry Prioritization | Assign or maintain enquiry priority. |
| TEM-FC-008 | Agent Assignment | Assign enquiries to eligible agents. |
| TEM-FC-009 | Enquiry Reassignment | Support authorized reassignment with history. |
| TEM-FC-010 | Enquiry Status Management | Maintain enquiry lifecycle statuses. |
| TEM-FC-011 | Enquiry Activity History | Maintain enquiry-related activities and status changes. |
| TEM-FC-012 | Response Tracking | Record acknowledgement and initial response information. |
| TEM-FC-013 | Follow-up Integration | Create or associate follow-up activities. |
| TEM-FC-014 | Lead Conversion | Initiate controlled handoff to PG-005. |
| TEM-FC-015 | Enquiry Closure | Close enquiries with an appropriate outcome. |
| TEM-FC-016 | Enquiry Search and Filtering | Search enquiries using supported attributes. |
| TEM-FC-017 | Enquiry Monitoring Dashboard | Provide visibility into assignment, status and ageing. |
| TEM-FC-018 | Role-Based Access | Restrict enquiry access and modifications based on permissions. |
| TEM-FC-019 | Enquiry Reporting | Provide enquiry volume, source, status and outcome reporting. |

## 17. Proposed Process Controls

| Control ID | Control Description | Control Type |
|---|---|---|
| TEM-CTRL-001 | Unique Enquiry ID generation | Preventive |
| TEM-CTRL-002 | Customer profile association validation | Preventive |
| TEM-CTRL-003 | Duplicate enquiry identification | Preventive |
| TEM-CTRL-004 | Mandatory enquiry information validation | Preventive |
| TEM-CTRL-005 | Enquiry source capture | Preventive |
| TEM-CTRL-006 | Controlled agent assignment | Preventive |
| TEM-CTRL-007 | Assignment change history | Detective |
| TEM-CTRL-008 | Enquiry status change history | Detective |
| TEM-CTRL-009 | Follow-up activity association | Preventive |
| TEM-CTRL-010 | Qualification criteria enforcement | Preventive |
| TEM-CTRL-011 | Lead conversion traceability | Detective |
| TEM-CTRL-012 | Enquiry closure reason validation | Preventive |
| TEM-CTRL-013 | Role-based enquiry access | Preventive |
| TEM-CTRL-014 | Enquiry ageing and pending activity monitoring | Detective |
| TEM-CTRL-015 | Creation and modification audit history | Detective |

## 18. Performance Measurement and KPIs

| KPI ID | KPI | Measurement Formula |
|---|---|---|
| TEM-KPI-001 | Enquiry Registration Completeness Rate | Complete enquiry records / Total enquiries assessed × 100 |
| TEM-KPI-002 | Enquiry Registration Processing Time | Average time between enquiry receipt and registration |
| TEM-KPI-003 | Enquiry Assignment Rate | Actionable enquiries assigned / Total actionable enquiries × 100 |
| TEM-KPI-004 | Enquiry Assignment Time | Average time between registration and assignment |
| TEM-KPI-005 | Initial Response Recording Rate | Enquiries with recorded initial response / Enquiries requiring response × 100 |
| TEM-KPI-006 | Enquiry Response Time | Average time between enquiry receipt and first recorded response |
| TEM-KPI-007 | Enquiry Status Completeness Rate | Enquiries with valid current status / Total active enquiries × 100 |
| TEM-KPI-008 | Overdue Enquiry Rate | Active enquiries exceeding approved handling timelines / Total active enquiries × 100 |
| TEM-KPI-009 | Enquiry Qualification Rate | Qualified enquiries / Enquiries assessed for qualification × 100 |
| TEM-KPI-010 | Enquiry-to-Lead Conversion Rate | Enquiries converted to leads / Eligible enquiries assessed × 100 |
| TEM-KPI-011 | Enquiry Closure Rate | Enquiries closed during the period / Enquiries requiring closure during the period × 100 |
| TEM-KPI-012 | Duplicate Enquiry Rate | Confirmed duplicate enquiries / Total enquiries registered × 100 |
| TEM-KPI-013 | Enquiry Source Distribution | Enquiries by source / Total enquiries registered × 100 |
| TEM-KPI-014 | Enquiry Reassignment Rate | Reassigned enquiries / Total assigned enquiries × 100 |

KPI definitions must be finalized with clear measurement periods, inclusion criteria, ownership and data sources. Baselines and targets remain to be established using reliable operational data.

## 19. AS-IS to To-Be Improvement Assessment

| AS-IS Improvement Area | Proposed To-Be Design Response | Expected Benefit |
|---|---|---|
| Enquiry information may be recorded across different channels. | Centralized enquiry registration. | Improved visibility. |
| Customer and enquiry records may be mixed. | Separate customer and enquiry entities. | Better data structure. |
| Enquiry details may be incomplete. | Mandatory field validation and information-required status. | Improved information quality. |
| Duplicate enquiries may be created. | Potential duplicate identification and review. | Reduced duplication. |
| Enquiries may not have clear ownership. | Controlled agent assignment. | Improved accountability. |
| Assignment changes may not be traceable. | Assignment history. | Better operational transparency. |
| Enquiry progress may not be visible. | Standardized enquiry status model. | Improved monitoring. |
| Follow-up activities may be disconnected. | Integration with PG-007. | Better follow-up coordination. |
| Enquiries may progress inconsistently to leads. | Controlled qualification and lead conversion. | Improved pipeline governance. |
| Enquiry outcomes may not be recorded consistently. | Controlled closure and disposition. | Better reporting and analysis. |

## 20. Dependencies and Process Handoffs

### 20.1 Upstream Dependencies

| Dependency ID | Dependency | Related Process |
|---|---|---|
| TEM-DEP-001 | Customer profile must be available or registered where customer identity is known. | PG-003 – Customer Management |
| TEM-DEP-002 | Property information must be available when an enquiry concerns a specific property. | PG-001 – Property Acquisition and Management |
| TEM-DEP-003 | Agent records and availability information must be available for assignment. | PG-006 – Agent Assignment and Coordination |
| TEM-DEP-004 | User must have appropriate permissions to register and manage enquiries. | PG-013 – User and Access Administration |

### 20.2 Downstream Handoffs

| Handoff ID | From | To | Information Transferred |
|---|---|---|---|
| TEM-HO-001 | PG-004 | PG-005 | Qualified enquiry reference, customer information, requirement details and enquiry history. |
| TEM-HO-002 | PG-004 | PG-007 | Enquiry-related follow-up requirements and responsible agent details. |
| TEM-HO-003 | PG-004 | PG-008 | Relevant property requirement information for matching, where applicable. |
| TEM-HO-004 | PG-004 | PG-012 | Enquiry source, status, assignment, ageing and outcome information. |
| TEM-HO-005 | PG-004 | PG-003 | Customer profile update requirements identified during enquiry handling. |
| TEM-HO-006 | PG-004 | PG-006 | Agent assignment and workload information for coordination. |

## 21. Traceability

### 21.1 Business Objective Traceability

| Business Objective | To-Be Design Contribution |
|---|---|
| OBJ-002 – Improve Customer Information Management | Links enquiries to centralized customer profiles. |
| OBJ-003 – Improve Enquiry and Lead Tracking | Establishes standardized enquiry registration, assignment, status tracking and lead handoff. |
| OBJ-004 – Improve Follow-up Management | Connects enquiries with follow-up activities. |
| OBJ-005 – Improve Agent Coordination | Establishes controlled assignment and reassignment. |
| OBJ-006 – Standardize Site Visit Coordination | Provides structured customer and enquiry information to downstream activities. |
| OBJ-007 – Improve Negotiation and Transaction Tracking | Supports traceability of demand as it progresses through the business lifecycle. |
| OBJ-008 – Improve Management Reporting | Provides structured enquiry information for operational dashboards and reports. |
| OBJ-009 – Reduce Manual Operational Effort | Reduces manual enquiry reconciliation and repeated data capture. |

### 21.2 Related Process Documents

| Reference | Related Document |
|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment |
| PC-PA-003 | AS-IS Enquiry Management Process Analysis |
| PC-PA-004 | AS-IS Enquiry Management BPMN Process Diagram |
| PC-PA-029 | To-Be Business Process Framework and Future-State Design Principles |
| PC-PA-032 | To-Be Customer Management Process Design |

## 22. Implementation Considerations

The following considerations should guide subsequent solution and requirements design:

1. Enquiries should be maintained as independent business records.
2. Each enquiry should have a unique system-generated identifier.
3. Customer profiles should be reusable across multiple enquiries.
4. The system should support enquiries associated with specific properties and general requirements.
5. Duplicate detection should consider relevant customer, property and enquiry attributes.
6. Agent assignment should support both authorized manual assignment and approved configurable rules.
7. Assignment and reassignment history should be retained.
8. Enquiry status changes should be controlled and traceable.
9. Follow-up activities should be linked to the enquiry and customer context.
10. Qualification and conversion should use the criteria defined by PG-005.
11. The system should retain enquiry outcomes and closure reasons.
12. Enquiry dashboards should provide relevant operational visibility.
13. Access to enquiry information should follow role-based permissions.
14. Any external channel integration should be assessed separately for technical feasibility and business approval.

## 23. Open Design Decisions and Validation Questions

| Question ID | Design Question | Impact Area |
|---|---|---|
| TEM-OQ-001 | Which enquiry channels must be supported in the initial release? | Channel management |
| TEM-OQ-002 | What information is mandatory during initial enquiry registration? | Data design |
| TEM-OQ-003 | What attributes should be used for duplicate enquiry identification? | Duplicate detection |
| TEM-OQ-004 | Should enquiries be automatically created through website submissions? | Integration |
| TEM-OQ-005 | Which enquiry categories are required for the business? | Classification |
| TEM-OQ-006 | What criteria should determine enquiry priority? | Prioritization |
| TEM-OQ-007 | Should agent assignment be manual, rule-based or a combination? | Assignment |
| TEM-OQ-008 | What criteria should determine eligible agent assignment? | Work allocation |
| TEM-OQ-009 | What response timelines should apply to different enquiry categories? | Performance management |
| TEM-OQ-010 | Which roles can reassign an enquiry? | Governance |
| TEM-OQ-011 | What information is required before an enquiry can be qualified? | Lead conversion |
| TEM-OQ-012 | Who is authorized to qualify and convert an enquiry into a lead? | Access control |
| TEM-OQ-013 | Which enquiry outcomes and closure reasons must be supported? | Closure management |
| TEM-OQ-014 | Should closed enquiries be eligible for reopening? | Lifecycle management |
| TEM-OQ-015 | What enquiry information should be displayed on management dashboards? | Reporting |
| TEM-OQ-016 | What notification and escalation rules should apply to unassigned or overdue enquiries? | Workflow management |

## 24. Assumptions and Constraints

### 24.1 Assumptions

| Assumption ID | Assumption |
|---|---|
| TEM-ASM-001 | Enquiries will be maintained centrally in PropConnect. |
| TEM-ASM-002 | Customer profiles will be maintained separately from enquiry records. |
| TEM-ASM-003 | A customer may submit multiple enquiries. |
| TEM-ASM-004 | Enquiries may originate from multiple communication channels. |
| TEM-ASM-005 | Enquiries will be assigned to internal agents for operational handling where required. |
| TEM-ASM-006 | Enquiry qualification criteria will be defined through PG-005. |
| TEM-ASM-007 | Follow-up activities will be managed through PG-007. |
| TEM-ASM-008 | Enquiry assignment and status changes will be traceable. |
| TEM-ASM-009 | Enquiry records will be available for operational reporting. |
| TEM-ASM-010 | The initial release will primarily support internal users managing enquiries. |

### 24.2 Constraints

| Constraint ID | Constraint |
|---|---|
| TEM-CON-001 | Enquiry quality depends on the information provided through the originating channel. |
| TEM-CON-002 | External channel integrations depend on technical feasibility and approved access. |
| TEM-CON-003 | Assignment rules depend on the availability and quality of agent information. |
| TEM-CON-004 | Response-time targets require business agreement and operational baselines. |
| TEM-CON-005 | Advanced automated lead scoring is not assumed in the initial process design. |
| TEM-CON-006 | Customer communication through external channels depends on approved integration and consent requirements. |

## 25. Entry and Exit Criteria

### Entry Criteria

- An enquiry has been received through a supported channel.
- Available customer and enquiry information has been captured.
- An authorized user or supported integration can initiate enquiry registration.
- The user has appropriate access permissions.

### Exit Criteria

The process reaches an appropriate controlled outcome when:

- An enquiry has been registered with a unique Enquiry ID.
- Customer and relevant property references have been established where applicable.
- Enquiry information has been validated.
- Enquiry classification and priority have been recorded.
- An actionable enquiry has been assigned to a responsible agent.
- Relevant response and follow-up activities have been recorded.
- The enquiry has been qualified and transferred to lead management, retained for further action or closed with an appropriate outcome.

## 26. Expected Business Benefits

The proposed future-state process is expected to provide:

- Centralized enquiry management.
- Improved enquiry information completeness.
- Better visibility into incoming business demand.
- Clear enquiry ownership and assignment.
- Improved response and follow-up coordination.
- Reduced duplicate enquiry records.
- Consistent enquiry status management.
- Controlled progression from enquiry to lead.
- Improved enquiry outcome reporting.
- Better traceability across customer and operational records.

## 27. Review and Validation

| Review Area | Review Responsibility | Status |
|---|---|---|
| Enquiry registration process | Business Owner / Sales Manager | Pending |
| Enquiry information requirements | Operations Coordinator / Real Estate Agent | Pending |
| Enquiry classification model | Sales Manager | Pending |
| Assignment and reassignment rules | Sales Manager / Relevant Process Owner | Pending |
| Initial response and follow-up process | Sales Manager / Real Estate Agent | Pending |
| Qualification and lead handoff | PG-005 Process Owner | Pending |
| Enquiry statuses and closure outcomes | Business Owner / Sales Manager | Pending |
| Access and notification requirements | System Administrator / Technical Team | Pending |
| KPI definitions | Business Owner / Management | Pending |

## 28. Conclusion

The proposed To-Be Enquiry Management process establishes a structured approach to capturing, validating, classifying, assigning, monitoring and closing incoming customer enquiries.

By maintaining enquiries independently from customer profiles and qualified leads, PropConnect will provide clear business record ownership and controlled progression through the consultancy lifecycle.

The process will improve enquiry visibility, agent accountability, follow-up coordination and management reporting while establishing a consistent handoff to lead and opportunity management.

This design will serve as the foundation for detailed functional requirements, business rules, user stories, acceptance criteria and the future-state process diagram for PG-004.

**Document Status:** Draft – For Analysis and Validation  
**Prepared By:** Rushikesh Gaikwad – Business Analyst  
**Created Date:** 02 December 2026  
**Approval Status:** Pending Approval
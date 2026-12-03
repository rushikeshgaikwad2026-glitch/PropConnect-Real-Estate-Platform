# PC-PA-030 – To-Be Property Acquisition and Management Process Design

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-030 |
| Document Name | To-Be Property Acquisition and Management Process Design |
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Business Domain | Residential Real Estate Consultancy |
| Process Group | PG-001 – Property Acquisition and Management |
| Related Process IDs | PR-001 to PR-004 |
| Document Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Created Date | 01 December 2026 |
| Review Status | Pending Review |
| Approval Status | Pending Approval |

---

## 1. Purpose

This document defines the proposed future-state (To-Be) process for Property Acquisition and Management within the PropConnect platform.

The purpose is to establish a standardized, controlled and system-supported approach for identifying properties, capturing property information, assessing property suitability, preparing properties for listing, and maintaining property availability throughout the consultancy lifecycle.

The proposed process is designed to address the process weaknesses and improvement opportunities identified during the AS-IS analysis.

The future-state process will provide a structured property information lifecycle, ensuring that property records are consistently maintained and made available to authorized internal users for customer enquiries, property search, matching, site visits, negotiation and transaction coordination.

## 2. Business Context

Property information is a core business asset for a real estate consultancy.

Property details received from owners, sellers, agents or external representatives must be captured, verified to an appropriate level, assessed and maintained before the property can be considered available for customer recommendations.

In the proposed PropConnect operating model, property-related activities will be managed through a centralized property management capability.

The platform will provide a common property record that can be accessed by authorized users according to their assigned roles and permissions.

The proposed future-state process will establish:

- Centralized property registration and information management.
- Structured property information capture.
- Association of properties with their respective owners or authorized representatives.
- Duplicate property identification.
- Property information completeness checks.
- Property assessment and listing-readiness management.
- Controlled property availability and status updates.
- Property history and change visibility.
- Integration with downstream customer-facing operational processes.

## 3. Process Objectives

| Objective ID | Process Objective | Expected Outcome |
|---|---|---|
| TPA-OBJ-001 | Centralize property information | A common property record is maintained within PropConnect. |
| TPA-OBJ-002 | Standardize property registration | Property information follows a consistent capture structure. |
| TPA-OBJ-003 | Improve property data quality | Mandatory fields and validation rules improve record completeness. |
| TPA-OBJ-004 | Reduce duplicate property records | Potential duplicates are identified before creating a new record. |
| TPA-OBJ-005 | Improve listing readiness management | Property readiness is explicitly tracked. |
| TPA-OBJ-006 | Maintain accurate availability information | Property availability changes are recorded and reflected in operational searches. |
| TPA-OBJ-007 | Improve property information traceability | Changes and key activities can be reviewed through property history. |
| TPA-OBJ-008 | Support downstream operations | Approved property information is available to authorized users for matching and other activities. |

## 4. Process Scope

### 4.1 In Scope

The proposed future-state process includes:

1. Property identification and acquisition initiation.
2. Property owner or seller identification.
3. Property information collection.
4. Property registration in PropConnect.
5. Potential duplicate property identification.
6. Property information validation.
7. Property documentation and supporting information capture.
8. Property assessment and listing-readiness evaluation.
9. Property approval or rejection for listing.
10. Property availability management.
11. Property information updates and maintenance.
12. Property status changes, withdrawal and archival.
13. Property record history and audit visibility.

### 4.2 Out of Scope

The following activities are outside the scope of this process:

- Legal verification or certification of property ownership.
- Government registration and statutory approvals.
- Property valuation by certified valuation professionals.
- Property construction, maintenance and facility management.
- Financial settlement and payment processing.
- Execution of legally binding agreements.
- Independent title searches or legal due diligence.

The consultancy may coordinate the collection of relevant information, but legal, statutory and professional verification responsibilities remain with the appropriate external parties.

## 5. Process Identification

| Attribute | Description |
|---|---|
| Process Group | PG-001 – Property Acquisition and Management |
| Primary Process Owner | Proposed: Sales Manager / Business Owner |
| Operational Participants | Real Estate Agent, Operations Coordinator |
| Supporting Participant | System Administrator |
| Process Trigger | A new property opportunity is identified or an existing property record requires maintenance. |
| Process Input | Property details, owner information, availability information and supporting documents. |
| Process Output | A registered, assessed and appropriately classified property record. |
| Primary System | PropConnect |
| Process Frequency | Event-driven |
| Process Priority | High |

## 6. Future-State Process Architecture

The future-state process will consist of four connected subprocesses.

| Process ID | Subprocess | Description |
|---|---|---|
| PR-001 | Property Identification and Acquisition | Identify a property opportunity and initiate its onboarding. |
| PR-002 | Property Information Collection and Registration | Capture, validate and register property information. |
| PR-003 | Property Assessment and Listing Preparation | Assess information completeness and listing readiness. |
| PR-004 | Property Availability and Listing Maintenance | Maintain property details, availability and lifecycle status. |

### 6.1 Proposed Process Sequence

Property Opportunity Identified  
→ Owner / Seller Identification  
→ Initial Property Information Capture  
→ Duplicate Property Check  
→ Property Information Completion  
→ Property Record Registration  
→ Property Assessment  
→ Listing Readiness Decision  
→ Listing Activation or Further Information Required  
→ Property Availability Management  
→ Ongoing Property Maintenance  
→ Withdrawal, Closure or Archival

## 7. Future-State Process Workflow

### 7.1 Stage 1 – Property Identification and Acquisition Initiation

**Trigger:** A real estate agent or authorized internal user identifies a property opportunity.

1. The agent identifies a potential residential property through an owner, seller, referral, existing business relationship or other permitted source.
2. The agent collects initial property information.
3. The agent identifies the property owner or authorized representative.
4. The agent records the source of the property opportunity.
5. The agent initiates property onboarding in PropConnect.
6. The system checks whether an existing property record may represent the same property.
7. If a potential duplicate is identified, the system presents the relevant existing record for review.
8. The authorized user determines whether the opportunity relates to an existing property record or a genuinely new property.

**Expected Outcome:** A property onboarding record is initiated without unnecessarily creating duplicate property records.

### 7.2 Stage 2 – Property Information Collection and Registration

1. The authorized user enters the property information through the property registration interface.
2. The user associates the property with an existing owner record or initiates owner registration through the appropriate owner management process.
3. The system validates mandatory information.
4. The system checks field formats and permitted values.
5. The user records property characteristics such as:
   - Property category and type.
   - Configuration and size.
   - Location and address.
   - Furnishing information.
   - Floor and building details, where applicable.
   - Expected sale price or rental amount.
   - Availability information.
   - Property description.
6. Supporting documents and property images may be attached where available and permitted.
7. The system saves the property record with an appropriate initial status.
8. The system generates a unique property reference number.

**Expected Outcome:** A centralized property record is created with a unique identifier and structured information.

### 7.3 Stage 3 – Property Information Validation

1. The system performs mandatory field validation.
2. The system checks whether the property record contains sufficient information for assessment.
3. The Operations Coordinator reviews the information completeness.
4. If information is missing, the record is marked as requiring additional information.
5. The responsible agent receives the required correction or information request.
6. The agent updates the property record.
7. The system retains the updated record and relevant change history.
8. Once the required information is available, the property proceeds to assessment.

**Expected Outcome:** Property records progress through a controlled information-completeness process.

### 7.4 Stage 4 – Property Assessment and Listing Preparation

1. The authorized reviewer examines the property information.
2. The reviewer checks the owner association and available supporting information.
3. The reviewer assesses whether the property information is suitable for internal listing preparation.
4. The reviewer identifies missing, inconsistent or unclear information.
5. The reviewer records the assessment outcome.
6. Where further clarification is required, the property is returned to the responsible agent.
7. Where the information is sufficient, the property is marked as ready for listing approval.
8. Where the property does not meet the applicable business criteria, the record is rejected or placed on hold with a recorded reason.
9. The authorized approver makes the listing activation decision.

**Expected Outcome:** Each property has an identifiable assessment outcome and a controlled listing-readiness status.

### 7.5 Stage 5 – Listing Activation

1. The authorized user reviews the listing-readiness information.
2. The user confirms that required information is available.
3. The user confirms the property's business availability status.
4. The user activates the property listing.
5. The system changes the property status to the applicable active state.
6. The property becomes available for authorized internal property searches and matching.
7. The property reference is available for association with customer enquiries, recommendations and site visits.

**Expected Outcome:** Only appropriately approved and available properties are presented as active candidates for customer matching.

### 7.6 Stage 6 – Property Availability and Listing Maintenance

1. The agent or authorized user receives updated property information from the owner or seller.
2. The user opens the existing property record.
3. The user updates relevant details, including price, description, availability or other property attributes.
4. The system validates the updated information.
5. The system records the update history.
6. If the property remains available, the active listing continues.
7. If the property becomes temporarily unavailable, the listing is placed on hold or marked unavailable.
8. If the property is sold, rented or otherwise no longer available, the listing status is updated.
9. The system makes the updated status available to downstream processes.

**Expected Outcome:** Property information and availability remain maintainable throughout the business lifecycle.

### 7.7 Stage 7 – Property Withdrawal and Archival

1. An authorized user initiates a withdrawal or archival request.
2. The user selects the applicable reason.
3. The system checks for relevant active operational associations, such as pending site visits or active negotiations.
4. Where downstream activities exist, the responsible users are notified and the appropriate operational review is initiated.
5. The authorized user confirms the withdrawal or archival decision.
6. The property is removed from active matching and listing availability.
7. The property record is retained according to the applicable record-retention policy.
8. Historical property information remains available to authorized users.

**Expected Outcome:** Property records are removed from active operational use without losing necessary historical information.

## 8. Proposed Property Lifecycle Status Model

The following statuses are proposed for the future-state platform.

| Status ID | Status | Description |
|---|---|---|
| TPA-STS-001 | Draft | Initial property information is being captured. |
| TPA-STS-002 | Submitted | Property information has been submitted for review. |
| TPA-STS-003 | Validation Pending | Information completeness and accuracy checks are pending. |
| TPA-STS-004 | Information Required | Additional information is required. |
| TPA-STS-005 | Under Assessment | Property information is undergoing assessment. |
| TPA-STS-006 | Ready for Approval | Property has completed the required assessment and awaits approval. |
| TPA-STS-007 | Approved | Property is approved for listing activation. |
| TPA-STS-008 | Active | Property is available for authorized internal search and matching. |
| TPA-STS-009 | On Hold | Property is temporarily suspended from active use. |
| TPA-STS-010 | Unavailable | Property is currently not available for customer consideration. |
| TPA-STS-011 | Under Negotiation | Property is associated with an active negotiation. |
| TPA-STS-012 | Transaction in Progress | Property is associated with an active transaction. |
| TPA-STS-013 | Sold | Property sale has been recorded as completed. |
| TPA-STS-014 | Rented | Property rental has been recorded as completed. |
| TPA-STS-015 | Withdrawn | Property has been withdrawn from the active listing process. |
| TPA-STS-016 | Archived | Property record is retained for historical reference. |
| TPA-STS-017 | Rejected | Property has not been approved for listing. |

**Status governance:** These are proposed business statuses. Final transition rules, permissions and whether some statuses should be maintained as separate availability and transaction attributes will be confirmed during detailed requirements analysis.

## 9. Decision Gateway Register

| Gateway ID | Decision Point | Condition | Proposed Outcome |
|---|---|---|---|
| TPA-DEC-001 | Is this a new property opportunity? | Existing property record identified | Associate activity with the existing record or continue after review. |
| TPA-DEC-002 | Is a potential duplicate present? | Possible duplicate identified | Review existing record before creating another. |
| TPA-DEC-003 | Is mandatory information complete? | Required information missing | Return for information completion. |
| TPA-DEC-004 | Is the property information suitable for assessment? | Information is sufficient | Proceed to property assessment. |
| TPA-DEC-005 | Is the property ready for listing approval? | Assessment criteria satisfied | Submit for approval. |
| TPA-DEC-006 | Is listing activation authorized? | Approval granted | Activate listing. |
| TPA-DEC-007 | Is the property still available? | Property unavailable | Update availability and restrict active matching. |
| TPA-DEC-008 | Does the property have active downstream activities? | Pending associations identified | Initiate operational review before withdrawal or archival. |
| TPA-DEC-009 | Is the property eligible for archival? | Retention and operational conditions satisfied | Archive the property record. |

## 10. Proposed Business Rules

| Rule ID | Business Rule |
|---|---|
| TPA-BR-001 | Every registered property must have a unique system-generated property reference. |
| TPA-BR-002 | A property record must be associated with an owner or authorized representative wherever the relationship is known and applicable. |
| TPA-BR-003 | Mandatory property fields must be completed before submission for assessment. |
| TPA-BR-004 | The system must perform a duplicate check before creating a new property record. |
| TPA-BR-005 | Potential duplicate matches must be reviewed by an authorized user before proceeding. |
| TPA-BR-006 | Property information must be captured using standardized fields and permitted values. |
| TPA-BR-007 | Only authorized users may approve and activate property listings. |
| TPA-BR-008 | A property must not be presented as actively available when its current availability status indicates otherwise. |
| TPA-BR-009 | Changes to critical property information must be recorded in the property history. |
| TPA-BR-010 | Property status changes must follow authorized lifecycle transitions. |
| TPA-BR-011 | A property placed on hold must be excluded from normal active property matching unless an authorized exception is defined. |
| TPA-BR-012 | A sold or rented property must not remain available for new active recommendations. |
| TPA-BR-013 | Withdrawal and archival actions must retain the property record and relevant history. |
| TPA-BR-014 | Property records associated with active downstream activities must be reviewed before withdrawal or archival. |
| TPA-BR-015 | Property information must be accessible according to the user's assigned role and permissions. |
| TPA-BR-016 | Property images and supporting documents must be stored and accessed in accordance with applicable security and data-handling controls. |
| TPA-BR-017 | The system must record the user and timestamp associated with important property record changes. |
| TPA-BR-018 | Property information used for customer recommendations must reflect the latest recorded availability and relevant details. |

## 11. Proposed Data Requirements

| Data ID | Data Attribute | Description | Mandatory / Conditional |
|---|---|---|---|
| TPA-D-001 | Property ID | Unique system-generated identifier | Mandatory |
| TPA-D-002 | Property Title | Display name or reference description | Mandatory |
| TPA-D-003 | Property Category | Residential property category | Mandatory |
| TPA-D-004 | Property Type | Apartment, villa, independent house, etc. | Mandatory |
| TPA-D-005 | Transaction Type | Sale or rent | Mandatory |
| TPA-D-006 | Owner ID | Associated owner reference | Mandatory where known |
| TPA-D-007 | Assigned Agent ID | Responsible agent reference | Mandatory for operational assignment |
| TPA-D-008 | Property Address | Property location details | Mandatory |
| TPA-D-009 | Locality | Area or locality | Mandatory |
| TPA-D-010 | City | City information | Mandatory |
| TPA-D-011 | Configuration | Bedroom and room configuration | Conditional |
| TPA-D-012 | Built-up Area | Built-up area value and unit | Conditional |
| TPA-D-013 | Carpet Area | Carpet area value and unit | Conditional |
| TPA-D-014 | Floor Number | Floor information | Conditional |
| TPA-D-015 | Total Floors | Building floor count | Conditional |
| TPA-D-016 | Furnishing Status | Furnished, semi-furnished or unfurnished | Conditional |
| TPA-D-017 | Expected Price | Expected sale price or rental amount | Mandatory for listing assessment, subject to validation |
| TPA-D-018 | Price Unit | Currency or pricing period, as applicable | Mandatory where price is recorded |
| TPA-D-019 | Property Description | Descriptive property information | Mandatory before listing activation |
| TPA-D-020 | Availability Status | Current availability | Mandatory |
| TPA-D-021 | Property Lifecycle Status | Current process status | Mandatory |
| TPA-D-022 | Property Source | Source of property opportunity | Mandatory |
| TPA-D-023 | Supporting Documents | References to relevant uploaded documents | Conditional |
| TPA-D-024 | Property Images | References to property images | Conditional |
| TPA-D-025 | Assessment Outcome | Result of property assessment | Mandatory after assessment |
| TPA-D-026 | Assessment Remarks | Assessment observations | Conditional |
| TPA-D-027 | Listing Approval By | Approving user reference | Mandatory before activation |
| TPA-D-028 | Listing Approval Date | Approval timestamp | Mandatory before activation |
| TPA-D-029 | Last Updated By | User who last modified the record | System maintained |
| TPA-D-030 | Last Updated Date | Last update timestamp | System maintained |
| TPA-D-031 | Withdrawal Reason | Reason for property withdrawal | Conditional |
| TPA-D-032 | Property History | Record of significant property changes | System maintained |

Final field definitions, validation formats, allowed values and data-retention rules will be detailed in the data dictionary and requirements specification.

## 12. Roles and Responsibilities

| Role | Future-State Responsibility |
|---|---|
| Business Owner / Sponsor | Provides business direction and resolves high-level policy decisions. |
| Sales Manager | Oversees property onboarding standards and listing approval responsibilities, subject to confirmed delegation. |
| Real Estate Agent | Identifies property opportunities, captures information and maintains assigned property records. |
| Operations Coordinator | Reviews completeness, coordinates corrections and supports property record administration. |
| System Administrator | Maintains system configuration and user access. |
| Property Owner / Seller | Provides property details, availability information and supporting information. |
| External Representative | Provides relevant property information when acting with appropriate authorization. |

## 13. Exception Handling

| Exception ID | Scenario | Proposed System / Process Response |
|---|---|---|
| TPA-EX-001 | Incomplete property information | Keep the record in Information Required status and identify missing fields. |
| TPA-EX-002 | Potential duplicate property | Present potential matching records for authorized review. |
| TPA-EX-003 | Owner information unavailable | Allow controlled draft progression while preventing unauthorized listing activation. |
| TPA-EX-004 | Owner details inconsistent | Request clarification and retain the correction history. |
| TPA-EX-005 | Property information cannot be validated | Place the record on hold pending review. |
| TPA-EX-006 | Property not approved for listing | Record rejection status and reason. |
| TPA-EX-007 | Property becomes unavailable | Update availability and exclude the property from active matching. |
| TPA-EX-008 | Price or other critical detail changes | Record the change and make updated information available to authorized users. |
| TPA-EX-009 | Property already associated with an active transaction | Initiate appropriate operational review before further listing actions. |
| TPA-EX-010 | Unauthorized status change attempted | Prevent the action and record the relevant security event. |
| TPA-EX-011 | Supporting document upload fails | Notify the user and allow the upload to be retried. |
| TPA-EX-012 | Property withdrawal requested during an active site visit or negotiation | Notify responsible users and initiate the required operational review. |
| TPA-EX-013 | Property record requires correction after activation | Allow authorized correction with change history and applicable review. |
| TPA-EX-014 | Property information is outdated | Flag the record for review and availability confirmation. |
| TPA-EX-015 | Property archival is blocked by retention or active operational rules | Prevent archival until the applicable conditions are resolved. |

## 14. System Functional Capabilities

The proposed future-state process implies the following PropConnect capabilities.

| Capability ID | Functional Capability | Description |
|---|---|---|
| TPA-FC-001 | Property Registration | Create and maintain property records. |
| TPA-FC-002 | Unique Property Reference | Generate unique property identifiers. |
| TPA-FC-003 | Duplicate Detection | Identify potential duplicate properties. |
| TPA-FC-004 | Owner Association | Link properties to owner records. |
| TPA-FC-005 | Property Information Validation | Validate mandatory fields and data formats. |
| TPA-FC-006 | Document and Image Management | Attach and manage supporting property information. |
| TPA-FC-007 | Property Assessment | Record assessment results and remarks. |
| TPA-FC-008 | Listing Approval | Support controlled property listing approval. |
| TPA-FC-009 | Property Status Management | Manage property lifecycle and availability statuses. |
| TPA-FC-010 | Property Search and Filtering | Search properties using relevant attributes. |
| TPA-FC-011 | Property History | Maintain a history of significant changes. |
| TPA-FC-012 | Notifications and Alerts | Notify responsible users of required actions and important changes. |
| TPA-FC-013 | Role-Based Access | Restrict property activities according to assigned permissions. |
| TPA-FC-014 | Downstream Process Integration | Make relevant property information available to enquiry, matching, site visit, negotiation and transaction processes. |

## 15. Proposed Process Controls

| Control ID | Control Description | Control Type |
|---|---|---|
| TPA-CTRL-001 | Mandatory property information validation | Preventive |
| TPA-CTRL-002 | Duplicate property identification | Preventive |
| TPA-CTRL-003 | Authorized listing approval | Preventive |
| TPA-CTRL-004 | Role-based access restrictions | Preventive |
| TPA-CTRL-005 | Property status transition validation | Preventive |
| TPA-CTRL-006 | Property change history | Detective |
| TPA-CTRL-007 | Availability review and confirmation | Detective |
| TPA-CTRL-008 | Active downstream association review before withdrawal | Preventive |
| TPA-CTRL-009 | Required rejection and withdrawal reasons | Preventive |
| TPA-CTRL-010 | Periodic review of outdated property records | Detective |

## 16. Performance Measurement and KPIs

The following measures will be used to evaluate the effectiveness of the future-state process.

| KPI ID | KPI | Measurement Formula |
|---|---|---|
| TPA-KPI-001 | Property Record Completeness Rate | Complete property records / Total property records assessed × 100 |
| TPA-KPI-002 | Property Registration Processing Time | Average time between onboarding initiation and record registration |
| TPA-KPI-003 | Duplicate Property Identification Rate | Potential duplicate records identified / Total property records submitted × 100 |
| TPA-KPI-004 | Listing Readiness Rate | Properties approved for listing / Properties assessed × 100 |
| TPA-KPI-005 | Property Approval Processing Time | Average time between submission for approval and approval decision |
| TPA-KPI-006 | Property Availability Accuracy | Property records with confirmed current availability / Property records reviewed × 100 |
| TPA-KPI-007 | Property Information Update Compliance | Required property updates completed within the defined review period / Total required updates × 100 |
| TPA-KPI-008 | Property Record Retrieval Time | Average time required to retrieve a requested property record |
| TPA-KPI-009 | Property Status Accuracy | Records with status consistent with the latest recorded operational information / Records reviewed × 100 |
| TPA-KPI-010 | Property Withdrawal Processing Time | Average time between withdrawal initiation and completion |

**Measurement governance:** Baselines, targets, reporting frequency and accountable KPI owners must be established after business validation and availability of reliable operational data. No target values are assumed in this document.

## 17. AS-IS to To-Be Improvement Assessment

| AS-IS Improvement Area | Proposed To-Be Design Response | Expected Benefit |
|---|---|---|
| Property information may be maintained across different records or channels. | Centralized property record in PropConnect. | Improved information accessibility. |
| Property information capture may vary by user. | Standardized registration fields and validation. | Improved consistency. |
| Duplicate records may be created. | Duplicate identification before registration. | Reduced duplication. |
| Property completeness may not be consistently visible. | Explicit information validation and completeness status. | Improved data quality. |
| Listing readiness may not be clearly tracked. | Assessment and approval workflow. | Better operational control. |
| Availability information may become outdated. | Structured availability maintenance and status updates. | More reliable property matching. |
| Property changes may be difficult to trace. | Property change history. | Improved traceability. |
| Downstream teams may work with outdated information. | Shared property record and status visibility. | Better cross-process coordination. |
| Property withdrawal may not be coordinated with ongoing activities. | Downstream association checks before withdrawal. | Reduced operational conflicts. |

## 18. Dependencies and Handoffs

### 18.1 Upstream Dependencies

| Dependency ID | Dependency | Related Process |
|---|---|---|
| TPA-DEP-001 | Owner or seller information must be available for property association. | PG-002 – Property Owner and Seller Management |
| TPA-DEP-002 | Internal users must have appropriate access permissions. | PG-013 – User and Access Administration |
| TPA-DEP-003 | Agent assignment and responsibility information must be available. | PG-006 – Agent Assignment and Coordination |

### 18.2 Downstream Handoffs

| Handoff ID | From | To | Information Transferred |
|---|---|---|---|
| TPA-HO-001 | Property Acquisition and Management | Property Search and Matching | Active property details, location, pricing, configuration and availability. |
| TPA-HO-002 | Property Acquisition and Management | Customer Management | Property association information where relevant to customer records. |
| TPA-HO-003 | Property Acquisition and Management | Enquiry Management | Property reference and availability information for enquiry association. |
| TPA-HO-004 | Property Acquisition and Management | Site Visit Management | Property reference, location and relevant access information. |
| TPA-HO-005 | Property Acquisition and Management | Negotiation Management | Property details and current listing information. |
| TPA-HO-006 | Property Acquisition and Management | Transaction Management | Property reference and relevant property information for transaction coordination. |
| TPA-HO-007 | Property Acquisition and Management | Management Reporting | Property inventory, status, completeness and availability information. |

## 19. Traceability

### 19.1 Business Objective Traceability

| Business Objective | To-Be Design Contribution |
|---|---|
| OBJ-001 – Centralize Property Information | Centralized property registration and maintenance. |
| OBJ-003 – Improve Enquiry and Lead Tracking | Reliable property references for enquiry association. |
| OBJ-004 – Improve Follow-up Management | Property information updates can trigger relevant follow-up activities. |
| OBJ-005 – Improve Agent Coordination | Assigned agent ownership and responsibility visibility. |
| OBJ-006 – Standardize Site Visit Coordination | Accurate property information for site visit planning. |
| OBJ-007 – Improve Negotiation and Transaction Tracking | Consistent property references across downstream activities. |
| OBJ-008 – Improve Management Reporting | Structured property data for operational reporting. |
| OBJ-009 – Reduce Manual Operational Effort | Standardized information capture, validation and status management. |

### 19.2 AS-IS Document Traceability

| Reference | Related Document |
|---|---|
| PC-PA-015 | AS-IS Property Acquisition and Management Process Analysis |
| PC-PA-016 | AS-IS Property Acquisition and Management BPMN Process Diagram |
| PC-PA-001 | Business Process Inventory and Analysis Framework |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment |
| PC-PA-029 | To-Be Business Process Framework and Future-State Design Principles |

## 20. Proposed Implementation Considerations

The following implementation considerations should be evaluated during solution and requirements design:

1. Property registration should use structured forms rather than unrestricted free-text entry wherever practical.
2. Property records should have a unique, persistent identifier.
3. Property and owner records should be maintained as related but separate business entities.
4. Property availability should be distinguishable from the overall property record lifecycle.
5. The system should support property image and document attachments.
6. Critical property updates should be traceable.
7. Property search should use structured attributes and current availability.
8. Listing activation and withdrawal should follow defined permissions.
9. Notifications should be generated for important pending actions.
10. Historical records should remain accessible according to approved retention rules.

## 21. Open Design Decisions and Validation Questions

| Question ID | Design Question | Impact Area |
|---|---|---|
| TPA-OQ-001 | Which property fields must be mandatory for initial registration? | Data design |
| TPA-OQ-002 | Which fields must be mandatory before listing activation? | Validation |
| TPA-OQ-003 | Who will have final authority to approve property listings? | Governance |
| TPA-OQ-004 | What criteria will be used to determine listing readiness? | Business rules |
| TPA-OQ-005 | Which attributes will be used for duplicate property identification? | Duplicate detection |
| TPA-OQ-006 | How frequently must property availability be reconfirmed? | Data maintenance |
| TPA-OQ-007 | Should properties have separate listing and transaction statuses? | Data and process design |
| TPA-OQ-008 | What supporting documents are required for different property categories? | Document management |
| TPA-OQ-009 | Which users may change price and availability information? | Access control |
| TPA-OQ-010 | What is the required retention period for withdrawn and archived property records? | Data governance |
| TPA-OQ-011 | How should the system handle multiple owners or authorized representatives? | Relationship management |
| TPA-OQ-012 | What happens when a property is associated with multiple active customer opportunities? | Operational coordination |

## 22. Assumptions and Constraints

### 22.1 Assumptions

| Assumption ID | Assumption |
|---|---|
| TPA-ASM-001 | Property information will be maintained centrally in PropConnect. |
| TPA-ASM-002 | Property records will be associated with owner records. |
| TPA-ASM-003 | Authorized internal users will be responsible for maintaining property information. |
| TPA-ASM-004 | The platform will support property status management. |
| TPA-ASM-005 | Property listing approval will be subject to defined authorization rules. |
| TPA-ASM-006 | The initial platform will primarily support residential sale and rental properties. |
| TPA-ASM-007 | Property document and image attachments will be supported, subject to technical and storage considerations. |

### 22.2 Constraints

| Constraint ID | Constraint |
|---|---|
| TPA-CON-001 | Legal ownership verification is outside the consultancy platform's responsibility. |
| TPA-CON-002 | Property information quality depends on the information provided by relevant sources. |
| TPA-CON-003 | Final listing approval authority requires business confirmation. |
| TPA-CON-004 | Data retention and document access policies require confirmation. |
| TPA-CON-005 | Integration with external property listing platforms is not included in the initial scope. |

## 23. Entry and Exit Criteria

### Entry Criteria

- A property opportunity has been identified.
- An authorized internal user can initiate property onboarding.
- Initial property and owner information is available.
- The user has appropriate system access.

### Exit Criteria

The process reaches an appropriate terminal or controlled intermediate state when:

- The property is registered and approved for listing.
- The property is active and available for downstream matching.
- The property is rejected with a recorded reason.
- The property is placed on hold pending further information.
- The property is withdrawn or archived through an authorized process.

## 24. Expected Business Benefits

The proposed future-state process is expected to provide:

- A centralized and structured property inventory.
- Improved property information completeness and consistency.
- Reduced risk of duplicate property registration.
- Clear visibility of property onboarding and approval status.
- Better control over listing availability.
- Improved coordination between agents and operations staff.
- More reliable property matching and customer recommendations.
- Better traceability of property changes.
- Improved operational reporting and management visibility.

## 25. Review and Validation

This document defines the proposed future-state process design and requires review against business policies, operational practices, stakeholder responsibilities and system feasibility.

| Review Area | Review Responsibility | Status |
|---|---|---|
| Business process design | Business Owner / Sales Manager | Pending |
| Property information requirements | Operations Coordinator / Real Estate Agent | Pending |
| Listing approval rules | Business Owner / Sales Manager | Pending |
| System functionality | Solution / Development Team | Pending |
| Access and control requirements | System Administrator | Pending |
| KPI definitions | Business Owner / Management | Pending |

## 26. Conclusion

The proposed To-Be Property Acquisition and Management process establishes a standardized property lifecycle within PropConnect.

By introducing centralized registration, duplicate identification, structured information validation, listing assessment, controlled activation and ongoing availability management, the process is intended to improve the quality and reliability of property information.

The property record will serve as a common information source for downstream business processes, supporting customer enquiries, property matching, site visits, negotiation and transaction coordination.

This process design will serve as the foundation for detailed functional requirements, business rules, user stories, acceptance criteria and the future-state process diagram.

**Document Status:** Draft – For Analysis and Validation  
**Prepared By:** Rushikesh Gaikwad – Business Analyst  
**Approval Status:** Pending Approval
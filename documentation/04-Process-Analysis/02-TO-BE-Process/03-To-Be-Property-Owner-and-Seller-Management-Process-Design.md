# PC-PA-031 – To-Be Property Owner and Seller Management Process Design

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-031 |
| Document Name | To-Be Property Owner and Seller Management Process Design |
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Business Domain | Residential Real Estate Consultancy |
| Process Group | PG-002 – Property Owner and Seller Management |
| Related Process IDs | PR-005 to PR-008 |
| Document Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Created Date | 01 December 2026 |
| Review Status | Pending Review |
| Approval Status | Pending Approval |
| Related Framework | PC-PA-029 – To-Be Business Process Framework and Future-State Design Principles |
| Related Process Design | PC-PA-030 – To-Be Property Acquisition and Management Process Design |

---

## 1. Purpose

This document defines the proposed future-state process for Property Owner and Seller Management within the PropConnect platform.

The process establishes a standardized approach for identifying property owners and sellers, capturing and maintaining their information, managing their relationship with properties, recording communication preferences and maintaining the status of owner relationships throughout the consultancy lifecycle.

The objective is to establish a centralized owner information management capability that supports property onboarding, availability confirmation, customer enquiries, negotiations and transaction coordination.

The process will ensure that owner information is maintained independently from property information while allowing controlled relationships between owners, properties and authorized representatives.

## 2. Business Context

Property owners and sellers are important participants in the real estate consultancy operating model.

The consultancy requires reliable owner information to identify the individuals or entities associated with properties, coordinate property-related communication, obtain updated availability information and support negotiation and transaction activities.

Owner information may be received through agents, referrals, existing business relationships or direct communication.

Without a standardized owner management process, information may become inconsistent, duplicated or difficult to associate with the correct property.

The proposed PropConnect process will provide a centralized owner profile that can be reused across multiple property records and operational activities.

### 2.1 Future-State Vision

To establish a centralized and structured owner and seller information management process that enables authorized users to maintain accurate owner profiles, manage property relationships and coordinate owner-related activities throughout the consultancy lifecycle.

### 2.2 Business Value

The proposed process is expected to support:

- Centralized owner and seller information.
- Reduced duplication of owner records.
- Improved association between owners and properties.
- Consistent owner contact and communication information.
- Better visibility of owner-related activities.
- Improved coordination of property availability and pricing updates.
- Better traceability of owner information changes.
- Reusable owner information across operational processes.

## 3. Process Objectives

| Objective ID | Process Objective | Expected Outcome |
|---|---|---|
| TOS-OBJ-001 | Centralize owner and seller information | A common owner profile is maintained in PropConnect. |
| TOS-OBJ-002 | Standardize owner registration | Owner information follows a consistent capture structure. |
| TOS-OBJ-003 | Reduce duplicate owner records | Potential duplicate owner profiles are identified and reviewed. |
| TOS-OBJ-004 | Improve owner-property relationships | Owner and property associations are maintained systematically. |
| TOS-OBJ-005 | Improve contact information quality | Owner contact information is validated and maintained. |
| TOS-OBJ-006 | Improve communication coordination | Owner communication preferences and interaction details are recorded. |
| TOS-OBJ-007 | Improve relationship traceability | Important owner-related activities and changes are recorded. |
| TOS-OBJ-008 | Support downstream operations | Relevant owner information is available to authorized users across connected processes. |

## 4. Process Scope

### 4.1 In Scope

The proposed future-state process includes:

1. Owner or seller identification.
2. Owner information collection.
3. Owner profile registration.
4. Potential duplicate owner identification.
5. Owner information validation.
6. Owner contact information management.
7. Owner-property relationship management.
8. Multiple-owner and authorized-representative association.
9. Owner communication preference management.
10. Owner interaction and activity history.
11. Owner information updates and maintenance.
12. Owner relationship status management.
13. Owner record suspension and archival.
14. Owner information availability for authorized downstream processes.

### 4.2 Out of Scope

The following activities are outside the scope of this process:

- Legal verification of property ownership.
- Legal determination of ownership rights.
- Independent title searches.
- Legal authorization or certification of representatives.
- Execution of property sale or rental agreements.
- Financial settlement and payment processing.
- Tax, statutory or regulatory advisory services.
- Independent identity verification by external authorities.

PropConnect may record information and supporting documents provided by relevant parties, but the platform will not independently certify legal ownership or legal authority.

## 5. Process Identification

| Attribute | Description |
|---|---|
| Process Group | PG-002 – Property Owner and Seller Management |
| Related Process IDs | PR-005 to PR-008 |
| Proposed Process Owner | Sales Manager / Business Owner |
| Operational Participants | Real Estate Agent, Operations Coordinator |
| Supporting Participant | System Administrator |
| External Participants | Property Owner, Seller, Authorized Representative |
| Process Trigger | A new property owner or seller is identified, or an existing owner record requires maintenance. |
| Process Input | Owner identity and contact information, property relationship information and communication details. |
| Process Output | A registered and maintained owner profile with appropriate property associations. |
| Primary System | PropConnect |
| Process Frequency | Event-driven |

## 6. Future-State Process Architecture

The process will consist of four connected subprocesses.

| Process ID | Subprocess | Description |
|---|---|---|
| PR-005 | Owner and Seller Identification and Registration | Identify an owner or seller and create the owner profile. |
| PR-006 | Owner Information Validation and Profile Management | Validate and maintain owner information. |
| PR-007 | Property Ownership and Representation Relationship Management | Associate owners and authorized representatives with property records. |
| PR-008 | Owner Relationship Maintenance and Closure | Manage owner interactions, relationship status and record archival. |

### 6.1 Proposed Process Sequence

Owner or Seller Identified  
→ Owner Information Collected  
→ Existing Owner Record Search  
→ Duplicate Review  
→ Owner Profile Registration or Retrieval  
→ Information Validation  
→ Contact and Communication Details Maintained  
→ Property Relationship Established  
→ Authorized Representative Information Recorded, Where Applicable  
→ Owner Profile Available for Operational Use  
→ Ongoing Updates and Interaction Management  
→ Relationship Suspension or Archival, Where Required

## 7. Future-State Process Workflow

### 7.1 Stage 1 – Owner and Seller Identification

**Trigger:** A property owner or seller is identified during property acquisition, referral, enquiry handling or an existing business interaction.

1. An agent or authorized internal user identifies the owner or seller.
2. The user collects available owner information.
3. The user identifies the source of the owner information.
4. The user determines whether the person is acting as an owner, seller or authorized representative.
5. The user initiates an owner record search in PropConnect.
6. The system searches for potential matching records using configured identification attributes.
7. If a matching owner record is found, the user reviews the existing profile.
8. If no matching record is found, the user proceeds with new owner registration.
9. If multiple possible matches are found, the user refers the records for review.

**Expected Outcome:** The owner is identified and an existing profile is reused wherever appropriate.

### 7.2 Stage 2 – Owner Profile Registration

1. The authorized user opens the owner registration interface.
2. The user selects the appropriate owner category.
3. The user enters available owner information.
4. The user records contact details.
5. The user records the preferred communication method, where provided.
6. The user captures the source of the owner relationship.
7. The system validates mandatory information and field formats.
8. The system performs a potential duplicate check.
9. The user reviews any potential duplicate records.
10. Once the required checks are completed, the system creates the owner profile.
11. The system generates a unique Owner ID.
12. The owner record is assigned an appropriate initial status.

**Expected Outcome:** A unique owner profile is created with structured information.

### 7.3 Stage 3 – Owner Information Validation

1. The Operations Coordinator or authorized reviewer reviews the owner information.
2. The reviewer checks mandatory information and contact details.
3. The reviewer identifies missing or inconsistent information.
4. If clarification is required, the profile is marked as requiring information.
5. The responsible agent is notified.
6. The agent coordinates with the owner or relevant party to obtain the missing information.
7. The agent updates the owner record.
8. The system records the update history.
9. Once the required information is available, the profile is marked as validated for the applicable operational purpose.

**Expected Outcome:** Owner information is maintained with a clear validation status and correction history.

### 7.4 Stage 4 – Owner and Property Relationship Management

1. An authorized user opens the relevant property record.
2. The user selects the owner or seller associated with the property.
3. The system retrieves the existing owner profile.
4. The user establishes the owner-property relationship.
5. The user identifies the relationship type, where applicable.
6. Where multiple owners exist, the user associates each relevant owner record.
7. Where an authorized representative is involved, the user records the representative relationship separately.
8. The system validates that the relationship information is sufficiently complete for the intended operational use.
9. The system saves the relationship.
10. The property and owner records become linked and accessible according to permissions.

**Expected Outcome:** Owner and property records are linked without unnecessarily duplicating owner information.

### 7.5 Stage 5 – Authorized Representative Management

1. The user identifies whether a person other than the owner is participating in property-related communication.
2. The user captures the representative's information.
3. The user records the nature of the relationship with the owner.
4. The user records available supporting information or authorization references, where applicable.
5. The system associates the representative with the relevant owner or property relationship.
6. The user records the scope of communication or operational involvement.
7. The information is made available to authorized users.
8. Any change in representation is updated in the relationship record.

**Expected Outcome:** Representatives are distinguishable from property owners, and their involvement is recorded without automatically treating them as legal owners.

### 7.6 Stage 6 – Owner Communication and Interaction Management

1. An agent or authorized user initiates communication with the owner.
2. The user records the relevant interaction against the owner profile.
3. The user records the communication date, method and purpose.
4. Relevant outcomes are captured.
5. If further action is required, a follow-up activity is created or associated with the owner.
6. The responsible user and expected due date are recorded.
7. The system makes the interaction history available to authorized users.
8. Where owner information or property availability changes, the relevant property record is updated through the property management process.

**Expected Outcome:** Owner interactions and follow-up requirements are traceable and available to relevant users.

### 7.7 Stage 7 – Owner Information Maintenance

1. The agent or authorized user receives updated owner information.
2. The user opens the existing owner profile.
3. The user updates the relevant fields.
4. The system validates the updated information.
5. The system records the user, timestamp and relevant changes.
6. If the change affects a property relationship or representative, the relevant association is reviewed.
7. The updated owner information becomes available to authorized users.

**Expected Outcome:** Owner information remains current and traceable.

### 7.8 Stage 8 – Owner Relationship Suspension and Archival

1. An authorized user identifies a reason to suspend or archive an owner relationship.
2. The user selects the appropriate reason.
3. The system checks for active property associations and pending operational activities.
4. If active associations exist, the system identifies the relevant records for review.
5. The responsible user evaluates the required action.
6. The authorized user confirms the suspension or archival decision.
7. The system updates the owner relationship or profile status as appropriate.
8. Historical owner information and activity records are retained according to applicable retention rules.

**Expected Outcome:** Owner records are managed through controlled lifecycle actions without unnecessarily losing historical information.

## 8. Proposed Owner Profile Information Structure

| Data ID | Attribute | Description | Mandatory / Conditional |
|---|---|---|---|
| TOS-D-001 | Owner ID | Unique system-generated owner identifier | Mandatory |
| TOS-D-002 | Owner Type | Individual or organization | Mandatory |
| TOS-D-003 | Owner Name | Full name or registered organization name | Mandatory |
| TOS-D-004 | Primary Contact Number | Primary contact number | Mandatory for operational contact |
| TOS-D-005 | Alternate Contact Number | Additional contact number | Optional |
| TOS-D-006 | Email Address | Owner email address | Conditional |
| TOS-D-007 | Communication Address | Address used for communication, where provided | Conditional |
| TOS-D-008 | Preferred Communication Method | Preferred communication channel | Optional |
| TOS-D-009 | Owner Source | Source through which the owner was identified | Mandatory |
| TOS-D-010 | Assigned Agent ID | Responsible agent reference | Conditional |
| TOS-D-011 | Owner Profile Status | Current profile lifecycle status | Mandatory |
| TOS-D-012 | Contact Verification Status | Status of contact information review | Mandatory |
| TOS-D-013 | Owner Remarks | Relevant operational remarks | Optional |
| TOS-D-014 | Created By | User who created the profile | System maintained |
| TOS-D-015 | Created Date | Profile creation timestamp | System maintained |
| TOS-D-016 | Last Updated By | User who last modified the profile | System maintained |
| TOS-D-017 | Last Updated Date | Last update timestamp | System maintained |
| TOS-D-018 | Interaction History | Owner-related communication and activity references | System maintained |
| TOS-D-019 | Supporting Information | References to supporting documents, where applicable | Conditional |
| TOS-D-020 | Archival Reason | Reason for archival | Conditional |

## 9. Owner and Property Relationship Model

Owner and property information must be maintained as separate but related records.

### 9.1 Relationship Principles

1. One owner may be associated with multiple properties.
2. One property may be associated with multiple owners.
3. An owner may have different relationship types across different properties.
4. An authorized representative must not automatically be classified as a property owner.
5. Each relationship should reference the relevant Owner ID and Property ID.
6. Relationship changes should be traceable.
7. Removing a relationship should not automatically delete either the owner or property record.
8. Ownership information captured in the platform should not be treated as independent legal verification.

### 9.2 Proposed Relationship Attributes

| Relationship ID | Attribute | Description |
|---|---|---|
| TOS-REL-001 | Owner-Property Relationship ID | Unique relationship identifier. |
| TOS-REL-002 | Owner ID | Reference to the owner profile. |
| TOS-REL-003 | Property ID | Reference to the property record. |
| TOS-REL-004 | Relationship Type | Owner, seller, co-owner or other applicable business relationship. |
| TOS-REL-005 | Primary Contact Indicator | Identifies the primary operational contact where applicable. |
| TOS-REL-006 | Relationship Start Date | Date the relationship became effective for operational records. |
| TOS-REL-007 | Relationship End Date | Date the relationship ended, where applicable. |
| TOS-REL-008 | Relationship Status | Active, inactive or pending review. |
| TOS-REL-009 | Representative Reference | Associated representative, where applicable. |
| TOS-REL-010 | Relationship Remarks | Relevant relationship notes. |

### 9.3 Illustrative Relationship Structure

```mermaid
flowchart TD
    A["Owner Profile A"] --> R1["Property Relationship 1"]
    A --> R2["Property Relationship 2"]
    B["Owner Profile B"] --> R3["Property Relationship 3"]
    C["Owner Profile C"] --> R4["Property Relationship 3"]

    R1 --> P1["Property 1"]
    R2 --> P2["Property 2"]
    R3 --> P3["Property 3"]
    R4 --> P3

    A --> AR["Authorized Representative"]
    AR --> R1
```

This model illustrates that owner-property relationships should be managed independently from the owner and property master records.

## 10. Proposed Owner Profile Status Model

| Status ID | Status | Description |
|---|---|---|
| TOS-STS-001 | Draft | Owner information is being captured. |
| TOS-STS-002 | Submitted | Owner profile has been submitted for review. |
| TOS-STS-003 | Validation Pending | Owner information is awaiting validation. |
| TOS-STS-004 | Information Required | Additional information is required. |
| TOS-STS-005 | Active | Owner profile is available for authorized operational use. |
| TOS-STS-006 | Pending Review | Owner information or relationship requires further review. |
| TOS-STS-007 | On Hold | Owner relationship or profile is temporarily suspended. |
| TOS-STS-008 | Inactive | Owner profile is no longer actively used for current operations. |
| TOS-STS-009 | Archived | Owner record is retained for historical reference. |

**Status governance:** Owner profile status and owner-property relationship status are separate concepts. Detailed transition permissions and rules will be established during requirements analysis.

## 11. Decision Gateway Register

| Gateway ID | Decision Point | Condition | Proposed Outcome |
|---|---|---|---|
| TOS-DEC-001 | Does an owner profile already exist? | Matching profile found | Retrieve and review existing profile. |
| TOS-DEC-002 | Is a potential duplicate identified? | Multiple possible matches | Route for duplicate review. |
| TOS-DEC-003 | Is mandatory information complete? | Required fields missing | Request additional information. |
| TOS-DEC-004 | Is owner information sufficiently validated? | Information accepted for operational use | Proceed with profile activation. |
| TOS-DEC-005 | Is the person an owner or representative? | Representative identified | Create or associate representative information separately. |
| TOS-DEC-006 | Is the property relationship information complete? | Required association information available | Establish owner-property relationship. |
| TOS-DEC-007 | Does the owner have active property associations? | Active relationships exist | Review related records before archival. |
| TOS-DEC-008 | Is the owner profile eligible for archival? | Applicable conditions satisfied | Archive the profile or relationship. |

## 12. Proposed Business Rules

| Rule ID | Business Rule |
|---|---|
| TOS-BR-001 | Every owner profile must have a unique system-generated Owner ID. |
| TOS-BR-002 | Owner profiles must be maintained independently from property records. |
| TOS-BR-003 | The system must support associating one owner with multiple properties. |
| TOS-BR-004 | The system must support associating multiple owners with a single property where applicable. |
| TOS-BR-005 | Potential duplicate owner records must be identified before creating a new profile. |
| TOS-BR-006 | Existing owner profiles should be reused where the identity match is sufficiently established. |
| TOS-BR-007 | Mandatory owner information must be completed before profile activation. |
| TOS-BR-008 | Owner contact information must follow configured validation rules. |
| TOS-BR-009 | An authorized representative must be recorded separately from the owner profile. |
| TOS-BR-010 | Representative information must not automatically establish legal ownership or authority. |
| TOS-BR-011 | Owner-property associations must reference valid owner and property records. |
| TOS-BR-012 | Changes to owner information must be traceable. |
| TOS-BR-013 | Owner communication preferences should be recorded where provided. |
| TOS-BR-014 | Owner interactions must be associated with the relevant owner profile. |
| TOS-BR-015 | Owner information must be accessible according to assigned user permissions. |
| TOS-BR-016 | Owner profile archival must not automatically delete associated property records. |
| TOS-BR-017 | Active property associations must be reviewed before an owner profile is archived. |
| TOS-BR-018 | The system must record the user and timestamp associated with important owner profile changes. |
| TOS-BR-019 | Changes to representative relationships must be recorded and traceable. |
| TOS-BR-020 | Owner information must be used only for authorized business purposes. |

## 13. Owner Interaction Management

### 13.1 Interaction Information

The system should support recording relevant owner interactions.

| Data ID | Attribute | Description |
|---|---|---|
| TOS-INT-001 | Interaction ID | Unique interaction identifier. |
| TOS-INT-002 | Owner ID | Related owner profile. |
| TOS-INT-003 | Property ID | Related property, where applicable. |
| TOS-INT-004 | Agent ID | Internal user responsible for the interaction. |
| TOS-INT-005 | Interaction Date | Date and time of interaction. |
| TOS-INT-006 | Interaction Channel | Phone, email, in-person meeting or other supported channel. |
| TOS-INT-007 | Interaction Purpose | Reason for communication. |
| TOS-INT-008 | Interaction Outcome | Result of the interaction. |
| TOS-INT-009 | Follow-up Required | Indicates whether further action is required. |
| TOS-INT-010 | Follow-up Reference | Reference to a related follow-up activity. |
| TOS-INT-011 | Interaction Remarks | Relevant notes. |

### 13.2 Interaction Management Principles

- Interactions should be linked to the relevant owner profile.
- Property-specific communication should reference the relevant property.
- Follow-up requirements should be linked to the Follow-up Management process.
- Access to interaction details should follow role-based permissions.
- Sensitive personal information should not be unnecessarily recorded in free-text remarks.

## 14. Exception Handling

| Exception ID | Scenario | Proposed Process Response |
|---|---|---|
| TOS-EX-001 | Incomplete owner information | Keep the profile in Information Required status. |
| TOS-EX-002 | Potential duplicate owner record | Route the record for duplicate review. |
| TOS-EX-003 | Conflicting owner contact information | Request clarification and record the correction history. |
| TOS-EX-004 | Owner cannot be contacted | Record the communication outcome and initiate appropriate follow-up. |
| TOS-EX-005 | Multiple owners identified | Create separate owner profiles and establish appropriate property relationships. |
| TOS-EX-006 | Representative identified without sufficient supporting information | Record the representative relationship as pending review where applicable. |
| TOS-EX-007 | Owner-property relationship cannot be established | Retain the profile and request clarification. |
| TOS-EX-008 | Owner information changes | Update the existing profile with change history. |
| TOS-EX-009 | Owner requests communication preference change | Update the communication preference. |
| TOS-EX-010 | Owner profile has active property associations | Review related property and operational records before archival. |
| TOS-EX-011 | Owner relationship is disputed | Flag the relationship for authorized review without making a legal determination. |
| TOS-EX-012 | Unauthorized user attempts profile modification | Prevent the action and record the security event. |
| TOS-EX-013 | Owner profile is no longer operationally active | Update the applicable relationship or profile status. |
| TOS-EX-014 | Representative relationship ends | Update the representative association and retain relevant history. |
| TOS-EX-015 | Owner record cannot be archived due to active dependencies | Prevent archival until the applicable operational conditions are resolved. |

## 15. System Functional Capabilities

| Capability ID | Functional Capability | Description |
|---|---|---|
| TOS-FC-001 | Owner Registration | Create and maintain owner profiles. |
| TOS-FC-002 | Unique Owner Reference | Generate unique Owner IDs. |
| TOS-FC-003 | Duplicate Owner Detection | Identify potential duplicate owner records. |
| TOS-FC-004 | Owner Profile Search | Retrieve owner records using supported search criteria. |
| TOS-FC-005 | Owner Information Validation | Validate mandatory fields and permitted values. |
| TOS-FC-006 | Owner-Property Association | Establish and maintain owner-property relationships. |
| TOS-FC-007 | Multiple Owner Association | Support multiple owners associated with a property. |
| TOS-FC-008 | Representative Management | Maintain authorized representative information and relationships. |
| TOS-FC-009 | Contact Preference Management | Record owner communication preferences. |
| TOS-FC-010 | Owner Interaction History | Maintain relevant owner communication records. |
| TOS-FC-011 | Owner Profile Maintenance | Update owner information with change history. |
| TOS-FC-012 | Owner Status Management | Manage owner profile lifecycle statuses. |
| TOS-FC-013 | Notification and Follow-up Integration | Support owner-related follow-up coordination. |
| TOS-FC-014 | Role-Based Access | Restrict owner information access based on permissions. |
| TOS-FC-015 | Owner Activity Reporting | Provide visibility into owner records and activities. |

## 16. Proposed Process Controls

| Control ID | Control Description | Control Type |
|---|---|---|
| TOS-CTRL-001 | Unique owner reference generation | Preventive |
| TOS-CTRL-002 | Duplicate owner identification | Preventive |
| TOS-CTRL-003 | Mandatory information validation | Preventive |
| TOS-CTRL-004 | Owner-property relationship validation | Preventive |
| TOS-CTRL-005 | Representative relationship classification | Preventive |
| TOS-CTRL-006 | Role-based access restrictions | Preventive |
| TOS-CTRL-007 | Owner information change history | Detective |
| TOS-CTRL-008 | Active relationship review before archival | Preventive |
| TOS-CTRL-009 | Contact preference maintenance | Preventive |
| TOS-CTRL-010 | Owner information completeness review | Detective |
| TOS-CTRL-011 | Authorized modification of owner records | Preventive |
| TOS-CTRL-012 | Interaction history traceability | Detective |

## 17. Performance Measurement and KPIs

| KPI ID | KPI | Measurement Formula |
|---|---|---|
| TOS-KPI-001 | Owner Profile Completeness Rate | Complete owner profiles / Total owner profiles assessed × 100 |
| TOS-KPI-002 | Owner Registration Processing Time | Average time between registration initiation and profile creation |
| TOS-KPI-003 | Duplicate Owner Identification Rate | Potential duplicate profiles identified / Total owner profiles submitted × 100 |
| TOS-KPI-004 | Owner Contact Information Completeness | Owner profiles with required contact information / Total owner profiles assessed × 100 |
| TOS-KPI-005 | Owner Information Update Time | Average time between receipt of updated information and record update |
| TOS-KPI-006 | Owner-Property Relationship Completeness | Property records with required owner association / Property records assessed × 100 |
| TOS-KPI-007 | Owner Interaction Recording Rate | Recorded owner interactions / Total interactions required to be recorded × 100 |
| TOS-KPI-008 | Owner Information Retrieval Time | Average time required to retrieve an owner profile |
| TOS-KPI-009 | Owner Profile Validation Rate | Owner profiles validated for operational use / Total profiles submitted for validation × 100 |
| TOS-KPI-010 | Owner Relationship Update Compliance | Required relationship updates completed / Total required relationship updates × 100 |

Baselines, targets, reporting frequency and accountable KPI owners must be established through business validation and reliable operational data.

## 18. AS-IS to To-Be Improvement Assessment

| AS-IS Improvement Area | Proposed To-Be Design Response | Expected Benefit |
|---|---|---|
| Owner information may be maintained across different records or channels. | Centralized owner profile in PropConnect. | Improved information accessibility. |
| Duplicate owner records may be created. | Duplicate identification and existing profile reuse. | Reduced duplication. |
| Owner and property information may not be consistently linked. | Structured owner-property relationship management. | Better relationship traceability. |
| Multiple owners may be difficult to represent consistently. | Support for multiple owner associations. | More flexible information modelling. |
| Representatives may be confused with owners. | Separate representative records and relationship types. | Improved information clarity. |
| Owner contact information may become outdated. | Standardized profile maintenance and update history. | Improved information quality. |
| Owner communication may not be consistently recorded. | Centralized interaction history. | Better operational continuity. |
| Owner profile archival may affect related records. | Controlled lifecycle management and dependency checks. | Reduced operational disruption. |

## 19. Dependencies and Process Handoffs

### 19.1 Upstream Dependencies

| Dependency ID | Dependency | Related Process |
|---|---|---|
| TOS-DEP-001 | User must have appropriate permissions to create or maintain owner profiles. | PG-013 – User and Access Administration |
| TOS-DEP-002 | Agent information must be available for owner relationship assignment. | PG-006 – Agent Assignment and Coordination |
| TOS-DEP-003 | Owner information may originate from property onboarding activities. | PG-001 – Property Acquisition and Management |

### 19.2 Downstream Handoffs

| Handoff ID | From | To | Information Transferred |
|---|---|---|---|
| TOS-HO-001 | PG-002 | PG-001 | Owner profile and owner-property relationship information. |
| TOS-HO-002 | PG-002 | PG-006 | Owner-related operational responsibility and agent association. |
| TOS-HO-003 | PG-002 | PG-007 | Owner communication and follow-up requirements. |
| TOS-HO-004 | PG-002 | PG-010 | Owner information required for negotiation coordination. |
| TOS-HO-005 | PG-002 | PG-011 | Relevant owner and representative information for transaction coordination. |
| TOS-HO-006 | PG-002 | PG-012 | Owner record and relationship information for reporting. |

## 20. Traceability

### 20.1 Business Objective Traceability

| Business Objective | To-Be Design Contribution |
|---|---|
| OBJ-001 – Centralize Property Information | Establishes reusable owner information and property relationships. |
| OBJ-002 – Improve Customer Information Management | Supports consistent management of related business participants and their information. |
| OBJ-005 – Improve Agent Coordination | Enables assignment and visibility of owner-related responsibilities. |
| OBJ-007 – Improve Negotiation and Transaction Tracking | Provides relevant owner and representative information to downstream processes. |
| OBJ-008 – Improve Management Reporting | Provides structured owner and relationship information for reporting. |
| OBJ-009 – Reduce Manual Operational Effort | Reduces repeated owner information capture and manual record reconciliation. |

### 20.2 Related Process Documents

| Reference | Related Document |
|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment |
| PC-PA-013 | AS-IS Property Owner and Seller Management Process Analysis |
| PC-PA-014 | AS-IS Property Owner and Seller Management BPMN Process Diagram |
| PC-PA-029 | To-Be Business Process Framework and Future-State Design Principles |
| PC-PA-030 | To-Be Property Acquisition and Management Process Design |

## 21. Implementation Considerations

The following considerations should guide subsequent solution and requirements design:

1. Owner and property information should be stored as separate business entities.
2. Owner profiles should support multiple property associations.
3. Property records should support multiple owner associations where applicable.
4. Authorized representatives should be distinguishable from owners.
5. Duplicate identification should use configurable matching attributes.
6. Contact information should follow consistent validation rules.
7. Owner interactions should be linked to the relevant profile and property where appropriate.
8. Important profile and relationship changes should be traceable.
9. Owner information should be protected through role-based access.
10. Owner archival should preserve relevant historical relationships and activities.
11. The system should support searching owner profiles using suitable identification and contact attributes.
12. Data retention and privacy requirements should be incorporated into detailed requirements.

## 22. Open Design Decisions and Validation Questions

| Question ID | Design Question | Impact Area |
|---|---|---|
| TOS-OQ-001 | What owner information is mandatory during initial registration? | Data design |
| TOS-OQ-002 | Which fields must be validated before owner profile activation? | Validation |
| TOS-OQ-003 | What attributes should be used for duplicate owner identification? | Duplicate detection |
| TOS-OQ-004 | How should individual and organizational owners be represented? | Data model |
| TOS-OQ-005 | How should multiple owners associated with one property be represented? | Relationship management |
| TOS-OQ-006 | What information is required to record an authorized representative? | Representation management |
| TOS-OQ-007 | Who may create, update and deactivate owner profiles? | Access control |
| TOS-OQ-008 | Which communication preferences should be supported? | Communication management |
| TOS-OQ-009 | Should owner interactions be recorded automatically or manually? | Workflow |
| TOS-OQ-010 | What is the process for handling disputed or conflicting owner information? | Governance |
| TOS-OQ-011 | What conditions should trigger owner profile suspension or archival? | Lifecycle management |
| TOS-OQ-012 | What retention rules apply to inactive owner profiles and interaction history? | Data governance |
| TOS-OQ-013 | Can one representative be associated with multiple owners or properties? | Relationship management |
| TOS-OQ-014 | What owner information should be visible to different internal roles? | Security |

## 23. Assumptions and Constraints

### 23.1 Assumptions

| Assumption ID | Assumption |
|---|---|
| TOS-ASM-001 | Owner information will be maintained centrally in PropConnect. |
| TOS-ASM-002 | Owner and property records will be maintained separately and linked through relationships. |
| TOS-ASM-003 | One owner may be associated with multiple properties. |
| TOS-ASM-004 | Multiple owners may be associated with a property where applicable. |
| TOS-ASM-005 | Authorized representatives may participate in owner-related activities. |
| TOS-ASM-006 | Internal users will maintain owner information according to assigned permissions. |
| TOS-ASM-007 | Owner interactions may require follow-up activities. |
| TOS-ASM-008 | Owner profile and relationship lifecycle statuses will be supported by the platform. |

### 23.2 Constraints

| Constraint ID | Constraint |
|---|---|
| TOS-CON-001 | The platform does not independently establish or certify legal ownership. |
| TOS-CON-002 | Owner information quality depends on the information received from relevant parties. |
| TOS-CON-003 | Final authorization requirements for representatives require business confirmation. |
| TOS-CON-004 | Data retention and privacy requirements require confirmation. |
| TOS-CON-005 | External identity verification integrations are not included in the initial process design. |

## 24. Entry and Exit Criteria

### Entry Criteria

- An owner, seller or relevant representative has been identified.
- Initial owner information is available.
- An authorized internal user can initiate owner registration.
- The user has appropriate access permissions.

### Exit Criteria

The process reaches an appropriate controlled outcome when:

- A new owner profile has been registered.
- An existing owner profile has been retrieved and updated.
- Owner information has been validated for the applicable operational purpose.
- Owner-property relationships have been established.
- Representative relationships have been recorded where applicable.
- An owner profile or relationship has been placed on hold, made inactive or archived through an authorized process.

## 25. Expected Business Benefits

The proposed future-state process is expected to provide:

- A centralized owner and seller information repository.
- Reduced duplicate owner profile creation.
- Clear separation between owner and property information.
- Improved support for multiple owner-property relationships.
- Better distinction between owners and authorized representatives.
- Improved contact information quality.
- Better visibility of owner interactions and follow-up activities.
- Improved continuity when agents or responsibilities change.
- More reliable owner information for negotiation and transaction coordination.
- Better operational reporting and traceability.

## 26. Review and Validation

| Review Area | Review Responsibility | Status |
|---|---|---|
| Owner registration process | Business Owner / Sales Manager | Pending |
| Owner information requirements | Operations Coordinator / Real Estate Agent | Pending |
| Owner-property relationship model | Business and Solution Teams | Pending |
| Representative management | Business Owner / Relevant Process Owner | Pending |
| Owner communication management | Sales Manager / Real Estate Agent | Pending |
| Access and data protection | System Administrator / Technical Team | Pending |
| KPI definitions | Business Owner / Management | Pending |

## 27. Conclusion

The proposed To-Be Property Owner and Seller Management process establishes a structured approach to owner information registration, validation, relationship management and ongoing maintenance.

By maintaining owner profiles separately from property records, supporting multiple owner-property associations and distinguishing authorized representatives from owners, PropConnect will provide a more flexible and traceable information management capability.

The process will support property onboarding and downstream activities while improving information consistency, operational coordination and data reuse.

This design will serve as the foundation for detailed functional requirements, business rules, user stories, acceptance criteria and the future-state process diagram for PG-002.

**Document Status:** Draft – For Analysis and Validation  
**Prepared By:** Rushikesh Gaikwad – Business Analyst  
**Approval Status:** Pending Approval
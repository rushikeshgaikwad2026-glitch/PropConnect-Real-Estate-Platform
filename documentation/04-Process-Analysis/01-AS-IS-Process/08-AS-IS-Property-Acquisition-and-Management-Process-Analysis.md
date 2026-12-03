# AS-IS Property Acquisition and Management – Process Analysis

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | AS-IS Property Acquisition and Management Process Analysis |
| Document ID | PC-PA-015 |
| Version | 1.0 |
| Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Process Group | PG-001 – Property Acquisition and Management |
| Process IDs | PR-001 to PR-004 |
| Reference Framework | PC-PA-001 |
| Related SIPOC | SIPOC-001 |
| Related Owner Process | PC-PA-013 |
| Classification | Simulated Portfolio Case Study |

---

## 1. Purpose

The purpose of this document is to analyze the proposed AS-IS Property Acquisition and Management process for the PropConnect simulated business scenario.

Property acquisition and management represents a foundational operational capability for a residential real estate consultancy. The consultancy needs to identify properties offered by owners, capture property details, assess their suitability for its business activities, maintain listing information, and monitor property availability.

The process also establishes the relationship between property records, owner records, transaction instructions, supporting information, and downstream operational activities.

This analysis examines the process activities, participants, inputs, outputs, decision points, business rules, information requirements, exceptions, controls, dependencies, potential performance measures, and validation considerations.

**Evidence classification:** This document describes a hypothetical AS-IS reference model developed for a simulated portfolio project. It does not represent verified operational practices of Vaishnavi Realty.

## 2. Business Context

For the purpose of this case study, Vaishnavi Realty is considered a residential real estate consultancy operating in Kharadi, Pune, and potentially nearby locations.

The business scenario assumes that the consultancy facilitates residential property sales and rentals by connecting property owners with prospective buyers and tenants.

The property acquisition and management process is expected to support the following business activities:

- Identify properties offered by owners or representatives.
- Register property information.
- Associate properties with relevant owners.
- Capture location, configuration, and property characteristics.
- Record sale or rental availability.
- Capture pricing expectations.
- Track supporting information and review status.
- Assess property suitability for consultancy activities.
- Maintain property listing information.
- Update property availability and status.
- Withdraw or deactivate property listings when instructed or no longer suitable.
- Make property information available to authorized downstream users.

These activities are proposed for analytical purposes and require validation against actual stakeholder practices.

## 3. Process Identification

| Attribute | Details |
|---|---|
| Process Group ID | PG-001 |
| Process Group Name | Property Acquisition and Management |
| Process ID PR-001 | Property Identification and Acquisition |
| Process ID PR-002 | Property Information Collection and Registration |
| Process ID PR-003 | Property Assessment and Listing Preparation |
| Process ID PR-004 | Property Availability and Listing Maintenance |
| Process Owner (Proposed) | Sales Manager |
| Operational Participants | Real Estate Agent, Operations Coordinator, Property Owner / Seller |
| Process Type | Core Operational |
| Priority | Critical |
| Process Classification | Proposed AS-IS reference model |

### 3.1 Process Objectives

The proposed process is intended to:

1. Establish a structured approach to identifying potential properties.
2. Maintain accurate property information.
3. Associate properties with the correct owners or representatives.
4. Capture property characteristics and transaction preferences.
5. Record supporting information and assessment status.
6. Maintain property listing readiness and availability.
7. Reduce incomplete or inconsistent property records.
8. Support downstream property search and matching activities.
9. Maintain traceability of property status changes.
10. Provide reliable property information for agents and management.

## 4. Process Scope and Boundaries

### 4.1 In Scope

- Property identification through owners, sellers, or representatives.
- Initial property information collection.
- Property record creation and retrieval.
- Duplicate property assessment.
- Property-owner association.
- Property location and configuration capture.
- Property characteristics and amenities capture.
- Sale and rental information capture.
- Expected selling price and rental amount capture.
- Supporting information receipt and status tracking.
- Preliminary property suitability assessment.
- Listing preparation and operational readiness.
- Property availability management.
- Property instruction updates.
- Property status changes.
- Property withdrawal, deactivation, and archival.
- Internal property information retrieval.

### 4.2 Out of Scope

- Legal title certification.
- Professional property valuation.
- Physical inspection by licensed or certified professionals.
- Construction and renovation management.
- Property maintenance and facility management.
- Rent collection and payment processing.
- Buyer and tenant qualification.
- Property matching algorithms.
- Site visit execution.
- Negotiation and transaction completion.
- Legal agreement drafting or execution.
- External marketplace publication unless separately approved.

### 4.3 Process Triggers

| Trigger ID | Trigger | Description |
|---|---|---|
| PRP-TRG-001 | Owner offers a property | Owner expresses interest in selling or renting a property. |
| PRP-TRG-002 | Agent identifies a potential property | Agent identifies a property that may be suitable for consultancy activities. |
| PRP-TRG-003 | Existing owner offers an additional property | An existing owner provides details of another property. |
| PRP-TRG-004 | Property information is updated | New or revised property details are received. |
| PRP-TRG-005 | Property listing review is required | Existing listing requires a status or information review. |
| PRP-TRG-006 | Property availability changes | Property is sold, rented, unavailable, withdrawn, or otherwise changes status. |
| PRP-TRG-007 | Owner withdraws property instruction | Owner requests removal or suspension of the property from active consultancy activities. |

### 4.4 Process End Conditions

The process may reach one of the following outcomes:

- Property is registered and available for further assessment.
- Property information is complete enough for listing preparation.
- Property is assessed and marked ready for internal operational use.
- Property remains pending due to incomplete information.
- Property is rejected or placed on hold.
- Property availability is updated.
- Property is withdrawn or deactivated.
- Property information is made available to downstream processes.

## 5. Stakeholder and Role Analysis

| Stakeholder ID | Role | Responsibility |
|---|---|---|
| STK-001 | Business Owner / Sponsor | Provides business direction and oversight. |
| STK-002 | Sales Manager | Oversees property acquisition and listing decisions. |
| STK-003 | Real Estate Agent | Identifies properties and collects property information. |
| STK-004 | Operations Coordinator | Supports property registration and information maintenance. |
| STK-010 | Property Owner / Seller | Provides property details, expectations, and relevant instructions. |
| STK-011 | Buyer | Consumes property information through downstream activities. |
| STK-012 | Tenant | Consumes rental property information through downstream activities. |
| STK-005 | Business Analyst | Analyzes the process and documents requirements; not an operational process participant. |

The roles above are proposed for the simulated scenario and do not confirm actual staffing or reporting relationships.

## 6. Process Inputs and Outputs

### 6.1 Inputs

| Input ID | Input | Source |
|---|---|---|
| PRP-IN-001 | Owner reference | Owner and Seller Management |
| PRP-IN-002 | Owner contact information | Owner and Seller Management |
| PRP-IN-003 | Property address and location | Property Owner / Seller |
| PRP-IN-004 | Property type | Property Owner / Seller |
| PRP-IN-005 | Property configuration | Property Owner / Seller |
| PRP-IN-006 | Property size information | Property Owner / Seller |
| PRP-IN-007 | Property condition and features | Property Owner / Seller |
| PRP-IN-008 | Expected selling price | Property Owner / Seller |
| PRP-IN-009 | Expected rental amount | Property Owner / Seller |
| PRP-IN-010 | Transaction preference | Property Owner / Seller |
| PRP-IN-011 | Property availability | Property Owner / Seller |
| PRP-IN-012 | Supporting information or documents | Property Owner / Seller |
| PRP-IN-013 | Owner instructions | Owner and Seller Management |
| PRP-IN-014 | Existing property records | Internal business records |
| PRP-IN-015 | Previous property activity history | Internal business records |

### 6.2 Outputs

| Output ID | Output | Receiving Process / Stakeholder |
|---|---|---|
| PRP-OUT-001 | Unique property record | Internal business records |
| PRP-OUT-002 | Property-owner relationship | Owner and Seller Management |
| PRP-OUT-003 | Property profile | Property Search and Matching |
| PRP-OUT-004 | Property configuration and features | Property Search and Matching |
| PRP-OUT-005 | Transaction and pricing information | Property Search and Matching |
| PRP-OUT-006 | Supporting information status | Sales Manager / Operations Coordinator |
| PRP-OUT-007 | Property assessment outcome | Property Acquisition and Management |
| PRP-OUT-008 | Listing readiness status | Internal business records |
| PRP-OUT-009 | Property availability status | Property Search and Matching |
| PRP-OUT-010 | Property status history | Management Reporting |
| PRP-OUT-011 | Property withdrawal or deactivation information | Downstream operational processes |

## 7. Detailed AS-IS Process Workflow

### 7.1 Stage 1 – Property Identification

1. A property is identified through an owner, seller, representative, or agent.
2. The source of the property information is identified.
3. The agent establishes initial contact with the property owner or representative.
4. The agent captures basic property details.
5. The intended transaction type is identified as sale, rental, or both.
6. The agent determines whether sufficient information exists to initiate property registration.
7. If information is insufficient, clarification is requested.

**Expected outcome:** A potential property is identified for registration and further assessment.

### 7.2 Stage 2 – Property Record Search and Registration

1. The agent or operations representative searches existing property records.
2. Available information is compared with potential matching records.
3. The representative assesses whether the property already exists.
4. If a matching record is identified, the existing record is retrieved.
5. If no suitable record exists, a new property record is created.
6. A unique property reference is assigned.
7. The property is associated with the relevant owner or representative.
8. Initial property details are captured.
9. The record is assigned a proposed status.

**Decision:** Does the property already exist in the business records?

- Yes: Retrieve the existing property record and assess whether it should be updated.
- No: Create a new property record.

**Expected outcome:** A unique property record is available for further processing.

### 7.3 Stage 3 – Property Information Collection

1. Property location details are collected.
2. Property type is identified.
3. Configuration details are captured, such as bedroom count and property layout.
4. Area or size information is recorded where available.
5. Property features and amenities are captured.
6. Property condition information is collected.
7. Expected selling price or rental amount is recorded.
8. Availability and preferred transaction timelines are captured.
9. Owner instructions and conditions are associated with the property.
10. Supporting information is requested where applicable.
11. The representative reviews the information for completeness.
12. Missing or conflicting details are referred for clarification.

**Expected outcome:** A structured property profile is available for assessment.

### 7.4 Stage 4 – Property Assessment and Listing Preparation

1. The property record is reviewed against the consultancy's proposed service criteria.
2. Property information completeness is assessed.
3. Owner-property relationship information is reviewed.
4. Supporting information status is considered.
5. Transaction instructions are reviewed.
6. Any apparent data inconsistencies are identified.
7. The property is assessed for operational suitability.
8. The Sales Manager or designated role reviews matters requiring a decision.
9. The assessment outcome is recorded.

Possible outcomes include:

- Suitable for further listing preparation.
- Pending additional information.
- Under review.
- On hold.
- Not suitable for current consultancy activities.

**Important distinction:** This proposed operational assessment does not constitute legal due diligence, certified valuation, or professional property inspection.

### 7.5 Stage 5 – Listing Preparation and Operational Readiness

1. The property information is organized into a consistent profile.
2. Available property photographs or other descriptive materials are associated with the record where applicable.
3. Property location and configuration details are reviewed.
4. Sale or rental pricing information is checked for completeness.
5. Property availability is confirmed with the owner where required.
6. Outstanding information is identified.
7. Listing readiness is assessed.
8. The appropriate operational status is recorded.
9. The property information is made available to authorized internal users when permitted by business rules.

**Expected outcome:** A property record is prepared for the next operational activities.

### 7.6 Stage 6 – Property Availability and Listing Maintenance

1. The existing property record is retrieved when a change is reported.
2. The owner or agent communicates a change in property availability.
3. The change is identified, such as:
   - Available.
   - Temporarily unavailable.
   - Under negotiation.
   - Sold.
   - Rented.
   - Withdrawn.
   - On hold.
4. The representative reviews the information.
5. The property status is updated.
6. Relevant changes to pricing, instructions, or availability are recorded.
7. Previous information is retained where an appropriate history mechanism exists.
8. Relevant downstream users are informed of material changes.

### 7.7 Stage 7 – Property Withdrawal and Deactivation

1. The owner requests withdrawal or the property becomes unsuitable for continued activity.
2. The reason is identified.
3. The representative confirms the applicable instruction or business decision.
4. The property listing or availability status is updated.
5. Related active activities are reviewed.
6. Relevant agents and operational participants are informed.
7. The property record is retained for historical reference where required.
8. The record is archived or marked inactive according to applicable policies.

**Expected outcome:** The property is no longer treated as actively available when the relevant withdrawal or deactivation conditions have been met.

## 8. Proposed Property Status Model

The following statuses are proposed for analytical consistency. They are not confirmed existing system statuses.

| Status ID | Status | Description |
|---|---|---|
| PRP-STS-001 | Identified | Potential property has been identified. |
| PRP-STS-002 | Registration Pending | Property registration has started but is incomplete. |
| PRP-STS-003 | Information Incomplete | Required property details are outstanding. |
| PRP-STS-004 | Under Assessment | Property is being assessed. |
| PRP-STS-005 | Pending Information | Additional information is required. |
| PRP-STS-006 | On Hold | Property activity is temporarily paused. |
| PRP-STS-007 | Listing Ready | Property information is prepared for authorized operational use. |
| PRP-STS-008 | Available | Property is currently available according to recorded instructions. |
| PRP-STS-009 | Under Negotiation | An active negotiation is associated with the property. |
| PRP-STS-010 | Temporarily Unavailable | Property is not currently available for further matching. |
| PRP-STS-011 | Sold | Property sale has been recorded as completed. |
| PRP-STS-012 | Rented | Property rental has been recorded as completed. |
| PRP-STS-013 | Withdrawn | Owner has withdrawn the property instruction. |
| PRP-STS-014 | Rejected | Property has been assessed as unsuitable for current consultancy activity. |
| PRP-STS-015 | Archived | Property is retained for historical reference. |

### 8.1 Status Management Considerations

- Listing readiness and availability are related but distinct concepts.
- A property may be operationally ready but temporarily unavailable.
- Sale and rental availability should be distinguishable.
- A property may have multiple transaction instructions, subject to owner authorization and business rules.
- Property status changes should be traceable.
- A property withdrawal should not automatically delete the property record.
- A completed transaction should be reflected through the relevant transaction process and not inferred merely from a status update.

## 9. Decision Points and Business Rules

### 9.1 Decision Gateway Register

| Gateway ID | Decision | Possible Outcomes |
|---|---|---|
| PRP-DEC-001 | Is sufficient initial information available? | Continue registration / Request clarification |
| PRP-DEC-002 | Does an existing property record exist? | Retrieve existing record / Create new record |
| PRP-DEC-003 | Is the property-owner relationship recorded? | Continue / Request clarification |
| PRP-DEC-004 | Is property information complete? | Continue assessment / Retain pending information |
| PRP-DEC-005 | Is supporting information required? | Request information / Continue without additional request |
| PRP-DEC-006 | Is the property suitable for current consultancy activity? | Continue listing preparation / Hold or reject |
| PRP-DEC-007 | Is listing information ready for operational use? | Record listing readiness / Retain pending |
| PRP-DEC-008 | Is the property currently available? | Maintain available status / Record unavailable status |
| PRP-DEC-009 | Has a material property instruction changed? | Update relevant information / Retain existing instruction |
| PRP-DEC-010 | Has the property been withdrawn? | Record withdrawal / Continue active instruction |
| PRP-DEC-011 | Has the transaction been completed? | Record outcome through transaction process / Continue operational handling |

### 9.2 Proposed Business Rules

| Rule ID | Business Rule | Rationale |
|---|---|---|
| PRP-BR-001 | Each property should have a unique internal property reference. | Supports identification and traceability. |
| PRP-BR-002 | Potential duplicate property records should be assessed before creating a new record. | Reduces duplicate property information. |
| PRP-BR-003 | A property record should be associated with at least one relevant owner or authorized representative. | Establishes property relationship. |
| PRP-BR-004 | Property location should be captured at an appropriate level of detail. | Supports property identification and search. |
| PRP-BR-005 | Property type and configuration should be recorded using consistent classifications. | Supports consistent information. |
| PRP-BR-006 | Sale and rental instructions should be distinguishable. | Supports correct transaction handling. |
| PRP-BR-007 | Price expectations should be associated with the relevant transaction type. | Prevents pricing ambiguity. |
| PRP-BR-008 | Property information completeness should be assessed before listing readiness is recorded. | Improves information quality. |
| PRP-BR-009 | Supporting information receipt should be distinguishable from its review outcome. | Prevents false verification assumptions. |
| PRP-BR-010 | Property assessment should be recorded with an identifiable outcome. | Supports operational accountability. |
| PRP-BR-011 | Listing readiness should not automatically imply current availability. | Maintains status accuracy. |
| PRP-BR-012 | Property availability should be updated when a material change is reported and confirmed according to applicable controls. | Reduces outdated availability. |
| PRP-BR-013 | Material property information changes should be traceable. | Maintains historical accuracy. |
| PRP-BR-014 | A withdrawn property should not be deleted where historical retention is required. | Preserves operational history. |
| PRP-BR-015 | Sold and rented outcomes should be recorded through the appropriate transaction process. | Maintains transaction traceability. |
| PRP-BR-016 | Property information should be accessible only to authorized users. | Supports information security. |
| PRP-BR-017 | A property with unresolved critical information should not be represented as fully ready without an approved exception. | Reduces incorrect listing information. |
| PRP-BR-018 | Owner instructions should be associated with the relevant property and effective period. | Supports instruction accuracy. |

## 10. Data and Information Requirements

### 10.1 Property Identification Data

| Data ID | Attribute | Description | Mandatory Status |
|---|---|---|---|
| PRP-D-001 | Property ID | Unique internal property reference | Proposed mandatory |
| PRP-D-002 | Property Title | Short descriptive property label | Proposed mandatory |
| PRP-D-003 | Owner ID | Associated owner reference | Proposed mandatory |
| PRP-D-004 | Property Source | How the property was identified | Proposed |
| PRP-D-005 | Property Type | Apartment, villa, independent house, etc. | Proposed mandatory |
| PRP-D-006 | Transaction Type | Sale, rental, or both | Proposed mandatory |
| PRP-D-007 | Property Status | Current operational status | Proposed mandatory |
| PRP-D-008 | Created Date | Record creation timestamp | Proposed mandatory |
| PRP-D-009 | Created By | User who created the record | Proposed mandatory |
| PRP-D-010 | Last Updated Date | Latest modification timestamp | Proposed mandatory |

### 10.2 Property Location Data

| Data ID | Attribute | Description |
|---|---|---|
| PRP-D-011 | Building / Project Name | Name of residential development, where applicable |
| PRP-D-012 | Unit / Flat Number | Unit reference, where appropriate |
| PRP-D-013 | Street / Road | Street or road information |
| PRP-D-014 | Locality | Neighborhood or locality |
| PRP-D-015 | City | City |
| PRP-D-016 | State | State |
| PRP-D-017 | Postal Code | Postal code |
| PRP-D-018 | Landmark | Relevant nearby landmark |
| PRP-D-019 | Location Coordinates | Geographic coordinates, if available and required |

### 10.3 Property Configuration and Characteristics

| Data ID | Attribute | Description |
|---|---|---|
| PRP-D-020 | Bedroom Count | Number of bedrooms |
| PRP-D-021 | Bathroom Count | Number of bathrooms |
| PRP-D-022 | Balcony Count | Number of balconies |
| PRP-D-023 | Carpet Area | Carpet area measurement |
| PRP-D-024 | Built-up Area | Built-up area measurement |
| PRP-D-025 | Area Unit | Square feet, square metres, etc. |
| PRP-D-026 | Floor Number | Property floor |
| PRP-D-027 | Total Floors | Total building floors |
| PRP-D-028 | Furnishing Status | Furnished, semi-furnished, or unfurnished |
| PRP-D-029 | Parking Availability | Parking details |
| PRP-D-030 | Property Age | Approximate property age |
| PRP-D-031 | Property Condition | Owner-provided condition information |
| PRP-D-032 | Amenities | Available amenities |
| PRP-D-033 | Property Description | Descriptive information |
| PRP-D-034 | Property Images | Associated property photographs |

### 10.4 Transaction and Pricing Information

| Data ID | Attribute | Description |
|---|---|---|
| PRP-D-035 | Expected Selling Price | Owner's expected sale amount |
| PRP-D-036 | Expected Rental Amount | Owner's expected rental amount |
| PRP-D-037 | Security Deposit Expectation | Expected rental deposit, where applicable |
| PRP-D-038 | Price Negotiability | Owner's stated negotiation preference |
| PRP-D-039 | Available From Date | Date property is expected to become available |
| PRP-D-040 | Preferred Transaction Timeline | Owner's preferred timeline |
| PRP-D-041 | Transaction Instruction Status | Current status of transaction instructions |
| PRP-D-042 | Availability Confirmation Date | Date availability was last confirmed |

### 10.5 Supporting Information and Assessment Data

| Data ID | Attribute | Description |
|---|---|---|
| PRP-D-043 | Supporting Information Reference | Reference to relevant information or document |
| PRP-D-044 | Information Type | Type of supporting information |
| PRP-D-045 | Receipt Status | Whether information has been received |
| PRP-D-046 | Review Status | Whether information has been reviewed |
| PRP-D-047 | Review Outcome | Recorded outcome of applicable review |
| PRP-D-048 | Assessed By | Person responsible for assessment |
| PRP-D-049 | Assessment Date | Date of assessment |
| PRP-D-050 | Assessment Notes | Relevant observations |
| PRP-D-051 | Listing Readiness Status | Current readiness status |
| PRP-D-052 | Hold or Rejection Reason | Reason for hold or rejection |

### 10.6 Property Status History Data

| Data ID | Attribute | Description |
|---|---|---|
| PRP-D-053 | Status History ID | Unique status history reference |
| PRP-D-054 | Property ID | Associated property |
| PRP-D-055 | Previous Status | Status before the change |
| PRP-D-056 | New Status | Updated status |
| PRP-D-057 | Change Date | Date of status change |
| PRP-D-058 | Changed By | User responsible for the change |
| PRP-D-059 | Change Reason | Reason for the status change |
| PRP-D-060 | Effective Date | Date from which the change applies |

### 10.7 Data Quality Considerations

- Property records should have unique internal references.
- Property-owner relationships should be explicitly maintained.
- Location information should be sufficiently detailed for identification and matching.
- Area values should include their measurement units.
- Sale and rental prices should be stored separately.
- Owner-provided information should be distinguishable from independently verified information.
- Supporting information receipt should not be treated as legal verification.
- Property status and listing readiness should be maintained as separate concepts.
- Property availability changes should be traceable.
- Historical records should be retained according to approved business and retention policies.

## 11. Exception and Scenario Analysis

| Exception ID | Scenario | Potential Business Impact | Proposed Handling |
|---|---|---|---|
| PRP-EX-001 | Initial property information is incomplete. | Delayed registration. | Request missing details and retain pending status. |
| PRP-EX-002 | Potential duplicate property is identified. | Duplicate property records. | Review existing records before creating another. |
| PRP-EX-003 | Property-owner relationship is unclear. | Incorrect ownership association. | Request clarification and supporting information. |
| PRP-EX-004 | Property details conflict with existing records. | Inconsistent information. | Review and resolve discrepancies. |
| PRP-EX-005 | Property area information is unavailable. | Incomplete property profile. | Record missing information and request clarification. |
| PRP-EX-006 | Owner's price expectations change. | Outdated pricing information. | Update the relevant instruction and retain history. |
| PRP-EX-007 | Supporting information is outstanding. | Delayed assessment. | Track outstanding information and initiate follow-up. |
| PRP-EX-008 | Property assessment identifies concerns. | Property cannot proceed as expected. | Place on hold or escalate for review. |
| PRP-EX-009 | Property is not suitable for current consultancy activity. | Wasted operational effort. | Record the assessment outcome and reason. |
| PRP-EX-010 | Property availability changes unexpectedly. | Incorrect matching or customer communication. | Confirm and update availability promptly. |
| PRP-EX-011 | Property is already under negotiation. | Conflicting operational activity. | Review existing activity before further allocation. |
| PRP-EX-012 | Owner withdraws the property. | Continued promotion of unavailable property. | Record withdrawal and notify downstream processes. |
| PRP-EX-013 | Property is sold or rented through another channel. | Outdated availability. | Update the property status based on confirmed information. |
| PRP-EX-014 | Property has multiple transaction instructions. | Ambiguous listing information. | Maintain distinct instructions and availability. |
| PRP-EX-015 | Property information is not updated after a material change. | Inaccurate property profile. | Review update responsibility and correct the record. |
| PRP-EX-016 | Property is archived while active activities remain. | Loss of operational visibility. | Review related activities before archival. |

## 12. Process Controls and Governance

The following controls are proposed for evaluation during stakeholder validation.

| Control ID | Control | Purpose | Proposed Responsibility |
|---|---|---|---|
| PRP-CTRL-001 | Duplicate property assessment | Reduce duplicate records. | Operations Coordinator |
| PRP-CTRL-002 | Owner-property relationship review | Maintain correct ownership association. | Agent |
| PRP-CTRL-003 | Property information completeness review | Improve record quality. | Operations Coordinator |
| PRP-CTRL-004 | Property classification standardization | Support consistent property categorization. | Sales Manager |
| PRP-CTRL-005 | Supporting information status tracking | Improve visibility of outstanding information. | Operations Coordinator |
| PRP-CTRL-006 | Property assessment outcome recording | Improve accountability. | Sales Manager |
| PRP-CTRL-007 | Listing readiness review | Reduce incomplete operational listings. | Sales Manager |
| PRP-CTRL-008 | Availability confirmation | Reduce outdated availability information. | Agent |
| PRP-CTRL-009 | Property instruction change history | Maintain traceability. | Authorized User |
| PRP-CTRL-010 | Property withdrawal notification | Inform downstream participants. | Agent / Operations Coordinator |
| PRP-CTRL-011 | Role-based property information access | Protect business information. | System Administrator |
| PRP-CTRL-012 | Property status history maintenance | Support reporting and auditability. | System / Authorized User |
| PRP-CTRL-013 | Related activity review before archival | Prevent premature archival. | Sales Manager |

## 13. Potential Process Observations

The following are analytical hypotheses, not confirmed findings.

| Observation ID | Potential Observation | Possible Impact | Validation Required |
|---|---|---|---|
| PRP-OBS-001 | Property information may be collected through different channels and formats. | Inconsistent records. | Yes |
| PRP-OBS-002 | Duplicate property records may be created. | Fragmented property information. | Yes |
| PRP-OBS-003 | Owner and property information may be maintained separately. | Weak relationship visibility. | Yes |
| PRP-OBS-004 | Property details may be incomplete at the time of registration. | Delayed listing preparation. | Yes |
| PRP-OBS-005 | Property classification may not follow consistent definitions. | Inconsistent search and reporting. | Yes |
| PRP-OBS-006 | Supporting information status may not be easily visible. | Delayed assessment. | Yes |
| PRP-OBS-007 | Property readiness and availability may be treated as the same concept. | Incorrect operational status. | Yes |
| PRP-OBS-008 | Property availability updates may not reach all relevant participants promptly. | Outdated information. | Yes |
| PRP-OBS-009 | Owner instruction changes may not be maintained with sufficient history. | Inaccurate property expectations. | Yes |
| PRP-OBS-010 | Property withdrawal may not be communicated consistently. | Continued activity on withdrawn properties. | Yes |
| PRP-OBS-011 | Property records may not have a consistent completeness review. | Lower information quality. | Yes |
| PRP-OBS-012 | Historical property status changes may be difficult to retrieve. | Limited management visibility. | Yes |

## 14. Potential Root Cause Analysis

| Root Cause ID | Potential Root Cause | Category | Related Observations |
|---|---|---|---|
| PRP-RCA-001 | Absence of a centralized property information repository. | Technology / Data | PRP-OBS-001, PRP-OBS-002 |
| PRP-RCA-002 | Lack of standardized property registration procedures. | Process | PRP-OBS-001, PRP-OBS-004 |
| PRP-RCA-003 | Weak integration between owner and property information. | Data / Technology | PRP-OBS-003 |
| PRP-RCA-004 | Inconsistent property data definitions and classification. | Data / Governance | PRP-OBS-005 |
| PRP-RCA-005 | Limited visibility of supporting information and assessment status. | Process / Technology | PRP-OBS-006, PRP-OBS-011 |
| PRP-RCA-006 | Lack of distinct listing readiness and availability controls. | Process / Governance | PRP-OBS-007 |
| PRP-RCA-007 | Inconsistent property update and withdrawal communication. | People / Process | PRP-OBS-008, PRP-OBS-010 |
| PRP-RCA-008 | Limited historical tracking of property changes. | Data / Technology | PRP-OBS-009, PRP-OBS-012 |

These root causes are hypotheses to be tested through elicitation and process validation.

## 15. Business Impact Analysis

| Impact ID | Potential Business Impact | Related Process Issue |
|---|---|---|
| PRP-IMP-001 | Increased effort to retrieve property information. | Fragmented property records. |
| PRP-IMP-002 | Duplicate property registration and rework. | Weak duplicate assessment. |
| PRP-IMP-003 | Incorrect property-owner association. | Incomplete relationship information. |
| PRP-IMP-004 | Delayed property onboarding. | Incomplete property information. |
| PRP-IMP-005 | Inaccurate property descriptions. | Inconsistent information capture. |
| PRP-IMP-006 | Delayed property assessment. | Poor visibility of supporting information. |
| PRP-IMP-007 | Incorrect property matching. | Inaccurate property profile or availability. |
| PRP-IMP-008 | Customer dissatisfaction. | Outdated property information. |
| PRP-IMP-009 | Continued activity on withdrawn properties. | Weak withdrawal communication. |
| PRP-IMP-010 | Reduced management visibility. | Incomplete status history and reporting. |

## 16. Process Performance Measures

The following KPIs are proposed for future measurement. Baselines and targets have not been established.

| KPI ID | KPI Name | Measurement Formula | Business Purpose |
|---|---|---|---|
| PRP-KPI-001 | Property Record Completeness Rate | Complete property records ÷ Total property records × 100 | Measure property information quality. |
| PRP-KPI-002 | Duplicate Property Record Rate | Identified duplicate property records ÷ Total property records × 100 | Assess record duplication. |
| PRP-KPI-003 | Property Registration Processing Time | Average time between initial property identification and registration completion | Assess registration efficiency. |
| PRP-KPI-004 | Property Information Collection Completion Rate | Records with required information ÷ Total records requiring that information × 100 | Measure information completeness. |
| PRP-KPI-005 | Owner-Property Association Rate | Property records associated with an owner ÷ Total property records × 100 | Measure relationship completeness. |
| PRP-KPI-006 | Property Assessment Completion Rate | Assessed property records ÷ Total property records requiring assessment × 100 | Monitor assessment progress. |
| PRP-KPI-007 | Listing Readiness Rate | Property records meeting approved readiness criteria ÷ Total property records assessed × 100 | Measure operational readiness. |
| PRP-KPI-008 | Property Availability Accuracy Rate | Records confirmed as accurate during review ÷ Total records reviewed × 100 | Assess availability information quality. |
| PRP-KPI-009 | Property Availability Update Time | Average time between confirmed availability change and record update | Measure update efficiency. |
| PRP-KPI-010 | Property Withdrawal Update Time | Average time between confirmed withdrawal and status update | Monitor withdrawal handling. |
| PRP-KPI-011 | Pending Property Information Rate | Property records with outstanding required information ÷ Total property records requiring that information × 100 | Monitor information gaps. |
| PRP-KPI-012 | Property Record Retrieval Time | Average time required to retrieve a property record | Assess information accessibility. |
| PRP-KPI-013 | Property Status History Completeness | Property records with complete status history ÷ Total property records with status changes × 100 | Assess traceability. |
| PRP-KPI-014 | Property Information Update Compliance | Material property changes recorded ÷ Total identified material property changes × 100 | Measure update discipline. |

### 16.1 KPI Governance

- KPI definitions require business-owner validation.
- Baseline values must be established through actual operational data.
- Targets should be approved by relevant business stakeholders.
- Measurement periods and reporting frequency remain to be defined.
- KPI calculations should use consistent property definitions and reporting rules.
- The denominator for each KPI should exclude records that are not applicable to the measurement.

## 17. Process Dependencies and Handoffs

| Dependency ID | Dependent Process | Dependency Description |
|---|---|---|
| PRP-DEP-001 | Property Owner and Seller Management | Provides owner identity, property relationship, and instructions. |
| PRP-DEP-002 | Customer Management | May provide individual contact information where a person participates in multiple business relationships. |
| PRP-DEP-003 | Agent Assignment and Coordination | Provides ownership of property-related operational activities. |
| PRP-DEP-004 | Follow-up Management | Tracks outstanding property information and owner communication. |
| PRP-DEP-005 | Property Search and Matching | Requires accurate property characteristics, pricing, and availability. |
| PRP-DEP-006 | Site Visit Management | Requires property location, availability, and access coordination information. |
| PRP-DEP-007 | Negotiation Management | Requires current property instructions and pricing expectations. |
| PRP-DEP-008 | Transaction Management | Requires accurate property references and availability information. |
| PRP-DEP-009 | Management Reporting | Requires property records and status history. |
| PRP-DEP-010 | User and Access Administration | Defines authorized access to property information. |

## 18. Risk Analysis

| Risk ID | Risk Description | Potential Impact | Proposed Mitigation |
|---|---|---|---|
| PRP-RSK-001 | Incorrect property information is recorded. | Inaccurate customer communication and matching. | Introduce data completeness and review controls. |
| PRP-RSK-002 | Duplicate property records are created. | Fragmented records and rework. | Implement duplicate identification and review. |
| PRP-RSK-003 | Property is associated with an incorrect owner. | Operational and relationship errors. | Introduce owner-property association review. |
| PRP-RSK-004 | Supporting information is treated as verified without appropriate review. | Legal or operational exposure. | Distinguish receipt status from review outcome. |
| PRP-RSK-005 | Property availability is outdated. | Incorrect matching and customer dissatisfaction. | Introduce periodic or event-driven availability confirmation. |
| PRP-RSK-006 | Withdrawn properties remain operationally active. | Wasted effort and incorrect communication. | Introduce withdrawal controls and notifications. |
| PRP-RSK-007 | Property instructions are changed without traceability. | Inconsistent expectations. | Maintain instruction change history. |
| PRP-RSK-008 | Unauthorized users access property information. | Privacy and information security exposure. | Apply role-based access controls. |
| PRP-RSK-009 | Property records are archived while activities remain open. | Loss of operational visibility. | Review related activities before archival. |
| PRP-RSK-010 | Property data definitions are inconsistent. | Reduced search and reporting accuracy. | Establish controlled data classifications. |

## 19. Traceability to Business Objectives

| Business Objective | Objective Description | Process Contribution |
|---|---|---|
| OBJ-001 | Centralize Property Information | Establishes structured property records and status information. |
| OBJ-002 | Improve Customer Information Management | Maintains accurate owner-property relationships. |
| OBJ-003 | Improve Enquiry and Lead Tracking | Provides reliable property information for enquiry and lead handling. |
| OBJ-004 | Improve Follow-up Management | Identifies outstanding property information and owner actions. |
| OBJ-005 | Improve Agent Coordination | Provides property context for agent activities. |
| OBJ-008 | Improve Management Reporting | Provides property status and performance information. |
| OBJ-009 | Reduce Manual Operational Effort | Creates opportunities to standardize property information management. |

## 20. Elicitation and Validation Questions

The following questions are intended for future stakeholder elicitation. They are not represented as questions already asked or answered.

### 20.1 Property Identification and Acquisition

| Question ID | Question | Intended Stakeholder |
|---|---|---|
| OQ-221 | Through which channels are new properties identified? | STK-002, STK-003 |
| OQ-222 | Who is responsible for initiating property registration? | STK-002, STK-003, STK-004 |
| OQ-223 | What minimum information is required before a property can be registered? | STK-002, STK-003 |
| OQ-224 | How are duplicate property records currently identified? | STK-002, STK-004 |
| OQ-225 | Can one property be offered for both sale and rental? | STK-002, STK-003 |

### 20.2 Property Information and Assessment

| Question ID | Question | Intended Stakeholder |
|---|---|---|
| OQ-226 | What property characteristics are mandatory for registration? | STK-002, STK-003 |
| OQ-227 | How are property area measurements captured and standardized? | STK-002, STK-003 |
| OQ-228 | What supporting information is expected before a property is considered ready? | STK-002 |
| OQ-229 | Who reviews property information and assessment outcomes? | STK-001, STK-002 |
| OQ-230 | What criteria determine whether a property is suitable for consultancy activities? | STK-001, STK-002 |

### 20.3 Listing and Availability Management

| Question ID | Question | Intended Stakeholder |
|---|---|---|
| OQ-231 | How is property listing readiness currently determined? | STK-002, STK-003, STK-004 |
| OQ-232 | How frequently is property availability reconfirmed? | STK-002, STK-003 |
| OQ-233 | How are price and property instruction changes recorded? | STK-002, STK-003 |
| OQ-234 | How are withdrawn properties removed from operational use? | STK-002, STK-004 |
| OQ-235 | How are sold or rented property outcomes communicated internally? | STK-002, STK-003 |

### 20.4 Process Governance and Reporting

| Question ID | Question | Intended Stakeholder |
|---|---|---|
| OQ-236 | Who owns the overall property acquisition and management process? | STK-001, STK-002 |
| OQ-237 | What approval controls apply to property status changes? | STK-001, STK-002 |
| OQ-238 | What property-related reports are required by management? | STK-001, STK-002 |
| OQ-239 | What recurring operational issues occur during property onboarding? | STK-002, STK-003, STK-004 |
| OQ-240 | What access and retention rules apply to property information and supporting documents? | STK-001, STK-002, STK-009 |

## 21. Assumptions

| Assumption ID | Assumption | Validation Status |
|---|---|---|
| PRP-ASM-001 | Residential properties are the primary property category within the project scenario. | Pending |
| PRP-ASM-002 | Properties may be offered for sale, rental, or both. | Pending |
| PRP-ASM-003 | Property records are associated with one or more owners. | Pending |
| PRP-ASM-004 | An owner may provide multiple properties. | Pending |
| PRP-ASM-005 | Property information is collected before listing readiness is established. | Pending |
| PRP-ASM-006 | Property availability may change over time. | Pending |
| PRP-ASM-007 | Supporting information may be required for certain property activities. | Pending |
| PRP-ASM-008 | Property status changes should be traceable. | Pending |
| PRP-ASM-009 | Property withdrawal should not automatically result in deletion of historical records. | Pending |
| PRP-ASM-010 | Property information is consumed by multiple downstream operational processes. | Pending |
| PRP-ASM-011 | Listing readiness and availability are separate business concepts. | Pending |
| PRP-ASM-012 | Property assessment may require management review for selected cases. | Pending |

## 22. Constraints

| Constraint ID | Constraint | Implication |
|---|---|---|
| PRP-CON-001 | Actual property registration procedures are unknown. | Current-state workflow requires validation. |
| PRP-CON-002 | Existing property data repositories are not confirmed. | Data migration and integration cannot yet be assessed. |
| PRP-CON-003 | Property classification standards are not confirmed. | Final data definitions remain provisional. |
| PRP-CON-004 | Actual property assessment criteria are unknown. | Assessment rules require stakeholder validation. |
| PRP-CON-005 | Supporting information requirements are not confirmed. | Required document types and controls remain undefined. |
| PRP-CON-006 | Property availability confirmation practices are unknown. | Update frequency and responsibility remain undefined. |
| PRP-CON-007 | Existing external listing channels are not confirmed. | External publication requirements cannot yet be established. |
| PRP-CON-008 | Legal and regulatory review responsibilities are not confirmed. | Legal verification remains outside this process model. |
| PRP-CON-009 | Data retention and archival requirements are not confirmed. | Final retention rules remain undefined. |

## 23. Dependencies

| Dependency ID | Dependency | Description |
|---|---|---|
| PRP-DEP-011 | Stakeholder availability | Required to validate actual property onboarding practices. |
| PRP-DEP-012 | Existing property records | Required to assess data quality and duplication. |
| PRP-DEP-013 | Owner information | Required to establish property-owner relationships. |
| PRP-DEP-014 | Property classification definitions | Required to standardize property data. |
| PRP-DEP-015 | Supporting information requirements | Required to establish assessment and readiness controls. |
| PRP-DEP-016 | Availability confirmation rules | Required to define status maintenance. |
| PRP-DEP-017 | Downstream process validation | Required to confirm matching and transaction handoffs. |
| PRP-DEP-018 | Reporting expectations | Required to validate property-related performance measures. |
| PRP-DEP-019 | Privacy and retention policies | Required to establish information governance. |

## 24. Entry and Exit Criteria

### 24.1 Entry Criteria

- Business context and project scope have been established.
- Property Acquisition and Management has been identified as a core process group.
- Related owner and seller management activities have been analyzed.
- Relevant stakeholders have been provisionally identified.
- The process inventory and SIPOC reference are available.

### 24.2 Exit Criteria

- Property identification and acquisition activities are documented.
- Property registration and information collection are analyzed.
- Property assessment and listing preparation are documented.
- Property availability and maintenance activities are analyzed.
- Decision points and business rules are identified.
- Data and information requirements are documented.
- Exceptions and process controls are identified.
- Potential observations and root causes are recorded as hypotheses.
- KPIs and business impacts are identified.
- Process dependencies and handoffs are documented.
- Elicitation questions are prepared.
- Assumptions, constraints, and validation requirements are recorded.
- The process is ready for corresponding diagram development and subsequent validation.

## 25. Conclusion

This document establishes a structured analytical view of Property Acquisition and Management for the PropConnect simulated portfolio project.

The analysis covers property identification, acquisition, registration, information collection, assessment, listing preparation, availability management, and property withdrawal.

The process is a critical upstream capability for property search and matching, site visit coordination, negotiation, and transaction management.

Accurate property information, clearly recorded owner relationships, reliable availability status, and traceable instruction changes can support operational efficiency and improve the quality of downstream business activities.

The documented workflow, rules, controls, data requirements, and performance measures are proposed analytical constructs. They must be validated before being treated as actual business practices or approved requirements.

**Recommended next activity:** Develop the corresponding AS-IS Property Acquisition and Management Process Diagram, followed by continued analysis of the remaining process groups.

---

## 26. Document Review and Approval

| Review Role | Name | Status |
|---|---|---|
| Prepared By – Business Analyst | Rushikesh Gaikwad | Prepared |
| Business Owner / Sponsor | To Be Confirmed | Pending |
| Sales Manager | To Be Confirmed | Pending |
| Operations Representative | To Be Confirmed | Pending |

**Approval Note:** This document is part of a simulated portfolio case study. No actual stakeholder review, client approval, or operational validation is claimed.

---

**End of Document**

**Document ID:** PC-PA-015  
**Version:** 1.0  
**Prepared By:** Rushikesh Gaikwad – Business Analyst  
**Project:** PropConnect – Real Estate Consultancy Operations Management Platform
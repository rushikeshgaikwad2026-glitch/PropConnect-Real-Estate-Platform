# To-Be Property Search and Matching Process Design

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-037 |
| Document Name | To-Be Property Search and Matching Process Design |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 06 December 2026 |
| Document Status | Draft – For Analysis and Validation |
| Process Group | PG-008 – Property Search and Matching |
| Related Process IDs | PR-029 to PR-032 |
| Related Documents | PC-PA-001, PC-PA-017, PC-PA-029, PC-PA-032, PC-PA-034, PC-PA-036 |

---

## 1. Purpose

This document defines the proposed future-state process for Property Search and Matching within the PropConnect platform.

The process establishes a structured approach for capturing customer property requirements, searching available property inventory, applying search criteria, evaluating suitable properties, preparing shortlists and sharing recommendations with customers.

The objective is to help agents identify relevant properties efficiently while maintaining traceability between customer requirements, property records, recommendations and customer feedback.

The proposed process will provide a consistent search and matching capability across residential property buying and renting scenarios.

The design covers:

- Capturing property requirements.
- Linking requirements to customer and opportunity records.
- Searching available property inventory.
- Applying filters and search criteria.
- Evaluating property suitability.
- Shortlisting matching properties.
- Recording recommendations.
- Sharing property options with customers.
- Capturing customer feedback.
- Managing rejected and unavailable property options.
- Updating customer requirements.
- Maintaining search and recommendation history.
- Supporting management reporting.

## 2. Process Context

### 2.1 Process Overview

Property Search and Matching begins when a customer expresses a requirement to purchase or rent a residential property.

The agent captures the customer's preferences and searches the available property inventory.

The system supports the agent by allowing structured filtering and comparison of properties based on relevant criteria.

The agent reviews the results before recommending suitable options to the customer.

Customer feedback is captured to refine the search and improve subsequent recommendations.

The process is intended to support agent decision-making. A system-generated match does not represent a guarantee that a property is suitable, available or legally verified.

### 2.2 Process Group and Process Inventory

| Process Group ID | Process Group | Process ID | Process Name |
|---|---|---|---|
| PG-008 | Property Search and Matching | PR-029 | Customer Requirement Capture and Maintenance |
| PG-008 | Property Search and Matching | PR-030 | Property Search and Filtering |
| PG-008 | Property Search and Matching | PR-031 | Property Evaluation and Shortlisting |
| PG-008 | Property Search and Matching | PR-032 | Property Recommendation and Feedback Management |

### 2.3 Process Triggers

The process may be triggered by:

- A buyer expressing interest in purchasing a property.
- A tenant expressing interest in renting a property.
- A new lead requiring suitable property options.
- An existing customer updating their property preferences.
- An agent initiating a property search.
- A customer rejecting previously recommended properties.
- A property becoming available in the inventory.
- A change in property price or availability.
- An opportunity requiring additional property options.

### 2.4 Process Outcomes

The process may result in:

- Customer requirements recorded or updated.
- Search criteria established.
- Matching property records retrieved.
- Property options evaluated.
- Shortlisted properties created.
- Recommendations shared with customers.
- Customer feedback recorded.
- Search criteria refined.
- Further property options identified.
- A site visit request initiated.
- No suitable property identified, with the search retained for future action.

---

## 3. To-Be Process Objectives

| Objective ID | Objective | Expected Outcome |
|---|---|---|
| TPS-OBJ-001 | Standardize customer property requirement capture. | Consistent requirement information. |
| TPS-OBJ-002 | Centralize property search. | Easier access to available inventory. |
| TPS-OBJ-003 | Provide structured search filters. | More efficient property discovery. |
| TPS-OBJ-004 | Support property matching against customer preferences. | More relevant property options. |
| TPS-OBJ-005 | Enable property comparison. | Better evaluation of alternatives. |
| TPS-OBJ-006 | Maintain customer-specific shortlists. | Organized property recommendations. |
| TPS-OBJ-007 | Record property recommendations. | Traceability of agent actions. |
| TPS-OBJ-008 | Capture customer feedback. | Improved understanding of customer preferences. |
| TPS-OBJ-009 | Support refinement of search criteria. | Better subsequent recommendations. |
| TPS-OBJ-010 | Integrate search results with site visit management. | Smoother progression from discovery to viewing. |
| TPS-OBJ-011 | Maintain search and recommendation history. | Improved continuity and auditability. |
| TPS-OBJ-012 | Provide property matching performance information. | Better operational reporting. |

---

## 4. Scope of the To-Be Process

### 4.1 In Scope

1. Customer property requirement capture.
2. Buyer and tenant requirement classification.
3. Budget and price range capture.
4. Preferred location capture.
5. Property type selection.
6. Configuration and size preferences.
7. Search against available property inventory.
8. Search filtering and sorting.
9. Property suitability evaluation.
10. Property shortlisting.
11. Property comparison.
12. Customer-specific recommendation management.
13. Recording recommendation details.
14. Recording customer feedback.
15. Updating search criteria.
16. Repeating searches when requirements change.
17. Managing unavailable or unsuitable options.
18. Initiating site visit requests.
19. Search and recommendation history.
20. Management reporting.

### 4.2 Out of Scope

The following capabilities are outside the initial process boundary:

- Public property marketplace functionality.
- Automatic listing publication to external portals.
- AI-driven predictive recommendations.
- Automated property valuation.
- Automated legal title verification.
- Automated property ownership verification.
- Mortgage eligibility assessment.
- Loan application processing.
- Automated property price negotiation.
- Direct online property booking.
- Online payment collection.
- Property inspection and engineering certification.
- Real-time synchronization with every external property portal.
- Automated geospatial recommendation engine.

Advanced matching and external listing integrations may be considered as future enhancements.

---

## 5. Future-State Process Architecture

### 5.1 Subprocess 1 – Customer Requirement Capture and Maintenance

The process begins with capturing the customer's property requirements.

The agent records the customer's purchase or rental intent, preferred locations, budget, property type, configuration and other relevant preferences.

The requirement is linked to the customer and, where applicable, the related lead or opportunity.

Requirements may be updated as customer preferences change.

### 5.2 Subprocess 2 – Property Search and Filtering

The agent searches the available property inventory using the recorded requirements.

The system supports filtering and sorting based on property attributes.

Only property records meeting the configured inventory eligibility criteria should be included in the relevant results.

### 5.3 Subprocess 3 – Property Evaluation and Shortlisting

The agent evaluates search results against customer preferences.

The agent reviews key property details, identifies suitable options and creates a customer-specific shortlist.

The agent may compare multiple properties before finalizing recommendations.

### 5.4 Subprocess 4 – Property Recommendation and Feedback Management

The agent shares selected property options with the customer through an approved communication method.

Customer responses are recorded against the relevant recommendation and property records.

Feedback may result in a revised shortlist, updated requirements or initiation of site visit coordination.

---

## 6. Detailed To-Be Workflow

### 6.1 Stage 1 – Identify Customer Property Requirement

**Responsible Role:** Real Estate Agent

The agent identifies the customer's need for a property.

The requirement may originate from:

- A new buyer enquiry.
- A new rental enquiry.
- A qualified lead.
- An existing opportunity.
- A returning customer.
- A change in an existing customer's preferences.

The agent confirms whether the customer is looking to buy or rent.

### 6.2 Stage 2 – Capture Customer Requirement

The agent records the customer's property preferences.

The system should support capturing:

- Transaction intent: Buy or Rent.
- Preferred location.
- Budget range.
- Property type.
- Configuration.
- Minimum area, where applicable.
- Preferred furnishing status.
- Possession or availability preference.
- Preferred amenities.
- Parking requirements.
- Other specific preferences.
- Additional comments.

The requirement is linked to the appropriate customer record.

Where applicable, it is also associated with the related lead or opportunity.

### 6.3 Stage 3 – Validate Requirement Information

The system validates the captured requirement information.

Validation includes:

- Customer reference is valid.
- Transaction intent is selected.
- Budget values are logically valid.
- Preferred location is recorded where required.
- Property type is selected where required.
- Minimum and maximum values are consistent.
- The requirement is associated with an appropriate business record where applicable.

If required information is incomplete, the system identifies the missing fields.

The agent may save a draft requirement where the process allows it, but cannot proceed to a final search until the minimum search criteria are available.

### 6.4 Stage 4 – Confirm Requirement Preferences

The agent reviews the captured requirements with the customer.

The agent confirms:

- Whether the budget is flexible.
- Whether multiple locations are acceptable.
- Whether alternative configurations may be considered.
- Whether furnishing preferences are mandatory.
- Whether specific amenities are essential.
- Whether the customer has any additional constraints.

The agent records any clarifications.

The requirement is then made available for property search.

### 6.5 Stage 5 – Initiate Property Search

The agent opens the property search function.

The system retrieves eligible property records from the centralized property inventory.

The search uses the customer's captured requirements as the initial criteria.

The agent may adjust filters to explore additional suitable options.

### 6.6 Stage 6 – Apply Search Filters

The system supports filtering based on available property attributes.

Potential filters include:

- Buy or Rent.
- Location.
- Property type.
- Configuration.
- Minimum price.
- Maximum price.
- Minimum area.
- Maximum area.
- Furnishing status.
- Availability status.
- Parking availability.
- Selected amenities.
- Property listing status.

The agent may combine multiple filters.

The system returns property records matching the selected criteria.

### 6.7 Stage 7 – Review Search Results

The agent reviews the properties returned by the search.

The results should display relevant information such as:

- Property reference.
- Property title or name.
- Location.
- Property type.
- Configuration.
- Price or rent.
- Area.
- Furnishing status.
- Availability status.
- Key amenities.
- Property record completeness.
- Last updated date.

The agent may sort results based on relevant attributes such as price, location or recently updated records.

### 6.8 Stage 8 – Evaluate Property Suitability

The agent reviews each relevant property against the customer's preferences.

The evaluation considers:

- Budget suitability.
- Location suitability.
- Property type.
- Configuration.
- Area.
- Furnishing.
- Amenities.
- Availability.
- Customer-specific preferences.

The system may display a rule-based matching indicator based on configured criteria.

The agent must review the property information before recommending it.

A matching indicator is an assistance mechanism and does not replace professional judgment or property verification.

### 6.9 Stage 9 – Identify Unsuitable Properties

Properties that do not meet important customer requirements may be excluded from the shortlist.

The agent may identify the reason for exclusion, such as:

- Outside budget.
- Incorrect location.
- Unsuitable configuration.
- Unavailable property.
- Missing required amenity.
- Incomplete property information.
- Customer-specific preference mismatch.

The agent may retain the search criteria and continue searching.

### 6.10 Stage 10 – Create Property Shortlist

The agent selects suitable properties and adds them to a customer-specific shortlist.

Each shortlisted property is linked to the relevant requirement and customer.

The system records:

- Shortlist reference.
- Customer reference.
- Requirement reference.
- Property reference.
- Added by.
- Date added.
- Shortlist status.
- Agent notes.

The agent may add or remove properties from the shortlist according to authorization.

### 6.11 Stage 11 – Compare Shortlisted Properties

The agent reviews shortlisted options side by side.

The comparison may include:

- Location.
- Property type.
- Configuration.
- Price or rent.
- Area.
- Furnishing status.
- Amenities.
- Availability.
- Other customer-specific criteria.

The comparison supports agent evaluation and customer discussions.

The system must display the latest available property information and identify when records were last updated.

### 6.12 Stage 12 – Finalize Recommendations

The agent selects the properties that should be recommended to the customer.

The recommendation should be based on:

- Customer requirements.
- Property information.
- Availability information.
- Suitability assessment.
- Agent review.

The agent may add comments explaining why a property is being recommended.

The recommendation is recorded against the customer and the related requirement or opportunity where applicable.

### 6.13 Stage 13 – Share Property Recommendations

The agent shares the selected property options with the customer through an approved communication method.

For the initial release, the platform may support preparing or recording recommendation details while the actual communication is carried out through an authorized external channel.

The system records:

- Recommended property references.
- Recommendation date.
- Responsible agent.
- Communication method.
- Recommendation notes.
- Sharing status, where available.

The system must not mark a recommendation as successfully delivered unless delivery is actually confirmed.

### 6.14 Stage 14 – Capture Customer Feedback

The agent records the customer's response.

Potential feedback includes:

- Interested.
- Not Interested.
- Wants More Information.
- Requests Site Visit.
- Wants Alternative Options.
- Budget Concern.
- Location Concern.
- Property Not Suitable.
- No Response.
- Decision Pending.

The agent may record additional notes explaining the customer's response.

### 6.15 Stage 15 – Evaluate Feedback and Next Action

The agent reviews the customer feedback and determines the next action.

Possible outcomes include:

- Proceed with site visit coordination.
- Share additional property information.
- Refine search criteria.
- Search for alternative properties.
- Remove unsuitable properties from the shortlist.
- Create a follow-up activity.
- Update the opportunity.
- Pause the search pending customer decision.

### 6.16 Stage 16 – Update Customer Requirement

Where customer preferences change, the agent updates the requirement record.

Examples include:

- Increasing or reducing the budget.
- Changing preferred locations.
- Selecting another configuration.
- Changing furnishing preference.
- Adding or removing amenities.
- Changing purchase or rental expectations.

The system should retain relevant requirement history so that earlier preferences can be understood.

### 6.17 Stage 17 – Initiate Site Visit

Where the customer expresses interest in viewing a property, the agent initiates the Site Visit Management process.

The system transfers or references the relevant information:

- Customer ID.
- Property ID.
- Related opportunity.
- Selected property.
- Preferred visit date and time.
- Agent reference.
- Customer preferences.
- Relevant notes.

The site visit is managed through PG-009.

### 6.18 Stage 18 – Continue Search or Close Search Activity

The agent determines whether additional property search activity is required.

The search may continue when:

- No suitable properties are found.
- The customer requests alternatives.
- Previously recommended properties are rejected.
- Property availability changes.
- Customer requirements change.

The search activity may be closed when:

- A suitable property has progressed to the next business stage.
- The customer no longer requires assistance.
- The requirement is withdrawn.
- The opportunity is closed.
- The search is formally paused or discontinued according to business policy.

The system retains the search and recommendation history.

### 6.19 Stage 19 – Update Reporting

The system makes search and recommendation information available for reporting.

Reports may include:

- Search activity volume.
- Properties returned by searches.
- Shortlists created.
- Recommendations shared.
- Customer feedback distribution.
- Site visit conversion from recommendations.
- Searches with no matching properties.
- Property demand by location.
- Customer demand by configuration and budget range.

---

## 7. Customer Requirement Classification

### 7.1 Transaction Intent

| Classification ID | Intent | Description |
|---|---|---|
| TPS-INT-001 | Buy | Customer intends to purchase a residential property. |
| TPS-INT-002 | Rent | Customer intends to rent a residential property. |

### 7.2 Property Types

| Property Type ID | Property Type |
|---|---|
| TPS-PTY-001 | Apartment / Flat |
| TPS-PTY-002 | Independent House |
| TPS-PTY-003 | Villa |
| TPS-PTY-004 | Row House |
| TPS-PTY-005 | Residential Plot |

The available property types should align with the property inventory configuration.

### 7.3 Configuration Preferences

Examples include:

- 1 RK.
- 1 BHK.
- 2 BHK.
- 3 BHK.
- 4 BHK.
- 5 BHK or larger.
- Other configuration.

Configuration should be captured using controlled values where practical.

### 7.4 Budget Information

The system should support:

- Minimum budget.
- Maximum budget.
- Budget flexibility indicator.
- Preferred price range.
- Currency.

For rental requirements, the budget represents the expected rental amount and should be distinguished from purchase price.

### 7.5 Location Preferences

The system should support:

- Preferred city.
- Preferred locality.
- Preferred area or neighborhood.
- Multiple preferred locations.
- Location flexibility.
- Additional location notes.

Location values should use consistent master data wherever possible.

---

## 8. Property Search Framework

### 8.1 Search Criteria

| Search Criteria ID | Search Attribute | Description |
|---|---|---|
| TPS-SRC-001 | Transaction Intent | Buy or Rent. |
| TPS-SRC-002 | Location | Preferred property location. |
| TPS-SRC-003 | Property Type | Apartment, villa, house, plot or other supported type. |
| TPS-SRC-004 | Configuration | Required BHK or other configuration. |
| TPS-SRC-005 | Minimum Price | Lower budget boundary. |
| TPS-SRC-006 | Maximum Price | Upper budget boundary. |
| TPS-SRC-007 | Minimum Area | Minimum acceptable area. |
| TPS-SRC-008 | Maximum Area | Maximum acceptable area. |
| TPS-SRC-009 | Furnishing Status | Furnished, semi-furnished or unfurnished. |
| TPS-SRC-010 | Availability Status | Availability of the property. |
| TPS-SRC-011 | Parking | Parking preference. |
| TPS-SRC-012 | Amenities | Required or preferred amenities. |
| TPS-SRC-013 | Listing Status | Eligibility of property for recommendation. |

### 8.2 Search Result Eligibility

A property should be considered eligible for search results when:

- The property record exists.
- The property record is not archived or deleted.
- The property has an approved listing or availability status.
- The property has sufficient information for the requested search.
- The transaction intent is compatible.
- The property meets mandatory search criteria.

Properties with incomplete or uncertain availability information should be clearly identified and reviewed before recommendation.

### 8.3 Search Result Sorting

The system may support sorting by:

- Price: Low to High.
- Price: High to Low.
- Recently Updated.
- Location.
- Area.
- Configuration.
- Availability.

Sorting must not be presented as a suitability ranking unless an approved ranking rule has been defined.

---

## 9. Property Matching Framework

### 9.1 Matching Approach

The initial release should use transparent, rule-based matching rather than advanced AI-based recommendations.

The system evaluates property attributes against customer requirements and presents relevant matching information to the agent.

The agent reviews the result and determines whether the property should be shortlisted or recommended.

### 9.2 Matching Categories

| Matching Category ID | Category | Description |
|---|---|---|
| TPS-MAT-001 | Exact Match | Property meets all mandatory criteria and recorded preferences. |
| TPS-MAT-002 | Strong Match | Property meets mandatory criteria and most preferred criteria. |
| TPS-MAT-003 | Partial Match | Property meets mandatory criteria but differs on some preferences. |
| TPS-MAT-004 | Alternative Match | Property may be relevant despite a permitted variation. |
| TPS-MAT-005 | Not Eligible | Property does not meet mandatory search criteria. |

The final classification thresholds and matching logic require business validation.

### 9.3 Mandatory and Preferred Criteria

Criteria should be classified into two categories:

**Mandatory Criteria**

These represent essential customer requirements that must be met for a property to qualify for the relevant search.

Examples:

- Transaction intent.
- Maximum budget where explicitly fixed.
- Required location where no alternative is permitted.
- Required property type.
- Minimum configuration where mandatory.
- Property availability.

**Preferred Criteria**

These represent desirable characteristics that may be flexible.

Examples:

- Preferred furnishing.
- Additional amenities.
- Parking.
- Preferred floor.
- Additional area.
- Secondary location preferences.

The agent must be able to distinguish mandatory requirements from flexible preferences.

### 9.4 Match Evaluation Principles

- Mandatory criteria take precedence over preferred criteria.
- A property outside a fixed maximum budget should not be treated as a qualifying match.
- A property may be considered as an alternative only where the customer permits flexibility.
- Missing property information must not be treated as a confirmed match.
- A matching classification must be explainable.
- The agent remains responsible for reviewing recommendations.

### 9.5 Match Score Consideration

A weighted matching score may be introduced after the business approves the scoring methodology.

Potential factors include:

- Budget compatibility.
- Location suitability.
- Configuration suitability.
- Property type compatibility.
- Area compatibility.
- Furnishing preference.
- Amenities.

No numeric matching score or weighting is assumed at this stage.

---

## 10. Property Shortlisting and Comparison

### 10.1 Shortlist Structure

A shortlist should be associated with:

- Customer.
- Customer requirement.
- Related lead or opportunity, where applicable.
- Selected property records.
- Responsible agent.
- Shortlist creation date.
- Current shortlist status.

### 10.2 Shortlist Statuses

| Status ID | Status | Description |
|---|---|---|
| TPS-SLS-001 | Draft | Shortlist created but not finalized. |
| TPS-SLS-002 | Under Review | Agent is evaluating shortlisted properties. |
| TPS-SLS-003 | Ready to Recommend | Shortlist is ready for customer communication. |
| TPS-SLS-004 | Shared | Recommendations have been shared with the customer. |
| TPS-SLS-005 | Feedback Received | Customer feedback has been recorded. |
| TPS-SLS-006 | Revised | Shortlist has been updated. |
| TPS-SLS-007 | Closed | Shortlist activity has been closed. |

### 10.3 Property Comparison

The platform should allow agents to compare selected properties.

| Comparison Attribute | Purpose |
|---|---|
| Property Reference | Identify each property. |
| Location | Compare geographic suitability. |
| Property Type | Compare property category. |
| Configuration | Compare room configuration. |
| Price / Rent | Compare financial suitability. |
| Area | Compare available space. |
| Furnishing | Compare furnishing preferences. |
| Amenities | Compare facilities. |
| Availability | Review current availability information. |
| Last Updated | Identify the freshness of property information. |

### 10.4 Shortlist Management Rules

- A property may appear in multiple customer shortlists.
- A customer may have multiple shortlists over time.
- A property may be removed from a shortlist without deleting the property record.
- The system should retain the history of recommendations already shared.
- Changes to a property record should not silently overwrite historical recommendation information.
- The agent should review material changes before re-sharing a recommendation.

---

## 11. Recommendation Management

### 11.1 Recommendation Record

Each recommendation should capture:

- Recommendation ID.
- Customer ID.
- Requirement ID.
- Property ID.
- Related lead or opportunity.
- Responsible agent.
- Recommendation date.
- Recommendation notes.
- Communication method.
- Recommendation status.
- Customer feedback reference, where available.

### 11.2 Recommendation Statuses

| Status ID | Status | Description |
|---|---|---|
| TPS-REC-001 | Draft | Recommendation created but not finalized. |
| TPS-REC-002 | Ready to Share | Recommendation is prepared for communication. |
| TPS-REC-003 | Shared | Recommendation was communicated to the customer. |
| TPS-REC-004 | Interested | Customer expressed interest. |
| TPS-REC-005 | Not Interested | Customer rejected the recommendation. |
| TPS-REC-006 | More Information Required | Customer requested additional details. |
| TPS-REC-007 | Site Visit Requested | Customer requested a property viewing. |
| TPS-REC-008 | Pending Feedback | Customer response is awaited. |
| TPS-REC-009 | Superseded | Recommendation was replaced by a revised option. |
| TPS-REC-010 | Closed | Recommendation is no longer active. |

The system should distinguish a recommendation being prepared from one actually shared with the customer.

### 11.3 Recommendation Communication

The initial release may support recording communication details rather than automating all communication channels.

The agent records:

- Date of communication.
- Communication method.
- Properties communicated.
- Responsible user.
- Communication notes.
- Delivery confirmation, where available.

### 11.4 Customer Feedback

Feedback should be associated with the relevant recommendation and property.

Where the customer provides a reason for rejecting a property, the agent should capture it in a structured or free-text field.

This information may help refine future search criteria.

---

## 12. Decision Gateways

| Decision ID | Decision Point | Evaluation | Possible Outcomes |
|---|---|---|---|
| TPS-DEC-001 | Is the customer requirement available? | Check customer requirement record. | Capture Requirement / Continue Existing Requirement. |
| TPS-DEC-002 | Is requirement information complete? | Validate mandatory search fields. | Proceed / Request Clarification. |
| TPS-DEC-003 | Is the requirement linked to the correct customer? | Validate customer association. | Continue / Correct Association. |
| TPS-DEC-004 | Are search criteria valid? | Validate price, area and selected attributes. | Search / Correct Criteria. |
| TPS-DEC-005 | Are eligible properties available? | Check inventory results. | Display Results / No Match Found. |
| TPS-DEC-006 | Does the property meet mandatory criteria? | Evaluate mandatory preferences. | Eligible / Exclude. |
| TPS-DEC-007 | Is property information sufficient? | Review data completeness and availability. | Evaluate / Flag for Verification. |
| TPS-DEC-008 | Is the property suitable for recommendation? | Agent evaluates search result. | Shortlist / Exclude. |
| TPS-DEC-009 | Is the shortlist ready? | Review selected property options. | Finalize / Revise. |
| TPS-DEC-010 | Should the recommendation be shared? | Agent confirms recommendation. | Share / Retain Draft. |
| TPS-DEC-011 | Has customer feedback been received? | Review response status. | Record Feedback / Create Follow-up. |
| TPS-DEC-012 | Is the customer interested? | Evaluate feedback. | Initiate Site Visit / Continue Search / Close Option. |
| TPS-DEC-013 | Have customer requirements changed? | Compare updated preferences. | Update Requirement / Continue Existing Search. |
| TPS-DEC-014 | Is a site visit requested? | Customer expresses viewing interest. | Initiate PG-009 / Continue Search. |
| TPS-DEC-015 | Should the search continue? | Review available options and customer decision. | Continue / Pause / Close Search. |

---

## 13. Business Rules

| Rule ID | Business Rule | Enforcement |
|---|---|---|
| TPS-BR-001 | Every customer property requirement must have a unique system-generated reference. | System generation. |
| TPS-BR-002 | A property requirement must be associated with a valid customer. | Relationship validation. |
| TPS-BR-003 | Transaction intent must be identified as Buy or Rent. | Mandatory validation. |
| TPS-BR-004 | Budget minimum must not exceed budget maximum. | Range validation. |
| TPS-BR-005 | Requirement records must support multiple preferred locations where applicable. | Data model. |
| TPS-BR-006 | Mandatory criteria must be distinguished from preferred criteria. | Requirement classification. |
| TPS-BR-007 | A customer may maintain multiple property requirements. | Relationship configuration. |
| TPS-BR-008 | Search results must be retrieved from eligible property records. | Search eligibility rules. |
| TPS-BR-009 | Archived or deleted properties must not appear as active recommendations. | Inventory validation. |
| TPS-BR-010 | Properties with uncertain availability must be flagged for verification before recommendation. | Availability control. |
| TPS-BR-011 | Search filters must use valid configured property attributes. | Controlled search values. |
| TPS-BR-012 | Search results must respect mandatory customer requirements. | Matching logic. |
| TPS-BR-013 | Missing property data must not be interpreted as a confirmed match. | Data quality control. |
| TPS-BR-014 | The system must distinguish mandatory criteria from flexible preferences. | Matching logic. |
| TPS-BR-015 | Matching results must not be represented as legal or technical verification. | Process control. |
| TPS-BR-016 | The agent must review properties before recommending them. | Business validation. |
| TPS-BR-017 | A property may be included in multiple customer shortlists. | Relationship configuration. |
| TPS-BR-018 | A customer may have multiple shortlists. | Relationship configuration. |
| TPS-BR-019 | Shortlisted properties must be linked to a valid property record. | Relationship validation. |
| TPS-BR-020 | Recommendations must be traceable to the responsible agent. | Audit control. |
| TPS-BR-021 | A recommendation must not be marked Shared until communication has actually occurred. | Status validation. |
| TPS-BR-022 | Customer feedback must be linked to the relevant recommendation where possible. | Relationship validation. |
| TPS-BR-023 | Customer feedback must not overwrite the original recommendation record. | History preservation. |
| TPS-BR-024 | Changes to customer requirements must be recorded with user and timestamp. | Audit trail. |
| TPS-BR-025 | Changes to property availability must be reflected in subsequent search results. | Inventory synchronization. |
| TPS-BR-026 | Previously shared recommendations must retain their historical reference. | History preservation. |
| TPS-BR-027 | Material property changes should be reviewed before a recommendation is shared again. | Agent validation. |
| TPS-BR-028 | Site visit requests must reference the selected property and customer. | PG-009 integration. |
| TPS-BR-029 | Closing a search must not delete its historical records. | Data retention. |
| TPS-BR-030 | Search and matching activities must be accessible according to role-based permissions. | Access control. |
| TPS-BR-031 | The system must distinguish no matching property from no property currently available. | Search outcome classification. |
| TPS-BR-032 | Search reports must use consistent definitions for eligible properties, matches and recommendations. | Reporting governance. |

---

## 14. Data Requirements

### 14.1 Customer Requirement Data

| Data ID | Attribute | Description | Requirement |
|---|---|---|---|
| TPS-D-001 | Requirement ID | Unique requirement reference. | Mandatory, system-generated. |
| TPS-D-002 | Customer ID | Associated customer. | Mandatory. |
| TPS-D-003 | Lead ID | Associated lead, where applicable. | Optional. |
| TPS-D-004 | Opportunity ID | Associated opportunity, where applicable. | Optional. |
| TPS-D-005 | Transaction Intent | Buy or Rent. | Mandatory. |
| TPS-D-006 | Property Type | Required property category. | Mandatory or conditionally mandatory. |
| TPS-D-007 | Preferred Configuration | Preferred BHK or configuration. | Optional or conditionally mandatory. |
| TPS-D-008 | Minimum Budget | Lower price or rental boundary. | Optional. |
| TPS-D-009 | Maximum Budget | Upper price or rental boundary. | Mandatory where budget is specified. |
| TPS-D-010 | Budget Flexibility | Indicates whether the budget can vary. | Optional. |
| TPS-D-011 | Preferred Locations | One or more location references. | Mandatory or conditionally mandatory. |
| TPS-D-012 | Minimum Area | Preferred minimum area. | Optional. |
| TPS-D-013 | Maximum Area | Preferred maximum area. | Optional. |
| TPS-D-014 | Furnishing Preference | Furnishing requirement. | Optional. |
| TPS-D-015 | Parking Preference | Parking requirement. | Optional. |
| TPS-D-016 | Preferred Amenities | Selected property amenities. | Optional. |
| TPS-D-017 | Availability Preference | Preferred availability or possession timing. | Optional. |
| TPS-D-018 | Mandatory Criteria | Requirements that must be satisfied. | Conditional. |
| TPS-D-019 | Preferred Criteria | Flexible preferences. | Optional. |
| TPS-D-020 | Additional Notes | Other customer requirements. | Optional. |
| TPS-D-021 | Requirement Status | Current requirement lifecycle status. | Mandatory. |
| TPS-D-022 | Created By | User who created the requirement. | System-generated. |
| TPS-D-023 | Created Date | Requirement creation timestamp. | System-generated. |
| TPS-D-024 | Last Updated By | User who last modified the requirement. | System-generated. |
| TPS-D-025 | Last Updated Date | Latest modification timestamp. | System-generated. |

### 14.2 Search Data

| Data ID | Attribute | Description |
|---|---|---|
| TPS-D-026 | Search ID | Unique search reference. |
| TPS-D-027 | Requirement ID | Requirement associated with the search. |
| TPS-D-028 | Search Criteria | Criteria applied during search. |
| TPS-D-029 | Search Date | Search execution timestamp. |
| TPS-D-030 | Search By | User who initiated the search. |
| TPS-D-031 | Results Count | Number of properties returned. |
| TPS-D-032 | Search Outcome | Match found, no match or other outcome. |
| TPS-D-033 | Search Notes | Additional search observations. |

### 14.3 Shortlist Data

| Data ID | Attribute | Description |
|---|---|---|
| TPS-D-034 | Shortlist ID | Unique shortlist reference. |
| TPS-D-035 | Requirement ID | Related customer requirement. |
| TPS-D-036 | Customer ID | Related customer. |
| TPS-D-037 | Property ID | Selected property reference. |
| TPS-D-038 | Shortlist Status | Current shortlist status. |
| TPS-D-039 | Added By | User who shortlisted the property. |
| TPS-D-040 | Added Date | Shortlist creation timestamp. |
| TPS-D-041 | Agent Notes | Evaluation comments. |

A shortlist may contain multiple property records. The data model should support a separate relationship between shortlist and property rather than storing multiple property IDs in a single text field.

### 14.4 Recommendation and Feedback Data

| Data ID | Attribute | Description |
|---|---|---|
| TPS-D-042 | Recommendation ID | Unique recommendation reference. |
| TPS-D-043 | Property ID | Recommended property. |
| TPS-D-044 | Customer ID | Customer receiving the recommendation. |
| TPS-D-045 | Requirement ID | Related property requirement. |
| TPS-D-046 | Opportunity ID | Related opportunity, where applicable. |
| TPS-D-047 | Recommended By | Responsible agent. |
| TPS-D-048 | Recommendation Date | Date recommendation was prepared. |
| TPS-D-049 | Communication Method | Method used to share the recommendation. |
| TPS-D-050 | Recommendation Status | Current recommendation status. |
| TPS-D-051 | Shared Date | Date communication occurred. |
| TPS-D-052 | Feedback Status | Customer response classification. |
| TPS-D-053 | Feedback Notes | Customer feedback details. |
| TPS-D-054 | Feedback Date | Date feedback was recorded. |
| TPS-D-055 | Next Action | Follow-up, site visit, revised search or other action. |

---

## 15. Roles and Responsibilities

| Role | Responsibilities |
|---|---|
| Real Estate Agent | Captures customer requirements, searches properties, evaluates matches and manages recommendations. |
| Sales Manager | Monitors search activity and supports agents with property matching decisions. |
| Operations Coordinator | Supports property information coordination and related operational updates where assigned. |
| Property Owner / Seller | Provides property-related information through the consultancy's established operating process. |
| Customer | Provides requirements, preferences and feedback on recommended properties. |
| System Administrator | Maintains property search configuration, controlled values and access permissions. |
| Business Analyst | Defines and maintains process and requirement specifications. |

### 15.1 Responsibility Principles

- Agents remain accountable for reviewing property recommendations.
- The platform supports search and matching but does not replace agent judgment.
- Property information must be traceable to its source where that information is captured.
- Customers may change their requirements over time.
- Search and recommendation history must remain available to authorized users.
- Property owners and external parties do not automatically receive system access under the initial scope.

---

## 16. Exception and Alternative Flow Management

| Exception ID | Scenario | Expected System / Business Response |
|---|---|---|
| TPS-EX-001 | Customer requirement is incomplete. | Request clarification or save as draft. |
| TPS-EX-002 | Budget range is invalid. | Display validation error. |
| TPS-EX-003 | Preferred location is unavailable in configured values. | Allow authorized selection or capture a controlled alternative. |
| TPS-EX-004 | No properties match the search criteria. | Display no-match result and allow criteria refinement. |
| TPS-EX-005 | Properties exist but none are currently available. | Distinguish unavailable inventory from no matching property. |
| TPS-EX-006 | Property information is incomplete. | Flag property for review and prevent unsupported recommendation claims. |
| TPS-EX-007 | Property availability changes during search. | Require availability revalidation before recommendation. |
| TPS-EX-008 | Property price changes after shortlisting. | Display updated information and flag the previous recommendation for review. |
| TPS-EX-009 | Property becomes unavailable after recommendation. | Flag recommendation and notify the responsible user where supported. |
| TPS-EX-010 | Customer changes budget or location. | Update requirement and initiate a revised search. |
| TPS-EX-011 | Customer rejects all recommended properties. | Capture feedback and refine search criteria. |
| TPS-EX-012 | Duplicate shortlist entries are attempted. | Identify existing property association and prevent unintended duplication. |
| TPS-EX-013 | Agent attempts to recommend an ineligible property. | Display validation warning or prevent recommendation according to policy. |
| TPS-EX-014 | Customer does not respond to recommendations. | Create or suggest a follow-up activity. |
| TPS-EX-015 | Customer requests additional property information. | Record request and initiate the appropriate follow-up. |
| TPS-EX-016 | Customer requests a site visit. | Initiate PG-009 using the selected property and customer reference. |
| TPS-EX-017 | Related customer or opportunity is closed. | Apply the agreed search and recommendation closure policy. |
| TPS-EX-018 | Property record is archived. | Remove it from active eligible search results while retaining historical references. |
| TPS-EX-019 | Search results cannot be retrieved. | Display an appropriate system error and allow retry. |
| TPS-EX-020 | Agent attempts to access an unauthorized customer requirement. | Restrict access according to permissions. |

---

## 17. Functional Capabilities

| Capability ID | Functional Capability | Description |
|---|---|---|
| TPS-FC-001 | Requirement Creation | Create customer property requirements. |
| TPS-FC-002 | Requirement Maintenance | Update existing customer preferences. |
| TPS-FC-003 | Transaction Intent Classification | Capture Buy or Rent intent. |
| TPS-FC-004 | Location Preference Management | Capture one or more preferred locations. |
| TPS-FC-005 | Budget Management | Record purchase or rental budget ranges. |
| TPS-FC-006 | Property Type and Configuration Selection | Capture required property categories and configurations. |
| TPS-FC-007 | Search Criteria Management | Apply customer-specific search filters. |
| TPS-FC-008 | Property Inventory Search | Retrieve eligible properties. |
| TPS-FC-009 | Search Result Filtering | Filter results by supported attributes. |
| TPS-FC-010 | Search Result Sorting | Sort results by selected attributes. |
| TPS-FC-011 | Matching Evaluation | Evaluate property suitability against requirements. |
| TPS-FC-012 | Match Classification | Display match categories based on approved rules. |
| TPS-FC-013 | Property Shortlisting | Add properties to customer-specific shortlists. |
| TPS-FC-014 | Property Comparison | Compare selected property attributes. |
| TPS-FC-015 | Recommendation Management | Create and manage property recommendations. |
| TPS-FC-016 | Recommendation Communication Tracking | Record recommendation communication details. |
| TPS-FC-017 | Customer Feedback Recording | Capture customer responses and comments. |
| TPS-FC-018 | Requirement Refinement | Update search criteria based on customer feedback. |
| TPS-FC-019 | Search History | Maintain previous search records. |
| TPS-FC-020 | Shortlist History | Maintain historical shortlist information. |
| TPS-FC-021 | Site Visit Initiation | Transfer interested properties to site visit management. |
| TPS-FC-022 | Follow-up Integration | Generate follow-up activities where required. |
| TPS-FC-023 | Property Availability Revalidation | Support review of current property availability. |
| TPS-FC-024 | Search and Matching Reporting | Provide operational search and recommendation reports. |

---

## 18. Process Controls

| Control ID | Control | Control Purpose |
|---|---|---|
| TPS-CTRL-001 | Customer requirement validation | Ensure requirements are sufficiently complete. |
| TPS-CTRL-002 | Transaction intent validation | Distinguish buying and renting requirements. |
| TPS-CTRL-003 | Budget range validation | Prevent invalid price ranges. |
| TPS-CTRL-004 | Location master data control | Maintain consistent location information. |
| TPS-CTRL-005 | Property inventory eligibility | Exclude archived or ineligible properties. |
| TPS-CTRL-006 | Property information completeness | Identify incomplete property records. |
| TPS-CTRL-007 | Availability verification | Prevent unsupported availability claims. |
| TPS-CTRL-008 | Mandatory criteria enforcement | Maintain essential customer requirements. |
| TPS-CTRL-009 | Match explanation | Make matching decisions understandable. |
| TPS-CTRL-010 | Agent recommendation review | Ensure recommendations are reviewed. |
| TPS-CTRL-011 | Shortlist relationship validation | Maintain valid property associations. |
| TPS-CTRL-012 | Recommendation communication tracking | Distinguish prepared from shared recommendations. |
| TPS-CTRL-013 | Customer feedback recording | Maintain feedback traceability. |
| TPS-CTRL-014 | Requirement change history | Retain previous customer preferences. |
| TPS-CTRL-015 | Search history retention | Preserve previous searches. |
| TPS-CTRL-016 | Property change review | Identify material property updates. |
| TPS-CTRL-017 | Site visit handoff validation | Transfer accurate customer and property references. |
| TPS-CTRL-018 | Access control | Restrict search and customer information access. |

---

## 19. Performance Measurement and KPIs

| KPI ID | KPI | Measurement Approach |
|---|---|---|
| TPS-KPI-001 | Requirement Record Completeness Rate | Complete requirement records ÷ total requirement records × 100. |
| TPS-KPI-002 | Average Property Search Time | Average time between search initiation and result retrieval or completion of manual evaluation, using a defined measurement boundary. |
| TPS-KPI-003 | Search Success Rate | Searches returning at least one eligible property ÷ total searches × 100. |
| TPS-KPI-004 | No-Match Search Rate | Searches returning no eligible property ÷ total searches × 100. |
| TPS-KPI-005 | Average Properties per Search | Total eligible property results ÷ total completed searches. |
| TPS-KPI-006 | Shortlist Creation Rate | Searches resulting in a shortlist ÷ completed searches × 100. |
| TPS-KPI-007 | Recommendation Rate | Searches resulting in at least one recommendation ÷ completed searches × 100. |
| TPS-KPI-008 | Customer Interest Rate | Recommendations receiving positive interest ÷ recommendations with recorded feedback × 100. |
| TPS-KPI-009 | Site Visit Conversion from Recommendation | Recommendations resulting in a site visit request ÷ recommendations shared × 100. |
| TPS-KPI-010 | Requirement Revision Rate | Requirements revised after initial capture ÷ total requirements × 100. |
| TPS-KPI-011 | Property Recommendation Rejection Rate | Recommendations rejected by customers ÷ recommendations with recorded feedback × 100. |
| TPS-KPI-012 | Property Availability Accuracy | Recommended properties confirmed available at the relevant verification point ÷ recommended properties checked × 100. |
| TPS-KPI-013 | Search Activity by Location | Number of searches grouped by preferred location. |
| TPS-KPI-014 | Demand by Configuration | Number of active requirements grouped by property configuration. |
| TPS-KPI-015 | Demand by Budget Range | Number of active requirements grouped by budget range. |

### KPI Governance

- Search success must be distinguished from customer satisfaction.
- Search results must be measured using eligible property records.
- Recommendation conversion must use a clearly defined reporting period.
- Availability accuracy requires an agreed verification point and source.
- Baselines and targets must be established using validated operational data.
- KPIs must not reward agents merely for generating large numbers of recommendations.

---

## 20. Integration with Other Process Groups

| Related Process Group | Integration | Information Exchanged |
|---|---|---|
| PG-001 – Property Acquisition and Management | Provides property inventory for searching and matching. | Property ID, price, location, configuration, availability and attributes. |
| PG-002 – Property Owner and Seller Management | Provides relevant owner and representative information where required for coordination. | Owner reference and property association. |
| PG-003 – Customer Management | Provides customer identity and contact information. | Customer ID and customer profile. |
| PG-004 – Enquiry Management | Provides initial property enquiry context. | Enquiry ID, transaction intent and customer requirement. |
| PG-005 – Lead and Opportunity Management | Provides qualified customer and transaction context. | Lead ID, opportunity ID and ownership. |
| PG-006 – Agent Assignment and Coordination | Supports identification of responsible agents. | Agent ID and assignment details. |
| PG-007 – Follow-up Management | Supports follow-up after recommendations and customer feedback. | Activity reference and next action. |
| PG-009 – Site Visit Management | Receives customer requests to view selected properties. | Customer ID, property ID and preferred visit details. |
| PG-010 – Negotiation Management | Receives relevant property and opportunity context when negotiations begin. | Property and opportunity references. |
| PG-012 – Management Reporting | Provides search and recommendation information for reporting. | Search volumes, results, shortlists and customer feedback. |

### 20.1 Key Handoffs

| Handoff ID | From | To | Handoff Event | Information |
|---|---|---|---|---|
| TPS-HO-001 | PG-003 | PG-008 | Customer requirement is ready for property search. | Customer ID and profile. |
| TPS-HO-002 | PG-004 | PG-008 | Property-related enquiry requires search. | Enquiry ID and initial preferences. |
| TPS-HO-003 | PG-005 | PG-008 | Qualified lead or opportunity requires property options. | Lead/opportunity reference and requirements. |
| TPS-HO-004 | PG-001 | PG-008 | Eligible property inventory is available. | Property details and availability. |
| TPS-HO-005 | PG-008 | PG-007 | Customer requires additional information or follow-up. | Recommendation and feedback details. |
| TPS-HO-006 | PG-008 | PG-009 | Customer requests a property viewing. | Customer, property and opportunity references. |
| TPS-HO-007 | PG-008 | PG-005 | Customer feedback affects opportunity progress. | Feedback and recommendation outcome. |
| TPS-HO-008 | PG-008 | PG-012 | Search and recommendation data becomes available for reporting. | Search, shortlist and recommendation records. |

---

## 21. AS-IS to To-Be Improvement Mapping

| AS-IS Observation / Potential Issue | To-Be Improvement | Expected Benefit |
|---|---|---|
| Customer requirements may be captured inconsistently. | Structured customer requirement records. | Better understanding of customer preferences. |
| Property information may be distributed across multiple records or sources. | Centralized property inventory search. | Easier property discovery. |
| Agents may manually filter properties. | Configurable search filters. | Reduced manual search effort. |
| Matching may depend heavily on individual agent judgment. | Transparent matching criteria and classifications. | More consistent evaluation. |
| Suitable options may not be organized for each customer. | Customer-specific shortlists. | Better recommendation management. |
| Property comparisons may be performed informally. | Structured comparison capability. | Better decision support. |
| Recommendations may not be tracked systematically. | Recommendation records and communication tracking. | Improved traceability. |
| Customer feedback may not influence subsequent searches consistently. | Structured feedback capture and requirement refinement. | More relevant recommendations. |
| Property availability may change after a recommendation. | Availability revalidation and update indicators. | Reduced risk of outdated recommendations. |
| Site visit coordination may require repeated information capture. | Direct handoff to PG-009. | Improved process continuity. |

---

## 22. Proposed User Experience Considerations

The following interface areas should support the process:

### 22.1 Customer Requirement Screen

Should allow the agent to:

- Select the customer.
- Choose Buy or Rent.
- Capture budget range.
- Select preferred locations.
- Select property type and configuration.
- Record mandatory and preferred criteria.
- Add notes.
- Save or update requirements.

### 22.2 Property Search Screen

Should provide:

- Search by property reference or keyword.
- Transaction intent filter.
- Location filter.
- Budget range.
- Property type and configuration.
- Area and furnishing filters.
- Availability and listing status.
- Additional property attributes.

### 22.3 Search Results Screen

Should display:

- Property reference.
- Property image, where available.
- Location.
- Property type.
- Configuration.
- Price or rent.
- Area.
- Availability information.
- Key amenities.
- Last updated date.
- Match classification, where supported.

### 22.4 Property Details Screen

Should provide:

- Property information.
- Property owner reference where access is permitted.
- Pricing details.
- Location.
- Property attributes.
- Availability information.
- Images and documents where available.
- Update history.
- Shortlist action.

### 22.5 Property Comparison Screen

Should allow agents to compare selected properties across common attributes.

### 22.6 Customer Shortlist Screen

Should display:

- Customer and requirement details.
- Selected properties.
- Shortlist status.
- Agent notes.
- Recommendation readiness.
- Historical changes.

### 22.7 Recommendation Screen

Should allow agents to:

- Select properties for recommendation.
- Add recommendation notes.
- Record communication details.
- Update recommendation status.
- Capture customer feedback.

### 22.8 Search and Matching Dashboard

Should display:

- Active requirements.
- Recent searches.
- Searches with no matching properties.
- Shortlists awaiting review.
- Recommendations awaiting feedback.
- Customer requests for additional options.
- Site visit requests generated from recommendations.

These interface areas are proposed capabilities and will be refined during solution design.

---

## 23. Non-Functional Considerations

| Category | Requirement Consideration |
|---|---|
| Security | Restrict customer and property information according to user permissions. |
| Performance | Support efficient property searches and filtering. |
| Data Integrity | Maintain valid relationships among customers, requirements, properties and recommendations. |
| Usability | Provide clear search filters and understandable results. |
| Auditability | Preserve requirement, shortlist and recommendation history. |
| Reliability | Ensure search results are based on available inventory records. |
| Data Quality | Highlight incomplete and outdated property information. |
| Scalability | Support increasing property inventory and customer requirements. |
| Maintainability | Allow authorized updates to property categories and search attributes. |
| Compatibility | Support the agreed web browsers and devices for the platform. |

---

## 24. Dependencies

| Dependency ID | Dependency | Related Process / Area |
|---|---|---|
| TPS-DEP-001 | Customer records must be available for requirement association. | PG-003 |
| TPS-DEP-002 | Enquiry information must be available where search originates from an enquiry. | PG-004 |
| TPS-DEP-003 | Lead and opportunity records must support requirement association. | PG-005 |
| TPS-DEP-004 | Agent records must be available for responsibility assignment. | PG-006 |
| TPS-DEP-005 | Property inventory must contain searchable attributes. | PG-001 |
| TPS-DEP-006 | Property availability information must be maintained. | PG-001 |
| TPS-DEP-007 | Owner and property relationships must be maintained where relevant. | PG-002 |
| TPS-DEP-008 | Follow-up activity capability must be available for customer communication. | PG-007 |
| TPS-DEP-009 | Site visit management must accept property and customer references. | PG-009 |
| TPS-DEP-010 | Search and recommendation records must be available for reporting. | PG-012 |
| TPS-DEP-011 | Controlled master data must exist for locations, configurations and property types. | Platform Configuration |
| TPS-DEP-012 | User permissions must support access to customer and property records. | PG-013 |

---

## 25. Assumptions

| Assumption ID | Assumption | Validation Requirement |
|---|---|---|
| TPS-ASM-001 | The initial release focuses on residential property buying and renting. | Confirm business scope. |
| TPS-ASM-002 | Agents are responsible for capturing customer requirements. | Confirm responsibility. |
| TPS-ASM-003 | Property inventory is the primary source for internal property searches. | Confirm inventory governance. |
| TPS-ASM-004 | Customer requirements may contain both mandatory and flexible preferences. | Confirm requirement classification. |
| TPS-ASM-005 | A customer may have multiple property requirements over time. | Confirm relationship model. |
| TPS-ASM-006 | A property may be recommended to multiple customers. | Confirm recommendation model. |
| TPS-ASM-007 | The initial release will use rule-based matching. | Confirm solution scope. |
| TPS-ASM-008 | Agents will review properties before sharing recommendations. | Confirm operating policy. |
| TPS-ASM-009 | Property availability may change and requires periodic verification. | Confirm verification process. |
| TPS-ASM-010 | Actual recommendation communication may initially occur outside the platform. | Confirm communication requirements. |
| TPS-ASM-011 | Customers may revise preferences during the search lifecycle. | Confirm requirement maintenance policy. |
| TPS-ASM-012 | Site visit requests will be handled by PG-009. | Confirm process handoff. |

---

## 26. Constraints

| Constraint ID | Constraint | Impact |
|---|---|---|
| TPS-CON-001 | Actual property inventory volume and data quality are not confirmed. | Search performance and completeness require validation. |
| TPS-CON-002 | Property availability update frequency is not established. | Availability accuracy controls require definition. |
| TPS-CON-003 | Approved matching weights and thresholds are not available. | Numeric match scoring remains out of scope for initial design. |
| TPS-CON-004 | External property portal integrations are not confirmed. | Search is limited to accessible internal inventory. |
| TPS-CON-005 | Geospatial search capability is not confirmed. | Location search may initially use configured location values. |
| TPS-CON-006 | Automated customer communication is not confirmed. | Recommendation sharing may require manual communication. |
| TPS-CON-007 | Historical customer requirements may not be available in a structured format. | Migration and historical analysis requirements remain open. |
| TPS-CON-008 | Legal and technical property verification are outside the platform's defined consultancy role. | Matching cannot be presented as a property certification. |

---

## 27. Open Questions for Business Validation

| Question ID | Open Question | Area |
|---|---|---|
| TPS-OQ-001 | Which residential property types must be supported initially? | Property Classification |
| TPS-OQ-002 | Which locations should be available in the initial search master data? | Location |
| TPS-OQ-003 | Should customers be allowed to specify multiple preferred locations? | Requirement Capture |
| TPS-OQ-004 | Which customer requirements are mandatory for search? | Search Criteria |
| TPS-OQ-005 | Should budget flexibility be captured as a percentage, range or descriptive option? | Budget |
| TPS-OQ-006 | Which property attributes must be searchable in the initial release? | Search |
| TPS-OQ-007 | Should the search support exact matches only or alternative matches as well? | Matching |
| TPS-OQ-008 | Which property fields must be complete before a property can appear in search results? | Data Quality |
| TPS-OQ-009 | How frequently should property availability be confirmed? | Availability |
| TPS-OQ-010 | Should the system display a match category to agents? | Matching |
| TPS-OQ-011 | Should numeric matching scores be considered in a later release? | Matching |
| TPS-OQ-012 | Which criteria should be mandatory and which should be flexible? | Matching |
| TPS-OQ-013 | Should agents be able to create multiple shortlists for one customer requirement? | Shortlisting |
| TPS-OQ-014 | Should customers receive recommendations through an automated communication channel? | Communication |
| TPS-OQ-015 | Which recommendation communication methods are approved? | Communication |
| TPS-OQ-016 | Should customer feedback be captured using predefined values, free text or both? | Feedback |
| TPS-OQ-017 | Should property price changes automatically flag existing recommendations? | Property Updates |
| TPS-OQ-018 | What should happen when a recommended property becomes unavailable? | Availability |
| TPS-OQ-019 | Should customers be able to view or manage their own shortlists in a later release? | Future Scope |
| TPS-OQ-020 | Which search and recommendation reports are required by management? | Reporting |
| TPS-OQ-021 | Should search history be retained indefinitely or according to a defined retention policy? | Data Governance |
| TPS-OQ-022 | Should the system support map-based property search in a future release? | Future Enhancement |

---

## 28. Traceability

| Related Reference | Relationship |
|---|---|
| PC-PI-002 | Addresses potential challenges involving property information discovery and customer engagement. |
| PC-PI-003 | Supports customer service, property information management and operational efficiency objectives. |
| PC-PI-005 | Aligns with the defined Property Search and Matching functional scope. |
| PC-BAP-001 | Follows the agreed Business Analysis Approach. |
| PC-BAP-005 | Applies requirements traceability and change management principles. |
| PC-PA-001 | Aligns with PG-008 and process IDs PR-029 to PR-032. |
| PC-PA-017 | Uses the AS-IS Property Search and Matching analysis as the current-state reference. |
| PC-PA-029 | Follows the To-Be business process framework. |
| PC-PA-032 | Uses customer information and relationship management capabilities. |
| PC-PA-034 | Uses lead and opportunity context for property search activities. |
| PC-PA-036 | Integrates follow-up activities for customer communication and next actions. |

---

## 29. Entry and Exit Criteria

### 29.1 Process Entry Criteria

The process may begin when:

- A customer expresses a property requirement.
- An enquiry or lead requires property options.
- An opportunity requires additional property recommendations.
- An existing customer updates property preferences.
- An agent initiates a search for suitable properties.

### 29.2 Requirement Capture Exit Criteria

Requirement capture is complete when:

- The customer is identified.
- Transaction intent is recorded.
- Minimum search criteria are available.
- Mandatory and preferred criteria are distinguished.
- The requirement is saved and linked to the appropriate business record.

### 29.3 Search and Matching Exit Criteria

Search and matching is complete when:

- Search criteria are validated.
- Eligible properties have been retrieved or a no-match result is recorded.
- Relevant properties have been evaluated.
- Suitable properties have been shortlisted or the absence of suitable options is documented.

### 29.4 Recommendation Exit Criteria

Recommendation handling is complete when:

- Selected properties have been recorded.
- Recommendation details have been saved.
- Communication status is accurately recorded.
- Customer feedback has been captured where available.
- The next action is identified.

### 29.5 Process Closure Criteria

The search activity may be closed when:

- The customer no longer requires property search assistance.
- The requirement is withdrawn.
- The related opportunity is closed.
- The search is formally paused or discontinued.
- The customer progresses to another relevant process stage.

All historical requirement, search, shortlist and recommendation records must remain available according to the applicable retention policy.

---

## 30. Expected Business Benefits

The proposed future-state process is expected to support:

1. More consistent capture of customer property requirements.
2. Centralized access to property inventory.
3. Reduced manual effort in searching for suitable properties.
4. Better visibility into property suitability.
5. More structured property comparison.
6. Customer-specific property shortlists.
7. Improved traceability of recommendations.
8. Better use of customer feedback.
9. More efficient transition from recommendations to site visits.
10. Improved reporting on property demand and recommendation outcomes.
11. Better visibility into unavailable and unsuitable property options.
12. Improved continuity across agent handovers.

Benefits should be evaluated after implementation using agreed baselines and business-approved targets.

---

## 31. Validation and Approval

### 31.1 Validation Checklist

| Validation Area | Validation Status |
|---|---|
| Supported property types | Proposed – Pending validation |
| Customer requirement fields | Proposed – Pending validation |
| Buy and Rent classification | Proposed – Pending validation |
| Location master data | Pending business validation |
| Budget capture and flexibility | Pending business validation |
| Mandatory and preferred criteria | Proposed – Pending validation |
| Search filters | Proposed – Pending validation |
| Property eligibility rules | Pending business validation |
| Matching classifications | Proposed – Pending validation |
| Numeric match scoring | Future consideration |
| Shortlist structure | Proposed – Pending validation |
| Property comparison attributes | Proposed – Pending validation |
| Recommendation statuses | Proposed – Pending validation |
| Customer feedback values | Proposed – Pending validation |
| Availability verification policy | Pending business validation |
| Site visit handoff | Pending process validation |
| Search and recommendation KPIs | Proposed – Pending validation |

### 31.2 Review and Approval

| Role | Name | Status | Date |
|---|---|---|---|
| Business Analyst | Rushikesh Gaikwad | Prepared | 06 December 2026 |
| Business Owner / Sponsor | To be confirmed | Pending Review | TBD |
| Sales Manager | To be confirmed | Pending Review | TBD |
| Project Manager / Delivery Lead | To be confirmed | Pending Review | TBD |

---

## 32. Conclusion

The proposed To-Be Property Search and Matching process establishes a structured approach for converting customer requirements into relevant property recommendations.

It introduces standardized requirement capture, centralized inventory search, configurable filtering, transparent matching principles, customer-specific shortlists, property comparison, recommendation tracking and customer feedback management.

The process also establishes clear integration points with Customer Management, Lead and Opportunity Management, Follow-up Management and Site Visit Management.

The design will serve as the future-state business reference for requirements elaboration, process diagrams, user stories and solution development.

**Next Process Design:** To-Be Site Visit Management Process Design (PG-009).
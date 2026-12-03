# AS-IS Property Search and Matching Process Analysis

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document ID | PC-PA-017 |
| Document Name | AS-IS Property Search and Matching Process Analysis |
| Document Version | 1.0 |
| Process Group | PG-008 – Property Search and Matching |
| Related Process IDs | PR-029, PR-030, PR-031, PR-032 |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Role | Business Analyst |
| Date | 01 December 2026 |
| Document Status | Draft – For Analysis and Validation |
| Review Status | Pending |
| Approval Status | Not Approved – Simulated Case Study |
| Related Process Analysis | PC-PA-009 – AS-IS Customer Management Process Analysis |
| Related Property Analysis | PC-PA-015 – AS-IS Property Acquisition and Management Process Analysis |
| Related Process Framework | PC-PA-001 – Business Process Inventory and Analysis Framework |

---

## 1. Purpose

The purpose of this document is to analyze the proposed AS-IS Property Search and Matching process within Vaishnavi Realty.

The process focuses on understanding a buyer's or tenant's property requirements, identifying potentially suitable properties, evaluating available options, preparing a shortlist, sharing recommendations and recording customer feedback.

Property Search and Matching acts as an important connection between two business information areas:

- Customer requirements and preferences.
- Property information, listing status and availability.

The analysis aims to:

1. Understand how property requirements may be received and interpreted.
2. Identify how customer preferences are captured and translated into search criteria.
3. Examine how agents identify suitable properties from the available inventory.
4. Understand how property suitability is assessed.
5. Analyze how shortlisted properties are shared with customers.
6. Identify how customer feedback influences subsequent matching activities.
7. Identify potential process gaps, risks, information dependencies and improvement opportunities.
8. Establish a baseline for future To-Be process design.

**Case study qualification:** This document represents a hypothetical AS-IS reference model developed for the PropConnect portfolio project. It does not claim that the described workflow has been observed, confirmed or approved by actual Vaishnavi Realty stakeholders.

## 2. Business Context

Property Search and Matching is a core activity within a residential real estate consultancy.

Customers generally approach a consultancy with a property requirement. Their expectations may include:

- Preferred location or locality.
- Property type.
- Budget or expected rental range.
- Number of bedrooms or configuration.
- Preferred area or size.
- Purchase or rental requirement.
- Amenities and facilities.
- Possession or occupancy expectations.
- Other personal or property-specific preferences.

The consultancy must interpret these requirements and identify properties that may satisfy the customer's expectations.

The process is dependent on the quality and availability of customer and property information.

### 2.1 Business Scenario

For this simulated case study, the following scenario is considered:

A buyer or tenant approaches Vaishnavi Realty with a residential property requirement. The requirement is captured by an agent and may be associated with an existing customer profile.

The agent reviews the customer's preferences and searches the available property inventory. Potentially suitable properties are evaluated based on their location, price, configuration, property type, availability and other relevant characteristics.

The agent prepares a shortlist and communicates suitable options to the customer. Customer feedback is recorded and may result in refined search criteria, additional property recommendations or progression to site visit scheduling.

### 2.2 Process Importance

Effective property matching may contribute to:

- Reduced effort in identifying suitable properties.
- Better customer experience.
- More relevant property recommendations.
- Improved agent productivity.
- Better utilization of available property inventory.
- Increased visibility into customer requirements.
- More effective coordination with site visit and follow-up activities.

These are intended business outcomes, not measured results.

---

## 3. Process Identification

The Property Search and Matching process group is identified as PG-008 in the Business Process Inventory and Analysis Framework.

| Process ID | Process Name | Description |
|---|---|---|
| PR-029 | Customer Requirement Capture and Search Criteria Definition | Understand and document the customer's property requirements and preferences |
| PR-030 | Property Search and Candidate Identification | Identify potentially suitable properties from the available property inventory |
| PR-031 | Property Evaluation and Shortlisting | Assess candidate properties against customer requirements and prepare a shortlist |
| PR-032 | Property Recommendation and Match Feedback Management | Share shortlisted properties with the customer and record feedback for further action |

### 3.1 Process Objective

To identify and recommend residential properties that align with customer requirements by using structured customer preferences and available property information.

### 3.2 Process Owner

**Proposed Process Owner:** Sales Manager

The Sales Manager is assumed to provide oversight of property matching practices, agent coordination and process performance. This responsibility requires stakeholder validation.

### 3.3 Primary Participants

- Buyer.
- Tenant.
- Real Estate Agent.
- Sales Manager.
- Operations Coordinator.
- Property Owner/Seller, where clarification or availability confirmation is required.

---

## 4. Process Scope and Boundaries

### 4.1 In-Scope Activities

The analysis covers:

1. Receipt of a property requirement.
2. Retrieval or verification of customer information.
3. Capture of property preferences.
4. Definition of search criteria.
5. Review of property inventory.
6. Identification of candidate properties.
7. Verification of relevant property information and availability.
8. Evaluation of property suitability.
9. Preparation of a property shortlist.
10. Sharing recommendations with the customer.
11. Recording customer feedback.
12. Refinement of search criteria.
13. Handoff to Site Visit Management where the customer wishes to inspect a property.
14. Recording of no-match or unsuccessful search outcomes.

### 4.2 Out-of-Scope Activities

The following activities are covered by separate process areas:

| Activity | Related Process |
|---|---|
| Customer registration and profile maintenance | PG-003 – Customer Management |
| Initial enquiry registration and assignment | PG-004 – Enquiry Management |
| Lead qualification and opportunity progression | PG-005 – Lead and Opportunity Management |
| Agent assignment and workload management | PG-006 – Agent Assignment and Coordination |
| Follow-up scheduling and execution | PG-007 – Follow-up Management |
| Property registration and listing maintenance | PG-001 – Property Acquisition and Management |
| Physical property inspection scheduling and execution | PG-009 – Site Visit Management |
| Price negotiation and offer management | PG-010 – Negotiation Management |
| Sale or rental transaction completion | PG-011 – Transaction Management |

### 4.3 Process Trigger

The process may be triggered when:

- A buyer expresses a requirement to purchase a residential property.
- A tenant expresses a requirement to rent a residential property.
- An existing customer submits a new or revised property requirement.
- An agent identifies the need to perform a property search for an active customer opportunity.
- A previous search needs to be repeated because of new property availability or changed customer preferences.

### 4.4 Process End Conditions

The process may reach one of the following outcomes:

- Suitable property recommendations are shared with the customer.
- Customer selects a property for a site visit.
- Customer requests further alternatives.
- Search criteria are revised.
- No suitable property is identified.
- Customer temporarily suspends the requirement.
- Customer withdraws or closes the requirement.
- Search remains active pending additional property availability or customer clarification.

---

## 5. Stakeholder and Role Analysis

The following roles are proposed for the simulated process model.

| Stakeholder ID | Stakeholder | Process Responsibility |
|---|---|---|
| STK-001 | Business Owner / Sponsor | Provides business direction and oversight |
| STK-002 | Sales Manager | Oversees matching practices and resolves escalations |
| STK-003 | Real Estate Agent | Understands requirements, searches properties and communicates recommendations |
| STK-004 | Operations Coordinator | Supports property and customer information maintenance |
| STK-010 | Property Owner / Seller | Provides property information and availability clarification |
| STK-011 | Buyer | Communicates purchase requirements and evaluates recommendations |
| STK-012 | Tenant | Communicates rental requirements and evaluates recommendations |
| STK-005 | Business Analyst | Analyzes the process and documents requirements; not an operational process participant |

### 5.1 Role Responsibilities

**Real Estate Agent**

- Understand the customer's property expectations.
- Capture and clarify requirements.
- Define search criteria.
- Identify candidate properties.
- Assess potential suitability.
- Communicate recommendations.
- Record customer feedback.
- Coordinate next steps.

**Sales Manager**

- Provide oversight of search and matching activities.
- Support complex or escalated requirements.
- Help resolve cases where suitable properties are difficult to identify.
- Review process performance and exceptions.

**Operations Coordinator**

- Support retrieval and maintenance of customer and property information.
- Help identify missing or inconsistent property data.
- Assist with information updates where required.

**Buyer / Tenant**

- Communicate property preferences and constraints.
- Review recommended properties.
- Provide feedback on suitability.
- Confirm whether a property should progress to a site visit.

**Property Owner / Seller**

- Clarify property details when required.
- Confirm availability or material changes where necessary.

---

## 6. Process Inputs and Outputs

### 6.1 Inputs

| Input ID | Input | Source |
|---|---|---|
| PSM-IN-001 | Customer identity and contact information | Customer Management |
| PSM-IN-002 | Customer property requirement | Buyer / Tenant |
| PSM-IN-003 | Preferred location or locality | Buyer / Tenant |
| PSM-IN-004 | Budget or expected rental range | Buyer / Tenant |
| PSM-IN-005 | Property type and configuration preference | Buyer / Tenant |
| PSM-IN-006 | Preferred property size or area | Buyer / Tenant |
| PSM-IN-007 | Purchase or rental requirement | Buyer / Tenant |
| PSM-IN-008 | Property inventory | Property Acquisition and Management |
| PSM-IN-009 | Property pricing information | Property Acquisition and Management |
| PSM-IN-010 | Property availability status | Property Acquisition and Management |
| PSM-IN-011 | Property features and amenities | Property Acquisition and Management |
| PSM-IN-012 | Previous search results and customer feedback | Previous matching activity |
| PSM-IN-013 | Active lead or opportunity context | Lead and Opportunity Management |

### 6.2 Outputs

| Output ID | Output | Recipient / Destination |
|---|---|---|
| PSM-OUT-001 | Captured customer property requirement | Customer / Agent |
| PSM-OUT-002 | Defined search criteria | Agent |
| PSM-OUT-003 | Candidate property list | Agent |
| PSM-OUT-004 | Evaluated property options | Agent |
| PSM-OUT-005 | Property shortlist | Buyer / Tenant |
| PSM-OUT-006 | Property recommendation communication | Buyer / Tenant |
| PSM-OUT-007 | Customer feedback | Agent |
| PSM-OUT-008 | Revised search criteria | Agent |
| PSM-OUT-009 | Site visit request or handoff | Site Visit Management |
| PSM-OUT-010 | No-match or pending-search outcome | Agent / Sales Manager |
| PSM-OUT-011 | Updated matching activity history | Internal business records |

---

## 7. Detailed AS-IS Process Workflow

The following workflow represents a proposed operational sequence.

### Stage 1: Receive Customer Property Requirement

The process begins when a buyer or tenant communicates a property requirement to the real estate agent.

The requirement may be received through an enquiry, an existing customer interaction or a follow-up conversation.

The agent identifies the customer and retrieves the relevant customer information where available.

If the customer is not already registered, customer registration or profile creation is handled through the Customer Management process.

**Expected activity:**

1. Receive the property requirement.
2. Identify the customer.
3. Retrieve the customer profile.
4. Confirm whether the requirement relates to purchase or rental.
5. Determine whether the requirement is new or an update to an existing requirement.

**Expected output:** Customer requirement ready for detailed capture.

### Stage 2: Capture and Clarify Customer Requirements

The agent discusses the customer's expectations and captures relevant search preferences.

Potential requirement attributes include:

- Preferred location.
- Preferred localities or acceptable alternatives.
- Minimum and maximum budget.
- Purchase or rental preference.
- Property type.
- Bedroom configuration.
- Preferred area or size.
- Furnishing preference.
- Parking requirement.
- Amenities.
- Floor preference, where relevant.
- Possession or occupancy expectations.
- Special requirements.
- Non-negotiable conditions.

The agent may need to clarify ambiguous or conflicting preferences.

For example, a customer may indicate a preferred locality and budget that do not align with the currently available inventory. The agent may clarify whether location or budget is more flexible.

**Expected output:** A sufficiently clear customer requirement profile.

### Stage 3: Define Search Criteria

The captured requirement is translated into search criteria.

The agent identifies:

- Mandatory criteria.
- Preferred criteria.
- Flexible criteria.
- Exclusion criteria.

A distinction should be made between mandatory requirements and preferences.

For example:

| Requirement Type | Illustrative Example |
|---|---|
| Mandatory | Residential property |
| Mandatory | Purchase requirement |
| Mandatory | Maximum budget |
| Preferred | Specific locality |
| Preferred | Covered parking |
| Flexible | Furnishing preference |
| Exclusion | Property outside acceptable locations |

These examples are illustrative and not confirmed client policies.

If important information remains unclear, the agent may return to the customer for clarification.

**Expected output:** Defined search criteria.

### Stage 4: Search Available Property Inventory

The agent searches the available property inventory using the defined criteria.

Potential search attributes include:

- Property location.
- Property type.
- Configuration.
- Price.
- Area.
- Furnishing.
- Amenities.
- Availability.
- Transaction type.
- Property status.

The agent may search using existing records, internal lists or other information sources.

For this simulated reference model, the exact tools and channels used by the business are not confirmed.

The agent identifies candidate properties that appear to meet the customer's requirements.

**Expected output:** Initial candidate property list.

### Stage 5: Verify Candidate Property Information

Before recommending a property, the agent reviews its relevant information.

The review may include:

- Property identity.
- Location.
- Configuration.
- Price or rental amount.
- Area and features.
- Availability status.
- Property condition or other relevant information.
- Owner or seller instructions.
- Information completeness.

Where important information is missing or outdated, the agent may request clarification from the Operations Coordinator, Property Owner or Seller.

A property with uncertain availability should not be represented as definitively available without confirmation.

**Expected output:** Candidate properties with reviewed information.

### Stage 6: Evaluate Property Suitability

The agent compares each candidate property against the customer's search criteria.

The evaluation may consider:

1. Whether mandatory criteria are satisfied.
2. Whether the property falls within the budget.
3. Whether the location is acceptable.
4. Whether the configuration is suitable.
5. Whether required features are available.
6. Whether the property is available for the intended transaction.
7. Whether the property information is sufficiently reliable.

A property that fails a mandatory requirement may be excluded or presented only after the customer agrees to relax that requirement.

A property that satisfies mandatory criteria but differs on preferred attributes may still be considered as an alternative.

**Expected output:** Evaluated candidate property set.

### Stage 7: Prepare Property Shortlist

The agent prepares a shortlist from the evaluated candidate properties.

The shortlist may include:

- Property reference.
- Property location.
- Property type.
- Configuration.
- Price or rental amount.
- Area.
- Important features.
- Availability information.
- Reasons for considering the property.
- Known limitations or differences from the customer's preferences.

The agent may prioritize properties according to suitability and customer preference.

No automated scoring algorithm is assumed in this AS-IS model.

**Expected output:** Customer-specific property shortlist.

### Stage 8: Share Recommendations with Customer

The agent communicates shortlisted properties to the buyer or tenant.

The recommendations may be shared through the communication channels used by the business.

The customer reviews the available options and may:

- Express interest.
- Reject a property.
- Request additional details.
- Ask for alternative properties.
- Request a site visit.
- Revise the original requirement.
- Temporarily suspend the search.

The exact communication channels require stakeholder validation.

**Expected output:** Customer response or feedback.

### Stage 9: Record Customer Feedback

The agent records the customer's response against the recommended property or search activity.

Feedback may include:

- Interested.
- Not interested.
- Price too high.
- Location unsuitable.
- Configuration unsuitable.
- Features missing.
- Property unavailable.
- Requires more information.
- Wants to inspect the property.
- Requests alternative options.

The feedback is used to determine the next action.

**Expected output:** Recorded feedback and next action.

### Stage 10: Determine Next Process Action

Based on customer feedback, the agent determines the appropriate next step.

| Customer Response | Potential Next Action |
|---|---|
| Interested in property | Initiate Site Visit Management |
| Requests additional details | Obtain and share clarification |
| Rejects property | Record reason and continue search |
| Requests alternatives | Refine criteria or identify additional properties |
| Revises budget or location | Update search criteria |
| No suitable property identified | Keep search pending or escalate |
| Customer suspends requirement | Update requirement status |
| Customer withdraws requirement | Record closure or withdrawal according to the applicable process |

Where the customer selects a property for inspection, the process hands off to Site Visit Management.

Where the customer requests further alternatives, the workflow returns to search criteria refinement or property identification.

### Stage 11: Refine Search and Repeat Matching

If the initial shortlist does not meet customer expectations, the agent reviews the feedback and refines the search criteria.

The agent may:

- Modify location preferences.
- Revisit the budget range.
- Consider alternative configurations.
- Include additional property features.
- Remove non-essential preferences.
- Search for newly available properties.

The search and matching cycle may repeat until a suitable property is identified, the customer suspends the requirement or the search is closed.

**Expected output:** Updated property shortlist or documented search outcome.

---

## 8. Decision Gateway Analysis

| Gateway ID | Decision Point | Positive Path | Negative / Alternate Path |
|---|---|---|---|
| PSM-DEC-001 | Is the customer identified? | Retrieve customer profile | Initiate customer registration through PG-003 |
| PSM-DEC-002 | Is the requirement sufficiently clear? | Define search criteria | Request clarification |
| PSM-DEC-003 | Are mandatory search criteria defined? | Begin property search | Clarify mandatory requirements |
| PSM-DEC-004 | Are candidate properties available? | Review candidate properties | Record no-match outcome |
| PSM-DEC-005 | Is candidate property information reliable and sufficiently complete? | Evaluate suitability | Request clarification or exclude candidate temporarily |
| PSM-DEC-006 | Does the property satisfy mandatory criteria? | Consider for shortlist | Exclude or seek customer approval for relaxed criteria |
| PSM-DEC-007 | Is the property available for the intended transaction? | Continue recommendation preparation | Exclude, hold or reconfirm availability |
| PSM-DEC-008 | Is the customer interested in the recommendation? | Progress to next action | Record rejection and refine search |
| PSM-DEC-009 | Does the customer request a site visit? | Handoff to PG-009 | Continue matching or information sharing |
| PSM-DEC-010 | Does the customer want alternative properties? | Repeat search cycle | Retain current outcome or close search |
| PSM-DEC-011 | Is the requirement still active? | Continue search and matching | Suspend or close the requirement |

---

## 9. Proposed Search Requirement Status Model

The following status model is proposed for analysis. It is not a confirmed existing client status configuration.

| Status ID | Status | Description |
|---|---|---|
| PSM-STS-001 | Requirement Received | Initial property requirement has been received |
| PSM-STS-002 | Requirement Under Clarification | Additional information is required |
| PSM-STS-003 | Criteria Defined | Search criteria have been documented |
| PSM-STS-004 | Search in Progress | Candidate properties are being identified |
| PSM-STS-005 | Candidates Identified | Potentially suitable properties have been found |
| PSM-STS-006 | Under Evaluation | Candidate properties are being assessed |
| PSM-STS-007 | Shortlist Prepared | Properties have been shortlisted |
| PSM-STS-008 | Recommendations Shared | Shortlist has been communicated |
| PSM-STS-009 | Awaiting Customer Feedback | Customer response is pending |
| PSM-STS-010 | Criteria Revision Required | Customer feedback requires changes to criteria |
| PSM-STS-011 | Site Visit Requested | Customer has requested an inspection |
| PSM-STS-012 | No Suitable Match | No suitable property has been identified |
| PSM-STS-013 | Search On Hold | Search is temporarily suspended |
| PSM-STS-014 | Requirement Closed | Search requirement has been closed |

### 9.1 Status Governance Considerations

- Search status and customer status should be treated as separate concepts.
- A customer may have multiple property requirements.
- A single requirement may produce multiple search cycles and shortlists.
- A property recommendation should be traceable to the customer requirement that generated it.
- A site visit request should be managed through Site Visit Management.
- Search closure should not automatically imply that the customer relationship has ended.

---

## 10. Proposed Business Rules

| Rule ID | Business Rule | Rationale |
|---|---|---|
| PSM-BR-001 | Property searches should be associated with an identifiable customer or customer requirement. | Maintain traceability |
| PSM-BR-002 | A requirement should identify whether it relates to purchase or rental. | Support appropriate matching |
| PSM-BR-003 | Mandatory criteria should be distinguished from preferred criteria. | Avoid inappropriate matching |
| PSM-BR-004 | Budget should be captured with an appropriate minimum and/or maximum value where applicable. | Improve search accuracy |
| PSM-BR-005 | Location preferences should be recorded at an appropriate level of detail. | Improve location relevance |
| PSM-BR-006 | Property candidates should be evaluated against the customer's mandatory criteria. | Support suitability assessment |
| PSM-BR-007 | Property availability should be considered before recommending a property as available. | Reduce inaccurate recommendations |
| PSM-BR-008 | Material missing property information should be identified before recommendation. | Improve information reliability |
| PSM-BR-009 | Customer feedback should be associated with the relevant recommendation or property. | Maintain feedback traceability |
| PSM-BR-010 | A customer-requested site visit should be handed off to Site Visit Management. | Maintain process separation |
| PSM-BR-011 | Revised customer preferences should be reflected in the search criteria. | Support repeat matching |
| PSM-BR-012 | A no-match outcome should be distinguishable from a closed requirement. | Improve reporting |
| PSM-BR-013 | Search results should not be treated as confirmed customer interest. | Avoid inaccurate lead progression |
| PSM-BR-014 | Any property availability uncertainty should be communicated appropriately. | Support transparent recommendations |
| PSM-BR-015 | Search history and previous recommendations should remain traceable where required. | Support continuity |
| PSM-BR-016 | Property matching should not assume an automated recommendation or scoring mechanism unless explicitly established. | Avoid unsupported process assumptions |

All rules are proposed and require validation.

---

## 11. Data and Information Requirements

### 11.1 Customer Requirement Data

| Data ID | Data Attribute | Description |
|---|---|---|
| PSM-D-001 | Requirement Reference | Unique identifier for the property requirement |
| PSM-D-002 | Customer Reference | Associated customer identifier |
| PSM-D-003 | Customer Name | Name of the buyer or tenant |
| PSM-D-004 | Customer Contact | Relevant communication details |
| PSM-D-005 | Requirement Type | Purchase or rental |
| PSM-D-006 | Property Type | Apartment, flat, villa or other residential type |
| PSM-D-007 | Preferred Location | Primary preferred locality |
| PSM-D-008 | Alternative Locations | Additional acceptable locations |
| PSM-D-009 | Minimum Budget | Lower budget boundary, where applicable |
| PSM-D-010 | Maximum Budget | Upper budget boundary |
| PSM-D-011 | Preferred Configuration | Required bedroom or room configuration |
| PSM-D-012 | Minimum Area | Minimum acceptable area, where applicable |
| PSM-D-013 | Maximum Area | Maximum acceptable area, where applicable |
| PSM-D-014 | Furnishing Preference | Furnished, semi-furnished or unfurnished |
| PSM-D-015 | Parking Requirement | Parking preference or requirement |
| PSM-D-016 | Amenities | Required or preferred facilities |
| PSM-D-017 | Possession / Occupancy Expectation | Expected availability timeframe |
| PSM-D-018 | Mandatory Criteria | Non-negotiable customer conditions |
| PSM-D-019 | Preferred Criteria | Desirable but flexible conditions |
| PSM-D-020 | Exclusion Criteria | Conditions that disqualify a property |
| PSM-D-021 | Requirement Status | Current status of the requirement |
| PSM-D-022 | Requirement Created Date | Date the requirement was recorded |
| PSM-D-023 | Last Updated Date | Most recent requirement update |
| PSM-D-024 | Assigned Agent | Agent responsible for matching |
| PSM-D-025 | Additional Notes | Other relevant customer preferences |

### 11.2 Property Matching Data

| Data ID | Data Attribute | Description |
|---|---|---|
| PSM-D-026 | Property Reference | Unique property identifier |
| PSM-D-027 | Property Location | Property locality and address information |
| PSM-D-028 | Property Type | Type of residential property |
| PSM-D-029 | Property Configuration | Bedroom and room configuration |
| PSM-D-030 | Property Price | Asking price or rental amount |
| PSM-D-031 | Property Area | Relevant area measurement |
| PSM-D-032 | Furnishing Status | Property furnishing information |
| PSM-D-033 | Amenities | Available property features |
| PSM-D-034 | Availability Status | Current property availability |
| PSM-D-035 | Transaction Type | Sale or rental |
| PSM-D-036 | Property Listing Status | Current listing lifecycle status |
| PSM-D-037 | Owner / Seller Reference | Associated property owner |
| PSM-D-038 | Last Availability Confirmation | Date of latest availability confirmation |
| PSM-D-039 | Property Information Completeness | Whether required information is available |

### 11.3 Matching and Recommendation Data

| Data ID | Data Attribute | Description |
|---|---|---|
| PSM-D-040 | Search Reference | Identifier for a particular search activity |
| PSM-D-041 | Search Date | Date the search was performed |
| PSM-D-042 | Search Criteria Version | Criteria used for that search cycle |
| PSM-D-043 | Candidate Property Reference | Property identified as a potential match |
| PSM-D-044 | Mandatory Criteria Result | Whether mandatory criteria are satisfied |
| PSM-D-045 | Preferred Criteria Result | Summary of preferred criteria alignment |
| PSM-D-046 | Suitability Remarks | Agent's evaluation comments |
| PSM-D-047 | Shortlist Reference | Identifier for a prepared shortlist |
| PSM-D-048 | Recommendation Date | Date the recommendation was shared |
| PSM-D-049 | Recommendation Channel | Method used to share the recommendation |
| PSM-D-050 | Customer Feedback | Customer response |
| PSM-D-051 | Feedback Date | Date feedback was received |
| PSM-D-052 | Rejection Reason | Reason a property was not accepted |
| PSM-D-053 | Next Action | Follow-up, revised search, site visit or closure |
| PSM-D-054 | Site Visit Reference | Related site visit identifier, where applicable |
| PSM-D-055 | Search Outcome | Final or current search outcome |
| PSM-D-056 | Search History | Record of prior search activities |
| PSM-D-057 | Agent Reference | Responsible agent |
| PSM-D-058 | Customer Requirement Revision | Record of changes to customer preferences |
| PSM-D-059 | Recommendation Status | Current status of a property recommendation |
| PSM-D-060 | Remarks and Exceptions | Additional matching-related information |

These attributes describe candidate information needs. They do not constitute a finalized database design or technical data model.

---

## 12. Exception and Alternate Scenario Analysis

| Exception ID | Scenario | Potential Process Response |
|---|---|---|
| PSM-EX-001 | Customer requirement is unclear | Request clarification |
| PSM-EX-002 | Customer has conflicting preferences | Clarify priority between conflicting criteria |
| PSM-EX-003 | Budget is not specified | Obtain budget guidance before narrowing the search |
| PSM-EX-004 | No properties meet mandatory criteria | Record no-match outcome and discuss alternatives |
| PSM-EX-005 | Properties meet some but not all preferred criteria | Discuss trade-offs with customer |
| PSM-EX-006 | Property information is incomplete | Seek clarification or exclude temporarily |
| PSM-EX-007 | Property availability is uncertain | Reconfirm before representing the property as available |
| PSM-EX-008 | Property becomes unavailable after being shortlisted | Inform customer and identify alternatives |
| PSM-EX-009 | Customer rejects all recommended properties | Capture reasons and revise criteria |
| PSM-EX-010 | Customer changes budget during the search | Update requirement and repeat matching |
| PSM-EX-011 | Customer changes preferred location | Revise search criteria |
| PSM-EX-012 | Customer does not respond to recommendations | Initiate appropriate follow-up through PG-007 |
| PSM-EX-013 | Multiple agents work on the same requirement | Clarify ownership and coordination |
| PSM-EX-014 | Duplicate recommendations are shared | Review recommendation history and coordinate communication |
| PSM-EX-015 | Property price changes after recommendation | Reconfirm and communicate updated pricing |
| PSM-EX-016 | Customer requests a site visit | Initiate handoff to PG-009 |
| PSM-EX-017 | Customer temporarily suspends the search | Record the requirement as on hold |
| PSM-EX-018 | Customer withdraws the requirement | Record closure and reason |
| PSM-EX-019 | No matching properties are currently available | Keep the requirement pending or discuss alternatives |
| PSM-EX-020 | Property details conflict with customer expectations | Clarify details before further recommendation |

---

## 13. Potential Process Observations

The following observations are analytical hypotheses for stakeholder validation.

| Observation ID | Potential Observation | Possible Business Impact |
|---|---|---|
| PSM-OBS-001 | Customer requirements may be captured in inconsistent formats | Difficulty comparing requirements |
| PSM-OBS-002 | Mandatory and preferred criteria may not be clearly separated | Unsuitable recommendations |
| PSM-OBS-003 | Property information may be distributed across multiple records or sources | Increased search effort |
| PSM-OBS-004 | Availability may not always be reconfirmed before recommendation | Customer dissatisfaction |
| PSM-OBS-005 | Shortlisting criteria may differ between agents | Inconsistent recommendation quality |
| PSM-OBS-006 | Customer feedback may not be systematically associated with properties | Repeated unsuitable recommendations |
| PSM-OBS-007 | Search history may be difficult to reconstruct | Reduced continuity |
| PSM-OBS-008 | No-match outcomes may not be consistently recorded | Incomplete management reporting |
| PSM-OBS-009 | Changes in customer preferences may not be reflected in all ongoing searches | Outdated recommendations |
| PSM-OBS-010 | Multiple agents may perform overlapping searches | Duplicated effort |
| PSM-OBS-011 | Property information gaps may delay recommendations | Increased turnaround time |
| PSM-OBS-012 | Search-to-site-visit handoffs may lack sufficient context | Repeated clarification and coordination |

These are potential observations, not confirmed deficiencies at Vaishnavi Realty.

---

## 14. Preliminary Root Cause Analysis

Potential underlying causes are documented below for investigation.

| Root Cause ID | Potential Root Cause | Category | Related Observation |
|---|---|---|---|
| PSM-RCA-001 | Lack of standardized requirement capture format | Process | PSM-OBS-001 |
| PSM-RCA-002 | No clearly defined distinction between mandatory and preferred criteria | Process | PSM-OBS-002 |
| PSM-RCA-003 | Property information may not be consistently maintained | Data | PSM-OBS-003 |
| PSM-RCA-004 | Availability information may not have a defined confirmation frequency | Process / Management | PSM-OBS-004 |
| PSM-RCA-005 | Matching practices may depend heavily on individual agent experience | People / Process | PSM-OBS-005 |
| PSM-RCA-006 | Customer feedback may not be recorded in a structured manner | Data / Technology | PSM-OBS-006 |
| PSM-RCA-007 | Search activity history may not be centrally traceable | Technology / Data | PSM-OBS-007 |
| PSM-RCA-008 | Search outcomes may not use standardized statuses | Process / Measurement | PSM-OBS-008 |

The root causes are preliminary hypotheses and require evidence before being accepted.

---

## 15. Potential Business Impacts

| Impact ID | Potential Impact | Business Area |
|---|---|---|
| PSM-IMP-001 | Increased time spent identifying suitable properties | Operational Efficiency |
| PSM-IMP-002 | Reduced relevance of property recommendations | Customer Experience |
| PSM-IMP-003 | Repeated clarification with customers | Agent Productivity |
| PSM-IMP-004 | Missed opportunities due to delayed recommendations | Sales Performance |
| PSM-IMP-005 | Customer dissatisfaction from outdated availability information | Customer Experience |
| PSM-IMP-006 | Difficulty monitoring agent search activity | Management Oversight |
| PSM-IMP-007 | Repeated searches for similar requirements | Operational Efficiency |
| PSM-IMP-008 | Incomplete visibility into no-match requirements | Management Reporting |
| PSM-IMP-009 | Delays in progressing customers to site visits | Process Efficiency |
| PSM-IMP-010 | Reduced ability to analyze property demand patterns | Business Intelligence |

No financial impact or quantified loss is asserted because baseline data is not available.

---

## 16. Proposed Process Controls

| Control ID | Control Description | Control Objective |
|---|---|---|
| PSM-CTRL-001 | Standardized customer requirement capture | Improve requirement consistency |
| PSM-CTRL-002 | Mandatory and preferred criteria classification | Improve matching relevance |
| PSM-CTRL-003 | Customer requirement identification | Maintain traceability |
| PSM-CTRL-004 | Property availability verification | Improve recommendation accuracy |
| PSM-CTRL-005 | Property information completeness review | Reduce unreliable recommendations |
| PSM-CTRL-006 | Documented suitability assessment | Improve decision consistency |
| PSM-CTRL-007 | Structured shortlist preparation | Improve communication clarity |
| PSM-CTRL-008 | Customer feedback recording | Support continuous matching |
| PSM-CTRL-009 | Search criteria revision history | Preserve requirement changes |
| PSM-CTRL-010 | No-match outcome recording | Improve reporting visibility |
| PSM-CTRL-011 | Site visit handoff information check | Improve downstream coordination |
| PSM-CTRL-012 | Agent ownership and coordination review | Reduce duplicated effort |

These controls represent proposed improvement considerations, not confirmed existing controls.

---

## 17. Process Performance Measures and KPIs

The following KPIs are proposed to assess Property Search and Matching performance.

Baselines and targets must be established through actual operational data or an agreed measurement exercise.

| KPI ID | KPI Name | Measurement Formula | Purpose |
|---|---|---|---|
| PSM-KPI-001 | Requirement Capture Completeness Rate | Complete requirement records / Total requirement records × 100 | Measure requirement data quality |
| PSM-KPI-002 | Search Initiation Time | Search initiation timestamp − Requirement readiness timestamp | Measure delay before search |
| PSM-KPI-003 | Candidate Identification Time | Candidate identification timestamp − Search start timestamp | Measure search effort |
| PSM-KPI-004 | Candidate Evaluation Completion Rate | Evaluated candidate properties / Total identified candidates × 100 | Measure evaluation coverage |
| PSM-KPI-005 | Shortlist Preparation Time | Shortlist preparation timestamp − Search start timestamp | Measure shortlist turnaround |
| PSM-KPI-006 | Recommendation Sharing Time | Recommendation sharing timestamp − Shortlist readiness timestamp | Measure communication delay |
| PSM-KPI-007 | Recommendation Acceptance Rate | Recommendations receiving positive customer interest / Total recommendations shared × 100 | Measure recommendation relevance |
| PSM-KPI-008 | Property Match Conversion to Site Visit | Recommended properties progressing to site visit / Total recommended properties × 100 | Measure progression to inspection |
| PSM-KPI-009 | No-Match Requirement Rate | Requirements with no suitable match / Total active requirements × 100 | Identify inventory or requirement challenges |
| PSM-KPI-010 | Customer Feedback Recording Rate | Recommendations with recorded feedback / Recommendations requiring feedback × 100 | Measure feedback traceability |
| PSM-KPI-011 | Search Rework Rate | Search cycles repeated due to incomplete or incorrect criteria / Total search cycles × 100 | Identify requirement-related rework |
| PSM-KPI-012 | Property Availability Verification Rate | Recommended properties with recorded availability verification / Total recommended properties × 100 | Measure availability control |
| PSM-KPI-013 | Requirement Revision Rate | Requirements revised after initial search / Total requirements searched × 100 | Understand preference changes |
| PSM-KPI-014 | Average Properties Recommended per Requirement | Total properties recommended / Total requirements with recommendations | Understand recommendation volume |

### 17.1 KPI Measurement Considerations

- Search start and completion timestamps must be defined consistently.
- A recommendation and a property are not necessarily the same measurement unit.
- Multiple recommendations may be shared for one requirement.
- Positive interest must have an agreed definition.
- Site visit conversion should be measured using linked recommendation and site visit records.
- KPI baselines and targets remain TBD.

---

## 18. Process Dependencies and Handoffs

### 18.1 Upstream Dependencies

| Dependency ID | Upstream Process | Required Information |
|---|---|---|
| PSM-DEP-001 | PG-003 – Customer Management | Customer profile and contact information |
| PSM-DEP-002 | PG-004 – Enquiry Management | Initial customer enquiry and requirement context |
| PSM-DEP-003 | PG-005 – Lead and Opportunity Management | Qualified customer interest and opportunity context |
| PSM-DEP-004 | PG-006 – Agent Assignment and Coordination | Responsible agent and assignment context |
| PSM-DEP-005 | PG-007 – Follow-up Management | Previous interaction and follow-up history |
| PSM-DEP-006 | PG-001 – Property Acquisition and Management | Property details, listing information and availability |
| PSM-DEP-007 | PG-002 – Property Owner and Seller Management | Owner/seller contact and relationship information |

### 18.2 Downstream Dependencies

| Dependency ID | Downstream Process | Information Handoff |
|---|---|---|
| PSM-DEP-008 | PG-009 – Site Visit Management | Selected property, customer, agent and inspection request |
| PSM-DEP-009 | PG-007 – Follow-up Management | Pending customer response and next follow-up action |
| PSM-DEP-010 | PG-005 – Lead and Opportunity Management | Customer interest and progression information |
| PSM-DEP-011 | PG-010 – Negotiation Management | Property and customer context after a suitable opportunity progresses |
| PSM-DEP-012 | PG-012 – Management Reporting | Search activity, match outcomes and recommendation information |

### 18.3 Handoff Information Requirements

A property-to-site-visit handoff may require:

- Customer reference.
- Property reference.
- Selected recommendation.
- Customer interest confirmation.
- Relevant property information.
- Property availability status.
- Agent responsible.
- Preferred visit date or time, if known.
- Special instructions.

The precise handoff requirements should be validated during Site Visit Management analysis.

---

## 19. Risks and Process Constraints

### 19.1 Process Risks

| Risk ID | Risk Description | Potential Impact |
|---|---|---|
| PSM-RSK-001 | Incorrect customer requirement capture | Unsuitable property recommendations |
| PSM-RSK-002 | Outdated property availability | Customer dissatisfaction |
| PSM-RSK-003 | Incomplete property information | Delayed matching |
| PSM-RSK-004 | Inconsistent suitability evaluation | Variable recommendation quality |
| PSM-RSK-005 | Missing customer feedback history | Repeated unsuitable recommendations |
| PSM-RSK-006 | Overlapping agent search activities | Duplicated operational effort |
| PSM-RSK-007 | Unclear search ownership | Delayed customer communication |
| PSM-RSK-008 | Poor no-match visibility | Limited management insight |
| PSM-RSK-009 | Incomplete site visit handoff | Downstream coordination delays |
| PSM-RSK-010 | Uncontrolled requirement changes | Outdated search results |

### 19.2 Constraints

| Constraint ID | Constraint Description |
|---|---|
| PSM-CON-001 | Matching quality depends on the completeness of customer requirements. |
| PSM-CON-002 | Search quality depends on the accuracy of property information. |
| PSM-CON-003 | Property availability may change during the search lifecycle. |
| PSM-CON-004 | Customer preferences may change over time. |
| PSM-CON-005 | Property matching may require agent judgment where criteria cannot be evaluated mechanically. |
| PSM-CON-006 | The availability of suitable properties is dependent on the property inventory. |
| PSM-CON-007 | The actual search tools and communication channels have not been confirmed. |
| PSM-CON-008 | No automated matching algorithm is assumed in this analysis. |
| PSM-CON-009 | The process must coordinate with separate site visit and follow-up activities. |

---

## 20. Assumptions Requiring Validation

| Assumption ID | Assumption | Validation Requirement |
|---|---|---|
| PSM-ASM-001 | Buyers and tenants communicate property requirements to agents. | Confirm requirement intake channels |
| PSM-ASM-002 | Customer requirements are associated with customer profiles. | Confirm customer record practices |
| PSM-ASM-003 | Agents define search criteria from customer preferences. | Confirm actual matching approach |
| PSM-ASM-004 | Agents search an available property inventory. | Confirm inventory sources |
| PSM-ASM-005 | Property availability is considered before recommendations are shared. | Confirm availability verification practice |
| PSM-ASM-006 | Agents evaluate properties against customer preferences. | Confirm evaluation criteria |
| PSM-ASM-007 | Shortlisted properties are communicated to customers. | Confirm communication channels |
| PSM-ASM-008 | Customer feedback influences subsequent searches. | Confirm feedback recording practices |
| PSM-ASM-009 | Interested customers may progress to site visits. | Confirm site visit handoff |
| PSM-ASM-010 | Agents may handle multiple active requirements. | Confirm workload and ownership practices |
| PSM-ASM-011 | Search history may be required for continuity. | Confirm information retention expectations |
| PSM-ASM-012 | Search and recommendation outcomes may be useful for management reporting. | Confirm reporting requirements |

---

## 21. Stakeholder Elicitation Questions

The following questions should be used during process validation and stakeholder discussions.

### 21.1 Requirement Capture

| Question ID | Elicitation Question | Proposed Stakeholder |
|---|---|---|
| OQ-241 | How are buyer and tenant property requirements received? | Sales Manager / Agent |
| OQ-242 | Which channels are used to receive property requirements? | Agent |
| OQ-243 | What information must be captured before a search begins? | Agent |
| OQ-244 | How are mandatory and preferred requirements distinguished? | Agent |
| OQ-245 | How are unclear or conflicting customer preferences handled? | Agent |
| OQ-246 | Can a customer maintain multiple active property requirements? | Sales Manager |

### 21.2 Property Search and Evaluation

| Question ID | Elicitation Question | Proposed Stakeholder |
|---|---|---|
| OQ-247 | Where do agents search for available properties? | Agent / Operations Coordinator |
| OQ-248 | How are property search criteria applied? | Agent |
| OQ-249 | Which property attributes are most important during matching? | Agent / Sales Manager |
| OQ-250 | How is property availability verified before recommendation? | Agent |
| OQ-251 | How are incomplete or outdated property records handled? | Operations Coordinator |
| OQ-252 | Are property suitability decisions standardized or based on agent judgment? | Sales Manager / Agent |
| OQ-253 | How are alternative locations or flexible criteria considered? | Agent |
| OQ-254 | How are properties that satisfy only some customer preferences handled? | Agent |

### 21.3 Shortlisting and Recommendation

| Question ID | Elicitation Question | Proposed Stakeholder |
|---|---|---|
| OQ-255 | How are shortlisted properties prioritized? | Agent |
| OQ-256 | What information is shared with customers for each property? | Agent |
| OQ-257 | Which communication channels are used for recommendations? | Agent |
| OQ-258 | Is customer feedback recorded against each recommended property? | Agent |
| OQ-259 | How are rejected properties and rejection reasons recorded? | Agent |
| OQ-260 | What happens when the customer is not satisfied with any recommendation? | Agent / Sales Manager |

### 21.4 Process Coordination and Reporting

| Question ID | Elicitation Question | Proposed Stakeholder |
|---|---|---|
| OQ-261 | How are customer requirements assigned to agents? | Sales Manager |
| OQ-262 | How is duplicate search effort avoided? | Sales Manager |
| OQ-263 | How is a property recommendation converted into a site visit request? | Agent |
| OQ-264 | How are pending customer responses followed up? | Agent |
| OQ-265 | How are no-match requirements monitored? | Sales Manager |
| OQ-266 | Which search and matching reports are required by management? | Business Owner / Sales Manager |

---

## 22. Traceability to Business Objectives

| Business Objective ID | Business Objective | Process Contribution |
|---|---|---|
| OBJ-001 | Centralize property information | Uses structured property information for matching |
| OBJ-002 | Improve customer information management | Uses customer requirements and preferences |
| OBJ-003 | Improve enquiry and lead tracking | Supports progression from customer requirement to property interest |
| OBJ-004 | Improve follow-up management | Uses recommendation feedback and pending actions |
| OBJ-005 | Improve agent coordination | Supports assignment and search ownership |
| OBJ-008 | Improve management reporting | Provides search, recommendation and no-match information |
| OBJ-009 | Reduce manual operational effort | Provides an opportunity for more structured search and matching activities |

### 22.1 Traceability to Related Problem Hypotheses

| Related Problem ID | Potential Problem | Process Relevance |
|---|---|---|
| BP-001 | Property information fragmentation | Affects property search and evaluation |
| BP-002 | Customer information fragmentation | Affects requirement capture |
| BP-003 | Enquiry tracking challenges | Affects the source and context of requirements |
| BP-004 | Follow-up visibility challenges | Affects customer feedback and pending recommendations |
| BP-005 | Agent coordination challenges | Affects search ownership and communication |

These relationships are based on the hypothetical problem register and do not establish that these problems have been verified.

---

## 23. Preliminary Improvement Opportunities

The following opportunities may be evaluated during To-Be process design.

| Opportunity ID | Improvement Opportunity | Expected Benefit |
|---|---|---|
| PSM-IO-001 | Standardized customer requirement capture | Consistent search inputs |
| PSM-IO-002 | Structured mandatory and preferred criteria | Better matching decisions |
| PSM-IO-003 | Centralized searchable property inventory | Easier property discovery |
| PSM-IO-004 | Property availability visibility | More reliable recommendations |
| PSM-IO-005 | Structured property suitability assessment | More consistent evaluation |
| PSM-IO-006 | Customer-specific property shortlists | Improved recommendation management |
| PSM-IO-007 | Structured customer feedback capture | Better understanding of customer preferences |
| PSM-IO-008 | Search history and criteria revision tracking | Improved continuity |
| PSM-IO-009 | No-match and pending-search tracking | Better management visibility |
| PSM-IO-010 | Integrated site visit handoff | Improved downstream coordination |
| PSM-IO-011 | Search and recommendation dashboards | Better operational reporting |
| PSM-IO-012 | Future evaluation of rule-based matching assistance | Potential reduction in repetitive search effort |

Advanced AI-based recommendations are not assumed to be part of the initial release. Any future automation should be evaluated separately based on business value, data quality, feasibility and stakeholder priorities.

---

## 24. Entry and Exit Criteria

### 24.1 Process Entry Criteria

The process may begin when:

- A buyer or tenant has expressed a residential property requirement.
- Customer identity is known or customer registration can be initiated.
- The requirement is sufficiently clear to begin search preparation.
- A responsible agent or process owner is identified.

### 24.2 Process Exit Criteria

The process may be considered complete for a particular search cycle when:

- Recommendations have been shared and the next action recorded.
- A site visit handoff has been initiated.
- The search has resulted in a documented no-match outcome.
- The requirement has been suspended or closed.
- The customer has withdrawn the requirement.

An active customer requirement may continue through multiple search cycles. Completion of one search cycle does not necessarily mean closure of the overall customer requirement.

---

## 25. Analysis Findings and Conclusion

The Property Search and Matching process represents a critical operational link between customer requirements and the consultancy's property inventory.

The proposed process model highlights the importance of:

1. Structured customer requirement capture.
2. Clear separation of mandatory and preferred criteria.
3. Reliable property information.
4. Current availability information.
5. Consistent suitability evaluation.
6. Traceable property shortlists and recommendations.
7. Structured customer feedback.
8. Effective handoffs to follow-up and site visit processes.
9. Visibility into unsuccessful searches and no-match outcomes.

The analysis also identifies potential challenges relating to data completeness, inconsistent matching practices, availability confirmation, search history and customer feedback.

These observations provide a foundation for subsequent gap analysis and To-Be process design.

However, the actual business workflow, information sources, decision authority, matching criteria and operational controls must be validated with relevant stakeholders before final requirements are established.

---

## 26. Review and Approval

| Review Role | Name | Review Status |
|---|---|---|
| Prepared By – Business Analyst | Rushikesh Gaikwad | Prepared |
| Business Owner / Sponsor | Not assigned | Pending |
| Sales Manager | Not assigned | Pending |
| Real Estate Agent Representative | Not assigned | Pending |
| Operations Coordinator | Not assigned | Pending |

### Approval Statement

This document forms part of a simulated Business Analyst portfolio case study for PropConnect.

The process description, roles, business rules, observations, assumptions and potential improvements are proposed analytical models. No actual stakeholder interview, process observation, operational validation or client approval is claimed.

**Document Status:** Draft – For Analysis and Validation

---

**End of Document**
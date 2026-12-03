# PG-008 – Property Search and Matching Gap Analysis

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Title | PG-008 – Property Search and Matching Gap Analysis |
| Document ID | PC-PA-065 |
| Process Group | PG-008 – Property Search and Matching |
| Process IDs | PR-029 to PR-032 |
| Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Creation Date | 03 January 2027 |
| Review Status | Pending Review |
| Approval Status | Pending Approval |
| Classification | Project Documentation |

---

# 1. Introduction

## 1.1 Purpose

This document presents the gap analysis for **PG-008 – Property Search and Matching** within the PropConnect project.

The purpose is to compare the AS-IS process reference model with the proposed To-Be process design and identify candidate gaps relating to customer requirement capture, property search, matching criteria, property availability, recommendation, shortlisting, customer feedback and search outcome tracking.

The analysis focuses on establishing a structured approach for identifying suitable properties based on customer requirements and maintaining traceability between customer preferences, property information and subsequent engagement activities.

## 1.2 Background

Property search and matching is a central activity within a residential real estate consultancy.

Buyers and tenants may have different property requirements relating to:

- Location.
- Property type.
- Budget.
- Configuration.
- Carpet or built-up area.
- Furnishing.
- Amenities.
- Possession or availability.
- Preferred locality.
- Other specific preferences.

The consultancy must identify potentially suitable properties from its available inventory and communicate relevant options to customers.

The future-state PropConnect solution proposes a structured search and matching capability that supports filtering, evaluation, recommendation, shortlisting and feedback.

The platform should support informed recommendations without representing a match as a guarantee of suitability, property availability or legal status.

## 1.3 Objectives

The objectives of this gap analysis are to:

1. Assess how customer property requirements are represented.
2. Identify gaps in search criteria and property data consistency.
3. Evaluate property filtering and search capabilities.
4. Assess the matching of customer requirements with property inventory.
5. Identify gaps in property availability and readiness validation.
6. Evaluate recommendation transparency and suitability assessment.
7. Assess shortlisting and property sharing capabilities.
8. Identify gaps in customer feedback and match outcome recording.
9. Examine duplicate property presentation and search result management.
10. Evaluate integration with customer, enquiry, lead, site visit and follow-up processes.
11. Identify reporting and monitoring requirements.
12. Establish recommendations and closure criteria.

## 1.4 Analysis Approach

The analysis follows the methodology defined in:

**PC-PA-056 – Gap Analysis Framework and Assessment Methodology**

The comparison considers:

- Customer requirement information.
- Search criteria standardization.
- Property information quality.
- Search and filtering.
- Requirement-to-property matching.
- Availability validation.
- Recommendation and ranking.
- Shortlisting.
- Property sharing.
- Customer feedback.
- Search history and traceability.
- Cross-process integration.
- Operational reporting.

All identified gaps remain candidate findings pending validation.

---

# 2. Reference Documents

| Reference ID | Document | Purpose |
|---|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework | Process architecture |
| PC-PA-009 | AS-IS Property Search and Matching Process Analysis | Current-state reference model |
| PC-PA-010 | AS-IS Property Search and Matching BPMN | Current-state process diagram |
| PC-PA-029 | To-Be Business Process Framework and Future-State Design Principles | Future-state design principles |
| PC-PA-030 | To-Be Property Acquisition and Management Process Design | Property inventory information |
| PC-PA-032 | To-Be Customer Management Process Design | Customer profiles and preferences |
| PC-PA-033 | To-Be Enquiry Management Process Design | Customer enquiry context |
| PC-PA-034 | To-Be Lead and Opportunity Management Process Design | Customer requirements and opportunities |
| PC-PA-036 | To-Be Follow-up Management Process Design | Customer communication and follow-ups |
| PC-PA-037 | To-Be Property Search and Matching Process Design | Future-state process design |
| PC-PA-038 | To-Be Site Visit Management Process Design | Site visit coordination |
| PC-PA-041 | To-Be Management Reporting Process Design | Operational reporting |
| PC-PA-050 | To-Be Property Search and Matching BPMN | Future-state process diagram |
| PC-PA-056 | Gap Analysis Framework and Assessment Methodology | Gap assessment standards |
| PC-PA-057 | Consolidated Gap Register | Central gap tracking |
| PC-PA-058 | PG-001 Property Acquisition and Management Gap Analysis | Property inventory gaps |
| PC-PA-060 | PG-003 Customer Management Gap Analysis | Customer data gaps |
| PC-PA-061 | PG-004 Enquiry Management Gap Analysis | Enquiry-related requirements |
| PC-PA-062 | PG-005 Lead and Opportunity Management Gap Analysis | Opportunity and requirement context |
| PC-PA-064 | PG-007 Follow-up Management Gap Analysis | Follow-up and customer engagement dependencies |

---

# 3. Process Overview

## 3.1 Process Group Information

| Attribute | Details |
|---|---|
| Process Group ID | PG-008 |
| Process Group Name | Property Search and Matching |
| Process IDs | PR-029 to PR-032 |
| Business Area | Property Discovery and Customer Engagement |
| Proposed Process Owner | Sales Manager |
| Primary Participants | Real Estate Agent, Sales Manager, Operations Coordinator |
| Upstream Processes | PG-001, PG-003, PG-004, PG-005, PG-007 |
| Downstream Processes | PG-007, PG-009, PG-010, PG-012 |
| Primary Business Outcome | Identification and presentation of suitable available property options based on customer requirements |

## 3.2 Process Scope

| Process ID | Process Name | Analysis Focus |
|---|---|---|
| PR-029 | Customer Requirement Capture and Search Preparation | Capture and organize property requirements |
| PR-030 | Property Search and Filtering | Identify properties using search criteria |
| PR-031 | Property Matching and Recommendation | Evaluate suitability and present potential matches |
| PR-032 | Shortlisting, Sharing and Match Outcome Tracking | Record selected properties, customer feedback and next actions |

## 3.3 Core Business Concepts

| Concept | Definition |
|---|---|
| Customer Requirement | The customer's stated needs and preferences for a property |
| Search Criteria | Conditions used to retrieve relevant property records |
| Property Match | A property that satisfies or partially satisfies defined requirements |
| Recommendation | A property presented to a customer as a potentially suitable option |
| Shortlist | A collection of properties selected for further consideration |
| Property Availability | The current recorded status of a property for sale or rent |
| Match Outcome | The result of customer evaluation of a recommended property |
| Search Session | A search activity performed for a particular customer requirement |

## 3.4 Important Business Distinctions

1. A search result is not automatically a recommendation.
2. A recommendation is not a guarantee that the customer will accept the property.
3. A property matching the recorded criteria may still require agent review.
4. A property marked available in the system may require confirmation before customer commitment.
5. A property shortlist does not represent a confirmed site visit.
6. Customer interest in a property does not automatically create a negotiation.
7. Search and matching does not certify legal ownership, property condition or regulatory compliance.
8. The system should distinguish exact matches from partial matches where appropriate.

---

# 4. AS-IS and To-Be Comparison

## 4.1 Current-State Reference

The AS-IS reference model represents property search and matching as an activity that connects customer requirements with available property information.

The assessment considers how users may:

- Understand customer requirements.
- Identify relevant property records.
- Filter properties using customer preferences.
- Compare property options.
- Confirm property availability.
- Share options with customers.
- Capture customer responses.
- Arrange further follow-up.
- Record the outcome of property recommendations.

The consistency and effectiveness of these activities require validation.

## 4.2 Future-State Reference

The To-Be process defined in PC-PA-037 proposes a structured property search and matching lifecycle.

The proposed workflow includes:

1. Identify the customer and relevant requirement.
2. Retrieve the customer requirement information.
3. Validate whether sufficient search information is available.
4. Prepare search criteria.
5. Retrieve relevant property records.
6. Apply filters.
7. Evaluate property suitability.
8. Validate recorded property availability and readiness.
9. Review potential matches.
10. Present appropriate recommendations.
11. Record customer interest and feedback.
12. Create or update a shortlist.
13. Initiate site visit or follow-up activities where appropriate.
14. Record the match outcome.

## 4.3 Comparison Matrix

| Analysis Area | AS-IS Reference | To-Be Design | Identified Difference |
|---|---|---|---|
| Customer requirement capture | Requirement capture method requires validation | Structured requirement profile | Data standardization gap |
| Search criteria | Search criteria consistency requires validation | Defined search attributes | Search standardization gap |
| Property data | Property information quality requires validation | Structured property inventory | Data dependency |
| Property filtering | Filtering capability requires validation | Multi-criteria search | Search capability gap |
| Requirement matching | Matching approach requires validation | Structured requirement-to-property matching | Matching capability gap |
| Availability validation | Availability confirmation method requires validation | Recorded availability and readiness checks | Control gap |
| Recommendation | Recommendation approach requires validation | Agent-reviewed recommendations | Recommendation gap |
| Match explanation | Suitability explanation requires validation | Criteria-based match explanation | Transparency gap |
| Shortlisting | Shortlist handling requires validation | Centralized shortlist | Tracking gap |
| Property sharing | Sharing approach requires validation | Controlled property sharing | Communication gap |
| Customer feedback | Feedback recording requires validation | Structured feedback and outcomes | Feedback gap |
| Duplicate results | Duplicate result handling requires validation | Duplicate property prevention and consolidation | Data quality gap |
| Search history | Search history retention requires validation | Traceable search and recommendation records | History gap |
| Reporting | Search and matching reporting requires validation | Operational matching reports | Reporting gap |

---

# 5. Identified Gap Register

## 5.1 Gap Summary

The following candidate gaps have been identified through comparison of the AS-IS and To-Be reference models.

| Gap ID | Gap Title | Category | Impact | Priority |
|---|---|---|---|---|
| GAP-073 | Standardized Customer Property Requirement Capture | Data and Information | High | P2 |
| GAP-074 | Structured and Configurable Property Search Criteria | Process | High | P2 |
| GAP-075 | Consistent Property Attribute and Search Data Quality | Data and Information | High | P2 |
| GAP-076 | Multi-Criteria Property Search and Filtering Capability | Technology and Automation | High | P2 |
| GAP-077 | Structured Customer Requirement-to-Property Matching | Process | High | P2 |
| GAP-078 | Property Availability and Readiness Validation Before Recommendation | Control and Governance | High | P2 |
| GAP-079 | Transparent Match Suitability Assessment and Recommendation | Customer Experience | Moderate | P3 |
| GAP-080 | Centralized Property Shortlisting and Comparison | Process | Moderate | P3 |
| GAP-081 | Structured Property Sharing and Recommendation History | Process | Moderate | P3 |
| GAP-082 | Standardized Customer Feedback and Match Outcome Recording | Data and Information | High | P2 |
| GAP-083 | Duplicate Property Result Identification and Consolidation | Data and Information | Moderate | P3 |
| GAP-084 | Search, Matching and Recommendation Performance Reporting | Reporting and Performance | Moderate | P3 |

**Total candidate gaps: 12**

The impact and priority classifications are preliminary and require validation.

---

# 6. Detailed Gap Analysis

## 6.1 GAP-073 – Standardized Customer Property Requirement Capture

| Attribute | Details |
|---|---|
| Gap ID | GAP-073 |
| Process Group | PG-008 |
| Process ID | PR-029 |
| Gap Category | Data and Information |
| Gap Type | Data Standardization / Capability Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes understanding customer property requirements before searching for suitable properties.

The completeness and consistency of requirement information require validation.

### To-Be Design

The future-state design proposes a structured customer requirement record.

Potential requirement attributes include:

- Customer reference.
- Requirement reference.
- Transaction type: Sale or Rent.
- Preferred location.
- Property type.
- Configuration.
- Minimum and maximum budget.
- Preferred area.
- Furnishing preference.
- Required amenities.
- Possession or availability preference.
- Location flexibility.
- Other requirements.
- Requirement status.
- Last updated date.
- Requirement owner.

Requirements should distinguish mandatory conditions from preferences.

### Identified Gap

Without a standardized requirement structure, property searches may depend on incomplete or inconsistent customer information.

### Potential Root Cause Hypotheses

- Requirement attributes may not be standardized.
- Important preferences may be captured in free text.
- Mandatory and optional criteria may not be distinguished.
- Requirement changes may not be maintained consistently.

### Business Impact

- Inaccurate search results.
- Repeated clarification with customers.
- Difficulty comparing property options.
- Reduced matching consistency.
- Incomplete requirement history.

### Recommendation

Introduce structured requirement capture with:

1. Standard requirement fields.
2. Mandatory and preferred criteria.
3. Sale and rental requirement differentiation.
4. Budget range validation.
5. Location preference management.
6. Requirement status.
7. Change history.
8. Linkage to the appropriate customer and opportunity.

### Proposed Closure Criteria

- Requirement fields are documented.
- Mandatory and optional criteria are distinguishable.
- Requirements can be updated.
- Requirement changes are traceable.
- Requirement records can be associated with the relevant customer.

### Traceability

PC-PA-032, PC-PA-034, PC-PA-037.

---

## 6.2 GAP-074 – Structured and Configurable Property Search Criteria

| Attribute | Details |
|---|---|
| Gap ID | GAP-074 |
| Process Group | PG-008 |
| Process ID | PR-029, PR-030 |
| Gap Category | Process |
| Gap Type | Standardization Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state model includes identifying properties based on customer preferences.

The consistency of search criteria requires validation.

### To-Be Design

The future-state design proposes reusable search criteria based on customer requirements.

Potential criteria include:

- Property location.
- Property type.
- Sale or rental category.
- Budget range.
- Bedroom configuration.
- Property area.
- Furnishing.
- Amenities.
- Property availability.
- Property status.

The search process should allow users to adjust criteria without changing the underlying customer requirement record unless the customer requirement itself is updated.

### Identified Gap

Without a structured search criteria model, users may apply inconsistent conditions when identifying suitable properties.

### Potential Root Cause Hypotheses

- Search attributes may not be standardized.
- Criteria may be applied manually.
- Customer preferences may not be translated consistently into search conditions.
- Search conditions may not be reusable.

### Business Impact

- Inconsistent search results.
- Repeated search effort.
- Difficulty comparing results.
- Reduced process efficiency.

### Recommendation

Establish a configurable search criteria model with:

1. Standard property attributes.
2. Range-based filters where applicable.
3. Location selection.
4. Sale and rental differentiation.
5. Mandatory and optional conditions.
6. Clear criteria reset and adjustment behavior.
7. Search criteria history where required.

### Proposed Closure Criteria

- Search criteria are documented.
- Supported filters are available.
- Criteria can be adjusted.
- Search results reflect the selected criteria.
- Search conditions do not unintentionally modify customer master requirements.

### Traceability

PC-PA-030, PC-PA-037.

---

## 6.3 GAP-075 – Consistent Property Attribute and Search Data Quality

| Attribute | Details |
|---|---|
| Gap ID | GAP-075 |
| Process Group | PG-008 |
| Process ID | PR-030, PR-031 |
| Gap Category | Data and Information |
| Gap Type | Data Quality / Dependency Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

Property search depends on the quality and completeness of property inventory information.

The consistency of property attributes and search-related data requires validation.

### To-Be Design

The future-state design relies on structured property records containing consistent information.

Potential search-related attributes include:

- Property type.
- Location and locality.
- Configuration.
- Area and measurement unit.
- Price or rent.
- Furnishing status.
- Amenities.
- Availability status.
- Listing status.
- Property photographs.
- Property description.
- Last updated date.

### Identified Gap

Inconsistent property information may prevent reliable filtering, matching and comparison.

### Potential Root Cause Hypotheses

- Property information may be incomplete.
- Attributes may use inconsistent terminology.
- Measurement units may differ.
- Property records may not be updated regularly.
- Data validation rules may be insufficient.

### Business Impact

- Incorrect search results.
- Misleading property comparisons.
- Additional manual verification.
- Reduced confidence in recommendations.
- Inaccurate matching reports.

### Recommendation

Establish property search data quality controls aligned with PG-001.

Controls should include:

1. Standard property attributes.
2. Validated measurement units.
3. Controlled property type and configuration values.
4. Required search-related fields.
5. Data completeness indicators.
6. Last-updated information.
7. Property status validation.
8. Duplicate property identification.

### Proposed Closure Criteria

- Search attributes are standardized.
- Required property information is validated.
- Measurement units are consistent.
- Incomplete records can be identified.
- Property data quality is visible to authorized users.

### Traceability

PC-PA-030, PC-PA-037, PC-PA-058.

---

## 6.4 GAP-076 – Multi-Criteria Property Search and Filtering Capability

| Attribute | Details |
|---|---|
| Gap ID | GAP-076 |
| Process Group | PG-008 |
| Process ID | PR-030 |
| Gap Category | Technology and Automation |
| Gap Type | Search Capability Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes identifying property options based on customer requirements.

The availability and efficiency of multi-criteria search capabilities require validation.

### To-Be Design

The future-state process proposes centralized property search with multiple filters.

Potential capabilities include:

- Location-based search.
- Property category filtering.
- Budget range filtering.
- Configuration filtering.
- Area filtering.
- Furnishing filtering.
- Amenity filtering.
- Availability filtering.
- Combined filters.
- Sorting and result review.

### Identified Gap

Without effective multi-criteria search, users may need to spend additional effort locating relevant properties and comparing options.

### Potential Root Cause Hypotheses

- Property information may not be searchable through structured attributes.
- Search filters may be limited.
- Search criteria may require repeated manual application.
- Search results may not be easy to sort or review.

### Business Impact

- Increased search effort.
- Slower property discovery.
- Inconsistent result selection.
- Reduced ability to respond to customer requirements efficiently.

### Recommendation

Introduce multi-criteria search functionality with:

1. Combined filters.
2. Range-based search.
3. Location filtering.
4. Sorting.
5. Pagination or suitable result navigation.
6. Clear indication of applied filters.
7. Search result counts.
8. Appropriate access restrictions.

Advanced geospatial search and AI-driven recommendations should be treated as separate capabilities requiring scope and feasibility decisions.

### Proposed Closure Criteria

- Approved search filters are supported.
- Multiple filters can be combined.
- Results reflect selected criteria.
- Users can review and sort results.
- Search functionality performs against approved performance requirements.

### Traceability

PC-PA-037, PC-PA-050.

---

## 6.5 GAP-077 – Structured Customer Requirement-to-Property Matching

| Attribute | Details |
|---|---|
| Gap ID | GAP-077 |
| Process Group | PG-008 |
| Process ID | PR-031 |
| Gap Category | Process |
| Gap Type | Matching Capability Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes evaluating available properties against customer requirements.

The consistency of this evaluation requires validation.

### To-Be Design

The future-state design proposes structured matching between customer requirements and property inventory.

Matching should consider:

- Transaction type.
- Location.
- Budget.
- Property type.
- Configuration.
- Area.
- Furnishing.
- Amenities.
- Availability.
- Other approved preferences.

The design should distinguish:

- Exact matches.
- Partial matches.
- Matches requiring agent review.
- Non-matching properties.

### Identified Gap

Without a structured matching approach, property selection may depend heavily on individual interpretation and inconsistent evaluation.

### Potential Root Cause Hypotheses

- Matching criteria may not be documented.
- Mandatory and preferred requirements may not be separated.
- Property attributes may not be consistently maintained.
- Match decisions may not be traceable.

### Business Impact

- Inconsistent recommendations.
- Missed suitable property options.
- Presentation of unsuitable properties.
- Increased manual comparison effort.

### Recommendation

Introduce a criteria-based matching model with:

1. Mandatory condition evaluation.
2. Preferred condition evaluation.
3. Match result classification.
4. Clear handling of partial matches.
5. Agent review before recommendation.
6. Match result traceability.
7. Configurable matching rules.

A matching score may be considered only after the business approves the criteria, weighting method and explanation. A numerical score should not imply an objectively guaranteed suitability.

### Proposed Closure Criteria

- Matching criteria are documented.
- Mandatory and preferred criteria are distinguished.
- Partial matches are identifiable.
- Agents can review matching results.
- Matching outcomes can be traced to the criteria used.

### Traceability

PC-PA-037, PC-PA-050.

---

## 6.6 GAP-078 – Property Availability and Readiness Validation Before Recommendation

| Attribute | Details |
|---|---|
| Gap ID | GAP-078 |
| Process Group | PG-008 |
| Process ID | PR-031 |
| Gap Category | Control and Governance |
| Gap Type | Validation / Operational Control Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

Property matching depends on property information and availability.

The process used to confirm whether a property can still be presented to a customer requires validation.

### To-Be Design

The future-state process proposes validating recorded property status and availability before a property is recommended.

Relevant checks may include:

- Property record is active.
- Property is listed for the relevant transaction type.
- Availability status is suitable.
- Property information is sufficiently complete.
- Property record has been updated recently enough for the approved business rule.
- Property is not marked withdrawn, unavailable or closed.

Where required, an agent should confirm availability with the relevant property owner or authorized representative.

### Identified Gap

Without availability and readiness controls, users may recommend properties whose recorded status is no longer suitable.

### Potential Root Cause Hypotheses

- Property availability may not be updated promptly.
- Property status definitions may be unclear.
- Search results may include inactive records.
- Availability confirmation may not be recorded.

### Business Impact

- Customer dissatisfaction.
- Unnecessary site visit coordination.
- Wasted agent effort.
- Reduced confidence in property information.
- Increased risk of presenting outdated options.

### Recommendation

Introduce availability and readiness checks with:

1. Property lifecycle status validation.
2. Transaction-type validation.
3. Availability status.
4. Last-updated date.
5. Availability confirmation date and source where applicable.
6. Agent review.
7. Exclusion of unsuitable property records from recommendation results.
8. Clear indication when availability requires reconfirmation.

The platform records consultancy-managed property information; it does not independently verify legal title, ownership rights or statutory compliance.

### Proposed Closure Criteria

- Inactive and unsuitable property records can be excluded.
- Availability status is visible.
- Confirmation information can be recorded.
- Uncertain availability is clearly identified.
- Recommendations are subject to appropriate agent review.

### Traceability

PC-PA-030, PC-PA-037, PC-PA-058.

---

## 6.7 GAP-079 – Transparent Match Suitability Assessment and Recommendation

| Attribute | Details |
|---|---|
| Gap ID | GAP-079 |
| Process Group | PG-008 |
| Process ID | PR-031 |
| Gap Category | Customer Experience |
| Gap Type | Recommendation Transparency Enhancement |
| Impact | Moderate |
| Priority | P3 – Medium |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes presenting suitable properties to customers.

The consistency and transparency of recommendation decisions require validation.

### To-Be Design

The future-state process proposes that recommended properties can be reviewed against the customer's recorded requirements.

A recommendation may identify:

- Property information.
- Matching requirements.
- Criteria satisfied.
- Criteria not satisfied.
- Unverified or unavailable information.
- Agent comments.
- Reason for recommendation.

### Identified Gap

Without transparent suitability information, customers and agents may not understand why a property has been recommended.

### Potential Root Cause Hypotheses

- Recommendation rationale may not be recorded.
- Matching results may not show which criteria were satisfied.
- Partial matches may be presented without explanation.
- Agent review decisions may not be traceable.

### Business Impact

- Reduced customer confidence.
- Difficulty comparing alternatives.
- Misunderstanding of property suitability.
- Inconsistent recommendation practices.

### Recommendation

Introduce transparent recommendation information with:

1. Property summary.
2. Relevant matching criteria.
3. Partial-match explanation.
4. Agent review comments.
5. Availability status.
6. Unverified information indicators.
7. Recommendation date and responsible user.

### Proposed Closure Criteria

- Recommendation rationale can be reviewed.
- Partial matches are clearly identified.
- Agent comments can be recorded.
- Customers are not presented with unsupported suitability guarantees.
- Recommendation history is retained.

### Traceability

PC-PA-037.

---

## 6.8 GAP-080 – Centralized Property Shortlisting and Comparison

| Attribute | Details |
|---|---|
| Gap ID | GAP-080 |
| Process Group | PG-008 |
| Process ID | PR-032 |
| Gap Category | Process |
| Gap Type | Tracking / Comparison Enhancement |
| Impact | Moderate |
| Priority | P3 – Medium |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state model includes identifying and discussing multiple property options with customers.

The consistency of maintaining selected property options requires validation.

### To-Be Design

The future-state process proposes a centralized shortlist.

A shortlist may contain:

- Customer reference.
- Requirement reference.
- Property references.
- Selection date.
- Selection source.
- Agent.
- Customer interest.
- Shortlist status.
- Notes.
- Subsequent site visit reference.

### Identified Gap

Without centralized shortlisting, property options selected for a customer may be difficult to review and track consistently.

### Potential Root Cause Hypotheses

- Shortlisted properties may be recorded separately.
- Customer preferences may not be associated with selected options.
- Changes to the shortlist may not be maintained.
- Property comparison may require repeated manual effort.

### Business Impact

- Fragmented customer property preferences.
- Repeated property sharing.
- Difficulty comparing alternatives.
- Reduced visibility into customer interest.

### Recommendation

Introduce shortlist management with:

1. Customer-linked shortlists.
2. Requirement association.
3. Property references.
4. Add and remove actions.
5. Selection status.
6. Customer feedback.
7. Duplicate property prevention.
8. Site visit linkage.

### Proposed Closure Criteria

- Users can create and maintain shortlists.
- Properties can be associated with the relevant customer requirement.
- Duplicate entries are controlled.
- Shortlist changes are traceable.
- Shortlisted properties can be reviewed.

### Traceability

PC-PA-037, PC-PA-038.

---

## 6.9 GAP-081 – Structured Property Sharing and Recommendation History

| Attribute | Details |
|---|---|
| Gap ID | GAP-081 |
| Process Group | PG-008 |
| Process ID | PR-032 |
| Gap Category | Process |
| Gap Type | Communication / Traceability Enhancement |
| Impact | Moderate |
| Priority | P3 – Medium |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state reference model includes communicating property options to customers.

The consistency of recording which properties were shared, when and by whom requires validation.

### To-Be Design

The future-state process proposes maintaining a record of property recommendations and sharing activities.

Potential information includes:

- Customer.
- Property.
- Related requirement.
- Sharing date.
- Sharing user.
- Communication method.
- Recommendation reference.
- Sharing status.
- Follow-up requirement.

### Identified Gap

Without structured sharing history, agents may have difficulty determining which property options have already been communicated to a customer.

### Potential Root Cause Hypotheses

- Property sharing may occur through separate communication channels.
- Shared property records may not be maintained centrally.
- Sharing history may not be linked to the customer.
- Subsequent follow-up activities may not be associated with shared options.

### Business Impact

- Repeated communication.
- Incomplete customer interaction history.
- Difficulty understanding customer responses.
- Reduced traceability.

### Recommendation

Introduce structured property sharing history with:

1. Customer and property association.
2. Sharing date and user.
3. Communication method.
4. Related recommendation.
5. Follow-up activity linkage.
6. Sharing status.
7. Appropriate access controls.

The initial solution should record the sharing activity without assuming automatic integration with every external messaging channel.

### Proposed Closure Criteria

- Property sharing activities can be recorded.
- Shared properties are identifiable from relevant customer records.
- Sharing history identifies date and user.
- Follow-up activities can reference shared properties.
- Duplicate sharing can be identified where applicable.

### Traceability

PC-PA-036, PC-PA-037.

---

## 6.10 GAP-082 – Standardized Customer Feedback and Match Outcome Recording

| Attribute | Details |
|---|---|
| Gap ID | GAP-082 |
| Process Group | PG-008 |
| Process ID | PR-032 |
| Gap Category | Data and Information |
| Gap Type | Outcome / Feedback Management Enhancement |
| Impact | High |
| Priority | P2 – High |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state process includes obtaining customer responses to property options.

The consistency of capturing customer feedback and match outcomes requires validation.

### To-Be Design

The future-state process proposes structured feedback and outcome recording.

Illustrative outcomes include:

- Interested.
- Not Interested.
- Shortlisted.
- Site Visit Requested.
- More Information Required.
- Budget Mismatch.
- Location Mismatch.
- Property Unavailable.
- Requirement Changed.
- Pending Customer Response.
- Other.

### Identified Gap

Without structured feedback and outcome information, the consultancy may have difficulty understanding whether recommended properties are suitable and what action should follow.

### Potential Root Cause Hypotheses

- Feedback may be recorded as free text.
- Outcome categories may not be standardized.
- Customer responses may not be linked to individual properties.
- Subsequent actions may not be generated consistently.

### Business Impact

- Incomplete customer preference history.
- Repeated unsuitable recommendations.
- Difficulty identifying changing requirements.
- Limited matching performance analysis.

### Recommendation

Introduce structured customer feedback with:

1. Property-level feedback.
2. Customer and requirement association.
3. Feedback date.
4. Feedback source.
5. Outcome category.
6. Reason for rejection where applicable.
7. Follow-up required indicator.
8. Requirement update indicator.
9. Site visit linkage where relevant.

### Proposed Closure Criteria

- Feedback can be recorded for individual properties.
- Standard outcome categories are available.
- Rejection reasons can be captured where applicable.
- Customer requirement changes can be initiated through an appropriate process.
- Feedback is available for future matching activities.

### Traceability

PC-PA-032, PC-PA-034, PC-PA-036, PC-PA-037.

---

## 6.11 GAP-083 – Duplicate Property Result Identification and Consolidation

| Attribute | Details |
|---|---|
| Gap ID | GAP-083 |
| Process Group | PG-008 |
| Process ID | PR-030, PR-031 |
| Gap Category | Data and Information |
| Gap Type | Data Quality / Search Result Enhancement |
| Impact | Moderate |
| Priority | P3 – Medium |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state process depends on property inventory information from PG-001.

The handling of duplicate property records in search results requires validation.

### To-Be Design

The future-state design relies on unique property identification and duplicate controls.

The search process should retrieve the appropriate property record and avoid unnecessarily presenting duplicate entries for the same underlying property.

### Identified Gap

If duplicate property records exist, customers and agents may encounter repeated or conflicting search results.

### Potential Root Cause Hypotheses

- Duplicate property records may be created.
- Property identification may not be consistent.
- Similar property descriptions may not be consolidated.
- Duplicate detection may not be applied during search.

### Business Impact

- Repeated recommendations.
- Confusing property comparisons.
- Inaccurate property counts.
- Reduced confidence in search results.

### Recommendation

Align property search with PG-001 data controls.

Introduce:

1. Unique property identifiers.
2. Duplicate detection.
3. Duplicate resolution.
4. Search result consolidation.
5. Relationship preservation.
6. Data quality review.

### Proposed Closure Criteria

- Search results use unique property references.
- Duplicate records can be identified.
- Consolidated records preserve relevant history.
- Duplicate properties are not unintentionally presented as separate options.

### Traceability

PC-PA-030, PC-PA-037, PC-PA-058.

---

## 6.12 GAP-084 – Search, Matching and Recommendation Performance Reporting

| Attribute | Details |
|---|---|
| Gap ID | GAP-084 |
| Process Group | PG-008 |
| Process ID | PR-030 to PR-032 |
| Gap Category | Reporting and Performance |
| Gap Type | Reporting / Management Visibility Enhancement |
| Impact | Moderate |
| Priority | P3 – Medium |
| Status | Candidate – Pending Validation |

### AS-IS Reference

The current-state process includes property search and recommendation activities.

The availability of structured reporting on search effectiveness and customer responses requires validation.

### To-Be Design

The future-state process proposes operational reporting relating to property discovery and matching.

Potential reporting dimensions include:

- Search activities by date.
- Searches by agent.
- Searches by transaction type.
- Search criteria distribution.
- Number of matching properties.
- Recommendations made.
- Properties shortlisted.
- Customer feedback outcomes.
- Site visit requests from recommendations.
- Property availability issues.
- Requirement changes following feedback.

### Identified Gap

Without structured search and matching reporting, management may have limited visibility into how effectively customer requirements are being translated into property recommendations.

### Potential Root Cause Hypotheses

- Search activity information may not be recorded consistently.
- Match outcomes may not be standardized.
- Property recommendations may not be traceable.
- Reporting dimensions may not be agreed.

### Business Impact

- Limited process performance visibility.
- Difficulty identifying common customer requirements.
- Reduced ability to identify property inventory gaps.
- Limited insight into customer response patterns.

### Recommendation

Introduce reporting capabilities with:

1. Search activity summaries.
2. Recommendation counts.
3. Shortlist and feedback analysis.
4. Search outcome reporting.
5. Agent-wise activity views.
6. Property availability issue reporting.
7. Requirement category analysis.
8. Data completeness indicators.

Numerical performance targets should be established only after the business approves measurement definitions and baseline collection methods.

### Proposed Closure Criteria

- Reporting definitions are documented.
- Search and recommendation activities are traceable.
- Customer feedback can be analyzed.
- Reports can be filtered by relevant business dimensions.
- Results reconcile with underlying property and activity records.

### Traceability

PC-PA-037, PC-PA-041.

---

# 7. Root Cause Analysis

## 7.1 Potential Root Cause Summary

| Root Cause ID | Potential Root Cause | Related Gaps |
|---|---|---|
| PG008-RCA-001 | Customer property requirements may not be captured in a standardized structure | GAP-073 |
| PG008-RCA-002 | Search criteria may not be consistently defined or reusable | GAP-074, GAP-076 |
| PG008-RCA-003 | Property search attributes may be incomplete or inconsistent | GAP-075, GAP-083 |
| PG008-RCA-004 | Requirement-to-property matching rules may not be formally defined | GAP-077 |
| PG008-RCA-005 | Property availability and readiness may not be sufficiently controlled | GAP-078 |
| PG008-RCA-006 | Recommendation decisions may lack transparent supporting information | GAP-079 |
| PG008-RCA-007 | Shortlists and property sharing history may not be centrally maintained | GAP-080, GAP-081 |
| PG008-RCA-008 | Customer feedback and match outcomes may not be consistently recorded | GAP-082 |
| PG008-RCA-009 | Search and matching activities may not be sufficiently structured for reporting | GAP-084 |

## 7.2 Root Cause Validation

These root causes are hypotheses and require validation.

Validation should determine:

- How customer requirements are captured.
- Which property attributes are used during search.
- Whether mandatory and preferred criteria are distinguished.
- How suitable properties are identified.
- How property availability is confirmed.
- How recommendations are explained.
- Whether property shortlists are maintained.
- How properties are shared with customers.
- How feedback is recorded.
- Whether matching results and outcomes are reported.

---

# 8. Impact Assessment

## 8.1 Business Impact Summary

| Impact Area | Potential Effect |
|---|---|
| Customer Experience | Recommendations may not consistently reflect customer preferences |
| Search Efficiency | Additional effort to identify suitable properties |
| Property Data Quality | Incomplete information may affect matching accuracy |
| Agent Productivity | Repeated manual filtering and comparison |
| Property Availability | Risk of recommending outdated or unsuitable listings |
| Customer Engagement | Incomplete feedback and sharing history |
| Process Continuity | Fragmented transition from matching to site visits |
| Management Oversight | Limited visibility into search outcomes |
| Reporting | Difficulty evaluating matching effectiveness |
| Data Governance | Duplicate property results and inconsistent attributes |

## 8.2 Priority Distribution

| Priority | Number of Gaps | Gap IDs |
|---|---:|---|
| P2 – High | 7 | GAP-073, GAP-074, GAP-075, GAP-076, GAP-077, GAP-078, GAP-082 |
| P3 – Medium | 5 | GAP-079, GAP-080, GAP-081, GAP-083, GAP-084 |
| P1 – Critical | 0 | None currently identified |
| P4 – Low | 0 | None currently identified |

The priority distribution is preliminary and may change following validation.

---

# 9. Recommended Improvement Roadmap

## 9.1 Improvement Initiatives

| Initiative ID | Improvement Initiative | Related Gaps | Proposed Priority |
|---|---|---|---|
| PG008-IMP-001 | Standardize customer property requirement information | GAP-073 | P2 |
| PG008-IMP-002 | Establish reusable search criteria | GAP-074 | P2 |
| PG008-IMP-003 | Improve property search data quality | GAP-075 | P2 |
| PG008-IMP-004 | Introduce multi-criteria property search | GAP-076 | P2 |
| PG008-IMP-005 | Establish structured requirement matching | GAP-077 | P2 |
| PG008-IMP-006 | Introduce property availability validation | GAP-078 | P2 |
| PG008-IMP-007 | Improve recommendation transparency | GAP-079 | P3 |
| PG008-IMP-008 | Introduce centralized shortlisting | GAP-080 | P3 |
| PG008-IMP-009 | Maintain property sharing history | GAP-081 | P3 |
| PG008-IMP-010 | Standardize feedback and match outcomes | GAP-082 | P2 |
| PG008-IMP-011 | Improve duplicate property detection in search results | GAP-083 | P3 |
| PG008-IMP-012 | Introduce matching performance reporting | GAP-084 | P3 |

## 9.2 Recommended Implementation Sequence

| Sequence | Activity | Expected Output |
|---|---|---|
| 1 | Confirm customer requirement structure | Requirement data model |
| 2 | Define search criteria and filters | Search criteria catalogue |
| 3 | Confirm property data quality dependencies | Property data standards |
| 4 | Define search and filtering capabilities | Search requirements |
| 5 | Define matching rules | Matching criteria framework |
| 6 | Define availability and readiness controls | Availability validation rules |
| 7 | Define recommendation information | Recommendation model |
| 8 | Define shortlist and sharing workflows | Shortlist and sharing capabilities |
| 9 | Define feedback and outcome categories | Feedback model |
| 10 | Define duplicate result handling | Search data quality controls |
| 11 | Define dashboards and reports | Reporting requirements |

---

# 10. Cross-Process Dependencies

Property Search and Matching depends on reliable information from several process groups.

| Process Group | Dependency | Related Gaps |
|---|---|---|
| PG-001 – Property Acquisition and Management | Supplies property inventory, attributes and availability information | GAP-075, GAP-078, GAP-083 |
| PG-002 – Property Owner and Seller Management | Provides owner and representative context where needed | GAP-078 |
| PG-003 – Customer Management | Provides customer profile and preference information | GAP-073, GAP-082 |
| PG-004 – Enquiry Management | Provides incoming property enquiry context | GAP-073 |
| PG-005 – Lead and Opportunity Management | Provides qualified requirement and transaction context | GAP-073, GAP-077 |
| PG-006 – Agent Assignment and Coordination | Provides responsible agent information | GAP-079, GAP-081 |
| PG-007 – Follow-up Management | Supports customer communication and feedback follow-ups | GAP-081, GAP-082 |
| PG-009 – Site Visit Management | Receives selected properties for visit coordination | GAP-080, GAP-082 |
| PG-010 – Negotiation Management | Receives customer interest and selected property context | GAP-082 |
| PG-012 – Management Reporting | Consumes search and matching information | GAP-084 |
| PG-013 – User and Access Administration | Controls access to customer and property information | GAP-073, GAP-081, GAP-084 |

## 10.1 Important Matching Principles

The following principles should be maintained:

1. Customer requirements and property records must remain separate business entities.
2. A customer may have multiple property requirements.
3. A requirement may produce multiple property matches.
4. A property may match multiple customer requirements.
5. Mandatory requirements should be distinguished from preferences.
6. A partial match should not be presented as an exact match.
7. Search results should exclude unsuitable inactive records according to approved rules.
8. Availability should be reconfirmed where required.
9. Agent review should precede customer recommendations where defined by the business.
10. Recommendations should explain relevant matching criteria.
11. Shortlisting does not constitute a confirmed site visit.
12. Customer feedback should be associated with the relevant property and requirement.
13. A change in customer requirements should trigger appropriate re-evaluation.
14. Duplicate property records should not create misleading search results.
15. Property matching does not establish legal title, physical condition or regulatory compliance.

---

# 11. Requirement Implications

The following requirement areas should be considered during detailed requirements analysis.

Formal FR and NFR identifiers will be allocated in the requirements documentation.

| Requirement Area | Requirement Implication | Related Gaps |
|---|---|---|
| Requirement Management | Capture structured customer property requirements | GAP-073 |
| Search Criteria | Support standardized search conditions | GAP-074 |
| Property Data Quality | Validate search-related property attributes | GAP-075 |
| Property Search | Support combined search filters | GAP-076 |
| Matching | Compare customer requirements with property information | GAP-077 |
| Availability | Validate recorded property availability and readiness | GAP-078 |
| Recommendation | Explain relevant match characteristics | GAP-079 |
| Shortlisting | Maintain customer-specific property shortlists | GAP-080 |
| Property Sharing | Record property recommendation and sharing activity | GAP-081 |
| Feedback | Record customer response and match outcomes | GAP-082 |
| Duplicate Management | Prevent duplicate property presentation | GAP-083 |
| Reporting | Provide search and matching dashboards | GAP-084 |

---

# 12. Validation Questions

## 12.1 Customer Requirement Capture

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG008-OQ-001 | Which property requirements must be mandatory during requirement capture? | GAP-073 |
| PG008-OQ-002 | Which criteria should be treated as preferences rather than mandatory conditions? | GAP-073 |
| PG008-OQ-003 | Can one customer maintain multiple active property requirements? | GAP-073 |
| PG008-OQ-004 | Can customer requirements be changed during an active search? | GAP-073 |

## 12.2 Search and Property Data

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG008-OQ-005 | Which property attributes should be available as search filters? | GAP-074 |
| PG008-OQ-006 | Should users be able to combine multiple search conditions? | GAP-076 |
| PG008-OQ-007 | Which location search options are required? | GAP-076 |
| PG008-OQ-008 | Which property fields must be complete before a property becomes searchable? | GAP-075 |
| PG008-OQ-009 | How frequently should property availability be reconfirmed? | GAP-078 |

## 12.3 Matching and Recommendation

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG008-OQ-010 | Which criteria should determine an exact property match? | GAP-077 |
| PG008-OQ-011 | Should partial matches be displayed separately? | GAP-077 |
| PG008-OQ-012 | Should matching be rule-based in the initial release? | GAP-077 |
| PG008-OQ-013 | Who should review recommendations before they are shared? | GAP-079 |
| PG008-OQ-014 | Should the system explain which customer criteria a property satisfies? | GAP-079 |

## 12.4 Shortlisting, Sharing and Feedback

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG008-OQ-015 | Should customers have one or multiple shortlists per requirement? | GAP-080 |
| PG008-OQ-016 | Should users be able to compare shortlisted properties side by side? | GAP-080 |
| PG008-OQ-017 | Which property sharing methods are required in the initial release? | GAP-081 |
| PG008-OQ-018 | Should property sharing be recorded even when performed outside the platform? | GAP-081 |
| PG008-OQ-019 | Which customer feedback categories should be supported? | GAP-082 |
| PG008-OQ-020 | Should rejection reasons be mandatory for certain outcomes? | GAP-082 |

## 12.5 Reporting and Governance

| Question ID | Validation Question | Related Gap |
|---|---|---|
| PG008-OQ-021 | Which matching and recommendation indicators should managers monitor? | GAP-084 |
| PG008-OQ-022 | Should reports include property availability issues? | GAP-084 |
| PG008-OQ-023 | How should duplicate property search results be handled? | GAP-083 |
| PG008-OQ-024 | Which users should be allowed to view customer search history? | GAP-081 |
| PG008-OQ-025 | Should advanced map-based or AI-assisted matching be considered for a future release? | GAP-076, GAP-077 |

---

# 13. Assumptions

| Assumption ID | Assumption Description | Validation Requirement |
|---|---|---|
| PG008-ASM-001 | Property searches are based on customer requirements | Confirm requirement-driven search |
| PG008-ASM-002 | Customer requirements may contain mandatory and preferred criteria | Confirm requirement model |
| PG008-ASM-003 | The property inventory is the primary source of searchable property information | Confirm data source |
| PG008-ASM-004 | A customer may receive multiple property recommendations | Confirm recommendation workflow |
| PG008-ASM-005 | A property may be relevant to more than one customer | Confirm relationship model |
| PG008-ASM-006 | Agent review may be required before customer recommendation | Confirm review responsibility |
| PG008-ASM-007 | Availability information may require periodic reconfirmation | Confirm availability process |
| PG008-ASM-008 | Customers may provide feedback on individual property options | Confirm feedback process |
| PG008-ASM-009 | Shortlisting and site visit scheduling are separate activities | Confirm process boundary |
| PG008-ASM-010 | Initial matching can use approved rule-based criteria | Confirm solution approach |

---

# 14. Constraints

| Constraint ID | Constraint Description |
|---|---|
| PG008-CON-001 | Search effectiveness depends on the quality of property inventory data. |
| PG008-CON-002 | Matching accuracy depends on complete customer requirement information. |
| PG008-CON-003 | Search filters depend on standardized property attributes. |
| PG008-CON-004 | Availability validation depends on timely property information updates. |
| PG008-CON-005 | Advanced location and AI matching capabilities require separate scope and feasibility assessment. |
| PG008-CON-006 | External communication integration depends on technical and business decisions. |
| PG008-CON-007 | Customer feedback and search history are subject to appropriate access controls. |
| PG008-CON-008 | Recommendation logic must not imply legal or physical verification of properties. |

---

# 15. Risks

| Risk ID | Risk Description | Potential Impact | Proposed Mitigation |
|---|---|---|---|
| PG008-RSK-001 | Customer requirements are incomplete | Poor search results | Introduce requirement validation |
| PG008-RSK-002 | Property attributes are inconsistent | Inaccurate filtering | Standardize property data |
| PG008-RSK-003 | Search criteria do not reflect customer priorities | Unsuitable recommendations | Separate mandatory and preferred criteria |
| PG008-RSK-004 | Matching rules are too restrictive or too broad | Relevant properties may be missed or unsuitable properties returned | Validate matching rules |
| PG008-RSK-005 | Property availability information is outdated | Customer dissatisfaction | Introduce availability confirmation |
| PG008-RSK-006 | Recommendations lack explanation | Reduced customer confidence | Provide match rationale |
| PG008-RSK-007 | Shortlists are not maintained | Fragmented customer preferences | Introduce centralized shortlisting |
| PG008-RSK-008 | Customer feedback is not recorded | Limited learning from recommendations | Standardize feedback outcomes |
| PG008-RSK-009 | Duplicate properties appear in search results | Confusing recommendations | Align with property duplicate controls |
| PG008-RSK-010 | Search reports use inconsistent information | Misleading management insights | Establish reporting definitions |

---

# 16. Gap Closure Criteria

The PG-008 gap analysis should be considered ready for closure when:

1. Candidate gaps have been reviewed and validated.
2. Confirmed gaps are distinguished from rejected or deferred findings.
3. Customer property requirement fields have been reviewed.
4. Mandatory and preferred search criteria have been distinguished.
5. Property search attributes and filters have been agreed.
6. Property data quality dependencies have been assessed.
7. Matching rules and partial-match handling have been reviewed.
8. Property availability and readiness controls have been agreed.
9. Recommendation and agent review responsibilities have been defined.
10. Shortlisting and property sharing requirements have been validated.
11. Customer feedback and match outcome categories have been reviewed.
12. Search and matching reporting requirements have been documented.
13. Requirement implications have been transferred into the requirements backlog.
14. The consolidated gap register has been updated.
15. Outstanding validation questions have assigned owners.

---

# 17. Consolidated Gap Register Update

The following entries should be added to PC-PA-057 – Consolidated Gap Register.

| Gap ID | Process Group | Gap Title | Priority | Initial Status |
|---|---|---|---|---|
| GAP-073 | PG-008 | Standardized Customer Property Requirement Capture | P2 | Candidate – Pending Validation |
| GAP-074 | PG-008 | Structured and Configurable Property Search Criteria | P2 | Candidate – Pending Validation |
| GAP-075 | PG-008 | Consistent Property Attribute and Search Data Quality | P2 | Candidate – Pending Validation |
| GAP-076 | PG-008 | Multi-Criteria Property Search and Filtering Capability | P2 | Candidate – Pending Validation |
| GAP-077 | PG-008 | Structured Customer Requirement-to-Property Matching | P2 | Candidate – Pending Validation |
| GAP-078 | PG-008 | Property Availability and Readiness Validation Before Recommendation | P2 | Candidate – Pending Validation |
| GAP-079 | PG-008 | Transparent Match Suitability Assessment and Recommendation | P3 | Candidate – Pending Validation |
| GAP-080 | PG-008 | Centralized Property Shortlisting and Comparison | P3 | Candidate – Pending Validation |
| GAP-081 | PG-008 | Structured Property Sharing and Recommendation History | P3 | Candidate – Pending Validation |
| GAP-082 | PG-008 | Standardized Customer Feedback and Match Outcome Recording | P2 | Candidate – Pending Validation |
| GAP-083 | PG-008 | Duplicate Property Result Identification and Consolidation | P3 | Candidate – Pending Validation |
| GAP-084 | PG-008 | Search, Matching and Recommendation Performance Reporting | P3 | Candidate – Pending Validation |

**Process Group Coverage Update**

| Attribute | Value |
|---|---|
| Process Group | PG-008 |
| Process Group Name | Property Search and Matching |
| Candidate Gaps Identified | 12 |
| Gap ID Range | GAP-073 to GAP-084 |
| Validation Status | Pending |
| Process Analysis Status | Draft – For Analysis and Validation |

---

# 18. Conclusion

The PG-008 gap analysis identifies twelve candidate improvement areas covering customer requirement capture, search criteria, property data quality, multi-criteria search, requirement matching, availability validation, recommendation transparency, shortlisting, property sharing, customer feedback, duplicate result handling and reporting.

The most significant improvement themes are:

- Standardizing customer property requirements.
- Improving the quality and consistency of searchable property information.
- Introducing structured property search and matching.
- Validating property availability before recommendation.
- Making recommendation decisions more transparent.
- Maintaining centralized shortlists and sharing history.
- Capturing customer feedback and matching outcomes.
- Improving management visibility into search and recommendation activities.

These improvements are intended to make property discovery more consistent, traceable and aligned with customer requirements.

The identified gaps remain subject to validation and prioritization before being translated into approved solution requirements.

---

# 19. Review and Approval

## 19.1 Review Status

| Review Item | Status |
|---|---|
| AS-IS and To-Be comparison | Completed – Draft Analysis |
| Candidate gap identification | Completed |
| Impact and priority assessment | Preliminary |
| Root cause assessment | Hypotheses identified |
| Cross-process dependency analysis | Completed – Proposed |
| Requirement implications | Identified |
| Stakeholder validation | Pending |
| Gap register reconciliation | Pending |
| Final approval | Pending |

## 19.2 Approval Record

| Role | Name | Approval Status | Date |
|---|---|---|---|
| Business Analyst | Rushikesh Gaikwad | Prepared | 03 January 2027 |
| Business Owner / Sponsor | To be confirmed | Pending | — |
| Sales Manager / Process Representative | To be confirmed | Pending | — |
| Project Manager / Delivery Lead | To be confirmed | Pending | — |

---

**End of Document**

*Document ID: PC-PA-065 | Version: 1.0 | Status: Draft – For Analysis and Validation*
# AS-IS Property Search and Matching – Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document ID | PC-PA-018 |
| Document Name | AS-IS Property Search and Matching – Process Diagram |
| Document Version | 1.0 |
| Process Group | PG-008 – Property Search and Matching |
| Related Process IDs | PR-029, PR-030, PR-031, PR-032 |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Role | Business Analyst |
| Date | 01 December 2026 |
| Document Status | Draft – For Analysis and Validation |
| Review Status | Pending |
| Approval Status | Not Approved – Simulated Case Study |
| Related Analysis Document | PC-PA-017 – AS-IS Property Search and Matching Process Analysis |
| Related Customer Process | PC-PA-009 – AS-IS Customer Management Process Analysis |
| Related Property Process | PC-PA-015 – AS-IS Property Acquisition and Management Process Analysis |

---

## 1. Purpose

The purpose of this document is to visually represent the proposed AS-IS Property Search and Matching process for Vaishnavi Realty.

The diagram illustrates how a buyer's or tenant's property requirement is captured, translated into search criteria, matched against available property inventory, evaluated, shortlisted and communicated to the customer.

It also represents customer feedback, repeated search cycles, no-match outcomes and the handoff to Site Visit Management.

The diagram is intended to:

- Establish a common understanding of the proposed workflow.
- Visualize responsibilities across customers, agents, operations and management.
- Identify decision points and process exceptions.
- Highlight information handoffs with related processes.
- Provide a baseline for future To-Be process design and gap analysis.

**Case study qualification:** This is a hypothetical AS-IS reference model prepared for a simulated portfolio project. It is not a verified representation of Vaishnavi Realty's actual operating procedures.

## 2. Process Overview

| Attribute | Description |
|---|---|
| Process Group | PG-008 – Property Search and Matching |
| PR-029 | Customer Requirement Capture and Search Criteria Definition |
| PR-030 | Property Search and Candidate Identification |
| PR-031 | Property Evaluation and Shortlisting |
| PR-032 | Property Recommendation and Match Feedback Management |
| Proposed Process Owner | Sales Manager |
| Primary Operational Role | Real Estate Agent |
| Supporting Role | Operations Coordinator |
| Process Trigger | Buyer or tenant expresses a property requirement |
| Primary Output | Customer-specific property shortlist and recorded next action |
| Related Downstream Process | PG-009 – Site Visit Management |

## 3. Process Participants

| Participant | Responsibility |
|---|---|
| Buyer / Tenant | Communicates requirements and evaluates recommendations |
| Real Estate Agent | Captures requirements, searches inventory, evaluates options and shares recommendations |
| Operations Coordinator | Supports customer and property information retrieval and updates |
| Sales Manager | Oversees search activities and resolves escalations |
| Property Owner / Seller | Provides property clarification and availability confirmation when needed |

## 4. AS-IS Process Flow Diagram

The following Mermaid flowchart illustrates the proposed workflow.

```mermaid
flowchart TB

    START([Start: Customer expresses property requirement])

    subgraph CUSTOMER["Buyer / Tenant"]
        C1["Communicate property requirement"]
        C2["Clarify preferences and constraints"]
        C3["Review recommended properties"]
        C4{"Interested in any property?"}
        C5["Provide feedback or rejection reason"]
        C6["Request alternative properties"]
        C7["Confirm interest in site visit"]
        C8["Revise requirement or suspend search"]
    end

    subgraph AGENT["Real Estate Agent"]
        A1["Identify customer"]
        A2{"Customer profile exists?"}
        A3["Request customer registration"]
        A4["Retrieve customer profile"]
        A5["Capture property requirement"]
        A6{"Requirement sufficiently clear?"}
        A7["Clarify requirement with customer"]
        A8["Define search criteria"]
        A9["Classify mandatory and preferred criteria"]
        A10["Search available property inventory"]
        A11{"Candidate properties found?"}
        A12["Review candidate property information"]
        A13{"Property information reliable?"}
        A14["Request property information clarification"]
        A15["Evaluate candidates against requirements"]
        A16{"Mandatory criteria satisfied?"}
        A17["Prepare property shortlist"]
        A18["Share recommendations with customer"]
        A19["Record customer feedback"]
        A20{"Site visit requested?"}
        A21["Initiate site visit handoff"]
        A22["Refine search criteria"]
        A23["Record no-match outcome"]
        A24["Record suspended or closed requirement"]
        A25["Coordinate additional property search"]
    end

    subgraph OPS["Operations Coordinator"]
        O1["Retrieve customer information"]
        O2["Retrieve property information"]
        O3["Clarify missing property details"]
        O4["Support property record updates"]
    end

    subgraph MANAGER["Sales Manager"]
        M1["Review escalated search requirement"]
        M2["Support alternative search or prioritization"]
        M3["Review unresolved no-match requirement"]
    end

    subgraph PROPERTY["Property Owner / Seller"]
        P1["Provide property clarification"]
        P2["Confirm current availability"]
    end

    subgraph INVENTORY["Property Inventory"]
        I1[("Property Information Repository")]
        I2["Candidate property records"]
        I3["Availability and listing information"]
    end

    subgraph DOWNSTREAM["Site Visit Management – PG-009"]
        S1["Receive customer and property handoff"]
        S2["Coordinate site visit"]
    end

    END1([End: Recommendations shared and awaiting feedback])
    END2([End: Site visit process initiated])
    END3([End: No suitable match identified])
    END4([End: Requirement suspended or closed])

    START --> C1
    C1 --> A1
    A1 --> A2

    A2 -- "No" --> A3
    A3 --> O1
    O1 --> A5

    A2 -- "Yes" --> A4
    A4 --> O1
    O1 --> A5

    A5 --> A6
    A6 -- "No" --> A7
    A7 --> C2
    C2 --> A5

    A6 -- "Yes" --> A8
    A8 --> A9
    A9 --> A10

    A10 --> I1
    I1 --> I2
    I2 --> I3
    I3 --> A11

    A11 -- "No" --> A23
    A23 --> M3
    M3 --> M1
    M1 --> M2
    M2 --> A25
    A25 --> C6
    C6 --> A22
    A22 --> A8

    A11 -- "Yes" --> A12
    A12 --> O2
    O2 --> A13

    A13 -- "No" --> A14
    A14 --> O3
    O3 --> P1
    P1 --> O4
    O4 --> P2
    P2 --> A12

    A13 -- "Yes" --> A15
    A15 --> A16

    A16 -- "No" --> A22
    A16 -- "Yes" --> A17

    A17 --> A18
    A18 --> C3
    C3 --> C4

    C4 -- "Yes" --> C7
    C7 --> A20

    A20 -- "Yes" --> A21
    A21 --> S1
    S1 --> S2
    S2 --> END2

    A20 -- "No" --> A19
    C4 -- "No" --> C5
    C5 --> A19

    A19 --> A22
    A22 --> A8

    A18 --> END1

    A23 --> END3

    A22 --> C8
    C8 --> A24
    A24 --> END4
```

**Diagram interpretation note:** This is a BPMN-inspired Mermaid flowchart, not a formal BPMN 2.0 model. The diagram simplifies some operational interactions for readability. All activities and decision paths require validation.

## 5. Process Stage Description

| Stage | Activity | Responsible Role | Output |
|---|---|---|---|
| 1 | Receive property requirement | Buyer / Tenant | Initial requirement |
| 2 | Identify and retrieve customer | Agent / Operations Coordinator | Customer profile |
| 3 | Capture and clarify preferences | Agent / Buyer / Tenant | Requirement details |
| 4 | Define search criteria | Agent | Structured criteria |
| 5 | Search property inventory | Agent | Candidate properties |
| 6 | Verify candidate information | Agent / Operations Coordinator | Reviewed property information |
| 7 | Confirm availability where needed | Agent / Property Owner | Availability information |
| 8 | Evaluate suitability | Agent | Evaluated candidates |
| 9 | Prepare shortlist | Agent | Property shortlist |
| 10 | Share recommendations | Agent | Customer recommendations |
| 11 | Capture feedback | Agent / Buyer / Tenant | Feedback and next action |
| 12 | Initiate site visit where requested | Agent / Site Visit Process | Site visit handoff |
| 13 | Refine criteria and repeat search | Agent | Updated search cycle |
| 14 | Record no-match or suspension | Agent / Sales Manager | Search outcome |

## 6. Decision Gateway Register

| Gateway ID | Decision | Yes / Positive Path | No / Alternate Path |
|---|---|---|---|
| PSM-DEC-001 | Does customer profile exist? | Retrieve customer profile | Initiate customer registration |
| PSM-DEC-002 | Is requirement sufficiently clear? | Define search criteria | Clarify customer preferences |
| PSM-DEC-003 | Are candidate properties available? | Review candidate properties | Record no-match outcome |
| PSM-DEC-004 | Is property information reliable? | Evaluate suitability | Request clarification |
| PSM-DEC-005 | Are mandatory criteria satisfied? | Prepare shortlist | Refine criteria or exclude candidate |
| PSM-DEC-006 | Is customer interested in a recommendation? | Determine next action | Record rejection and feedback |
| PSM-DEC-007 | Is a site visit requested? | Handoff to PG-009 | Continue matching or follow-up |
| PSM-DEC-008 | Does customer want alternatives? | Repeat search | Retain current outcome |
| PSM-DEC-009 | Is requirement still active? | Continue search | Suspend or close requirement |

## 7. Handoff Register

| Handoff ID | From | To | Information Transferred |
|---|---|---|---|
| PSM-HO-001 | Customer Management | Property Search and Matching | Customer identity and profile |
| PSM-HO-002 | Enquiry Management | Property Search and Matching | Initial enquiry and requirement context |
| PSM-HO-003 | Lead and Opportunity Management | Property Search and Matching | Qualified customer interest |
| PSM-HO-004 | Property Acquisition and Management | Property Search and Matching | Property information and availability |
| PSM-HO-005 | Property Search and Matching | Follow-up Management | Pending customer response and next action |
| PSM-HO-006 | Property Search and Matching | Site Visit Management | Customer, property and visit request |
| PSM-HO-007 | Property Search and Matching | Lead and Opportunity Management | Customer interest and progression information |
| PSM-HO-008 | Property Search and Matching | Management Reporting | Search and recommendation outcomes |

## 8. Exception Register

| Exception ID | Scenario | Expected Response |
|---|---|---|
| PSM-EX-001 | Customer requirement is unclear | Request clarification |
| PSM-EX-002 | No matching properties are available | Record no-match outcome |
| PSM-EX-003 | Candidate property information is incomplete | Request clarification |
| PSM-EX-004 | Property availability is uncertain | Reconfirm before recommendation |
| PSM-EX-005 | Customer rejects all recommendations | Record feedback and refine criteria |
| PSM-EX-006 | Customer changes budget or location | Update search criteria |
| PSM-EX-007 | Property becomes unavailable | Remove or reconsider the candidate |
| PSM-EX-008 | Customer requests a site visit | Initiate PG-009 handoff |
| PSM-EX-009 | Customer does not respond | Initiate follow-up through PG-007 |
| PSM-EX-010 | Customer suspends search | Update requirement status |
| PSM-EX-011 | Customer withdraws requirement | Record closure |
| PSM-EX-012 | Duplicate search effort occurs | Coordinate agent ownership |
| PSM-EX-013 | Property price changes | Verify and update recommendation details |
| PSM-EX-014 | Multiple candidate properties are equally suitable | Apply agreed prioritization or discuss options with customer |

## 9. Potential Improvement Areas

| Observation ID | Improvement Area | Potential Benefit |
|---|---|---|
| PSM-OBS-001 | Standardized customer requirement capture | Consistent search inputs |
| PSM-OBS-002 | Mandatory and preferred criteria classification | Better suitability assessment |
| PSM-OBS-003 | Centralized property search | Reduced search effort |
| PSM-OBS-004 | Availability verification | More accurate recommendations |
| PSM-OBS-005 | Structured shortlist preparation | Consistent customer communication |
| PSM-OBS-006 | Customer feedback recording | Better matching refinement |
| PSM-OBS-007 | Search history maintenance | Improved continuity |
| PSM-OBS-008 | No-match outcome tracking | Better management visibility |
| PSM-OBS-009 | Site visit handoff standardization | Improved coordination |
| PSM-OBS-010 | Search performance reporting | Better operational monitoring |

These are potential improvement opportunities, not confirmed process deficiencies.

## 10. Validation Checklist

| Validation ID | Validation Item | Proposed Stakeholder |
|---|---|---|
| VAL-001 | Confirm requirement intake channels | Agent / Sales Manager |
| VAL-002 | Confirm mandatory requirement attributes | Agent |
| VAL-003 | Confirm how search criteria are defined | Agent |
| VAL-004 | Confirm available property search sources | Agent / Operations Coordinator |
| VAL-005 | Confirm property availability verification practices | Agent |
| VAL-006 | Confirm suitability assessment criteria | Sales Manager / Agent |
| VAL-007 | Confirm how property shortlists are prepared | Agent |
| VAL-008 | Confirm recommendation communication channels | Agent |
| VAL-009 | Confirm feedback recording practices | Agent |
| VAL-010 | Confirm no-match handling | Sales Manager |
| VAL-011 | Confirm search ownership and agent coordination | Sales Manager |
| VAL-012 | Confirm site visit handoff requirements | Agent / Site Visit Process Owner |
| VAL-013 | Confirm search and matching reporting needs | Business Owner / Sales Manager |

## 11. Modelling Assumptions and Limitations

1. Buyers and tenants are assumed to communicate property requirements to agents.
2. Customer information is assumed to be available through the Customer Management process.
3. Property information is assumed to be available through the Property Acquisition and Management process.
4. The agent is modelled as the primary operational owner of property matching.
5. The Operations Coordinator is modelled as a supporting role.
6. Property availability may require reconfirmation.
7. Customer feedback may result in repeated search cycles.
8. A site visit request is handed off to the separate Site Visit Management process.
9. No automated recommendation engine or AI-based matching capability is assumed.
10. The workflow is a hypothetical reference model and requires stakeholder validation.
11. Mermaid flowchart notation does not provide all formal BPMN 2.0 semantics, event types or execution-level modelling detail.

## 12. Related Documents

| Document ID | Document Name | Relationship |
|---|---|---|
| PC-PA-001 | Business Process Inventory and Analysis Framework | Process hierarchy |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment | Process boundaries |
| PC-PA-009 | AS-IS Customer Management Process Analysis | Customer information dependency |
| PC-PA-015 | AS-IS Property Acquisition and Management Process Analysis | Property inventory dependency |
| PC-PA-017 | AS-IS Property Search and Matching Process Analysis | Detailed process analysis |

## 13. Review and Approval

| Review Role | Name | Status |
|---|---|---|
| Prepared By – Business Analyst | Rushikesh Gaikwad | Prepared |
| Business Owner / Sponsor | Not assigned | Pending |
| Sales Manager | Not assigned | Pending |
| Real Estate Agent Representative | Not assigned | Pending |
| Operations Coordinator | Not assigned | Pending |

**Document Status:** Draft – For Analysis and Validation

**Approval Note:** This document is part of a simulated portfolio case study. No actual client approval or stakeholder validation is claimed.

---

**End of Document**
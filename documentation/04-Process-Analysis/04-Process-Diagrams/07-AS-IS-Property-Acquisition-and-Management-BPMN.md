# AS-IS Property Acquisition and Management – Process Diagram

## Document Control

| Attribute | Details |
|---|---|
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document ID | PC-PA-016 |
| Document Name | AS-IS Property Acquisition and Management – Process Diagram |
| Process Group | PG-001 – Property Acquisition and Management |
| Related Process IDs | PR-001, PR-002, PR-003, PR-004 |
| Document Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Date | 01 December 2026 |
| Parent Analysis Document | PC-PA-015 – Detailed AS-IS Process Analysis – Property Acquisition and Management |
| Related Process Document | PC-PA-013 – AS-IS Property Owner and Seller Management Process Analysis |
| Review Status | Pending |
| Approval Status | Not Approved – Simulated Case Study |

---

## 1. Purpose

The purpose of this document is to visually represent the proposed AS-IS workflow for Property Acquisition and Management at Vaishnavi Realty.

The diagram illustrates the activities, participants, decision points, information exchanges, exceptions and process outcomes involved in identifying a property, capturing its information, assessing its suitability, preparing it for listing and maintaining its availability information.

This process model is intended to:

- Establish a common understanding of the proposed current-state reference workflow.
- Visualize interactions between property owners, agents, operations coordinators and sales managers.
- Identify decision points and potential process delays.
- Highlight information handoffs between property management and related business processes.
- Provide a baseline for future To-Be process design and gap analysis.

**Important:** This is a simulated portfolio case study. The workflow is a hypothetical AS-IS reference model developed from the defined business scenario. It is not based on verified operational observation, actual stakeholder interviews or confirmed client procedures.

## 2. Process Overview

| Attribute | Description |
|---|---|
| Process Group | PG-001 – Property Acquisition and Management |
| Process 1 | PR-001 – Property Identification and Acquisition |
| Process 2 | PR-002 – Property Information Collection and Registration |
| Process 3 | PR-003 – Property Assessment and Listing Preparation |
| Process 4 | PR-004 – Property Availability and Listing Maintenance |
| Process Owner (Proposed) | Sales Manager |
| Primary Participants | Property Owner/Seller, Real Estate Agent, Operations Coordinator, Sales Manager |
| Trigger | A property is offered by an owner or identified by an agent |
| Primary Outcome | A property record is created or updated and its listing status is maintained |
| Related Processes | Owner/Seller Management, Customer Management, Property Search and Matching, Site Visit Management, Negotiation Management and Transaction Management |

## 3. Process Participants

| Participant | Process Responsibility |
|---|---|
| Property Owner / Seller | Provides property information, availability, pricing expectations and instructions |
| Real Estate Agent | Identifies potential properties, captures information, coordinates clarification and supports assessment |
| Operations Coordinator | Records and maintains property information and supporting details |
| Sales Manager | Reviews property suitability, resolves exceptions and oversees listing readiness |
| Internal Property Record | Represents the proposed repository in which property information and status are maintained |

## 4. AS-IS Process Flow Diagram

The following Mermaid flowchart represents the proposed workflow. Swimlanes are used to distinguish participant responsibilities and make the handoffs visible.

```mermaid
flowchart TB

    START([Start: Property identified or offered])

    subgraph OWNER["Property Owner / Seller"]
        O1["Provide initial property details"]
        O2["Provide missing or clarified information"]
        O3["Provide supporting information, if required"]
        O4["Confirm pricing, availability and listing instructions"]
        O5["Notify material changes or withdrawal request"]
    end

    subgraph AGENT["Real Estate Agent"]
        A1["Identify property opportunity"]
        A2["Capture source and initial property details"]
        A3{"Initial information sufficient?"}
        A4["Request clarification from owner"]
        A5["Review property details and requirements"]
        A6{"Property suitable for listing?"}
        A7["Recommend hold or rejection with reason"]
        A8["Coordinate listing preparation"]
        A9["Confirm property information and availability"]
        A10["Coordinate changes with owner"]
    end

    subgraph OPS["Operations Coordinator"]
        OP1["Search existing property records"]
        OP2{"Potential duplicate found?"}
        OP3["Retrieve existing property record"]
        OP4["Create new property record"]
        OP5["Associate owner / seller record"]
        OP6["Capture and organize property information"]
        OP7{"Property information complete?"}
        OP8["Record missing information"]
        OP9["Track supporting information"]
        OP10{"Supporting information required?"}
        OP11["Record assessment and listing details"]
        OP12{"Listing information ready?"}
        OP13["Return for missing listing information"]
        OP14["Update property record and status"]
        OP15["Maintain property information and status history"]
        OP16["Record withdrawal and deactivate listing"]
        OP17["Retain historical property record"]
    end

    subgraph MANAGER["Sales Manager"]
        M1["Review property suitability"]
        M2["Review listing readiness and exceptions"]
        M3["Resolve pending assessment or approval"]
    end

    subgraph RECORD["Property Record / Internal System"]
        R1[("Property Information Repository")]
        R2["Maintain property status"]
        R3["Notify relevant internal process owners"]
    end

    END1([End: Active listing maintained])
    END2([End: Property placed on hold])
    END3([End: Property rejected])
    END4([End: Listing withdrawn / inactive])
    END5([End: Transaction outcome recorded by Transaction Management])

    START --> A1
    A1 --> O1
    O1 --> A2
    A2 --> A3

    A3 -- "No" --> A4
    A4 --> O2
    O2 --> A2

    A3 -- "Yes" --> OP1
    OP1 --> OP2

    OP2 -- "Yes" --> OP3
    OP3 --> OP5

    OP2 -- "No" --> OP4
    OP4 --> OP5

    OP5 --> OP6
    OP6 --> OP7

    OP7 -- "No" --> OP8
    OP8 --> A4

    OP7 -- "Yes" --> OP10
    OP10 -- "Yes" --> OP9
    OP9 --> O3
    O3 --> OP9
    OP9 --> OP11

    OP10 -- "No" --> OP11

    OP11 --> A5
    A5 --> M1
    M1 --> A6

    A6 -- "No: Hold" --> A7
    A7 --> END2

    A6 -- "No: Reject" --> A7
    A7 --> END3

    A6 -- "Yes" --> A8
    A8 --> O4
    O4 --> A9
    A9 --> OP12

    OP12 -- "No" --> OP13
    OP13 --> A8

    OP12 -- "Yes" --> M2
    M2 --> M3
    M3 --> OP14

    OP14 --> R1
    R1 --> R2
    R2 --> OP15

    OP15 --> A10
    A10 --> O5

    O5 --> M2
    M2 --> OP14

    OP15 --> R3
    R3 --> END1

    OP15 --> W1{"Withdrawal requested?"}
    W1 -- "Yes" --> OP16
    OP16 --> OP17
    OP17 --> R1
    OP17 --> END4

    W1 -- "No" --> T1{"Transaction completed?"}
    T1 -- "Yes" --> T2["Transaction Management confirms outcome"]
    T2 --> OP14
    OP14 --> R2
    R2 --> END5

    T1 -- "No" --> END1
```

**Diagram interpretation note:** The flowchart is a BPMN-inspired process representation using Mermaid. It is not a formal BPMN 2.0 model and does not represent an observed production workflow. Some decision paths are simplified for readability and require validation during elicitation.

## 5. Process Stage Description

| Stage | Process Activity | Primary Responsible Role | Expected Output |
|---|---|---|---|
| 1 | Identify property opportunity | Real Estate Agent | Initial property opportunity |
| 2 | Capture initial property details | Real Estate Agent | Initial property information |
| 3 | Check information sufficiency | Real Estate Agent | Complete initial information or clarification request |
| 4 | Search for an existing property record | Operations Coordinator | Existing record identified or new-record decision |
| 5 | Create or retrieve property record | Operations Coordinator | Property record |
| 6 | Associate owner/seller | Operations Coordinator | Owner-property relationship |
| 7 | Collect and verify property information | Operations Coordinator / Agent | Updated property information |
| 8 | Check supporting information requirements | Agent / Operations Coordinator | Supporting information status |
| 9 | Assess property suitability | Sales Manager / Agent | Suitability decision |
| 10 | Prepare listing information | Agent / Operations Coordinator | Listing details |
| 11 | Confirm listing readiness | Sales Manager / Operations Coordinator | Listing-ready decision |
| 12 | Maintain property status | Operations Coordinator | Updated property status |
| 13 | Monitor changes and availability | Agent / Operations Coordinator | Updated property information |
| 14 | Handle withdrawal or transaction handoff | Agent / Operations Coordinator / Sales Manager | Inactive listing or transaction outcome update |

## 6. Decision Gateway Register

| Gateway ID | Decision Point | Yes / Positive Path | No / Negative Path |
|---|---|---|---|
| PRP-DEC-001 | Is initial property information sufficient? | Continue record search | Request clarification |
| PRP-DEC-002 | Does a potential duplicate record exist? | Retrieve and assess existing record | Create new record |
| PRP-DEC-003 | Is property information complete? | Continue assessment | Record missing information and request clarification |
| PRP-DEC-004 | Is supporting information required? | Request and track supporting information | Continue without that information |
| PRP-DEC-005 | Is the property suitable for listing? | Proceed to listing preparation | Hold or reject with reason |
| PRP-DEC-006 | Is listing information ready? | Proceed to listing readiness review | Return for missing information |
| PRP-DEC-007 | Has availability or other material information changed? | Review and update the record | Retain current information |
| PRP-DEC-008 | Has the owner requested withdrawal? | Record withdrawal and deactivate listing | Continue monitoring |
| PRP-DEC-009 | Has a transaction been completed? | Receive confirmed transaction outcome | Continue active listing management |

## 7. Process Handoff Register

| Handoff ID | From Process / Participant | To Process / Participant | Information Transferred |
|---|---|---|---|
| PRP-HO-001 | Property Owner/Seller Management | Property Acquisition and Management | Owner profile and ownership relationship |
| PRP-HO-002 | Property Acquisition and Management | Customer Management | Property-related information relevant to customer requirements |
| PRP-HO-003 | Property Acquisition and Management | Property Search and Matching | Property details, configuration, location, price and availability |
| PRP-HO-004 | Property Acquisition and Management | Site Visit Management | Property identity, access details and availability |
| PRP-HO-005 | Property Acquisition and Management | Negotiation Management | Property information and current listing context |
| PRP-HO-006 | Negotiation Management | Property Acquisition and Management | Material pricing or availability changes requiring record updates |
| PRP-HO-007 | Transaction Management | Property Acquisition and Management | Confirmed sale or rental transaction outcome |
| PRP-HO-008 | Property Acquisition and Management | Management Reporting | Property status, listing activity and record information |

## 8. Exception and Alternate Flow Register

| Exception ID | Exception Scenario | Expected Process Response |
|---|---|---|
| PRP-EX-001 | Owner does not provide sufficient initial information | Keep the property pending and request clarification |
| PRP-EX-002 | Potential duplicate property record identified | Review the existing record before creating another |
| PRP-EX-003 | Owner cannot be associated with the property | Hold record completion until the relationship is clarified |
| PRP-EX-004 | Property information is incomplete | Record missing fields and follow up |
| PRP-EX-005 | Supporting information is unavailable | Record the outstanding requirement and its status |
| PRP-EX-006 | Property fails suitability assessment | Record hold or rejection reason |
| PRP-EX-007 | Listing preparation cannot be completed | Return the record for correction or clarification |
| PRP-EX-008 | Owner changes expected price | Review and update pricing information |
| PRP-EX-009 | Property becomes temporarily unavailable | Update availability status and inform relevant users |
| PRP-EX-010 | Property is already under negotiation | Prevent inaccurate availability representation |
| PRP-EX-011 | Owner requests listing withdrawal | Record withdrawal and deactivate active listing |
| PRP-EX-012 | Transaction outcome is not confirmed | Do not independently mark the property as sold or rented |
| PRP-EX-013 | Property details conflict across sources | Flag the discrepancy for review |
| PRP-EX-014 | Property record cannot be located | Escalate the record search and assess whether a new record is appropriate |
| PRP-EX-015 | Property information changes during an active site visit or negotiation | Communicate the change to relevant process owners |
| PRP-EX-016 | Property is no longer suitable for the intended listing | Place on hold or withdraw according to the confirmed business decision |

## 9. Potential Process Improvement Areas

The following are preliminary improvement hypotheses, not confirmed operational deficiencies.

| Observation ID | Potential Improvement Area | Possible Business Impact |
|---|---|---|
| PRP-OBS-001 | Standardized property information capture | More consistent property records |
| PRP-OBS-002 | Duplicate property identification | Reduced duplicate records |
| PRP-OBS-003 | Defined property status lifecycle | Better availability visibility |
| PRP-OBS-004 | Structured supporting information tracking | Improved information completeness |
| PRP-OBS-005 | Defined listing readiness criteria | More consistent listing preparation |
| PRP-OBS-006 | Property-owner association | Better traceability of property ownership relationships |
| PRP-OBS-007 | Property change history | Improved accountability and historical visibility |
| PRP-OBS-008 | Availability change notifications | Reduced risk of outdated property information |
| PRP-OBS-009 | Withdrawal and deactivation controls | Reduced risk of displaying withdrawn properties |
| PRP-OBS-010 | Transaction outcome integration | More accurate property lifecycle status |

## 10. Proposed Process Controls

| Control ID | Control Description | Control Objective |
|---|---|---|
| PRP-CTRL-001 | Property record identification check | Reduce duplicate records |
| PRP-CTRL-002 | Mandatory property information review | Improve record completeness |
| PRP-CTRL-003 | Owner-property relationship check | Improve ownership traceability |
| PRP-CTRL-004 | Supporting information status tracking | Improve documentation visibility |
| PRP-CTRL-005 | Property suitability review | Support consistent listing decisions |
| PRP-CTRL-006 | Listing readiness review | Reduce incomplete listings |
| PRP-CTRL-007 | Controlled property status updates | Improve status accuracy |
| PRP-CTRL-008 | Availability confirmation | Reduce inaccurate availability information |
| PRP-CTRL-009 | Withdrawal recording | Preserve lifecycle history |
| PRP-CTRL-010 | Transaction outcome confirmation | Prevent premature sold/rented status updates |

## 11. Related Business Rules

| Rule ID | Business Rule |
|---|---|
| PRP-BR-001 | A property should have a distinguishable property record identity. |
| PRP-BR-002 | Existing property records should be reviewed before a new record is created. |
| PRP-BR-003 | A property record should be associated with an appropriate owner or seller record. |
| PRP-BR-004 | Property information should be captured using defined data attributes. |
| PRP-BR-005 | Missing information should be identifiable and traceable. |
| PRP-BR-006 | Property suitability decisions should have a recorded outcome. |
| PRP-BR-007 | Listing readiness should be assessed before the property is treated as ready for active listing. |
| PRP-BR-008 | Property availability should be maintained as a distinct business status. |
| PRP-BR-009 | Material property information changes should be reflected in the property record. |
| PRP-BR-010 | A withdrawn property should not remain represented as an active listing. |
| PRP-BR-011 | A sold or rented outcome should be based on confirmation from the transaction process. |
| PRP-BR-012 | Historical property information should remain traceable after withdrawal or transaction completion. |

These rules are proposed for analysis and validation. They are not confirmed client policies.

## 12. AS-IS Process Risks

| Risk ID | Risk Description | Potential Impact |
|---|---|---|
| PRP-RSK-001 | Incomplete property information | Inaccurate listings and repeated clarification |
| PRP-RSK-002 | Duplicate property records | Conflicting property information |
| PRP-RSK-003 | Incorrect owner-property association | Ownership and communication confusion |
| PRP-RSK-004 | Outdated availability information | Wasted customer and agent effort |
| PRP-RSK-005 | Inconsistent listing readiness decisions | Variable listing quality |
| PRP-RSK-006 | Unrecorded property changes | Incorrect business decisions |
| PRP-RSK-007 | Uncontrolled withdrawal handling | Withdrawn properties may continue to appear active |
| PRP-RSK-008 | Unconfirmed transaction status updates | Incorrect property lifecycle reporting |

## 13. Validation Checklist

The following items should be validated during stakeholder elicitation and process review.

| Validation ID | Validation Item | Proposed Stakeholder |
|---|---|---|
| VAL-001 | How are new properties identified and sourced? | Sales Manager / Agent |
| VAL-002 | Who is authorized to accept a property for listing? | Business Owner / Sales Manager |
| VAL-003 | What information is mandatory when registering a property? | Agent / Operations Coordinator |
| VAL-004 | How are duplicate property records identified? | Operations Coordinator |
| VAL-005 | How is the property-owner relationship established? | Operations Coordinator |
| VAL-006 | What supporting information is required for different property types? | Sales Manager / Agent |
| VAL-007 | What criteria determine property suitability? | Business Owner / Sales Manager |
| VAL-008 | Who confirms listing readiness? | Sales Manager |
| VAL-009 | Which property statuses are currently used? | Sales Manager / Agent |
| VAL-010 | How is availability confirmed and refreshed? | Agent / Property Owner |
| VAL-011 | How are pricing and instruction changes recorded? | Agent / Operations Coordinator |
| VAL-012 | How are withdrawn properties handled? | Sales Manager / Operations Coordinator |
| VAL-013 | Who confirms sale or rental completion? | Sales Manager / Transaction Process Owner |
| VAL-014 | What information must be retained after a property becomes inactive? | Business Owner / Operations Coordinator |

## 14. Assumptions and Modelling Limitations

1. Vaishnavi Realty is modelled as a residential real estate consultancy for this simulated case study.
2. Properties may be sourced through owners, sellers, agents or other representatives.
3. The proposed workflow assumes an internal property information repository or record-keeping mechanism.
4. The Operations Coordinator and Real Estate Agent responsibilities are proposed roles and are not confirmed organizational assignments.
5. Sales Manager review is included as a proposed control point.
6. Property withdrawal and transaction completion are treated as distinct lifecycle outcomes.
7. A completed transaction must be confirmed by the Transaction Management process before the property lifecycle status is updated.
8. The diagram does not define technical application screens, APIs, databases or implementation architecture.
9. The diagram is a simplified BPMN-inspired Mermaid representation, not a formal BPMN 2.0 model.
10. All activities and decision points require validation before being treated as the client's actual AS-IS process.

## 15. Related Documents

| Document ID | Document Name | Relationship |
|---|---|---|
| PC-PI-001 | Business Context and Organizational Understanding | Defines the business scenario |
| PC-PI-003 | Business Objectives and Success Measures | Defines relevant business objectives |
| PC-PI-005 | Project Scope Statement | Defines the project scope |
| PC-PA-001 | Business Process Inventory and Analysis Framework | Defines the process hierarchy |
| PC-PA-002 | SIPOC Analysis and Process Boundary Assessment | Defines process suppliers, inputs, outputs and customers |
| PC-PA-013 | AS-IS Property Owner and Seller Management Process Analysis | Defines the related owner/seller process |
| PC-PA-015 | AS-IS Property Acquisition and Management Process Analysis | Provides detailed process analysis |

## 16. Review and Approval

| Review Role | Name | Status |
|---|---|---|
| Prepared By – Business Analyst | Rushikesh Gaikwad | Prepared |
| Business Owner / Sponsor | Not assigned | Pending |
| Sales Manager | Not assigned | Pending |
| Operations Representative | Not assigned | Pending |

**Document Status:** Draft – For Analysis and Validation

**Approval Note:** This document is part of a simulated portfolio case study. No actual client approval or stakeholder validation is claimed.

---

**End of Document**
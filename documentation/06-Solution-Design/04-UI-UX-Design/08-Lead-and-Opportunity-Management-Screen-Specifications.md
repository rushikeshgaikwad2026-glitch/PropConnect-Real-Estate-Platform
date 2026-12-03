# Lead and Opportunity Management Screen Specifications

## Document Control

| Attribute | Details |
|---|---|
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Document ID | PC-SD-017 |
| Document Name | Lead and Opportunity Management Screen Specifications |
| Version | 1.0 |
| Date | 05 February 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Document Status | Draft – For Design Review |
| Related Documents | PC-RA-003, PC-RA-005, PC-RA-006, PC-RA-007, PC-SD-002, PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-008, PC-SD-010, PC-SD-011, PC-SD-015, PC-SD-016 |

---

## 1. Purpose

This document defines the screen-level UI specifications for the Lead and Opportunity Management module of PropConnect.

The module enables authorized users to manage qualified leads, track sales and rental opportunities, associate potential properties, monitor progression and maintain a history of business interactions.

It defines the lead listing, lead details, lead qualification, opportunity creation, opportunity details, property association and opportunity status management interactions.

## 2. Business Context

A lead represents a qualified prospective customer or business requirement that warrants further engagement by the consultancy.

An opportunity represents a specific potential business outcome being pursued with a customer, typically involving one or more candidate properties.

The distinction is important:

- Enquiry captures initial interest.
- Lead represents a qualified prospective customer or requirement.
- Opportunity represents a more developed property-related business possibility.

A customer may have multiple leads over time. A lead may also be associated with one or more opportunities where the business process permits.

The module must preserve links to the originating enquiry and customer.

## 3. Scope

### 3.1 In Scope

- Lead listing and search.
- Lead creation from qualified enquiries.
- Lead details and updates.
- Lead qualification and status management.
- Lead assignment and reassignment.
- Lead activity tracking.
- Opportunity creation from eligible leads.
- Opportunity listing and search.
- Opportunity details and updates.
- Property association with opportunities.
- Opportunity stage tracking.
- Opportunity outcome recording.
- Lead and opportunity history.

### 3.2 Out of Scope

- AI-based lead scoring.
- Automated sales forecasting models.
- Automated marketing campaigns.
- Commission calculation and payout.
- Contract generation and execution.
- Payment collection.
- Financial settlement.
- External marketplace integrations.
- Customer self-service opportunity tracking.

## 4. Lead and Opportunity Lifecycle

### 4.1 Conceptual Lifecycle

```text
Enquiry
   |
   v
Qualification
   |
   v
Lead Creation
   |
   v
Lead Management
   |
   v
Opportunity Creation
   |
   v
Property Evaluation
   |
   v
Site Visits
   |
   v
Negotiation
   |
   v
Transaction Tracking
```

The flow represents the proposed business progression. Not every lead must become an opportunity, and not every opportunity must result in a transaction.

### 4.2 Entity Distinction

| Entity | Purpose |
|---|---|
| Customer | Stores customer identity and contact information |
| Enquiry | Records initial customer interest |
| Lead | Represents a qualified prospective requirement |
| Opportunity | Represents a developed potential business outcome |
| Property | Stores property information |
| Transaction | Tracks the eventual business transaction |

## 5. Screen Inventory

| Screen ID | Screen Name | Purpose |
|---|---|---|
| SCR-030 | Lead List | Search and manage leads |
| SCR-031 | Lead Details | View lead information and progress |
| SCR-032 | Edit Lead | Update lead information |
| SCR-033 | Lead Qualification | Review lead readiness and qualification |
| SCR-034 | Opportunity List | Search and manage opportunities |
| SCR-035 | Create Opportunity | Create an opportunity from an eligible lead |
| SCR-036 | Opportunity Details | View opportunity information and progress |
| SCR-037 | Edit Opportunity | Update opportunity information |
| SCR-038 | Opportunity Property Association | Associate candidate properties with an opportunity |

## 6. User Roles and Access

| User Role | Proposed Access |
|---|---|
| Business Owner / Sponsor | View authorized lead and opportunity information |
| Sales Manager | View and manage leads and opportunities within permitted scope |
| Real Estate Agent | View and update assigned records |
| Operations Coordinator | Create and maintain records where authorized |
| System Administrator | Administrative access subject to configured permissions |

All operations must follow role-based and record-level access controls.

---

# PART A – LEAD MANAGEMENT

## 7. Lead List Screen – SCR-030

### 7.1 Purpose

The Lead List screen provides a consolidated view of qualified prospective customers and requirements.

Users can review lead status, assignment, priority and progression.

### 7.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Leads                                             [Lead Filters]|
| Manage qualified customer requirements                          |
+----------------------------------------------------------------+
| Search lead... [Status] [Priority] [Assigned Agent]             |
| [Requirement Type] [Source] [Date Range]         [Clear Filters]|
+----------------------------------------------------------------+
| Lead ID | Customer | Requirement | Agent | Priority | Status    |
|----------------------------------------------------------------|
| LED-001 | Example  | Purchase    | Agent A | High   | Active    |
| LED-002 | Example  | Rental      | Agent B | Medium | Qualified |
| LED-003 | Example  | Purchase    | Agent C | Low    | On Hold   |
+----------------------------------------------------------------+
|                         Pagination                             |
+----------------------------------------------------------------+
```

The sample rows are illustrative only.

### 7.3 Screen Elements

| Element ID | Element | Description |
|---|---|---|
| LLS-001 | Page Header | Display lead page title |
| LLS-002 | Search Field | Search supported lead attributes |
| LLS-003 | Status Filter | Filter lead lifecycle status |
| LLS-004 | Priority Filter | Filter lead priority |
| LLS-005 | Agent Filter | Filter assigned agent |
| LLS-006 | Requirement Type Filter | Filter purchase or rental |
| LLS-007 | Source Filter | Filter originating enquiry source |
| LLS-008 | Date Range Filter | Filter lead creation date |
| LLS-009 | Lead Table | Display lead records |
| LLS-010 | Pagination | Navigate result pages |
| LLS-011 | Row Actions | View and edit authorized records |

### 7.4 Proposed Table Columns

| Column | Description |
|---|---|
| Lead ID | Unique lead reference |
| Customer Name | Associated customer |
| Source Enquiry | Originating enquiry |
| Requirement Type | Purchase or rental |
| Preferred Location | Main requirement location |
| Budget Range | Recorded customer budget |
| Assigned Agent | Responsible agent |
| Priority | Configured lead priority |
| Status | Current lead status |
| Created Date | Lead creation date |
| Actions | View and edit |

### 7.5 Search Behaviour

Search should support:

- Lead ID.
- Customer name.
- Customer code.
- Originating enquiry ID.
- Assigned agent.
- Associated opportunity reference.

### 7.6 Filter Behaviour

| Filter | Proposed Values |
|---|---|
| Lead Status | New, Active, Qualified, On Hold, Converted, Closed, Lost |
| Priority | High, Medium, Low |
| Requirement Type | Purchase, Rental |
| Assigned Agent | Active configured agents |
| Source | Originating enquiry source |
| Date Range | From date and to date |

Final values must be reconciled with the business rules catalogue.

## 8. Lead Details Screen – SCR-031

### 8.1 Purpose

The Lead Details screen provides a complete view of the lead, its customer, originating enquiry, assignment and progression.

### 8.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Leads > Lead Details                                            |
+----------------------------------------------------------------+
| LED-0001                                  [Edit Lead]           |
| Status | Priority | Assigned Agent                              |
+----------------------------------------------------------------+
| Customer Information        | Originating Enquiry               |
| Requirement Summary         | Assignment Information            |
+----------------------------------------------------------------+
| Lead Qualification                                                |
+----------------------------------------------------------------+
| Related Opportunities                                             |
+----------------------------------------------------------------+
| Follow-up Activities                                               |
+----------------------------------------------------------------+
| Lead Activity History                                               |
+----------------------------------------------------------------+
```

### 8.3 Information Sections

| Section | Information |
|---|---|
| Lead Summary | Lead ID, status, priority and created date |
| Customer Information | Linked customer profile |
| Originating Enquiry | Original enquiry reference |
| Requirement Summary | Purchase or rental requirements |
| Assignment | Assigned agent and assignment details |
| Qualification | Qualification outcome and notes |
| Opportunities | Related opportunity records |
| Follow-ups | Related follow-up activities |
| Activity History | Lead events and updates |

### 8.4 Screen Actions

- Edit Lead.
- Update Lead Status.
- Change Priority.
- View Customer.
- View Enquiry.
- Create Opportunity.
- View Follow-ups.
- View Activity History.

Actions must be displayed according to the user's permissions and current lifecycle state.

## 9. Edit Lead Screen – SCR-032

### 9.1 Purpose

Allows authorized users to update lead information.

### 9.2 Editable Information

- Lead priority.
- Requirement summary, subject to business rules.
- Assigned agent through the assignment workflow.
- Lead status.
- Internal notes.
- Qualification-related information where permitted.

### 9.3 Update Behaviour

1. User opens lead details.
2. User selects Edit Lead.
3. System retrieves current lead information.
4. User modifies permitted fields.
5. System validates the changes.
6. User saves the record.
7. System records the update.
8. Updated lead details are displayed.

### 9.4 Update Controls

- Lead ID must remain immutable.
- Originating enquiry reference must be retained.
- Customer association changes must follow controlled business rules.
- Closed or lost leads must not progress through normal active workflows.
- Existing opportunities must remain linked.
- Updates must be auditable.

## 10. Lead Qualification Screen – SCR-033

### 10.1 Purpose

The Lead Qualification screen allows authorized users to review whether a lead is sufficiently understood and ready to progress.

Lead qualification is distinct from the initial enquiry qualification step.

### 10.2 Proposed Qualification Checklist

- Customer requirement has been reviewed.
- Purchase or rental intent is clear.
- Preferred location is understood, where provided.
- Budget information is reviewed, where available.
- Property type is understood, where provided.
- Customer contact information is available.
- Next action has been identified.

### 10.3 Qualification Attributes

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| LQF-001 | Qualification Outcome | Dropdown | Yes | Qualified, Further Information Required, Not Qualified |
| LQF-002 | Requirement Reviewed | Checkbox | Yes | Confirms requirement review |
| LQF-003 | Budget Reviewed | Checkbox | No | Confirms budget review where available |
| LQF-004 | Location Reviewed | Checkbox | No | Confirms location review where available |
| LQF-005 | Next Action | Text | Conditional | Required next activity |
| LQF-006 | Qualification Notes | Text Area | Conditional | Qualification explanation |
| LQF-007 | Qualified By | System Derived | Yes | User performing qualification |
| LQF-008 | Qualification Date | System Generated | Yes | Qualification timestamp |

### 10.4 Qualification Outcomes

| Outcome | Description |
|---|---|
| Qualified | Lead is sufficiently understood for opportunity progression |
| Further Information Required | Additional information is needed |
| Not Qualified | Lead does not currently meet the qualification criteria |

Qualification criteria must be aligned with the business rules and validated operating procedures.

## 11. Lead Status Management

### 11.1 Proposed Status Values

| Status | Description |
|---|---|
| New | Newly created lead |
| Active | Lead is under active handling |
| Qualified | Lead meets progression criteria |
| On Hold | Progress is temporarily paused |
| Converted | Lead has progressed into an opportunity |
| Closed | Lead has been closed |
| Lost | Lead did not progress successfully |

### 11.2 Status Rules

- A newly created lead begins in New.
- New leads may progress to Active.
- Active leads may be Qualified or placed On Hold.
- Qualified leads may be converted into opportunities.
- Lost and Closed leads should not progress through normal conversion.
- Reopening must require authorized action and an audit record.
- Conversion must preserve the original lead.

---

# PART B – OPPORTUNITY MANAGEMENT

## 12. Opportunity List Screen – SCR-034

### 12.1 Purpose

The Opportunity List screen provides visibility of potential business outcomes being pursued by the consultancy.

Users can track opportunities by stage, customer, assigned agent and expected value where recorded.

### 12.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Opportunities                               [+ Create Opportunity]|
| Track potential property transactions                            |
+----------------------------------------------------------------+
| Search opportunity... [Stage] [Agent] [Customer]                |
| [Requirement Type] [Expected Closure]             [Clear Filters]|
+----------------------------------------------------------------+
| Opportunity | Customer | Properties | Agent | Stage | Status     |
|----------------------------------------------------------------|
| OPP-001     | Example  | 2          | A     | Visit | Open       |
| OPP-002     | Example  | 1          | B     | Negotiation | Open |
| OPP-003     | Example  | 1          | C     | Evaluation | Open  |
+----------------------------------------------------------------+
|                         Pagination                             |
+----------------------------------------------------------------+
```

The sample rows are illustrative only.

### 12.3 Proposed Table Columns

| Column | Description |
|---|---|
| Opportunity ID | Unique opportunity reference |
| Opportunity Name | Business-friendly description |
| Customer | Associated customer |
| Lead Reference | Originating lead |
| Requirement Type | Purchase or rental |
| Associated Properties | Number of linked properties |
| Assigned Agent | Responsible agent |
| Stage | Current opportunity stage |
| Expected Closure Date | Planned date, if recorded |
| Status | Open, Won, Lost or On Hold |
| Actions | View and edit |

### 12.4 Search and Filters

Search should support opportunity ID, opportunity name, customer and lead reference.

Filters should include:

- Opportunity stage.
- Opportunity status.
- Assigned agent.
- Customer.
- Requirement type.
- Expected closure date range.

## 13. Create Opportunity Screen – SCR-035

### 13.1 Purpose

This screen enables authorized users to create an opportunity from an eligible lead.

The opportunity must retain its relationship with the originating lead and customer.

### 13.2 Form Structure

1. Opportunity Information.
2. Lead and Customer Reference.
3. Requirement Summary.
4. Initial Property Association.
5. Assignment Information.
6. Expected Progress.
7. Notes.

### 13.3 Opportunity Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| OPF-001 | Opportunity ID | System Generated | Yes | Unique reference |
| OPF-002 | Opportunity Name | Text | Yes | Opportunity description |
| OPF-003 | Opportunity Type | Dropdown | Yes | Purchase or rental |
| OPF-004 | Opportunity Stage | Dropdown / Default | Yes | Initial stage |
| OPF-005 | Opportunity Status | Dropdown / Default | Yes | Open, initially |
| OPF-006 | Creation Date | System Generated | Yes | Creation timestamp |

### 13.4 Lead and Customer Reference

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| OPF-007 | Lead Reference | Lookup | Yes | Eligible lead |
| OPF-008 | Customer Reference | Derived | Yes | Customer associated with lead |
| OPF-009 | Enquiry Reference | Derived | No | Original enquiry reference |

The customer should be derived from the selected lead to avoid inconsistent customer associations.

### 13.5 Requirement Summary

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| OPF-010 | Requirement Summary | Text Area | No | Opportunity requirement |
| OPF-011 | Preferred Location | Lookup / Multi-select | No | Relevant location |
| OPF-012 | Budget Range | Numeric | No | Relevant budget range |
| OPF-013 | Expected Closure Date | Date | No | Estimated closure date |

### 13.6 Assignment Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| OPF-014 | Assigned Agent | User Lookup | Conditional | Responsible agent |
| OPF-015 | Assignment Notes | Text Area | No | Assignment instructions |

### 13.7 Form Actions

- Create Opportunity.
- Cancel.
- Save Draft, if supported by lifecycle rules.

### 13.8 Validation Rules

- A valid eligible lead is mandatory.
- Customer must be derived from the lead.
- Opportunity type must align with the lead requirement.
- Opportunity ID must be unique.
- Assigned agent, if supplied, must be active and eligible.
- Duplicate opportunity creation for the same lead and requirement should be identified.
- Invalid records must not be saved.

## 14. Opportunity Details Screen – SCR-036

### 14.1 Purpose

Provides a consolidated view of an opportunity and its progression through the consultancy lifecycle.

### 14.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Opportunities > Opportunity Details                              |
+----------------------------------------------------------------+
| OPP-0001                              [Edit] [Add Property]       |
| Stage | Status | Assigned Agent                                   |
+----------------------------------------------------------------+
| Customer Information        | Lead Reference                     |
| Requirement Summary         | Expected Closure                    |
+----------------------------------------------------------------+
| Opportunity Progress                                               |
|----------------------------------------------------------------|
| Evaluation -> Matching -> Site Visit -> Negotiation -> Outcome  |
+----------------------------------------------------------------+
| Associated Properties                                              |
+----------------------------------------------------------------+
| Site Visits                                                        |
+----------------------------------------------------------------+
| Negotiations                                                       |
+----------------------------------------------------------------+
| Transaction Reference                                              |
+----------------------------------------------------------------+
| Opportunity Activity History                                       |
+----------------------------------------------------------------+
```

### 14.3 Information Sections

| Section | Information |
|---|---|
| Opportunity Summary | ID, name, type, stage and status |
| Customer Information | Associated customer |
| Lead Reference | Originating lead |
| Requirement Summary | Customer requirement |
| Assignment | Responsible agent |
| Associated Properties | Candidate properties |
| Site Visits | Relevant site visits |
| Negotiations | Related negotiation records |
| Transaction | Related transaction reference, if created |
| Activity History | Opportunity events and updates |

### 14.4 Screen Actions

- Edit Opportunity.
- Update Stage.
- Add Property.
- Remove Property, where permitted.
- Schedule Site Visit.
- Start Negotiation, where permitted.
- Record Outcome.
- View Related Transaction.

## 15. Edit Opportunity Screen – SCR-037

### 15.1 Purpose

Allows authorized users to update opportunity information.

### 15.2 Editable Information

- Opportunity name.
- Requirement summary.
- Expected closure date.
- Assigned agent through the assignment process.
- Opportunity stage.
- Opportunity status.
- Internal notes.

### 15.3 Update Controls

- Opportunity ID must remain immutable.
- Lead and customer lineage must be retained.
- Stage transitions must follow configured rules.
- Closed opportunities must not be modified through normal active workflows.
- Historical property associations and related records must be preserved.
- Important updates must be auditable.

## 16. Opportunity Property Association Screen – SCR-038

### 16.1 Purpose

Allows authorized users to associate candidate properties with an opportunity.

An opportunity may involve evaluating more than one property against the customer's requirements.

### 16.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Opportunity > Property Association                               |
+----------------------------------------------------------------+
| Opportunity ID | Customer | Requirement Type                    |
+----------------------------------------------------------------+
| Search properties... [Location] [Property Type] [Price Range]   |
+----------------------------------------------------------------+
| Property Code | Property | Location | Price | Availability      |
|----------------------------------------------------------------|
| PRP-001       | Example  | Kharadi  | Range | Available         |
| PRP-002       | Example  | Viman Nagar | Range | Available      |
+----------------------------------------------------------------+
| Selected Properties                                              |
|----------------------------------------------------------------|
| Property Code | Association Date | Status | Remove              |
+----------------------------------------------------------------+
|                       [Save Associations]                        |
+----------------------------------------------------------------+
```

The sample data is illustrative only.

### 16.3 Property Selection Attributes

| Attribute | Description |
|---|---|
| Property Reference | Selected property |
| Property Type | Property classification |
| Location | Property location |
| Asking Price / Rent | Recorded property amount |
| Availability Status | Current property status |
| Association Date | Date associated with opportunity |
| Association Notes | Relevant evaluation notes |

### 16.4 Association Behaviour

1. User opens an opportunity.
2. User selects Add Property.
3. System displays eligible property records.
4. User searches or filters properties.
5. User selects one or more properties.
6. System validates property eligibility.
7. User confirms association.
8. System creates the opportunity-property relationship.
9. Associated properties appear on opportunity details.
10. Users can navigate to property details.

### 16.5 Association Rules

- Only valid property records may be associated.
- Property status must be considered before association.
- Duplicate active associations must be prevented.
- Removing an association must not delete the property.
- Historical association information should be preserved where required.
- Property association must not imply reservation, sale or rental completion.

---

## 17. Opportunity Stage and Status Management

### 17.1 Proposed Opportunity Stages

| Stage | Description |
|---|---|
| Evaluation | Initial opportunity assessment |
| Property Matching | Candidate properties are being reviewed |
| Site Visit | Property visits are being coordinated |
| Negotiation | Commercial discussions are in progress |
| Decision Pending | Awaiting customer decision |
| Transaction Initiation | Progressing towards transaction tracking |

### 17.2 Proposed Opportunity Statuses

| Status | Description |
|---|---|
| Open | Opportunity is active |
| On Hold | Progress temporarily paused |
| Won | Desired business outcome achieved |
| Lost | Opportunity did not progress successfully |
| Closed | Opportunity closed for another defined reason |

Stage and status must remain separate.

For example, an opportunity can be Open while its current stage is Site Visit.

### 17.3 Stage Transition Principles

- Stage progression should follow defined business rules.
- Required preceding activities should be considered before progression.
- Moving to Negotiation should require relevant property and customer context.
- Transaction initiation should be linked to the transaction management workflow.
- Won and Lost opportunities should not continue through normal active progression.
- Reopening must require authorized action and audit history.

## 18. Opportunity Outcome Management

### 18.1 Purpose

Records the outcome of an opportunity.

### 18.2 Outcome Information

| Field | Description |
|---|---|
| Outcome | Won, Lost or Closed |
| Outcome Date | Date outcome recorded |
| Outcome Reason | Configured reason |
| Outcome Notes | Supporting explanation |
| Recorded By | User recording the outcome |

### 18.3 Outcome Rules

- Outcome must be recorded by an authorized user.
- Lost opportunities should capture a reason where required.
- Won opportunities should have an appropriate transaction reference or follow the approved transaction initiation process.
- Outcome history must be retained.
- Opportunity outcome must not automatically imply legal completion or financial settlement.

## 19. Data Relationships

| Entity | Relationship Purpose |
|---|---|
| Lead | Originating qualified lead |
| Customer | Customer associated with the lead |
| Enquiry | Original enquiry lineage |
| Opportunity | Main business opportunity |
| OpportunityProperty | Association between opportunity and property |
| Property | Candidate property |
| AgentProfile | Responsible agent |
| AgentAssignment | Assignment relationship |
| FollowUpActivity | Related follow-up activities |
| SiteVisit | Opportunity-related property visits |
| Negotiation | Opportunity negotiation records |
| Transaction | Related transaction record |
| AuditEvent | Opportunity and lead activity history |

The precise cardinalities, including lead-to-opportunity and opportunity-to-transaction relationships, must follow the database reconciliation decisions.

## 20. Audit and Activity History

Important events should be recorded, including:

- Lead created.
- Lead updated.
- Lead qualified.
- Lead status changed.
- Lead converted to opportunity.
- Opportunity created.
- Opportunity updated.
- Property associated.
- Property association ended.
- Opportunity stage changed.
- Opportunity assigned or reassigned.
- Opportunity outcome recorded.
- Transaction initiated.

Audit events should capture the relevant actor, timestamp, action and record references.

## 21. Security and Privacy Considerations

- Access to lead and opportunity information must follow permissions.
- Agents should see only records within their authorized scope.
- Customer information must be protected.
- Opportunity conversion and outcome actions must be authorized.
- Property associations must be validated by the backend.
- Historical records must be protected from unauthorized deletion.
- Important business events must be auditable.

## 22. Screen-to-Requirement Traceability

| Screen | Business Capability | Related Use Case |
|---|---|---|
| SCR-030 | Lead Management | UC-008, UC-009 |
| SCR-031 | Lead Details | UC-008, UC-009 |
| SCR-032 | Lead Updates | UC-008, UC-009 |
| SCR-033 | Lead Qualification | UC-008 |
| SCR-034 | Opportunity Management | UC-009 |
| SCR-035 | Opportunity Creation | UC-009 |
| SCR-036 | Opportunity Details | UC-009 |
| SCR-037 | Opportunity Updates | UC-009 |
| SCR-038 | Opportunity Property Association | UC-009, UC-012 |

Detailed functional requirement, business rule, user story and test case mapping will be completed during consolidated UI traceability.

## 23. Screen-Level Acceptance Criteria

### 23.1 Lead Management

| AC ID | Acceptance Criterion |
|---|---|
| AC-LO-001 | Authorized users can access the lead list. |
| AC-LO-002 | Lead records display relevant customer and assignment information. |
| AC-LO-003 | Users can search and filter leads. |
| AC-LO-004 | Authorized users can view lead details. |
| AC-LO-005 | Lead information can be updated according to permissions. |
| AC-LO-006 | Lead qualification outcomes are recorded. |
| AC-LO-007 | Invalid lead status transitions are prevented. |

### 23.2 Opportunity Creation

| AC ID | Acceptance Criterion |
|---|---|
| AC-LO-008 | Only eligible leads can create opportunities. |
| AC-LO-009 | Customer association is derived from the lead. |
| AC-LO-010 | Opportunity identifiers are unique. |
| AC-LO-011 | Duplicate opportunity creation is controlled. |
| AC-LO-012 | The opportunity retains its originating lead reference. |

### 23.3 Opportunity Management

| AC ID | Acceptance Criterion |
|---|---|
| AC-LO-013 | Authorized users can view opportunity details. |
| AC-LO-014 | Users can search and filter opportunities. |
| AC-LO-015 | Opportunity stages follow configured transition rules. |
| AC-LO-016 | Opportunity status and stage are maintained separately. |
| AC-LO-017 | Authorized users can update opportunity information. |
| AC-LO-018 | Opportunity outcomes are recorded with relevant details. |

### 23.4 Property Association

| AC ID | Acceptance Criterion |
|---|---|
| AC-LO-019 | Authorized users can associate eligible properties with opportunities. |
| AC-LO-020 | Multiple properties can be associated where permitted. |
| AC-LO-021 | Duplicate active associations are prevented. |
| AC-LO-022 | Ending an association does not delete the property. |
| AC-LO-023 | Associated properties are visible on opportunity details. |

### 23.5 Audit and Security

| AC ID | Acceptance Criterion |
|---|---|
| AC-LO-024 | Important lead and opportunity changes are audited. |
| AC-LO-025 | Unauthorized users cannot modify restricted records. |
| AC-LO-026 | Historical records remain available according to retention rules. |

## 24. Open Design Decisions

| ID | Decision Area | Current Position |
|---|---|---|
| UXD-062 | Lead identifier format | To align with database design |
| UXD-063 | Lead qualification criteria | Requires business-rule reconciliation |
| UXD-064 | Lead status transitions | Pending validation |
| UXD-065 | Lead-to-opportunity cardinality | Requires database reconciliation |
| UXD-066 | Opportunity identifier format | To align with database design |
| UXD-067 | Opportunity stage definitions | Requires business validation |
| UXD-068 | Opportunity status transitions | Pending validation |
| UXD-069 | Opportunity-property association rules | Requires business validation |
| UXD-070 | Opportunity-to-transaction cardinality | Requires database reconciliation |
| UXD-071 | Won and Lost outcome rules | Requires business validation |
| UXD-072 | Opportunity expected closure calculation | Pending detailed design |

## 25. Design Validation Checklist

| Validation Area | Status |
|---|---|
| Lead list layout | Pending |
| Lead search and filtering | Pending |
| Lead details | Pending |
| Lead qualification | Pending |
| Lead status management | Pending |
| Opportunity creation | Pending |
| Opportunity list layout | Pending |
| Opportunity details | Pending |
| Opportunity stage management | Pending |
| Property association | Pending |
| Opportunity outcome management | Pending |
| Lead and opportunity data relationships | Pending |
| Role-based access | Pending |
| Acceptance criteria | Pending |

## 26. Conclusion

This document defines the proposed screen-level specifications for Lead and Opportunity Management.

It establishes a structured progression from qualified leads to developed opportunities, while preserving customer and enquiry lineage and enabling candidate property association.

The next activity will address Agent Management and Assignment screen specifications, covering agent profiles, workload visibility, assignment, reassignment and assignment history.

---

**End of Document**
# Enquiry Management Screen Specifications

## Document Control

| Attribute | Details |
|---|---|
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Document ID | PC-SD-016 |
| Document Name | Enquiry Management Screen Specifications |
| Version | 1.0 |
| Date | 04 February 2027 |
| Author | Rushikesh Gaikwad – Business Analyst |
| Document Status | Draft – For Design Review |
| Related Documents | PC-RA-003, PC-RA-005, PC-RA-006, PC-RA-007, PC-SD-002, PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-008, PC-SD-010, PC-SD-011, PC-SD-015 |

---

## 1. Purpose

This document defines the screen-level UI specifications for the Enquiry Management module of PropConnect.

The module enables authorized internal users to capture, review, classify, assign and track property-related enquiries received by the consultancy.

It defines the enquiry listing, enquiry registration, enquiry details, enquiry updates, customer association, source tracking, assignment, qualification and lead conversion interactions.

## 2. Business Context

An enquiry represents an initial expression of interest or request for information received by the consultancy.

Enquiries may relate to residential property purchases or rentals and may originate from different channels, such as telephone calls, walk-ins, referrals or online sources.

The consultancy needs a structured way to record each enquiry, associate it with a customer, understand the requirement, assign responsibility and monitor its progress.

An enquiry is not automatically a qualified lead or an opportunity. These are separate business records with their own lifecycle and management rules.

The system should preserve the relationship between the original enquiry and any lead created from it.

## 3. Scope

### 3.1 In Scope

- Enquiry registration.
- Enquiry listing and search.
- Enquiry source capture.
- Customer association.
- Enquiry requirement capture.
- Enquiry status management.
- Enquiry assignment.
- Enquiry review and qualification.
- Lead conversion.
- Enquiry activity history.
- Duplicate enquiry warnings.

### 3.2 Out of Scope

- Automated lead scoring using AI.
- External advertising campaign management.
- Marketing automation.
- Third-party lead marketplace integrations not approved for the initial release.
- Automated telephony integration.
- Automated email or messaging integration unless separately approved.
- Customer self-service enquiry portal.
- Automatic conversion of every enquiry into a lead.

## 4. Screen Inventory

| Screen ID | Screen Name | Purpose |
|---|---|---|
| SCR-025 | Enquiry List | Search and manage enquiry records |
| SCR-026 | Add Enquiry | Capture a new enquiry |
| SCR-027 | Enquiry Details | View enquiry information and history |
| SCR-028 | Edit Enquiry | Update enquiry information |
| SCR-029 | Enquiry Qualification | Review and determine enquiry qualification outcome |

The qualification functionality may be implemented as a dedicated screen, modal or structured section within Enquiry Details.

## 5. User Roles and Access

| User Role | Proposed Access |
|---|---|
| Business Owner / Sponsor | View authorized enquiry information and reports |
| Sales Manager | View, assign and manage enquiries within permitted scope |
| Real Estate Agent | View and update enquiries assigned to them |
| Operations Coordinator | Create and maintain enquiry records |
| System Administrator | Administrative access subject to configured permissions |

Enquiry access must follow role-based and record-level security.

## 6. Enquiry List Screen – SCR-025

### 6.1 Purpose

The Enquiry List screen provides a centralized view of enquiries recorded in PropConnect.

It allows authorized users to identify new enquiries, monitor pending enquiries, review assignment status and access enquiry details.

### 6.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Enquiries                                        [+ Add Enquiry]|
| Manage incoming property enquiries                              |
+----------------------------------------------------------------+
| Search enquiry...     [Status] [Source] [Requirement Type]     |
| [Assigned Agent] [Date Range] [Priority]          [Clear Filters]|
+----------------------------------------------------------------+
| Enquiry ID | Customer | Source | Requirement | Assigned | Status|
|----------------------------------------------------------------|
| ENQ-0001   | Example  | Walk-in| Purchase    | Agent A  | New   |
| ENQ-0002   | Example  | Referral| Rental     | Agent B  | Assigned|
| ENQ-0003   | Example  | Phone  | Purchase    | Agent C  | Qualified|
+----------------------------------------------------------------+
|                         Pagination                             |
+----------------------------------------------------------------+
```

The displayed records are illustrative examples only.

### 6.3 Screen Elements

| Element ID | Element | Description |
|---|---|---|
| ELS-001 | Page Header | Display page title and description |
| ELS-002 | Add Enquiry Button | Open enquiry registration |
| ELS-003 | Search Field | Search supported enquiry attributes |
| ELS-004 | Status Filter | Filter enquiries by lifecycle status |
| ELS-005 | Source Filter | Filter by enquiry source |
| ELS-006 | Requirement Type Filter | Filter purchase or rental enquiries |
| ELS-007 | Assigned Agent Filter | Filter by assigned agent |
| ELS-008 | Date Range Filter | Filter by enquiry creation date |
| ELS-009 | Priority Filter | Filter by configured priority |
| ELS-010 | Enquiry Table | Display enquiry records |
| ELS-011 | Pagination | Navigate result pages |
| ELS-012 | Row Actions | View and edit authorized records |

### 6.4 Proposed Table Columns

| Column | Description |
|---|---|
| Enquiry ID | Unique enquiry reference |
| Enquiry Date | Date and time received |
| Customer Name | Associated customer |
| Contact Number | Masked customer contact |
| Enquiry Source | Source channel |
| Requirement Type | Purchase or rental |
| Property Type | Requested property type |
| Assigned Agent | Responsible agent |
| Priority | Configured priority |
| Status | Current enquiry status |
| Actions | View and edit options |

### 6.5 Search Behaviour

Search should support:

- Enquiry ID.
- Customer name.
- Customer code.
- Authorized contact number.
- Assigned agent name.
- Relevant property reference, where applicable.

### 6.6 Filter Behaviour

| Filter | Proposed Values |
|---|---|
| Status | New, Under Review, Assigned, Qualified, Converted, Closed, Rejected |
| Source | Walk-in, Phone, Referral, Website, Social Media, Other |
| Requirement Type | Purchase, Rental |
| Assigned Agent | Active configured agents |
| Priority | High, Medium, Low |
| Date Range | From date and to date |

Final status and source values must be aligned with the business rules catalogue and configured reference data.

### 6.7 User Interactions

| User Action | Expected Behaviour |
|---|---|
| Select Add Enquiry | Open SCR-026 |
| Search enquiry | Display matching records |
| Apply filters | Refresh enquiry list |
| Clear filters | Restore default view |
| Select enquiry row | Open SCR-027 |
| Select Edit | Open SCR-028 where authorized |

## 7. Add Enquiry Screen – SCR-026

### 7.1 Purpose

The Add Enquiry screen allows authorized users to capture a new property-related enquiry.

The user should be able to associate an existing customer or register a new customer when necessary.

### 7.2 Form Structure

The form should contain:

1. Enquiry Information.
2. Customer Information.
3. Requirement Information.
4. Enquiry Source.
5. Assignment Information.
6. Additional Notes.

### 7.3 Enquiry Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| ENQF-001 | Enquiry ID | System Generated | Yes | Unique enquiry reference |
| ENQF-002 | Enquiry Date and Time | Date-Time | Yes | Date and time received |
| ENQF-003 | Enquiry Type | Dropdown | Yes | Purchase or rental |
| ENQF-004 | Enquiry Status | Dropdown / Default | Yes | Initial lifecycle status |
| ENQF-005 | Priority | Dropdown | No | High, medium or low |
| ENQF-006 | Subject | Text | No | Short enquiry summary |

### 7.4 Customer Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| ENQF-007 | Customer Selection | Lookup | Yes | Select an existing customer |
| ENQF-008 | Customer Name | Derived | Yes | Display selected customer |
| ENQF-009 | Contact Number | Derived | Yes | Display authorized contact information |
| ENQF-010 | Email Address | Derived | No | Display authorized email information |
| ENQF-011 | Add New Customer | Action | Conditional | Open customer registration |

The customer association should reference an existing customer record.

If a new customer is registered during enquiry capture, the enquiry should reference the newly created customer record.

### 7.5 Requirement Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| ENQF-012 | Requirement Type | Dropdown | Yes | Purchase or rental |
| ENQF-013 | Property Type | Multi-select | No | Requested residential property types |
| ENQF-014 | Preferred Location | Multi-select / Lookup | No | Desired locality |
| ENQF-015 | Minimum Budget | Numeric | No | Lower budget limit |
| ENQF-016 | Maximum Budget | Numeric | No | Upper budget limit |
| ENQF-017 | Bedroom Requirement | Dropdown / Range | No | Required bedroom configuration |
| ENQF-018 | Possession Timeline | Dropdown | No | Expected timeline |
| ENQF-019 | Requirement Description | Text Area | No | Additional requirement details |

The enquiry may use customer preferences as a reference, but enquiry-specific requirements should be recorded independently when necessary.

### 7.6 Enquiry Source

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| ENQF-020 | Enquiry Source | Dropdown | Yes | Source channel |
| ENQF-021 | Source Details | Text | No | Additional source information |
| ENQF-022 | Referral Contact | Text / Lookup | Conditional | Referring contact, where applicable |

Proposed source values:

- Walk-in.
- Phone.
- Referral.
- Website.
- Social Media.
- Other.

Source values should be configurable.

### 7.7 Assignment Information

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| ENQF-023 | Assigned Agent | User Lookup | No | Responsible agent |
| ENQF-024 | Assignment Notes | Text Area | No | Assignment-related instructions |

Enquiries may be captured before agent assignment.

Assignment should follow the defined Agent Assignment process and permission rules.

### 7.8 Additional Notes

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| ENQF-025 | Internal Notes | Text Area | No | Relevant operational notes |
| ENQF-026 | Next Action | Text | No | Suggested next activity |

### 7.9 Form Actions

- Save Enquiry.
- Save and View.
- Cancel.
- Reset, where appropriate.

### 7.10 Validation Rules

- Customer association is mandatory.
- Enquiry type is mandatory.
- Enquiry source is mandatory.
- Enquiry date and time are required.
- Minimum budget must not exceed maximum budget.
- Assigned agent, if supplied, must be active and eligible.
- Enquiry ID must be unique.
- Potential duplicate enquiries should be identified.
- Invalid records must not be saved.
- The system must display meaningful validation messages.

## 8. Enquiry Details Screen – SCR-027

### 8.1 Purpose

The Enquiry Details screen provides a consolidated view of an enquiry, its associated customer, requirement, source, assignment and progress.

### 8.2 Proposed Screen Layout

```text
+----------------------------------------------------------------+
| Enquiries > Enquiry Details                                     |
+----------------------------------------------------------------+
| ENQ-0001                                 [Edit] [Qualify Enquiry]|
| Status | Priority | Enquiry Date                                  |
+----------------------------------------------------------------+
| Customer Information        | Enquiry Source                     |
| Requirement Information     | Assignment Information             |
+----------------------------------------------------------------+
| Enquiry Progress                                                |
|----------------------------------------------------------------|
| Created -> Reviewed -> Assigned -> Qualified -> Converted       |
+----------------------------------------------------------------+
| Follow-up Activities                                             |
+----------------------------------------------------------------+
| Related Lead / Opportunity                                      |
+----------------------------------------------------------------+
| Enquiry Activity History                                        |
+----------------------------------------------------------------+
```

### 8.3 Information Sections

| Section | Information |
|---|---|
| Enquiry Summary | Enquiry ID, date, type, status and priority |
| Customer Information | Linked customer details |
| Requirement Information | Property requirements |
| Source Information | Enquiry source and referral details |
| Assignment Information | Assigned agent and assignment details |
| Progress | Current lifecycle status |
| Follow-up Activities | Related follow-up records |
| Lead Conversion | Related lead reference where converted |
| Activity History | Enquiry-related events |

### 8.4 Related Records

The details screen should provide navigation to:

- Customer Details.
- Assigned Agent Profile.
- Follow-up Activities.
- Converted Lead.
- Related Opportunity, where applicable.

Only authorized records should be accessible.

## 9. Edit Enquiry Screen – SCR-028

### 9.1 Purpose

The Edit Enquiry screen allows authorized users to update permitted enquiry information.

### 9.2 Editable Information

- Requirement details.
- Priority.
- Source details, subject to business rules.
- Assignment information, subject to assignment permissions.
- Internal notes.
- Enquiry status, subject to lifecycle transition rules.

Customer association changes should be restricted and audited because an enquiry's originating customer is important for traceability.

### 9.3 Update Behaviour

1. User opens enquiry details.
2. User selects Edit.
3. System retrieves the current enquiry record.
4. User modifies permitted fields.
5. System validates the changes.
6. User saves the update.
7. System records the update in audit history.
8. Updated enquiry details are displayed.

### 9.4 Update Controls

- Enquiry ID must remain immutable.
- Original creation date must not be overwritten.
- Customer association changes must follow defined rules.
- Converted enquiries must not be edited in ways that invalidate the linked lead.
- Historical activities must remain available.
- Invalid lifecycle transitions must be prevented.

## 10. Enquiry Qualification Screen – SCR-029

### 10.1 Purpose

The Enquiry Qualification screen enables authorized users to review an enquiry and determine whether it is suitable for progression into the lead management process.

Qualification should be based on recorded information and business-defined criteria.

### 10.2 Proposed Qualification Layout

```text
+----------------------------------------------------------------+
| Enquiry Qualification                                           |
+----------------------------------------------------------------+
| Enquiry ID: ENQ-0001                                             |
| Customer: Example                                                |
| Requirement: Purchase                                            |
+----------------------------------------------------------------+
| Qualification Checklist                                          |
| [ ] Customer information available                               |
| [ ] Requirement understood                                       |
| [ ] Contact details reviewed                                     |
| [ ] Budget information reviewed, where available                |
| [ ] Property requirement appears relevant                       |
+----------------------------------------------------------------+
| Qualification Outcome                                            |
| ( ) Qualified                                                     |
| ( ) Further Information Required                                 |
| ( ) Not Qualified                                                |
+----------------------------------------------------------------+
| Qualification Notes                                              |
| [                                                        ]       |
+----------------------------------------------------------------+
|                  [Save Qualification] [Cancel]                   |
+----------------------------------------------------------------+
```

### 10.3 Qualification Attributes

| Field ID | Field Name | Data Type | Mandatory | Description |
|---|---|---|---|---|
| EQF-001 | Qualification Outcome | Dropdown | Yes | Qualified, Further Information Required, Not Qualified |
| EQF-002 | Customer Requirement Reviewed | Checkbox | Yes | Indicates requirement review |
| EQF-003 | Contact Details Reviewed | Checkbox | Yes | Indicates contact review |
| EQF-004 | Budget Reviewed | Checkbox | No | Indicates budget review where available |
| EQF-005 | Qualification Notes | Text Area | Conditional | Explanation of qualification outcome |
| EQF-006 | Qualified By | System Derived | Yes | User performing qualification |
| EQF-007 | Qualification Date | System Generated | Yes | Qualification timestamp |

### 10.4 Qualification Outcomes

| Outcome | Description | Expected Behaviour |
|---|---|---|
| Qualified | Enquiry meets configured qualification criteria | Eligible for lead conversion |
| Further Information Required | More information is required | Remains under review |
| Not Qualified | Enquiry does not meet defined criteria | Cannot be converted unless re-evaluated |

The precise qualification criteria and mandatory checklist items must be aligned with the business rules and approved operating procedures.

### 10.5 Qualification Behaviour

- Qualification outcome must be recorded.
- Qualification notes should explain non-obvious decisions.
- Further Information Required should preserve the enquiry for future review.
- Not Qualified should not automatically delete the enquiry.
- Qualified enquiries may proceed to lead conversion.
- Qualification changes must be auditable.

## 11. Enquiry-to-Lead Conversion

### 11.1 Purpose

The conversion process creates a lead record from a qualified enquiry.

The original enquiry must remain available and linked to the resulting lead.

### 11.2 Proposed Workflow

1. User opens a qualified enquiry.
2. User selects Convert to Lead.
3. System checks the enquiry qualification status.
4. System checks whether a lead has already been created.
5. System displays relevant enquiry and customer information.
6. User reviews conversion details.
7. User confirms conversion.
8. System creates the lead record.
9. System links the lead to the original enquiry.
10. System updates the enquiry status to Converted.
11. System records the conversion event.
12. User can navigate to the new lead.

### 11.3 Conversion Rules

- Only qualified enquiries may be converted.
- A single enquiry must not generate duplicate lead records through repeated conversion.
- The original customer association must be retained.
- Relevant enquiry details should be available to the lead record.
- Conversion must be recorded in audit history.
- A failed conversion must not leave partially created or inconsistent records.
- Lead creation and enquiry conversion status updates should be handled consistently.

## 12. Enquiry Status Management

### 12.1 Proposed Status Values

| Status | Description |
|---|---|
| New | Enquiry has been registered |
| Under Review | Enquiry is being reviewed |
| Assigned | Enquiry has been assigned |
| Qualified | Enquiry has met qualification criteria |
| Converted | Enquiry has been converted into a lead |
| Closed | Enquiry has been closed |
| Rejected | Enquiry has been determined unsuitable |

Final lifecycle statuses and transition rules must be reconciled with the business rules catalogue.

### 12.2 Status Transition Principles

- New enquiries may move to Under Review.
- Under Review enquiries may become Assigned or Qualified, depending on the workflow.
- Assigned enquiries may proceed to qualification.
- Qualified enquiries may be converted into leads.
- Further Information Required should remain reviewable.
- Closed and Rejected enquiries should not progress through normal conversion.
- Reopening closed or rejected enquiries should require authorized action and an audit record.

## 13. Duplicate Enquiry Detection

The system should identify potential duplicate enquiries.

Possible matching attributes:

- Customer.
- Requirement type.
- Property type.
- Enquiry date range.
- Similar requirement description.
- Related property reference, where applicable.

Duplicate detection should warn users and allow review.

It must not automatically merge enquiry records because separate enquiries may represent distinct requirements or interactions.

## 14. Data Relationships

| Entity | Relationship Purpose |
|---|---|
| Enquiry | Main enquiry record |
| Customer | Customer who submitted the enquiry |
| EnquirySource | Enquiry source reference |
| Lead | Lead created from a qualified enquiry |
| Opportunity | Downstream opportunity record |
| AgentProfile | Assigned agent reference |
| AgentAssignment | Assignment relationship |
| FollowUpActivity | Related enquiry follow-ups |
| CustomerPreference | Existing customer requirement context |
| AuditEvent | Enquiry activity and change history |

Relationship cardinalities and conversion constraints must follow the reconciled database design.

## 15. Audit and Activity History

Important enquiry events should be traceable.

Examples:

- Enquiry created.
- Customer associated.
- Enquiry source recorded.
- Enquiry assigned.
- Priority changed.
- Requirement updated.
- Qualification completed.
- Qualification outcome changed.
- Enquiry converted to lead.
- Enquiry closed or rejected.
- Enquiry reopened.

Audit events should capture relevant actor, timestamp, action and record references where supported.

## 16. Security and Privacy Considerations

- Only authorized users may view or modify enquiry records.
- Customer contact information must follow privacy and access rules.
- Agents should access enquiries according to assignment and record-level permissions.
- Unauthorized assignment changes must be prevented.
- Conversion actions must be protected against duplicate execution.
- Backend validation must enforce lifecycle rules.
- Audit history must be protected from unauthorized alteration.

## 17. Screen-to-Requirement Traceability

| Screen | Business Capability | Related Use Case |
|---|---|---|
| SCR-025 | Enquiry Management | UC-007 |
| SCR-026 | Enquiry Registration | UC-007 |
| SCR-027 | Enquiry Details | UC-007 |
| SCR-028 | Enquiry Updates | UC-007 |
| SCR-029 | Enquiry Qualification | UC-007, UC-008 |

The detailed functional requirement, business rule, user story and test case mapping will be completed during consolidated UI traceability.

## 18. Screen-Level Acceptance Criteria

### 18.1 Enquiry List

| AC ID | Acceptance Criterion |
|---|---|
| AC-ENQ-001 | Authorized users can access the enquiry list. |
| AC-ENQ-002 | The list displays defined enquiry attributes. |
| AC-ENQ-003 | Users can search enquiries using supported attributes. |
| AC-ENQ-004 | Users can apply and clear filters. |
| AC-ENQ-005 | Users can open authorized enquiry details. |
| AC-ENQ-006 | Enquiry information respects role-based permissions. |

### 18.2 Enquiry Registration

| AC ID | Acceptance Criterion |
|---|---|
| AC-ENQ-007 | Authorized users can create an enquiry. |
| AC-ENQ-008 | An enquiry must be associated with a valid customer. |
| AC-ENQ-009 | Required enquiry information is validated. |
| AC-ENQ-010 | Enquiry source is captured. |
| AC-ENQ-011 | A unique enquiry identifier is generated. |
| AC-ENQ-012 | Potential duplicate enquiries are identified for review. |
| AC-ENQ-013 | Valid enquiry information is saved successfully. |

### 18.3 Enquiry Updates and Qualification

| AC ID | Acceptance Criterion |
|---|---|
| AC-ENQ-014 | Authorized users can view enquiry details. |
| AC-ENQ-015 | Permitted enquiry information can be updated. |
| AC-ENQ-016 | Invalid status transitions are prevented. |
| AC-ENQ-017 | Qualification outcome is recorded. |
| AC-ENQ-018 | Further Information Required enquiries remain reviewable. |
| AC-ENQ-019 | Not Qualified enquiries cannot be converted through the normal conversion workflow. |

### 18.4 Lead Conversion

| AC ID | Acceptance Criterion |
|---|---|
| AC-ENQ-020 | Only qualified enquiries can be converted. |
| AC-ENQ-021 | The conversion creates a linked lead record. |
| AC-ENQ-022 | Repeated conversion does not create duplicate leads. |
| AC-ENQ-023 | Original enquiry information remains accessible. |
| AC-ENQ-024 | Enquiry status is updated following successful conversion. |
| AC-ENQ-025 | Conversion events are recorded in audit history. |

## 19. Open Design Decisions

| ID | Decision Area | Current Position |
|---|---|---|
| UXD-052 | Enquiry identifier format | To align with database design |
| UXD-053 | Enquiry source master values | Requires business validation |
| UXD-054 | Mandatory enquiry fields | Requires validation |
| UXD-055 | Enquiry priority rules | Requires business validation |
| UXD-056 | Assignment at registration | Optional in proposed design |
| UXD-057 | Qualification criteria | Pending business-rule reconciliation |
| UXD-058 | Enquiry status transition rules | Pending validation |
| UXD-059 | Duplicate enquiry detection | Pending detailed design |
| UXD-060 | Enquiry-to-lead cardinality | Requires database reconciliation |
| UXD-061 | Reopening closed enquiries | Requires business validation |

## 20. Design Validation Checklist

| Validation Area | Status |
|---|---|
| Enquiry list layout | Pending |
| Search and filtering | Pending |
| Enquiry registration form | Pending |
| Customer association | Pending |
| Source tracking | Pending |
| Requirement capture | Pending |
| Assignment behaviour | Pending |
| Enquiry details layout | Pending |
| Qualification workflow | Pending |
| Lead conversion workflow | Pending |
| Status transitions | Pending |
| Duplicate detection | Pending |
| Role-based access | Pending |
| Acceptance criteria | Pending |

## 21. Conclusion

This document defines the proposed screen-level specifications for Enquiry Management.

It establishes a structured entry point for property-related enquiries, ensures customer association and source tracking, and defines the controlled progression from enquiry qualification to lead creation.

The next activity will address Lead and Opportunity Management screen specifications, including lead tracking, qualification progression, opportunity creation and property association.

---

**End of Document**
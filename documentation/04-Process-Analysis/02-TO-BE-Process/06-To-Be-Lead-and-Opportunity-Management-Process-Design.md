# To-Be Lead and Opportunity Management Process Design

## Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-034 |
| Document Name | To-Be Lead and Opportunity Management Process Design |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 03 December 2026 |
| Document Status | Draft – For Analysis and Validation |
| Process Group | PG-005 – Lead and Opportunity Management |
| Related Process IDs | PR-017 to PR-020 |
| Related Documents | PC-PA-001, PC-PA-003, PC-PA-005, PC-PA-007, PC-PA-029, PC-PA-033 |

---

## 1. Purpose

This document defines the proposed future-state (To-Be) process design for Lead and Opportunity Management within the PropConnect platform.

The process establishes a structured approach for converting qualified enquiries into leads, identifying potential property transactions, managing sales and rental opportunities, tracking progress through defined stages, and recording final outcomes.

The design aims to provide consistent visibility into the consultancy's prospective business pipeline while ensuring that customer requirements, agent responsibilities, follow-up activities, property associations and opportunity outcomes are maintained in a centralized system.

The document covers:

- Lead identification and qualification.
- Enquiry-to-lead conversion.
- Lead ownership and assignment.
- Opportunity creation and management.
- Opportunity stage progression.
- Customer requirement and property association.
- Follow-up and activity coordination.
- Opportunity review and escalation.
- Won, lost, disqualified and withdrawn outcomes.
- Pipeline monitoring and management reporting.
- Business rules, data requirements, controls and performance indicators.

## 2. Process Context

### 2.1 Process Overview

Lead and Opportunity Management begins when an enquiry has been assessed and meets the defined lead qualification criteria.

The process distinguishes between three related but separate business concepts:

| Business Entity | Definition | Example |
|---|---|---|
| Enquiry | An incoming expression of interest or request received by the consultancy. | A customer submits a website form asking about a 2 BHK flat in Kharadi. |
| Lead | A prospective customer or business prospect assessed as having sufficient potential for further engagement. | The customer confirms their budget, preferred location and intention to purchase within a reasonable timeframe. |
| Opportunity | A specific potential property transaction being actively pursued by the consultancy. | The qualified customer is actively considering a particular 2 BHK property for purchase. |

A customer may have multiple enquiries over time. A customer may also have multiple qualified leads or opportunities where separate requirements or transactions exist.

The system must therefore maintain clear relationships between customer records, enquiries, leads and opportunities without treating them as interchangeable records.

### 2.2 Process Group and Process Inventory

| Process Group ID | Process Group | Process ID | Process Name |
|---|---|---|---|
| PG-005 | Lead and Opportunity Management | PR-017 | Lead Identification and Qualification |
| PG-005 | Lead and Opportunity Management | PR-018 | Lead Conversion and Ownership Management |
| PG-005 | Lead and Opportunity Management | PR-019 | Opportunity Creation and Pipeline Management |
| PG-005 | Lead and Opportunity Management | PR-020 | Opportunity Outcome and Closure Management |

### 2.3 Process Trigger

The primary process trigger is:

- An enquiry is assessed and determined to meet the lead qualification criteria.

Additional triggers include:

- A previously unqualified enquiry receives new information that makes it eligible for qualification.
- A customer expresses a new or distinct property requirement.
- An existing customer initiates a separate potential property transaction.
- An existing lead requires reassessment following a significant change in customer requirements.

### 2.4 Process End States

The process may conclude or transition into one of the following outcomes:

- Lead qualified and retained for further engagement.
- Lead converted into one or more opportunities.
- Lead disqualified with a recorded reason.
- Lead placed on hold or marked for future engagement.
- Opportunity successfully concluded as won.
- Opportunity closed as lost.
- Opportunity withdrawn or cancelled.
- Opportunity remains active and continues through the pipeline.

An opportunity marked as won represents a successful commercial outcome recorded by the consultancy. It does not itself constitute legal completion, registration, payment settlement or statutory confirmation.

---

## 3. To-Be Process Objectives

| Objective ID | Objective | Expected Outcome |
|---|---|---|
| TLO-OBJ-001 | Establish standardized lead qualification criteria. | Consistent assessment of prospective customers. |
| TLO-OBJ-002 | Enable controlled conversion of enquiries into leads. | Reduced duplication and improved traceability. |
| TLO-OBJ-003 | Maintain clear lead ownership. | Defined accountability for customer engagement. |
| TLO-OBJ-004 | Support creation of transaction-specific opportunities. | Better visibility into potential business. |
| TLO-OBJ-005 | Standardize opportunity stages. | Consistent pipeline tracking. |
| TLO-OBJ-006 | Link opportunities to relevant customer requirements and properties. | Better context for decision-making. |
| TLO-OBJ-007 | Integrate follow-up activities with lead and opportunity records. | Improved activity tracking and continuity. |
| TLO-OBJ-008 | Capture reasons for disqualification and unsuccessful outcomes. | Better management insight into lost business. |
| TLO-OBJ-009 | Provide management with pipeline visibility. | Improved monitoring and prioritization. |
| TLO-OBJ-010 | Maintain an auditable history of lead and opportunity changes. | Better accountability and information traceability. |

## 4. Scope of the To-Be Process

### 4.1 In Scope

The following capabilities are included:

1. Review of qualified and potentially qualified enquiries.
2. Lead qualification and disqualification.
3. Lead creation and association with customer and source enquiry.
4. Lead ownership assignment and reassignment.
5. Lead priority and status management.
6. Lead nurturing and future engagement tracking.
7. Opportunity creation from qualified leads.
8. Opportunity association with customer requirements.
9. Property association and property matching references.
10. Opportunity stage progression.
11. Opportunity value and expected closure information, where available.
12. Follow-up and activity integration.
13. Opportunity review and escalation.
14. Opportunity outcome recording.
15. Lead and opportunity history and audit trail.
16. Pipeline dashboards and reports.

### 4.2 Out of Scope

The following activities are outside the process boundary:

- Legal verification of property ownership.
- Preparation or execution of legal agreements.
- Statutory registration and government approvals.
- Loan approval and banking activities.
- Collection and settlement of customer payments.
- Commission accounting and financial reconciliation.
- Legal dispute resolution.
- Automated AI-based lead scoring in the initial release.
- External marketplace lead distribution unless separately approved.
- Automated marketing campaigns and bulk communication automation.

These activities may involve external professionals, service providers or future system capabilities.

---

## 5. Future-State Process Architecture

The proposed process is structured into four connected subprocesses.

### 5.1 Subprocess 1 – Lead Identification and Qualification

The system receives an eligible enquiry for qualification assessment.

The responsible user reviews customer intent, requirement completeness, contactability and potential business relevance.

The assessment results in one of the following decisions:

- Qualified: The enquiry meets the defined criteria and can proceed to lead creation.
- Not qualified: The enquiry does not currently meet qualification criteria.
- More information required: Additional customer information is needed.
- Future potential: The customer may be suitable for future engagement but is not ready for an active opportunity.

### 5.2 Subprocess 2 – Lead Conversion and Ownership Management

Once an enquiry is qualified:

1. The system verifies whether a related lead already exists.
2. The user reviews the customer and enquiry association.
3. The system creates a new lead or links the enquiry to an appropriate existing lead, subject to the business rules.
4. Lead ownership is assigned.
5. The lead status and priority are established.
6. The lead is made available for further engagement.

The source enquiry remains linked to the lead for traceability.

### 5.3 Subprocess 3 – Opportunity Creation and Pipeline Management

An opportunity is created when a qualified lead represents a specific potential transaction that the consultancy intends to pursue.

Examples include:

- Purchase of a specific residential property.
- Rental of a specific residential property.
- A distinct property requirement that is being actively pursued.

The opportunity is linked to the customer and originating lead. Where applicable, one or more candidate properties may be associated.

The assigned agent updates the opportunity as it progresses through the defined pipeline.

### 5.4 Subprocess 4 – Opportunity Outcome and Closure Management

The responsible user records the final opportunity outcome.

Possible outcomes include:

- Won.
- Lost.
- Withdrawn.
- Cancelled.

The system requires appropriate outcome details and closure reasons before the opportunity can be finalized.

A won opportunity may be handed over to the Transaction Management process (PG-011) for subsequent consultancy coordination.

---

## 6. Detailed To-Be Workflow

### 6.1 Stage 1 – Review Enquiry for Lead Qualification

**Responsible Role:** Sales Manager / Assigned Agent

The user reviews the enquiry and its associated customer information.

The review considers:

- Customer contact information.
- Customer identity and existing record.
- Purchase or rental intent.
- Preferred location.
- Property type and configuration.
- Budget or rental range.
- Expected decision timeline.
- Customer readiness.
- Communication history.
- Existing lead or opportunity records.

**System Behaviour:**

- Displays enquiry information and linked customer details.
- Displays the enquiry's current status and history.
- Identifies potential duplicate lead records.
- Allows the user to record qualification findings.

### 6.2 Stage 2 – Assess Lead Qualification

The user evaluates the enquiry against the configured qualification criteria.

The proposed qualification dimensions are:

| Qualification Dimension | Assessment Consideration |
|---|---|
| Customer Intent | Is the customer genuinely interested in buying or renting? |
| Requirement Clarity | Are the customer's basic property requirements understood? |
| Budget Readiness | Has the customer provided a usable budget or price range, where applicable? |
| Location Preference | Is the preferred location known? |
| Timeline | Is the customer's expected decision or occupancy timeline understood? |
| Contactability | Can the customer be contacted through available communication details? |
| Engagement | Has the customer demonstrated meaningful interest or engagement? |
| Business Relevance | Does the requirement fall within the consultancy's service scope? |

Not every dimension must necessarily be mandatory for every lead type. The final mandatory qualification criteria should be configurable and validated with business stakeholders.

**Decision Outcomes:**

- Qualified.
- Not qualified.
- More information required.
- Future potential.

### 6.3 Stage 3 – Record Qualification Decision

The user records:

- Qualification result.
- Qualification date.
- Assessed by.
- Qualification comments.
- Customer readiness.
- Requirement completeness.
- Disqualification or hold reason, where applicable.

The system updates the enquiry's qualification outcome and maintains the relationship with the original enquiry.

Where additional information is required, the enquiry remains available for further engagement through the Enquiry Management and Follow-up Management processes.

### 6.4 Stage 4 – Check for Existing Lead

Before creating a lead, the system performs a duplicate and relationship check.

The check should consider:

- Customer identity.
- Source enquiry.
- Requirement similarity.
- Existing active leads.
- Existing opportunities associated with the same requirement.

The system should not automatically merge records based only on similar names or contact numbers.

The user reviews potential matches and determines whether:

- A new lead should be created.
- The enquiry should be associated with an existing lead.
- The record requires further review.

### 6.5 Stage 5 – Create or Associate Lead

If a new lead is required, the system creates a lead record.

The lead must be associated with:

- Customer record.
- Source enquiry.
- Lead owner.
- Lead creation date.
- Lead type or intent.
- Qualification outcome.
- Lead status.
- Lead priority.

The lead receives a unique system-generated identifier.

If an existing lead is appropriate, the system links the enquiry to that lead without unnecessarily creating another record.

### 6.6 Stage 6 – Assign Lead Ownership

The Sales Manager or authorized user assigns the lead to an appropriate agent.

Assignment considerations may include:

- Agent availability.
- Current workload.
- Geographic familiarity.
- Experience with the relevant property segment.
- Customer language or communication requirements, where relevant.
- Existing customer relationship.
- Organizational assignment rules.

The system records:

- Assigned agent.
- Assigned by.
- Assignment date.
- Assignment reason, where required.
- Previous owner, if reassigned.

The assigned agent becomes accountable for managing the lead within the agreed business process.

### 6.7 Stage 7 – Initiate Lead Engagement

The assigned agent reviews the lead and begins customer engagement.

The agent may:

- Contact the customer.
- Confirm requirements.
- Clarify budget and preferences.
- Record additional information.
- Schedule follow-up activities.
- Identify suitable properties.
- Update lead status and notes.

All relevant follow-up activities should be linked to the lead or the associated opportunity.

The system must preserve a chronological activity history.

### 6.8 Stage 8 – Determine Opportunity Requirement

The agent evaluates whether the lead represents a specific potential property transaction.

An opportunity should be created when:

- The customer has a sufficiently defined requirement.
- The requirement falls within the consultancy's service scope.
- There is a reasonable basis for actively pursuing a potential transaction.
- The opportunity can be distinguished from other potential transactions associated with the same customer.

A qualified lead may exist without an immediate opportunity.

For example, a customer may be interested in purchasing a property but has not yet defined a sufficiently specific requirement or selected a transaction to actively pursue.

### 6.9 Stage 9 – Create Opportunity

The agent creates an opportunity linked to the relevant lead and customer.

The opportunity captures:

- Opportunity name.
- Opportunity type.
- Customer.
- Related lead.
- Purchase or rental intent.
- Property requirement.
- Candidate property, where identified.
- Estimated transaction value, where available.
- Expected closure date, where reasonably known.
- Opportunity owner.
- Opportunity stage.
- Next action.
- Supporting notes.

The system generates a unique opportunity ID.

The opportunity is initially placed in the configured starting stage.

### 6.10 Stage 10 – Manage Opportunity Pipeline

The agent manages the opportunity through the defined stages.

Each stage must have:

- A clear definition.
- Entry criteria.
- Expected activities.
- Required information.
- Exit criteria.
- Responsible role.

The proposed opportunity stages are:

| Stage ID | Opportunity Stage | Description |
|---|---|---|
| TLO-STS-008 | Initial Assessment | Opportunity created and initial requirement reviewed. |
| TLO-STS-009 | Requirement Confirmed | Customer requirement sufficiently clarified. |
| TLO-STS-010 | Property Identification | Suitable candidate properties being identified. |
| TLO-STS-011 | Property Shared | One or more suitable properties shared with the customer. |
| TLO-STS-012 | Customer Interested | Customer has expressed interest in a property or proposal. |
| TLO-STS-013 | Site Visit in Progress | Opportunity is linked to a planned or ongoing site visit. |
| TLO-STS-014 | Negotiation | Commercial discussion is underway. |
| TLO-STS-015 | Decision Pending | Awaiting customer or relevant party decision. |
| TLO-STS-016 | Won | Successful business outcome recorded. |
| TLO-STS-017 | Lost | Opportunity unsuccessful. |
| TLO-STS-018 | Withdrawn | Customer or relevant party has withdrawn from the opportunity. |
| TLO-STS-019 | Cancelled | Opportunity cancelled for a recorded reason. |

The opportunity stages are proposed business statuses. The system must support controlled transitions and prevent invalid progression.

### 6.11 Stage 11 – Maintain Follow-Up and Next Actions

The assigned agent records the next action for each active opportunity.

Examples include:

- Contact customer.
- Share additional property options.
- Obtain customer feedback.
- Coordinate a site visit.
- Follow up after a site visit.
- Discuss commercial terms.
- Obtain a final decision.

The Follow-up Management process (PG-007) manages the associated follow-up activities.

The opportunity record should provide visibility into:

- Next action.
- Responsible user.
- Due date.
- Follow-up status.
- Previous activities.
- Overdue activities.

### 6.12 Stage 12 – Review Opportunity Progress

The Sales Manager reviews active opportunities based on configured review criteria.

Potential review indicators include:

- Opportunities without recent activity.
- Overdue follow-ups.
- Opportunities remaining in one stage for an extended period.
- Opportunities with missing expected closure dates.
- Opportunities with incomplete customer requirements.
- Opportunities awaiting a customer decision.
- Opportunities requiring reassignment or escalation.

The Sales Manager may request updates, reassign ownership or initiate corrective action.

### 6.13 Stage 13 – Record Opportunity Outcome

When the opportunity reaches a final outcome, the agent records the relevant status.

**Won:**

- Record the successful outcome date.
- Record the associated property, where applicable.
- Capture agreed commercial information where authorized.
- Record relevant notes.
- Initiate the handoff to Transaction Management where applicable.

**Lost:**

- Record the loss date.
- Select a loss reason.
- Capture relevant comments.
- Record competitor or alternative outcome information only where available and appropriate.

**Withdrawn:**

- Record who initiated withdrawal, where known.
- Record withdrawal reason.
- Capture relevant communication history.

**Cancelled:**

- Record the cancellation reason.
- Record the date and responsible user.

The system retains the opportunity history after closure.

### 6.14 Stage 14 – Update Pipeline and Management Reports

The system updates relevant dashboards and reports.

Proposed reporting dimensions include:

- Active leads.
- Qualified and disqualified leads.
- Lead assignment status.
- Leads by source.
- Leads by priority.
- Active opportunities by stage.
- Opportunities by agent.
- Opportunities by purchase or rental type.
- Won and lost opportunities.
- Opportunity closure reasons.
- Pipeline ageing.
- Overdue activities.
- Expected closure periods.

---

## 7. Lead Qualification Framework

### 7.1 Qualification Outcomes

| Classification ID | Qualification Outcome | Definition | Next Action |
|---|---|---|---|
| TLO-CLS-001 | Qualified | Meets the configured minimum qualification criteria. | Create or associate lead. |
| TLO-CLS-002 | Not Qualified | Does not meet the required qualification criteria. | Record reason and close or retain according to policy. |
| TLO-CLS-003 | More Information Required | Insufficient information to make a qualification decision. | Initiate follow-up or information collection. |
| TLO-CLS-004 | Future Potential | Potential customer, but not currently ready for active pursuit. | Retain for future engagement. |
| TLO-CLS-005 | Duplicate / Existing Lead | Enquiry relates to an existing lead or requirement. | Associate with the appropriate existing record. |

### 7.2 Proposed Qualification Rules

- Customer intent must be understood sufficiently to determine whether the enquiry is relevant.
- The customer's contact details must be sufficient for further engagement.
- The requirement must fall within the consultancy's service scope.
- Missing budget or timeline information may be recorded as unknown rather than automatically causing disqualification.
- The qualification decision must include an assessment date and responsible user.
- A disqualification reason must be recorded.
- A customer may have multiple qualified leads when distinct requirements exist.
- Qualification criteria should be configurable by authorized administrators.

### 7.3 Lead Priority

| Priority ID | Priority | Description |
|---|---|---|
| TLO-PRI-001 | High | Strong customer intent, relevant requirement and near-term engagement need. |
| TLO-PRI-002 | Medium | Valid requirement with moderate readiness or an expected longer decision period. |
| TLO-PRI-003 | Low | Early-stage interest or limited immediate readiness. |

Priority should support work planning and agent attention. It should not be treated as a guarantee of conversion probability.

---

## 8. Lead and Opportunity Status Model

### 8.1 Lead Statuses

| Status ID | Lead Status | Description |
|---|---|---|
| TLO-STS-001 | New | Lead record created and awaiting initial action. |
| TLO-STS-002 | Assigned | Lead assigned to an agent. |
| TLO-STS-003 | Contact Attempted | Agent has attempted to contact the customer. |
| TLO-STS-004 | Contacted | Successful communication established. |
| TLO-STS-005 | Requirement Clarification | Additional customer requirement details being collected. |
| TLO-STS-006 | Qualified | Lead has met qualification requirements. |
| TLO-STS-007 | Nurturing | Customer requires continued engagement before active opportunity pursuit. |
| TLO-STS-020 | Disqualified | Lead is not eligible for further active pursuit. |
| TLO-STS-021 | Converted | One or more opportunities have been created from the lead. |
| TLO-STS-022 | On Hold | Lead temporarily paused with a recorded reason. |

### 8.2 Opportunity Statuses

The opportunity stages TLO-STS-008 through TLO-STS-019 are defined in Section 6.10.

The system must distinguish between:

- Active pipeline stages.
- Successful closure.
- Unsuccessful closure.
- Withdrawal.
- Cancellation.

Won, Lost, Withdrawn and Cancelled are terminal outcomes unless a controlled reopening process is explicitly authorized.

### 8.3 Lead and Opportunity Relationship

A lead may have:

- No opportunity yet.
- One active opportunity.
- Multiple opportunities for distinct potential transactions.
- Previously closed opportunities and a new opportunity for a separate requirement.

An opportunity must be associated with one primary originating lead. Additional relationships should be supported only where the business rules justify them.

---

## 9. Decision Gateways

| Decision ID | Decision Point | Evaluation | Possible Outcomes |
|---|---|---|---|
| TLO-DEC-001 | Is the enquiry eligible for qualification? | Relevance and minimum available information. | Proceed / Request Information / Reject. |
| TLO-DEC-002 | Does the enquiry meet qualification criteria? | Customer intent and requirement assessment. | Qualified / Not Qualified / Future Potential. |
| TLO-DEC-003 | Is additional information required? | Completeness of customer and requirement information. | Continue Assessment / Follow-Up Required. |
| TLO-DEC-004 | Does an appropriate lead already exist? | Customer, requirement and record association. | Associate Existing Lead / Create New Lead / Review Match. |
| TLO-DEC-005 | Is lead ownership available? | Agent eligibility and workload. | Assign / Escalate Assignment. |
| TLO-DEC-006 | Is the lead ready for opportunity creation? | Specific transaction requirement and active pursuit decision. | Create Opportunity / Continue Nurturing. |
| TLO-DEC-007 | Does an equivalent active opportunity exist? | Customer requirement and transaction similarity. | Link to Existing Opportunity / Create New Opportunity / Review. |
| TLO-DEC-008 | Can the opportunity progress to the next stage? | Current stage exit criteria and mandatory information. | Advance / Remain / Return for Information. |
| TLO-DEC-009 | Is management intervention required? | Ageing, inactivity, overdue action or exception. | Escalate / Continue Normal Processing. |
| TLO-DEC-010 | Has the opportunity been successfully concluded? | Recorded commercial outcome. | Won / Continue / Other Closure Outcome. |
| TLO-DEC-011 | Is the opportunity unsuccessful? | Customer decision or other loss condition. | Lost / Continue Engagement. |
| TLO-DEC-012 | Is the opportunity eligible for reopening? | Reopening policy and authorized review. | Reopen / Retain Closed. |

---

## 10. Business Rules

| Rule ID | Business Rule | Enforcement |
|---|---|---|
| TLO-BR-001 | Every lead must have a unique system-generated lead ID. | System validation. |
| TLO-BR-002 | Every lead must be associated with a customer record. | Mandatory relationship. |
| TLO-BR-003 | A lead created from an enquiry must retain its source enquiry reference. | System relationship. |
| TLO-BR-004 | A lead must have a recorded qualification outcome. | Mandatory field. |
| TLO-BR-005 | Disqualification must include a reason. | Conditional mandatory field. |
| TLO-BR-006 | A lead should have an assigned owner before active engagement begins. | Assignment control. |
| TLO-BR-007 | Only authorized roles may assign or reassign leads. | Role-based access. |
| TLO-BR-008 | Reassignment must preserve previous ownership history. | Audit trail. |
| TLO-BR-009 | A customer may have multiple leads for distinct requirements. | Relationship validation. |
| TLO-BR-010 | Duplicate lead creation must be checked before a new lead is saved. | Duplicate detection and review. |
| TLO-BR-011 | A lead may exist without an opportunity. | Valid business state. |
| TLO-BR-012 | Every opportunity must have a unique system-generated opportunity ID. | System generation. |
| TLO-BR-013 | Every opportunity must be associated with a customer and originating lead. | Mandatory relationship. |
| TLO-BR-014 | An opportunity must represent a distinct potential transaction. | Business validation. |
| TLO-BR-015 | Multiple opportunities may be associated with a lead where distinct transactions exist. | Relationship validation. |
| TLO-BR-016 | Opportunity creation must not automatically imply a successful transaction. | Status governance. |
| TLO-BR-017 | Opportunity stage changes must follow configured transition rules. | Workflow validation. |
| TLO-BR-018 | Mandatory stage information must be captured before progression. | Conditional validation. |
| TLO-BR-019 | Active opportunities must have an assigned owner. | Mandatory assignment. |
| TLO-BR-020 | Active opportunities should have a next action or documented reason why no action is currently required. | Activity control. |
| TLO-BR-021 | A won opportunity must have a recorded outcome date. | Mandatory field. |
| TLO-BR-022 | A lost opportunity must have a recorded loss reason. | Mandatory field. |
| TLO-BR-023 | Withdrawn and cancelled opportunities must have a recorded reason. | Mandatory field. |
| TLO-BR-024 | Closed opportunities must retain their activity and stage history. | Audit control. |
| TLO-BR-025 | Reopening a closed opportunity must be restricted to authorized users and must preserve the earlier closure history. | Authorization and audit. |
| TLO-BR-026 | Opportunity values and expected closure dates must not be fabricated where information is unavailable. | Data quality control. |
| TLO-BR-027 | A candidate property association does not constitute a confirmed property reservation or legal commitment. | Business interpretation control. |
| TLO-BR-028 | A won opportunity may be handed over to Transaction Management for subsequent processing. | Process handoff. |
| TLO-BR-029 | All significant lead and opportunity changes must record the responsible user and timestamp. | Audit trail. |
| TLO-BR-030 | Pipeline reports must distinguish active opportunities from terminal outcomes. | Reporting rule. |

---

## 11. Data Requirements

### 11.1 Lead Data

| Data ID | Attribute | Description | Requirement |
|---|---|---|---|
| TLO-D-001 | Lead ID | Unique lead reference. | Mandatory, system-generated. |
| TLO-D-002 | Customer ID | Associated customer reference. | Mandatory. |
| TLO-D-003 | Source Enquiry ID | Originating enquiry reference. | Mandatory when enquiry-derived. |
| TLO-D-004 | Lead Name | Display name for the lead. | Mandatory. |
| TLO-D-005 | Lead Type | Purchase, rental or other approved type. | Mandatory. |
| TLO-D-006 | Qualification Outcome | Result of qualification assessment. | Mandatory. |
| TLO-D-007 | Qualification Date | Date of qualification assessment. | Mandatory. |
| TLO-D-008 | Qualification Notes | Supporting assessment information. | Conditional. |
| TLO-D-009 | Lead Status | Current lifecycle status. | Mandatory. |
| TLO-D-010 | Lead Priority | High, Medium or Low. | Mandatory. |
| TLO-D-011 | Lead Owner ID | Assigned agent reference. | Mandatory for active engagement. |
| TLO-D-012 | Lead Source | Original source of customer interest. | Required where available. |
| TLO-D-013 | Requirement Summary | Summary of customer requirement. | Required for active leads. |
| TLO-D-014 | Expected Decision Timeline | Customer's anticipated decision period. | Optional. |
| TLO-D-015 | Created Date | Lead creation timestamp. | System-generated. |
| TLO-D-016 | Last Updated Date | Most recent update timestamp. | System-generated. |
| TLO-D-017 | Disqualification Reason | Reason for disqualification. | Conditional. |
| TLO-D-018 | Next Action | Planned next engagement activity. | Required for active engagement. |
| TLO-D-019 | Next Action Due Date | Planned date for next action. | Conditional. |

### 11.2 Opportunity Data

| Data ID | Attribute | Description | Requirement |
|---|---|---|---|
| TLO-D-020 | Opportunity ID | Unique opportunity reference. | Mandatory, system-generated. |
| TLO-D-021 | Opportunity Name | Descriptive opportunity name. | Mandatory. |
| TLO-D-022 | Customer ID | Associated customer reference. | Mandatory. |
| TLO-D-023 | Lead ID | Originating lead reference. | Mandatory. |
| TLO-D-024 | Opportunity Type | Purchase or rental. | Mandatory. |
| TLO-D-025 | Requirement ID / Summary | Requirement being pursued. | Mandatory. |
| TLO-D-026 | Candidate Property ID | Associated candidate property. | Optional until identified. |
| TLO-D-027 | Opportunity Stage | Current pipeline stage. | Mandatory. |
| TLO-D-028 | Opportunity Owner ID | Responsible agent. | Mandatory. |
| TLO-D-029 | Estimated Value | Estimated transaction value, where available. | Optional. |
| TLO-D-030 | Expected Closure Date | Expected date of outcome. | Optional, where known. |
| TLO-D-031 | Actual Outcome Date | Date final outcome was recorded. | Mandatory for closure. |
| TLO-D-032 | Opportunity Priority | Priority for management attention. | Mandatory or system-derived. |
| TLO-D-033 | Next Action | Planned next activity. | Required for active opportunities. |
| TLO-D-034 | Next Action Due Date | Due date of next activity. | Conditional. |
| TLO-D-035 | Opportunity Notes | Supporting business comments. | Optional. |
| TLO-D-036 | Closure Outcome | Won, Lost, Withdrawn or Cancelled. | Mandatory for closure. |
| TLO-D-037 | Closure Reason | Explanation for final outcome. | Mandatory for applicable outcomes. |
| TLO-D-038 | Created Date | Opportunity creation timestamp. | System-generated. |
| TLO-D-039 | Last Updated Date | Last modification timestamp. | System-generated. |
| TLO-D-040 | Created By | User who created the opportunity. | System-generated. |

### 11.3 History and Audit Data

The system should maintain:

- Lead status history.
- Lead ownership history.
- Qualification decision history.
- Opportunity stage history.
- Opportunity ownership history.
- Follow-up activity history.
- Closure and reopening history.
- Changes to key commercial information.
- User and timestamp associated with significant changes.

Audit records must be protected from unauthorized modification.

---

## 12. Roles and Responsibilities

| Role | Responsibilities |
|---|---|
| Sales Manager | Oversees qualification standards, assignment, pipeline review, escalations and closure governance. |
| Real Estate Agent | Reviews assigned leads, engages customers, creates opportunities, updates stages and records outcomes. |
| Operations Coordinator | Supports record completeness, process coordination and operational follow-up where assigned. |
| Business Owner / Sponsor | Provides business direction and resolves escalated policy decisions. |
| System Administrator | Maintains system configuration, role permissions and approved master data. |
| Customer | Provides requirements, preferences and decisions relevant to the potential transaction. |

The responsibilities above represent the proposed process role model and should be aligned with the final organizational structure.

---

## 13. Exception and Alternative Flow Management

| Exception ID | Scenario | Expected System / Business Response |
|---|---|---|
| TLO-EX-001 | Enquiry lacks sufficient qualification information. | Retain for information collection and follow-up. |
| TLO-EX-002 | Enquiry does not meet qualification criteria. | Record outcome and disqualification reason. |
| TLO-EX-003 | Possible duplicate lead detected. | Display matching records for authorized review. |
| TLO-EX-004 | Existing lead is identified. | Associate enquiry with the appropriate lead where valid. |
| TLO-EX-005 | No eligible agent is available. | Keep unassigned and escalate to Sales Manager. |
| TLO-EX-006 | Assigned agent becomes unavailable. | Support reassignment with ownership history. |
| TLO-EX-007 | Customer requirement changes materially. | Update requirement and reassess whether a separate opportunity is needed. |
| TLO-EX-008 | Lead is not ready for opportunity creation. | Continue nurturing and schedule future engagement. |
| TLO-EX-009 | Duplicate opportunity is suspected. | Require review before creating another opportunity. |
| TLO-EX-010 | Required stage information is missing. | Prevent progression and identify missing information. |
| TLO-EX-011 | Opportunity has no recent activity. | Flag for review according to configured ageing criteria. |
| TLO-EX-012 | Follow-up is overdue. | Display overdue indicator and support escalation. |
| TLO-EX-013 | Customer stops responding. | Record engagement attempts and apply approved nurturing or closure policy. |
| TLO-EX-014 | Customer rejects the proposed property. | Continue property search or close the opportunity based on customer intent. |
| TLO-EX-015 | Customer chooses another property or provider. | Record the appropriate loss reason where known. |
| TLO-EX-016 | Opportunity is withdrawn by customer. | Record withdrawal details and retain history. |
| TLO-EX-017 | Opportunity is incorrectly marked as closed. | Permit controlled correction by an authorized user. |
| TLO-EX-018 | Previously closed opportunity becomes active again. | Apply reopening authorization and preserve original closure history. |

---

## 14. Functional Capabilities

| Capability ID | Functional Capability | Description |
|---|---|---|
| TLO-FC-001 | Lead Creation | Create unique lead records from qualified enquiries. |
| TLO-FC-002 | Lead Qualification | Record qualification assessment and outcome. |
| TLO-FC-003 | Lead Association | Associate enquiries and customers with leads. |
| TLO-FC-004 | Duplicate Lead Detection | Identify potential duplicate lead records. |
| TLO-FC-005 | Lead Assignment | Assign leads to authorized agents. |
| TLO-FC-006 | Lead Reassignment | Reassign ownership with complete history. |
| TLO-FC-007 | Lead Status Management | Maintain controlled lead lifecycle statuses. |
| TLO-FC-008 | Lead Priority Management | Record and update lead priority. |
| TLO-FC-009 | Lead Nurturing | Support future engagement and follow-up scheduling. |
| TLO-FC-010 | Opportunity Creation | Create opportunities from qualified leads. |
| TLO-FC-011 | Opportunity Association | Link opportunities to customers, leads, requirements and candidate properties. |
| TLO-FC-012 | Opportunity Stage Management | Manage pipeline stages and transitions. |
| TLO-FC-013 | Opportunity Ownership | Assign and maintain opportunity responsibility. |
| TLO-FC-014 | Follow-Up Integration | Link follow-up activities with lead and opportunity records. |
| TLO-FC-015 | Opportunity Review | Support manager review and escalation. |
| TLO-FC-016 | Opportunity Closure | Record won, lost, withdrawn and cancelled outcomes. |
| TLO-FC-017 | Pipeline Dashboard | Display lead and opportunity pipeline information. |
| TLO-FC-018 | Audit History | Maintain significant record changes and activity history. |
| TLO-FC-019 | Lead and Opportunity Reporting | Provide configurable management reports. |
| TLO-FC-020 | Opportunity Reopening | Support controlled reopening of eligible closed opportunities. |

---

## 15. Process Controls

| Control ID | Control | Control Purpose |
|---|---|---|
| TLO-CTRL-001 | Mandatory lead-customer relationship | Prevents orphan lead records. |
| TLO-CTRL-002 | Qualification outcome validation | Ensures a lead has a recorded qualification decision. |
| TLO-CTRL-003 | Duplicate detection | Reduces duplicate lead and opportunity creation. |
| TLO-CTRL-004 | Assignment authorization | Restricts unauthorized ownership changes. |
| TLO-CTRL-005 | Ownership history | Maintains accountability for assignment changes. |
| TLO-CTRL-006 | Opportunity relationship validation | Ensures traceability to customer and originating lead. |
| TLO-CTRL-007 | Stage transition validation | Prevents invalid pipeline progression. |
| TLO-CTRL-008 | Mandatory stage information | Improves completeness of opportunity records. |
| TLO-CTRL-009 | Active opportunity ownership | Ensures each active opportunity has an accountable owner. |
| TLO-CTRL-010 | Follow-up monitoring | Supports visibility into pending and overdue actions. |
| TLO-CTRL-011 | Closure reason validation | Ensures unsuccessful and withdrawn outcomes are explained. |
| TLO-CTRL-012 | Closed record protection | Prevents unauthorized changes to finalized opportunities. |
| TLO-CTRL-013 | Reopening authorization | Controls the reopening of closed opportunities. |
| TLO-CTRL-014 | Audit trail | Preserves important business activity and change history. |
| TLO-CTRL-015 | Pipeline reporting validation | Ensures active and closed opportunities are reported separately. |

---

## 16. Performance Measurement and KPIs

The following KPIs are proposed for monitoring process effectiveness.

No baseline or target value is assumed in this design. Baselines and targets must be established after the business defines measurement rules and validates available data.

| KPI ID | KPI | Measurement Approach |
|---|---|---|
| TLO-KPI-001 | Enquiry-to-Lead Conversion Rate | Qualified enquiries converted into leads ÷ eligible qualified enquiries × 100. |
| TLO-KPI-002 | Lead Qualification Completion Rate | Leads with recorded qualification outcomes ÷ leads assessed × 100. |
| TLO-KPI-003 | Lead Assignment Rate | Active leads assigned to agents ÷ active leads × 100. |
| TLO-KPI-004 | Lead Assignment Turnaround Time | Time between lead creation and assignment. |
| TLO-KPI-005 | Duplicate Lead Rate | Duplicate lead records identified ÷ total lead records × 100. |
| TLO-KPI-006 | Lead-to-Opportunity Conversion Rate | Leads resulting in opportunities ÷ eligible qualified leads × 100. |
| TLO-KPI-007 | Active Opportunity Count | Number of opportunities currently in active pipeline stages. |
| TLO-KPI-008 | Opportunity Stage Ageing | Time an opportunity remains in its current stage. |
| TLO-KPI-009 | Opportunity Win Rate | Won opportunities ÷ opportunities with final outcomes × 100. |
| TLO-KPI-010 | Opportunity Loss Rate | Lost opportunities ÷ opportunities with final outcomes × 100. |
| TLO-KPI-011 | Opportunity Closure Cycle Time | Time from opportunity creation to final outcome. |
| TLO-KPI-012 | Overdue Opportunity Follow-Up Rate | Opportunities with overdue follow-ups ÷ active opportunities × 100. |
| TLO-KPI-013 | Opportunity Record Completeness | Opportunities meeting mandatory data requirements ÷ active opportunities × 100. |
| TLO-KPI-014 | Opportunity Ownership Coverage | Active opportunities with assigned owners ÷ active opportunities × 100. |
| TLO-KPI-015 | Lead Nurturing Re-engagement Rate | Nurtured leads reactivated during the reporting period ÷ eligible nurtured leads × 100. |

### KPI Governance

- KPI definitions must be approved before formal reporting.
- Measurement periods must be standardized.
- The system must retain sufficient timestamps and status history to support calculation.
- Excluded records and exceptional cases must be consistently defined.
- Targets should be established after baseline measurement and management review.

---

## 17. Integration with Other Process Groups

| Related Process Group | Integration | Information Exchanged |
|---|---|---|
| PG-003 – Customer Management | Lead and opportunity records use centrally maintained customer information. | Customer ID, contact details, preferences and customer status. |
| PG-004 – Enquiry Management | Qualified enquiries become lead candidates. | Enquiry ID, source, requirement and qualification information. |
| PG-006 – Agent Assignment and Coordination | Lead and opportunity ownership is coordinated with agent availability and assignment rules. | Agent ID, workload and assignment details. |
| PG-007 – Follow-up Management | Engagement activities are scheduled and tracked against leads and opportunities. | Activity, due date, owner, completion status and outcome. |
| PG-008 – Property Search and Matching | Opportunities use suitable property options identified through search and matching. | Property ID, matching details and customer preferences. |
| PG-009 – Site Visit Management | Opportunities may progress through property visits. | Visit schedule, property, attendance and outcome. |
| PG-010 – Negotiation Management | Active opportunities may enter commercial discussions. | Negotiation reference, proposed terms and status. |
| PG-011 – Transaction Management | Won opportunities may initiate transaction coordination. | Opportunity ID, customer, property and recorded commercial outcome. |
| PG-012 – Management Reporting | Lead and opportunity data supports management dashboards. | Lead counts, pipeline stages, outcomes and performance indicators. |

### 17.1 Key Handoffs

| Handoff ID | From | To | Handoff Event | Information |
|---|---|---|---|---|
| TLO-HO-001 | PG-004 | PG-005 | Enquiry qualifies as a lead. | Enquiry and customer details, qualification decision. |
| TLO-HO-002 | PG-005 | PG-006 | Lead or opportunity requires assignment. | Lead/opportunity reference and assignment context. |
| TLO-HO-003 | PG-005 | PG-007 | Customer engagement requires scheduled follow-up. | Lead/opportunity reference and next action. |
| TLO-HO-004 | PG-005 | PG-008 | Opportunity requires property identification. | Customer requirement and opportunity reference. |
| TLO-HO-005 | PG-005 | PG-009 | Opportunity progresses to a site visit. | Opportunity, customer and candidate property references. |
| TLO-HO-006 | PG-005 | PG-010 | Opportunity enters negotiation. | Opportunity and relevant commercial context. |
| TLO-HO-007 | PG-005 | PG-011 | Opportunity recorded as won and ready for transaction coordination. | Opportunity, customer, property and recorded outcome information. |
| TLO-HO-008 | PG-005 | PG-012 | Lead and opportunity data becomes available for reporting. | Pipeline and outcome information. |

---

## 18. AS-IS to To-Be Improvement Mapping

| AS-IS Observation / Potential Issue | To-Be Improvement | Expected Benefit |
|---|---|---|
| Lead qualification may not follow a consistent structure. | Introduce standardized qualification outcomes and criteria. | Improved qualification consistency. |
| Enquiries and leads may be treated as the same record. | Separate enquiry and lead entities with traceable relationships. | Better data integrity. |
| Lead ownership may not be consistently visible. | Introduce assignment and reassignment controls. | Clear accountability. |
| Follow-up activity may be disconnected from lead records. | Integrate follow-up management. | Improved engagement visibility. |
| Opportunity progression may not follow standard stages. | Introduce a controlled opportunity pipeline. | Consistent stage reporting. |
| Multiple potential transactions may be difficult to distinguish. | Support multiple distinct opportunities linked to a customer or lead. | Better transaction-level tracking. |
| Lost opportunities may lack structured reasons. | Introduce mandatory outcome and loss-reason capture. | Improved management insight. |
| Management may lack consolidated pipeline information. | Provide centralized dashboards and reports. | Better pipeline visibility. |
| Historical ownership and stage changes may be difficult to trace. | Maintain an audit trail. | Better operational accountability. |

---

## 19. Proposed User Experience Considerations

The following screens or interface areas should support the process:

1. **Lead Register**
   - Search, filter and view leads.
   - Display lead owner, status, priority and creation date.
   - Identify leads requiring action.

2. **Lead Details**
   - Display customer and originating enquiry.
   - Show qualification assessment and notes.
   - Show ownership and activity history.
   - Provide opportunity creation action where authorized.

3. **Lead Qualification Screen**
   - Capture qualification criteria.
   - Record qualification result.
   - Capture disqualification or future-potential reason.

4. **Opportunity Register**
   - Display active and closed opportunities.
   - Filter by stage, agent, type and outcome.
   - Highlight ageing and overdue activities.

5. **Opportunity Details**
   - Display customer, lead and requirement.
   - Show associated candidate properties.
   - Display stage, owner, estimated value and expected closure date.
   - Provide access to follow-up and activity history.

6. **Opportunity Pipeline View**
   - Display opportunities by stage.
   - Support authorized stage updates.
   - Highlight opportunities requiring attention.

7. **Opportunity Closure Screen**
   - Capture final outcome.
   - Require closure reason where applicable.
   - Support handoff for won opportunities.

8. **Management Pipeline Dashboard**
   - Show lead conversion and opportunity outcomes.
   - Display pipeline by agent and stage.
   - Highlight overdue activities and ageing opportunities.

These are proposed solution capabilities, not a finalized visual design.

---

## 20. Non-Functional Considerations

| Category | Requirement Consideration |
|---|---|
| Security | Restrict lead and opportunity information according to user roles and permissions. |
| Data Integrity | Maintain valid relationships between customer, enquiry, lead and opportunity records. |
| Auditability | Record significant status, ownership and outcome changes. |
| Performance | Support efficient searching, filtering and viewing of lead and opportunity records. |
| Usability | Provide clear stage definitions, status labels and actionable record views. |
| Reliability | Preserve lead and opportunity information during normal system operations. |
| Maintainability | Allow authorized configuration of qualification criteria and workflow rules. |
| Scalability | Support growth in customer, lead and opportunity volumes. |
| Availability | Make operational records accessible during agreed business operating periods. |
| Compatibility | Support commonly used modern desktop and mobile web browsers, subject to technical validation. |

---

## 21. Dependencies

| Dependency ID | Dependency | Related Process / Area |
|---|---|---|
| TLO-DEP-001 | Customer records must exist and be accessible. | PG-003 |
| TLO-DEP-002 | Enquiry records must contain sufficient source information. | PG-004 |
| TLO-DEP-003 | Lead and opportunity assignment requires agent master data. | PG-006 |
| TLO-DEP-004 | Follow-up activities must support lead and opportunity references. | PG-007 |
| TLO-DEP-005 | Property records must be available for opportunity association. | PG-001 |
| TLO-DEP-006 | Property matching must provide suitable candidate property references. | PG-008 |
| TLO-DEP-007 | Site visit records must reference relevant opportunities where applicable. | PG-009 |
| TLO-DEP-008 | Negotiation records must link to the relevant opportunity. | PG-010 |
| TLO-DEP-009 | Won opportunity handoff requires defined transaction intake information. | PG-011 |
| TLO-DEP-010 | Management reports require reliable lead and opportunity history. | PG-012 |
| TLO-DEP-011 | Role permissions must be configured for lead and opportunity operations. | PG-013 |

---

## 22. Assumptions

| Assumption ID | Assumption | Validation Requirement |
|---|---|---|
| TLO-ASM-001 | Enquiries are the primary source of new leads. | Confirm whether leads can originate through other channels. |
| TLO-ASM-002 | A customer may have multiple distinct property requirements. | Validate customer and requirement relationship rules. |
| TLO-ASM-003 | Leads and opportunities are separate business entities. | Confirm terminology and operating practices. |
| TLO-ASM-004 | Agents are responsible for active lead and opportunity engagement. | Confirm responsibility allocation. |
| TLO-ASM-005 | Sales Managers oversee assignment and pipeline reviews. | Confirm management responsibilities. |
| TLO-ASM-006 | Purchase and rental opportunities require different business information in some stages. | Validate process-specific data requirements. |
| TLO-ASM-007 | Opportunity value and expected closure dates may not always be available. | Confirm mandatory reporting expectations. |
| TLO-ASM-008 | A won opportunity may be handed over to transaction coordination. | Confirm handoff criteria and ownership. |

---

## 23. Constraints

| Constraint ID | Constraint | Impact |
|---|---|---|
| TLO-CON-001 | Qualification criteria have not yet been confirmed by business stakeholders. | Final rules require validation. |
| TLO-CON-002 | Agent assignment policies are not yet confirmed. | Assignment logic remains configurable. |
| TLO-CON-003 | Existing customer and lead data quality is unknown. | Duplicate detection may require manual review. |
| TLO-CON-004 | No validated opportunity conversion or win-rate baseline is available. | KPI targets cannot yet be finalized. |
| TLO-CON-005 | Integration with external communication channels is not established. | Communication tracking may initially depend on manual activity recording. |
| TLO-CON-006 | Legal and statutory transaction activities are outside the consultancy platform's defined responsibility. | Opportunity closure must not be interpreted as legal completion. |

---

## 24. Open Questions for Business Validation

| Question ID | Open Question | Area |
|---|---|---|
| TLO-OQ-001 | What minimum criteria must be satisfied before an enquiry can become a qualified lead? | Qualification |
| TLO-OQ-002 | Should purchase and rental leads have separate qualification criteria? | Qualification |
| TLO-OQ-003 | Can leads be created directly without an originating enquiry? | Lead Creation |
| TLO-OQ-004 | Should multiple enquiries from the same customer be linked to one lead where requirements are similar? | Duplicate Management |
| TLO-OQ-005 | What rules should determine whether two requirements represent separate leads? | Lead Management |
| TLO-OQ-006 | Who is authorized to assign and reassign leads? | Ownership |
| TLO-OQ-007 | Should lead assignment be manual, rule-based or a combination? | Assignment |
| TLO-OQ-008 | What is the approved definition of an opportunity? | Opportunity Management |
| TLO-OQ-009 | Can one lead produce multiple active opportunities? | Opportunity Relationship |
| TLO-OQ-010 | Should opportunities always be linked to a specific property before creation? | Opportunity Creation |
| TLO-OQ-011 | What are the mandatory fields for each opportunity stage? | Pipeline |
| TLO-OQ-012 | Should purchase and rental opportunities follow separate pipeline stages? | Pipeline |
| TLO-OQ-013 | Who can mark an opportunity as won, lost, withdrawn or cancelled? | Closure |
| TLO-OQ-014 | What closure reasons should be available for lost opportunities? | Closure |
| TLO-OQ-015 | Under what conditions can a closed opportunity be reopened? | Reopening |
| TLO-OQ-016 | What period of inactivity should trigger an opportunity review? | Monitoring |
| TLO-OQ-017 | Should estimated transaction value be mandatory for selected stages? | Data |
| TLO-OQ-018 | How should the consultancy define a successful opportunity handoff to Transaction Management? | Handoff |
| TLO-OQ-019 | Which pipeline indicators should be available to each management role? | Reporting |
| TLO-OQ-020 | What retention and access policies should apply to closed lead and opportunity records? | Governance |

---

## 25. Traceability

| Related Reference | Relationship |
|---|---|
| PC-PI-002 | Addresses identified business problems relating to lead visibility and transaction tracking. |
| PC-PI-003 | Supports business objectives for enquiry tracking, agent coordination, follow-ups and management reporting. |
| PC-PI-005 | Aligns with the defined functional scope for lead, opportunity and follow-up management. |
| PC-BAP-001 | Follows the agreed Business Analysis Approach. |
| PC-BAP-005 | Follows requirements identification, traceability and change management principles. |
| PC-PA-001 | Aligns with PG-005 and process IDs PR-017 to PR-020. |
| PC-PA-003 | Uses the AS-IS Enquiry Management analysis as an upstream process reference. |
| PC-PA-005 | Uses the AS-IS Lead and Opportunity Management analysis as the current-state reference. |
| PC-PA-007 | Aligns with the AS-IS Follow-up Management process. |
| PC-PA-029 | Follows the To-Be process framework and future-state design principles. |
| PC-PA-033 | Receives qualified enquiries from the To-Be Enquiry Management process. |

---

## 26. Entry and Exit Criteria

### 26.1 Process Entry Criteria

The process may begin when:

- An enquiry is ready for qualification assessment.
- A previously unqualified enquiry receives additional information.
- A new or distinct customer requirement is identified.
- An existing lead requires reassessment.

### 26.2 Lead Qualification Exit Criteria

Lead qualification is completed when:

- A qualification outcome has been recorded.
- Required assessment information is available.
- The lead has been created or associated with an existing lead where appropriate.
- Ownership and next action have been established where active engagement is required.

### 26.3 Opportunity Management Exit Criteria

Opportunity management reaches a final outcome when:

- A won, lost, withdrawn or cancelled outcome is recorded.
- Required closure information is completed.
- The final status is retained in the system.
- The relevant history remains accessible.
- Any applicable downstream handoff has been initiated.

An opportunity may remain active when no final outcome has been reached.

---

## 27. Expected Business Benefits

The proposed future-state design is expected to support:

1. Consistent identification and qualification of prospective customers.
2. Improved traceability from enquiry to lead and opportunity.
3. Clearer agent accountability.
4. Better separation of customer, lead and transaction information.
5. Reduced risk of duplicate lead and opportunity records.
6. Standardized opportunity stage management.
7. Improved visibility into active and ageing opportunities.
8. Better coordination between follow-ups and potential transactions.
9. Structured capture of unsuccessful business outcomes.
10. Improved management reporting and pipeline monitoring.

Benefits should be assessed after implementation using agreed baseline measurements and approved targets.

---

## 28. Validation and Approval

### 28.1 Validation Checklist

| Validation Area | Validation Status |
|---|---|
| Lead qualification criteria | Pending business validation |
| Enquiry-to-lead relationship | Proposed – Pending validation |
| Lead ownership and assignment rules | Pending business validation |
| Lead status model | Proposed – Pending validation |
| Opportunity definition and creation criteria | Pending business validation |
| Opportunity stage model | Proposed – Pending validation |
| Purchase and rental workflow differences | Pending business validation |
| Duplicate detection rules | Pending business validation |
| Opportunity closure and reopening rules | Pending business validation |
| Follow-up integration | Proposed – Pending validation |
| Transaction handoff criteria | Pending business validation |
| KPI definitions and targets | Pending business validation |
| Data and access requirements | Pending business validation |

### 28.2 Review and Approval

| Role | Name | Status | Date |
|---|---|---|---|
| Business Analyst | Rushikesh Gaikwad | Prepared | 03 December 2026 |
| Business Owner / Sponsor | To be confirmed | Pending Review | TBD |
| Sales Manager | To be confirmed | Pending Review | TBD |
| Project Manager / Delivery Lead | To be confirmed | Pending Review | TBD |

---

## 29. Conclusion

The proposed To-Be Lead and Opportunity Management process establishes a structured approach for managing prospective business from enquiry qualification through opportunity closure.

By separating enquiries, leads and opportunities into distinct but connected business entities, PropConnect can provide improved traceability, ownership, pipeline visibility and management control.

The design also establishes the process relationships required for coordination with customer management, agent assignment, follow-up management, property matching, site visits, negotiation and transaction management.

The process will serve as the future-state business reference for subsequent requirements elaboration, workflow design, process diagrams, user stories and solution development.

Next Process Design: To-Be Agent Assignment and Coordination Process Design (PG-006).
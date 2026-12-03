

# Business Rules Catalogue

## PropConnect – Real Estate Consultancy Operations Management Platform

---

## 1. Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-RA-005 |
| Document Name | Business Rules Catalogue |
| Project Name | PropConnect |
| Client Organization | Vaishnavi Realty |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Created Date | 15 January 2027 |
| Last Updated | 15 January 2027 |
| Document Status | Draft – For Analysis and Validation |
| Review Status | Pending Review |
| Approval Status | Pending Business Validation |
| Classification | Project Documentation |

### 1.1 Version History

| Version | Date | Author | Description |
|---|---|---|---|
| 1.0 | 15 January 2027 | Rushikesh Gaikwad | Initial consolidated business rules catalogue. |

---

## 2. Purpose

This document defines the business rules governing the PropConnect platform.

Business rules establish the conditions, restrictions, decision logic and operational policies that guide business activities.

They provide a consistent basis for:

- Business process execution.
- Functional requirement definition.
- Application validation logic.
- Workflow and status transitions.
- User authorization.
- Data integrity.
- Business decision-making.
- Testing and acceptance criteria.
- Operational governance.

The catalogue translates the business process analysis and future-state designs into identifiable, traceable rules.

## 3. Scope

The catalogue covers business rules for:

1. User and access administration.
2. Property acquisition and management.
3. Property owner and seller management.
4. Customer management.
5. Enquiry management.
6. Lead and opportunity management.
7. Agent assignment and coordination.
8. Follow-up management.
9. Property search and matching.
10. Site visit management.
11. Negotiation management.
12. Transaction management.
13. Management reporting.
14. Data governance and cross-process controls.

The initial business context focuses on residential property sales and rentals in Kharadi and nearby Pune locations.

The rules are designed for the initial internal-user platform scope. Public self-registration and direct external customer or owner accounts are not assumed.

---

## 4. Business Rule Definition Standards

### 4.1 Rule Identification

Each business rule is assigned a unique identifier using the prefix `BRL-`.

Examples:

- BRL-001
- BRL-002
- BRL-003

### 4.2 Rule Statement Standard

Each rule should:

- Express one clear business condition or restriction.
- Use mandatory language such as "must" or "shall" where appropriate.
- Avoid unnecessary technical implementation details.
- Be testable or objectively assessable.
- Have a defined business rationale.
- Be traceable to business objectives, processes or requirements.

### 4.3 Rule Classification

| Classification | Description |
|---|---|
| Data Rule | Governs business information capture, quality and relationships. |
| Validation Rule | Defines conditions that information or actions must satisfy. |
| Authorization Rule | Defines who may perform business activities. |
| Workflow Rule | Governs process progression and status transitions. |
| Assignment Rule | Governs responsibility and ownership. |
| Decision Rule | Defines business decision conditions. |
| Control Rule | Establishes operational restrictions and safeguards. |
| Reporting Rule | Governs measurement, aggregation and reporting. |
| Governance Rule | Defines accountability and change control. |

### 4.4 Rule Priority

| Priority | Description |
|---|---|
| Must Have | Essential business control for the initial release. |
| Should Have | Important rule that should be implemented. |
| Could Have | Desirable rule that may be deferred. |

### 4.5 Rule Status

| Status | Description |
|---|---|
| Draft | Initially documented. |
| Under Review | Awaiting business review. |
| Validated | Reviewed and confirmed. |
| Approved | Formally accepted. |
| Deferred | Postponed. |
| Retired | No longer applicable. |

All rules in this catalogue are initially Draft.

---

# 5. User and Access Administration Rules

These rules govern user identity, role assignment and access to business functionality.

| Rule ID | Business Rule | Classification | Priority |
|---|---|---|---|
| BRL-001 | Every internal user must have a uniquely identifiable user account before accessing protected application functionality. | Data Rule | Must Have |
| BRL-002 | Each active user must be assigned an authorized role before receiving business functionality access. | Authorization Rule | Must Have |
| BRL-003 | Users must only perform activities permitted by their assigned roles and applicable record-level access permissions. | Authorization Rule | Must Have |
| BRL-004 | Public self-registration must not be enabled for the initial release. | Control Rule | Must Have |
| BRL-005 | Account creation and role assignment must be performed by an authorized administrator or approved administrative process. | Authorization Rule | Must Have |
| BRL-006 | A deactivated user must not be able to authenticate or access protected application functionality. | Control Rule | Must Have |
| BRL-007 | Deactivation of a user account must not automatically delete business records previously created or maintained by that user. | Data Rule | Must Have |
| BRL-008 | Changes to user roles or permissions must be recorded for audit purposes. | Governance Rule | Must Have |
| BRL-009 | Privileged administrative activities must be restricted to authorized administrative users. | Authorization Rule | Must Have |
| BRL-010 | An administrator's privileged application role must not automatically grant unrestricted access to every business record. | Authorization Rule | Must Have |
| BRL-011 | User access must be revoked when the user's account is deactivated or access is otherwise withdrawn through an authorized process. | Control Rule | Must Have |
| BRL-012 | Shared user accounts must not be used for individual business accountability. | Governance Rule | Must Have |

---

# 6. Property Acquisition and Management Rules

These rules govern the registration, maintenance and lifecycle of property inventory.

| Rule ID | Business Rule | Classification | Priority |
|---|---|---|---|
| BRL-013 | Each property record must have a unique system-generated property identifier. | Data Rule | Must Have |
| BRL-014 | A property record must contain the minimum mandatory information defined for its property category and transaction type. | Validation Rule | Must Have |
| BRL-015 | Each property must be classified according to its applicable property type. | Data Rule | Must Have |
| BRL-016 | Each property must be classified as available for sale, rent or another approved business purpose. | Data Rule | Must Have |
| BRL-017 | A property must have an associated owner or an explicitly recorded ownership-information exception before it can be treated as ready for active business use. | Validation Rule | Must Have |
| BRL-018 | A property must not be published or presented as available when its business availability status is inactive, withdrawn, reserved or otherwise restricted. | Control Rule | Must Have |
| BRL-019 | A property must be marked unavailable when the business receives and records a valid withdrawal or unavailability instruction. | Workflow Rule | Must Have |
| BRL-020 | Changes to material property information must preserve the applicable change history. | Data Rule | Must Have |
| BRL-021 | Potential duplicate property records must be identified and reviewed before a separate record is created where duplication is suspected. | Validation Rule | Should Have |
| BRL-022 | Property information must retain an identifiable source or reference where source traceability is required. | Data Rule | Should Have |
| BRL-023 | Property availability must be rechecked before a property is treated as a current recommendation or transaction candidate. | Validation Rule | Must Have |
| BRL-024 | The property record must remain distinct from the property owner's profile. | Data Rule | Must Have |
| BRL-025 | A property must not be represented as legally verified solely because its information has been captured in PropConnect. | Control Rule | Must Have |
| BRL-026 | Property readiness for consultancy activity must be distinguished from legal title verification and statutory due diligence. | Control Rule | Must Have |

---

# 7. Property Owner and Seller Management Rules

These rules govern property owner profiles, seller relationships and representative information.

| Rule ID | Business Rule | Classification | Priority |
|---|---|---|---|
| BRL-027 | Each owner profile must have a unique system-generated owner identifier. | Data Rule | Must Have |
| BRL-028 | An owner profile must remain separate from the associated property record. | Data Rule | Must Have |
| BRL-029 | One owner may be associated with multiple property records. | Data Rule | Must Have |
| BRL-030 | A property may be associated with multiple owners or authorized representatives where applicable. | Data Rule | Must Have |
| BRL-031 | An owner or representative's role in relation to a property must be recorded distinctly. | Data Rule | Must Have |
| BRL-032 | Available authorization information or supporting references must be recorded where a representative acts on behalf of an owner. | Validation Rule | Must Have |
| BRL-033 | Changes to owner contact details and communication preferences must preserve relevant historical information. | Data Rule | Should Have |
| BRL-034 | Owner communication preferences must be considered when planning applicable business communications. | Control Rule | Must Have |
| BRL-035 | Closing or withdrawing one property listing must not automatically deactivate the owner's entire profile if other active relationships remain. | Workflow Rule | Must Have |
| BRL-036 | Recording an owner profile must not be treated as legal verification of ownership. | Control Rule | Must Have |

---

# 8. Customer Management Rules

These rules govern customer identity, profiles, contact information and relationships.

| Rule ID | Business Rule | Classification | Priority |
|---|---|---|---|
| BRL-037 | Each customer profile must have a unique system-generated customer identifier. | Data Rule | Must Have |
| BRL-038 | A customer profile must maintain a distinction between the individual and the person's business role. | Data Rule | Must Have |
| BRL-039 | A person may participate in multiple business roles, such as buyer, tenant, owner or representative, where applicable. | Data Rule | Must Have |
| BRL-040 | Customer contact information must be validated according to the applicable field requirements. | Validation Rule | Must Have |
| BRL-041 | Potential duplicate customer profiles must be identified and reviewed before creating another profile where duplication is suspected. | Validation Rule | Should Have |
| BRL-042 | A customer profile must support association with multiple enquiries over time. | Data Rule | Must Have |
| BRL-043 | A customer profile must not be deleted merely because an associated enquiry or opportunity is closed. | Data Rule | Must Have |
| BRL-044 | Customer communication preferences and applicable consent information must be recorded where required. | Data Rule | Must Have |
| BRL-045 | Customer information must only be accessible to users with appropriate permissions. | Authorization Rule | Must Have |
| BRL-046 | Updates to material customer information must preserve relevant change history. | Data Rule | Must Have |
| BRL-047 | Customer profile status must be maintained independently of the status of an individual enquiry, lead or opportunity. | Workflow Rule | Must Have |

---

# 9. Enquiry Management Rules

These rules govern incoming customer requests and their lifecycle.

| Rule ID | Business Rule | Classification | Priority |
|---|---|---|---|
| BRL-048 | Each enquiry must have a unique system-generated enquiry identifier. | Data Rule | Must Have |
| BRL-049 | Each enquiry must be associated with an existing customer profile or an approved customer-creation process. | Validation Rule | Must Have |
| BRL-050 | Each enquiry must capture its available source and channel information separately where both are known. | Data Rule | Should Have |
| BRL-051 | Each enquiry must be classified according to its business purpose, such as buying or renting. | Validation Rule | Must Have |
| BRL-052 | Enquiry classification must distinguish the requested transaction type from the customer's general profile. | Data Rule | Must Have |
| BRL-053 | Enquiry priority must be based on approved business criteria rather than being treated as a probability of transaction conversion. | Decision Rule | Must Have |
| BRL-054 | An enquiry must have a defined lifecycle status. | Workflow Rule | Must Have |
| BRL-055 | An enquiry must have an identifiable responsible owner or an explicitly recorded unassigned state. | Assignment Rule | Must Have |
| BRL-056 | Enquiry reassignment must preserve the previous assignment history. | Data Rule | Must Have |
| BRL-057 | An enquiry must not be converted into a qualified lead unless the approved qualification conditions are satisfied. | Decision Rule | Must Have |
| BRL-058 | Enquiry conversion must preserve the original enquiry reference and history. | Data Rule | Must Have |
| BRL-059 | Closing an enquiry must require an appropriate closure outcome or reason. | Validation Rule | Must Have |
| BRL-060 | An enquiry must not be deleted merely because it has been converted into a lead. | Data Rule | Must Have |
| BRL-061 | Duplicate enquiries must be reviewed and appropriately linked or handled without losing their original history. | Data Rule | Should Have |

---

# 10. Lead and Opportunity Management Rules

These rules govern qualification, lead ownership and potential property transactions.

| Rule ID | Business Rule | Classification | Priority |
|---|---|---|---|
| BRL-062 | A lead must represent a qualified prospective customer or business engagement rather than merely an unqualified incoming request. | Decision Rule | Must Have |
| BRL-063 | Lead creation must be supported by an eligible source, such as a qualified enquiry or an authorized direct-entry process. | Validation Rule | Must Have |
| BRL-064 | A lead must retain a traceable relationship to its originating enquiry where applicable. | Data Rule | Must Have |
| BRL-065 | Each lead must have an identifiable responsible owner or an explicitly recorded unassigned state. | Assignment Rule | Must Have |
| BRL-066 | Lead reassignment must preserve assignment history. | Data Rule | Must Have |
| BRL-067 | A lead must have an identifiable lifecycle status. | Workflow Rule | Must Have |
| BRL-068 | Lead disqualification must require a recorded reason. | Validation Rule | Must Have |
| BRL-069 | An opportunity must represent a specific potential business transaction, such as a property purchase or rental. | Data Rule | Must Have |
| BRL-070 | An opportunity must be associated with an identifiable customer and relevant business requirement. | Validation Rule | Must Have |
| BRL-071 | An opportunity may be associated with a property when a specific property has been identified. | Data Rule | Must Have |
| BRL-072 | A customer or lead may have multiple opportunities where separate potential transactions exist. | Data Rule | Must Have |
| BRL-073 | Opportunity progression must follow approved lifecycle conditions. | Workflow Rule | Must Have |
| BRL-074 | An opportunity must not be marked successful solely because a property has been shortlisted or a site visit has been completed. | Control Rule | Must Have |
| BRL-075 | Closing a lost opportunity must require an appropriate loss reason. | Validation Rule | Must Have |
| BRL-076 | Reopening a closed opportunity must follow an authorized process and preserve the previous closure history. | Workflow Rule | Should Have |
| BRL-077 | Opportunity closure must not automatically delete or deactivate the associated customer profile. | Data Rule | Must Have |

---

# 11. Agent Assignment and Coordination Rules

These rules govern agent responsibility and workload coordination.

| Rule ID | Business Rule | Classification | Priority |
|---|---|---|---|
| BRL-078 | Only active and eligible agents may receive new business assignments. | Validation Rule | Must Have |
| BRL-079 | Each assigned enquiry, lead or opportunity must have an identifiable responsible agent where assignment is required. | Assignment Rule | Must Have |
| BRL-080 | Assignment decisions should consider applicable agent eligibility, availability and workload information. | Decision Rule | Should Have |
| BRL-081 | Agent reassignment must be performed by an authorized user or approved assignment process. | Authorization Rule | Must Have |
| BRL-082 | Agent reassignment must preserve the previous and new assignment details. | Data Rule | Must Have |
| BRL-083 | Assignment changes must not automatically erase previously recorded activities or follow-up history. | Data Rule | Must Have |
| BRL-084 | An agent must not be able to modify another user's restricted assignments without appropriate authorization. | Authorization Rule | Must Have |
| BRL-085 | Management must be able to identify unassigned business records requiring attention. | Control Rule | Should Have |
| BRL-086 | Assignment responsibility and activity responsibility must be recorded distinctly where they differ. | Data Rule | Must Have |

---

# 12. Follow-up Management Rules

These rules govern scheduled activities, reminders and follow-up outcomes.

| Rule ID | Business Rule | Classification | Priority |
|---|---|---|---|
| BRL-087 | Each follow-up activity must have a unique system-generated identifier. | Data Rule | Must Have |
| BRL-088 | Each follow-up activity must be associated with an applicable business record or customer interaction. | Validation Rule | Must Have |
| BRL-089 | Each follow-up activity must have an identifiable responsible user. | Assignment Rule | Must Have |
| BRL-090 | A scheduled follow-up must have a planned date and time. | Validation Rule | Must Have |
| BRL-091 | Follow-up activities must maintain a defined status. | Workflow Rule | Must Have |
| BRL-092 | Completing a follow-up activity must require an appropriate outcome where applicable. | Validation Rule | Must Have |
| BRL-093 | A failed contact attempt may be recorded as a completed activity with an appropriate outcome. | Workflow Rule | Must Have |
| BRL-094 | Rescheduling a follow-up must preserve its previous planned date and time. | Data Rule | Must Have |
| BRL-095 | Cancelling a follow-up activity must not automatically cancel the associated lead or opportunity. | Control Rule | Must Have |
| BRL-096 | Overdue activities must remain identifiable until completed, cancelled or otherwise resolved through an authorized action. | Control Rule | Must Have |
| BRL-097 | Follow-up responsibility must remain distinguishable from overall lead or opportunity ownership. | Data Rule | Must Have |
| BRL-098 | A follow-up activity must not be treated as proof that the associated business opportunity has progressed. | Control Rule | Must Have |

---

# 13. Property Search and Matching Rules

These rules govern matching customer requirements with available property inventory.

| Rule ID | Business Rule | Classification | Priority |
|---|---|---|---|
| BRL-099 | Property matching must use recorded customer requirements and preferences. | Decision Rule | Must Have |
| BRL-100 | Mandatory customer requirements must be distinguished from preferred criteria. | Data Rule | Must Have |
| BRL-101 | A property that fails a mandatory matching criterion must not be presented as a full match. | Decision Rule | Must Have |
| BRL-102 | Preferred criteria may be used to compare or rank otherwise eligible properties. | Decision Rule | Should Have |
| BRL-103 | Only properties with an eligible business availability status may be considered for current recommendations. | Control Rule | Must Have |
| BRL-104 | Property availability must be rechecked before a recommendation is shared with a customer. | Validation Rule | Must Have |
| BRL-105 | Matching results must be distinguishable from confirmed property availability or transaction suitability. | Control Rule | Must Have |
| BRL-106 | Matching criteria and relevant results must be explainable to authorized users. | Governance Rule | Should Have |
| BRL-107 | A shortlisted property must remain linked to the relevant customer requirement or opportunity. | Data Rule | Must Have |
| BRL-108 | Sharing a property recommendation must not imply that the property is reserved for the customer. | Control Rule | Must Have |
| BRL-109 | Advanced AI-based recommendations are not required for the initial release. | Scope Rule | Must Have |

---

# 14. Site Visit Management Rules

These rules govern property visit scheduling, confirmation and outcome recording.

| Rule ID | Business Rule | Classification | Priority |
|---|---|---|---|
| BRL-110 | Each site visit must have a unique system-generated identifier. | Data Rule | Must Have |
| BRL-111 | A site visit must be associated with a customer and relevant property. | Validation Rule | Must Have |
| BRL-112 | A site visit must have a planned date and time before it can be treated as scheduled. | Validation Rule | Must Have |
| BRL-113 | Site visit coordination must consider the availability of relevant participants and property access arrangements. | Decision Rule | Must Have |
| BRL-114 | A site visit must have a defined scheduling and confirmation status. | Workflow Rule | Must Have |
| BRL-115 | A visit must not be treated as confirmed until the applicable confirmation conditions are satisfied. | Validation Rule | Must Have |
| BRL-116 | Rescheduling a site visit must preserve its previous schedule information. | Data Rule | Must Have |
| BRL-117 | Cancelling a site visit must require an appropriate cancellation reason where applicable. | Validation Rule | Must Have |
| BRL-118 | A completed site visit must have an outcome recorded. | Validation Rule | Must Have |
| BRL-119 | A site visit outcome must not automatically determine the outcome of the associated lead or opportunity. | Control Rule | Must Have |
| BRL-120 | Site visit history must remain available after cancellation or completion. | Data Rule | Must Have |
| BRL-121 | Recording a site visit must not certify the property's physical condition or legal status. | Control Rule | Must Have |

---

# 15. Negotiation Management Rules

These rules govern offers, counteroffers and commercial negotiation tracking.

| Rule ID | Business Rule | Classification | Priority |
|---|---|---|---|
| BRL-122 | Each negotiation record must have a unique system-generated identifier. | Data Rule | Must Have |
| BRL-123 | A negotiation must be associated with a relevant customer, property and opportunity where applicable. | Validation Rule | Must Have |
| BRL-124 | Negotiation terms must distinguish sale-related terms from rental-related terms. | Data Rule | Must Have |
| BRL-125 | Each recorded offer or counteroffer must retain its own identifiable version or sequence. | Data Rule | Must Have |
| BRL-126 | A revised offer must not overwrite the previous offer history. | Data Rule | Must Have |
| BRL-127 | Internal approval and external party acceptance must be recorded as separate decision events. | Workflow Rule | Must Have |
| BRL-128 | Only authorized users may approve commercial terms within their assigned authority. | Authorization Rule | Must Have |
| BRL-129 | An accepted commercial proposal must not automatically be treated as a legally executed agreement. | Control Rule | Must Have |
| BRL-130 | Negotiation closure must require an appropriate outcome and reason where applicable. | Validation Rule | Must Have |
| BRL-131 | Negotiation communication and decision history must remain traceable. | Data Rule | Must Have |
| BRL-132 | A successful negotiation must be handed over to transaction management through an identifiable relationship. | Workflow Rule | Must Have |
| BRL-133 | A negotiation must not be considered a completed transaction solely because commercial terms have been accepted in principle. | Control Rule | Must Have |

---

# 16. Transaction Management Rules

These rules govern transaction coordination and progress tracking.

| Rule ID | Business Rule | Classification | Priority |
|---|---|---|---|
| BRL-134 | Each transaction record must have a unique system-generated identifier. | Data Rule | Must Have |
| BRL-135 | A transaction must be associated with a relevant opportunity and negotiation reference where applicable. | Validation Rule | Must Have |
| BRL-136 | Transaction type must distinguish property sale from property rental. | Data Rule | Must Have |
| BRL-137 | A transaction must follow an approved lifecycle status. | Workflow Rule | Must Have |
| BRL-138 | Transaction milestones must be recorded independently of the overall transaction status. | Data Rule | Must Have |
| BRL-139 | Pending external activities and dependencies must remain identifiable. | Control Rule | Must Have |
| BRL-140 | External professional responsibilities must remain with the appropriate authorized parties. | Governance Rule | Must Have |
| BRL-141 | Transaction closure must require an appropriate outcome and supporting status information. | Validation Rule | Must Have |
| BRL-142 | A transaction must not be marked completed solely because negotiation has concluded. | Control Rule | Must Have |
| BRL-143 | Transaction changes and milestone updates must preserve relevant historical information. | Data Rule | Must Have |
| BRL-144 | Transaction reporting must distinguish actual recorded outcomes from estimates and forecasts. | Reporting Rule | Must Have |
| BRL-145 | PropConnect must not represent itself as performing legal title verification, statutory certification, payment processing or legal agreement execution. | Control Rule | Must Have |
| BRL-146 | The platform must not automatically imply transaction completion when an external milestone is recorded as completed without satisfying the approved transaction closure conditions. | Workflow Rule | Must Have |

---

# 17. Management Reporting Rules

These rules govern business reporting, KPI calculations and management visibility.

| Rule ID | Business Rule | Classification | Priority |
|---|---|---|---|
| BRL-147 | Reports must use defined business data sources and approved calculation logic. | Reporting Rule | Must Have |
| BRL-148 | Each KPI must have a documented definition, calculation method and applicable reporting period. | Reporting Rule | Must Have |
| BRL-149 | Reports must distinguish actual recorded results from estimates and forecasts. | Reporting Rule | Must Have |
| BRL-150 | Report visibility must follow applicable user and record-level access permissions. | Authorization Rule | Must Have |
| BRL-151 | Reports must not treat missing or incomplete information as a confirmed positive business outcome. | Reporting Rule | Must Have |
| BRL-152 | Management reports must identify the reporting period and relevant data context. | Reporting Rule | Must Have |
| BRL-153 | KPI targets must be based on approved business expectations rather than arbitrary values. | Governance Rule | Must Have |
| BRL-154 | Historical reporting must use consistent KPI definitions or identify changes in calculation logic. | Reporting Rule | Must Have |
| BRL-155 | Report generation and export must be restricted according to user permissions. | Authorization Rule | Must Have |
| BRL-156 | Management reporting must preserve the distinction between operational activity and business outcome. | Reporting Rule | Must Have |

---

# 18. Cross-Process Data Governance Rules

These rules apply across multiple process groups.

| Rule ID | Business Rule | Classification | Priority |
|---|---|---|---|
| BRL-157 | Each major business record type must have a unique identifier. | Data Rule | Must Have |
| BRL-158 | Related business records must maintain valid and traceable relationships. | Data Rule | Must Have |
| BRL-159 | Material business information changes must preserve applicable history. | Data Rule | Must Have |
| BRL-160 | Business record status changes must follow defined transition conditions. | Workflow Rule | Must Have |
| BRL-161 | Mandatory fields must be determined by the relevant business process and record type. | Validation Rule | Must Have |
| BRL-162 | Business records must not be permanently deleted without an authorized and controlled process. | Control Rule | Must Have |
| BRL-163 | Business information must be accessible only to authorized users. | Authorization Rule | Must Have |
| BRL-164 | The same business concept must use consistent terminology and definitions across relevant modules. | Governance Rule | Must Have |
| BRL-165 | Changes to approved business rules must follow requirements change control. | Governance Rule | Must Have |
| BRL-166 | Business rule changes must be assessed for their impact on related processes, requirements and test cases. | Governance Rule | Must Have |

---

# 19. Business Rule Summary

## 19.1 Rules by Process Group

| Process Group | Rule Range | Count |
|---|---|---:|
| User and Access Administration | BRL-001 to BRL-012 | 12 |
| Property Acquisition and Management | BRL-013 to BRL-026 | 14 |
| Property Owner and Seller Management | BRL-027 to BRL-036 | 10 |
| Customer Management | BRL-037 to BRL-047 | 11 |
| Enquiry Management | BRL-048 to BRL-061 | 14 |
| Lead and Opportunity Management | BRL-062 to BRL-077 | 16 |
| Agent Assignment and Coordination | BRL-078 to BRL-086 | 9 |
| Follow-up Management | BRL-087 to BRL-098 | 12 |
| Property Search and Matching | BRL-099 to BRL-109 | 11 |
| Site Visit Management | BRL-110 to BRL-121 | 12 |
| Negotiation Management | BRL-122 to BRL-133 | 12 |
| Transaction Management | BRL-134 to BRL-146 | 13 |
| Management Reporting | BRL-147 to BRL-156 | 10 |
| Cross-Process Data Governance | BRL-157 to BRL-166 | 10 |
| **Total** | **BRL-001 to BRL-166** | **166** |

## 19.2 Rules by Priority

| Priority | Count |
|---|---:|
| Must Have | 158 |
| Should Have | 8 |
| Could Have | 0 |
| **Total** | **166** |

These are initial proposed priorities and require validation.

---

# 20. Critical Business Decision Points

The following decisions require explicit business validation before finalizing the relevant rules.

| Decision ID | Business Decision | Related Rules | Validation Required |
|---|---|---|---|
| BD-001 | Minimum mandatory property information | BRL-014 | Confirm property data requirements. |
| BD-002 | Property readiness criteria | BRL-017, BRL-018 | Confirm conditions for active business use. |
| BD-003 | Duplicate property identification criteria | BRL-021 | Define matching attributes and review process. |
| BD-004 | Owner and representative authorization information | BRL-032 | Confirm required evidence and recording approach. |
| BD-005 | Customer duplicate identification criteria | BRL-041 | Confirm matching and review rules. |
| BD-006 | Enquiry priority classification | BRL-053 | Confirm business priority criteria. |
| BD-007 | Enquiry qualification conditions | BRL-057 | Define lead qualification criteria. |
| BD-008 | Lead and opportunity lifecycle stages | BRL-067, BRL-073 | Confirm stage definitions and exit conditions. |
| BD-009 | Agent assignment criteria | BRL-078 to BRL-086 | Confirm workload, eligibility and reassignment policy. |
| BD-010 | Follow-up escalation conditions | BRL-096 | Confirm overdue handling and escalation expectations. |
| BD-011 | Property matching criteria | BRL-099 to BRL-106 | Confirm mandatory and preferred criteria. |
| BD-012 | Site visit confirmation conditions | BRL-113 to BRL-115 | Confirm participant and access confirmation expectations. |
| BD-013 | Negotiation approval authority | BRL-127, BRL-128 | Define approval limits and authorized roles. |
| BD-014 | Transaction completion criteria | BRL-141, BRL-146 | Confirm business evidence required for closure. |
| BD-015 | KPI definitions and targets | BRL-147 to BRL-156 | Confirm calculation logic, reporting periods and targets. |
| BD-016 | Data retention and deletion policy | BRL-162 | Confirm applicable retention and disposal requirements. |

---

# 21. Business Rule Governance

## 21.1 Rule Ownership

| Responsibility | Proposed Role |
|---|---|
| Business rule ownership | Business Owner / Sponsor |
| Business rule analysis | Business Analyst |
| Operational interpretation | Relevant Process Owner |
| Technical implementation | Development Lead |
| Rule verification | QA Lead |
| Access-related rule administration | System Administrator |

Final role ownership requires confirmation.

## 21.2 Business Rule Change Management

A proposed rule change should include:

1. Rule identifier.
2. Description of the proposed change.
3. Business reason.
4. Originating stakeholder or source.
5. Impact on business processes.
6. Impact on functional requirements.
7. Impact on data structures and validation.
8. Impact on user roles and permissions.
9. Impact on test cases.
10. Approval and effective date.

## 21.3 Rule Conflict Resolution

Where two rules appear to conflict:

- Identify the affected business processes.
- Establish the business objective behind each rule.
- Assess operational and regulatory implications.
- Refer the conflict to the appropriate business decision-maker.
- Record the final decision.
- Update affected rules and traceability references.

No conflicting rule should be silently overridden.

---

# 22. Assumptions

| ID | Assumption | Validation Required |
|---|---|---|
| ASM-BRL-001 | The platform will initially support residential property sales and rentals. | Confirm business scope. |
| ASM-BRL-002 | Internal users will manage business records. | Confirm user model. |
| ASM-BRL-003 | Property owners, buyers and tenants will not have direct self-service accounts in the initial release. | Confirm access scope. |
| ASM-BRL-004 | Business records require unique identifiers and controlled relationships. | Confirm data model. |
| ASM-BRL-005 | The platform will maintain separate customer, owner, property, enquiry, lead and opportunity concepts. | Validate entity definitions. |
| ASM-BRL-006 | Agent assignment and follow-up accountability are required business capabilities. | Confirm operating model. |
| ASM-BRL-007 | Negotiation and transaction tracking will be managed within the consultancy's coordination responsibilities. | Confirm process boundary. |
| ASM-BRL-008 | Business rules will be configurable where appropriate and approved. | Confirm configuration approach. |

---

# 23. Constraints

| ID | Constraint | Impact |
|---|---|---|
| CON-BRL-001 | Final stakeholder-approved operating policies are not yet available. | Rules remain proposed. |
| CON-BRL-002 | Exact property data requirements are not confirmed. | Property validation rules may change. |
| CON-BRL-003 | Lead qualification criteria are not finalized. | Enquiry-to-lead conversion rules require validation. |
| CON-BRL-004 | Agent assignment policy is not confirmed. | Assignment logic cannot be baselined. |
| CON-BRL-005 | Commercial approval authority is not established. | Negotiation approval rules require business decisions. |
| CON-BRL-006 | Transaction closure evidence is not defined. | Closure conditions remain provisional. |
| CON-BRL-007 | Retention and deletion policy is not approved. | Data disposal rules require further review. |
| CON-BRL-008 | Final role-permission matrix is pending validation. | Authorization rules require confirmation. |

---

# 24. Dependencies

| ID | Dependency | Related Rules |
|---|---|---|
| DEP-BRL-001 | Approved stakeholder and role definitions | BRL-001 to BRL-012 |
| DEP-BRL-002 | Property data model | BRL-013 to BRL-026 |
| DEP-BRL-003 | Owner and property relationship model | BRL-027 to BRL-036 |
| DEP-BRL-004 | Customer identity and profile model | BRL-037 to BRL-047 |
| DEP-BRL-005 | Enquiry lifecycle and qualification policy | BRL-048 to BRL-061 |
| DEP-BRL-006 | Lead and opportunity lifecycle definitions | BRL-062 to BRL-077 |
| DEP-BRL-007 | Agent assignment policy | BRL-078 to BRL-086 |
| DEP-BRL-008 | Follow-up and escalation policy | BRL-087 to BRL-098 |
| DEP-BRL-009 | Property matching criteria | BRL-099 to BRL-109 |
| DEP-BRL-010 | Site visit coordination policy | BRL-110 to BRL-121 |
| DEP-BRL-011 | Negotiation approval policy | BRL-122 to BRL-133 |
| DEP-BRL-012 | Transaction closure policy | BRL-134 to BRL-146 |
| DEP-BRL-013 | KPI catalogue and reporting definitions | BRL-147 to BRL-156 |
| DEP-BRL-014 | Data governance and retention policy | BRL-157 to BRL-166 |

---

# 25. Risks

| ID | Risk | Potential Impact | Mitigation |
|---|---|---|---|
| RSK-BRL-001 | Business rules may be interpreted differently by different users. | Inconsistent operations and system behaviour. | Define rules clearly and validate with process owners. |
| RSK-BRL-002 | Qualification criteria may be incomplete. | Inconsistent lead conversion. | Agree explicit qualification conditions. |
| RSK-BRL-003 | Assignment rules may not reflect actual workload practices. | Uneven workload and delayed response. | Validate assignment policy before implementation. |
| RSK-BRL-004 | Property availability may not be updated promptly. | Incorrect recommendations and customer dissatisfaction. | Establish availability update responsibility and controls. |
| RSK-BRL-005 | Negotiation and transaction boundaries may be misunderstood. | Incorrect assumptions about legal or financial responsibilities. | Maintain explicit consultancy responsibility boundaries. |
| RSK-BRL-006 | Rule changes may affect multiple process groups. | Inconsistent requirements and implementation. | Use impact analysis and traceability. |
| RSK-BRL-007 | Reporting rules may use inconsistent definitions. | Misleading management information. | Maintain governed KPI definitions. |
| RSK-BRL-008 | Access rules may not adequately protect business information. | Unauthorized access or disclosure. | Validate role and record-level access controls. |

---

# 26. Traceability

## 26.1 Business Rule to Process Mapping

| Process Group | Related Process Analysis | Rule Range |
|---|---|---|
| PG-013 User and Access Administration | PC-PA-027, PC-PA-042 | BRL-001 to BRL-012 |
| PG-001 Property Acquisition and Management | PC-PA-015, PC-PA-030 | BRL-013 to BRL-026 |
| PG-002 Property Owner and Seller Management | PC-PA-013, PC-PA-031 | BRL-027 to BRL-036 |
| PG-003 Customer Management | PC-PA-009, PC-PA-032 | BRL-037 to BRL-047 |
| PG-004 Enquiry Management | PC-PA-003, PC-PA-033 | BRL-048 to BRL-061 |
| PG-005 Lead and Opportunity Management | PC-PA-005, PC-PA-034 | BRL-062 to BRL-077 |
| PG-006 Agent Assignment and Coordination | PC-PA-011, PC-PA-035 | BRL-078 to BRL-086 |
| PG-007 Follow-up Management | PC-PA-007, PC-PA-036 | BRL-087 to BRL-098 |
| PG-008 Property Search and Matching | PC-PA-017, PC-PA-037 | BRL-099 to BRL-109 |
| PG-009 Site Visit Management | PC-PA-019, PC-PA-038 | BRL-110 to BRL-121 |
| PG-010 Negotiation Management | PC-PA-021, PC-PA-039 | BRL-122 to BRL-133 |
| PG-011 Transaction Management | PC-PA-023, PC-PA-040 | BRL-134 to BRL-146 |
| PG-012 Management Reporting | PC-PA-025, PC-PA-041 | BRL-147 to BRL-156 |
| Cross-Process Governance | PC-PA-071, PC-PA-072 | BRL-157 to BRL-166 |

## 26.2 Relationship to Other Requirements Documents

| Document | Relationship |
|---|---|
| PC-RA-001 – Requirements Derivation and Traceability Framework | Establishes rule identification and traceability standards. |
| PC-RA-002 – Business Requirements Document | Defines the business outcomes supported by these rules. |
| PC-RA-003 – Functional Requirements Document | Defines system capabilities that implement the rules. |
| PC-RA-004 – Non-Functional Requirements Specification | Defines quality and control expectations that apply across rule implementation. |
| PC-RA-005 – Business Rules Catalogue | Defines the business logic and constraints to be governed. |

---

# 27. Review and Approval

## 27.1 Review Checklist

| Review Item | Status |
|---|---|
| Rule identification convention established | Completed |
| Business rule categories established | Completed |
| User and access rules documented | Completed |
| Property and owner rules documented | Completed |
| Customer and enquiry rules documented | Completed |
| Lead and opportunity rules documented | Completed |
| Agent and follow-up rules documented | Completed |
| Matching and site visit rules documented | Completed |
| Negotiation and transaction rules documented | Completed |
| Reporting and data governance rules documented | Completed |
| Cross-process traceability documented | Completed |
| Business rule validation | Pending |
| Technical implementation review | Pending |
| Formal approval | Pending |

## 27.2 Approval Record

| Role | Name | Decision | Date |
|---|---|---|---|
| Business Owner / Sponsor | To be confirmed | Pending | Pending |
| Business Analyst | Rushikesh Gaikwad | Prepared | 15 January 2027 |
| Process Owners | To be confirmed | Pending | Pending |
| Development Lead | To be confirmed | Pending | Pending |
| QA Lead | To be confirmed | Pending | Pending |

---

# 28. Conclusion

This Business Rules Catalogue establishes 166 proposed business rules across the major operational and governance areas of PropConnect.

The rules provide a common reference for process governance, requirements refinement, system validation and quality assurance.

They also establish important business distinctions, including:

- Customer, owner and property records.
- Enquiries, leads and opportunities.
- Business assignment and follow-up responsibility.
- Property matching and confirmed availability.
- Internal negotiation approval and external acceptance.
- Commercial agreement and legal execution.
- Transaction coordination and actual transaction completion.

The catalogue will be refined as business policies are validated and detailed requirements are elaborated.

**Document Status: Draft – For Analysis and Validation**

**End of Document**


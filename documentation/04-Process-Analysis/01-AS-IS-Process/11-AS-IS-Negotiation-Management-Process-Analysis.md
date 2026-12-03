# AS-IS Negotiation Management Process Analysis

## 1. Document Control

| Attribute | Details |
|---|---|
| Document ID | PC-PA-021 |
| Document Name | AS-IS Negotiation Management Process Analysis |
| Project Name | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Business Location | Kharadi, Pune, Maharashtra, India |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Document Status | Draft – For Analysis and Validation |
| Document Classification | Business Analysis – Process Analysis |
| Process Group | PG-010 – Negotiation Management |
| Related Process IDs | PR-037, PR-038, PR-039, PR-040 |
| Related Documents | PC-PA-001, PC-PA-002, PC-PA-017, PC-PA-019 |
| Created Date | 01 December 2026 |
| Approval Status | Pending |

### 1.1 Version History

| Version | Date | Author | Description |
|---|---|---|---|
| 1.0 | 01 December 2026 | Rushikesh Gaikwad | Initial AS-IS process analysis document |

---

## 2. Purpose of the Document

The purpose of this document is to establish a detailed analysis of the proposed AS-IS Negotiation Management process within the simulated Vaishnavi Realty business scenario.

Negotiation Management represents a critical stage in the residential real estate consultancy lifecycle. It involves coordinating commercial discussions between buyers or tenants and property owners or sellers, managing offers and counter-offers, communicating decisions and recording negotiation outcomes.

The analysis aims to:

- Understand the proposed end-to-end negotiation lifecycle.
- Identify process participants and their responsibilities.
- Define process triggers, inputs, outputs and boundaries.
- Analyse offer submission, counter-offer and decision-making activities.
- Identify business rules and decision gateways.
- Establish potential information and data requirements.
- Identify exceptions, process risks and control requirements.
- Identify potential inefficiencies and improvement opportunities.
- Establish a foundation for To-Be process design and gap analysis.

**Case study qualification:** PropConnect is a simulated BA portfolio project. The process described in this document is a hypothetical reference model and must not be interpreted as a verified description of Vaishnavi Realty's actual operations. No actual stakeholder interviews, operational observations or client approvals are claimed.

---

## 3. Business Context

Negotiation Management begins when a customer demonstrates sufficient interest in a property and indicates an intention to discuss commercial terms.

In a residential real estate consultancy context, negotiation may involve:

- Property sale price.
- Rental amount.
- Security deposit.
- Payment-related expectations.
- Possession or availability date.
- Included fixtures, fittings or furnishings.
- Other mutually agreed commercial conditions.
- Negotiation timelines and validity of offers.

The real estate agent generally acts as an intermediary between the customer and property owner or seller.

The negotiation process may involve several communication cycles before both parties reach agreement or discontinue discussions.

For the purpose of this case study, the negotiation process is considered a business activity supported by customer, property, agent and negotiation records.

### 3.1 Business Importance

Effective negotiation management may help the consultancy:

1. Maintain visibility of active negotiations.
2. Reduce communication gaps between involved parties.
3. Track offers and counter-offers.
4. Maintain a history of commercial discussions.
5. Identify pending decisions and delayed negotiations.
6. Support management oversight.
7. Improve the transition from successful negotiation to transaction processing.
8. Capture reasons for unsuccessful negotiations.

### 3.2 Relationship with Other Processes

| Related Process | Relationship |
|---|---|
| Customer Management | Provides customer identity and contact information |
| Property Management | Provides property details and availability information |
| Lead and Opportunity Management | Identifies qualified opportunities |
| Property Search and Matching | Identifies suitable properties |
| Site Visit Management | Captures customer interest following property visits |
| Follow-up Management | Supports ongoing negotiation communication |
| Agent Assignment and Coordination | Establishes responsible agent |
| Transaction Management | Receives successfully negotiated opportunities |

---

## 4. Process Identification

### 4.1 Process Group Details

| Attribute | Description |
|---|---|
| Process Group ID | PG-010 |
| Process Group Name | Negotiation Management |
| Process Group Purpose | Manage commercial discussions between customers and property owners/sellers |
| Primary Business Outcome | Negotiation agreement or documented unsuccessful outcome |
| Process Owner | Proposed: Sales Manager |
| Primary Operational Role | Real Estate Agent |
| Supporting Roles | Operations Coordinator, Customer, Property Owner/Seller |
| Process Priority | High |
| Analysis Priority | High |

### 4.2 Processes Included in the Analysis

| Process ID | Process Name | Description |
|---|---|---|
| PR-037 | Negotiation Initiation and Opportunity Assessment | Initiates negotiation after customer interest and evaluates the opportunity |
| PR-038 | Offer and Counter-Offer Management | Captures, communicates and tracks offers and counter-offers |
| PR-039 | Negotiation Coordination and Decision Management | Coordinates discussions, pending decisions, approvals and negotiation progress |
| PR-040 | Negotiation Outcome and Closure Management | Records successful or unsuccessful outcomes and initiates appropriate handoffs |

### 4.3 Process Classification

| Classification | Details |
|---|---|
| Process Type | Core Business Process |
| Process Nature | Customer-facing and coordination-oriented |
| Trigger Type | Customer interest / negotiation request |
| Frequency | Dependent on business opportunities |
| Complexity | Medium to High |
| Primary Records | Customer, Property, Opportunity and Negotiation |
| Key Output | Agreed commercial terms or documented negotiation closure |

---

## 5. Process Scope and Boundaries

### 5.1 In-Scope Activities

- Identification of a negotiation opportunity.
- Verification of customer and property details.
- Confirmation of negotiation intent.
- Identification of initial commercial expectations.
- Initiation of negotiation record.
- Collection of buyer or tenant offer.
- Communication of offer to property owner or seller.
- Collection of owner/seller response.
- Management of counter-offers.
- Coordination of negotiation discussions.
- Escalation of decisions where required.
- Recording of agreed commercial terms.
- Recording of unsuccessful negotiation outcomes.
- Negotiation closure.
- Handoff of successful negotiation to Transaction Management.

### 5.2 Out-of-Scope Activities

- Legal drafting of sale agreements.
- Legal verification of ownership.
- Registration of property transactions.
- Mortgage and loan processing.
- Financial accounting and settlement.
- Actual transfer of ownership.
- Rent collection and recurring payment processing.
- Electronic signature services.
- Legal dispute resolution.

These activities may be considered in other business processes or future project phases.

### 5.3 Process Trigger

The process may begin when:

- A buyer expresses interest in purchasing a property and requests commercial discussion.
- A tenant expresses interest in renting a property and initiates rental negotiation.
- A property owner or seller proposes commercial terms for an interested customer.
- A real estate agent identifies that both parties are ready to discuss commercial terms.

### 5.4 Process End Conditions

The negotiation process may conclude when:

1. Both parties reach an agreement on the relevant commercial terms.
2. The customer rejects the proposed terms.
3. The property owner or seller rejects the customer's offer.
4. The parties fail to reach agreement after multiple negotiation cycles.
5. The customer withdraws interest.
6. The property becomes unavailable.
7. The negotiation is discontinued due to a business decision.
8. The negotiation is placed on hold pending further discussion.

A successful negotiation should result in a documented handoff to Transaction Management.

---

## 6. Process Participants and Stakeholder Responsibilities

| Stakeholder ID | Participant | Role in Negotiation Management |
|---|---|---|
| STK-001 | Business Owner / Sponsor | Provides strategic oversight and business direction |
| STK-002 | Sales Manager | Oversees negotiation activities and supports escalation |
| STK-003 | Real Estate Agent | Coordinates negotiation and communicates between parties |
| STK-004 | Operations Coordinator | Supports documentation and record maintenance |
| STK-010 | Property Owner / Seller | Provides commercial expectations and responds to offers |
| STK-011 | Buyer | Submits offers and evaluates seller responses |
| STK-012 | Tenant | Submits rental offers and evaluates owner responses |
| STK-005 | Business Analyst | Analyses and documents the process; not an operational negotiation participant |

### 6.1 Responsibility Details

**Sales Manager**
- Monitors negotiation progress.
- Supports complex or escalated discussions.
- Reviews exceptions requiring management intervention.
- May provide internal commercial guidance within delegated authority.

**Real Estate Agent**
- Initiates negotiation records.
- Communicates offers and counter-offers.
- Coordinates discussions between the parties.
- Records responses and outcomes.
- Maintains customer communication history.
- Initiates successful or unsuccessful closure activities.

**Operations Coordinator**
- Maintains negotiation records where assigned.
- Supports documentation completeness.
- Updates operational statuses.
- Helps maintain relevant records and communication history.

**Property Owner / Seller**
- Provides expected commercial terms.
- Accepts, rejects or modifies customer offers.
- Confirms agreement where applicable.

**Buyer / Tenant**
- Provides an initial offer.
- Reviews counter-offers.
- Accepts, rejects or revises proposed terms.
- Confirms willingness to proceed.

---

## 7. Process Inputs and Outputs

### 7.1 Process Inputs

| Input ID | Input | Source |
|---|---|---|
| NEG-IN-001 | Customer identification details | Customer Management |
| NEG-IN-002 | Property identification and details | Property Management |
| NEG-IN-003 | Qualified opportunity information | Lead and Opportunity Management |
| NEG-IN-004 | Customer interest confirmation | Site Visit Management / Agent |
| NEG-IN-005 | Customer commercial expectations | Buyer / Tenant |
| NEG-IN-006 | Owner or seller expected terms | Property Owner / Seller |
| NEG-IN-007 | Property availability information | Property Management |
| NEG-IN-008 | Assigned agent information | Agent Assignment and Coordination |
| NEG-IN-009 | Previous communication history | Follow-up Management |
| NEG-IN-010 | Supporting commercial information | Relevant business participants |

### 7.2 Process Outputs

| Output ID | Output | Destination |
|---|---|---|
| NEG-OUT-001 | Negotiation record | Negotiation Management |
| NEG-OUT-002 | Initial customer offer | Property Owner / Seller |
| NEG-OUT-003 | Owner/seller response | Buyer / Tenant |
| NEG-OUT-004 | Counter-offer record | Negotiation participants |
| NEG-OUT-005 | Updated negotiation status | Management / Operations |
| NEG-OUT-006 | Agreed commercial terms | Transaction Management |
| NEG-OUT-007 | Unsuccessful negotiation reason | Management Reporting |
| NEG-OUT-008 | Follow-up requirement | Follow-up Management |
| NEG-OUT-009 | Negotiation communication history | Customer / Opportunity Records |
| NEG-OUT-010 | Negotiation closure record | Management Reporting |

---

## 8. Detailed AS-IS Process Workflow

The following workflow represents the proposed negotiation lifecycle.

### Stage 1: Negotiation Opportunity Identification

1. A customer expresses interest in a property.
2. The real estate agent reviews the customer requirement and property details.
3. The agent determines whether the customer is willing to proceed with commercial discussions.
4. The agent reviews the opportunity and confirms that the property is still available.
5. If negotiation is not appropriate, the opportunity may be returned to follow-up or property matching.
6. If negotiation is appropriate, the negotiation initiation activity begins.

**Potential concern:** Negotiation initiation criteria may differ between agents if no standardized procedure exists.

### Stage 2: Negotiation Initiation and Record Creation

1. The agent identifies the relevant customer and property.
2. Existing customer and opportunity details are reviewed.
3. The agent captures the negotiation type: sale or rental.
4. The agent records initial commercial expectations.
5. A negotiation record may be created.
6. The negotiation is linked to the customer, property, opportunity and assigned agent.
7. The initial negotiation status is recorded.
8. The involved parties are informed about the next discussion steps.

**Potential concern:** If negotiation details are maintained through separate communication channels, information may not be consistently available.

### Stage 3: Initial Offer Collection

1. The agent requests the customer's proposed commercial terms.
2. The customer provides the initial offer.
3. The agent reviews whether the offer information is complete.
4. The agent may seek clarification if required.
5. The initial offer is recorded.
6. The agent communicates the offer to the property owner or seller.

**Potential concern:** Offers may be communicated informally without a consistent record of amount, date, validity or conditions.

### Stage 4: Owner/Seller Response

1. The property owner or seller reviews the offer.
2. The owner/seller evaluates the proposed terms.
3. The owner/seller may accept, reject or propose revised terms.
4. The agent collects the response.
5. The response is communicated to the customer.
6. The negotiation status is updated.

Possible outcomes:

- Offer accepted.
- Offer rejected.
- Counter-offer proposed.
- Further clarification required.
- Response pending.

### Stage 5: Counter-Offer Management

1. If the initial offer is not accepted, the owner/seller may submit a counter-offer.
2. The agent records the counter-offer details.
3. The counter-offer is communicated to the customer.
4. The customer reviews the revised terms.
5. The customer may accept, reject or submit another offer.
6. The agent communicates the response to the owner/seller.
7. The negotiation continues until agreement, withdrawal or closure.

**Potential concern:** Multiple negotiation cycles may make it difficult to identify the latest valid offer if historical records are not maintained.

### Stage 6: Negotiation Coordination and Monitoring

1. The agent coordinates communication between the involved parties.
2. The agent tracks pending responses.
3. Follow-up activities may be scheduled.
4. The agent monitors the negotiation timeline.
5. Delayed or complex discussions may be escalated to the Sales Manager.
6. The Sales Manager may provide guidance or intervention.
7. The agent records updated terms and decisions.
8. The negotiation status is maintained.

**Potential concern:** Management visibility may be limited if negotiation status and pending actions are not consistently updated.

### Stage 7: Agreement Assessment

1. The agent reviews the latest offer and counter-offer history.
2. The agent confirms whether both parties agree on the relevant commercial terms.
3. The agent verifies that the final agreed terms are recorded.
4. The agent confirms whether both parties intend to proceed.
5. If agreement is reached, the negotiation is marked successful.
6. If agreement is not reached, discussions may continue or the negotiation may be closed.

### Stage 8: Negotiation Closure

**Successful outcome:**
1. Final commercial terms are recorded.
2. Agreement confirmation is documented.
3. The negotiation status is updated to successful.
4. The transaction handoff is initiated.
5. Relevant negotiation history is retained.

**Unsuccessful outcome:**
1. The reason for failure is identified where possible.
2. The negotiation is updated to unsuccessful or closed.
3. Customer and property opportunity records are updated as appropriate.
4. Follow-up or alternative property search may be initiated.
5. The negotiation history is retained for reporting and future reference.

---

## 9. Proposed Negotiation Status Model

The following status model is proposed for analysis. It is not confirmed as an existing Vaishnavi Realty status framework.

| Status ID | Status | Description |
|---|---|---|
| NEG-STS-001 | Initiated | Negotiation activity has been created |
| NEG-STS-002 | Details Pending | Required commercial details are incomplete |
| NEG-STS-003 | Awaiting Customer Offer | Initial customer offer is pending |
| NEG-STS-004 | Offer Submitted | Customer offer has been recorded and communicated |
| NEG-STS-005 | Awaiting Owner Response | Owner/seller response is pending |
| NEG-STS-006 | Counter-Offer Received | Owner/seller has submitted revised terms |
| NEG-STS-007 | Awaiting Customer Response | Customer response to counter-offer is pending |
| NEG-STS-008 | Under Negotiation | Commercial discussions are ongoing |
| NEG-STS-009 | Management Review | Escalated for management intervention |
| NEG-STS-010 | Agreement Reached | Both parties have indicated agreement |
| NEG-STS-011 | Successful | Negotiation has been completed successfully |
| NEG-STS-012 | Unsuccessful | Negotiation has ended without agreement |
| NEG-STS-013 | On Hold | Negotiation is temporarily suspended |
| NEG-STS-014 | Withdrawn | One party has withdrawn from negotiation |
| NEG-STS-015 | Cancelled | Negotiation has been cancelled |
| NEG-STS-016 | Closed | Negotiation activity has been formally closed |

### 9.1 Proposed Status Transition Rules

- Initiated → Details Pending / Awaiting Customer Offer.
- Awaiting Customer Offer → Offer Submitted.
- Offer Submitted → Awaiting Owner Response.
- Awaiting Owner Response → Counter-Offer Received / Agreement Reached / Unsuccessful.
- Counter-Offer Received → Awaiting Customer Response.
- Awaiting Customer Response → Under Negotiation / Agreement Reached / Unsuccessful.
- Under Negotiation → Management Review / Agreement Reached / On Hold / Withdrawn.
- Management Review → Under Negotiation / Agreement Reached / Unsuccessful.
- Agreement Reached → Successful.
- Successful → Closed.
- Unsuccessful → Closed.
- Withdrawn → Closed.
- Cancelled → Closed.

Actual status transition permissions and conditions require stakeholder validation.

---

## 10. Decision Gateway Register

| Decision ID | Decision Point | Possible Outcomes |
|---|---|---|
| NEG-DEC-001 | Is the customer ready for negotiation? | Yes / No |
| NEG-DEC-002 | Is the property available? | Yes / No |
| NEG-DEC-003 | Are initial commercial terms available? | Yes / No |
| NEG-DEC-004 | Is the offer complete? | Yes / No |
| NEG-DEC-005 | Does the owner/seller accept the offer? | Accept / Reject / Counter-offer |
| NEG-DEC-006 | Does the customer accept the counter-offer? | Accept / Reject / Revise |
| NEG-DEC-007 | Is another negotiation cycle required? | Yes / No |
| NEG-DEC-008 | Is management intervention required? | Yes / No |
| NEG-DEC-009 | Have both parties agreed on the commercial terms? | Yes / No |
| NEG-DEC-010 | Should unsuccessful negotiation be followed by alternative property search? | Yes / No |
| NEG-DEC-011 | Is the negotiation ready for closure? | Yes / No |

---

## 11. Proposed Business Rules

| Rule ID | Business Rule | Rationale |
|---|---|---|
| NEG-BR-001 | Every negotiation must be associated with an identifiable customer | Maintains customer traceability |
| NEG-BR-002 | Every negotiation must be linked to a valid property | Maintains property traceability |
| NEG-BR-003 | Every negotiation must have an assigned responsible agent | Establishes ownership |
| NEG-BR-004 | Negotiation type must identify sale or rental | Supports correct commercial context |
| NEG-BR-005 | Initial offers must be recorded before formal offer tracking | Establishes negotiation history |
| NEG-BR-006 | Offer amount and currency must be captured | Ensures commercial clarity |
| NEG-BR-007 | Each offer or counter-offer must have a recorded submission date | Supports chronological tracking |
| NEG-BR-008 | Previous offers must remain available for historical reference | Maintains auditability |
| NEG-BR-009 | A counter-offer must reference the negotiation to which it belongs | Maintains traceability |
| NEG-BR-010 | The latest valid offer must be distinguishable from previous offers | Prevents confusion |
| NEG-BR-011 | Negotiation status must be updated following significant decisions | Supports monitoring |
| NEG-BR-012 | Successful negotiation must have documented final commercial terms | Supports downstream processing |
| NEG-BR-013 | Unsuccessful negotiation should have a reason recorded where available | Supports reporting |
| NEG-BR-014 | A closed negotiation must not be treated as active without an authorized reopening process | Maintains process integrity |
| NEG-BR-015 | Negotiation records must be accessible according to assigned user permissions | Supports confidentiality |
| NEG-BR-016 | Successful negotiation must be handed off to Transaction Management | Supports process continuity |
| NEG-BR-017 | Negotiation changes should retain relevant history | Supports auditability |
| NEG-BR-018 | Negotiation terms must not be represented as mutually agreed until both parties have confirmed acceptance | Prevents premature closure |

---

## 12. Data and Information Requirements

The following data elements represent proposed information requirements for negotiation management.

| Data ID | Data Element | Description |
|---|---|---|
| NEG-D-001 | Negotiation ID | Unique negotiation reference |
| NEG-D-002 | Customer ID | Associated buyer or tenant |
| NEG-D-003 | Property ID | Associated property |
| NEG-D-004 | Opportunity ID | Associated business opportunity |
| NEG-D-005 | Assigned Agent ID | Responsible agent |
| NEG-D-006 | Negotiation Type | Sale or rental |
| NEG-D-007 | Negotiation Initiation Date | Date negotiation begins |
| NEG-D-008 | Initial Offer Amount | Initial customer offer |
| NEG-D-009 | Expected Sale Price | Customer's or seller's expected sale amount |
| NEG-D-010 | Expected Rental Amount | Proposed rental amount |
| NEG-D-011 | Security Deposit | Proposed rental security deposit |
| NEG-D-012 | Offer Currency | Currency associated with offer |
| NEG-D-013 | Offer Submission Date | Date offer is submitted |
| NEG-D-014 | Offer Validity Date | Offer expiry or validity |
| NEG-D-015 | Offer Status | Current offer state |
| NEG-D-016 | Counter-Offer ID | Unique counter-offer reference |
| NEG-D-017 | Counter-Offer Amount | Revised commercial amount |
| NEG-D-018 | Counter-Offer Date | Date counter-offer is recorded |
| NEG-D-019 | Owner/Seller Response | Response to offer |
| NEG-D-020 | Customer Response | Response to counter-offer |
| NEG-D-021 | Negotiation Status | Current negotiation state |
| NEG-D-022 | Last Communication Date | Date of latest communication |
| NEG-D-023 | Next Follow-up Date | Planned follow-up date |
| NEG-D-024 | Negotiation Notes | Relevant discussion notes |
| NEG-D-025 | Final Agreed Amount | Mutually accepted commercial amount |
| NEG-D-026 | Final Agreed Terms | Other agreed conditions |
| NEG-D-027 | Agreement Confirmation Date | Date agreement is confirmed |
| NEG-D-028 | Negotiation Outcome | Successful / Unsuccessful / Other |
| NEG-D-029 | Unsuccessful Reason | Reason for failure |
| NEG-D-030 | Management Review Required | Indicates escalation |
| NEG-D-031 | Management Decision | Decision recorded by authorized manager |
| NEG-D-032 | Transaction Handoff Reference | Link to downstream transaction |
| NEG-D-033 | Created By | Record creator |
| NEG-D-034 | Created Date and Time | Record creation timestamp |
| NEG-D-035 | Updated By | Last record updater |
| NEG-D-036 | Updated Date and Time | Last update timestamp |

### 12.1 Data Quality Considerations

- Customer and property identifiers should be valid.
- Offer values should be numeric and associated with a currency.
- Offer history should preserve previous submissions.
- Final agreed terms should be distinguishable from proposed terms.
- Negotiation records should retain timestamps.
- Closed negotiation records should preserve historical information.
- Sensitive commercial information should be protected through appropriate access controls.

---

## 13. Exception Scenario Register

| Exception ID | Exception Scenario | Potential Impact | Proposed Handling for Analysis |
|---|---|---|---|
| NEG-EX-001 | Customer is not ready to negotiate | Premature negotiation initiation | Return opportunity to follow-up |
| NEG-EX-002 | Property becomes unavailable | Negotiation cannot proceed | Update property status and assess alternatives |
| NEG-EX-003 | Customer provides incomplete offer details | Delayed processing | Request missing information |
| NEG-EX-004 | Owner/seller does not respond | Negotiation delay | Schedule follow-up |
| NEG-EX-005 | Customer does not respond to counter-offer | Negotiation remains pending | Record pending status and follow-up |
| NEG-EX-006 | Multiple counter-offers are exchanged | Offer history complexity | Maintain chronological offer records |
| NEG-EX-007 | Commercial expectations differ significantly | Negotiation may fail | Record disagreement and evaluate alternatives |
| NEG-EX-008 | Agent becomes unavailable | Communication interruption | Consider reassignment |
| NEG-EX-009 | Offer validity expires | Offer may no longer be actionable | Seek updated confirmation |
| NEG-EX-010 | Property owner withdraws property | Opportunity becomes invalid | Close or discontinue negotiation |
| NEG-EX-011 | Customer withdraws interest | Negotiation cannot continue | Record withdrawal reason |
| NEG-EX-012 | Management intervention is required | Decision delay | Escalate to Sales Manager |
| NEG-EX-013 | Final agreed terms are incomplete | Transaction handoff risk | Obtain clarification before handoff |
| NEG-EX-014 | Conflicting commercial terms are recorded | Incorrect agreement representation | Reconcile the latest confirmed terms |
| NEG-EX-015 | Negotiation record is duplicated | Inconsistent tracking | Review and consolidate records |
| NEG-EX-016 | Negotiation is reopened after closure | Historical and current status conflict | Follow a controlled reopening process |
| NEG-EX-017 | Successful negotiation is not handed off | Downstream processing delay | Identify pending handoff |
| NEG-EX-018 | Unsuccessful reason is not recorded | Limited reporting value | Capture reason where information is available |

---

## 14. Process Controls

| Control ID | Control Description | Control Objective |
|---|---|---|
| NEG-CTRL-001 | Customer and property linkage validation | Ensure correct negotiation association |
| NEG-CTRL-002 | Assigned agent identification | Ensure accountable ownership |
| NEG-CTRL-003 | Offer completeness check | Reduce incomplete commercial records |
| NEG-CTRL-004 | Offer history maintenance | Preserve negotiation sequence |
| NEG-CTRL-005 | Counter-offer linkage | Maintain offer traceability |
| NEG-CTRL-006 | Negotiation status updates | Maintain process visibility |
| NEG-CTRL-007 | Pending response monitoring | Identify delayed decisions |
| NEG-CTRL-008 | Management escalation tracking | Ensure visibility of escalated cases |
| NEG-CTRL-009 | Final terms confirmation | Prevent premature agreement recording |
| NEG-CTRL-010 | Closure reason capture | Support unsuccessful outcome analysis |
| NEG-CTRL-011 | Transaction handoff validation | Ensure successful negotiations are transferred |
| NEG-CTRL-012 | Role-based access control | Protect sensitive commercial information |

---

## 15. Potential Process Observations

The following observations are hypotheses requiring stakeholder validation.

| Observation ID | Potential Observation | Possible Root Cause |
|---|---|---|
| NEG-OBS-001 | Offers may be communicated through multiple channels | Absence of centralized offer tracking |
| NEG-OBS-002 | Previous offer history may be difficult to retrieve | Fragmented information storage |
| NEG-OBS-003 | Counter-offer responses may not be tracked consistently | Lack of standardized status management |
| NEG-OBS-004 | Agents may use different negotiation practices | Absence of standardized procedures |
| NEG-OBS-005 | Pending negotiations may not be visible to management | Limited centralized monitoring |
| NEG-OBS-006 | Final agreed terms may not be captured consistently | Incomplete record maintenance |
| NEG-OBS-007 | Negotiation delays may not have clear ownership | Inadequate follow-up accountability |
| NEG-OBS-008 | Unsuccessful negotiation reasons may not be consistently recorded | Lack of structured closure information |
| NEG-OBS-009 | Successful negotiations may experience delayed handoffs | Manual coordination between processes |
| NEG-OBS-010 | Historical commercial discussions may be difficult to audit | Incomplete communication history |
| NEG-OBS-011 | Multiple active negotiations may be difficult to prioritize | Limited management reporting |
| NEG-OBS-012 | Negotiation outcomes may not be consistently linked to opportunities | Weak information relationships |

---

## 16. Potential Root Cause Analysis

| Root Cause ID | Potential Root Cause Category | Description |
|---|---|---|
| NEG-RCA-001 | Process | No standardized negotiation workflow |
| NEG-RCA-002 | Technology | Absence of centralized negotiation tracking |
| NEG-RCA-003 | Data | Inconsistent offer and counter-offer records |
| NEG-RCA-004 | People | Different communication and documentation practices |
| NEG-RCA-005 | Management | Limited visibility of pending negotiations |
| NEG-RCA-006 | Measurement | Lack of consistent negotiation performance measures |
| NEG-RCA-007 | Process | Unclear ownership of pending negotiation actions |
| NEG-RCA-008 | Data | Incomplete final agreement and closure information |

These root causes are analytical hypotheses, not confirmed findings.

---

## 17. Potential Business Impacts

| Impact ID | Potential Impact | Business Consequence |
|---|---|---|
| NEG-IMP-001 | Delayed offer responses | Longer negotiation cycle |
| NEG-IMP-002 | Missing offer history | Increased risk of communication errors |
| NEG-IMP-003 | Inconsistent counter-offer tracking | Confusion about current commercial terms |
| NEG-IMP-004 | Unclear negotiation ownership | Delayed customer engagement |
| NEG-IMP-005 | Limited management visibility | Reduced operational control |
| NEG-IMP-006 | Incomplete final terms | Risk to transaction handoff |
| NEG-IMP-007 | Missing unsuccessful reasons | Limited business performance analysis |
| NEG-IMP-008 | Delayed successful handoff | Slower transaction initiation |
| NEG-IMP-009 | Inconsistent negotiation records | Reduced auditability |
| NEG-IMP-010 | Premature agreement closure | Potential misunderstanding between parties |

---

## 18. Key Performance Indicators

The following KPIs are proposed for future business performance monitoring.

No baseline or target values have been invented. Actual values should be established through business data and stakeholder validation.

| KPI ID | KPI Name | Formula / Measurement |
|---|---|---|
| NEG-KPI-001 | Negotiation Initiation Rate | Negotiations initiated / Eligible negotiation opportunities × 100 |
| NEG-KPI-002 | Offer Recording Rate | Recorded offers / Offers received × 100 |
| NEG-KPI-003 | Counter-Offer Recording Rate | Recorded counter-offers / Counter-offers received × 100 |
| NEG-KPI-004 | Offer Acceptance Rate | Accepted offers / Total offers submitted × 100 |
| NEG-KPI-005 | Negotiation Success Rate | Successful negotiations / Closed negotiations × 100 |
| NEG-KPI-006 | Negotiation Failure Rate | Unsuccessful negotiations / Closed negotiations × 100 |
| NEG-KPI-007 | Average Negotiation Cycle Time | Average time between negotiation initiation and closure |
| NEG-KPI-008 | Pending Negotiation Rate | Active pending negotiations / Total active negotiations × 100 |
| NEG-KPI-009 | Offer Response Time | Average time between offer submission and response |
| NEG-KPI-010 | Counter-Offer Cycle Count | Average number of counter-offer cycles per negotiation |
| NEG-KPI-011 | Final Terms Completeness Rate | Negotiations with complete final terms / Successful negotiations × 100 |
| NEG-KPI-012 | Transaction Handoff Rate | Successful negotiations handed off / Successful negotiations × 100 |
| NEG-KPI-013 | Unsuccessful Reason Recording Rate | Closed unsuccessful negotiations with recorded reasons / Total unsuccessful negotiations × 100 |
| NEG-KPI-014 | Overdue Negotiation Follow-up Rate | Overdue negotiation follow-ups / Total due negotiation follow-ups × 100 |

### 18.1 KPI Governance Considerations

- Define the precise reporting period.
- Define treatment of reopened negotiations.
- Define what constitutes an offer and counter-offer.
- Avoid counting duplicate or withdrawn offers incorrectly.
- Establish whether sale and rental negotiations require separate reporting.
- Confirm the definition of successful negotiation.
- Identify the system source of each KPI.
- Establish baselines before assigning performance targets.

---

## 19. Dependencies and Process Relationships

| Dependency ID | Dependency | Description |
|---|---|---|
| NEG-DEP-001 | Customer Management | Requires valid customer information |
| NEG-DEP-002 | Property Management | Requires valid property details |
| NEG-DEP-003 | Lead and Opportunity Management | Requires a qualified opportunity |
| NEG-DEP-004 | Property Search and Matching | Provides the selected property |
| NEG-DEP-005 | Site Visit Management | May provide customer interest and visit feedback |
| NEG-DEP-006 | Agent Assignment and Coordination | Provides responsible agent |
| NEG-DEP-007 | Follow-up Management | Supports pending negotiation communication |
| NEG-DEP-008 | Transaction Management | Receives successful negotiation outcomes |
| NEG-DEP-009 | Management Reporting | Consumes negotiation performance information |
| NEG-DEP-010 | User and Access Administration | Controls access to negotiation records |
| NEG-DEP-011 | Property Availability Management | Supports validation that the property remains available |
| NEG-DEP-012 | Business Governance | Defines delegated decision-making authority |

### 19.1 Critical Handoffs

**Inbound handoffs:**
- Qualified opportunity to negotiation.
- Customer and property information to negotiation.
- Site visit outcome to negotiation.
- Customer and owner/seller commercial expectations.

**Outbound handoffs:**
- Successful negotiation to Transaction Management.
- Pending actions to Follow-up Management.
- Unsuccessful negotiation to opportunity closure or alternative property matching.
- Negotiation outcomes to Management Reporting.

---

## 20. Potential Risks

| Risk ID | Risk Description | Potential Consequence |
|---|---|---|
| NEG-RSK-001 | Commercial offers are not consistently documented | Offer disputes or confusion |
| NEG-RSK-002 | Previous offers are overwritten | Loss of negotiation history |
| NEG-RSK-003 | Sensitive commercial information is exposed | Confidentiality risk |
| NEG-RSK-004 | Pending responses are not monitored | Negotiation delays |
| NEG-RSK-005 | Final terms are incorrectly recorded | Transaction processing errors |
| NEG-RSK-006 | Successful negotiation is not handed off | Downstream delay |
| NEG-RSK-007 | Negotiation ownership is unclear | Accountability gaps |
| NEG-RSK-008 | Property availability changes during negotiation | Invalid opportunity progression |
| NEG-RSK-009 | Multiple agents communicate conflicting terms | Customer confusion |
| NEG-RSK-010 | Negotiation closure is not controlled | Inaccurate management reporting |

---

## 21. Potential Improvement Opportunities

| Improvement ID | Opportunity | Expected Benefit |
|---|---|---|
| NEG-IO-001 | Centralized negotiation record | Single source of negotiation information |
| NEG-IO-002 | Structured offer and counter-offer capture | Consistent commercial documentation |
| NEG-IO-003 | Chronological negotiation history | Improved traceability |
| NEG-IO-004 | Standardized negotiation statuses | Improved process visibility |
| NEG-IO-005 | Pending response monitoring | Better follow-up accountability |
| NEG-IO-006 | Negotiation activity ownership | Clear responsibility |
| NEG-IO-007 | Management escalation workflow | Improved decision visibility |
| NEG-IO-008 | Final commercial terms validation | More reliable transaction handoff |
| NEG-IO-009 | Standardized unsuccessful reason capture | Better business insights |
| NEG-IO-010 | Negotiation performance dashboard | Management monitoring |
| NEG-IO-011 | Role-based access to commercial information | Improved confidentiality |
| NEG-IO-012 | Controlled transaction handoff | Better process continuity |

---

## 22. Traceability to Business Objectives and Problems

### 22.1 Business Objective Traceability

| Business Objective ID | Business Objective | Negotiation Process Contribution |
|---|---|---|
| OBJ-002 | Improve customer information management | Maintains customer-linked negotiation information |
| OBJ-003 | Improve enquiry and lead tracking | Maintains negotiation progression against an opportunity |
| OBJ-004 | Improve follow-up management | Identifies pending negotiation responses |
| OBJ-005 | Improve agent coordination | Establishes negotiation ownership |
| OBJ-007 | Improve negotiation and transaction tracking | Directly supports negotiation status and outcome management |
| OBJ-008 | Improve management reporting | Provides negotiation performance information |
| OBJ-009 | Reduce manual operational effort | Supports centralized negotiation information and tracking |

### 22.2 Business Problem Traceability

| Problem ID | Potential Business Problem | Relevance |
|---|---|---|
| BP-003 | Enquiry and lead information tracking challenges | Negotiation depends on accurate opportunity information |
| BP-004 | Follow-up management challenges | Negotiations require timely communication |
| BP-005 | Agent coordination challenges | Negotiation involves multiple participants |
| BP-007 | Negotiation and transaction tracking challenges | Directly relevant to this process |
| BP-008 | Management reporting challenges | Negotiation information supports management insights |

These links represent analytical traceability to the project problem register. They do not establish that these issues have been verified in the real organization.

---

## 23. Elicitation and Stakeholder Validation Questions

The following questions should be addressed during actual or simulated stakeholder validation.

### Negotiation Initiation

- OQ-291: What event formally initiates negotiation?
- OQ-292: Who is authorized to initiate a negotiation record?
- OQ-293: Is a completed site visit mandatory before negotiation?
- OQ-294: Can negotiations begin without a qualified opportunity?
- OQ-295: How is property availability verified before negotiation?

### Offers and Counter-Offers

- OQ-296: How are initial offers currently received?
- OQ-297: Who communicates offers to property owners or sellers?
- OQ-298: Are offers required to be documented in a standard format?
- OQ-299: How are counter-offers recorded?
- OQ-300: Is there a defined maximum number of negotiation cycles?
- OQ-301: Are offer validity periods formally maintained?
- OQ-302: How are changes to previously communicated offers handled?
- OQ-303: Are sale and rental negotiation procedures different?

### Decision-Making and Escalation

- OQ-304: Who has authority to accept commercial terms?
- OQ-305: Under what circumstances is Sales Manager intervention required?
- OQ-306: Are there defined commercial limits or approval thresholds?
- OQ-307: How are disagreements between customer and owner/seller resolved?
- OQ-308: How are delayed responses monitored?

### Negotiation Closure

- OQ-309: What constitutes a successful negotiation?
- OQ-310: What information is mandatory before closing a negotiation?
- OQ-311: How are unsuccessful negotiations categorized?
- OQ-312: Can closed negotiations be reopened?
- OQ-313: How is a successful negotiation handed over to Transaction Management?
- OQ-314: What information must be transferred during handoff?

### Reporting and Monitoring

- OQ-315: Which negotiation metrics are currently monitored?
- OQ-316: How does management identify pending negotiations?
- OQ-317: Are unsuccessful negotiation reasons analysed?
- OQ-318: Is negotiation cycle time currently measured?

---

## 24. Working Assumptions

| Assumption ID | Assumption | Validation Requirement |
|---|---|---|
| NEG-ASM-001 | Negotiation begins after a customer expresses sufficient property interest | Confirm with Sales Manager |
| NEG-ASM-002 | A real estate agent coordinates discussions between customer and owner/seller | Confirm operational responsibility |
| NEG-ASM-003 | Negotiation may apply to both sale and rental transactions | Confirm business model |
| NEG-ASM-004 | Offers and counter-offers may occur in multiple cycles | Confirm typical negotiation practice |
| NEG-ASM-005 | Commercial terms include more than the headline property price or rent | Confirm applicable terms |
| NEG-ASM-006 | Negotiation records should be linked to customer and property records | Confirm information architecture |
| NEG-ASM-007 | Sales Manager may support escalated negotiations | Confirm decision authority |
| NEG-ASM-008 | Successful negotiations proceed to Transaction Management | Confirm handoff procedure |
| NEG-ASM-009 | Unsuccessful negotiations may return to follow-up or property matching | Confirm closure practice |
| NEG-ASM-010 | Negotiation history should be retained | Confirm retention requirements |
| NEG-ASM-011 | Negotiation records contain commercially sensitive information | Confirm access and confidentiality rules |
| NEG-ASM-012 | The business may require separate sale and rental negotiation rules | Confirm process variations |

---

## 25. Constraints

| Constraint ID | Constraint |
|---|---|
| NEG-CON-001 | The analysis is limited to the residential real estate consultancy scenario |
| NEG-CON-002 | Legal agreement drafting is outside this process scope |
| NEG-CON-003 | Actual commercial approval limits are not known |
| NEG-CON-004 | Existing negotiation tools and communication channels are not confirmed |
| NEG-CON-005 | Actual negotiation volumes and cycle times are unavailable |
| NEG-CON-006 | The proposed status model requires stakeholder validation |
| NEG-CON-007 | Actual data retention and confidentiality policies are not confirmed |
| NEG-CON-008 | No actual stakeholder approval is claimed |
| NEG-CON-009 | The process is a simulated AS-IS reference model |

---

## 26. Entry and Exit Criteria for Process Analysis

### 26.1 Entry Criteria

- Negotiation Management is identified in the business process inventory.
- High-level process boundaries are available.
- Related business objectives and scope have been established.
- Relevant upstream and downstream processes have been identified.

### 26.2 Exit Criteria

- Negotiation activities have been documented.
- Process participants and responsibilities have been identified.
- Inputs and outputs have been documented.
- Decision points and business rules have been identified.
- Proposed statuses and transitions have been documented.
- Data and information requirements have been identified.
- Exceptions, risks and controls have been analysed.
- Potential improvement opportunities have been recorded.
- Traceability to business objectives has been established.
- Stakeholder validation requirements have been documented.

---

## 27. Review and Validation Status

| Review Area | Status |
|---|---|
| Process identification | Drafted |
| Process scope and boundaries | Drafted |
| Stakeholder identification | Drafted |
| Process workflow | Drafted |
| Decision gateway analysis | Drafted |
| Business rules | Drafted |
| Data requirements | Drafted |
| Status model | Drafted |
| Exception analysis | Drafted |
| Process controls | Drafted |
| KPI identification | Drafted |
| Risk analysis | Drafted |
| Business objective traceability | Drafted |
| Stakeholder validation | Pending |
| Current-state confirmation | Pending |
| Formal approval | Pending |

---

## 28. Conclusion

This document establishes the proposed AS-IS Negotiation Management process for the PropConnect simulated portfolio case study.

The analysis covers negotiation initiation, commercial offer collection, counter-offer management, communication coordination, decision-making, negotiation monitoring, outcome recording and closure.

It identifies the information, controls, responsibilities and performance measures that may be required to support an effective negotiation management capability.

The analysis also establishes the relationship between Negotiation Management and downstream Transaction Management, ensuring that successful negotiations can be transferred into the subsequent business lifecycle.

The documented process provides a foundation for creating the corresponding AS-IS process diagram and subsequently analysing future-state opportunities.

**Next Planned Deliverable:** PC-PA-022 – AS-IS Negotiation Management BPMN Process Diagram.

---

## 29. Document Approval

| Role | Name | Status |
|---|---|---|
| Prepared By – Business Analyst | Rushikesh Gaikwad | Prepared |
| Reviewed By – Project Manager / Delivery Lead | To be determined | Pending |
| Reviewed By – Business Owner / Sponsor | To be determined | Pending |
| Business Approval | To be determined | Pending |

**Final Document Status:** Draft – For Analysis and Validation

**Case Study Classification:** Simulated Business Analysis Portfolio Project. This document does not represent verified operational findings or actual approval from Vaishnavi Realty.
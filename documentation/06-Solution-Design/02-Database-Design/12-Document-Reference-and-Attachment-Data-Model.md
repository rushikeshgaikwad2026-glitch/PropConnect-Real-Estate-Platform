# Document Reference and Attachment Data Model

| Document Attribute | Details |
|---|---|
| Document ID | PC-SD-040 |
| Project | PropConnect – Real Estate Consultancy Operations Management Platform |
| Client Organization | Vaishnavi Realty |
| Document Type | Logical Data Model Design Specification |
| Prepared By | Rushikesh Gaikwad – Business Analyst |
| Version | 1.0 |
| Date | 28 February 2027 |
| Status | Draft – For Design Review and Validation |
| Related Decision | DMD-005 – Document Reference and Attachment Associations |
| Related Documents | PC-SD-002, PC-SD-004, PC-SD-005, PC-SD-006, PC-SD-007, PC-SD-008, PC-SD-009, PC-SD-030, PC-SD-035, PC-SD-039 |

---

## 1. Purpose

This document proposes the logical data model for managing document references and attachments within PropConnect.

The model establishes how the application can maintain document metadata, associate attachments with relevant business records, and control access to stored files.

It addresses:

- Property photographs and supporting attachments.
- Customer-related attachments.
- Property-owner-related attachments.
- Enquiry and opportunity supporting files.
- Negotiation and transaction-related references.
- Document metadata and classification.
- File storage references.
- Access control and retention.
- Document upload and removal history.

The design focuses on document storage references and metadata management. It does not introduce legal-document verification, electronic signatures, contract execution or legal advisory capabilities into the initial project scope.

## 2. Business Context

During real estate consultancy operations, users may need to attach or refer to supporting files associated with business records.

Examples include:

- Property photographs.
- Property brochures.
- Floor plans.
- Customer-provided supporting files.
- Owner-provided property information.
- Site visit-related attachments.
- Negotiation-related supporting documents.
- Transaction coordination documents.

Storing file metadata directly in every business entity would create unnecessary duplication.

A separate DocumentReference entity provides a common approach for recording file information and linking it to the relevant business context.

The design must also distinguish between the physical file and its database reference.

The database should maintain metadata and a controlled storage reference rather than storing arbitrary file content directly in ordinary business-record columns.

## 3. Design Objectives

The proposed model must:

1. Maintain a dedicated DocumentReference entity.
2. Identify the stored file and its metadata.
3. Associate a document with a supported business record.
4. Record who uploaded the document.
5. Record upload and update timestamps.
6. Support document classification.
7. Support controlled access to attachments.
8. Prevent unauthorized file access.
9. Support document status and lifecycle management.
10. Avoid unnecessary duplication of file metadata.
11. Support auditability of document-related actions.
12. Align with the existing application security model.

## 4. Existing Entity Review

The existing logical data model identifies DocumentReference as a separate entity.

The entity requires further clarification regarding:

- Its association with business records.
- Whether one document can relate to multiple business records.
- How file storage locations are represented.
- Whether the database stores file content or only metadata.
- How document versions are handled.
- How deletion and archival are controlled.
- Whether document access is inherited from the associated business record.
- How sensitive documents are protected.

This document proposes a controlled metadata-based design.

## 5. Proposed DocumentReference Entity

### 5.1 Entity Description

DocumentReference represents a record containing metadata and a storage reference for a file associated with PropConnect business operations.

It does not necessarily contain the physical file itself.

### 5.2 Proposed Attributes

| Attribute | Description |
|---|---|
| DocumentReferenceID | Unique document reference identifier |
| FileName | Original or displayed file name |
| StoredFileName | System-generated storage name, where applicable |
| FileExtension | File extension |
| MIMEType | Media type of the file |
| FileSizeBytes | File size in bytes |
| StorageProvider | Storage mechanism or provider identifier |
| StorageObjectKey | Reference to the stored file object |
| DocumentCategory | Business classification of the document |
| DocumentDescription | Optional description |
| UploadedByUserID | User who uploaded the file |
| UploadedAt | Upload timestamp |
| DocumentStatus | Current document lifecycle status |
| VersionNumber | Document version identifier or sequence |
| Checksum | Optional integrity verification value |
| CreatedAt | Database record creation timestamp |
| UpdatedAt | Last metadata update timestamp |
| UpdatedByUserID | User who last updated the metadata |

The final field definitions, data types, constraints and storage architecture must be reconciled with the data dictionary and system architecture.

### 5.3 Storage Reference

The StorageObjectKey identifies the file within the selected storage mechanism.

The application should not expose internal storage paths or unrestricted storage URLs to ordinary users.

Access should be mediated through an authorized application service or an appropriately controlled temporary access mechanism.

The actual storage provider has not been finalized.

## 6. Proposed Document Association Model

The current model includes multiple business entities that may require supporting documents.

Potential association targets include:

- Property.
- Owner.
- Customer.
- Enquiry.
- Lead.
- Opportunity.
- SiteVisit.
- Negotiation.
- Offer.
- Transaction.

The design must avoid creating a different document metadata table for each business module.

### 6.1 Proposed Initial Approach

A dedicated DocumentReference entity should store file metadata.

A separate DocumentAssociation entity is proposed to associate a document with one or more supported business records.

This approach provides flexibility when a single document must be referenced by multiple related records.

### 6.2 Proposed DocumentAssociation Attributes

| Attribute | Description |
|---|---|
| DocumentAssociationID | Unique association identifier |
| DocumentReferenceID | Reference to the document |
| EntityType | Type of associated business entity |
| EntityRecordID | Identifier of the associated business record |
| AssociationType | Nature of the document relationship |
| AssociatedAt | Date and time the association was created |
| AssociatedByUserID | User who created the association |
| AssociationStatus | Current association status |

The EntityType and EntityRecordID combination is a controlled polymorphic reference.

It does not provide ordinary foreign-key enforcement across multiple unrelated business tables.

The application must validate that the target record exists and that the user is authorized to associate the document with it.

If strict database-level referential integrity is required, separate typed association tables or another relational structure must be evaluated.

## 7. Proposed Relationship Model

| Parent Entity | Child Entity | Cardinality | Description |
|---|---|---|---|
| User | DocumentReference | 1 to many | A user may upload multiple documents |
| DocumentReference | DocumentAssociation | 1 to many | A document may have multiple business associations |
| User | DocumentAssociation | 1 to many | A user may create multiple associations |
| Business Entity | DocumentAssociation | Conceptual 1 to many | A business record may have multiple document associations |

A document may be associated with more than one business record, subject to access-control validation.

The model must distinguish document existence from document association. Removing an association must not automatically delete the physical file if another valid association still exists.

## 8. Conceptual Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ DOCUMENT_REFERENCE : "uploads"
    DOCUMENT_REFERENCE ||--o{ DOCUMENT_ASSOCIATION : "has associations"
    USER ||--o{ DOCUMENT_ASSOCIATION : "creates association"

    DOCUMENT_REFERENCE {
        uuid DocumentReferenceID PK
        string FileName
        string StoredFileName
        string FileExtension
        string MIMEType
        bigint FileSizeBytes
        string StorageProvider
        string StorageObjectKey
        string DocumentCategory
        uuid UploadedByUserID FK
        datetime UploadedAt
        string DocumentStatus
        int VersionNumber
    }

    DOCUMENT_ASSOCIATION {
        uuid DocumentAssociationID PK
        uuid DocumentReferenceID FK
        string EntityType
        uuid EntityRecordID
        string AssociationType
        datetime AssociatedAt
        uuid AssociatedByUserID FK
        string AssociationStatus
    }

    USER {
        uuid UserID PK
        string Username
        string DisplayName
        string AccountStatus
    }
```

The diagram shows the proposed document metadata and association structure.

The affected business record is represented through a controlled polymorphic reference. It is not shown as a conventional foreign-key relationship.

## 9. Document Categories

The following document categories are proposed for initial consideration.

| Category | Description |
|---|---|
| Property Photograph | Photograph associated with a property |
| Property Brochure | Property marketing or information brochure |
| Floor Plan | Floor plan or layout attachment |
| Owner Supporting Document | File supplied in connection with an owner record |
| Customer Supporting Document | File supplied in connection with a customer record |
| Enquiry Attachment | File associated with an enquiry |
| Site Visit Attachment | File associated with a site visit |
| Negotiation Attachment | File associated with negotiation activity |
| Transaction Attachment | File associated with transaction coordination |
| Other | Another permitted document category |

These categories must be validated against the actual business need.

A category label does not establish the authenticity, legal validity or accuracy of an uploaded document.

## 10. Document Lifecycle

The proposed document lifecycle is:

1. An authorized user selects a business record.
2. The user initiates a document upload.
3. The application validates the file.
4. The file is stored in the configured storage mechanism.
5. The application creates a DocumentReference record.
6. The document is associated with the relevant business record.
7. Authorized users may retrieve the document.
8. Metadata may be updated according to permissions.
9. The document may be archived or marked inactive when no longer required.
10. Retention and deletion are managed according to approved policies.

A database record should not be created as an active document reference if the file upload fails.

The implementation must also handle cases where a file is stored successfully but the database transaction fails, or where a database reference exists but the stored file is unavailable.

## 11. Document Status Catalogue

| Status | Description |
|---|---|
| Active | Document is available for authorized use |
| Inactive | Document is not currently available for normal use |
| Archived | Document is retained for historical reference |
| Pending Upload | Upload process has started but is not complete |
| Upload Failed | Upload could not be completed |
| Pending Review | Document requires an internal review, where applicable |

These statuses are proposed and must be reconciled with PC-SD-031.

Pending Review must not be interpreted as legal verification or certification.

## 12. File Validation and Storage Controls

The application should consider the following controls:

| Control | Expected Behaviour |
|---|---|
| File extension | Restrict uploads to approved file types |
| MIME type | Validate file content and media type |
| File size | Enforce configurable size limits |
| File name | Sanitize user-provided file names |
| Storage name | Use controlled system-generated names |
| Malware scanning | Evaluate appropriate file-scanning controls |
| Storage access | Prevent unauthorized direct access |
| Upload authorization | Verify the user's permission |
| Download authorization | Verify access to the document and associated record |
| Integrity | Consider checksums for file integrity |
| Error handling | Handle partial upload and persistence failures |

The final allowed file types, file size limits and scanning requirements must be defined in the applicable non-functional and technical specifications.

## 13. Document Versioning Considerations

A business user may upload an updated version of an existing document.

The model must distinguish between:

- Replacing an existing document.
- Uploading a new document.
- Creating a new version.
- Associating an existing document with another business record.

**Proposed direction:** Maintain document version history where replacement of an existing logical document is supported.

A versioning model may introduce a DocumentVersion entity containing:

- DocumentVersionID.
- DocumentReferenceID.
- VersionNumber.
- StorageObjectKey.
- FileName.
- MIMEType.
- FileSizeBytes.
- UploadedByUserID.
- UploadedAt.
- VersionStatus.

This additional entity should be introduced only if the business requires managed document version history.

The initial implementation scope and storage requirements must determine whether versioning is mandatory.

## 14. Proposed Business Rules

| Rule ID | Business Rule |
|---|---|
| DMD-BR-064 | Every DocumentReference must have a unique identifier. |
| DMD-BR-065 | Every active document reference must identify a valid stored file object. |
| DMD-BR-066 | Every uploaded document must record the responsible uploading user where available. |
| DMD-BR-067 | Every DocumentAssociation must reference an existing DocumentReference. |
| DMD-BR-068 | Every DocumentAssociation must identify one supported business record type. |
| DMD-BR-069 | Document association must be validated against the target business record. |
| DMD-BR-070 | A user must have permission to associate a document with a business record. |
| DMD-BR-071 | Document retrieval must be authorized before access is granted. |
| DMD-BR-072 | Removing an association must not automatically delete a document that has other valid associations. |
| DMD-BR-073 | File uploads must be validated against approved file restrictions. |
| DMD-BR-074 | Internal storage paths must not be exposed as unrestricted public file links. |
| DMD-BR-075 | Document status must use an approved controlled catalogue. |
| DMD-BR-076 | Document metadata changes must be auditable where required. |
| DMD-BR-077 | Document retention and deletion must follow approved governance policies. |
| DMD-BR-078 | Document categories must not imply legal verification or certification. |

These are proposed model-specific rules and must be reconciled with PC-RA-005 before inclusion in the authoritative Business Rules Catalogue.

## 15. Data Integrity and Technical Considerations

| Control | Expected Behaviour |
|---|---|
| Document primary key | Uniquely identifies each document reference |
| Uploading user reference | Identifies the uploading user |
| Association foreign key | Requires an existing DocumentReference |
| Association target validation | Ensures the target record exists |
| File metadata validation | Validates size, type and file name |
| Storage reference validation | Ensures the referenced object is available |
| Association uniqueness | Prevents unintended duplicate associations |
| Document status validation | Restricts values to approved statuses |
| Access controls | Protects file retrieval |
| Retention controls | Supports archival and deletion policy |

The final implementation must account for consistency between file storage and relational database persistence.

## 16. Security and Privacy Considerations

Documents may contain personal or commercially sensitive information.

The implementation should:

- Restrict uploads to authorized users.
- Restrict downloads based on record-level permissions.
- Avoid unrestricted public file access.
- Use appropriate secure transport and storage protections.
- Prevent unsafe file uploads.
- Avoid exposing storage credentials or internal object keys.
- Apply access logging where required.
- Support retention and archival policies.
- Avoid storing unnecessary sensitive metadata.
- Apply suitable controls to document exports and previews.

A user with access to a document must not automatically gain access to every business record associated with that document.

Access to the document and access to its associated business records must be evaluated independently.

## 17. Application Impact Assessment

| Application Module | Expected Impact |
|---|---|
| Property Management | Supports property photographs and supporting files |
| Owner Management | Supports owner-related attachments |
| Customer Management | Supports customer-related attachments |
| Enquiry Management | Supports enquiry attachments |
| Lead Management | Supports lead-related supporting files |
| Site Visit Management | Supports relevant visit attachments |
| Negotiation Management | Supports negotiation-related files |
| Transaction Management | Supports transaction coordination attachments |
| Administration | Supports permitted document configuration and controls |
| Audit History | Records relevant document actions |

The existing UI specifications must be reconciled with this model before the attachment interface is implemented.

## 18. Open Design Questions

| Question ID | Question | Required Review |
|---|---|---|
| DR-001 | Which business modules require document attachments in the initial release? | Scope validation |
| DR-002 | Can one document be associated with multiple business records? | Business validation |
| DR-003 | Should typed association tables replace the polymorphic association? | Technical validation |
| DR-004 | Which storage mechanism should be used? | Architecture validation |
| DR-005 | What file formats and size limits are permitted? | Technical and business validation |
| DR-006 | Is document versioning required in the initial release? | Scope validation |
| DR-007 | What is the approved retention policy? | Governance validation |
| DR-008 | Which roles may upload, view, archive and remove documents? | Security validation |
| DR-009 | Is malware scanning required before a document becomes available? | Security validation |
| DR-010 | Should document preview be supported in the initial release? | Scope validation |

## 19. Affected Design Artefacts

| Document ID | Document | Required Action |
|---|---|---|
| PC-SD-004 | Logical Data Model and Entity Catalogue | Confirm DocumentReference and DocumentAssociation |
| PC-SD-005 | Entity Relationship Diagram | Reconcile document relationships |
| PC-SD-006 | Data Dictionary | Define document metadata and association fields |
| PC-SD-007 | Database Constraints and Integrity Design | Define document integrity controls |
| PC-SD-008 | Physical Database Schema | Reconcile proposed tables |
| PC-SD-009 | Database Design Consistency Review | Update DCR-005 disposition |
| PC-SD-030 | Role-Based Access Control and Permission Matrix | Confirm document access permissions |
| PC-SD-035 | Data Model Relationship Decision Register | Record DMD-005 outcome |
| PC-SD-039 | Audit Event and Activity History Data Model | Align document-related audit events |

## 20. Reconciliation and Validation Plan

The following activities are required before the model can be finalized:

1. Confirm the business modules requiring attachments.
2. Confirm whether documents may be shared across multiple business records.
3. Decide between polymorphic association and typed association tables.
4. Confirm the storage architecture.
5. Define file restrictions and upload validation.
6. Determine whether version history is required.
7. Define document access permissions.
8. Confirm retention and archival requirements.
9. Reconcile the model with the application architecture.
10. Update the logical ERD and entity catalogue.
11. Update the data dictionary and physical schema.
12. Align document-related audit events with PC-SD-039.

## 21. Recommendation and Decision Status

A separate DocumentReference entity is recommended for maintaining document metadata and controlled storage references.

A separate DocumentAssociation entity is proposed to support relationships between documents and relevant business records without duplicating document metadata.

The polymorphic association approach offers flexibility but requires explicit application-level validation and additional technical controls. Typed association tables should be considered if stronger database-enforced referential integrity is a priority.

The design must maintain strict document access controls, file validation, auditability and retention governance.

The initial solution must remain limited to document reference and attachment management. Legal verification, electronic signatures, contract execution and legal-document certification remain outside the agreed initial scope.

**DMD-005 status: Proposed resolution documented – Pending business, security and technical validation.**

The design must be reconciled with the existing logical data model, ERD, data dictionary, constraints, physical schema and application access controls before implementation.

## 22. Document Control

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0 | 28 February 2027 | Initial document reference and attachment data model proposal | Draft – For Design Review and Validation |

**End of Document**
export type RoleCode =
  | 'ADMINISTRATOR'
  | 'SALES_MANAGER'
  | 'REAL_ESTATE_AGENT'
  | 'OPERATIONS_COORDINATOR';

export type PermissionCode =
  | 'dashboard.view'
  | 'dashboard.management'
  | 'property.read'
  | 'property.create'
  | 'property.update'
  | 'property.status.change'
  | 'property.image.manage'
  | 'owner.read'
  | 'owner.create'
  | 'owner.update'
  | 'owner.status.change'
  | 'owner.association.manage'
  | 'customer.read'
  | 'customer.create'
  | 'enquiry.read'
  | 'enquiry.create'
  | 'enquiry.assign'
  | 'lead.read'
  | 'lead.qualify'
  | 'opportunity.read'
  | 'opportunity.create'
  | 'agent.read'
  | 'agent.assign'
  | 'followup.read'
  | 'followup.create'
  | 'matching.search'
  | 'sitevisit.read'
  | 'sitevisit.schedule'
  | 'negotiation.read'
  | 'negotiation.create'
  | 'transaction.read'
  | 'transaction.manage'
  | 'report.view'
  | 'user.manage'
  | 'role.manage'
  | 'config.manage'
  | 'audit.view';

export interface AuthUser {
  userId: string;
  username: string;
  email: string;
  displayName: string;
  roleCode: RoleCode;
  roleName: string;
  /** Mapped BA role ID from PC-SD-030 */
  baRoleReference: string;
  /** Distinct from userId per business rule: User account != Agent Profile */
  agentProfileId: string | null;
  agentCode: string | null;
  accountStatus: 'ACTIVE' | 'INACTIVE';
  department: string;
  location: string;
  isPreviewAccount: boolean;
}

export interface SessionTokenPayload {
  sub: string;
  roleCode: RoleCode;
  jti: string;
  iat: number;
  exp: number;
}

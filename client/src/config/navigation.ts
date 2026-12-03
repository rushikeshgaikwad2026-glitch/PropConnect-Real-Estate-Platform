import type { PermissionCode } from '../types/auth';

export interface NavItemConfig {
  id: string;
  label: string;
  path: string;
  group:
    | 'Overview'
    | 'Property Operations'
    | 'Sales Operations'
    | 'Customer Property Journey'
    | 'Insights'
    | 'System';
  iconName:
    | 'LayoutDashboard'
    | 'Building2'
    | 'UserCheck'
    | 'Users'
    | 'Inbox'
    | 'Target'
    | 'Briefcase'
    | 'BadgeCheck'
    | 'PhoneCall'
    | 'SearchCheck'
    | 'CalendarClock'
    | 'Handshake'
    | 'FileCheck2'
    | 'BarChart3'
    | 'ShieldCheck'
    | 'SlidersHorizontal'
    | 'History';
  requiredPermission: PermissionCode;
  moduleCode: string;
  screenIds: string[];
  plannedStage: string;
  description: string;
  businessRules: string[];
}

export const NAV_GROUPS: Array<NavItemConfig['group']> = [
  'Overview',
  'Property Operations',
  'Sales Operations',
  'Customer Property Journey',
  'Insights',
  'System',
];

export const NAVIGATION_ITEMS: NavItemConfig[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    path: '/dashboard',
    group: 'Overview',
    iconName: 'LayoutDashboard',
    requiredPermission: 'dashboard.view',
    moduleCode: 'MOD-002',
    screenIds: ['SCR-007', 'SCR-008', 'SCR-009'],
    plannedStage: 'Stage 1 (Active Preview)',
    description:
      'Role-aware operational overview for Vaishnavi Realty staff across properties, pipeline, activities, and transactions.',
    businessRules: [
      'Metrics must respect role and record-level access scope.',
      'Illustrative demo data is explicitly labelled until PostgreSQL is provisioned.',
    ],
  },
  {
    id: 'properties',
    label: 'Properties',
    path: '/properties',
    group: 'Property Operations',
    iconName: 'Building2',
    requiredPermission: 'property.read',
    moduleCode: 'MOD-003',
    screenIds: ['SCR-011', 'SCR-012', 'SCR-013', 'SCR-014', 'SCR-015'],
    plannedStage: 'Stage 2 (Active Preview)',
    description:
      'Residential property inventory, classification, locality attributes, pricing, status lifecycle, and image references.',
    businessRules: [
      'A property is a distinct business record separate from owner identity.',
      'Property status transitions follow controlled business rules.',
      'Does not perform legal title verification.',
    ],
  },
  {
    id: 'owners',
    label: 'Owners',
    path: '/owners',
    group: 'Property Operations',
    iconName: 'UserCheck',
    requiredPermission: 'owner.read',
    moduleCode: 'MOD-004',
    screenIds: ['SCR-016', 'SCR-017', 'SCR-018', 'SCR-019'],
    plannedStage: 'Stage 3 (Active Preview)',
    description:
      'Property owner and seller profiles, authorized representatives, and historical ownership associations.',
    businessRules: [
      'Owner and property records remain separate.',
      'Historical ownership associations must be preserved.',
    ],
  },
  {
    id: 'customers',
    label: 'Customers',
    path: '/customers',
    group: 'Property Operations',
    iconName: 'Users',
    requiredPermission: 'customer.read',
    moduleCode: 'MOD-005',
    screenIds: ['SCR-020', 'SCR-021', 'SCR-022', 'SCR-023', 'SCR-024'],
    plannedStage: 'Stage 2 — Core Master Data',
    description:
      'Buyer and residential tenant profiles, contact validation, duplicate prevention, and property preferences.',
    businessRules: [
      'Customers can be buyers or tenants.',
      'Avoid duplicate customer records via contact/party validation.',
    ],
  },
  {
    id: 'enquiries',
    label: 'Enquiries',
    path: '/enquiries',
    group: 'Sales Operations',
    iconName: 'Inbox',
    requiredPermission: 'enquiry.read',
    moduleCode: 'MOD-006',
    screenIds: ['SCR-025', 'SCR-026', 'SCR-027', 'SCR-028', 'SCR-029'],
    plannedStage: 'Stage 3 — Enquiry and Lead Operations',
    description:
      'Incoming residential enquiries, source tracking, initial triage, assignment, and disposition.',
    businessRules: [
      'Enquiries must remain traceable to customer and source.',
      'Not every enquiry converts into a qualified lead.',
    ],
  },
  {
    id: 'leads',
    label: 'Leads',
    path: '/leads',
    group: 'Sales Operations',
    iconName: 'Target',
    requiredPermission: 'lead.read',
    moduleCode: 'MOD-007',
    screenIds: ['SCR-030', 'SCR-031', 'SCR-032', 'SCR-033'],
    plannedStage: 'Stage 3 — Enquiry and Lead Operations',
    description:
      'Lead qualification criteria, budget/timeline assessment, and controlled progression to opportunities.',
    businessRules: [
      'Lead qualification follows defined business rules.',
      'Supports lost, disqualified, and inactive outcomes.',
    ],
  },
  {
    id: 'opportunities',
    label: 'Opportunities',
    path: '/opportunities',
    group: 'Sales Operations',
    iconName: 'Briefcase',
    requiredPermission: 'opportunity.read',
    moduleCode: 'MOD-007',
    screenIds: ['SCR-034', 'SCR-035', 'SCR-036', 'SCR-037', 'SCR-038'],
    plannedStage: 'Stage 3 — Enquiry and Lead Operations',
    description:
      'Sales and rental deal pipeline linking qualified leads, customers, and candidate properties.',
    businessRules: [
      'Opportunity stage transitions must be validated server-side.',
      'Originating enquiry and lead references remain preserved.',
    ],
  },
  {
    id: 'agents',
    label: 'Agents & Assignments',
    path: '/agents',
    group: 'Sales Operations',
    iconName: 'BadgeCheck',
    requiredPermission: 'agent.read',
    moduleCode: 'MOD-008',
    screenIds: ['SCR-039', 'SCR-040', 'SCR-041', 'SCR-043', 'SCR-046'],
    plannedStage: 'Stage 2 & 3 — Master Data & Assignment',
    description:
      'Agent profiles (distinct from user login accounts), workload visibility, manual assignment, and reassignment history.',
    businessRules: [
      'Assignment is strictly manual or manager-directed (no auto-allocation algorithms).',
      'Assignment and reassignment history is preserved.',
    ],
  },
  {
    id: 'follow-ups',
    label: 'Follow-ups',
    path: '/follow-ups',
    group: 'Sales Operations',
    iconName: 'PhoneCall',
    requiredPermission: 'followup.read',
    moduleCode: 'MOD-009',
    screenIds: ['SCR-047', 'SCR-048', 'SCR-049', 'SCR-052', 'SCR-053'],
    plannedStage: 'Stage 4 — Operational Activities',
    description:
      'Scheduled follow-up calls/tasks linked to enquiries, leads, opportunities, visits, or transactions.',
    businessRules: [
      'Rescheduling preserves prior activity history.',
      'Overdue follow-ups surface on operational dashboards.',
    ],
  },
  {
    id: 'property-search',
    label: 'Property Matching',
    path: '/property-search',
    group: 'Customer Property Journey',
    iconName: 'SearchCheck',
    requiredPermission: 'matching.search',
    moduleCode: 'MOD-010',
    screenIds: ['SCR-055', 'SCR-056', 'SCR-057', 'SCR-060', 'SCR-061'],
    plannedStage: 'Stage 4 — Operational Activities',
    description:
      'Deterministic multi-criteria property search against customer preferences and shortlist management.',
    businessRules: [
      'Uses deterministic criteria filtering only (no AI recommendations).',
      'Shortlisting a property does not reserve or block inventory.',
    ],
  },
  {
    id: 'site-visits',
    label: 'Site Visits',
    path: '/site-visits',
    group: 'Customer Property Journey',
    iconName: 'CalendarClock',
    requiredPermission: 'sitevisit.read',
    moduleCode: 'MOD-011',
    screenIds: ['SCR-064', 'SCR-065', 'SCR-066', 'SCR-067', 'SCR-070'],
    plannedStage: 'Stage 4 — Operational Activities',
    description:
      'Site visit scheduling, rescheduling, cancellation, multi-participant tracking, and visit feedback.',
    businessRules: [
      'Supports multiple participants per site visit.',
      'Preserves full schedule and outcome history.',
    ],
  },
  {
    id: 'negotiations',
    label: 'Negotiations',
    path: '/negotiations',
    group: 'Customer Property Journey',
    iconName: 'Handshake',
    requiredPermission: 'negotiation.read',
    moduleCode: 'MOD-012',
    screenIds: ['SCR-073', 'SCR-074', 'SCR-076', 'SCR-078', 'SCR-079'],
    plannedStage: 'Stage 5 — Commercial Workflow',
    description:
      'Offer and counteroffer history, internal review approvals, and negotiation outcomes.',
    businessRules: [
      'Supports multiple sequential offers and counteroffers.',
      'Offer acceptance does not establish legal completion.',
    ],
  },
  {
    id: 'transactions',
    label: 'Transactions',
    path: '/transactions',
    group: 'Customer Property Journey',
    iconName: 'FileCheck2',
    requiredPermission: 'transaction.read',
    moduleCode: 'MOD-013',
    screenIds: ['SCR-083', 'SCR-084', 'SCR-086', 'SCR-088', 'SCR-092'],
    plannedStage: 'Stage 5 — Commercial Workflow',
    description:
      'Operational transaction coordination, milestone progress, and blocker tracking.',
    businessRules: [
      'Linked to originating opportunity and accepted offer.',
      'Does not process payments, mortgages, or legal agreement execution.',
    ],
  },
  {
    id: 'reports',
    label: 'Reports & Analytics',
    path: '/reports',
    group: 'Insights',
    iconName: 'BarChart3',
    requiredPermission: 'report.view',
    moduleCode: 'MOD-014',
    screenIds: ['SCR-096', 'SCR-097', 'SCR-098', 'SCR-101', 'SCR-107'],
    plannedStage: 'Stage 6 — Administration and Reporting',
    description:
      'Operational and management reporting across inventory, pipeline conversion, agent workload, and transactions.',
    businessRules: [
      'Report definitions must match dashboard KPI rules.',
      'Access and exports respect role permissions.',
    ],
  },
  {
    id: 'admin-users',
    label: 'Users & Roles',
    path: '/admin/users',
    group: 'System',
    iconName: 'ShieldCheck',
    requiredPermission: 'user.manage',
    moduleCode: 'MOD-001',
    screenIds: ['SCR-004', 'SCR-005', 'SCR-006', 'SCR-112', 'SCR-117'],
    plannedStage: 'Stage 6 — Administration and Reporting',
    description:
      'Internal user account administration, role definitions, permission mappings, and activation/deactivation.',
    businessRules: [
      'Admin operations are separated from routine sales data entry (SOD-001).',
      'Deactivated accounts immediately lose session access.',
    ],
  },
  {
    id: 'admin-config',
    label: 'Configuration',
    path: '/admin/configuration',
    group: 'System',
    iconName: 'SlidersHorizontal',
    requiredPermission: 'config.manage',
    moduleCode: 'MOD-015',
    screenIds: ['SCR-123', 'SCR-126'],
    plannedStage: 'Stage 6 — Administration and Reporting',
    description:
      'Controlled reference data catalogues (localities, property types, enquiry sources, workflow statuses) and platform settings.',
    businessRules: [
      'Reference values govern dropdowns across operational modules.',
    ],
  },
  {
    id: 'admin-audit',
    label: 'Audit History',
    path: '/admin/audit',
    group: 'System',
    iconName: 'History',
    requiredPermission: 'audit.view',
    moduleCode: 'MOD-016',
    screenIds: ['SCR-127'],
    plannedStage: 'Stage 6 — Administration and Reporting',
    description:
      'Read-only chronological audit trail of status transitions, assignments, offer updates, and administrative actions.',
    businessRules: [
      'Audit history is append-only and never overwritten.',
    ],
  },
];

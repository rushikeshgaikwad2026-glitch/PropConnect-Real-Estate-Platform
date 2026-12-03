import type { AuthUser, PermissionCode } from '../types/auth.ts';
import type {
  AttentionTaskPreview,
  DashboardKpiCard,
  DashboardNotification,
  DashboardPreviewResponse,
  GlobalSearchResultItem,
  RecentActivityPreview,
  UpcomingVisitPreview,
} from '../types/dashboard.ts';

interface DashboardFilterInput {
  period?: string;
  location?: string;
  listingType?: string;
}

const LOCATION_MULTIPLIERS: Record<string, number> = {
  ALL: 1,
  Kharadi: 0.42,
  'Viman Nagar': 0.24,
  Wagholi: 0.2,
  Magarpatta: 0.14,
};

const PERIOD_MULTIPLIERS: Record<string, number> = {
  '30d': 1,
  '90d': 1.45,
  '7d': 0.45,
};

const LISTING_MULTIPLIERS: Record<string, number> = {
  ALL: 1,
  Sale: 0.64,
  Rent: 0.36,
};

function scaleMetric(base: number, filters: Required<DashboardFilterInput>, roleFactor: number): number {
  const loc = LOCATION_MULTIPLIERS[filters.location] ?? 1;
  const per = PERIOD_MULTIPLIERS[filters.period] ?? 1;
  const lst = LISTING_MULTIPLIERS[filters.listingType] ?? 1;
  return Math.max(1, Math.round(base * loc * per * lst * roleFactor));
}

const SAMPLE_UPCOMING_VISITS: UpcomingVisitPreview[] = [
  {
    visitId: 'sv-101',
    visitRef: 'SV-2027-0142',
    scheduledAt: 'Today, 11:30 AM',
    propertyCode: 'PRP-KHR-084',
    propertyTitle: '3 BHK Residences at Eon Waterfront',
    locality: 'Kharadi',
    customerName: 'Vikramaditya Joshi',
    assignedAgent: 'Priya Patil',
    status: 'Confirmed',
  },
  {
    visitId: 'sv-102',
    visitRef: 'SV-2027-0143',
    scheduledAt: 'Today, 04:00 PM',
    propertyCode: 'PRP-VMN-039',
    propertyTitle: '2 BHK Skyview Terrace Apartment',
    locality: 'Viman Nagar',
    customerName: 'Meera & Siddharth Nair',
    assignedAgent: 'Priya Patil',
    status: 'Scheduled',
  },
  {
    visitId: 'sv-103',
    visitRef: 'SV-2027-0145',
    scheduledAt: 'Tomorrow, 10:30 AM',
    propertyCode: 'PRP-MGP-019',
    propertyTitle: '4 BHK Row House — Cybercity Enclave',
    locality: 'Magarpatta',
    customerName: 'Nikhil Deshpande',
    assignedAgent: 'Rohan Kulkarni',
    status: 'Confirmed',
  },
  {
    visitId: 'sv-104',
    visitRef: 'SV-2027-0147',
    scheduledAt: 'Tomorrow, 03:15 PM',
    propertyCode: 'PRP-WGL-061',
    propertyTitle: '2 BHK Gardenia Phase II',
    locality: 'Wagholi',
    customerName: 'Aditi Gokhale',
    assignedAgent: 'Karan Shinde',
    status: 'Rescheduled',
  },
];

const SAMPLE_TASKS: AttentionTaskPreview[] = [
  {
    taskId: 'tsk-01',
    category: 'Overdue Follow-up',
    title: 'Post-visit budget confirmation call with Vikramaditya Joshi',
    recordRef: 'FUP-2027-0311',
    dueLabel: 'Overdue by 1 day',
    priority: 'High',
    targetRoute: '/follow-ups',
  },
  {
    taskId: 'tsk-02',
    category: 'Unassigned Enquiry',
    title: 'Inbound 3 BHK purchase enquiry near EON IT Park',
    recordRef: 'ENQ-2027-0518',
    dueLabel: 'Received 3 hours ago',
    priority: 'High',
    targetRoute: '/enquiries',
  },
  {
    taskId: 'tsk-03',
    category: 'Milestone Due',
    title: 'Verify society NOC document receipt tracking for Deal TXN-2027-0049',
    recordRef: 'TXN-2027-0049',
    dueLabel: 'Due tomorrow',
    priority: 'Medium',
    targetRoute: '/transactions',
  },
  {
    taskId: 'tsk-04',
    category: 'Incomplete Record',
    title: 'Property PRP-WGL-064 missing owner representative confirmation',
    recordRef: 'PRP-WGL-064',
    dueLabel: 'Pending review',
    priority: 'Medium',
    targetRoute: '/properties',
  },
];

const SAMPLE_ACTIVITIES: RecentActivityPreview[] = [
  {
    activityId: 'act-01',
    timestamp: '22 mins ago',
    actorName: 'Priya Patil',
    actorRole: 'Real Estate Agent',
    actionSummary: 'Recorded counteroffer #2 on 3 BHK Eon Waterfront (OPP-2027-0109)',
    recordRef: 'NEG-2027-0074',
    module: 'Negotiations',
  },
  {
    activityId: 'act-02',
    timestamp: '1 hr ago',
    actorName: 'Sneha Joshi',
    actorRole: 'Operations Coordinator',
    actionSummary: 'Scheduled site visit SV-2027-0147 for Wagholi 2 BHK listing',
    recordRef: 'SV-2027-0147',
    module: 'Site Visits',
  },
  {
    activityId: 'act-03',
    timestamp: '2 hrs ago',
    actorName: 'Rohan Kulkarni',
    actorRole: 'Sales Manager',
    actionSummary: 'Assigned enquiry ENQ-2027-0514 to Priya Patil (manual manager assignment)',
    recordRef: 'ENQ-2027-0514',
    module: 'Agent Assignments',
  },
  {
    activityId: 'act-04',
    timestamp: '4 hrs ago',
    actorName: 'Sneha Joshi',
    actorRole: 'Operations Coordinator',
    actionSummary: 'Registered new residential inventory PRP-KHR-089 in Kharadi',
    recordRef: 'PRP-KHR-089',
    module: 'Properties',
  },
  {
    activityId: 'act-05',
    timestamp: 'Yesterday, 06:10 PM',
    actorName: 'Ananya Deshmukh',
    actorRole: 'Administrator',
    actionSummary: 'Updated role permission review baseline for Stage 1 RBAC validation',
    recordRef: 'AUD-2027-0912',
    module: 'Administration',
  },
];

const SAMPLE_SEARCH_INDEX: Array<GlobalSearchResultItem & { agentOnly?: string; restrictedToAdmin?: boolean }> = [
  {
    id: 'srch-1',
    category: 'Property',
    code: 'PRP-KHR-084',
    title: '3 BHK Residences at Eon Waterfront',
    subtitle: 'Kharadi · Sale · 1,680 sq.ft (Illustrative Demo)',
    status: 'Available',
    targetRoute: '/properties',
  },
  {
    id: 'srch-2',
    category: 'Property',
    code: 'PRP-VMN-039',
    title: '2 BHK Skyview Terrace Apartment',
    subtitle: 'Viman Nagar · Rent · 1,180 sq.ft (Illustrative Demo)',
    status: 'Under Offer',
    targetRoute: '/properties',
  },
  {
    id: 'srch-3',
    category: 'Customer',
    code: 'CUS-2027-0214',
    title: 'Vikramaditya Joshi',
    subtitle: 'Buyer · Kharadi / Magarpatta · Budget ₹1.4Cr–₹1.7Cr',
    status: 'Active',
    targetRoute: '/customers',
    agentOnly: 'Priya Patil',
  },
  {
    id: 'srch-4',
    category: 'Enquiry',
    code: 'ENQ-2027-0518',
    title: 'Inbound 3 BHK Purchase Enquiry near EON IT Park',
    subtitle: 'Source: Referral · Unassigned',
    status: 'New',
    targetRoute: '/enquiries',
  },
  {
    id: 'srch-5',
    category: 'Lead',
    code: 'LED-2027-0302',
    title: 'Meera & Siddharth Nair — Viman Nagar Rental',
    subtitle: 'Qualified Lead · Assigned: Priya Patil',
    status: 'Qualified',
    targetRoute: '/leads',
    agentOnly: 'Priya Patil',
  },
  {
    id: 'srch-6',
    category: 'Opportunity',
    code: 'OPP-2027-0109',
    title: 'Eon Waterfront 3 BHK Purchase Deal',
    subtitle: 'Stage: Negotiation · Agent: Priya Patil',
    status: 'In Progress',
    targetRoute: '/opportunities',
    agentOnly: 'Priya Patil',
  },
  {
    id: 'srch-7',
    category: 'Transaction',
    code: 'TXN-2027-0049',
    title: 'Magarpatta 3 BHK Token & Milestone Tracking',
    subtitle: 'Milestone: Society NOC Pending',
    status: 'In Progress',
    targetRoute: '/transactions',
  },
];

export function getDashboardPreview(
  user: AuthUser,
  rawFilters: DashboardFilterInput,
): DashboardPreviewResponse {
  const filters: Required<DashboardFilterInput> = {
    period: rawFilters.period && PERIOD_MULTIPLIERS[rawFilters.period] ? rawFilters.period : '30d',
    location:
      rawFilters.location && LOCATION_MULTIPLIERS[rawFilters.location]
        ? rawFilters.location
        : 'ALL',
    listingType:
      rawFilters.listingType && LISTING_MULTIPLIERS[rawFilters.listingType]
        ? rawFilters.listingType
        : 'ALL',
  };

  const isAgent = user.roleCode === 'REAL_ESTATE_AGENT';
  const roleFactor = isAgent ? 0.28 : 1;

  const roleScopeLabel =
    user.roleCode === 'ADMINISTRATOR'
      ? 'System & Oversight Preview (Organization-wide illustrative metrics)'
      : user.roleCode === 'SALES_MANAGER'
        ? 'Team & Sales Operations Scope (All Pune East consultants)'
        : user.roleCode === 'OPERATIONS_COORDINATOR'
          ? 'Inventory, Scheduling & Transaction Coordination Scope'
          : `Assigned Scope Only (${user.displayName} · ${user.agentCode ?? 'Agent'})`;

  const kpis: DashboardKpiCard[] = [
    {
      id: 'kpi-total-properties',
      cardCode: 'DBC-001',
      label: 'Total Properties',
      value: scaleMetric(148, filters, isAgent ? 0.4 : 1),
      sublabel: isAgent ? 'Matching assigned portfolio' : 'Registered residential inventory',
      scopeNote: 'Illustrative demo count',
      targetRoute: '/properties',
      tone: 'neutral',
    },
    {
      id: 'kpi-active-properties',
      cardCode: 'DBC-001A',
      label: 'Active Properties',
      value: scaleMetric(96, filters, isAgent ? 0.45 : 1),
      sublabel: 'Available for matching & visits',
      scopeNote: 'Illustrative demo count',
      targetRoute: '/properties',
      tone: 'success',
    },
    {
      id: 'kpi-total-customers',
      cardCode: 'DBC-001B',
      label: isAgent ? 'My Assigned Customers' : 'Total Customers',
      value: scaleMetric(214, filters, roleFactor),
      sublabel: 'Active buyers & residential tenants',
      scopeNote: 'Illustrative demo count',
      targetRoute: '/customers',
      tone: 'neutral',
    },
    {
      id: 'kpi-open-enquiries',
      cardCode: 'DBC-002',
      label: isAgent ? 'My Open Enquiries' : 'Open Enquiries',
      value: scaleMetric(38, filters, roleFactor),
      sublabel: 'Awaiting qualification or response',
      scopeNote: 'Illustrative demo count',
      targetRoute: '/enquiries',
      tone: 'primary',
    },
    {
      id: 'kpi-qualified-leads',
      cardCode: 'DBC-003',
      label: isAgent ? 'My Qualified Leads' : 'Qualified Leads',
      value: scaleMetric(29, filters, roleFactor),
      sublabel: 'Ready for opportunity progression',
      scopeNote: 'Illustrative demo count',
      targetRoute: '/leads',
      tone: 'primary',
    },
    {
      id: 'kpi-active-opportunities',
      cardCode: 'DBC-004',
      label: isAgent ? 'My Active Opportunities' : 'Active Opportunities',
      value: scaleMetric(24, filters, roleFactor),
      sublabel: 'In active matching or negotiation',
      scopeNote: 'Illustrative demo count',
      targetRoute: '/opportunities',
      tone: 'primary',
    },
    {
      id: 'kpi-upcoming-visits',
      cardCode: 'DBC-006',
      label: 'Upcoming Site Visits',
      value: scaleMetric(16, filters, roleFactor),
      sublabel: 'Scheduled across Pune East',
      scopeNote: 'Illustrative demo count',
      targetRoute: '/site-visits',
      tone: 'success',
    },
    {
      id: 'kpi-pending-followups',
      cardCode: 'DBC-005',
      label: isAgent ? 'My Pending Follow-ups' : 'Pending Follow-ups',
      value: scaleMetric(21, filters, roleFactor),
      sublabel: 'Includes 4 overdue activities',
      scopeNote: 'Illustrative demo count',
      targetRoute: '/follow-ups',
      tone: 'warning',
    },
    {
      id: 'kpi-ongoing-negotiations',
      cardCode: 'DBC-007',
      label: 'Ongoing Negotiations',
      value: scaleMetric(9, filters, isAgent ? 0.35 : 1),
      sublabel: 'Active offers & counteroffers',
      scopeNote: 'Illustrative demo count',
      targetRoute: '/negotiations',
      tone: 'primary',
    },
    {
      id: 'kpi-transactions-progress',
      cardCode: 'DBC-008',
      label: 'Transactions in Progress',
      value: scaleMetric(7, filters, isAgent ? 0.3 : 1),
      sublabel: 'Milestone tracking (non-legal)',
      scopeNote: 'Illustrative demo count',
      targetRoute: '/transactions',
      tone: 'success',
    },
  ];

  const trendFactor =
    (LOCATION_MULTIPLIERS[filters.location] ?? 1) *
    (LISTING_MULTIPLIERS[filters.listingType] ?? 1) *
    roleFactor;

  const enquiryTrends = [
    { month: 'Oct', newEnquiries: 34, qualifiedLeads: 19, closedLost: 8 },
    { month: 'Nov', newEnquiries: 41, qualifiedLeads: 24, closedLost: 9 },
    { month: 'Dec', newEnquiries: 38, qualifiedLeads: 22, closedLost: 7 },
    { month: 'Jan', newEnquiries: 49, qualifiedLeads: 31, closedLost: 11 },
    { month: 'Feb', newEnquiries: 54, qualifiedLeads: 35, closedLost: 10 },
    { month: 'Mar', newEnquiries: 61, qualifiedLeads: 39, closedLost: 12 },
  ].map((row) => ({
    month: row.month,
    newEnquiries: Math.max(2, Math.round(row.newEnquiries * trendFactor)),
    qualifiedLeads: Math.max(1, Math.round(row.qualifiedLeads * trendFactor)),
    closedLost: Math.max(1, Math.round(row.closedLost * trendFactor)),
  }));

  const rawPipeline = [
    { stage: 'New Enquiry', count: scaleMetric(38, filters, roleFactor) },
    { stage: 'Qualified Lead', count: scaleMetric(29, filters, roleFactor) },
    { stage: 'Matching & Visits', count: scaleMetric(19, filters, roleFactor) },
    { stage: 'Negotiation', count: scaleMetric(9, filters, isAgent ? 0.35 : 1) },
    { stage: 'Transaction Active', count: scaleMetric(7, filters, isAgent ? 0.3 : 1) },
    { stage: 'Closed / Lost', count: scaleMetric(12, filters, roleFactor) },
  ];
  const pipelineTotal = rawPipeline.reduce((sum, item) => sum + item.count, 0) || 1;
  const leadPipeline = rawPipeline.map((item) => ({
    ...item,
    sharePercent: Math.round((item.count / pipelineTotal) * 100),
  }));

  const propertyStatusDistribution = [
    { status: 'Available', count: scaleMetric(96, filters, 1), color: '#218653' },
    { status: 'Under Offer', count: scaleMetric(18, filters, 1), color: '#245B91' },
    { status: 'Reserved (Token)', count: scaleMetric(11, filters, 1), color: '#A96808' },
    { status: 'Sold / Leased', count: scaleMetric(15, filters, 1), color: '#465466' },
    { status: 'Inactive / On Hold', count: scaleMetric(8, filters, 1), color: '#94A3B8' },
  ];

  const filteredVisits = SAMPLE_UPCOMING_VISITS.filter((v) => {
    if (filters.location !== 'ALL' && v.locality !== filters.location) return false;
    if (isAgent && v.assignedAgent !== user.displayName) return false;
    return true;
  });

  const filteredTasks = SAMPLE_TASKS.filter((task) => {
    if (isAgent && task.category === 'Unassigned Enquiry') return false;
    if (user.roleCode === 'ADMINISTRATOR' && task.category === 'Overdue Follow-up') return false;
    return true;
  });

  const filteredActivity = SAMPLE_ACTIVITIES.filter((act) => {
    if (isAgent && act.module === 'Administration') return false;
    return true;
  });

  return {
    isDemoData: true,
    dataSourceLabel: 'Illustrative Demo Data (PostgreSQL pending provisioning)',
    clientOrganization: 'Vaishnavi Realty',
    clientLocation: 'Kharadi, Pune, Maharashtra',
    roleScopeLabel,
    appliedFilters: filters,
    kpis,
    enquiryTrends,
    leadPipeline,
    propertyStatusDistribution,
    upcomingSiteVisits: filteredVisits,
    tasksRequiringAttention: filteredTasks,
    recentActivity: filteredActivity,
  };
}

export function getPreviewNotifications(user: AuthUser): DashboardNotification[] {
  const base: DashboardNotification[] = [
    {
      id: 'not-1',
      category: 'Follow-up Overdue',
      title: 'Overdue follow-up: Vikramaditya Joshi',
      detail: 'Budget confirmation call (FUP-2027-0311) was due yesterday.',
      timestamp: '1 day ago',
      severity: 'danger',
      targetRoute: '/follow-ups',
      unread: true,
    },
    {
      id: 'not-2',
      category: 'Site Visit Scheduled',
      title: 'Today 11:30 AM — Eon Waterfront 3 BHK',
      detail: 'Site visit SV-2027-0142 confirmed with Priya Patil.',
      timestamp: '2 hours ago',
      severity: 'info',
      targetRoute: '/site-visits',
      unread: true,
    },
    {
      id: 'not-3',
      category: 'New Assignment',
      title: 'Enquiry ENQ-2027-0518 awaiting assignment',
      detail: 'Inbound Kharadi 3 BHK purchase enquiry needs manager assignment.',
      timestamp: '3 hours ago',
      severity: 'warning',
      targetRoute: '/enquiries',
      unread: false,
    },
    {
      id: 'not-4',
      category: 'Transaction Milestone',
      title: 'Society NOC pending on TXN-2027-0049',
      detail: 'Operations milestone tracking requires confirmation.',
      timestamp: 'Yesterday',
      severity: 'success',
      targetRoute: '/transactions',
      unread: false,
    },
  ];

  if (user.roleCode === 'REAL_ESTATE_AGENT') {
    return base.filter((n) => n.id !== 'not-3');
  }
  if (user.roleCode === 'ADMINISTRATOR') {
    return [
      {
        id: 'not-admin-1',
        category: 'System Governance',
        title: 'PostgreSQL Cloud SQL provisioning pending',
        detail: 'Stage 1 uses isolated illustrative preview records until DB setup is authorized.',
        timestamp: 'Now',
        severity: 'warning',
        targetRoute: '/admin/configuration',
        unread: true,
      },
      ...base.slice(2),
    ];
  }
  return base;
}

export function searchPreviewRecords(
  user: AuthUser,
  permissions: PermissionCode[],
  query: string,
): GlobalSearchResultItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const categoryPermMap: Record<GlobalSearchResultItem['category'], PermissionCode> = {
    Property: 'property.read',
    Customer: 'customer.read',
    Enquiry: 'enquiry.read',
    Lead: 'lead.read',
    Opportunity: 'opportunity.read',
    Transaction: 'transaction.read',
  };

  return SAMPLE_SEARCH_INDEX.filter((item) => {
    const reqPerm = categoryPermMap[item.category];
    if (!permissions.includes(reqPerm)) return false;
    if (
      user.roleCode === 'REAL_ESTATE_AGENT' &&
      item.agentOnly &&
      item.agentOnly !== user.displayName
    ) {
      return false;
    }
    return (
      item.code.toLowerCase().includes(q) ||
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q)
    );
  }).map(({ agentOnly: _a, restrictedToAdmin: _r, ...clean }) => clean);
}

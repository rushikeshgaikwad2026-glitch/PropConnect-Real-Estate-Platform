export interface DashboardKpiCard {
  id: string;
  cardCode: string;
  label: string;
  value: number;
  sublabel: string;
  scopeNote: string;
  targetRoute: string;
  tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export interface EnquiryTrendPoint {
  month: string;
  newEnquiries: number;
  qualifiedLeads: number;
  closedLost: number;
}

export interface PipelineStagePoint {
  stage: string;
  count: number;
  sharePercent: number;
}

export interface PropertyStatusPoint {
  status: string;
  count: number;
  color: string;
}

export interface UpcomingVisitPreview {
  visitId: string;
  visitRef: string;
  scheduledAt: string;
  propertyCode: string;
  propertyTitle: string;
  locality: string;
  customerName: string;
  assignedAgent: string;
  status: 'Scheduled' | 'Confirmed' | 'Rescheduled';
}

export interface AttentionTaskPreview {
  taskId: string;
  category: 'Overdue Follow-up' | 'Unassigned Enquiry' | 'Milestone Due' | 'Incomplete Record';
  title: string;
  recordRef: string;
  dueLabel: string;
  priority: 'High' | 'Medium';
  targetRoute: string;
}

export interface RecentActivityPreview {
  activityId: string;
  timestamp: string;
  actorName: string;
  actorRole: string;
  actionSummary: string;
  recordRef: string;
  module: string;
}

export interface DashboardNotification {
  id: string;
  category: string;
  title: string;
  detail: string;
  timestamp: string;
  severity: 'info' | 'warning' | 'danger' | 'success';
  targetRoute: string;
  unread: boolean;
}

export interface DashboardPreviewResponse {
  isDemoData: true;
  dataSourceLabel: string;
  clientOrganization: string;
  clientLocation: string;
  roleScopeLabel: string;
  appliedFilters: {
    period: string;
    location: string;
    listingType: string;
  };
  kpis: DashboardKpiCard[];
  enquiryTrends: EnquiryTrendPoint[];
  leadPipeline: PipelineStagePoint[];
  propertyStatusDistribution: PropertyStatusPoint[];
  upcomingSiteVisits: UpcomingVisitPreview[];
  tasksRequiringAttention: AttentionTaskPreview[];
  recentActivity: RecentActivityPreview[];
}

export interface GlobalSearchResultItem {
  id: string;
  category:
    | 'Property'
    | 'Customer'
    | 'Enquiry'
    | 'Lead'
    | 'Opportunity'
    | 'Transaction';
  code: string;
  title: string;
  subtitle: string;
  status: string;
  targetRoute: string;
}

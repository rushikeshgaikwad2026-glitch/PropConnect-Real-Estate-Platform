import { Router } from 'express';
import {
  type AuthenticatedRequest,
  createRequireAuth,
  requirePermission,
} from '../middleware/auth.ts';
import { findPreviewUserById } from '../services/previewAuthService.ts';
import {
  getDashboardPreview,
  getPreviewNotifications,
  searchPreviewRecords,
} from '../services/previewDashboardService.ts';

export const dashboardRouter = Router();
const requireAuth = createRequireAuth(findPreviewUserById);

dashboardRouter.get(
  '/dashboard',
  requireAuth,
  requirePermission('dashboard.view'),
  (req: AuthenticatedRequest, res) => {
    const period = typeof req.query.period === 'string' ? req.query.period : undefined;
    const location = typeof req.query.location === 'string' ? req.query.location : undefined;
    const listingType =
      typeof req.query.listingType === 'string' ? req.query.listingType : undefined;

    const payload = getDashboardPreview(req.authUser!, {
      period,
      location,
      listingType,
    });
    res.json(payload);
  },
);

dashboardRouter.get('/notifications', requireAuth, (req: AuthenticatedRequest, res) => {
  res.json({
    isDemoData: true,
    notifications: getPreviewNotifications(req.authUser!),
  });
});

dashboardRouter.get('/search', requireAuth, (req: AuthenticatedRequest, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q : '';
  const results = searchPreviewRecords(
    req.authUser!,
    req.authPermissions ?? [],
    q,
  );
  res.json({
    isDemoData: true,
    query: q,
    results,
  });
});

// Protected administrative audit/user preview endpoint to verify backend RBAC enforcement
dashboardRouter.get(
  '/admin/rbac-check',
  requireAuth,
  requirePermission('user.manage'),
  (req: AuthenticatedRequest, res) => {
    res.json({
      authorized: true,
      role: req.authUser?.roleName,
      message: 'Backend RBAC verified: Administrator access granted.',
    });
  },
);

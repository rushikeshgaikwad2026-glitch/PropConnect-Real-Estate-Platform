import { useState } from 'react';
import { ArrowLeft, Database, FileText, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { StateNotice } from '../components/ui/StateNotice';
import { StatusBadge } from '../components/ui/StatusBadge';
import type { NavItemConfig } from '../config/navigation';
import { useAuth } from '../context/useAuth';
import { ApiError, apiRequest } from '../services/apiClient';

interface ModulePreviewPageProps {
  moduleConfig: NavItemConfig;
}

export function ModulePreviewPage({ moduleConfig }: ModulePreviewPageProps) {
  const navigate = useNavigate();
  const { token, user } = useAuth();
  const [rbacMessage, setRbacMessage] = useState<string | null>(null);
  const [rbacTone, setRbacTone] = useState<'info' | 'error'>('info');
  const [checkingRbac, setCheckingRbac] = useState(false);

  const handleTestBackendRbac = async () => {
    setCheckingRbac(true);
    setRbacMessage(null);
    try {
      const res = await apiRequest<{ message: string }>('/api/admin/rbac-check', {
        token,
      });
      setRbacTone('info');
      setRbacMessage(res.message);
    } catch (err) {
      setRbacTone('error');
      setRbacMessage(
        err instanceof ApiError
          ? `${err.code}: ${err.message}`
          : 'Backend authorization check failed.',
      );
    } finally {
      setCheckingRbac(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-lg border border-[#D7DDE5] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#778394]">
            <span className="font-mono-tabular font-medium text-[#245B91]">
              {moduleConfig.moduleCode}
            </span>
            <span aria-hidden="true">·</span>
            <span>{moduleConfig.group}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">
              {moduleConfig.screenIds.join(', ')}
            </span>
          </div>
          <h1 className="mt-1 text-2xl font-semibold text-[#17202A]">
            {moduleConfig.label}
          </h1>
          <p className="mt-1 text-sm text-[#465466]">{moduleConfig.description}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <StatusBadge label={moduleConfig.plannedStage} tone="info" />
          <Button
            variant="secondary"
            size="sm"
            icon={<ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />}
            onClick={() => navigate('/dashboard')}
          >
            Dashboard
          </Button>
        </div>
      </div>

      <StateNotice
        tone="warning"
        title="Stage 1 Scope Boundary — Module Scheduled for Subsequent Build Stage"
        description={`In Stage 1, this route is wired into the authenticated shell and protected by permission "${moduleConfig.requiredPermission}". Full CRUD workflows, domain forms, and PostgreSQL persistence will be implemented in ${moduleConfig.plannedStage} after database provisioning is authorized.`}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-[#D7DDE5] bg-white p-5">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-[#245B91]" aria-hidden="true" />
            <h2 className="text-base font-semibold text-[#17202A]">
              Documented Business Rules
            </h2>
          </div>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#465466]">
            {moduleConfig.businessRules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-[#D7DDE5] bg-white p-5">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-[#245B91]" aria-hidden="true" />
            <h2 className="text-base font-semibold text-[#17202A]">
              Authorization &amp; Persistence Readiness
            </h2>
          </div>
          <dl className="mt-3 space-y-2 text-xs">
            <div className="flex justify-between gap-4 border-b border-[#E5E9F0] pb-2">
              <dt className="text-[#778394]">Current User</dt>
              <dd className="font-medium text-[#17202A]">
                {user?.displayName} ({user?.roleName})
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E5E9F0] pb-2">
              <dt className="text-[#778394]">Required Permission</dt>
              <dd className="font-mono-tabular text-[#245B91]">
                {moduleConfig.requiredPermission}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#E5E9F0] pb-2">
              <dt className="text-[#778394]">Target Database</dt>
              <dd className="text-[#17202A]">PostgreSQL (Cloud SQL — Pending Authorization)</dd>
            </div>
          </dl>

          <div className="mt-4">
            <Button
              variant="secondary"
              size="sm"
              loading={checkingRbac}
              icon={<ShieldCheck className="h-3.5 w-3.5 text-[#245B91]" aria-hidden="true" />}
              onClick={handleTestBackendRbac}
            >
              Verify Backend Admin RBAC Check
            </Button>
            {rbacMessage ? (
              <div className="mt-3">
                <StateNotice
                  tone={rbacTone}
                  title="Server Authorization Response"
                  description={rbacMessage}
                />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

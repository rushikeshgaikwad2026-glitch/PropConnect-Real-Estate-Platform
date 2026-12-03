import { useEffect, useState, type FormEvent } from 'react';
import { Building2, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { StateNotice } from '../components/ui/StateNotice';
import { useAuth } from '../context/useAuth';
import { ApiError, apiRequest } from '../services/apiClient';
import type { AuthUser, RoleCode } from '../types/auth';

export function LoginPage() {
  const {
    isAuthenticated,
    isAuthenticating,
    loginWithCredentials,
    loginWithPreviewRole,
  } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTarget =
    (location.state as { from?: string } | null)?.from ?? '/dashboard';

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [previewAccounts, setPreviewAccounts] = useState<AuthUser[]>([]);
  const [forgotModalOpen, setForgotModalOpen] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTarget, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectTarget]);

  useEffect(() => {
    apiRequest<{ accounts: AuthUser[] }>('/api/auth/preview-accounts')
      .then((res) => setPreviewAccounts(res.accounts))
      .catch(() => setPreviewAccounts([]));
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    try {
      await loginWithCredentials(identifier, password);
      navigate(redirectTarget, { replace: true });
    } catch (err) {
      if (err instanceof ApiError) {
        setFormError(err.message);
      } else {
        setFormError('Unable to verify credentials. Please try again.');
      }
    }
  };

  const handlePreviewSignIn = async (roleCode: RoleCode) => {
    setFormError(null);
    try {
      await loginWithPreviewRole(roleCode);
      navigate(redirectTarget, { replace: true });
    } catch (err) {
      if (err instanceof ApiError) {
        setFormError(err.message);
      } else {
        setFormError('Unable to start Stage 1 preview session.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F5F8] flex flex-col justify-center px-4 py-10">
      <div className="mx-auto w-full max-w-4xl grid grid-cols-1 overflow-hidden rounded-xl border border-[#D7DDE5] bg-white lg:grid-cols-12">
        <div className="flex flex-col justify-between bg-[#142B4A] p-8 text-white lg:col-span-5">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#245B91] font-bold text-white">
                PC
              </div>
              <div>
                <div className="text-lg font-semibold tracking-tight">PropConnect</div>
                <div className="text-xs text-[#B8C7DC]">Vaishnavi Realty Operations</div>
              </div>
            </div>

            <h1 className="mt-8 text-2xl font-semibold leading-snug text-white">
              Residential Real Estate Consultancy Platform
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#D7E2F0]">
              Centralized internal operations for properties, owners, buyers, tenants, enquiries,
              site visits, negotiations, and transaction milestones.
            </p>
          </div>

          <div className="mt-8 space-y-2.5 border-t border-white/15 pt-5 text-xs text-[#B8C7DC]">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 shrink-0 text-[#89B4E0]" aria-hidden="true" />
              <span>Kharadi, Pune · Internal Staff Only</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#89B4E0]" aria-hidden="true" />
              <span>Backend-enforced RBAC across 4 operational roles</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 shrink-0 text-[#89B4E0]" aria-hidden="true" />
              <span>Stage 1 Foundation · PostgreSQL pending provisioning</span>
            </div>
          </div>
        </div>

        <div className="p-8 lg:col-span-7">
          <div>
            <h2 className="text-xl font-semibold text-[#17202A]">Internal Staff Sign In</h2>
            <p className="mt-1 text-xs text-[#778394]">
              Screen SCR-001 · Authorized Vaishnavi Realty personnel only
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {formError ? (
              <StateNotice
                tone="error"
                title="Authentication Notice"
                description={formError}
              />
            ) : null}

            <div>
              <label
                htmlFor="pc-login-id"
                className="block text-xs font-medium text-[#465466]"
              >
                Email Address or Username
              </label>
              <input
                id="pc-login-id"
                type="text"
                autoComplete="username"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="name@vaishnavirealty.demo"
                className="mt-1.5 h-10 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] placeholder:text-[#778394] focus:border-[#245B91] focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="pc-login-password"
                  className="block text-xs font-medium text-[#465466]"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(true)}
                  className="text-xs font-medium text-[#245B91] hover:underline focus-visible:outline-2 focus-visible:outline-[#245B91]"
                >
                  Forgot password?
                </button>
              </div>
              <input
                id="pc-login-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="mt-1.5 h-10 w-full rounded-md border border-[#D7DDE5] bg-white px-3 text-sm text-[#17202A] placeholder:text-[#778394] focus:border-[#245B91] focus:outline-none"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              loading={isAuthenticating}
              className="w-full"
            >
              Sign In
            </Button>
          </form>

          <div className="mt-7 border-t border-[#E5E9F0] pt-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold text-[#17202A]">
                Stage 1 Interactive Role Preview
              </h3>
              <span className="text-[11px] font-medium text-[#A96808]">
                Demo Preview Only
              </span>
            </div>
            <p className="mt-1 text-xs text-[#778394]">
              PostgreSQL and production authentication are not yet provisioned. Select a role
              below to evaluate role-aware navigation, backend RBAC, and the illustrative dashboard.
            </p>

            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {previewAccounts.map((acc) => (
                <button
                  key={acc.userId}
                  type="button"
                  disabled={isAuthenticating}
                  onClick={() => handlePreviewSignIn(acc.roleCode)}
                  className="flex flex-col rounded-md border border-[#D7DDE5] bg-[#FAFBFC] p-3 text-left transition-colors duration-150 hover:border-[#245B91] hover:bg-[#E8F1FA]/40 focus-visible:outline-2 focus-visible:outline-[#245B91] disabled:opacity-60"
                >
                  <span className="text-xs font-semibold text-[#17202A]">{acc.roleName}</span>
                  <span className="mt-0.5 text-[11px] text-[#465466]">{acc.displayName}</span>
                  <span className="mt-1 text-[11px] text-[#778394]">
                    {acc.agentCode ? `Agent Profile ${acc.agentCode}` : 'No Agent Profile'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Modal
        open={forgotModalOpen}
        onClose={() => setForgotModalOpen(false)}
        title="Password Recovery (SCR-002)"
        subtitle="Internal user account governance"
        footer={
          <Button variant="secondary" size="sm" onClick={() => setForgotModalOpen(false)}>
            Close
          </Button>
        }
      >
        <div className="flex items-start gap-3 text-xs leading-relaxed text-[#465466]">
          <KeyRound className="mt-0.5 h-5 w-5 shrink-0 text-[#245B91]" aria-hidden="true" />
          <div className="space-y-2">
            <p>
              Per PropConnect security policy (PC-SD-001 §14 &amp; PC-SD-010), public
              self-registration is disabled and internal password recovery is managed through
              authenticated administration or the authorized Firebase/Cloud SQL identity workflow.
            </p>
            <p>
              In Stage 1 preview mode, use one of the four Role Evaluation profiles on the login
              screen to verify RBAC behavior across screens and API routes.
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );
}

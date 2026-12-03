import type { ReactNode } from 'react';
import { AlertTriangle, Info, Lock } from 'lucide-react';
import { Button } from './Button';

interface StateNoticeProps {
  tone: 'info' | 'warning' | 'error' | 'denied';
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  children?: ReactNode;
}

const STYLES: Record<
  StateNoticeProps['tone'],
  { wrapper: string; iconColor: string; Icon: typeof Info }
> = {
  info: {
    wrapper: 'border-[#C5DCF6] bg-[#EAF2FC] text-[#17202A]',
    iconColor: 'text-[#2463A6]',
    Icon: Info,
  },
  warning: {
    wrapper: 'border-[#F6DB9B] bg-[#FFF3D8] text-[#17202A]',
    iconColor: 'text-[#A96808]',
    Icon: AlertTriangle,
  },
  error: {
    wrapper: 'border-[#F3C2C3] bg-[#FCEBEC] text-[#17202A]',
    iconColor: 'text-[#C0393B]',
    Icon: AlertTriangle,
  },
  denied: {
    wrapper: 'border-[#F3C2C3] bg-[#FCEBEC] text-[#17202A]',
    iconColor: 'text-[#C0393B]',
    Icon: Lock,
  },
};

export function StateNotice({
  tone,
  title,
  description,
  actionLabel,
  onAction,
  children,
}: StateNoticeProps) {
  const { wrapper, iconColor, Icon } = STYLES[tone];

  return (
    <div
      role={tone === 'error' || tone === 'denied' ? 'alert' : 'status'}
      className={`rounded-lg border p-4 ${wrapper}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${iconColor}`} aria-hidden="true" />
          <div>
            <h3 className="text-sm font-semibold text-[#17202A]">{title}</h3>
            <p className="mt-0.5 text-xs leading-relaxed text-[#465466]">{description}</p>
            {children ? <div className="mt-2">{children}</div> : null}
          </div>
        </div>
        {actionLabel && onAction ? (
          <div className="shrink-0">
            <Button variant="secondary" size="sm" onClick={onAction}>
              {actionLabel}
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

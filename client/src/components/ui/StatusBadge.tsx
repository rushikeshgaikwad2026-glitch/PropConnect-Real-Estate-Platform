import { AlertCircle, CheckCircle2, Clock, Info } from 'lucide-react';

export type StatusTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

interface StatusBadgeProps {
  label: string;
  tone?: StatusTone;
}

const TONE_MAP: Record<StatusTone, string> = {
  success: 'bg-[#E7F5ED] text-[#218653] border-[#BDE4CD]',
  warning: 'bg-[#FFF3D8] text-[#A96808] border-[#F6DB9B]',
  danger: 'bg-[#FCEBEC] text-[#C0393B] border-[#F3C2C3]',
  info: 'bg-[#EAF2FC] text-[#2463A6] border-[#C5DCF6]',
  neutral: 'bg-[#F3F5F8] text-[#465466] border-[#D7DDE5]',
};

export function StatusBadge({ label, tone = 'neutral' }: StatusBadgeProps) {
  const Icon =
    tone === 'success'
      ? CheckCircle2
      : tone === 'warning'
        ? Clock
        : tone === 'danger'
          ? AlertCircle
          : Info;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-xs font-medium whitespace-nowrap ${TONE_MAP[tone]}`}
    >
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

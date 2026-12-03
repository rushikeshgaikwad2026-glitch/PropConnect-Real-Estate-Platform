import { ArrowUpRight } from 'lucide-react';

interface SummaryCardProps {
  label: string;
  value: number;
  sublabel: string;
  cardCode: string;
  tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
  onClick?: () => void;
}

const VALUE_COLOR: Record<NonNullable<SummaryCardProps['tone']>, string> = {
  neutral: 'text-[#17202A]',
  primary: 'text-[#245B91]',
  success: 'text-[#218653]',
  warning: 'text-[#A96808]',
  danger: 'text-[#C0393B]',
};

export function SummaryCard({
  label,
  value,
  sublabel,
  cardCode,
  tone = 'neutral',
  onClick,
}: SummaryCardProps) {
  const content = (
    <div className="flex h-full flex-col justify-between gap-2 text-left">
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-medium text-[#465466]">{label}</span>
        {onClick ? (
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-[#778394] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#245B91]"
            aria-hidden="true"
          />
        ) : null}
      </div>
      <div className={`text-2xl font-semibold tabular-nums tracking-tight ${VALUE_COLOR[tone]}`}>
        {value.toLocaleString('en-IN')}
      </div>
      <div className="flex items-center justify-between gap-2 text-xs text-[#778394]">
        <span className="truncate">{sublabel}</span>
        <span className="font-mono-tabular text-[11px] text-[#778394] shrink-0">{cardCode}</span>
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="group w-full rounded-lg border border-[#D7DDE5] bg-white p-4 text-left transition-colors duration-150 hover:border-[#245B91] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245B91]"
      >
        {content}
      </button>
    );
  }

  return (
    <div className="rounded-lg border border-[#D7DDE5] bg-white p-4">{content}</div>
  );
}

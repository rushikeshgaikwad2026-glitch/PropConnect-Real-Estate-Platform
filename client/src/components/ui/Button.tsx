import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'danger';
type ButtonSize = 'sm' | 'md';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#245B91] text-white border border-[#245B91] hover:bg-[#1E3A5F] hover:border-[#1E3A5F] disabled:bg-[#93B0CE] disabled:border-[#93B0CE]',
  secondary:
    'bg-white text-[#17202A] border border-[#D7DDE5] hover:bg-[#FAFBFC] hover:border-[#B6C0CE] disabled:text-[#778394] disabled:bg-[#F3F5F8]',
  tertiary:
    'bg-transparent text-[#245B91] border border-transparent hover:bg-[#E8F1FA] disabled:text-[#778394]',
  danger:
    'bg-[#C0393B] text-white border border-[#C0393B] hover:bg-[#9E2B2D] disabled:bg-[#E29A9B]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  children,
  className = '',
  disabled,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center rounded-md font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245B91] disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {loading ? (
        <span
          className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      ) : (
        icon
      )}
      <span>{children}</span>
    </button>
  );
}

import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

export function Modal({
  open,
  title,
  subtitle,
  onClose,
  children,
  footer,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#17202A]/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pc-modal-title"
    >
      <div className="w-full max-w-lg rounded-lg border border-[#D7DDE5] bg-white">
        <div className="flex items-start justify-between gap-4 border-b border-[#D7DDE5] px-5 py-4">
          <div>
            <h2 id="pc-modal-title" className="text-base font-semibold text-[#17202A]">
              {title}
            </h2>
            {subtitle ? <p className="mt-0.5 text-xs text-[#778394]">{subtitle}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-md p-1.5 text-[#465466] hover:bg-[#F3F5F8] hover:text-[#17202A] focus-visible:outline-2 focus-visible:outline-[#245B91]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
        {footer ? (
          <div className="flex items-center justify-end gap-2 border-t border-[#D7DDE5] bg-[#FAFBFC] px-5 py-3">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}

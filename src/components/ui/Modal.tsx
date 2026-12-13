import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useEscape, useLockBodyScroll } from '../../hooks/useUi';
import { cn } from '../../utils/format';
import { Button } from './Button';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  wide?: boolean;
  footer?: ReactNode;
}

export const Modal = ({ open, onClose, title, children, wide, footer }: ModalProps) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  useEscape(onClose, open);
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    window.setTimeout(() => panelRef.current?.focus(), 30);
    return () => lastFocus.current?.focus();
  }, [open]);

  if (!open) return null;

  return createPortal(
    <>
      <div className="overlay" onClick={onClose} aria-hidden="true" />
      <div className="modal" role="presentation">
        <div
          ref={panelRef}
          className={cn('modal__panel', wide && 'modal__panel--wide')}
          role="dialog"
          aria-modal="true"
          aria-label={title ?? 'Dialog'}
          tabIndex={-1}
        >
          {title && (
            <div className="modal__head">
              <h2 className="modal__title">{title}</h2>
              <button className="icon-btn" onClick={onClose} aria-label="Close dialog">
                <X size={20} />
              </button>
            </div>
          )}
          <div className="modal__body">{children}</div>
          {footer && <div className="modal__head" style={{ borderBottom: 0, borderTop: '1px solid var(--line)' }}>{footer}</div>}
        </div>
      </div>
    </>,
    document.body,
  );
};

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  side?: 'left' | 'right';
}

export const Drawer = ({ open, onClose, title, children, footer, side = 'right' }: DrawerProps) => {
  useEscape(onClose, open);
  useLockBodyScroll(open);

  if (!open) return null;

  return createPortal(
    <>
      <div className="drawer-backdrop" onClick={onClose} aria-hidden="true" />
      <aside
        className={cn('drawer', side === 'left' && 'drawer--left')}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="drawer__head">
          <h2 className="modal__title">{title}</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close panel">
            <X size={20} />
          </button>
        </div>
        <div className="drawer__body">{children}</div>
        {footer && <div className="drawer__foot">{footer}</div>}
      </aside>
    </>,
    document.body,
  );
};

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onClose: () => void;
}

export const ConfirmDialog = ({ open, title, message, confirmLabel = 'Confirm', onConfirm, onClose }: ConfirmDialogProps) => (
  <Modal open={open} onClose={onClose} title={title}>
    <p className="muted" style={{ marginBottom: '1.5rem' }}>{message}</p>
    <div className="row gap-3" style={{ justifyContent: 'flex-end' }}>
      <Button variant="ghost" onClick={onClose}>Cancel</Button>
      <Button variant="danger" onClick={() => { onConfirm(); onClose(); }}>{confirmLabel}</Button>
    </div>
  </Modal>
);

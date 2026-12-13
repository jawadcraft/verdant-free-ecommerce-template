import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useToastStore } from '../../stores/useToastStore';

export const Toaster = () => {
  const { toasts, dismiss } = useToastStore();
  return (
    <div className="toast-viewport" aria-live="polite" aria-atomic="false">
      {toasts.map((t) => (
        <div key={t.id} className={`toast${t.tone === 'error' ? ' toast--error' : t.tone === 'info' ? ' toast--info' : ''}`} role="status">
          <span className="toast__icon" aria-hidden="true">
            {t.tone === 'error' ? <AlertCircle size={17} /> : t.tone === 'info' ? <Info size={17} /> : <CheckCircle2 size={17} />}
          </span>
          <div>
            <div className="toast__title">{t.title}</div>
            {t.description && <div className="toast__desc">{t.description}</div>}
          </div>
          <button className="toast__close" onClick={() => dismiss(t.id)} aria-label="Dismiss notification">
            <X size={15} />
          </button>
        </div>
      ))}
    </div>
  );
};

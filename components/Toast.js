'use client';
import Icon from './Icon';
import { useStore } from './store';

export default function Toast() {
  const { toast } = useStore();
  return (
    <div className="toast-region" aria-live="polite">
      {toast && (
        <div className={'toast toast-' + toast.tone} role="status">
          <span className="toast-icon"><Icon name={toast.tone === 'error' ? 'alert' : 'check'} size={18} /></span>
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

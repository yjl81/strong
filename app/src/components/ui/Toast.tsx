import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import { ToastItem } from '@/hooks/useToast';

interface ToastContainerProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export default function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return (
    <div className="fixed top-4 left-4 right-4 z-[80] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map(toast => (
          <Toast key={toast.id} toast={toast} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function Toast({ toast, onDismiss }: { toast: ToastItem; onDismiss: (id: string) => void }) {
  const icons = {
    success: <CheckCircle size={18} className="text-accent-green" />,
    error: <XCircle size={18} className="text-accent-red" />,
    info: <Info size={18} className="text-accent-blue" />,
  };

  const borders = {
    success: 'border-l-accent-green',
    error: 'border-l-accent-red',
    info: 'border-l-accent-blue',
  };

  return (
    <motion.div
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -20, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={`pointer-events-auto flex items-center gap-3 px-4 py-3 bg-bg-secondary rounded-lg shadow-elevated border-l-4 ${borders[toast.type]}`}
    >
      {icons[toast.type]}
      <p className="flex-1 text-sm text-text-primary">{toast.message}</p>
      <button onClick={() => onDismiss(toast.id)} className="text-text-tertiary hover:text-text-primary">
        <X size={14} />
      </button>
    </motion.div>
  );
}

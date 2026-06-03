import { ReactNode } from 'react';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export default function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="text-text-tertiary mb-3">
        {icon || <Inbox size={48} strokeWidth={1.5} />}
      </div>
      <h3 className="text-lg font-medium text-text-secondary mb-1">{title}</h3>
      {description && <p className="text-sm text-text-tertiary mb-4">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

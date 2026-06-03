import { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface PageLayoutProps {
  title: string;
  rightAction?: ReactNode;
  children: ReactNode;
  showBack?: boolean;
  className?: string;
  hideNav?: boolean;
}

export default function PageLayout({
  title,
  rightAction,
  children,
  showBack,
  className = '',
}: PageLayoutProps) {
  const navigate = useNavigate();

  return (
    <div className={`flex flex-col min-h-screen bg-bg-primary ${className}`}>
      <header className="sticky top-0 z-40 bg-bg-primary/95 backdrop-blur-sm border-b border-border-subtle">
        <div className="flex items-center justify-between h-14 px-4 max-w-lg mx-auto">
          <div className="flex items-center gap-3 flex-1">
            {showBack && (
              <button
                onClick={() => navigate(-1)}
                className="p-1 -ml-1 rounded-full active:bg-bg-tertiary transition-colors"
              >
                <ArrowLeft size={22} className="text-text-primary" />
              </button>
            )}
            <h1 className="text-lg font-semibold text-text-primary truncate">{title}</h1>
          </div>
          {rightAction && <div className="flex items-center">{rightAction}</div>}
        </div>
      </header>
      <main className="flex-1 overflow-y-auto pb-20">{children}</main>
    </div>
  );
}

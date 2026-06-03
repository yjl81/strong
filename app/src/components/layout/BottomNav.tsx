import { useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Dumbbell, UtensilsCrossed, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const tabs = [
  { path: '/dashboard', label: '仪表盘', icon: LayoutDashboard },
  { path: '/training', label: '训练', icon: Dumbbell },
  { path: '/diet', label: '饮食', icon: UtensilsCrossed },
  { path: '/body', label: '身体数据', icon: TrendingUp },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  // Hide nav on training today page
  if (location.pathname === '/training/today') return null;

  const activePath = tabs.find(t => location.pathname.startsWith(t.path))?.path || '/dashboard';

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 h-[60px] bg-bg-secondary border-t border-border-subtle">
      <div className="flex items-center justify-around h-full max-w-lg mx-auto">
        {tabs.map(tab => {
          const isActive = activePath === tab.path;
          const Icon = tab.icon;
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className="relative flex flex-col items-center justify-center w-16 h-full select-none"
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute -top-px left-2 right-2 h-[2px] bg-accent-green rounded-full"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <motion.div
                animate={{ y: isActive ? -2 : 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              >
                <Icon
                  size={24}
                  className={isActive ? 'text-accent-green' : 'text-text-tertiary'}
                  strokeWidth={isActive ? 2.5 : 1.5}
                />
              </motion.div>
              <span
                className={`text-[10px] mt-0.5 font-medium ${
                  isActive ? 'text-accent-green' : 'text-text-tertiary'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

import { ReactNode, useRef } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { useClickOutside } from '@/hooks/useClickOutside';

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  maxHeight?: string;
}

export default function BottomSheet({ isOpen, onClose, title, children, maxHeight = '85vh' }: BottomSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const startY = useRef(0);

  useClickOutside(sheetRef, onClose);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y > 100 || info.velocity.y > 500) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-black/60"
            onClick={onClose}
          />
          <motion.div
            ref={sheetRef}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.2}
            onDragStart={(_, info) => { startY.current = info.point.y; }}
            onDragEnd={handleDragEnd}
            style={{ maxHeight }}
            className="fixed bottom-0 left-0 right-0 z-[70] bg-bg-secondary rounded-t-radius-xl overflow-hidden flex flex-col"
          >
            <div className="flex flex-col items-center pt-3 pb-2 cursor-grab active:cursor-grabbing">
              <div className="w-9 h-1 rounded-full bg-bg-tertiary" />
              {title && <h3 className="mt-3 text-base font-semibold text-text-primary">{title}</h3>}
            </div>
            <div className="flex-1 overflow-y-auto p-4 pb-8">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

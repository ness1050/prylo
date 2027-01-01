import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useLocation, useOutlet } from 'react-router-dom';
import { useSmoothScroll } from './useSmoothScroll';
/** The page content, with a transition between pages. */
export default function Body() {
  const { pathname } = useLocation(), outlet = useOutlet();
  useSmoothScroll();
  return <main className="flex-1 py-4">
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        <motion.div key={pathname} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.35 }}>{outlet}</motion.div>
      </AnimatePresence>
    </MotionConfig>
  </main>;
}

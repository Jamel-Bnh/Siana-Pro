"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { usePathname } from "next/navigation";

type PageTransitionProviderProps = {
  children: React.ReactNode;
};

const EASE_SMOOTH = [0.16, 1, 0.3, 1] as const;

const pageVariants: Variants = {
  initial: {
    opacity: 0,
  },
  animate: {
    opacity: [0, 0.08, 0.35, 1],
    transition: {
      opacity: {
        duration: 0.74,
        ease: EASE_SMOOTH,
        times: [0, 0.2, 0.55, 1],
      },
    },
  },
  exit: {
    opacity: [1, 0.42, 0],
    transition: {
      opacity: {
        duration: 0.45,
        ease: EASE_SMOOTH,
        times: [0, 0.68, 1],
      },
    },
  },
};

export default function PageTransitionProvider({
  children,
}: PageTransitionProviderProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <div className="route-transition-stack">
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={pathname}
          className="route-transition-layer"
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
            style={{ willChange: "opacity" }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
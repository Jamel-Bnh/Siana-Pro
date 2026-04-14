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
    filter: "blur(6px)",
  },
  animate: {
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      opacity: {
        duration: 0.38,
        ease: EASE_SMOOTH,
      },
      filter: {
        duration: 0.48,
        ease: EASE_SMOOTH,
      },
    },
  },
  exit: {
    opacity: 0,
    filter: "blur(3px)",
    transition: {
      opacity: {
        duration: 0.24,
        ease: [0.4, 0, 1, 1],
      },
      filter: {
        duration: 0.26,
        ease: [0.4, 0, 1, 1],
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
          style={{ willChange: "opacity, filter" }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

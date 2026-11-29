"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion() === true;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={
          reduceMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 16, scale: 0.996 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={
          reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.998 }
        }
        transition={{ duration: reduceMotion ? 0.18 : 0.6, ease: EASE }}
        className="relative h-full w-full"
      >
        {!reduceMotion ? (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[9998] h-px w-full origin-left bg-ink/60"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.62, ease: EASE }}
          />
        ) : null}
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

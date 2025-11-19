"use client";

import { PropsWithChildren } from "react";
import { DELAY, useNavigationTransition } from "./context";
import { AnimatePresence, motion } from "framer-motion";

export default function Animate({ children }: PropsWithChildren) {
  const { pending } = useNavigationTransition();
  return (
    <AnimatePresence mode="wait">
      {!pending && (
        <motion.div
          className="flex-1"
          initial={{ opacity: 1, transform: "translateX(100%)" }}
          animate={{ opacity: 1, transform: "translateX(0)" }}
          exit={{ transform: "translateX(-100%)" }}
          transition={{ duration: 0.4, type: "tween" }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

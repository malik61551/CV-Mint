"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-white dark:bg-surface-dark"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="relative h-14 w-11 rounded-md border-2 border-navy-600 dark:border-mint-500">
              <div className="absolute inset-x-1.5 top-2 h-1 rounded-full bg-navy-100 dark:bg-white/10" />
              <div className="absolute inset-x-1.5 top-4 h-1 rounded-full bg-navy-100 dark:bg-white/10" />
              <div className="absolute inset-x-1.5 top-6 h-1 w-2/3 rounded-full bg-navy-100 dark:bg-white/10" />
              <motion.div
                initial={{ y: 0 }}
                animate={{ y: 44 }}
                transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-x-0 top-0 h-0.5 bg-mint-500 shadow-[0_0_10px_2px_rgba(16,185,129,0.6)]"
              />
            </div>
            <p className="font-display text-sm font-semibold tracking-wide text-navy-600 dark:text-mint-400">
              CV Mint
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

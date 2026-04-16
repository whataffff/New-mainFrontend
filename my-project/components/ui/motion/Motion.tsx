"use client"

import { motion } from "framer-motion";
import { ReactNode } from "react";

type MotionClientProps = {
  children: ReactNode;
  y: number;
  duration: number;
};

export default function MotionClient({ children, y, duration }: MotionClientProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

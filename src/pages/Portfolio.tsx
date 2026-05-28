import React from "react";
import { motion } from "framer-motion";
import { HoldingsTable } from "@/components/portfolio/HoldingsTable";

export function Portfolio() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >

      
      <HoldingsTable />
    </motion.div>
  );
}

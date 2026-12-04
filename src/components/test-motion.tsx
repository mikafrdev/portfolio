"use client";

import * as motion from "motion/react-client";

export default function TestMotion() {
  return (
    <div className="flex flex-col items-center gap-4 bg-background">
      <h2>Test Motion</h2>
      <motion.div
        className="w-10 h-10 mt-10 bg-[#3b82f6] border"
        animate={{ rotate: 360, scale: 2 }}
        transition={{ duration: 1, repeat: Infinity }}
      />
    </div>
  );
}

const box = {
  width: 100,
  height: 100,
  backgroundColor: "#3b82f6",
  borderRadius: 5,
};

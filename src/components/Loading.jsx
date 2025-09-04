import React from "react";
import { motion } from "framer-motion";

const Loading = () => {
  return (
    <div className="flex justify-center items-center h-screen bg-white">
      <motion.img
        src="/quickchoice.png"
        alt="QuickChoice"
        className="w-36"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 1,
          yoyo: Infinity, // effet de va-et-vient
          ease: "easeInOut",
        }}
      />
    </div>
  );
};

export default Loading;

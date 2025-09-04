import React, { useState } from "react";
import { motion } from "framer-motion";

export default function CoinFlip({ onFlip }) {
  const [flipping, setFlipping] = useState(false);

  const handleFlip = () => {
    if (flipping) return; // empêche de relancer en cours d'animation
    setFlipping(true);

    // Animation pendant 1.5s avant de donner le résultat
    setTimeout(() => {
      const result = Math.random() < 0.5 ? "Pile" : "Face";
      onFlip(result);
      setFlipping(false);
    }, 5000);
  };

  return (
    <button
      onClick={handleFlip}
      className="relative bg-purple-500 text-white px-6 py-3 rounded-lg text-lg font-semibold overflow-hidden"
    >
      {flipping ? (
        // Pièce animée
        <motion.div
          className="w-10 h-10 rounded-full bg-yellow-400 mx-auto"
          animate={{ rotateY: 360 }}
          transition={{ duration: 1.5, repeat: 1 }}
        />
      ) : (
        "GO!"
      )}
    </button>
  );
}

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";


export default function ResultModal({ result, onClose }) {
  return (
    <AnimatePresence>
      {result && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 15 }}
            className="relative bg-gradient-to-br from-purple-400 to-pink-500 p-8 rounded-3xl shadow-2xl text-center w-80 md:w-96"
          >
            {/* Bouton de fermeture */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white hover:text-gray-200"
            >
              <X size={24} />
            </button>

            <h2 className="text-3xl font-extrabold mb-4 text-white">
              🎉 Résultat
            </h2>
            <motion.p
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 150 }}
              className="text-3xl font-bold text-white"
            >
              {result}
            </motion.p>

            <button
              onClick={onClose}
              className="mt-6 bg-white text-purple-600 font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl hover:bg-gray-100 transition transform hover:scale-105"
            >
              Fermer
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

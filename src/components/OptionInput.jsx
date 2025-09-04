import React, { useState } from "react";
import { Plus } from "lucide-react";

export default function OptionInput({ options, setOptions }) {
  const [input, setInput] = useState("");

  const addOption = () => {
    if (input.trim()) {
      setOptions([...options, input.trim()]);
      setInput("");
    }
  };

  return (
   <div className="flex gap-3 mb-6">
    <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ajouter une option..."
        className="flex-1 border-2 border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
    />
    <button
        onClick={addOption}
        className="flex items-center gap-2 bg-gradient-to-r from-blue-400 to-blue-600 text-white font-semibold px-5 py-3 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition transform"
    >
        <Plus size={20} />
        Ajouter
    </button>
    </div>
  );
}

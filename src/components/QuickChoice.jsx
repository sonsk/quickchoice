import React, { useState } from "react";
import CoinFlip from "./CoinFlip";
import OptionInput from "./OptionInput";
import ResultModal from "./ResultModal";

export default function QuickChoice() {
  const [mode, setMode] = useState("choice"); // choice ou coin
  const [options, setOptions] = useState(["Pizza", "Tacos"]);
  const [result, setResult] = useState(null);
  const [animating, setAnimating] = useState(false);

  const handleRandomChoice = () => {
  if (options.length === 0) return;

  setAnimating(true);
  let i = 0;
  const interval = setInterval(() => {
    setResult(options[i % options.length]);
    i++;
  }, 100); // rapide pour faire défiler les options

  setTimeout(() => {
    clearInterval(interval);
    const randomIndex = Math.floor(Math.random() * options.length);
    setResult(options[randomIndex]);
    setAnimating(false);
  }, 5000); // suspense 1.5s
};

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl text-center">
       <h1 className="text-3xl md:text-4xl font-extrabold mb-6 text-gray-800">
            🎲 QuickChoice
        </h1>

        {/* Toggle Mode */}
        <div className="flex justify-center gap-4 mb-8">
            <button
            onClick={() => { setMode("choice"); setResult(null); }}
            className={`px-6 py-3 rounded-xl font-semibold transition transform ${
                mode === "choice"
                ? "bg-gradient-to-r from-blue-400 to-blue-600 text-white shadow-lg scale-105"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 hover:scale-105"
            }`}
            >
            Choix Multiple
            </button>
            <button
            onClick={() => { setMode("coin"); setResult(null); }}
            className={`px-6 py-3 rounded-xl font-semibold transition transform ${
                mode === "coin"
                ? "bg-gradient-to-r from-purple-400 to-pink-500 text-white shadow-lg scale-105"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 hover:scale-105"
            }`}
            >
            Pile ou Face
            </button>
        </div>

      {/* Mode Choix Multiple */}
      {mode === "choice" && (
        <>
          <OptionInput options={options} setOptions={setOptions} />
          <div className="flex flex-wrap gap-2 justify-center mb-4">
                {options.map((opt, i) => (
                    <div
                    key={i}
                    className="flex items-center bg-purple-100 text-purple-800 rounded-full px-4 py-2 shadow hover:shadow-lg transition"
                    >
                    <span>{opt}</span>
                    <button
                        onClick={() => setOptions(options.filter((_, index) => index !== i))}
                        className="ml-2 text-red-500 font-bold hover:text-red-700"
                    >
                        &times;
                    </button>
                    </div>
                ))}
            </div>

          <button
            onClick={handleRandomChoice}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition transform hover:scale-105"
            >
            GO!
        </button>
        </>
      )}

      {/* Mode Pile ou Face */}
      {mode === "coin" && <CoinFlip onFlip={setResult} />}

      {/* Résultat */}
      <ResultModal result={result} onClose={() => setResult(null)} />
    </div>
  );
}

import React from "react";

export default function QuickChoiceLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-100 to-purple-50">
      {/* Header */}
      <header className="text-center py-6">
        <h1 className="text-4xl font-bold text-purple-700">QuickChoice</h1>
        <p className="text-purple-500 mt-2">Choisis facilement et rapidement !</p>
      </header>

      {/* Contenu principal */}
      <main className="flex-1 flex items-center justify-center p-6">
        {children}
      </main>

      {/* Footer / signature */}
      <footer className="text-center py-4 border-t border-purple-200 text-purple-600">
        © 2025–{new Date().getFullYear()} Steve Sonfack Kemdong — Built with ❤️ and React
      </footer>
    </div>
  );
}

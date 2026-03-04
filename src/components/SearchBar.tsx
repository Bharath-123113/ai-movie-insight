"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface SearchBarProps {
  onSearch: (imdbId: string) => void;
  isLoading: boolean;
}

export default function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    // Clear previous errors
    setError("");

    // Validate empty input
    if (!input.trim()) {
      setError("Please enter an IMDb ID");
      return;
    }

    // Validate format
    if (!input.trim().startsWith("tt")) {
      setError("IMDb ID must start with 'tt' (e.g., tt0133093)");
      return;
    }

    onSearch(input.trim());
  };

  // Allow search on Enter key press
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter IMDb ID (e.g., tt0133093)"
          disabled={isLoading}
          className="flex-1 px-5 py-4 rounded-xl bg-white/10 border border-white/20 
          text-white placeholder-white/50 outline-none focus:border-blue-400 
          focus:ring-2 focus:ring-blue-400/30 transition-all duration-300 text-lg"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSubmit}
          disabled={isLoading}
          className="px-8 py-4 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-500/50 
          text-white font-semibold rounded-xl transition-all duration-300 text-lg
          shadow-lg shadow-blue-500/30"
        >
          {isLoading ? "Searching..." : "Search"}
        </motion.button>
      </div>

      {/* Error message */}
      {error && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-red-400 mt-2 text-sm ml-1"
        >
          ⚠️ {error}
        </motion.p>
      )}
    </motion.div>
  );
}
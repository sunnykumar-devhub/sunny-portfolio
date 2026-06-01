"use client";

import React from "react";
import { Search, X } from "lucide-react";

interface ProjectSearchProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const ProjectSearch: React.FC<ProjectSearchProps> = ({
  searchQuery,
  setSearchQuery,
}) => {
  return (
    <div className="relative max-w-md mx-auto w-full group">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-stone-400 group-focus-within:text-indigo-500 transition-colors">
        <Search className="h-5 w-5" />
      </div>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search projects by name, description, or stack..."
        className="w-full rounded-2xl border border-stone-200 bg-white/40 pl-12 pr-10 py-3 text-sm placeholder-stone-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 transition-all dark:border-stone-850 dark:bg-stone-900/40 glass-card"
      />
      {searchQuery && (
        <button
          onClick={() => setSearchQuery("")}
          className="absolute inset-y-0 right-4 flex items-center text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 cursor-pointer"
          aria-label="Clear search terms"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

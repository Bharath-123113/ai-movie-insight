"use client";

import { motion } from "framer-motion";

export default function LoadingSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-4xl mx-auto mt-10"
    >
      <div className="bg-white/10 rounded-2xl p-6 border border-white/20">
        <div className="flex flex-col md:flex-row gap-6">
          
          {/* Poster skeleton */}
          <div className="w-full md:w-48 h-72 bg-white/20 rounded-xl animate-pulse" />

          {/* Details skeleton */}
          <div className="flex-1 flex flex-col gap-4">
            {/* Title */}
            <div className="h-8 bg-white/20 rounded-lg animate-pulse w-3/4" />
            {/* Genre & Runtime */}
            <div className="h-4 bg-white/20 rounded-lg animate-pulse w-1/2" />
            {/* Rating */}
            <div className="h-4 bg-white/20 rounded-lg animate-pulse w-1/4" />
            {/* Plot lines */}
            <div className="h-4 bg-white/20 rounded-lg animate-pulse w-full" />
            <div className="h-4 bg-white/20 rounded-lg animate-pulse w-full" />
            <div className="h-4 bg-white/20 rounded-lg animate-pulse w-2/3" />
            {/* Cast */}
            <div className="h-4 bg-white/20 rounded-lg animate-pulse w-3/4" />
          </div>
        </div>

        {/* Sentiment skeleton */}
        <div className="mt-6 border-t border-white/20 pt-6 flex flex-col gap-3">
          <div className="h-6 bg-white/20 rounded-lg animate-pulse w-1/3" />
          <div className="h-4 bg-white/20 rounded-lg animate-pulse w-full" />
          <div className="h-4 bg-white/20 rounded-lg animate-pulse w-5/6" />
        </div>
      </div>
    </motion.div>
  );
}
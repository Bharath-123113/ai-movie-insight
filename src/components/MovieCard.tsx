"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SentimentBadge from "./SentimentBadge";
import { MovieData } from "@/lib/omdb";
import { SentimentResult } from "@/lib/openai";

interface MovieCardProps {
  movie: MovieData;
  sentiment: SentimentResult | null;
  sentimentLoading: boolean;
}

export default function MovieCard({
  movie,
  sentiment,
  sentimentLoading,
}: MovieCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-4xl mx-auto mt-10"
    >
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 
      border border-white/20 shadow-2xl">
        
        <div className="flex flex-col md:flex-row gap-6">
          
          {/* Movie Poster */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full md:w-48 flex-shrink-0"
          >
            {movie.Poster && movie.Poster !== "N/A" ? (
              <Image
                src={movie.Poster}
                alt={movie.Title}
                width={192}
                height={288}
                className="rounded-xl w-full object-cover shadow-lg"
              />
            ) : (
              <div className="w-full h-72 bg-white/20 rounded-xl flex 
              items-center justify-center text-white/50">
                No Poster
              </div>
            )}
          </motion.div>

          {/* Movie Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex-1 flex flex-col gap-3"
          >
            {/* Title */}
            <h2 className="text-3xl font-bold text-white">{movie.Title}</h2>

            {/* Genre & Runtime */}
            <p className="text-blue-300 text-sm font-medium">
              {movie.Genre} • {movie.Runtime}
            </p>

            {/* Year, Rating, Director */}
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 
              text-blue-300 rounded-full text-sm">
                📅 {movie.Year}
              </span>
              <span className="px-3 py-1 bg-yellow-500/20 border border-yellow-500/30 
              text-yellow-300 rounded-full text-sm">
                ⭐ {movie.imdbRating}/10
              </span>
              <span className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 
              text-purple-300 rounded-full text-sm">
                🎬 {movie.Rated}
              </span>
            </div>

            {/* Director */}
            <p className="text-white/70 text-sm">
              <span className="text-white font-semibold">Director:</span>{" "}
              {movie.Director}
            </p>

            {/* Cast */}
            <p className="text-white/70 text-sm">
              <span className="text-white font-semibold">Cast:</span>{" "}
              {movie.Actors}
            </p>

            {/* Plot */}
            <p className="text-white/80 text-sm leading-relaxed mt-1">
              <span className="text-white font-semibold">Plot:</span>{" "}
              {movie.Plot}
            </p>
          </motion.div>
        </div>

        {/* AI Sentiment Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-6 border-t border-white/20 pt-6"
        >
          <h3 className="text-xl font-bold text-white mb-3">
            🤖 AI Audience Sentiment
          </h3>

          {sentimentLoading ? (
            <div className="flex flex-col gap-3">
              <div className="h-4 bg-white/20 rounded-lg animate-pulse w-full" />
              <div className="h-4 bg-white/20 rounded-lg animate-pulse w-5/6" />
              <div className="h-4 bg-white/20 rounded-lg animate-pulse w-1/4" />
            </div>
          ) : sentiment ? (
            <div className="flex flex-col gap-4">
              {/* Sentiment Badge */}
              <SentimentBadge sentiment={sentiment.sentiment} />

              {/* AI Summary */}
              <p className="text-white/80 text-sm leading-relaxed">
                {sentiment.summary}
              </p>

              {/* Reasons */}
              <div className="flex flex-col gap-2">
                <p className="text-white font-semibold text-sm">
                  Key Insights:
                </p>
                {sentiment.reasons.map((reason, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="flex items-start gap-2 text-white/70 text-sm"
                  >
                    <span className="text-blue-400 mt-0.5">→</span>
                    <span>{reason}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          ) : null}
        </motion.div>
      </div>
    </motion.div>
  );
}
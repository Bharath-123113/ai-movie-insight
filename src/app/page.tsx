"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SearchBar from "@/components/SearchBar";
import MovieCard from "@/components/MovieCard";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import { MovieData } from "@/lib/omdb";
import { SentimentResult } from "@/lib/openai";

export default function Home() {
  const [movie, setMovie] = useState<MovieData | null>(null);
  const [sentiment, setSentiment] = useState<SentimentResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [sentimentLoading, setSentimentLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (imdbId: string) => {
    // Reset previous results
    setError("");
    setMovie(null);
    setSentiment(null);
    setIsLoading(true);

    try {
      // Step 1: Fetch movie details
      const movieRes = await fetch(`/api/movie?id=${imdbId}`);
      const movieData = await movieRes.json();

      if (!movieRes.ok) {
        setError(movieData.error || "Movie not found");
        return;
      }

      setMovie(movieData);
      setIsLoading(false);

      // Step 2: Fetch AI sentiment separately
      setSentimentLoading(true);
      const sentimentRes = await fetch("/api/sentiment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: movieData.Title,
          plot: movieData.Plot,
          rating: movieData.imdbRating,
          actors: movieData.Actors,
        }),
      });

      const sentimentData = await sentimentRes.json();

      if (sentimentRes.ok) {
        setSentiment(sentimentData);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
      setSentimentLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-950 
    to-gray-900 px-4 py-16">
      
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
          🎬 Movie
          <span className="text-blue-400"> Insight</span>
        </h1>
        <p className="text-white/60 text-lg max-w-xl mx-auto">
          Enter an IMDb movie ID to get details, cast, ratings and 
          AI-powered audience sentiment analysis
        </p>
      </motion.div>

      {/* Search Bar */}
      <SearchBar onSearch={handleSearch} isLoading={isLoading} />

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full max-w-2xl mx-auto mt-6 p-4 bg-red-500/20 
          border border-red-500/30 rounded-xl text-red-400 text-center"
        >
          ⚠️ {error}
        </motion.div>
      )}

      {/* Loading Skeleton */}
      {isLoading && <LoadingSkeleton />}

      {/* Movie Card */}
      {movie && !isLoading && (
        <MovieCard
          movie={movie}
          sentiment={sentiment}
          sentimentLoading={sentimentLoading}
        />
      )}

      {/* Footer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-center text-white/30 text-sm mt-16"
      >
        Powered by OMDB API & OpenAI
      </motion.p>
    </main>
  );
}
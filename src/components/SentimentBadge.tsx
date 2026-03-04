"use client";

import { motion } from "framer-motion";

interface SentimentBadgeProps {
  sentiment: "positive" | "mixed" | "negative";
}

export default function SentimentBadge({ sentiment }: SentimentBadgeProps) {
  // Define colors and icons for each sentiment type
  const config = {
    positive: {
      bg: "bg-green-500/20",
      border: "border-green-500/50",
      text: "text-green-400",
      icon: "😊",
      label: "Positive",
    },
    mixed: {
      bg: "bg-yellow-500/20",
      border: "border-yellow-500/50",
      text: "text-yellow-400",
      icon: "😐",
      label: "Mixed",
    },
    negative: {
      bg: "bg-red-500/20",
      border: "border-red-500/50",
      text: "text-red-400",
      icon: "😞",
      label: "Negative",
    },
  };

  const { bg, border, text, icon, label } = config[sentiment];

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full 
      border ${bg} ${border} ${text} font-semibold text-sm`}
    >
      <span>{icon}</span>
      <span>Audience Sentiment: {label}</span>
    </motion.div>
  );
}
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Movie Insight - AI Powered Movie Analysis",
  description:
    "Enter an IMDb movie ID to get details, cast, ratings and AI-powered audience sentiment analysis",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

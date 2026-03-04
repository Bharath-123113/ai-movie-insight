import { NextRequest, NextResponse } from "next/server";
import { fetchMovie } from "@/lib/omdb";

export async function GET(request: NextRequest) {
  // Get IMDb ID from URL query params
  const searchParams = request.nextUrl.searchParams;
  const imdbId = searchParams.get("id");

  // Validate input
  if (!imdbId) {
    return NextResponse.json(
      { error: "IMDb ID is required" },
      { status: 400 }
    );
  }

  // Validate IMDb ID format (should start with tt)
  if (!imdbId.startsWith("tt")) {
    return NextResponse.json(
      { error: "Invalid IMDb ID format. It should start with 'tt' (e.g., tt0133093)" },
      { status: 400 }
    );
  }

  try {
    const movie = await fetchMovie(imdbId);

    // OMDB returns Response: "False" if movie not found
    if (movie.Response === "False") {
      return NextResponse.json(
        { error: movie.Error || "Movie not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(movie);
  } catch (error) {
    console.error("Movie fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch movie data" },
      { status: 500 }
    );
  }
}
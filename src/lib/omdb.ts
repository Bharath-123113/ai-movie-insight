// Fetches movie data from OMDB API
export interface MovieData {
  Title: string;
  Year: string;
  Rated: string;
  Plot: string;
  Poster: string;
  imdbRating: string;
  Actors: string;
  Director: string;
  Genre: string;
  Runtime: string;
  imdbID: string;
  Response: string;
  Error?: string;
}

export async function fetchMovie(imdbId: string): Promise<MovieData> {
  const apiKey = process.env.OMDB_API_KEY;
  const res = await fetch(
    `https://www.omdbapi.com/?i=${imdbId}&apikey=${apiKey}&plot=full`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch movie data");
  }

  const data = await res.json();
  return data;
}
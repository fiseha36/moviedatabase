import React, { useEffect, useState } from "react";
import SlideShow from "../SlideShow/SlideShow";
import apiInstance from "../../Utility/apiInstance";

// Step 6: fetch the AI + TMDB combined recommendation list from the backend
// and hand it straight to SlideShow (same shape as the other TMDB rows).
function Recommendations() {
  const [movies, setMovies] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchRecommendations = async () => {
      if (!localStorage.getItem("token")) return; // only for logged-in users

      try {
        const res = await apiInstance.get("/recommendations");
        setMovies(res.data.movies || []);
        setMessage(res.data.message || "");
      } catch (error) {
        console.log("Failed to load recommendations:", error);
      }
    };

    fetchRecommendations();
  }, []);

  if (!localStorage.getItem("token")) return null;
  if (movies.length === 0) return null; // hide the row until there's something to show

  return <SlideShow title="Recommended For You" movies={movies} />;
}

export default Recommendations;

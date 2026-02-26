import React, { useEffect, useState } from "react";
import MovieCard from "./components/MovieCard";
import Navbar from "./components/Navbar";
import "./App.css";

const API_KEY = "402564ec3f461182644ec5208b651526";

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");

  const fetchMovies = async (url) => {
    const res = await fetch(url);
    const data = await res.json();
    setMovies(data.results);
  };

  useEffect(() => {
    fetchMovies(
      `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`
    )
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchMovies(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${search}`
    );
    setSearch("");
  };

  return (
    <div>
      <Navbar search={search} setSearch={setSearch} handleSearch={handleSearch} />

      <div className="movie-container">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default App;
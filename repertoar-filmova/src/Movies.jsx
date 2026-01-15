import React, { useState } from "react";
import Movie from "./Movie";
import { set } from "react-hook-form";
import MovieForm from "./MovieForm";

const moviesListInitial = [
  {
    title: "Captain America - The First Avenger",
    hall: 2,
    price: 350,
    poster: "https://m.media-amazon.com/images/I/51Xp+8qDCbL._AC_UF350,350_QL50_.jpg"
  },
  {
    title: "The Papillon",
    hall: 1,
    price: 300,
    poster: "https://m.media-amazon.com/images/M/MV5BMjIxMTMyOTE2NF5BMl5BanBnXkFtZTgwMDYyNzY1NTM@._V1_.jpg"
  },
  {
    title: "The Lost City of Z",
    hall: 5,
    price: 350,
    poster: "https://m.media-amazon.com/images/M/MV5BZmU2ODIyMWItMjU3Zi00ZmVhLWIyNDAtMWE5OWU2ZDExMGFiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
  },
  {
    title: "Klaus",
    hall: 3,
    poster: "https://m.media-amazon.com/images/I/7128yjOjl9L.jpg"
  },
  {
    title: "Bullet Train",
    poster: "https://m.media-amazon.com/images/I/71INz6LX8aL._AC_UF894,1000_QL80_.jpg"
  }
];

const Movies = () => {
  const [movieList, setMovieList] = useState(moviesListInitial);
  const [editingMovie, setEditingMovie] = useState(null);
  const today = new Date().toLocaleDateString("sr-RS");

  const handleAddMovie = (newMovie) => {
    setMovieList([newMovie, ...movieList]);
  };

  const handleUpdateMovie = (updatedMovie) => {
    setMovieList(movieList.map(m => m.id ===updatedMovie.id ? updatedMovie : m));
    setEditingMovie(null);
  };

  return (
    <div className="home-page">
      <h1>Repertoar za danas ({today})</h1>

      <MovieForm
        onMovieAdded={handleAddMovie}
        editingMovie={editingMovie}
        onMovieUpdated={handleUpdateMovie}
      />

      {movieList.map((movie, index) => (
        <div key={movie.id || index}>
        <Movie {...movie} />
        <button className="edit-btn" onClick={() => setEditingMovie(movie)}>Izmijeni</button>
        </div>
      ))}
    </div>
  )
}
export default Movies;
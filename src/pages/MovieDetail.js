import React from "react";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchMovie } from "../services/tmdb";
import ReviewForm from "../components/ReviewForm";
import ReviewList from "../components/ReviewList";
import { useAuth } from "../context/AuthContext";

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const { currentUser } = useAuth();

  useEffect(() => {
    fetchMovie(id).then(setMovie);
  }, [id]);

  if (!movie)
    return React.createElement("div", { className: "text-center" }, "Loading...");

  return React.createElement(
    "div",
    null,
    React.createElement(
      "div",
      { className: "row mb-4" },
      React.createElement(
        "div",
        { className: "col-md-4" },
        React.createElement("img", {
          src: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
          alt: movie.title,
          className: "img-fluid rounded",
        })
      ),
      React.createElement(
        "div",
        { className: "col-md-8" },
        React.createElement("h1", null, movie.title),
        React.createElement("p", null, React.createElement("strong", null, "Release:"), " ", movie.release_date),
        React.createElement("p", null, React.createElement("strong", null, "TMDB Rating:"), ` ${movie.vote_average?.toFixed(1)} / 10`),
        React.createElement("p", null, movie.overview)
      )
    ),
    currentUser
      ? React.createElement(ReviewForm, {
          movieId: id,
          onAdded: () => window.location.reload(),
        })
      : React.createElement(
          "p",
          { className: "alert alert-info" },
          "Please ",
          React.createElement("a", { href: "/login" }, "login"),
          " to write a review."
        ),
    React.createElement(ReviewList, { movieId: id })
  );
}
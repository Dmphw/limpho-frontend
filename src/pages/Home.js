import React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchPopular } from "../services/tmdb";

export default function Home() {
  const [movies, setMovies] = useState([]); // ← always an array
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchPopular(page);
      // ← Extract `results` array from TMDB response
      const newMovies = data.results || [];
      setMovies((prev) =>
        page === 1 ? newMovies : [...prev, ...newMovies]
      );
    } catch (err) {
      console.error("Failed to load movies:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, [page]);

  return React.createElement(
    "div",
    null,
    React.createElement("h2", { className: "mb-4" }, "Popular Movies"),
    React.createElement(
      "div",
      { className: "row" },
      movies.map((m) =>
        React.createElement(
          "div",
          { key: m.id, className: "col-md-3 col-sm-6 mb-4" },
          React.createElement(
            Link,
            { to: `/movie/${m.id}`, className: "text-decoration-none text-dark" },
            React.createElement(
              "div",
              { className: "card h-100 shadow-sm" },
              React.createElement("img", {
                src: `https://image.tmdb.org/t/p/w500${m.poster_path}`,
                className: "card-img-top",
                alt: m.title,
              }),
              React.createElement(
                "div",
                { className: "card-body d-flex flex-column" },
                React.createElement("h6", { className: "card-title" }, m.title),
                React.createElement(
                  "p",
                  { className: "text-muted small" },
                  "Rating: ", m.vote_average?.toFixed(1)
                )
              )
            )
          )
        )
      )
    ),
    React.createElement(
      "div",
      { className: "d-flex justify-content-center mt-4" },
      React.createElement(
        "button",
        {
          className: "btn btn-outline-primary",
          onClick: () => setPage((p) => p + 1),
          disabled: loading,
        },
        loading ? "Loading..." : "Load More"
      )
    )
  );
}
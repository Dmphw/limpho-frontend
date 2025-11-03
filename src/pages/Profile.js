// src/pages/Profile.js
import React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteReview } from "../services/api";
import { useAuth } from "../context/AuthContext";
import EditReviewModal from "../components/EditReviewModal";

export default function Profile() {
  const { currentUser } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);

  const loadMyReviews = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:5000/api/reviews");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const all = await res.json();
      setReviews(all.filter((r) => r.userEmail === currentUser.email));
    } catch (err) {
      setError("Failed to load reviews.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser) loadMyReviews();
  }, [currentUser]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete?")) return;
    await deleteReview(id);
    loadMyReviews();
  };

  const handleEdit = (review) => setEditing(review);
  const closeModal = () => setEditing(null);

  if (!currentUser)
    return React.createElement(
      "p",
      null,
      "Please ",
      React.createElement(Link, { to: "/login" }, "login"),
      "."
    );

  if (loading) return React.createElement("p", null, "Loading...");

  if (error) return React.createElement("p", { className: "text-danger" }, error);

  return React.createElement(
    "div",
    null,
    React.createElement("h3", null, "My Reviews"),
    reviews.length === 0
      ? React.createElement("p", null, "No reviews yet.")
      : React.createElement(
          "div",
          { className: "row" },
          reviews.map((r) =>
            React.createElement(
              "div",
              { key: r.id, className: "col-md-6 mb-3" },
              React.createElement(
                "div",
                { className: "card h-100" },
                React.createElement(
                  "div",
                  { className: "card-body" },
                  React.createElement(
                    "h6",
                    null,
                    React.createElement(Link, { to: `/movie/${r.movieId}` }, `Movie ID: ${r.movieId}`)
                  ),
                  React.createElement("p", null, React.createElement("strong", null, "Rating:"), ` ${r.rating}/10`),
                  React.createElement("p", null, r.comment),
                  React.createElement(
                    "div",
                    { className: "btn-group" },
                    React.createElement(
                      "button",
                      {
                        className: "btn btn-sm btn-outline-primary",
                        onClick: () => handleEdit(r),
                      },
                      "Edit"
                    ),
                    React.createElement(
                      "button",
                      {
                        className: "btn btn-sm btn-danger",
                        onClick: () => handleDelete(r.id),
                      },
                      "Delete"
                    )
                  )
                )
              )
            )
          )
        ),
    editing &&
      React.createElement(EditReviewModal, {
        review: editing,
        onClose: closeModal,
        onUpdated: loadMyReviews,
      })
  );
}
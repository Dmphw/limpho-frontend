// src/components/ReviewList.js
import React from "react";
import { useEffect, useState } from "react";
import { getReviewsByMovie, deleteReview } from "../services/api";
import { useAuth } from "../context/AuthContext";
import EditReviewModal from "./EditReviewModal";

export default function ReviewList({ movieId }) {
  const [reviews, setReviews] = useState([]);
  const [editing, setEditing] = useState(null); // { id, ...review }
  const { currentUser } = useAuth();

  const load = async () => {
    const res = await getReviewsByMovie(movieId);
    setReviews(res.data);
  };

  useEffect(() => {
    load();
  }, [movieId]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this review?")) return;
    await deleteReview(id);
    load();
  };

  const handleEdit = (review) => {
    setEditing(review);
  };

  const closeModal = () => setEditing(null);

  if (reviews.length === 0)
    return React.createElement("p", { className: "text-muted" }, "No reviews yet.");

  return React.createElement(
    "div",
    null,
    React.createElement(
      "h5",
      { className: "mb-3" },
      `${reviews.length} Review${reviews.length > 1 ? "s" : ""}`
    ),
    reviews.map((r) =>
      React.createElement(
        "div",
        { key: r.id, className: "border p-3 mb-3 rounded" },
        React.createElement(
          "div",
          { className: "d-flex justify-content-between align-items-start" },
          React.createElement(
            "div",
            null,
            React.createElement("strong", null, r.userEmail),
            React.createElement(
              "span",
              { className: "badge bg-warning text-dark ms-2" },
              `${r.rating}/10`
            )
          ),
          currentUser && currentUser.email === r.userEmail
            ? React.createElement(
                "div",
                null,
                React.createElement(
                  "button",
                  {
                    className: "btn btn-sm btn-outline-primary me-1",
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
            : null
        ),
        React.createElement("p", { className: "mt-2 mb-0" }, r.comment)
      )
    ),
    editing &&
      React.createElement(EditReviewModal, {
        review: editing,
        onClose: closeModal,
        onUpdated: load,
      })
  );
}
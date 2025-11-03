import React from "react";
import { useState } from "react";
import { createReview } from "../services/api";

export default function ReviewForm({ movieId, onAdded }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createReview({ movieId, rating: Number(rating), comment });
      setComment("");
      setRating(5);
      onAdded?.();
    } catch {
      alert("Failed to submit review");
    }
    setLoading(false);
  };

  return React.createElement(
    "form",
    { onSubmit: submit, className: "card p-3 mb-4" },
    React.createElement("h5", { className: "card-title" }, "Write a Review"),
    React.createElement(
      "div",
      { className: "mb-3" },
      React.createElement(
        "label",
        { className: "form-label" },
        `Rating: ${rating} / 10`
      ),
      React.createElement("input", {
        type: "range",
        className: "form-range",
        min: 1,
        max: 10,
        value: rating,
        onChange: (e) => setRating(e.target.value),
      })
    ),
    React.createElement(
      "div",
      { className: "mb-3" },
      React.createElement("textarea", {
        className: "form-control",
        rows: 3,
        placeholder: "Your thoughts...",
        value: comment,
        onChange: (e) => setComment(e.target.value),
        required: true,
      })
    ),
    React.createElement(
      "button",
      {
        type: "submit",
        className: "btn btn-primary",
        disabled: loading,
      },
      loading ? "Submitting..." : "Submit"
    )
  );
}
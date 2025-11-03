// src/components/EditReviewModal.js
import React from "react";
import { useState } from "react";
import { updateReview } from "../services/api";

export default function EditReviewModal({ review, onClose, onUpdated }) {
  const [rating, setRating] = useState(review.rating);
  const [comment, setComment] = useState(review.comment);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateReview(review.id, { rating: Number(rating), comment });
      onUpdated?.();
      onClose();
    } catch (err) {
      alert("Failed to update review");
    }
    setLoading(false);
  };

  return React.createElement(
    "div",
    { className: "modal d-block", style: { backgroundColor: "rgba(0,0,0,0.5)" } },
    React.createElement(
      "div",
      { className: "modal-dialog" },
      React.createElement(
        "div",
        { className: "modal-content" },
        React.createElement(
          "div",
          { className: "modal-header" },
          React.createElement("h5", { className: "modal-title" }, "Edit Review"),
          React.createElement(
            "button",
            { className: "btn-close", onClick: onClose },
            ""
          )
        ),
        React.createElement(
          "form",
          { onSubmit: submit },
          React.createElement(
            "div",
            { className: "modal-body" },
            React.createElement(
              "div",
              { className: "mb-3" },
              React.createElement(
                "label",
                { className: "form-label" },
                `Rating: ${rating}/10`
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
                value: comment,
                onChange: (e) => setComment(e.target.value),
                required: true,
              })
            )
          ),
          React.createElement(
            "div",
            { className: "modal-footer" },
            React.createElement(
              "button",
              { type: "button", className: "btn btn-secondary", onClick: onClose },
              "Cancel"
            ),
            React.createElement(
              "button",
              {
                type: "submit",
                className: "btn btn-primary",
                disabled: loading,
              },
              loading ? "Saving..." : "Save"
            )
          )
        )
      )
    )
  );
}
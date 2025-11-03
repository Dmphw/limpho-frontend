import React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signup(email, password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return React.createElement(
    "div",
    { className: "row justify-content-center" },
    React.createElement(
      "div",
      { className: "col-md-5" },
      React.createElement(
        "div",
        { className: "card p-4" },
        React.createElement("h3", { className: "text-center mb-4" }, "Sign Up"),
        error && React.createElement("div", { className: "alert alert-danger" }, error),
        React.createElement(
          "form",
          { onSubmit: submit },
          React.createElement(
            "div",
            { className: "mb-3" },
            React.createElement("input", {
              type: "email",
              className: "form-control",
              placeholder: "Email",
              value: email,
              onChange: (e) => setEmail(e.target.value),
              required: true,
            })
          ),
          React.createElement(
            "div",
            { className: "mb-3" },
            React.createElement("input", {
              type: "password",
              className: "form-control",
              placeholder: "Password (min 6 chars)",
              value: password,
              onChange: (e) => setPassword(e.target.value),
              required: true,
            })
          ),
          React.createElement(
            "button",
            { type: "submit", className: "btn btn-success w-100" },
            "Create Account"
          )
        ),
        React.createElement(
          "p",
          { className: "mt-3 text-center" },
          "Already have an account? ",
          React.createElement(Link, { to: "/login" }, "Login")
        )
      )
    )
  );
}
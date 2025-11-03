import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return React.createElement(
    "nav",
    { className: "navbar navbar-expand-lg navbar-dark bg-primary mb-4" },
    React.createElement(
      "div",
      { className: "container" },
      React.createElement(
        Link,
        { className: "navbar-brand", to: "/" },
        "CineRate"
      ),
      React.createElement(
        "button",
        {
          className: "navbar-toggler",
          type: "button",
          "data-bs-toggle": "collapse",
          "data-bs-target": "#nav",
        },
        React.createElement("span", { className: "navbar-toggler-icon" })
      ),
      React.createElement(
        "div",
        { className: "collapse navbar-collapse", id: "nav" },
        React.createElement(
          "ul",
          { className: "navbar-nav me-auto" },
          React.createElement(
            "li",
            { className: "nav-item" },
            React.createElement(Link, { className: "nav-link", to: "/" }, "Home")
          ),
          currentUser &&
            React.createElement(
              "li",
              { className: "nav-item" },
              React.createElement(Link, { className: "nav-link", to: "/profile" }, "Profile")
            )
        ),
        React.createElement(
          "div",
          { className: "d-flex align-items-center text-white" },
          currentUser
            ? [
                React.createElement("span", { key: "email", className: "me-3" }, currentUser.email),
                React.createElement(
                  "button",
                  {
                    key: "logout",
                    className: "btn btn-outline-light btn-sm",
                    onClick: handleLogout,
                  },
                  "Logout"
                ),
              ]
            : [
                React.createElement(
                  Link,
                  { key: "login", className: "btn btn-outline-light btn-sm me-2", to: "/login" },
                  "Login"
                ),
                React.createElement(
                  Link,
                  { key: "signup", className: "btn btn-light btn-sm", to: "/signup" },
                  "Sign Up"
                ),
              ]
        )
      )
    )
  );
}
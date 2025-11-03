// src/services/api.js
import axios from "axios";
import { auth } from "../firebase/firebaseConfig";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

API.interceptors.request.use(async (config) => {
  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken();
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const createReview = (data) => API.post("/reviews", data);
export const getReviewsByMovie = (movieId) => API.get(`/reviews/movie/${movieId}`);
export const updateReview = (id, data) => API.put(`/reviews/${id}`, data); // ← REQUIRED
export const deleteReview = (id) => API.delete(`/reviews/${id}`);
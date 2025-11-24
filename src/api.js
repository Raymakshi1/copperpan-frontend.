// src/api.js
import axios from "axios";

export const API = axios.create({
  baseURL: "https://copperpan-backend.onrender.com/api", // <--- replace with YOUR actual backend link
});

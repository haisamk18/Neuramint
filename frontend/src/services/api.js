import axios from "axios";

const API = axios.create({
  baseURL: "https://neuramint-lu9c.onrender.com",
});

export default API;
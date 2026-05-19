import axios from "axios";

const API = axios.create({
  baseURL: "https://ai-complaint-system-0tt2.onrender.com/api",
});

export default API;
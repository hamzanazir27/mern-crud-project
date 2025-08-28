import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
});

export const getUsers = () => API.get("/api/users");
export const getUser = (id) => API.get(`/api/users/${id}`);
export const createUser = (data) => API.post("/api/users", data);
export const updateUser = (id, data) => API.patch(`/api/users/${id}`, data);
export const deleteUser = (id) => API.delete(`/api/users/${id}`);

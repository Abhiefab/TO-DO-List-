import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api"
});



export const loginUser = (email, password) =>
  API.post("/auth/login", { email, password });

export const registerUser = (email, password) =>
  API.post("/auth/register", { email, password });




export const getTodos = (userId) =>
  API.get(`/todos/user/${userId}`);

export const addTodo = (userId, title) =>
  API.post(`/todos/user/${userId}`, { title });

export const toggleTodo = (id) =>
  API.put(`/todos/toggle/${id}`);

export const deleteTodo = (id) =>
  API.delete(`/todos/${id}`);
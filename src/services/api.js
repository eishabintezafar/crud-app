import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000"
});


export const getUsers = async () => {
  const res = await API.get("/users");
  console.log("GET USERS:", res.data);
  return res.data;
};


export const addUser = async (user) => {
  const res = await API.post("/users", user);
  console.log("USER ADDED:", res.data);
  return res.data;
};


export const deleteUser = async (id) => {
  await API.delete(`/users/${id}`);
  console.log("USER DELETED:", id);
};


export const updateUser = async (id, user) => {
  const res = await API.put(`/users/${id}`, user);
  console.log("USER UPDATED:", res.data);
  return res.data;
};


export const getUser = async (id) => {
  const res = await API.get(`/users/${id}`);
  console.log("GET ONE USER:", res.data);
  return res.data;
};
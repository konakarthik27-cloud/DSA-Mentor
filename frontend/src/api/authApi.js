import axios from "axios";

export async function registerUser(userData) {
  const response = await axios.post(
    "http://localhost:5000/auth/register",
    userData
  );

  return response.data;
}

export async function loginUser(userData) {
  const response = await axios.post(
    "http://localhost:5000/auth/login",
    userData
  );

  return response.data;
}
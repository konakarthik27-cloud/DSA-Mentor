import axios from "axios";

export async function createGoal(goalData) {

  const token = localStorage.getItem("token");

  const response = await axios.post(
    "http://localhost:5000/goals",
    goalData,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
}

export async function getGoal() {

  const token = localStorage.getItem("token");

  const response = await axios.get(
    "http://localhost:5000/goals",
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
}
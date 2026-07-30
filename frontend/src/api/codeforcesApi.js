import axios from "axios";

export async function analyzeCodeforcesProfile(handle) {
  const response = await axios.post(
    "http://localhost:5000/analyze",
    {
      handle,
    }
  );

  return response.data;
}
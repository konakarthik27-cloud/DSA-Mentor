const axios = require("axios");

async function getCodeforcesProfile(handle) {
  const response = await axios.get(
    `https://codeforces.com/api/user.info?handles=${handle}`
  );

  return response.data.result[0];
}

async function getUserSubmissions(handle) {
  const response = await axios.get(
    `https://codeforces.com/api/user.status?handle=${handle}`
  );

  return response.data.result;
}

module.exports = {
  getCodeforcesProfile,
  getUserSubmissions,
};
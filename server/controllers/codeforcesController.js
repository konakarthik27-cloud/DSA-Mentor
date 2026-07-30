const {
  getCodeforcesProfile,
  getUserSubmissions,
} = require("../services/codeforcesService");
const {
  getRecommendedProblems,
} = require("../services/recommendationService");
const VALID_TOPICS = [
  "dp",
  "graphs",
  "trees",
  "greedy",
  "math",
  "binary search",
  "data structures",
  "strings",
  "number theory",
  "constructive algorithms",
  "implementation",
  "sortings",
  "two pointers",
  "bitmasks",
  "dfs and similar",
  "brute force",
  "combinatorics",
  "geometry",
];

async function analyzeProfile(req, res) {
  const { handle } = req.body;

  if (!handle) {
    return res.status(400).json({
      success: false,
      message: "Handle is required",
    });
  }

  try {
    const user = await getCodeforcesProfile(handle);
    const submissions = await getUserSubmissions(handle);

    const solvedProblems = new Set();
    const topicStats = {};

    for (const submission of submissions) {
      // Only accepted submissions
      if (submission.verdict !== "OK") continue;

      const key =
        submission.problem.contestId +
        "-" +
        submission.problem.index;

      // Avoid counting same problem multiple times
      if (solvedProblems.has(key)) continue;

      solvedProblems.add(key);

      const tags = submission.problem.tags || [];

      for (const tag of tags) {
        // Ignore uncommon/non-algorithmic tags
        if (!VALID_TOPICS.includes(tag)) {
          continue;
        }

        if (!topicStats[tag]) {
          topicStats[tag] = 0;
        }

        topicStats[tag]++;
      }
    }


    // Find weak topics
    const weakTopics = Object.entries(topicStats)
      .filter(([topic, count]) => count > 5)
      .sort((a, b) => a[1] - b[1])
      .slice(0, 3)
      .map(([topic]) => topic);
const recommendedProblems =
  await getRecommendedProblems(
    weakTopics,
    Array.from(solvedProblems),
    user.rating,
    solvedProblems.size
  );
    res.json({
      success: true,

      // User information
      handle: user.handle,
      firstName: user.firstName,
      lastName: user.lastName,
      avatar: user.avatar,
      titlePhoto: user.titlePhoto,
      country: user.country,
      city: user.city,
      organization: user.organization,

      // Stats
      contribution: user.contribution,
      rating: user.rating,
      maxRating: user.maxRating,
      rank: user.rank,
      maxRank: user.maxRank,

      // Analysis
      solvedCount: solvedProblems.size,
      solvedProblems: Array.from(solvedProblems),
      topicStats,
      weakTopics,
      recommendedProblems,
    });

  } catch (error) {
    console.log(error);

    res.status(400).json({
      success: false,
      message: "Invalid Codeforces handle",
    });
  }
}

module.exports = {
  analyzeProfile,
};
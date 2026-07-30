const axios = require("axios");


// Fetch all Codeforces problems
async function getAllProblems() {
  const response = await axios.get(
    "https://codeforces.com/api/problemset.problems"
  );

  return response.data.result.problems;
}


// Format problem before sending to frontend
function formatProblem(problem) {
  return {
    name: problem.name,
    contestId: problem.contestId,
    index: problem.index,
    rating: problem.rating,
    tags: problem.tags
  };
}



// Beginner recommendation
async function getBeginnerProblems(solvedProblems) {

  const problems = await getAllProblems();

  const solvedSet = new Set(solvedProblems);


  const beginnerTopics = [
    "implementation",
    "math",
    "brute force",
    "strings",
    "greedy",
    "sortings"
  ];



  const beginnerProblems = problems.filter(problem => {


    // Only beginner level problems
    if (!problem.rating || problem.rating > 1000) {
      return false;
    }


    const key =
      problem.contestId +
      "-" +
      problem.index;



    // Remove solved problems
    if (solvedSet.has(key)) {
      return false;
    }



    // Fundamental topics only
    return problem.tags.some(tag =>
      beginnerTopics.includes(tag)
    );

  });



  // Different users get different problems
  beginnerProblems.sort(() => Math.random() - 0.5);



  const result = beginnerProblems
    .slice(0, 5)
    .map(formatProblem);



  // Safety fallback
  if (result.length === 0) {

    return [
      {
        name: "Practice Codeforces A-level problems",
        rating: 800,
        tags: [
          "implementation",
          "math"
        ]
      }
    ];

  }



  return result;

}





// Main recommendation function
async function getRecommendedProblems(
  weakTopics,
  solvedProblems,
  userRating,
  solvedCount
) {


  /*
      Beginner user
      (<100 solved problems)
  */

  if (solvedCount < 100) {

    return await getBeginnerProblems(solvedProblems);

  }




  /*
      Intermediate / Advanced user
  */


  const problems = await getAllProblems();


  const solvedSet = new Set(solvedProblems);



  const recommendations = problems.filter(problem => {



    // Remove unrated problems
    if (!problem.rating) {
      return false;
    }



    const key =
      problem.contestId +
      "-" +
      problem.index;




    // Already solved
    if (solvedSet.has(key)) {
      return false;
    }




    // Match weak topics
    const hasWeakTopic =
      problem.tags.some(tag =>
        weakTopics.includes(tag)
      );



    if (!hasWeakTopic) {
      return false;
    }




    // Difficulty range
    if (userRating) {

      return (
        problem.rating >= userRating - 300 &&
        problem.rating <= userRating + 200
      );

    }



    return true;

  });




  return recommendations
    .slice(0,5)
    .map(formatProblem);

}




module.exports = {
  getRecommendedProblems
};
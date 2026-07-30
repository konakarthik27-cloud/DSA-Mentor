import "../styles/card.css";
import "../styles/dashboardComponents.css";
function RecommendedProblems({ profile }) {

  const isBeginner = profile.solvedCount < 100;


  return (
    <div className="card">

      <h2>🎯 Recommended Problems</h2>


      {isBeginner && (
        <p>
          👋 You are still building your fundamentals.
          Focus on basic problem solving and implementation skills first.
        </p>
      )}



      {!isBeginner && (
        <p>
          These problems are selected based on your weak topics and rating.
        </p>
      )}



      {
        profile.recommendedProblems &&
        profile.recommendedProblems.length > 0 ? (

          profile.recommendedProblems.map((problem) => (

            <div
               key={problem.contestId + problem.index}
               className="problem-card"
            >

              <h3>
                {problem.name}
              </h3>


              <p>
                ⭐ Difficulty: {problem.rating}
              </p>


              <p>
                🏷 Topics:
                {" "}
                {problem.tags.join(", ")}
              </p>



              <p>
                💡 Why practice this?
              </p>


              <p>
                {
                  isBeginner
                    ? "This helps strengthen your fundamentals."
                    : `This improves your ${problem.tags[0]} skills.`
                }
              </p>



              <a
                href={`https://codeforces.com/problemset/problem/${problem.contestId}/${problem.index}`}
                target="_blank"
                rel="noreferrer"
              >
                Solve Problem →
              </a>


            </div>

          ))

        ) : (

          <p>No recommendations available.</p>

        )

      }

    </div>
  );
}


export default RecommendedProblems;
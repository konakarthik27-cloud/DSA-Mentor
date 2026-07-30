import "../styles/card.css";

function ProgressCard({ goal, profile }) {

  if (!goal) {
    return (
      <div className="card">
        <h2>📈 Progress</h2>
        <p>Set a goal to track progress.</p>
      </div>
    );
  }


  // Solved problems progress
  const currentSolved = profile.solvedCount || 0;

  const solvedProgress = Math.min(
    (currentSolved / goal.target_solved) * 100,
    100
  );


  // Rating progress
  const currentRating = profile.rating || 0;

  const ratingProgress = Math.min(
    (currentRating / goal.target_rating) * 100,
    100
  );


  return (

    <div className="card">

      <h2>📈 Progress</h2>


      <h3>Problems Solved</h3>

      <p>
        {currentSolved} / {goal.target_solved}
      </p>


      <div className="progress-bar">

        <div
          className="progress-fill"
          style={{
            width: `${solvedProgress}%`
          }}
        />

      </div>


      <p>
        {solvedProgress.toFixed(1)}% completed
      </p>



      <h3>
        Rating Progress
      </h3>


      <p>
        {currentRating} / {goal.target_rating}
      </p>


      <div className="progress-bar">

        <div
          className="rating-fill"
          style={{
            width:`${ratingProgress}%`
          }}
        />

      </div>


      <p>
        {ratingProgress.toFixed(1)}% completed
      </p>



      <h3>
        ⏳ Deadline
      </h3>


      <p>
        {new Date(goal.deadline).toLocaleDateString(
          "en-GB",
          {
            day:"2-digit",
            month:"short",
            year:"numeric"
          }
        )}
      </p>


    </div>

  );

}

export default ProgressCard;
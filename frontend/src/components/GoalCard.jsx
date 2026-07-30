import "../styles/card.css";

function GoalCard({ goal }) {

  if (!goal) {
    return (
      <div className="card goal-card">

        <h2>🎯 Current Goal</h2>

        <p>No goal set yet.</p>

      </div>
    );
  }


  return (

    <div className="card goal-card">

      <h2>🎯 Current Goal</h2>


      <p>
        <strong>Target Rating:</strong> {goal.target_rating}
      </p>


      <p>
        <strong>Target Solved:</strong> {goal.target_solved}
      </p>


      <p>
        <strong>Deadline:</strong>{" "}
        {new Date(goal.deadline).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })}
      </p>


      <p>
        <strong>Status:</strong> {goal.status}
      </p>


    </div>

  );

}

export default GoalCard;
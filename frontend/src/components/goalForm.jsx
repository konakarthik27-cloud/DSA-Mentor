import { useState } from "react";
import { createGoal } from "../api/goalApi";
import "../styles/card.css";

function GoalForm() {

  const [targetRating, setTargetRating] = useState("");
  const [targetSolved, setTargetSolved] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = async () => {

    try {

      const data = await createGoal({
        targetRating: Number(targetRating),
        targetSolved: Number(targetSolved),
        deadline
      });

      alert(data.message);

    } catch (err) {

      alert(
        err.response?.data?.message || "Could not save goal"
      );

    }

  };

  return (

    <div className="card">

      <h2>🎯 Set Your Goal</h2>

      <input
        type="number"
        placeholder="Target Rating"
        value={targetRating}
        onChange={(e) => setTargetRating(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Target Solved Problems"
        value={targetSolved}
        onChange={(e) => setTargetSolved(e.target.value)}
      />

      <br /><br />

      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSubmit}>
        Save Goal
      </button>

    </div>

  );

}

export default GoalForm;
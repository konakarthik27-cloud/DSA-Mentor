import "../styles/card.css";
import "../styles/dashboardComponents.css";
function WeakTopics({ profile }) {
  return (
    <div className="card">

      <h2>⚠ Topics to Practice</h2>

      {(profile.weakTopics || []).map((topic, index) => (

        <div
          key={topic}
          className="topic-box"
        >
          #{index + 1} {topic}
        </div>

      ))}

    </div>
  );
}

export default WeakTopics;
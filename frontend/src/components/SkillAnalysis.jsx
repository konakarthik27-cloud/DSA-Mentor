import WeakTopics from "./WeakTopics";
import TopicAnalysis from "./TopicAnalysis";

function SkillAnalysis({ profile }) {
  return (
    <div
      style={{
        width: "900px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "30px",
        marginTop: "30px",
      }}
    >
      <WeakTopics profile={profile} />

      <TopicAnalysis profile={profile} />
    </div>
  );
}

export default SkillAnalysis;
import ProfileHeader from "./ProfileHeader";
import StatsSection from "./StatsSection";
import TopicAnalysis from "./TopicAnalysis";
import "./ProfileCard.css";
import "../styles/card.css";

function ProfileCard({ profile }) {
  return (
    <div className="card profile-card">

      <ProfileHeader profile={profile} />

      <hr />

      <StatsSection profile={profile} />

      <hr />

      <TopicAnalysis profile={profile} />

    </div>
  );
}

export default ProfileCard;
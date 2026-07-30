function StatsSection({ profile }) {
  return (
    <>
      <h3 className="stats-title">Profile Information</h3>

      <div className="stat-row">
        <span>⭐ Rating</span>
        <strong>{profile.rating ?? "Unrated"}</strong>
      </div>

      <div className="stat-row">
        <span>🏆 Max Rating</span>
        <strong>{profile.maxRating ?? "N/A"}</strong>
      </div>

      <div className="stat-row">
        <span>👑 Rank</span>
        <strong>{profile.rank ?? "Unrated"}</strong>
      </div>

      <div className="stat-row">
        <span>🥇 Max Rank</span>
        <strong>{profile.maxRank ?? "N/A"}</strong>
      </div>

      <div className="stat-row">
        <span>🌍 Country</span>
        <strong>{profile.country ?? "Unknown"}</strong>
      </div>

      <div className="stat-row">
        <span>🏢 Organization</span>
        <strong>{profile.organization ?? "N/A"}</strong>
      </div>

      <div className="stat-row">
        <span>📈 Contribution</span>
        <strong>{profile.contribution}</strong>
      </div>

      <div className="stat-row">
        <span>✅ Solved Problems</span>
        <strong>{profile.solvedCount}</strong>
      </div>
    </>
  );
}

export default StatsSection;
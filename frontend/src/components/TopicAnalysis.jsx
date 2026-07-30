function TopicAnalysis({ profile }) {
  const sortedTopics = Object.entries(profile.topicStats)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const maxTopicCount = Math.max(...Object.values(profile.topicStats));

  return (
    <>
      <h3 className="topics-title">🔥 Top Topics</h3>

      {sortedTopics.map(([topic, count]) => {
        const width = (count / maxTopicCount) * 100;

        return (
          <div key={topic} className="topic-container">
            <div className="topic-header">
              <span>{topic}</span>
              <strong>{count}</strong>
            </div>

            <div className="topic-bar">
              <div
                className="topic-fill"
                style={{ width: `${width}%` }}
              ></div>
            </div>
          </div>
        );
      })}
    </>
  );
}

export default TopicAnalysis;
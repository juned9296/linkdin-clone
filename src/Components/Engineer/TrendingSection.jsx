import React from "react";
import { trendingTopics } from "../../data"; 

const TrendingSection = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-lg font-bold mb-4" style={{ fontFamily: 'var(--heading-font)' }}>
        Trending Now
      </h2>
      <ul className="space-y-2">
        {trendingTopics.map((topic) => (
          <li key={topic.id} className="text-blue-600 hover:text-blue-800">
            <a href={topic.link}>{topic.title}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TrendingSection;

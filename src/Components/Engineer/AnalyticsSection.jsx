import React, { useState } from "react";
import { profileData } from "../../data";
import { Eye, BarChart, Search } from "lucide-react"; // Use icons as needed

const AnalyticsSection = () => {
  const [isFullAnalyticsVisible, setFullAnalyticsVisible] = useState(false);

  // Toggle button logic
  const handleToggleAnalytics = () => {
    setFullAnalyticsVisible(!isFullAnalyticsVisible);
  };

  // Example of additional analytics details
  const additionalAnalytics = [
    {
      id: 1,
      title: "Profile Views Growth",
      value: `${profileData.profileViewsGrowth}%`,
      icon: Eye,
    },
    {
      id: 2,
      title: "Impressions Growth",
      value: `${profileData.impressionsGrowth}%`,
      icon: BarChart,
    },
    {
      id: 3,
      title: "Search Growth",
      value: `${profileData.searchGrowth}%`,
      icon: Search,
    },
  ];

  return (
    <div className="bg-white shadow-md rounded-lg p-6 mb-6 mt-6 font-poppins border border-gray-300">
      <h3 className="text-xl font-semibold font-heading mb-6 text-var(--text-color)">
        Analytics Overview
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
        {/* Profile Views */}
        <div className="flex flex-col items-center p-6 bg-gray-100 rounded-lg transition-all duration-300 hover:shadow-lg">
          <Eye className="w-10 h-10 mb-3 text-var(--primary-color)" />
          <p className="text-sm text-gray-600">Profile Views</p>
          <p className="text-2xl font-bold text-var(--text-color)">
            {profileData.profileViews}
          </p>
        </div>

        {/* Post Impressions */}
        <div className="flex flex-col items-center p-6 bg-gray-100 rounded-lg transition-all duration-300 hover:shadow-lg">
          <BarChart className="w-10 h-10 mb-3 text-var(--primary-color)" />
          <p className="text-sm text-gray-600">Post Impressions</p>
          <p className="text-2xl font-bold text-var(--text-color)">
            {profileData.postImpressions}
          </p>
        </div>

        {/* Search Appearances */}
        <div className="flex flex-col items-center p-6 bg-gray-100 rounded-lg transition-all duration-300 hover:shadow-lg">
          <Search className="w-10 h-10 mb-3 text-var(--primary-color)" />
          <p className="text-sm text-gray-600">Search Appearances</p>
          <p className="text-2xl font-bold text-var(--text-color)">
            {profileData.searchAppearances}
          </p>
        </div>
      </div>

      {/* Button to toggle full analytics */}
      <button
        onClick={handleToggleAnalytics}
        className="mt-5 ms-4 
             bg-[var(--primary-color)] 
             text-[var(--button-text-color)] 
             font-semibold 
             px-4 py-2 
             rounded-lg 
             transition-all 
             duration-300 
             hover:bg-[var(--hover-color)] 
             focus:outline-none 
             focus:ring-2 
             focus:ring-offset-2 
             focus:ring-[var(--hover-color)] 
             text-sm"
      >
        {isFullAnalyticsVisible ? "Hide Full Analytics" : "View Full Analytics"}
      </button>

      {/* Additional analytics (conditionally rendered) */}
      {isFullAnalyticsVisible && (
        <div className="mt-6 transition-all duration-500 ease-in-out">
          <h4 className="text-lg font-semibold text-var(--text-color) mb-4">
            Full Analytics Details
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {additionalAnalytics.map(({ id, title, value, icon: Icon }) => (
              <div
                key={id}
                className="flex flex-col items-center p-6 bg-gray-100 rounded-lg transition-all duration-300 hover:shadow-lg"
              >
                <Icon className="w-10 h-10 mb-3 text-var(--primary-color)" />
                <p className="text-sm text-gray-600">{title}</p>
                <p className="text-2xl font-bold text-var(--text-color)">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalyticsSection;

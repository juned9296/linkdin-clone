import React from "react";
import { profileData } from "../../data";
import { Eye, BarChart, Search } from "lucide-react";

const AnalyticsSection = () => {
  return (
    <div className="bg-white shadow-md rounded-lg p-6 mb-6 mt-6 font-poppins border border-gray-300">
      <h3 className="text-xl font-semibold font-heading mb-6 text-var(--text-color)">Analytics Overview</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
        {/* Profile Views */}
        <div className="flex flex-col items-center p-6 bg-gray-100 rounded-lg transition-all duration-300 hover:shadow-lg">
          <Eye className="w-10 h-10 mb-3 text-var(--primary-color)" />
          <p className="text-sm text-gray-600">Profile Views</p>
          <p className="text-2xl font-bold text-var(--text-color)">{profileData.profileViews}</p>
        </div>

        {/* Post Impressions */}
        <div className="flex flex-col items-center p-6 bg-gray-100 rounded-lg transition-all duration-300 hover:shadow-lg">
          <BarChart className="w-10 h-10 mb-3 text-var(--primary-color)" />
          <p className="text-sm text-gray-600">Post Impressions</p>
          <p className="text-2xl font-bold text-var(--text-color)">{profileData.postImpressions}</p>
        </div>

        {/* Search Appearances */}
        <div className="flex flex-col items-center p-6 bg-gray-100 rounded-lg transition-all duration-300 hover:shadow-lg">
          <Search className="w-10 h-10 mb-3 text-var(--primary-color)" />
          <p className="text-sm text-gray-600">Search Appearances</p>
          <p className="text-2xl font-bold text-var(--text-color)">{profileData.searchAppearances}</p>
        </div>
      </div>

      {/* Button */}
      <button className="mt-8 bg-var(--primary-color) text-black font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:bg-var(--hover-color) focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-var(--hover-color)">
        View Full Analytics
      </button>
    </div>
  );
};

export default AnalyticsSection;

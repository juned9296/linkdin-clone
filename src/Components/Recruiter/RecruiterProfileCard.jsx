import React from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Users, Briefcase } from "lucide-react";
import recruiterImage from "../../assets/recruiterProfile.jpg";
import bannerImage from "../../assets/recruiterBanner.jpg";

const RecruiterProfileCard = () => {
  const navigate = useNavigate();

  const recruiterData = {
    id: 1,
    name: "Jane Doe",
    title: "Senior Recruiter at Tech Corp",
    company: "Tech Corp",
    location: "New York, USA",
    connections: 800,
    followers: 1500,
    bio: "Helping top companies find the right talent for tech and leadership roles. Passionate about people and technology.",
    profileImage: recruiterImage,
    bannerImage: bannerImage,
  };

  const handleViewProfileClick = (recruiterId) => {
    navigate(`/recruiter-profile/${recruiterId}`);
  };

  const handleMessageClick = () => {
    alert("Message Us Clicked");
  };

  return (
    <div className="max-w-md mx-auto bg-white border border-gray-300 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
      {/* Banner and Profile Image Section */}
      <div className="relative">
        <img
          src={recruiterData.bannerImage}
          alt="Banner"
          className="w-full h-36 object-cover"
        />
        <img
          src={recruiterData.profileImage}
          alt="Profile"
          className="w-28 h-28 rounded-full border-4 border-white absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        />
      </div>

      {/* Content Section */}
      <div className="p-6 pt-16 text-center">
        <h3 className="text-2xl font-bold text-gray-900">{recruiterData.name}</h3>
        <p className="text-sm text-gray-500 mt-1">{recruiterData.title}</p>
        <p className="text-sm text-gray-400">{recruiterData.company}</p>

        {/* Location Section */}
        <div className="flex justify-center items-center text-sm text-gray-500 mt-4">
          <MapPin className="text-blue-500 mr-1" />
          <span>{recruiterData.location}</span>
        </div>

        {/* Connections and Followers */}
        <div className="flex justify-around items-center mt-6 text-gray-600 text-sm">
          <div className="flex items-center">
            <Users className="text-blue-500 mr-1" />
            <span>{recruiterData.connections} connections</span>
          </div>
          <div className="flex items-center">
            <Briefcase className="text-green-500 mr-1" />
            <span>{recruiterData.followers} followers</span>
          </div>
        </div>

        {/* Bio Section */}
        <p className="text-gray-600 mt-6 text-center leading-relaxed">
          {recruiterData.bio}
        </p>

        {/* Buttons */}
        <div className="mt-6 flex justify-center space-x-4">
          <button
            className="w-40 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
            onClick={() => handleViewProfileClick(recruiterData.id)}
          >
            View Profile
          </button>
          <button
            className="w-40 bg-gray-200 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-300 transition duration-300"
            onClick={handleMessageClick}
          >
            Message
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecruiterProfileCard;

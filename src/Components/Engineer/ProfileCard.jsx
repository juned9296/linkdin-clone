import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Star, MessageCircle, DollarSign, Clock } from "lucide-react";
import img1 from "../../assets/logo.jpeg";
import banner from "../../assets/img1.jpeg";

const ProfileCard = () => {
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(true);

  const usersData = [
    {
      id: 1,
      name: "WebX Learner",
      bio: "MERN Stack Developer | Student at Bits Engineering College, Ghaziabad || Frontend Developer || DSA || SQL || OOPS || DBMS || React.js || 3 ⭐ Codechef || 5 ⭐ Hackerrank",
      profileImage: img1,
      location: "Delhi, India",
      connections: 500,
      followers: 1200,
      bannerImage: banner,
      rating: {
        value: 4.9,
        reviews: 1177,
        priceRating: 8.9,
        availability: "99%",
      },
    },
  ];

  const handleCardClick = (userId) => {
    navigate(`/profile/${userId}`);
  };

  const handleViewProfileClick = (userId) => {
    navigate(`/profile/${userId}`);
  };

  const handleAddProfileSectionClick = () => {
    // Add functionality for adding a profile section
    alert("Add Profile Section Clicked");
  };

  return (
    <div className="w-full">
      {usersData.map((user) => (
        <div
          key={user.id}
          className="bg-white shadow-lg rounded-lg p-6 flex flex-col justify-between overflow-hidden "
          onClick={() => handleCardClick(user.id)}
        >
          {/* Banner image with gradient overlay */}
          <div className="relative">
            <img
              src={user.bannerImage}
              alt="Banner"
              className="w-full h-32 object-cover rounded-t-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent rounded-t-lg opacity-50"></div>
            <img
              src={user.profileImage}
              alt="Profile"
            className="w-28 h-28 rounded-full border-4 border-white absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            />
          </div>

          {/* Card content */}
          <div className="pt-12 px-4 pb-4 text-center flex-grow">
            <h2 className="text-xl font-semibold text-gray-900 mt-4">{user.name}</h2>
            <p className="text-gray-500 text-sm mt-2">{user.bio}</p>

            <div className="flex justify-center items-center mt-4 text-sm">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, index) => (
                  <Star key={index} />
                ))}
              </div>
              <span className="ml-2 text-gray-700">{user.rating.value}</span>
              <MessageCircle className="ml-4 text-orange-500" />
              <span className="ml-1 text-gray-700">{user.rating.reviews}</span>
              <DollarSign className="ml-4 text-green-600" />
              <span className="ml-1 text-gray-700">
                {user.rating.priceRating}
              </span>
              <Clock className="ml-4 text-blue-500" />
              <span className="ml-1 text-gray-700">
                {user.rating.availability}
              </span>
            </div>

            {showProfile && (
              <div className="mt-6">
                <p className="text-sm text-gray-700">{user.location}</p>
                <p className="text-sm text-gray-700">
                  {user.connections} connections · {user.followers} followers
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center mt-4 gap-2 sm:gap-4">
            <button
              className="w-auto bg-[#0077B5] text-white 
               px-4 py-2 text-sm rounded-md 
               shadow-md hover:bg-[#005582] 
               transition duration-300 ease-in-out"
              onClick={() => handleViewProfileClick(user.id)}
            >
              View Full Profile
            </button>

            <button
              className="w-auto bg-[#0077B5] text-white 
               px-4 py-2 text-sm rounded-md 
               shadow-md hover:bg-[#005582] 
               transition duration-300 ease-in-out"
            >
              Message Us
            </button>

            <button
              className="w-auto bg-[#0077B5] text-white 
               px-4 py-2 text-sm rounded-md 
               shadow-md hover:bg-[#005582] 
               transition duration-300 ease-in-out"
              onClick={handleAddProfileSectionClick}
            >
              Add Profile Section
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProfileCard;

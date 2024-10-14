import React from "react";
import { Star, User } from "lucide-react"; // Import necessary icons
import { reviews } from "../../data"; // Adjust path based on your project structure

const StarRating = ({ rating }) => {
  return (
    <div className="flex items-center">
      {[...Array(5)].map((_, index) => (
        <Star
          key={index}
          className={`w-5 h-5 ${index < rating ? 'text-yellow-500' : 'text-gray-300'}`}
        />
      ))}
    </div>
  );
};

const ReviewsSection = () => {
  return (
    <div className="shadow-lg rounded-lg p-6 mb-4 font-poppins border border-gray-300 bg-white">
      <h3 className="text-2xl font-semibold mb-4 text-var(--text-color)">Reviews</h3>
      {reviews.length > 0 ? (
        <ul className="space-y-4">
          {reviews.map(({ id, feedback, recruiter, rating, date }) => (
            <li key={id} className="flex items-start p-4 bg-gray-100 rounded-lg transition-all duration-300 hover:shadow-md">
              <div className="flex-shrink-0 mr-4">
                <User className="w-12 h-12 text-var(--primary-color)" /> {/* Placeholder Avatar */}
              </div>
              <div className="flex-grow">
                <p className="text-gray-700 font-medium">{feedback}</p>
                <div className="flex justify-between items-center mt-2">
                  <StarRating rating={rating} />
                  <p className="text-gray-500 text-sm">{recruiter}</p>
                </div>
                <p className="text-gray-400 text-xs mt-1">{date}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No reviews available.</p>
      )}
    </div>
  );
};

export default ReviewsSection;

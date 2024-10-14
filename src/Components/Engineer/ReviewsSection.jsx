const ReviewsSection = ({ reviews }) => {
    return (
      <div className="bg-white shadow-lg rounded-lg p-4 mb-4">
        <h3 className="text-xl font-semibold">Reviews</h3>
        {reviews.length > 0 ? (
          reviews.map((review, index) => (
            <p key={index} className="border-b py-2 text-gray-700">{review}</p>
          ))
        ) : (
          <p className="text-gray-500">No reviews available.</p>
        )}
      </div>
    );
  };
  
  export default ReviewsSection;
  
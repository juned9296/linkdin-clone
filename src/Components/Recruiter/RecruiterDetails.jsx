import React, { useState } from "react";
import { useParams } from "react-router-dom";

const RecruiterDetails = () => {
  const { id } = useParams(); // Get recruiter ID from URL
  const [notification, setNotification] = useState(false);

  const recruiterData = {
    id,
    name: "Jane Doe",
    title: "Senior Recruiter at Tech Corp",
    location: "New York, USA",
    personalDetails: {
      email: "jane.doe@techcorp.com",
      phone: "+1 234 567 890",
    },
    experience: [
      { role: "Senior Recruiter", company: "Tech Corp", years: "5 years" },
      { role: "Recruiter", company: "Other Corp", years: "3 years" },
    ],
    skills: ["Recruitment", "Leadership", "Technical Hiring", "Management"],
    requirements: ["Python Developer", "JavaScript Engineer", "UI/UX Designer"],
  };

  const handleApply = (requirement) => {
    setNotification(true); // Set notification on applying
    alert(`You applied for ${requirement}!`);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10">
      {/* Recruiter Info */}
      <h2 className="text-3xl font-bold text-gray-800">{recruiterData.name}</h2>
      <p className="text-gray-600">{recruiterData.title}</p>
      <p className="text-gray-500 mt-2">{recruiterData.location}</p>

      {/* Personal Details */}
      <div className="mt-6">
        <h3 className="text-xl font-semibold text-gray-700">Personal Details</h3>
        <p>Email: {recruiterData.personalDetails.email}</p>
        <p>Phone: {recruiterData.personalDetails.phone}</p>
      </div>

      {/* Experience Section */}
      <div className="mt-6">
        <h3 className="text-xl font-semibold text-gray-700">Experience</h3>
        <ul>
          {recruiterData.experience.map((exp, index) => (
            <li key={index}>
              <strong>{exp.role}</strong> at {exp.company} - {exp.years}
            </li>
          ))}
        </ul>
      </div>

      {/* Skills Section */}
      <div className="mt-6">
        <h3 className="text-xl font-semibold text-gray-700">Skills</h3>
        <ul className="list-disc list-inside">
          {recruiterData.skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </div>

      {/* Job Requirements */}
      <div className="mt-6">
        <h3 className="text-xl font-semibold text-gray-700">Job Requirements</h3>
        <ul className="list-disc list-inside">
          {recruiterData.requirements.map((req, index) => (
            <li key={index}>
              {req}{" "}
              <button
                className="ml-2 bg-blue-600 text-white py-1 px-3 rounded hover:bg-blue-700"
                onClick={() => handleApply(req)}
              >
                Apply
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Notification Section */}
      {notification && (
        <div className="mt-6 p-4 bg-green-100 text-green-700 rounded">
          <p>An engineer has applied for your job posting!</p>
        </div>
      )}
    </div>
  );
};

export default RecruiterDetails;

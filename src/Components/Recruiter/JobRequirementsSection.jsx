import React, { useState } from "react";
import { Briefcase, MapPin, EyeOff, Save, Edit, CheckCircle } from "lucide-react";

// Toast Component
const Toast = ({ message, onClose }) => {
  return (
    <div className="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg">
      <span>{message}</span>
      <button className="ml-4 text-lg font-bold" onClick={onClose}>
        ×
      </button>
    </div>
  );
};

const JobRequirementsSection = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [isApplied, setIsApplied] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Job data states
  const [jobTitle, setJobTitle] = useState("Frontend Developer");
  const [companyName, setCompanyName] = useState("Tech Solutions Inc.");
  const [experience, setExperience] = useState("2-3 years");
  const [salary, setSalary] = useState("$60,000 - $80,000");
  const [location, setLocation] = useState("New York, NY");
  const [description, setDescription] = useState(
    "We are looking for a skilled Frontend Developer to join our team. You will be responsible for building user interfaces and ensuring a seamless user experience."
  );
  const [tags, setTags] = useState(["JavaScript", "React", "CSS", "HTML"]);
  const [newTag, setNewTag] = useState("");

  const handleApplyNow = () => {
    setIsApplied(true);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000); // Auto-hide toast after 3 seconds
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleSave = () => {
    setIsEditing(false);
  };

  const handleTagChange = (index, value) => {
    const updatedTags = [...tags];
    updatedTags[index] = value;
    setTags(updatedTags);
  };

  const handleAddTag = () => {
    if (newTag.trim() !== "") {
      setTags([...tags, newTag.trim()]);
      setNewTag("");
    }
  };

  return (
    <div className="w-full">
      <h1 className="text-2xl font-bold mb-4">Available Job</h1>
      <div className="bg-white shadow-lg p-6 rounded-xl hover:shadow-xl transition-shadow relative">
        <div className="flex justify-between items-start">
          <div>
            {isEditing ? (
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="text-xl font-bold text-gray-800 border p-2 rounded-md w-full"
              />
            ) : (
              <h3 className="text-xl font-bold text-gray-800">{jobTitle}</h3>
            )}
            {isEditing ? (
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="text-gray-500 border p-2 rounded-md w-full mt-1"
              />
            ) : (
              <p className="text-gray-500">{companyName}</p>
            )}
          </div>
        </div>

        <div className="mt-4 space-y-2">
          {isEditing ? (
            <input
              type="text"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="text-gray-700 border p-2 rounded-md w-full"
            />
          ) : (
            <div className="flex items-center space-x-2">
              <Briefcase className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700">{experience}</span>
            </div>
          )}
          {isEditing ? (
            <input
              type="text"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              className="text-gray-700 border p-2 rounded-md w-full"
            />
          ) : (
            <div className="flex items-center space-x-2">
              <Briefcase className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700">{salary}</span>
            </div>
          )}
          {isEditing ? (
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="text-gray-700 border p-2 rounded-md w-full"
            />
          ) : (
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700">{location}</span>
            </div>
          )}
          {isEditing ? (
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="text-gray-700 border p-2 rounded-md w-full mt-2"
              rows="3"
            />
          ) : (
            <p className="mt-2 text-gray-700">{description}</p>
          )}
        </div>

        {/* Job tags */}
        <div className=" flex flex-wrap gap-2 mt-4">
          {isEditing ? (
            <>
              {tags.map((tag, index) => (
                <input
                  key={index}
                  type="text"
                  value={tag}
                  onChange={(e) => handleTagChange(index, e.target.value)}
                  className="bg-gray-200 px-3 py-1 rounded-full text-sm border"
                />
              ))}
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAddTag()}
                placeholder="Add new tag"
                className="bg-gray-200 px-3 py-1 rounded-full text-sm border"
              />
              <button
                onClick={handleAddTag}
                className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm"
              >
                Add
              </button>
            </>
          ) : (
            tags.map((tag, index) => (
              <span key={index} className="bg-gray-200 px-3 py-1 rounded-full text-sm">
                {tag}
              </span>
            ))
          )}
        </div>

        {/* Actions and time posted */}
        <div className="mt-4 flex justify-between items-center">
          <span className="text-gray-500 text-sm">2 days ago</span>
          <div className="flex space-x-4">
            <button className="text-gray-600 flex items-center hover:text-gray-800">
              <EyeOff className="w-5 h-5 mr-1" />
              Hide
            </button>
            <button onClick={handleSave} className="text-gray-600 flex items-center hover:text-gray-800">
              <Save className="w-5 h-5 mr-1" />
              Save
            </button>
            <button onClick={handleEditToggle} className="text-gray-600 flex items-center hover:text-gray-800">
              <Edit className="w-5 h-5 mr-1" />
              Edit
            </button>
            <button onClick={handleApplyNow} className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center">
              <CheckCircle className="w-5 h-5 mr-1" />
              Apply Now
            </button>
          </div>
        </div>

        {/* Toast Notification */}
        {showToast && <Toast message="You applied successfully!" onClose={() => setShowToast(false)} />}
      </div>
    </div>
  );
};

export default JobRequirementsSection;

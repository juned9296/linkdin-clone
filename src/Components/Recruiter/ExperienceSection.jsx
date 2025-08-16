import React, { useState } from "react";
import { Briefcase, Edit, Save } from "lucide-react";

const ExperienceSection = ({ experience, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editableExperience, setEditableExperience] = useState(experience);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveClick = () => {
    setIsEditing(false);
    onUpdate(editableExperience); 
  };

  const handleInputChange = (index, field, value) => {
    const updatedExperience = [...editableExperience];
    updatedExperience[index][field] = value;
    setEditableExperience(updatedExperience);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold text-gray-700">Experience</h3>
        {!isEditing ? (
          <button
            className="flex items-center text-blue-600 hover:text-blue-800"
            onClick={handleEditClick}
          >
            <Edit className="w-5 h-5 mr-1" />
            Edit
          </button>
        ) : (
          <button
            className="flex items-center text-green-600 hover:text-green-800"
            onClick={handleSaveClick}
          >
            <Save className="w-5 h-5 mr-1" />
            Save
          </button>
        )}
      </div>

      <ul className="space-y-4">
        {editableExperience.map((exp, index) => (
          <li key={index} className="flex items-center text-gray-600">
            <Briefcase className="w-6 h-6 mr-3 text-indigo-600" />
            {!isEditing ? (
              <div>
                <strong className="text-lg">{exp.role}</strong> at {exp.company} - {exp.years}
              </div>
            ) : (
              <div className="space-y-2">
                <input
                  type="text"
                  className="border p-1 rounded-md w-full"
                  value={exp.role}
                  onChange={(e) => handleInputChange(index, "role", e.target.value)}
                  placeholder="Role"
                />
                <input
                  type="text"
                  className="border p-1 rounded-md w-full"
                  value={exp.company}
                  onChange={(e) => handleInputChange(index, "company", e.target.value)}
                  placeholder="Company"
                />
                <input
                  type="text"
                  className="border p-1 rounded-md w-full"
                  value={exp.years}
                  onChange={(e) => handleInputChange(index, "years", e.target.value)}
                  placeholder="Years"
                />
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ExperienceSection;

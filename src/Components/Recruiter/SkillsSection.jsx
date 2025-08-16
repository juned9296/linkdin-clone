import React, { useState } from "react";
import { Edit, Save, CheckCircle } from "lucide-react";

const SkillsSection = ({ skills, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editableSkills, setEditableSkills] = useState(skills.map(skill => ({ name: skill, proficiency: 50 }))); // Example proficiency

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveClick = () => {
    setIsEditing(false);
    onUpdate(editableSkills.map(skill => skill.name)); // Call the onUpdate prop with updated skills
  };

  const handleInputChange = (index, field, value) => {
    const updatedSkills = [...editableSkills];
    updatedSkills[index][field] = value;
    setEditableSkills(updatedSkills);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold text-gray-700">Skills</h3>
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
        {editableSkills.map((skill, index) => (
          <li key={index} className="flex items-center">
            <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
            <span className="font-medium mr-4">{skill.name}</span>
            {isEditing ? (
              <div className="flex items-center">
                <label className="mr-2 text-sm">Proficiency:</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  className="border border-gray-300 p-1 rounded-md w-16"
                  value={skill.proficiency}
                  onChange={(e) => handleInputChange(index, "proficiency", e.target.value)}
                  placeholder="%"
                />
              </div>
            ) : (
              <div className="flex items-center w-full justify-between">
                <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                  <div
                    className="h-2 rounded-full"
                    style={{
                      width: `${skill.proficiency}%`,
                      background: "linear-gradient(90deg, #0077b5 0%, #00a0dc 100%)",
                    }}
                  />
                </div>
                <span className="text-xs">{skill.proficiency}%</span> {/* Proficiency percentage on the right side */}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SkillsSection;

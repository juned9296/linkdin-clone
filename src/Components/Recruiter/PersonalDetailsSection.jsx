import React, { useState, useEffect } from "react";
import { User, Mail, Phone, Edit, Save } from "lucide-react";

const PersonalDetailSection = ({ personalDetails, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: personalDetails.fullName || "",
    email: personalDetails.email || "",
    phone: personalDetails.phone || "",
  });
  
  useEffect(() => {
    setFormData({
      fullName: personalDetails.fullName || "",
      email: personalDetails.email || "",
      phone: personalDetails.phone || "",
    });
  }, [personalDetails]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setIsEditing(false);
    onUpdate(formData);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold text-gray-700">Personal Details</h3>
        {!isEditing ? (
          <button
            className="flex items-center text-blue-600 hover:text-blue-800"
            onClick={() => setIsEditing(true)}
          >
            <Edit className="w-5 h-5 mr-1" />
            Edit
          </button>
        ) : (
          <button
            className="flex items-center text-green-600 hover:text-green-800"
            onClick={handleSave}
          >
            <Save className="w-5 h-5 mr-1" />
            Save
          </button>
        )}
      </div>

      <ul className="space-y-4">
        <li className="flex items-center text-gray-600">
          <User className="w-6 h-6 mr-3 text-indigo-600" />
          {!isEditing ? (
            <div>
              <strong className="text-lg">Full Name:</strong> {personalDetails.fullName}
            </div>
          ) : (
            <input
              type="text"
              className="border p-1 rounded-md w-full"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="Full Name"
            />
          )}
        </li>
        <li className="flex items-center text-gray-600">
          <Mail className="w-6 h-6 mr-3 text-indigo-600" />
          {!isEditing ? (
            <div>
              <strong className="text-lg">Email:</strong> {personalDetails.email}
            </div>
          ) : (
            <input
              type="email"
              className="border p-1 rounded-md w-full"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Email"
            />
          )}
        </li>
        <li className="flex items-center text-gray-600">
          <Phone className="w-6 h-6 mr-3 text-indigo-600" />
          {!isEditing ? (
            <div>
              <strong className="text-lg">Phone:</strong> {personalDetails.phone}
            </div>
          ) : (
            <input
              type="text"
              className="border p-1 rounded-md w-full"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Phone Number"
            />
          )}
        </li>
      </ul>
    </div>
  );
};

export default PersonalDetailSection;

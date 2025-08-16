import React, { useState } from "react";
import { Edit, Save } from "lucide-react"; // Import icons
import Bannerimage from "../../assets/img1.jpeg"; // Ensure the path is correct

const CompanyProfileSection = ({ company, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false); // Toggle editing mode
  const [companyData, setCompanyData] = useState(company); // Manage company data state
  const [bannerUrl, setBannerUrl] = useState(company.bannerUrl || ""); // Banner URL state
  const [logoUrl, setLogoUrl] = useState(company.logoUrl || ""); // Logo URL state

  // Handle input changes for editing
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCompanyData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle banner upload
  const handleBannerUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBannerUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle logo upload
  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Save the updated company profile
  const handleSave = () => {
    onUpdate({ ...companyData, bannerUrl, logoUrl }); // Call the parent function to update the data
    setIsEditing(false); // Exit edit mode
  };

  // Toggle edit mode for the entire section
  const handleEditToggle = () => {
    setIsEditing((prev) => !prev);
  };

  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden">
      <div className="relative">
        <img
          src={bannerUrl || Bannerimage}
          alt="Company Banner"
          className="w-full h-48 object-cover" 
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleBannerUpload}
          className={`absolute top-4 right-4 text-blue-500 ${isEditing ? "" : "hidden"}`}
        />
        <button
          className="absolute top-4 right-4 text-blue-500"
          onClick={handleEditToggle}
        >
          <Edit className="w-4 h-4 inline" />
        </button>
      </div>

      <div className="relative flex justify-start -mt-16 pl-6">
        <img
          src={logoUrl || "https://media.licdn.com/dms/image/v2/D4E0BAQHGmgjTJEh_Ww/company-logo_200_200/company-logo_200_200/0/1708528519025?e=1737590400&v=beta&t=1PioD371QEvZI_hiZw8We917J1bnAONR8joagDtf7Ao"}
          alt="Company Logo"
          className="w-32 h-32 border-4 border-white shadow-lg rounded-md" 
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleLogoUpload}
          className={`absolute bottom-0 right-0 text-blue-500 ${isEditing ? "" : "hidden"}`}
        />
      </div>

      {/* Company Info */}
      <div className="p-6 text-left">
        <h3 className="text-2xl font-semibold text-gray-800 mb-2 flex justify-between items-center">
          {companyData.name}
          <button
            className="text-blue-500"
            onClick={handleEditToggle}
          >
            <Edit className="w-4 h-4 inline" />
          </button>
        </h3>
        
        <p className="text-gray-600 mb-2 flex justify-between items-center">
          <span><strong>Industry:</strong> {isEditing ? (
            <input
              type="text"
              name="industry"
              value={companyData.industry}
              onChange={handleInputChange}
              className="border p-1 rounded w-full"
            />
          ) : (
            companyData.industry
          )}</span>
          {isEditing && (
            <button className="text-blue-500" onClick={handleEditToggle}>
              <Edit className="w-4 h-4 inline" />
            </button>
          )}
        </p>
        
        <p className="text-gray-600 mb-2 flex justify-between items-center">
          <span><strong>Location:</strong> {isEditing ? (
            <input
              type="text"
              name="location"
              value={companyData.location}
              onChange={handleInputChange}
              className="border p-1 rounded w-full"
            />
          ) : (
            companyData.location
          )}</span>
          {isEditing && (
            <button className="text-blue-500" onClick={handleEditToggle}>
              <Edit className="w-4 h-4 inline" />
            </button>
          )}
        </p>
        
        <p className="text-gray-600 mb-4 flex justify-between items-center">
          <span><strong>Description:</strong> {isEditing ? (
            <textarea
              name="description"
              value={companyData.description}
              onChange={handleInputChange}
              className="border p-1 rounded w-full"
            />
          ) : (
            companyData.description
          )}</span>
          {isEditing && (
            <button className="text-blue-500" onClick={handleEditToggle}>
              <Edit className="w-4 h-4 inline" />
            </button>
          )}
        </p>

        {isEditing && (
          <div className="flex justify-start items-center mt-4">
            <button
              className="flex items-center bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
              onClick={handleSave}
            >
              <Save className="w-5 h-5 mr-1" />
              Save
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyProfileSection;

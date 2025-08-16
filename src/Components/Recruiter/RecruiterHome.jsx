import React, { useState } from "react";
import PersonalDetailsSection from "./PersonalDetailsSection";
import ExperienceSection from "./ExperienceSection";
import SkillsSection from "./SkillsSection";
import JobRequirementsSection from "./JobRequirementsSection";
import CompanyProfileSection from "./CompanyProfileSection";

const RecruiterHome = () => {
  const [notification, setNotification] = useState(false);

  const [recruiterData, setRecruiterData] = useState({
    personalDetails: {
      name: "Juned Ahmad",
      email: "juned@acstechconsulting.com",
      phone: "+919918509296",
    },
    experience: [
      { role: "Senior Recruiter", company: "Acs", years: "3 years" },
      { role: "Recruiter", company: "Other Acs", years: "3 years" },
    ],
    skills: ["Recruitment", "Leadership", "Technical Hiring", "Management"],
    requirements: [
      { title: "Frontend Developer", numberOfHires: "2", budget: "$5000", skills: "React, JavaScript", location: "Remote" },
      { title: "Backend Developer", numberOfHires: "1", budget: "$7000", skills: "Node.js, Express", location: "On-site" },
    ],
    company: {
      name: "Acs Tech",
      location: "Noida, Delhi",
      industry: "Technology",
      description: "Acs Tech is a leading technology company specializing in software development.",
    },
  });

  const handleUpdatePersonalDetails = (updatedDetails) => {
    setRecruiterData((prevData) => ({
      ...prevData,
      personalDetails: updatedDetails,
    }));
  };

  const handleUpdateCompany = (updatedCompany) => {
    setRecruiterData((prevData) => ({
      ...prevData,
      company: updatedCompany,
    }));
  };

  const handleUpdateSkills = (updatedSkills) => {
    setRecruiterData((prevData) => ({
      ...prevData,
      skills: updatedSkills,
    }));
  };

  const handleUpdateRequirements = (updatedRequirements) => {
    setRecruiterData((prevData) => ({
      ...prevData,
      requirements: updatedRequirements,
    }));
  };

  const handleApply = (requirement) => {
    setNotification(true);
    alert(`You applied for ${requirement.title}!`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
      <div className="space-y-6">
        <PersonalDetailsSection
          personalDetails={recruiterData.personalDetails}
          onUpdate={handleUpdatePersonalDetails}
        />
        <ExperienceSection experience={recruiterData.experience} />
        <SkillsSection 
          skills={recruiterData.skills} 
          onUpdate={handleUpdateSkills} 
        />
      </div>

      <div className="space-y-6">
        <CompanyProfileSection
          company={recruiterData.company}
          onUpdate={handleUpdateCompany} 
        />
        <JobRequirementsSection
          requirements={recruiterData.requirements}
          onApply={handleApply}
          onUpdate={handleUpdateRequirements} // Pass the update function
        />
      </div>

      {notification && (
        <div className="lg:col-span-2 mt-6 p-4 bg-green-100 text-green-700 rounded">
          <p>An engineer has applied for your job posting!</p>
        </div>
      )}
    </div>
  );
};

export default RecruiterHome;

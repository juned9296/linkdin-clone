import React, { useState } from 'react';

import AnalyticsSection from './AnalyticsSection';
import ResourcesSection from './ResourcesSection';
import AboutSection from './AboutSection';
import ExperienceSection from './ExperienceSection';
import EducationSection from './EducationSection';
import ReviewsSection from './ReviewsSection';
import ProfileCard from '../pages/ProfileCard';

const ProfileDetail = () => {
  const [profileData, setProfileData] = useState({
    name: "Juned Ahmad",
    followers: 1200,
    contactInfo: "contact@juned.com",
    about: "MERN Stack Developer | Student at Bits Engineering College, Ghaziabad",
    experiences: ["Frontend Developer at ABC Corp", "Intern at XYZ Ltd"],
    education: ["B.Tech in Computer Science"],
    resources: ["React Documentation", "Node.js Guide"],
    reviews: ["Great developer!", "Very helpful and knowledgeable."],
    impressions: 250,
    searchAppearances: 40,
  });

  return (
    <div className="bg-[var(--bg-color)] min-h-screen p-6">
      <div className="container mx-auto max-w-4xl bg-white shadow-lg rounded-lg p-4">
      <ProfileCard profileData={profileData} style={{ width: '100%' }} />


        
      
        
        <AnalyticsSection profileData={profileData} />
        
        <ResourcesSection resources={profileData.resources} />
        
        <AboutSection 
          about={profileData.about} 
          setAbout={(about) => setProfileData({ ...profileData, about })} 
        />
        
        <ExperienceSection 
          experiences={profileData.experiences} 
          setExperiences={(experiences) => setProfileData({ ...profileData, experiences })} 
        />
        
        <EducationSection 
          education={profileData.education} 
          setEducation={(education) => setProfileData({ ...profileData, education })} 
        />
        
        <ReviewsSection reviews={profileData.reviews} />
      </div>
    </div>
  );
};

export default ProfileDetail;

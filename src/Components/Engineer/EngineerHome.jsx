import React, { useState } from "react";
import ProfileCard from "./ProfileCard";
import CreatePost from "./CreatePost";
import PostFeed from "./PostFeed";
import TrendingSection from "./TrendingSection";
import {dummyPosts} from "../../data";
import PricingCard from "./PricingCard";

const EngineerHome= () => {
  console.log("Initial posts:", dummyPosts); // Log to verify it's an array
  console.log('Type of dummyPosts:', Array.isArray(dummyPosts)); // Should log true

  // Ensure posts is initialized as an array
  const [posts, setPosts] = useState(Array.isArray(dummyPosts) ? dummyPosts : []);

  const addNewPost = (newPostContent) => {
    console.log('New post content:', newPostContent); // Log the content being added
    const newPost = {
      id: Date.now(),
      content: newPostContent,
      createdAt: new Date().toLocaleString(),
    };

    setPosts((prevPosts) => {
      console.log('Previous posts:', prevPosts); // Log previous posts
      return [newPost, ...prevPosts]; // Return the new state
    });
  };

  return (
    <div className="bg-[#F4F2EE] min-h-screen p-6">
      <div className="container mx-auto flex flex-col lg:flex-row lg:space-x-6">
        {/* ProfileCard on the left side */}
        <div className="w-full lg:w-2/5 mb-4 lg:mb-0 lg:sticky lg:top-0">
          <ProfileCard />
          <PricingCard/>
        </div>

        {/* CreatePost and PostFeed in the middle */}
        <div className="w-full lg:w-2/5 mb-4 lg:mb-0">
          <div className="mb-4">
            <CreatePost addNewPost={addNewPost} />
          </div>
          <div>
            <PostFeed posts={posts} />
          </div>
        </div>

        {/* TrendingSection on the right side */}
        <div className="w-full lg:w-1/4">
          <TrendingSection />
        </div>
      </div>
    </div>
  );
};

export default EngineerHome;

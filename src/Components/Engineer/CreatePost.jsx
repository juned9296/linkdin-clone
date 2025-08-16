import React, { useState } from "react";
import logo from "../../assets/logo.jpeg";
import { Image, Briefcase, FileText, Send } from "lucide-react";

const CreatePost = ({ addNewPost }) => {
  const [postContent, setPostContent] = useState("");

  // Handle post submission
  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (postContent.trim() === "") return;

    const newPost = {
      id: Date.now(),
      content: postContent,
      createdAt: new Date().toLocaleString(),
    };

    addNewPost(newPost);
    setPostContent("");
  };

  // Handle media button click
  const handleMediaClick = () => {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*"; // Accept only image files

    fileInput.onchange = (event) => {
      const file = event.target.files[0];
      if (file) {
        console.log("Uploaded media:", file.name);
        // Implement your media upload logic here (e.g., upload to a server)
      }
    };

    fileInput.click(); // Simulate a click to open the file picker
  };

  // Handle job button click
  const handleJobClick = () => {
    // Implement your job posting logic here
    console.log("Job button clicked");
    // Example: Redirect to a job posting page
    window.location.href = "/job-posting"; // Change this to your job posting URL
  };

  // Handle write article button click
  const handleWriteArticleClick = () => {
    // Implement your article writing logic here
    console.log("Write Article button clicked");
    // Example: Open a modal or navigate to an article writing page
    window.location.href = "/write-article"; // Change this to your article writing URL
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg mb-4">
      <div className="flex items-center mb-4">
        <img src={logo} alt="Profile" className="rounded-full w-10 h-10 mr-4" />
        <input
          type="text"
          placeholder="Start a post..."
          className="bg-gray-200 w-full p-3 rounded-full outline-none"
          value={postContent}
          onChange={(e) => setPostContent(e.target.value)}
        />
      </div>

      <div className="flex justify-between mt-4">
        <button
          onClick={handlePostSubmit}
          className="flex items-center text-[var(--button-text-color)] 
             px-4 py-2 rounded-full 
             bg-[var(--primary-color)] 
             hover:bg-[var(--hover-color)] 
             transition duration-300 ease-in-out"
        >
          <Send className="mr-1 hidden md:block" />
          <span className="md:hidden">Post</span>
          <span className="hidden md:inline">Post</span>
        </button>

        <button
          onClick={handleMediaClick}
          className="flex items-center text-blue-600 font-semibold"
        >
          <Image className="mr-1 hidden md:block" />
          <span className="md:hidden">Media</span>
          <span className="hidden md:inline">Media</span>
        </button>

        <button
          onClick={handleJobClick}
          className="flex items-center text-green-600 font-semibold"
        >
          <Briefcase className="mr-1 hidden md:block" />
          <span className="md:hidden">Job</span>
          <span className="hidden md:inline">Job</span>
        </button>

        <button
          onClick={handleWriteArticleClick}
          className="flex items-center text-red-600 font-semibold"
        >
          <FileText className="mr-1 hidden md:block" />
          <span className="md:hidden">Write Article</span>
          <span className="hidden md:inline">Write Article</span>
        </button>
      </div>
    </div>
  );
};

export default CreatePost;

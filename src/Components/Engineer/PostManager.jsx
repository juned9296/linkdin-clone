import React, { useState } from "react";
import CreatePost from "./CreatePost";
import PostFeed from "./PostFeed"; 

const PostManager = () => {
  const [posts, setPosts] = useState([]);

  const addNewPost = (newPost) => {
    console.log("Adding new post:", newPost);
    console.log("Previous posts:", posts); 
    setPosts((prevPosts) => {
      console.log("Previous posts in updater:", prevPosts);
      return [...prevPosts, newPost];
    });
  };

  return (
    <div className="container mx-auto p-4">
      <CreatePost addNewPost={addNewPost} />
      <PostFeed posts={posts} />
    </div>
  );
};

export default PostManager;

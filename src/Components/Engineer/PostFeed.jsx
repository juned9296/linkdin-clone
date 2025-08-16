import React from "react";

const PostFeed = ({ posts }) => {
  return (
    <div className="bg-white shadow-md p-4 rounded-lg">
      <h2 className="font-semibold text-xl mb-4">New Posts</h2>
      {posts.length > 0 ? (
        posts.map((post) => (
          <div key={post.id} className="bg-gray-100 p-4 rounded-lg mb-4 shadow-sm">
            <p className="text-gray-700 mb-2">{post.content}</p>
            <span className="text-gray-500 text-sm">Posted on {post.createdAt}</span>
          </div>
        ))
      ) : (
        <p className="text-gray-500">No posts yet. Be the first to post something!</p>
      )}
    </div>
  );
};

export default PostFeed;

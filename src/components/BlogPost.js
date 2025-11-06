import React from 'react';
import './BlogPost.css';

const BlogPost = ({ post }) => {
  return (
    <div className="blog-post">
      <h2>{post.title}</h2>
      <h3>by {post.author}</h3>
      <p>{post.content}</p>
    </div>
  );
};

export default BlogPost;

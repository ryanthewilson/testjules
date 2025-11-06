import React from 'react';
import BlogPost from './BlogPost';
import { Link } from 'react-router-dom';
import './PostList.css';

const PostList = ({ posts }) => {
  return (
    <div className="post-list">
      {posts.map(post => (
        <Link key={post.id} to={`/post/${post.id}`} className="post-link">
          <BlogPost post={post} />
        </Link>
      ))}
    </div>
  );
};

export default PostList;

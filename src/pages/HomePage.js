import React from 'react';
import Header from '../components/Header';
import PostList from '../components/PostList';
import posts from '../data/posts.json';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <Header />
      <main>
        <PostList posts={posts} />
      </main>
    </div>
  );
};

export default HomePage;

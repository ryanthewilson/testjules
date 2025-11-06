import React from 'react';
import Header from '../components/Header';
import BlogPost from '../components/BlogPost';
import ChatPlayback from '../components/ChatPlayback';
import { useParams } from 'react-router-dom';
import posts from '../data/posts.json';
import chats from '../data/chats.json';
import './PostPage.css';

const PostPage = () => {
  const { id } = useParams();
  const post = posts.find(p => p.id === parseInt(id));
  const chat = chats.find(c => c.postId === parseInt(id));

  return (
    <div className="post-page">
      <Header />
      <main>
        <BlogPost post={post} />
        {chat && <ChatPlayback chat={chat} />}
      </main>
    </div>
  );
};

export default PostPage;

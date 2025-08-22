import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import braveImg from '../assets/images/BeBrave.webp';
import ConsistentImg from '../assets/images/StayConsistent.webp';
import CreativeImg from '../assets/images/Creativity.webp';

const PostView = () => {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  // Dummy posts (same as in Home.jsx for now)
  const posts = [
    {
      id: 1,
      title: "How to Be Brave: Turning Fear Into Strength",
      content:
        "Bravery isn’t the absence of fear, but the decision to move forward despite it. In this post, we’ll explore how to transform fear into your strength...",
      author: "Admin",
      date: "Aug 2025",
      image: braveImg,
    },
    {
      id: 2,
      title: "The Secret to Staying Consistent Every Day",
      content:
        "Consistency beats motivation every single time. Learn strategies, systems, and hacks to stay consistent even when you don’t feel like it...",
      author: "John Doe",
      date: "Aug 2025",
      image: ConsistentImg,
    },
    {
      id: 3,
      title: "Why Creativity Matters More Than Ever",
      content:
        "In an age where AI and automation dominate industries, creativity is the uniquely human advantage. Here’s why it matters more than ever before...",
      author: "Jane Smith",
      date: "Aug 2025",
      image: CreativeImg,
    },
  ];

  useEffect(() => {
    // Simulate loading delay
    setTimeout(() => {
      const foundPost = posts.find((p) => p.id === parseInt(postId));
      setPost(foundPost || null);
      setLoading(false);
    }, 500);
  }, [postId]);

  if (loading) return <div className="text-center py-10">Loading...</div>;
  if (!post) return <div className="text-center py-10">❌ Post not found</div>;

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-64 object-cover rounded-xl mb-6"
        />
        <h1 className="text-3xl font-bold text-gray-800">{post.title}</h1>
        <p className="text-gray-500 text-sm mt-2">
          By {post.author} • {post.date}
        </p>
        <div className="mt-6 text-gray-700 leading-relaxed">{post.content}</div>
      </div>
    </div>
  );
};

export default PostView;

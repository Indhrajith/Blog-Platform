import React from "react";
import { Link } from "react-router-dom";
import braveImg from '../assets/images/BeBrave.webp';
import ConsistentImg from '../assets/images/StayConsistent.webp';
import CreativeImg from '../assets/images/Creativity.webp';

const Home = () => {
  // Dummy posts
  const posts = [
    {
      id: 1,
      title: "How to Be Brave: Turning Fear Into Strength",
      excerpt:
        "Bravery isn’t the absence of fear, but the decision to move forward despite it...",
      author: "Admin",
      date: "Aug 2025",
      image: braveImg,
    },
    {
      id: 2,
      title: "The Secret to Staying Consistent Every Day",
      excerpt:
        "Consistency beats motivation every single time. Learn simple hacks to stay on track...",
      author: "John Doe",
      date: "Aug 2025",
      image: ConsistentImg,
    },
    {
      id: 3,
      title: "Why Creativity Matters More Than Ever",
      excerpt:
        "In an AI-driven world, creativity is the ultimate human advantage. Here’s why it matters...",
      author: "Jane Smith",
      date: "Aug 2025",
      image: CreativeImg,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Welcome to the Blog Platform
      </h1>
      <p className="text-center text-gray-500 mb-12">
        Discover and share amazing stories from our community.
      </p>

      {/* 🔥 Here is where your code goes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <div
            key={post.id}
            className="max-w-sm bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <img
              className="w-full h-48 object-cover"
              src={
                post.image || "https://source.unsplash.com/random/800x600?blog"
              }
              alt="Post thumbnail"
            />
            <div className="p-4">
              <Link to={`/post/${post.id}`}>
                <h3 className="text-xl font-bold text-gray-800 hover:text-indigo-600 cursor-pointer">
                  {post.title}
                </h3>
              </Link>
              <p className="mt-2 text-gray-600 text-sm">{post.excerpt}</p>
              <div className="mt-4 text-xs text-gray-400">
                By {post.author} • {post.date}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;

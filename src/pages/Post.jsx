import React from "react";

const Post = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
        How to Be Brave
      </h1>
      <p className="text-gray-500 text-sm mb-8">By Admin • Aug 21, 2025</p>
      <div className="prose prose-lg prose-indigo">
        <p>
          Being brave doesn’t mean having no fear. It means facing challenges
          head-on, even when fear is present...
        </p>
        <blockquote>
          “Courage is not the absence of fear, but the triumph over it.” – Nelson
          Mandela
        </blockquote>
      </div>
    </div>
  );
};

export default Post;

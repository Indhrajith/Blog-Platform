import React, { createContext, useReducer, useContext } from "react";

const PostsContext = createContext();

const initialState = {
  posts: [],
  loading: false,
  error: null,
};

function postsReducer(state, action) {
  switch (action.type) {
    case "FETCH_POSTS_REQUEST":
      return { ...state, loading: true, error: null };
    case "FETCH_POSTS_SUCCESS":
      return { ...state, loading: false, posts: action.payload };
    case "FETCH_POSTS_FAILURE":
      return { ...state, loading: false, error: action.payload };
    case "ADD_POST":
      return { ...state, posts: [action.payload, ...state.posts] };
    case "UPDATE_POST":
      return {
        ...state,
        posts: state.posts.map((post) =>
          post.id === action.payload.id ? { ...post, ...action.payload } : post
        ),
      };
    case "REMOVE_POST":
      return {
        ...state,
        posts: state.posts.filter((post) => post.id !== action.payload),
      };
    default:
      return state;
  }
}

export function PostsProvider({ children }) {
  const [state, dispatch] = useReducer(postsReducer, initialState);

  // --- helper actions ---
  const fetchPosts = async () => {
    dispatch({ type: "FETCH_POSTS_REQUEST" });
    try {
      // Example: fetching from localStorage or API
      const stored = JSON.parse(localStorage.getItem("posts")) || [];
      dispatch({ type: "FETCH_POSTS_SUCCESS", payload: stored });
    } catch (err) {
      dispatch({ type: "FETCH_POSTS_FAILURE", payload: err.message });
    }
  };

  const addPost = (post) => {
    dispatch({ type: "ADD_POST", payload: post });
  };

  const updatePost = (post) => {
    dispatch({ type: "UPDATE_POST", payload: post });
  };

  const removePost = (id) => {
    dispatch({ type: "REMOVE_POST", payload: id });
  };

  return (
    <PostsContext.Provider
      value={{
        state,
        fetchPosts,
        addPost,
        updatePost,
        removePost,
      }}
    >
      {children}
    </PostsContext.Provider>
  );
}

export function usePosts() {
  const context = useContext(PostsContext);
  if (!context) {
    throw new Error("usePosts must be used within a PostsProvider");
  }
  return context;
}

import React from "react";
import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Login from "./pages/Login";
import PostView from "./pages/PostView";
import PostEditor from "./pages/PostEditor";
import NotFound from "./pages/NotFound";
import RequireOwner from "./components/RequireOwner";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-purple-700 via-pink-500 to-red-500 text-white">
      {/* Persistent Header */}
      <Header />

      {/* Main content */}
      <main className="container mx-auto py-6 flex-1">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/post/:slug" element={<PostView />} />

          {/* Protected owner-only route */}
          <Route
            path="/new"
            element={
              <RequireOwner>
                <PostEditor />
              </RequireOwner>
            }
          />

          {/* Catch-all route for unknown pages */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

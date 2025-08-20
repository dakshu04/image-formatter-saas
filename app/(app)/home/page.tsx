"use client";
import axios from "axios";
import React, { useCallback, useEffect, useState } from "react";
import { Video } from "@prisma/client"; 
import VideoCard from "@/components/VideoCard";
import { motion } from "framer-motion";

const Home = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchVideos = useCallback(async () => {
    try {
      const response = await axios.get("/api/videos");
      if (Array.isArray(response.data)) {
        setVideos(response.data);
      } else {
        throw new Error("Unexpected response format");
      }
    } catch (error) {
      console.error(error);
      setError("Failed to fetch videos");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVideos();
  }, [fetchVideos]);

  const handleDownload = useCallback((url: string, title: string) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = `${title}.mp4`;
    link.setAttribute("target", "_blank");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
        <motion.div
          className="flex space-x-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
        >
          <motion.span
            className="w-4 h-4 bg-purple-500 rounded-full"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 0 }}
          />
          <motion.span
            className="w-4 h-4 bg-pink-500 rounded-full"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 0.2 }}
          />
          <motion.span
            className="w-4 h-4 bg-orange-500 rounded-full"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 0.4 }}
          />
        </motion.div>
        <p className="mt-6 text-xl font-semibold text-gray-300">Loading videos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 text-red-400 text-xl">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      {/* Header */}
      <div className="text-center py-12">
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400 bg-clip-text text-transparent drop-shadow-lg">
          Explore Videos
        </h1>
        <p className="text-gray-400 mt-2 text-lg">
          Watch, download & enjoy 🚀
        </p>
      </div>

      {/* Videos Grid */}
      <div className="container mx-auto px-6 pb-12">
        {videos.length === 0 ? (
          <div className="flex justify-center items-center text-gray-400 text-lg h-[50vh]">
            No videos available 😢
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video) => (
              <div
                key={video.id}
                className="transform hover:scale-105 transition duration-300"
              >
                <VideoCard video={video} onDownload={handleDownload} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;

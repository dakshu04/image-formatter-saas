"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white font-sans p-6">
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl sm:text-6xl font-bold mb-4 text-center"
      >
        Welcome to <span className="text-indigo-500">Your App</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-lg sm:text-xl text-gray-300 mb-12 text-center max-w-lg"
      >
        Build something amazing with Next.js + Clerk authentication 🚀
      </motion.p>

      {/* Buttons */}
      <div className="flex gap-6">
        <Link href="/sign-up">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 transition text-lg font-semibold shadow-lg"
          >
            Sign Up
          </motion.button>
        </Link>

        <Link href="/sign-in">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-2xl bg-gray-700 hover:bg-gray-600 transition text-lg font-semibold shadow-lg"
          >
            Sign In
          </motion.button>
        </Link>
      </div>
    </div>
  );
}

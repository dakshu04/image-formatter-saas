"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useClerk, useUser } from "@clerk/nextjs";
import {
  LogOutIcon,
  MenuIcon,
  LayoutDashboardIcon,
  Share2Icon,
  UploadIcon,
  ImageIcon,
} from "lucide-react";

const sidebarItems = [
  { href: "/home", icon: LayoutDashboardIcon, label: "Home Page" },
  { href: "/social-share", icon: Share2Icon, label: "Social Share" },
  { href: "/video-upload", icon: UploadIcon, label: "Video Upload" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { signOut } = useClerk();
  const { user } = useUser();

  const handleLogoClick = () => {
    router.push("/");
  };

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="drawer lg:drawer-open min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      {/* Sidebar toggle for mobile */}
      <input
        id="sidebar-drawer"
        type="checkbox"
        className="drawer-toggle"
        checked={sidebarOpen}
        onChange={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Main content */}
      <div className="drawer-content flex flex-col sticky top-0 z-50">
        {/* Navbar */}
        <header className="w-full bg-black/30 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
          <div className="navbar max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Mobile menu button */}
            <div className="flex-none lg:hidden">
              <label
                htmlFor="sidebar-drawer"
                className="btn btn-square btn-ghost drawer-button"
              >
                <MenuIcon className="text-white" />
              </label>
            </div>

            {/* Logo */}
            <div className="flex-1">
              <Link href="/" onClick={handleLogoClick}>
                <div className="normal-case text-2xl font-extrabold tracking-tight cursor-pointer bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400 bg-clip-text text-transparent">
                  Cloudinary Showcase
                </div>
              </Link>
            </div>

            {/* User Info */}
            <div className="flex-none flex items-center space-x-4">
              {user && (
                <>
                  <div className="avatar">
                    <div className="w-9 h-9 rounded-full ring ring-purple-500/40 ring-offset-2">
                      <img
                        src={user.imageUrl}
                        alt={
                          user.username ||
                          user.emailAddresses[0]?.emailAddress ||
                          "User"
                        }
                      />
                    </div>
                  </div>
                  <span className="hidden sm:inline text-sm font-medium text-gray-300 truncate max-w-xs lg:max-w-md">
                    {user.username || user.emailAddresses[0]?.emailAddress}
                  </span>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6">{children}</main>
      </div>

      {/* Sidebar */}
      <div className="drawer-side">
        <label htmlFor="sidebar-drawer" className="drawer-overlay"></label>
        <aside className="bg-black/40 backdrop-blur-xl border-r border-white/10 w-64 h-full flex flex-col shadow-xl">
          {/* Logo/Icon */}
          <div className="flex items-center justify-center py-6">
            <ImageIcon className="w-12 h-12 text-purple-400" />
          </div>

          {/* Sidebar links */}
          <ul className="menu p-4 w-full flex-grow space-y-2">
            {sidebarItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center space-x-4 px-4 py-2 rounded-lg transition-all duration-300 ${
                    pathname === item.href
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg"
                      : "hover:bg-white/10 text-gray-300"
                  }`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Sign out button */}
          {user && (
            <div className="p-4">
              <button
                onClick={handleSignOut}
                className="w-full flex items-center justify-center px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 to-pink-600 hover:scale-105 transition-all duration-300 font-semibold shadow-md"
              >
                <LogOutIcon className="mr-2 h-5 w-5" />
                Sign Out
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

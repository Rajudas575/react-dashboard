import {
  Bell,
  ChevronDown,
  Filter,
  Menu,
  Plus,
  Search,
  Settings,
  Sun,
  Moon,
} from "lucide-react";
import React, { useEffect, useState } from "react";

const Header = ({ sideBarCollapsed, onToggleSidebar }) => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;

    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);
  return (
    <div
      className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b
    border-slate-200/50 dark:border-slate-700/50 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          <button
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300
          hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            onClick={onToggleSidebar}>
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden md:block">
            <h1 className="text-2xl font-black text-slate-800 dark:text-white">
              Dashboard
            </h1>
            <p className="text-sm font-black text-slate-800 dark:text-slate-300">
              Welcome back, Raju! here's what's happening today
            </p>
          </div>
        </div>

        {/* Center */}
        <div className="flex-1 max-w-md mx-8">
          <div className="relative">
            <Search
              className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2
            text-slate-400"
            />
            <input
              type="text"
              placeholder="Search Anything..."
              className="w-full pl-10 pr-4
            py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200
            dark:border-slate-700 rounded-xl text-slate-800 dark:text-white placeholder-slate-500
            focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-transparent transition-all"
            />

            <button
              className="absolute top-1/2 right-2 transform -translate-y-1/2 p-1.5
            text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
              <Filter />
            </button>
          </div>
        </div>
        {/* Right */}
        <div className="flex items-center space-x-3">
          {/* Quic Action */}
          <button
            className="hidden lg:flex items-center space-x-2 py-2 px-4 bg-gradient-to-r
           from-orange-600 to-red-400 text-white rounded-xl hover:shadow-lg transition-all">
            <Plus className="w-4 h-4" />
            <span className="text-sm font-medium">New</span>
          </button>
          {/* Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300
  hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            {darkMode ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>

          {/* Notification */}
          <button
            className="relative p-2.5 rounded-xl text-slate-600 dark:text-slate-300
          hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <Bell className="w-5 h-5" />
            <span
              className="absolute -top-1 w-5 h-5 bg-red-500
            text-white text-xs rounded-full flex items-center justify-center">
              3
            </span>
          </button>

          {/* Setting */}
          <button
            className="relative p-2.5 rounded-xl text-slate-600 dark:text-slate-300
          hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <Settings className="w-5 h-5" />
          </button>
          <button>
            {/* User Profile */}
            <div
              className="flex items-center space-x-3 pl-3 border-l border-slate-200
            dark:border-slate-700">
              <img
                src="https://media.licdn.com/dms/image/v2/C5603AQEaVtAEWSg35w/profile-displayphoto-shrink_100_100/profile-displayphoto-shrink_100_100/0/1517278479142?e=1778716800&v=beta&t=ZDv6XUoipIL85zSVTWHOqGnhmVF7Hx515Rp3mU21J1s"
                alt="User"
                className="w-8 h-8 rounded-full ring-orange-500"
              />
              <div className="hidden md:block">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Raju Das
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Administrator
                </p>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;

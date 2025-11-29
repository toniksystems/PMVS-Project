import React from 'react';
import { Bell, Search, Menu } from 'lucide-react';

export const Header = () => {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-8 fixed top-0 right-0 left-0 md:left-64 z-40">
      <div className="flex items-center md:hidden">
        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-md">
          <Menu className="h-6 w-6" />
        </button>
      </div>

      <div className="flex-1 max-w-xl ml-4 hidden md:block">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:border-deep-500 focus:ring-1 focus:ring-deep-500 sm:text-sm transition duration-150 ease-in-out"
            placeholder="Search personnel, departments, or assets..."
          />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button className="p-2 text-gray-500 hover:text-deep-800 hover:bg-gray-100 rounded-full relative transition-colors">
          <Bell className="h-6 w-6" />
          <span className="absolute top-1.5 right-1.5 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" />
        </button>
        
        <div className="flex items-center space-x-3 border-l pl-4 border-gray-200">
          <div className="hidden md:block text-right">
            <p className="text-sm font-medium text-gray-900">Admin User</p>
            <p className="text-xs text-gray-500">System Administrator</p>
          </div>
          <div className="h-9 w-9 rounded-full bg-deep-800 flex items-center justify-center text-white font-bold">
            AU
          </div>
        </div>
      </div>
    </header>
  );
};

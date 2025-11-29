import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Building2, 
  Anchor, 
  Map, 
  FileBarChart, 
  ShieldCheck, 
  LogOut,
  Settings,
  GraduationCap,
  Bell,
  Briefcase,
  DollarSign,
  Target
} from 'lucide-react';
import { cn } from '../../lib/utils';

const navigation = [
  { name: 'Command Center', href: '/dashboard', icon: LayoutDashboard },
  { name: 'HR Dashboard', href: '/dashboard/hr', icon: Briefcase },
  { name: 'Operations', href: '/dashboard/ops', icon: Target },
  { name: 'Finance', href: '/dashboard/finance', icon: DollarSign },
  { name: 'Personnel', href: '/personnel', icon: Users },
  { name: 'Departments', href: '/departments', icon: Building2 },
  { name: 'Components', href: '/components', icon: Anchor },
  { name: 'Training & Deploy', href: '/training', icon: GraduationCap },
  { name: 'Live Map', href: '/map', icon: Map },
  { name: 'Reports', href: '/reports', icon: FileBarChart },
  { name: 'Audit Logs', href: '/audit', icon: ShieldCheck },
];

export const Sidebar = () => {
  return (
    <div className="hidden md:flex h-screen w-64 flex-col bg-deep-950 text-white fixed left-0 top-0 z-50">
      <div className="flex h-16 items-center px-6 border-b border-deep-800">
        <Anchor className="h-8 w-8 text-deep-400 mr-2" />
        <span className="text-lg font-bold tracking-wider">DEEP BLUE</span>
      </div>
      
      <div className="flex-1 flex flex-col overflow-y-auto py-4 custom-scrollbar">
        <nav className="flex-1 px-2 space-y-1">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  "group flex items-center px-4 py-2.5 text-sm font-medium rounded-md transition-colors",
                  isActive
                    ? "bg-deep-800 text-white"
                    : "text-deep-100 hover:bg-deep-900 hover:text-white"
                )
              }
            >
              <item.icon className="mr-3 h-5 w-5 flex-shrink-0 opacity-75 group-hover:opacity-100" />
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-deep-800">
        <NavLink to="/notifications" className="flex w-full items-center px-4 py-2 text-sm font-medium text-deep-100 hover:bg-deep-900 hover:text-white rounded-md transition-colors mb-1">
          <Bell className="mr-3 h-5 w-5" />
          Notifications
        </NavLink>
        <button className="flex w-full items-center px-4 py-2 text-sm font-medium text-red-400 hover:bg-deep-900 hover:text-red-300 rounded-md transition-colors">
          <LogOut className="mr-3 h-5 w-5" />
          Sign Out
        </button>
      </div>
    </div>
  );
};

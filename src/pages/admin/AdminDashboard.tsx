import React from 'react';
import { Users, ShieldAlert, Plane, Ship, Activity, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const stats = [
  { title: 'Total Personnel', value: '2,543', icon: Users, change: '+12%', trend: 'up' as const },
  { title: 'Active Deployments', value: '845', icon: ShieldAlert, change: '+5%', trend: 'up' as const },
  { title: 'Maritime Assets', value: '124', icon: Ship, change: '0%', trend: 'neutral' as const },
  { title: 'Air Assets', value: '42', icon: Plane, change: '-2%', trend: 'down' as const },
];

const deploymentData = [
  { name: 'Maritime', value: 400, color: '#0ea5e9' },
  { name: 'Land', value: 300, color: '#0284c7' },
  { name: 'Air', value: 145, color: '#0369a1' },
];

const activityData = [
  { name: 'Mon', value: 45 },
  { name: 'Tue', value: 52 },
  { name: 'Wed', value: 38 },
  { name: 'Thu', value: 65 },
  { name: 'Fri', value: 48 },
  { name: 'Sat', value: 25 },
  { name: 'Sun', value: 15 },
];

export const AdminDashboard = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Command Center Overview</h1>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full flex items-center">
            <Activity className="w-3 h-3 mr-1" /> System Operational
          </span>
          <span>Last updated: Just now</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                  <h3 className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</h3>
                </div>
                <div className="p-3 bg-deep-50 rounded-lg">
                  <stat.icon className="h-6 w-6 text-deep-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <span className={stat.trend === 'up' ? 'text-green-600' : stat.trend === 'down' ? 'text-red-600' : 'text-gray-600'}>
                  {stat.change}
                </span>
                <span className="text-gray-500 ml-2">from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Check-in Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activityData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    cursor={{ fill: '#f0f9ff' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="value" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Deployment Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deploymentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={110}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {deploymentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute">
                <div className="text-center">
                  <span className="text-3xl font-bold text-gray-900">845</span>
                  <p className="text-sm text-gray-500">Deployed</p>
                </div>
              </div>
            </div>
            <div className="flex justify-center space-x-6 mt-4">
              {deploymentData.map((entry, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: entry.color }} />
                  <span className="text-sm text-gray-600">{entry.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Alerts */}
      <Card>
        <CardHeader>
          <CardTitle>Recent System Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-start p-4 bg-gray-50 rounded-lg border border-gray-100">
                <ShieldAlert className="h-5 w-5 text-amber-500 mt-0.5 mr-3" />
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">Unusual Check-in Location Detected</h4>
                  <p className="text-sm text-gray-600 mt-1">Personnel ID #8823 checked in from unauthorized zone in Sector 4.</p>
                  <span className="text-xs text-gray-400 mt-2 block">2 hours ago</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

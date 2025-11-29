import React from 'react';
import { Radio, Target, AlertTriangle, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { mockDeployments } from '../../data/mock';

export const OperationsDashboard = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Operations Command</h1>
        <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-bold flex items-center animate-pulse">
          <Radio className="w-4 h-4 mr-2" /> DEFCON 4
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gray-900 text-white border-gray-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Active Missions</p>
                <h3 className="text-3xl font-bold mt-1">12</h3>
              </div>
              <Target className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gray-900 text-white border-gray-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Critical Alerts</p>
                <h3 className="text-3xl font-bold mt-1">3</h3>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gray-900 text-white border-gray-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Asset Readiness</p>
                <h3 className="text-3xl font-bold mt-1">94%</h3>
              </div>
              <Activity className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Live Mission Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockDeployments.filter(d => d.status === 'Active').map((mission) => (
                  <div key={mission.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg bg-gray-50">
                    <div>
                      <h4 className="font-bold text-gray-900">{mission.missionName}</h4>
                      <p className="text-sm text-gray-500">{mission.location} • {mission.component}</p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block w-2 h-2 bg-green-500 rounded-full mb-1 animate-pulse"></span>
                      <p className="text-xs font-medium text-green-700">LIVE</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Recent Comms</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="text-sm border-b border-gray-100 pb-3 last:border-0">
                  <div className="flex justify-between text-xs text-gray-400 mb-1">
                    <span>Alpha Team</span>
                    <span>10:4{i} AM</span>
                  </div>
                  <p className="text-gray-700">Sector {i} secure. Proceeding to checkpoint Delta.</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

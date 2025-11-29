import React from 'react';
import { Anchor, Plane, Ship, Activity, Radio } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { mockComponents } from '../../data/mock';

const getIcon = (type: string) => {
  switch (type) {
    case 'Maritime': return <Anchor className="h-6 w-6" />;
    case 'UAV': return <Radio className="h-6 w-6" />;
    case 'Helicopter': return <Activity className="h-6 w-6" />; // Using Activity as placeholder for Heli
    case 'Aircraft': return <Plane className="h-6 w-6" />;
    case 'Vessel': return <Ship className="h-6 w-6" />;
    default: return <Anchor className="h-6 w-6" />;
  }
};

export const ComponentList = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Deep Blue Components</h1>
        <p className="text-sm text-gray-500 mt-1">Status overview of all project assets and components.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockComponents.map((comp) => (
          <Card key={comp.id} className="border-l-4 border-l-deep-600">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-deep-50 rounded-full text-deep-600">
                    {getIcon(comp.type)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{comp.name}</h3>
                    <p className="text-sm text-gray-500">{comp.type} Component</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">{comp.readiness}%</div>
                  <p className="text-xs text-gray-500">Readiness</p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 uppercase">Personnel</p>
                  <p className="text-lg font-semibold text-gray-900">{comp.personnelCount}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 uppercase">Active Deployments</p>
                  <p className="text-lg font-semibold text-gray-900">{comp.activeDeployments}</p>
                </div>
              </div>

              <div className="mt-4">
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className={`h-2.5 rounded-full ${comp.readiness > 90 ? 'bg-green-600' : comp.readiness > 75 ? 'bg-yellow-500' : 'bg-red-600'}`} 
                    style={{ width: `${comp.readiness}%` }}
                  ></div>
                </div>
                <p className="text-xs text-right mt-1 text-gray-500">Operational Capacity</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

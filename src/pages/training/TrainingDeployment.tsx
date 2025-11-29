import React, { useState } from 'react';
import { Calendar, BookOpen, Map, Clock, Users, ChevronRight, Plus } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Tabs } from '../../components/ui/Tabs';
import { mockTrainingSessions, mockDeployments } from '../../data/mock';

export const TrainingDeployment = () => {
  const [activeTab, setActiveTab] = useState('training');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Training & Deployment</h1>
          <p className="text-sm text-gray-500 mt-1">Manage personnel readiness and active missions.</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" /> 
          {activeTab === 'training' ? 'Schedule Training' : 'Create Deployment'}
        </Button>
      </div>

      <Tabs 
        tabs={[
          { id: 'training', label: 'Training Schedules' },
          { id: 'deployments', label: 'Mission Deployments' }
        ]} 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />

      {activeTab === 'training' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockTrainingSessions.map((session) => (
            <Card key={session.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    session.status === 'Upcoming' ? 'bg-blue-100 text-blue-800' :
                    session.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {session.status}
                  </span>
                </div>
                <CardTitle className="mt-4 text-lg">{session.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-2" /> {session.date}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="h-4 w-4 mr-2" /> {session.duration}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Users className="h-4 w-4 mr-2" /> {session.attendees} Attendees
                </div>
                <div className="pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Instructor:</span>
                    <span className="font-medium text-gray-900">{session.instructor}</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-2">View Details</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {mockDeployments.map((deploy) => (
            <Card key={deploy.id} className="overflow-hidden">
              <div className="flex flex-col md:flex-row">
                <div className="bg-deep-900 w-full md:w-2 p-0 md:h-auto"></div>
                <div className="flex-1 p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{deploy.missionName}</h3>
                      <div className="flex items-center text-sm text-gray-500 mt-1">
                        <Map className="h-4 w-4 mr-1" /> {deploy.location}
                        <span className="mx-2">•</span>
                        <span className="font-medium text-deep-600">{deploy.component} Component</span>
                      </div>
                    </div>
                    <div className="mt-2 md:mt-0">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        deploy.status === 'Active' ? 'bg-green-100 text-green-800' :
                        deploy.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {deploy.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-t border-b border-gray-100">
                    <div>
                      <p className="text-xs text-gray-500 uppercase">Start Date</p>
                      <p className="font-medium text-gray-900">{deploy.startDate}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase">End Date</p>
                      <p className="font-medium text-gray-900">{deploy.endDate}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase">Personnel</p>
                      <p className="font-medium text-gray-900">{deploy.personnelCount}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase">Duration</p>
                      <p className="font-medium text-gray-900">60 Days</p>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <Button variant="ghost" size="sm" className="text-deep-600 hover:text-deep-700">
                      View Mission Report <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

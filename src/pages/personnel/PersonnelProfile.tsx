import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Tabs } from '../../components/ui/Tabs';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { mockPersonnel, mockDeployments, mockCheckIns } from '../../data/mock';
import { User, MapPin, Phone, Mail, Calendar, Shield } from 'lucide-react';

export const PersonnelProfile = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  
  // In real app, fetch by ID. Here we find from mock.
  const person = mockPersonnel.find(p => p.id === id) || mockPersonnel[0];

  return (
    <div className="space-y-6">
      {/* Header Profile Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="h-24 w-24 rounded-full bg-deep-100 flex items-center justify-center text-deep-700 text-2xl font-bold border-4 border-white shadow-lg">
            {person.firstName[0]}{person.lastName[0]}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900">{person.firstName} {person.lastName}</h1>
            <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600">
              <span className="flex items-center"><Shield className="w-4 h-4 mr-1" /> {person.rank}</span>
              <span className="flex items-center"><MapPin className="w-4 h-4 mr-1" /> {person.departmentName}</span>
              <span className="flex items-center"><Mail className="w-4 h-4 mr-1" /> {person.email}</span>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className={`px-3 py-1 rounded-full text-sm font-bold ${
              person.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
            }`}>
              {person.status}
            </span>
            <span className="text-xs text-gray-400 mt-2">ID: {person.id.slice(0,8)}</span>
          </div>
        </div>
      </div>

      <Tabs 
        tabs={[
          { id: 'overview', label: 'Overview' },
          { id: 'deployments', label: 'Deployments' },
          { id: 'training', label: 'Training & Certs' },
          { id: 'finance', label: 'Financial' },
          { id: 'audit', label: 'Audit Trail' },
        ]} 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader><CardTitle>Biodata</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="text-gray-500">Full Name</span><p className="font-medium">{person.firstName} {person.lastName}</p></div>
                <div><span className="text-gray-500">Date of Birth</span><p className="font-medium">12 Aug 1985</p></div>
                <div><span className="text-gray-500">Gender</span><p className="font-medium">Male</p></div>
                <div><span className="text-gray-500">Blood Group</span><p className="font-medium">O+</p></div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Emergency Contact</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                 <Phone className="text-gray-400" />
                 <div>
                   <p className="font-medium">Sarah Connor (Wife)</p>
                   <p className="text-sm text-gray-500">+234 800 123 4567</p>
                 </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'deployments' && (
        <Card>
          <CardHeader><CardTitle>Deployment History</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockDeployments.map(d => (
                <div key={d.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-bold">{d.missionName}</h4>
                    <p className="text-sm text-gray-500">{d.location} • {d.startDate} to {d.endDate}</p>
                  </div>
                  <span className="text-xs font-medium bg-white px-2 py-1 rounded border">{d.status}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
      
      {/* Other tabs would follow similar pattern */}
    </div>
  );
};

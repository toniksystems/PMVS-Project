import React, { useState } from 'react';
import { Plus, Building2, Users, DollarSign, Activity } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { mockDepartments } from '../../data/mock';

export const DepartmentList = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDepartments = mockDepartments.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.head.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Department Management</h1>
          <p className="text-sm text-gray-500 mt-1">Oversee operational units and resource allocation.</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" /> Add Department
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredDepartments.map((dept) => (
          <Card key={dept.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div className="p-2 bg-deep-100 rounded-lg">
                  <Building2 className="h-6 w-6 text-deep-700" />
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  dept.status === 'Operational' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {dept.status}
                </span>
              </div>
              <CardTitle className="mt-4 text-lg">{dept.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 mt-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 flex items-center">
                    <Users className="h-4 w-4 mr-2" /> Personnel
                  </span>
                  <span className="font-semibold text-gray-900">{dept.personnelCount}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 flex items-center">
                    <Activity className="h-4 w-4 mr-2" /> Head
                  </span>
                  <span className="font-semibold text-gray-900">{dept.head}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 flex items-center">
                    <DollarSign className="h-4 w-4 mr-2" /> Budget
                  </span>
                  <span className="font-semibold text-gray-900">${dept.budget.toLocaleString()}</span>
                </div>
                <div className="pt-4 border-t border-gray-100 flex space-x-2">
                  <Button variant="outline" size="sm" className="w-full">View Details</Button>
                  <Button variant="ghost" size="sm" className="w-full">Edit</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

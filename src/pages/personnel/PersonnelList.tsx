import React, { useState } from 'react';
import { Plus, Filter, MoreHorizontal, MapPin } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { mockPersonnel } from '../../data/mock';
import { useForm } from 'react-hook-form';

export const PersonnelList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  const filteredPersonnel = mockPersonnel.filter(p => 
    p.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.departmentName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const onSubmit = (data: any) => {
    console.log(data);
    setIsModalOpen(false);
    reset();
    // In a real app, this would call an API
    alert("Personnel Added Successfully (Mock)");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Personnel Management</h1>
          <p className="text-sm text-gray-500 mt-1">Manage and verify all Deep Blue project staff.</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="secondary">
            <Filter className="h-4 w-4 mr-2" /> Filter
          </Button>
          <Button onClick={() => setIsModalOpen(true)}>
            <Plus className="h-4 w-4 mr-2" /> Add Personnel
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search personnel by name, rank, or department..."
              className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-deep-500 focus:border-deep-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 font-medium">Name</th>
                  <th className="px-6 py-3 font-medium">Rank & Component</th>
                  <th className="px-6 py-3 font-medium">Department</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">Contact</th>
                  <th className="px-6 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPersonnel.slice(0, 10).map((person) => (
                  <tr key={person.id} className="bg-white border-b hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">
                      <div className="flex items-center">
                        <div className="h-10 w-10 rounded-full bg-deep-100 flex items-center justify-center text-deep-700 font-bold mr-3">
                          {person.firstName[0]}{person.lastName[0]}
                        </div>
                        <div>
                          <div className="font-semibold">{person.firstName} {person.lastName}</div>
                          <div className="text-xs text-gray-500">ID: {person.id.slice(0, 8)}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-gray-900">{person.rank}</div>
                      <div className="text-xs text-gray-500">{person.component}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{person.departmentName}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                        ${person.status === 'Active' ? 'bg-green-100 text-green-800' : 
                          person.status === 'Deployed' ? 'bg-blue-100 text-blue-800' :
                          person.status === 'Leave' ? 'bg-yellow-100 text-yellow-800' : 
                          'bg-gray-100 text-gray-800'}`}>
                        {person.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500">
                      <div>{person.email}</div>
                      <div className="text-xs">{person.phone}</div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-gray-400 hover:text-deep-600">
                        <MoreHorizontal className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Add Personnel Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Personnel">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
              <input {...register('firstName')} className="w-full border border-gray-300 rounded-md p-2" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
              <input {...register('lastName')} className="w-full border border-gray-300 rounded-md p-2" required />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input {...register('email')} type="email" className="w-full border border-gray-300 rounded-md p-2" required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rank</label>
              <input {...register('rank')} className="w-full border border-gray-300 rounded-md p-2" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Component</label>
              <select {...register('component')} className="w-full border border-gray-300 rounded-md p-2">
                <option>Maritime</option>
                <option>UAV</option>
                <option>Helicopter</option>
                <option>Aircraft</option>
                <option>Vessel</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
            <select {...register('department')} className="w-full border border-gray-300 rounded-md p-2">
              <option>Logistics & Supply</option>
              <option>Intelligence</option>
              <option>Field Operations</option>
              <option>Medical Corps</option>
            </select>
          </div>

          <div className="pt-4 flex justify-end space-x-3">
            <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Create Profile</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

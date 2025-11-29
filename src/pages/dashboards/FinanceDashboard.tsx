import React from 'react';
import { DollarSign, TrendingUp, CreditCard, PieChart as PieIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const financeStats = [
  { title: 'Total Budget', value: '$24.5M', icon: DollarSign, change: 'FY 2023' },
  { title: 'Utilized', value: '$18.2M', icon: PieIcon, change: '74%' },
  { title: 'Allowances Paid', value: '$4.2M', icon: CreditCard, change: 'This Month' },
  { title: 'Proj. Variance', value: '+2.4%', icon: TrendingUp, change: 'On Track' },
];

const budgetData = [
  { name: 'Logistics', allocated: 5000, spent: 4200 },
  { name: 'Ops', allocated: 8000, spent: 7500 },
  { name: 'Personnel', allocated: 6000, spent: 5800 },
  { name: 'Maint.', allocated: 3000, spent: 1200 },
  { name: 'R&D', allocated: 2500, spent: 1000 },
];

export const FinanceDashboard = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Financial Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {financeStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</h3>
                <span className="text-xs text-gray-500">{stat.change}</span>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <stat.icon className="h-6 w-6 text-green-600" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Budget Allocation vs Utilization (in '000s)</CardTitle>
        </CardHeader>
        <CardContent className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={budgetData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="allocated" fill="#e5e7eb" name="Allocated" />
              <Bar dataKey="spent" fill="#059669" name="Utilized" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

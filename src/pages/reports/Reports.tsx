import React from 'react';
import { FileText, Download, Calendar, Filter } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';

const reportTypes = [
  { title: 'Weekly Deployment Summary', desc: 'Overview of all personnel movements and assignments for the week.', date: 'Oct 24, 2023' },
  { title: 'Monthly Financial Audit', desc: 'Detailed breakdown of allowances, logistics costs, and budget utilization.', date: 'Oct 01, 2023' },
  { title: 'Training Compliance Report', desc: 'Status of certifications and mandatory training completion rates.', date: 'Sep 28, 2023' },
  { title: 'Incident & Anomaly Log', desc: 'List of flagged check-ins and security alerts.', date: 'Sep 15, 2023' },
];

export const Reports = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-sm text-gray-500 mt-1">Generate and export system data.</p>
        </div>
        <Button>
          <FileText className="h-4 w-4 mr-2" /> Generate New Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Recent Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reportTypes.map((report, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100 hover:bg-gray-100 transition-colors">
                  <div className="flex items-start space-x-4">
                    <div className="p-2 bg-white rounded border border-gray-200">
                      <FileText className="h-6 w-6 text-deep-600" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900">{report.title}</h4>
                      <p className="text-sm text-gray-500 mt-0.5">{report.desc}</p>
                      <span className="text-xs text-gray-400 mt-1 flex items-center">
                        <Calendar className="h-3 w-3 mr-1" /> {report.date}
                      </span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Export Options</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 border border-dashed border-gray-300 rounded-lg text-center space-y-2">
              <p className="text-sm font-medium text-gray-900">Custom Data Export</p>
              <p className="text-xs text-gray-500">Select parameters to export raw data to Excel/CSV.</p>
              <Button variant="secondary" size="sm" className="w-full mt-2">
                <Filter className="h-3 w-3 mr-2" /> Configure Export
              </Button>
            </div>
            
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-gray-900">Quick Exports</h4>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded flex justify-between items-center">
                All Personnel List (CSV) <Download className="h-3 w-3" />
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded flex justify-between items-center">
                Department Budgets (XLSX) <Download className="h-3 w-3" />
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded flex justify-between items-center">
                Check-in Logs (Last 30 Days) <Download className="h-3 w-3" />
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

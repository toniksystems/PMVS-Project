import React from 'react';
import { Shield, AlertCircle, CheckCircle, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { mockAuditLogs } from '../../data/mock';

const getSeverityIcon = (severity: string) => {
  switch (severity) {
    case 'High': return <AlertCircle className="h-5 w-5 text-red-500" />;
    case 'Medium': return <Info className="h-5 w-5 text-amber-500" />;
    case 'Low': return <CheckCircle className="h-5 w-5 text-green-500" />;
    default: return <Shield className="h-5 w-5 text-gray-500" />;
  }
};

export const AuditLogs = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">System Audit Logs</h1>
        <p className="text-sm text-gray-500 mt-1">Track all administrative actions and system changes.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Activity Log</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 font-medium">Severity</th>
                  <th className="px-6 py-3 font-medium">Action</th>
                  <th className="px-6 py-3 font-medium">User</th>
                  <th className="px-6 py-3 font-medium">Details</th>
                  <th className="px-6 py-3 font-medium text-right">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {mockAuditLogs.map((log) => (
                  <tr key={log.id} className="bg-white border-b hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        {getSeverityIcon(log.severity)}
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full
                          ${log.severity === 'High' ? 'bg-red-100 text-red-800' : 
                            log.severity === 'Medium' ? 'bg-amber-100 text-amber-800' : 
                            'bg-green-100 text-green-800'}`}>
                          {log.severity}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">{log.action}</td>
                    <td className="px-6 py-4 text-gray-600">{log.user}</td>
                    <td className="px-6 py-4 text-gray-500 max-w-xs truncate" title={log.details}>
                      {log.details}
                    </td>
                    <td className="px-6 py-4 text-right text-gray-500 font-mono text-xs">
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

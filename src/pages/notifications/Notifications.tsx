import React from 'react';
import { Bell, AlertTriangle, Info, CheckCircle, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { mockNotifications } from '../../data/mock';

const getIcon = (type: string) => {
  switch (type) {
    case 'alert': return <AlertTriangle className="h-5 w-5 text-red-500" />;
    case 'warning': return <Clock className="h-5 w-5 text-amber-500" />;
    case 'success': return <CheckCircle className="h-5 w-5 text-green-500" />;
    default: return <Info className="h-5 w-5 text-blue-500" />;
  }
};

export const Notifications = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Notifications Center</h1>
        <button className="text-sm text-deep-600 hover:underline">Mark all as read</button>
      </div>

      <Card>
        <CardContent className="p-0">
          {mockNotifications.map((notif, index) => (
            <div 
              key={notif.id} 
              className={`flex items-start p-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors ${!notif.read ? 'bg-blue-50/50' : ''}`}
            >
              <div className="mr-4 mt-1">
                {getIcon(notif.type)}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className={`text-sm font-semibold ${!notif.read ? 'text-gray-900' : 'text-gray-700'}`}>
                    {notif.title}
                  </h4>
                  <span className="text-xs text-gray-400">{notif.timestamp}</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">{notif.message}</p>
              </div>
              {!notif.read && (
                <div className="ml-4 mt-2 w-2 h-2 bg-blue-500 rounded-full"></div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

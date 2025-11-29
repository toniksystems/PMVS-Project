import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Send, ShieldCheck, AlertTriangle } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';

export const RealTimeCheckIn = () => {
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCheckIn = () => {
    setLoading(true);
    setStatus('idle');
    
    // Simulate Geolocation API
    setTimeout(() => {
      setLocation({ lat: 6.5244, lng: 3.3792 }); // Lagos coordinates
      setLoading(false);
      setStatus('success');
    }, 2000);
  };

  return (
    <div className="max-w-md mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">Daily Check-In</h1>
        <p className="text-gray-500">Verify your location and status for the record.</p>
      </div>

      <Card className="border-t-4 border-t-deep-600">
        <CardContent className="pt-6 text-center space-y-6">
          <div className="flex flex-col items-center justify-center space-y-2">
            <Clock className="h-8 w-8 text-deep-500" />
            <div className="text-3xl font-mono font-bold text-gray-900">
              {currentTime.toLocaleTimeString()}
            </div>
            <div className="text-sm text-gray-500">
              {currentTime.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg text-left space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Mission ID</span>
              <span className="font-medium text-gray-900">OP-DELTA-22</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Required Zone</span>
              <span className="font-medium text-gray-900">Sector 4 (Maritime)</span>
            </div>
          </div>

          {status === 'success' && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start text-left animate-in fade-in slide-in-from-bottom-4">
              <ShieldCheck className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-semibold text-green-900">Check-In Verified</h4>
                <p className="text-xs text-green-700 mt-1">
                  Location confirmed at Lat: {location?.lat}, Lng: {location?.lng}. Timestamp logged.
                </p>
              </div>
            </div>
          )}

          <Button 
            size="lg" 
            className="w-full h-14 text-lg shadow-lg shadow-deep-200" 
            onClick={handleCheckIn}
            isLoading={loading}
            disabled={status === 'success'}
          >
            {status === 'success' ? 'Checked In' : (
              <>
                <MapPin className="mr-2 h-5 w-5" />
                Verify Location & Check In
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      <div className="text-center">
        <button className="text-sm text-red-500 hover:text-red-600 font-medium flex items-center justify-center w-full">
          <AlertTriangle className="h-4 w-4 mr-1" />
          Report an Emergency
        </button>
      </div>
    </div>
  );
};

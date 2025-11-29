import React, { useState, useEffect } from 'react';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';
import { MapPin, WifiOff, Wifi, RefreshCw } from 'lucide-react';
import { toast } from 'react-toastify';

// Mock hook for offline queue
const useOfflineQueue = () => {
  const [queue, setQueue] = useState<any[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('checkin_queue');
    if (stored) setQueue(JSON.parse(stored));
  }, []);

  const addToQueue = (data: any) => {
    const newQueue = [...queue, { ...data, id: Date.now(), timestamp: new Date().toISOString() }];
    setQueue(newQueue);
    localStorage.setItem('checkin_queue', JSON.stringify(newQueue));
  };

  const clearQueue = () => {
    setQueue([]);
    localStorage.removeItem('checkin_queue');
  };

  return { queue, addToQueue, clearQueue };
};

export const OfflineCheckIn = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const { queue, addToQueue, clearQueue } = useOfflineQueue();
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleCheckIn = () => {
    // Mock Geolocation
    const checkInData = {
      lat: 6.5244,
      lng: 3.3792,
      mission: 'OP-DELTA'
    };

    if (isOnline) {
      toast.success('Checked in successfully!');
    } else {
      addToQueue(checkInData);
      toast.info('Offline: Check-in queued.');
    }
  };

  const syncQueue = async () => {
    if (queue.length === 0) return;
    setSyncing(true);
    // Simulate API Sync
    setTimeout(() => {
      clearQueue();
      setSyncing(false);
      toast.success('All offline check-ins synced!');
    }, 2000);
  };

  return (
    <div className="max-w-md mx-auto space-y-6 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Daily Check-In</h1>
        {isOnline ? <Wifi className="text-green-500" /> : <WifiOff className="text-red-500" />}
      </div>

      <Card className="border-t-4 border-t-deep-600">
        <CardContent className="pt-6 text-center space-y-6">
          <div className="bg-gray-50 p-4 rounded-lg text-left">
            <p className="text-sm text-gray-500">Status</p>
            <p className="font-bold text-lg">{isOnline ? 'Online - Connected' : 'Offline - Local Mode'}</p>
          </div>

          <Button size="lg" className="w-full h-16 text-lg" onClick={handleCheckIn}>
            <MapPin className="mr-2" /> Check In Now
          </Button>

          {!isOnline && (
            <p className="text-xs text-amber-600">
              Check-ins will be saved locally and synced when connection is restored.
            </p>
          )}
        </CardContent>
      </Card>

      {queue.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-gray-700">{queue.length} Pending Check-ins</span>
              <Button size="sm" variant="outline" onClick={syncQueue} disabled={!isOnline || syncing}>
                <RefreshCw className={`h-4 w-4 mr-2 ${syncing ? 'animate-spin' : ''}`} />
                Sync
              </Button>
            </div>
            <div className="text-xs text-gray-500">
              Last queued: {new Date(queue[queue.length - 1].timestamp).toLocaleTimeString()}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

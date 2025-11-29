export type Role = 'ADMIN' | 'HR' | 'OPERATIONS' | 'FINANCE' | 'COMMANDER' | 'PERSONNEL';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  departmentId?: string;
  componentId?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface Personnel {
  id: string;
  serviceNumber: string;
  firstName: string;
  lastName: string;
  rank: string;
  email: string;
  phone: string;
  departmentId: string;
  departmentName: string;
  component: 'Maritime' | 'UAV' | 'Helicopter' | 'Aircraft' | 'Vessel';
  status: 'Active' | 'Deployed' | 'Leave' | 'Training' | 'Suspended';
  joinDate: string;
  location?: { lat: number; lng: number };
  photoUrl?: string;
  emergencyContact?: {
    name: string;
    phone: string;
    relation: string;
  };
}

export interface CheckIn {
  id: string;
  personnelId: string;
  personnelName: string;
  location: string;
  coordinates: { lat: number; lng: number };
  timestamp: string;
  missionId?: string;
  status: 'Verified' | 'Flagged' | 'Pending';
  deviceId?: string;
  isOfflineSync?: boolean;
}

export interface Deployment {
  id: string;
  missionName: string;
  location: string;
  component: string;
  startDate: string;
  endDate: string;
  status: 'Active' | 'Scheduled' | 'Completed';
  personnelIds: string[];
}

export interface TrainingSession {
  id: string;
  title: string;
  type: string;
  date: string;
  status: 'Upcoming' | 'Completed';
  attendees: string[];
}

export interface AuditLog {
  id: string;
  action: string;
  actorId: string;
  actorName: string;
  targetId?: string;
  details: string;
  timestamp: string;
  severity: 'info' | 'warning' | 'critical';
}

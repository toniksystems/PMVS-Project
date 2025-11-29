import { faker } from '@faker-js/faker';
import { Personnel, Department, DeepBlueComponent, CheckIn, AuditLog, TrainingSession, Deployment, Notification } from '../types';

// --- Personnel ---
export const generatePersonnel = (count: number): Personnel[] => {
  return Array.from({ length: count }).map(() => ({
    id: faker.string.uuid(),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    rank: faker.person.jobTitle(),
    email: faker.internet.email(),
    phone: faker.phone.number(),
    departmentId: faker.string.uuid(),
    departmentName: faker.commerce.department(),
    component: faker.helpers.arrayElement(['Maritime', 'UAV', 'Helicopter', 'Aircraft', 'Vessel']),
    status: faker.helpers.arrayElement(['Active', 'Deployed', 'Leave', 'Training']),
    joinDate: faker.date.past().toISOString(),
    location: {
      lat: faker.location.latitude({ max: 10, min: 4 }), // Approximate Nigeria latitudes
      lng: faker.location.longitude({ max: 14, min: 3 }) // Approximate Nigeria longitudes
    }
  }));
};

export const mockPersonnel = generatePersonnel(50);

// --- Departments ---
export const mockDepartments: Department[] = [
  { id: '1', name: 'Logistics & Supply', head: 'Capt. John Price', personnelCount: 120, budget: 5000000, status: 'Operational' },
  { id: '2', name: 'Intelligence', head: 'Lt. Sarah Connor', personnelCount: 45, budget: 2500000, status: 'Operational' },
  { id: '3', name: 'Field Operations', head: 'Maj. Alan Dutch', personnelCount: 200, budget: 8000000, status: 'Operational' },
  { id: '4', name: 'Medical Corps', head: 'Dr. Leonard McCoy', personnelCount: 30, budget: 1200000, status: 'Under Review' },
  { id: '5', name: 'Communications', head: 'Sgt. Apone', personnelCount: 65, budget: 3000000, status: 'Operational' },
];

// --- Components ---
export const mockComponents: DeepBlueComponent[] = [
  { id: 'c1', name: 'Alpha Maritime Squadron', type: 'Maritime', personnelCount: 150, activeDeployments: 45, readiness: 92 },
  { id: 'c2', name: 'Eagle Eye UAV Unit', type: 'UAV', personnelCount: 40, activeDeployments: 12, readiness: 88 },
  { id: 'c3', name: 'Rapid Response Heli', type: 'Helicopter', personnelCount: 60, activeDeployments: 20, readiness: 75 },
  { id: 'c4', name: 'Coastal Patrol Vessels', type: 'Vessel', personnelCount: 200, activeDeployments: 80, readiness: 95 },
  { id: 'c5', name: 'Reconnaissance Air Wing', type: 'Aircraft', personnelCount: 35, activeDeployments: 10, readiness: 85 },
];

// --- Check-Ins ---
export const generateCheckIns = (count: number): CheckIn[] => {
  return Array.from({ length: count }).map(() => ({
    id: faker.string.uuid(),
    personnelId: faker.string.uuid(),
    personnelName: faker.person.fullName(),
    location: `${faker.location.city()}, Sector ${faker.number.int({ min: 1, max: 10 })}`,
    coordinates: {
      lat: faker.location.latitude({ max: 10, min: 4 }),
      lng: faker.location.longitude({ max: 14, min: 3 })
    },
    timestamp: faker.date.recent().toISOString(),
    mission: faker.helpers.arrayElement(['Patrol Alpha', 'Surveillance Bravo', 'Training Exercise', 'Base Standby']),
    status: faker.helpers.arrayElement(['Verified', 'Verified', 'Verified', 'Flagged'])
  }));
};

export const mockCheckIns = generateCheckIns(20);

// --- Audit Logs ---
export const generateAuditLogs = (count: number): AuditLog[] => {
  return Array.from({ length: count }).map(() => ({
    id: faker.string.uuid(),
    action: faker.helpers.arrayElement(['User Login', 'Profile Update', 'Deployment Authorization', 'Report Export', 'System Config Change']),
    user: faker.person.fullName(),
    details: faker.lorem.sentence(),
    timestamp: faker.date.recent().toISOString(),
    severity: faker.helpers.arrayElement(['Low', 'Low', 'Medium', 'High'])
  }));
};

export const mockAuditLogs = generateAuditLogs(15);

// --- Training Sessions ---
export const mockTrainingSessions: TrainingSession[] = [
  { id: 't1', title: 'Maritime Safety Protocol', type: 'Certification', instructor: 'Cdr. Shepard', date: '2023-11-15', duration: '3 Days', attendees: 25, status: 'Upcoming' },
  { id: 't2', title: 'UAV Advanced Piloting', type: 'Workshop', instructor: 'Lt. Mitchell', date: '2023-11-10', duration: '1 Week', attendees: 12, status: 'In Progress' },
  { id: 't3', title: 'Emergency Response Drill', type: 'Drill', instructor: 'Sgt. Foley', date: '2023-10-28', duration: '4 Hours', attendees: 150, status: 'Completed' },
  { id: 't4', title: 'Physical Conditioning', type: 'Physical', instructor: 'Coach Carter', date: '2023-11-20', duration: '2 Hours', attendees: 40, status: 'Upcoming' },
];

// --- Deployments ---
export const mockDeployments: Deployment[] = [
  { id: 'd1', missionName: 'Operation Deep Watch', location: 'Gulf of Guinea', component: 'Maritime', personnelCount: 120, startDate: '2023-10-01', endDate: '2023-12-01', status: 'Active' },
  { id: 'd2', missionName: 'Coastal Recon Alpha', location: 'Lagos Sector', component: 'UAV', personnelCount: 15, startDate: '2023-11-05', endDate: '2023-11-25', status: 'Active' },
  { id: 'd3', missionName: 'Border Patrol Support', location: 'Calabar Region', component: 'Helicopter', personnelCount: 30, startDate: '2023-12-10', endDate: '2024-01-10', status: 'Scheduled' },
  { id: 'd4', missionName: 'Joint Task Force Exercise', location: 'Delta State', component: 'Vessel', personnelCount: 200, startDate: '2023-09-01', endDate: '2023-09-30', status: 'Completed' },
];

// --- Notifications ---
export const mockNotifications: Notification[] = [
  { id: 'n1', title: 'Emergency Alert', message: 'Unidentified vessel detected in Sector 7.', type: 'alert', timestamp: '10 mins ago', read: false },
  { id: 'n2', title: 'Training Reminder', message: 'Maritime Safety Protocol starts tomorrow at 0800.', type: 'info', timestamp: '2 hours ago', read: false },
  { id: 'n3', title: 'Deployment Approved', message: 'Operation Deep Watch phase 2 has been authorized.', type: 'success', timestamp: '5 hours ago', read: true },
  { id: 'n4', title: 'System Maintenance', message: 'Server maintenance scheduled for Sunday 0200 hrs.', type: 'warning', timestamp: '1 day ago', read: true },
];

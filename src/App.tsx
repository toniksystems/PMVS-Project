import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AuthGuard } from './components/auth/AuthGuard';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Loader2 } from 'lucide-react';

// Lazy Load Pages
const Login = lazy(() => import('./pages/auth/Login').then(module => ({ default: module.Login })));
const MFA = lazy(() => import('./pages/auth/MFA').then(module => ({ default: module.MFA })));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard').then(module => ({ default: module.AdminDashboard })));
const HRDashboard = lazy(() => import('./pages/dashboards/HRDashboard').then(module => ({ default: module.HRDashboard })));
const OperationsDashboard = lazy(() => import('./pages/dashboards/OperationsDashboard').then(module => ({ default: module.OperationsDashboard })));
const PersonnelList = lazy(() => import('./pages/personnel/PersonnelList').then(module => ({ default: module.PersonnelList })));
const PersonnelProfile = lazy(() => import('./pages/personnel/PersonnelProfile').then(module => ({ default: module.PersonnelProfile })));
const OfflineCheckIn = lazy(() => import('./pages/checkin/OfflineCheckIn').then(module => ({ default: module.OfflineCheckIn })));
const LiveMap = lazy(() => import('./pages/map/LiveMap').then(module => ({ default: module.LiveMap })));

const LoadingFallback = () => (
  <div className="h-screen w-full flex items-center justify-center bg-gray-50">
    <Loader2 className="h-10 w-10 animate-spin text-deep-600" />
  </div>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/mfa" element={<MFA />} />
            
            {/* Mobile Check-in Standalone Route */}
            <Route path="/check-in" element={
              <AuthGuard>
                <div className="min-h-screen bg-gray-50">
                  <OfflineCheckIn />
                </div>
              </AuthGuard>
            } />

            <Route element={<AuthGuard><DashboardLayout /></AuthGuard>}>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              
              {/* Role-based Dashboards handled inside the component or via specific routes */}
              <Route path="/dashboard" element={<AdminDashboard />} />
              <Route path="/dashboard/hr" element={<AuthGuard allowedRoles={['HR', 'ADMIN']}><HRDashboard /></AuthGuard>} />
              <Route path="/dashboard/ops" element={<AuthGuard allowedRoles={['OPERATIONS', 'ADMIN']}><OperationsDashboard /></AuthGuard>} />
              
              <Route path="/personnel" element={<PersonnelList />} />
              <Route path="/personnel/:id" element={<PersonnelProfile />} />
              <Route path="/map" element={<LiveMap />} />
              
              {/* Add other routes similarly */}
            </Route>
          </Routes>
        </Suspense>
        <ToastContainer position="top-right" autoClose={3000} />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

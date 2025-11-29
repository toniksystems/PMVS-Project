import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { User, AuthState, Role } from '../types';
import { api } from '../lib/api';

type AuthAction = 
  | { type: 'LOGIN_SUCCESS'; payload: { user: User; token: string } }
  | { type: 'LOGOUT' }
  | { type: 'SET_LOADING'; payload: boolean };

const initialState: AuthState = {
  user: null,
  token: localStorage.getItem('pmvs_token'),
  isAuthenticated: !!localStorage.getItem('pmvs_token'),
  isLoading: true,
};

const AuthContext = createContext<{
  state: AuthState;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  verifyMFA: (code: string) => Promise<boolean>;
} | null>(null);

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      return { ...state, isAuthenticated: true, user: action.payload.user, token: action.payload.token, isLoading: false };
    case 'LOGOUT':
      return { ...state, isAuthenticated: false, user: null, token: null, isLoading: false };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    // Mock session restoration
    const initAuth = async () => {
      const token = localStorage.getItem('pmvs_token');
      if (token) {
        // Simulate fetching user profile
        try {
          // const user = await api.get('/auth/me');
          // For demo, we restore a mock user based on stored role if available, else Admin
          const storedUser = JSON.parse(localStorage.getItem('pmvs_user') || '{}');
          dispatch({ 
            type: 'LOGIN_SUCCESS', 
            payload: { 
              user: storedUser.id ? storedUser : { id: '1', name: 'Admin User', email: 'admin@deepblue.gov', role: 'ADMIN' }, 
              token 
            } 
          });
        } catch (error) {
          logout();
        }
      } else {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };
    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    // Mock Login API Call
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        if (password === 'password') { // Mock validation
          // Determine role based on email for demo purposes
          let role: Role = 'ADMIN';
          if (email.includes('hr')) role = 'HR';
          if (email.includes('ops')) role = 'OPERATIONS';
          if (email.includes('finance')) role = 'FINANCE';
          
          const user: User = { id: '123', name: 'Demo User', email, role };
          const token = 'mock-jwt-token';
          
          localStorage.setItem('pmvs_token', token);
          localStorage.setItem('pmvs_user', JSON.stringify(user));
          
          dispatch({ type: 'LOGIN_SUCCESS', payload: { user, token } });
          resolve();
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
  };

  const verifyMFA = async (code: string) => {
    // Mock MFA
    return code === '123456';
  };

  const logout = () => {
    localStorage.removeItem('pmvs_token');
    localStorage.removeItem('pmvs_user');
    dispatch({ type: 'LOGOUT' });
  };

  return (
    <AuthContext.Provider value={{ state, login, logout, verifyMFA }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

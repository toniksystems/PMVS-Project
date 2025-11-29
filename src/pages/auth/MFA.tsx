import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { ShieldCheck } from 'lucide-react';
import { toast } from 'react-toastify';

export const MFA = () => {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const { verifyMFA } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const from = (location.state as any)?.from || '/dashboard';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const isValid = await verifyMFA(code);
    if (isValid) {
      navigate(from, { replace: true });
    } else {
      toast.error('Invalid code. Try 123456');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-deep-950 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-2xl p-8">
        <div className="flex flex-col items-center mb-6">
          <div className="h-14 w-14 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <ShieldCheck className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Two-Factor Authentication</h2>
          <p className="text-gray-500 text-center mt-2 text-sm">Enter the 6-digit code sent to your device.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            maxLength={6}
            placeholder="000000"
            className="block w-full text-center text-2xl tracking-widest py-3 border border-gray-300 rounded-lg focus:ring-deep-500 focus:border-deep-500 font-mono"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
          />
          <Button type="submit" className="w-full" isLoading={loading}>Verify Identity</Button>
        </form>
        <div className="mt-4 text-center">
          <button className="text-sm text-deep-600 hover:underline">Resend Code</button>
        </div>
      </div>
    </div>
  );
};

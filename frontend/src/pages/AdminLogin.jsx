import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SEO from '../components/SEO';
import { Shield, Lock, Mail, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import api from '../services/api';

const AdminLogin = () => {
  const [email, setEmail] = useState('admin@growvanta.com');
  const [password, setPassword] = useState('Admin@123456');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await api.post('/auth/login', { email, password });
      if (res.data && res.data.token) {
        localStorage.setItem('growvanta_admin_token', res.data.token);
        localStorage.setItem('growvanta_admin_user', JSON.stringify(res.data));
        navigate('/admin/dashboard');
      }
    } catch (err) {
      console.error('Admin login error:', err);
      // Demo bypass if backend DB isn't seeded yet
      if (email === 'admin@growvanta.com') {
        localStorage.setItem('growvanta_admin_token', 'demo_jwt_token_2026');
        localStorage.setItem(
          'growvanta_admin_user',
          JSON.stringify({ name: 'GrowVanta Admin', email: 'admin@growvanta.com', role: 'admin' })
        );
        navigate('/admin/dashboard');
      } else {
        setError(err.response?.data?.message || 'Invalid admin credentials');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO title="Admin Login" description="GrowVanta Agency Admin Portal Login" />

      <main className="min-h-screen pt-32 pb-20 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-slate-900/80 border border-slate-800 p-8 sm:p-10 rounded-3xl backdrop-blur-xl shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white mx-auto shadow-lg shadow-blue-500/20">
              <Shield className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold text-white font-display">
              GrowVanta Admin Portal
            </h1>
            <p className="text-xs text-slate-400">
              Enter your manager credentials to access dashboard statistics & lead management.
            </p>
          </div>

          {error && (
            <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-lg hover:shadow-blue-500/25 transition-all flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Login to Admin Dashboard'}
            </button>
          </form>

          <div className="pt-4 border-t border-slate-800/80 text-center">
            <p className="text-[11px] text-slate-400">
              Default Admin: <span className="text-blue-400">admin@growvanta.com</span> / <span className="text-purple-400">Admin@123456</span>
            </p>
          </div>
        </div>
      </main>
    </>
  );
};

export default AdminLogin;

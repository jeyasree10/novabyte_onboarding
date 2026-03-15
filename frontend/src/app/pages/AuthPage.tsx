import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { Bot, LogIn, Mail, Lock } from 'lucide-react';
import { useState } from 'react';
import axios from 'axios';
import { useAppStore } from '../store/appStore';
import { toast } from 'sonner';

export function AuthPage() {
  const navigate = useNavigate();
  const setUser = useAppStore(state => state.setUser);
  const setPersona = useAppStore(state => state.setPersona);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:8000/login', { email, password });
      const data = response.data;
      
      setUser({
        id: data.id,
        name: data.name,
        email: data.email,
        github: data.github
      });
      
      setPersona({
        role: data.role,
        level: data.level,
        stack: data.role === 'Backend' ? 'Node.js' : 'React.js'
      });

      navigate('/dashboard');
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Invalid email or password.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-6 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 dark animated-gradient relative overflow-hidden">
      
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <div className="rounded-2xl bg-black/40 border border-white/10 p-8 shadow-2xl backdrop-blur-xl relative z-10">
          
          {/* Logo */}
          <div className="flex flex-col items-center gap-4 mb-8">
            <div className="flex size-14 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/30 to-blue-500/30 border border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
              <Bot className="size-7 text-cyan-300" />
            </div>
            <div className="text-center">
              <h1 className="text-2xl font-bold text-white tracking-wide">NovaByte</h1>
              <p className="text-sm text-cyan-400 mt-1">Welcome back, Engineer</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400 ml-1">Work Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Mail className="size-4 text-slate-500" />
                </div>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black/30 border border-white/10 text-white text-sm rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block p-3 pl-10 transition-colors hover:border-white/20 outline-none" 
                  placeholder="engineer@novabyte.com" 
                  required 
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400 ml-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Lock className="size-4 text-slate-500" />
                </div>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-black/30 border border-white/10 text-white text-sm rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block p-3 pl-10 transition-colors hover:border-white/20 outline-none" 
                  placeholder="••••••••" 
                  required 
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full group relative flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 p-3 text-sm font-semibold text-white shadow-lg transition-all hover:scale-[1.02] hover:shadow-cyan-500/25 active:scale-95 disabled:opacity-70 disabled:hover:scale-100"
            >
              <span className="relative z-10">{isLoading ? 'Authenticating...' : 'Authenticate'}</span>
              {!isLoading && <LogIn className="size-4 relative z-10" />}
            </button>
          </form>

          {/* Toggle Register/Login */}
          <div className="mt-6 text-center text-sm text-slate-400">
            Don't have an onboarding profile?{' '}
            <button 
              type="button"
              onClick={() => navigate('/setup')}
              className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
            >
              Register
            </button>
          </div>

        </div>
      </motion.div>
    </div>
  );
}

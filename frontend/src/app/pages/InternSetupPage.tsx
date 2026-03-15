import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { Bot, UserPlus, Mail, Lock, User, Github } from 'lucide-react';
import { useState } from 'react';
import { useAppStore } from '../store/appStore';
import axios from 'axios';
import { toast } from 'sonner';

export function InternSetupPage() {
  const navigate = useNavigate();
  const setUser = useAppStore(state => state.setUser);
  const setPersona = useAppStore(state => state.setPersona);

  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Backend', // Default
    level: 'Intern', // Default
    github: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:8000/register', formData);
      const data = response.data;
      
      // Update store
      setUser({
        id: data.id,
        name: data.name,
        email: data.email,
        github: data.github
      });
      
      setPersona({
        role: data.role,
        level: data.level,
        stack: formData.role === 'Backend' ? 'Node.js' : 'React.js' // Simple assumption for now
      });

      toast.success('Registration successful! Welcome to NovaByte.');
      navigate('/dashboard');
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Failed to register. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-6 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 dark animated-gradient relative overflow-y-auto">
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-lg my-10"
      >
        <div className="rounded-2xl bg-black/40 border border-white/10 p-8 shadow-2xl backdrop-blur-xl relative z-10">
          
          <div className="flex flex-col items-center gap-4 mb-8">
            <div className="flex size-14 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/30 to-blue-500/30 border border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
              <Bot className="size-7 text-cyan-300" />
            </div>
            <div className="text-center">
              <h1 className="text-2xl font-bold text-white tracking-wide">Intern Setup</h1>
              <p className="text-sm text-cyan-400 mt-1">Configure your NovaByte profile</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Full Name */}
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-400 ml-1">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <User className="size-4 text-slate-500" />
                  </div>
                  <input 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-black/30 border border-white/10 text-white text-sm rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block p-3 pl-10 transition-colors hover:border-white/20 outline-none" 
                    placeholder="John Doe" 
                    required 
                  />
                </div>
              </div>

              {/* Work Email */}
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-400 ml-1">Work Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <Mail className="size-4 text-slate-500" />
                  </div>
                  <input 
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-black/30 border border-white/10 text-white text-sm rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block p-3 pl-10 transition-colors hover:border-white/20 outline-none" 
                    placeholder="jdoe@novabyte.com" 
                    required 
                  />
                </div>
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400 ml-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Lock className="size-4 text-slate-500" />
                </div>
                <input 
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full bg-black/30 border border-white/10 text-white text-sm rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block p-3 pl-10 transition-colors hover:border-white/20 outline-none" 
                  placeholder="••••••••" 
                  required 
                  minLength={6}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Role */}
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-400 ml-1">Initial Role</label>
                <select 
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full bg-black/30 border border-white/10 text-white text-sm rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block p-3 transition-colors hover:border-white/20 outline-none appearance-none"
                >
                  <option value="Backend">Backend Engineer</option>
                  <option value="Frontend">Frontend Engineer</option>
                  <option value="Fullstack">Fullstack Engineer</option>
                </select>
              </div>

              {/* Level */}
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-400 ml-1">Experience Level</label>
                <select 
                  name="level"
                  value={formData.level}
                  onChange={handleChange}
                  className="w-full bg-black/30 border border-white/10 text-white text-sm rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block p-3 transition-colors hover:border-white/20 outline-none appearance-none"
                >
                  <option value="Intern">Intern</option>
                  <option value="Junior">Junior</option>
                  <option value="Mid">Mid-Level</option>
                  <option value="Senior">Senior</option>
                </select>
              </div>
            </div>

            {/* GitHub Profile */}
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400 ml-1">GitHub Username</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Github className="size-4 text-slate-500" />
                </div>
                <input 
                  name="github"
                  value={formData.github}
                  onChange={handleChange}
                  className="w-full bg-black/30 border border-white/10 text-white text-sm rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block p-3 pl-10 transition-colors hover:border-white/20 outline-none" 
                  placeholder="octocat" 
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full group relative flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 p-3 mt-4 text-sm font-semibold text-white shadow-lg transition-all hover:scale-[1.02] hover:shadow-cyan-500/25 active:scale-95 disabled:opacity-70 disabled:hover:scale-100"
            >
              <span className="relative z-10">{isLoading ? 'Configuring Profile...' : 'Complete Setup'}</span>
              {!isLoading && <UserPlus className="size-4 relative z-10" />}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-400">
            Already have a profile?{' '}
            <button 
              type="button"
              onClick={() => navigate('/login')}
              className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
            >
              Sign in
            </button>
          </div>

        </div>
      </motion.div>
    </div>
  );
}

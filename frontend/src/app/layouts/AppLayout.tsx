import { Outlet, NavLink } from 'react-router';
import { motion } from 'motion/react';
import { PersonaPulseHeader } from '../components/PersonaPulseHeader';
import { useAppStore } from '../store/appStore';
import { LayoutDashboard, MessageSquare, Book, Target, TrendingUp, FileCheck, Bot } from 'lucide-react';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/dashboard/chat', label: 'AI Assistant', icon: MessageSquare },
  { path: '/dashboard/knowledge', label: 'Knowledge Hub', icon: Book },
  { path: '/dashboard/progress', label: 'My Progress', icon: Target },
  { path: '/dashboard/skills', label: 'Skills', icon: TrendingUp },
  { path: '/dashboard/hr-portal', label: 'HR Portal', icon: FileCheck },
];

export function AppLayout() {
  const { persona } = useAppStore();

  return (
    <div className="flex h-screen flex-col bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 dark animated-gradient">
      <PersonaPulseHeader persona={persona} />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Navigation */}
        <motion.aside
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="w-64 border-r border-white/10 bg-black/20 backdrop-blur-sm"
        >
          <div className="flex flex-col h-full">
            {/* Logo/Brand */}
            <div className="border-b border-white/10 p-6">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/30 to-blue-500/30 border border-cyan-500/50">
                  <Bot className="size-5 text-cyan-300" />
                </div>
                <div>
                  <h2 className="text-white">DevOnboard</h2>
                  <p className="text-xs text-white/50">AI Agent</p>
                </div>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 p-4 space-y-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/dashboard'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-cyan-300'
                        : 'text-white/60 hover:bg-white/5 hover:text-white border border-transparent'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <item.icon className={`size-5 ${isActive ? 'text-cyan-400' : 'text-white/40'}`} />
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Footer */}
            <div className="border-t border-white/10 p-4">
              <div className="rounded-lg bg-white/5 border border-white/10 p-3">
                <p className="text-xs text-white/60">Need help?</p>
                <p className="text-xs text-cyan-400 mt-1">support@devonboard.ai</p>
              </div>
            </div>
          </div>
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

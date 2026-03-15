import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { Bot, ArrowRight, ShieldCheck, Zap, Workflow } from 'lucide-react';

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen flex-col bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 dark animated-gradient overflow-y-auto">
      {/* Navbar (simplified) */}
      <nav className="w-full flex justify-between items-center p-6 bg-black/20 backdrop-blur-md border-b border-white/10 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/30 to-blue-500/30 border border-cyan-500/50">
            <Bot className="size-5 text-cyan-300" />
          </div>
          <h2 className="text-white text-xl font-semibold tracking-wide">NovaByte</h2>
        </div>
        <button 
          onClick={() => navigate('/login')}
          className="text-white/80 hover:text-white transition-colors text-sm font-medium mr-4"
        >
          Sign In
        </button>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center p-8 relative">
        {/* Background ambient light */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-900/20 rounded-full blur-[120px] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl text-center space-y-8 z-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-sm font-medium mb-4 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex size-2 rounded-full bg-cyan-500"></span>
            </span>
            Next-Gen Engineering Workflows
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
            Build the Future with <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              NovaByte Systems
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Pioneering enterprise-grade workflow orchestration (FlowEngine) and accelerating developer velocity. Join us to automate the complex and streamline the impossible.
          </p>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate('/login')}
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-sm font-medium text-white shadow-[0_0_40px_-10px_rgba(6,182,212,0.5)] transition-all hover:scale-105 hover:shadow-[0_0_60px_-15px_rgba(6,182,212,0.7)]"
            >
              <span className="relative z-10 font-semibold tracking-wide">Enter Onboarding Agent</span>
              <ArrowRight className="size-4 relative z-10 transition-transform group-hover:translate-x-1" />
              <div className="absolute inset-0 bg-white/20 translate-y-full transition-transform group-hover:translate-y-0 duration-300 ease-out"></div>
            </button>
          </div>
        </motion.div>

        {/* Feature Highlights */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl mt-24 z-10"
        >
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm transition-colors hover:bg-white/10 hover:border-cyan-500/30 group">
            <div className="p-3 bg-blue-500/20 text-blue-400 rounded-lg w-max mb-4 group-hover:bg-blue-500/30 transition-colors">
              <ShieldCheck className="size-6" />
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">Enterprise Security</h3>
            <p className="text-slate-400 text-sm leading-relaxed">Built from the ground up for massive scale and uncompromised compliance. Trusted by leading global enterprises.</p>
          </div>
          
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm transition-colors hover:bg-white/10 hover:border-cyan-500/30 group">
            <div className="p-3 bg-cyan-500/20 text-cyan-400 rounded-lg w-max mb-4 group-hover:bg-cyan-500/30 transition-colors">
              <Workflow className="size-6" />
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">FlowEngine Core</h3>
            <p className="text-slate-400 text-sm leading-relaxed">Our flagship orchestration engine. Execute, monitor, and scale complex data transformations seamlessly.</p>
          </div>
          
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm transition-colors hover:bg-white/10 hover:border-cyan-500/30 group">
            <div className="p-3 bg-purple-500/20 text-purple-400 rounded-lg w-max mb-4 group-hover:bg-purple-500/30 transition-colors">
              <Zap className="size-6" />
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">AI-Powered Onboarding</h3>
            <p className="text-slate-400 text-sm leading-relaxed">Hit the ground running on day one. Our context-aware autonomous agent guides you through tasks and knowledge.</p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

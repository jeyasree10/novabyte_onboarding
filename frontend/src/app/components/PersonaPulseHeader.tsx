import { motion } from 'motion/react';
import { User, Code2, Layers, TrendingUp } from 'lucide-react';

interface PersonaData {
  role: string;
  stack: string;
  level: string;
}

interface PersonaPulseHeaderProps {
  persona: PersonaData;
}

export function PersonaPulseHeader({ persona }: PersonaPulseHeaderProps) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="border-b border-white/10 bg-black/40 backdrop-blur-xl"
    >
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30">
                <User className="size-5 text-cyan-400" />
              </div>
              <div>
                <p className="text-xs text-white/50">Detected Persona</p>
                <h1 className="text-sm text-white">Onboarding Agent</h1>
              </div>
            </div>

            <div className="h-8 w-px bg-white/10" />

            <div className="flex gap-3">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 px-3 py-1.5"
              >
                <User className="size-3.5 text-purple-400" />
                <span className="text-xs font-mono text-white/90">Role:</span>
                <span className="text-xs font-mono text-purple-300">{persona.role}</span>
              </motion.div>

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 px-3 py-1.5"
              >
                <Code2 className="size-3.5 text-blue-400" />
                <span className="text-xs font-mono text-white/90">Stack:</span>
                <span className="text-xs font-mono text-blue-300">{persona.stack}</span>
              </motion.div>

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 px-3 py-1.5"
              >
                <Layers className="size-3.5 text-green-400" />
                <span className="text-xs font-mono text-white/90">Level:</span>
                <span className="text-xs font-mono text-green-300">{persona.level}</span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}

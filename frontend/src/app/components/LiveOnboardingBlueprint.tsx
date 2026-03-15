import { motion } from 'motion/react';
import { CheckCircle2, Circle, Clock, Zap } from 'lucide-react';
import { RadialBarChart, RadialBar, PolarAngleAxis } from 'recharts';

interface Task {
  id: string;
  title: string;
  status: 'completed' | 'in-progress' | 'pending';
  category: string;
}

interface LiveOnboardingBlueprintProps {
  tasks: Task[];
  onToggleTask?: (id: string) => void;
}

export function LiveOnboardingBlueprint({ 
  tasks, 
  onToggleTask 
}: LiveOnboardingBlueprintProps) {
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const totalTasks = tasks.length;
  const progressPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="flex h-full flex-col bg-black/20 backdrop-blur-sm">
      {/* Header */}
      <div className="border-b border-white/10 bg-black/20 px-6 py-4 backdrop-blur-sm">
        <h2 className="text-white flex items-center gap-2">
          <Zap className="size-5 text-yellow-400" />
          Live Blueprint
        </h2>
        <p className="text-xs text-white/50 mt-1">Track your onboarding progress</p>
      </div>

      {/* Progress Stats */}
      <div className="border-b border-white/10 p-6">
        <div className="w-full space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-white/60">Overall Progress</span>
            <span className="font-mono text-white">{completedTasks}/{totalTasks}</span>
          </div>
          <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Tasks Checklist */}
      <div className="flex-1 overflow-y-auto p-6 space-y-3">
        <h3 className="text-xs uppercase tracking-wider text-white/50 mb-4">Onboarding Tasks</h3>
        {tasks.map((task, index) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => onToggleTask?.(task.id)}
            className={`group rounded-lg border p-3 transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98] ${
              task.status === 'completed'
                ? 'bg-green-500/10 border-green-500/30 hover:bg-green-500/20'
                : task.status === 'in-progress'
                ? 'bg-yellow-500/10 border-yellow-500/30 hover:bg-yellow-500/20'
                : 'bg-white/5 border-white/10 hover:bg-white/10'
            }`}
          >
            <div className="flex items-start gap-3">
              {task.status === 'completed' ? (
                <div className="flex size-5 items-center justify-center rounded-full bg-green-500/20 border border-green-500/50">
                  <CheckCircle2 className="size-3.5 text-green-400" />
                </div>
              ) : task.status === 'in-progress' ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="flex size-5 items-center justify-center rounded-full bg-yellow-500/20 border border-yellow-500/50"
                >
                  <Circle className="size-3.5 text-yellow-400" />
                </motion.div>
              ) : (
                <div className="flex size-5 items-center justify-center rounded-full bg-white/5 border border-white/20 group-hover:border-white/40">
                  <Circle className="size-3.5 text-white/30" />
                </div>
              )}
              
              <div className="flex-1 min-w-0">
                <p className={`text-sm transition-all ${
                  task.status === 'completed' 
                    ? 'text-white/50 line-through' 
                    : 'text-white'
                }`}>
                  {task.title}
                </p>
                <p className="text-xs text-white/40 mt-1 font-mono">{task.category}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer Stats */}
      <div className="border-t border-white/10 bg-black/20 p-4 backdrop-blur-sm">
        <div className="flex items-center justify-between text-xs">
          <span className="text-white/50">Next Milestone</span>
          <span className="font-mono text-cyan-400">First Commit</span>
        </div>
      </div>
    </div>
  );
}

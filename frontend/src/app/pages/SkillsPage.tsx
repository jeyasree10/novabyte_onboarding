import { motion } from 'motion/react';
import { useAppStore } from '../store/appStore';
import { SkillGapVisualizer } from '../components/SkillGapVisualizer';
import { Target, BookOpen, TrendingUp } from 'lucide-react';

export function SkillsPage() {
  const { showSkillGap } = useAppStore();

  const skillData = [
    { skill: 'Node.js', required: 85, current: 45 },
    { skill: 'Express.js', required: 80, current: 40 },
    { skill: 'PostgreSQL', required: 70, current: 35 },
    { skill: 'REST APIs', required: 90, current: 50 },
    { skill: 'Docker', required: 65, current: 25 },
    { skill: 'Git', required: 75, current: 60 },
  ];

  const microLearningModules = [
    { id: '1', title: 'Node.js Async Patterns & Event Loop', duration: '45 min', priority: 'high' as const },
    { id: '2', title: 'Express.js Middleware Deep Dive', duration: '30 min', priority: 'high' as const },
    { id: '3', title: 'PostgreSQL Query Optimization', duration: '60 min', priority: 'medium' as const },
    { id: '4', title: 'Docker Containerization Basics', duration: '50 min', priority: 'medium' as const },
    { id: '5', title: 'REST API Best Practices', duration: '40 min', priority: 'high' as const },
    { id: '6', title: 'Git Advanced Workflows', duration: '35 min', priority: 'low' as const },
  ];

  const allModules = [
    ...microLearningModules,
    { id: '7', title: 'TypeScript Fundamentals', duration: '90 min', priority: 'medium' as const },
    { id: '8', title: 'Testing with Jest & Supertest', duration: '75 min', priority: 'medium' as const },
    { id: '9', title: 'Security Best Practices', duration: '50 min', priority: 'high' as const },
    { id: '10', title: 'Performance Optimization', duration: '60 min', priority: 'low' as const },
  ];

  return (
    <div className="h-full overflow-y-auto bg-black/10">
      <div className="max-w-6xl mx-auto p-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-white text-3xl mb-2">Skills & Learning Path</h1>
          <p className="text-white/60">Personalized learning recommendations based on your role</p>
        </motion.div>

        {/* Skill Gap Visualizer */}
        <SkillGapVisualizer
          skillData={skillData}
          modules={microLearningModules}
          isVisible={true}
        />

        {/* All Learning Modules */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-xl bg-white/5 border border-white/10 p-6 backdrop-blur-sm"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/30 to-cyan-500/30 border border-blue-500/50">
              <BookOpen className="size-5 text-blue-300" />
            </div>
            <div>
              <h2 className="text-white text-xl">All Learning Modules</h2>
              <p className="text-xs text-white/60">Complete catalog of available courses</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {allModules.map((module, index) => (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`group rounded-lg border p-4 hover:scale-[1.02] transition-all cursor-pointer ${
                  module.priority === 'high'
                    ? 'border-red-500/30 bg-red-500/10 hover:bg-red-500/15'
                    : module.priority === 'medium'
                    ? 'border-yellow-500/30 bg-yellow-500/10 hover:bg-yellow-500/15'
                    : 'border-green-500/30 bg-green-500/10 hover:bg-green-500/15'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <h3 className="text-white text-sm mb-2">{module.title}</h3>
                    <div className="flex items-center gap-3">
                      <p className="text-xs text-white/50 font-mono">{module.duration}</p>
                      <span className={`text-xs font-mono uppercase px-2 py-0.5 rounded ${
                        module.priority === 'high'
                          ? 'bg-red-500/20 text-red-300'
                          : module.priority === 'medium'
                          ? 'bg-yellow-500/20 text-yellow-300'
                          : 'bg-green-500/20 text-green-300'
                      }`}>
                        {module.priority}
                      </span>
                    </div>
                  </div>
                  <TrendingUp className="size-5 text-white/40 group-hover:text-white/80 transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skill Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 p-6 backdrop-blur-sm"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500/30 to-pink-500/30 border border-purple-500/50">
              <Target className="size-5 text-purple-300" />
            </div>
            <div>
              <h2 className="text-white text-xl">Skill Improvement Tips</h2>
              <p className="text-xs text-white/60">Recommendations from your mentor</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="rounded-lg bg-black/30 border border-white/5 p-4">
              <h3 className="text-white text-sm mb-2">Focus on Fundamentals</h3>
              <p className="text-xs text-white/60">
                Master Node.js async patterns and the event loop before diving into advanced topics. This foundational knowledge will help you understand Express.js middleware better.
              </p>
            </div>
            <div className="rounded-lg bg-black/30 border border-white/5 p-4">
              <h3 className="text-white text-sm mb-2">Hands-On Practice</h3>
              <p className="text-xs text-white/60">
                Build small projects to apply what you learn. Try creating a simple REST API with authentication to practice multiple skills at once.
              </p>
            </div>
            <div className="rounded-lg bg-black/30 border border-white/5 p-4">
              <h3 className="text-white text-sm mb-2">Pair Programming Sessions</h3>
              <p className="text-xs text-white/60">
                Schedule weekly sessions with your mentor to review code and learn best practices. This accelerates learning significantly.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

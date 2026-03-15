import { motion } from 'motion/react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingUp, BookOpen, Target } from 'lucide-react';

interface SkillData {
  skill: string;
  required: number;
  current: number;
}

interface MicroLearningModule {
  id: string;
  title: string;
  duration: string;
  priority: 'high' | 'medium' | 'low';
}

interface SkillGapVisualizerProps {
  skillData: SkillData[];
  modules: MicroLearningModule[];
  isVisible: boolean;
}

export function SkillGapVisualizer({ skillData, modules, isVisible }: SkillGapVisualizerProps) {
  if (!isVisible) return null;

  const chartData = skillData.map(skill => ({
    skill: skill.skill,
    Required: skill.required,
    Current: skill.current,
  }));

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-500/30 bg-red-500/10 text-red-300';
      case 'medium': return 'border-yellow-500/30 bg-yellow-500/10 text-yellow-300';
      case 'low': return 'border-green-500/30 bg-green-500/10 text-green-300';
      default: return 'border-white/10 bg-white/5 text-white/60';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 p-6 backdrop-blur-sm"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500/30 to-pink-500/30 border border-purple-500/50">
          <Target className="size-5 text-purple-300" />
        </div>
        <div>
          <h3 className="text-white">Skill Gap Analysis</h3>
          <p className="text-xs text-white/50">Personalized learning path based on your level</p>
        </div>
      </div>

      {/* Radar Chart */}
      <div className="mb-6">
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart data={chartData}>
            <PolarGrid stroke="rgba(255, 255, 255, 0.1)" />
            <PolarAngleAxis
              dataKey="skill"
              tick={{ fill: 'rgba(255, 255, 255, 0.6)', fontSize: 12 }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{ fill: 'rgba(255, 255, 255, 0.4)', fontSize: 10 }}
            />
            <Radar
              name="Required"
              dataKey="Required"
              stroke="#8b5cf6"
              fill="#8b5cf6"
              fillOpacity={0.3}
              strokeWidth={2}
            />
            <Radar
              name="Current"
              dataKey="Current"
              stroke="#06b6d4"
              fill="#06b6d4"
              fillOpacity={0.3}
              strokeWidth={2}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                padding: '8px 12px',
              }}
              labelStyle={{ color: 'white', fontSize: '12px' }}
              itemStyle={{ fontSize: '11px' }}
            />
          </RadarChart>
        </ResponsiveContainer>

        <div className="flex items-center justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="size-3 rounded-full bg-purple-500" />
            <span className="text-xs text-white/60">Required Level</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="size-3 rounded-full bg-cyan-500" />
            <span className="text-xs text-white/60">Current Level</span>
          </div>
        </div>
      </div>

      {/* Suggested Modules */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="size-4 text-purple-300" />
          <h4 className="text-sm text-white">Suggested Micro-Learning Modules</h4>
        </div>

        <div className="space-y-2">
          {modules.map((module, index) => (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-lg border p-3 ${getPriorityColor(module.priority)}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm text-white">{module.title}</p>
                  <p className="text-xs text-white/50 mt-1 font-mono">{module.duration}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-mono uppercase px-2 py-1 rounded ${
                    module.priority === 'high' 
                      ? 'bg-red-500/20 text-red-300'
                      : module.priority === 'medium'
                      ? 'bg-yellow-500/20 text-yellow-300'
                      : 'bg-green-500/20 text-green-300'
                  }`}>
                    {module.priority}
                  </span>
                  <TrendingUp className="size-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

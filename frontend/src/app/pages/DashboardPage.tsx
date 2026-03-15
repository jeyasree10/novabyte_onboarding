import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { useAppStore, useMessages, useTasks } from '../store/appStore';
import { 
  MessageSquare, 
  Book, 
  Target, 
  TrendingUp, 
  CheckCircle2, 
  Clock,
  Zap,
  ArrowRight
} from 'lucide-react';

export function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useAppStore();
  const tasks = useTasks();
  const messages = useMessages();

  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const totalTasks = tasks.length;
  const progressPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const stats = [
    {
      label: 'Tasks Completed',
      value: `${completedTasks}/${totalTasks}`,
      icon: CheckCircle2,
      color: 'from-green-500 to-emerald-500',
      iconColor: 'text-green-400',
    },
    {
      label: 'Messages',
      value: messages.length.toString(),
      icon: MessageSquare,
      color: 'from-blue-500 to-cyan-500',
      iconColor: 'text-blue-400',
    },
  ];

  const quickLinks = [
    {
      title: 'Continue Chatting',
      description: 'Chat with your AI onboarding assistant',
      icon: MessageSquare,
      path: '/chat',
      color: 'from-blue-500/20 to-cyan-500/20',
      borderColor: 'border-blue-500/30',
    },
    {
      title: 'Explore Knowledge',
      description: 'Browse company architecture & documentation',
      icon: Book,
      path: '/knowledge',
      color: 'from-purple-500/20 to-pink-500/20',
      borderColor: 'border-purple-500/30',
    },
    {
      title: 'View Progress',
      description: 'Track your onboarding tasks and milestones',
      icon: Target,
      path: '/progress',
      color: 'from-green-500/20 to-emerald-500/20',
      borderColor: 'border-green-500/30',
    },
    {
      title: 'Skill Analysis',
      description: 'View your skill gaps and learning path',
      icon: TrendingUp,
      path: '/skills',
      color: 'from-orange-500/20 to-red-500/20',
      borderColor: 'border-orange-500/30',
    },
  ];

  return (
    <div className="min-h-full bg-black/10 p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto space-y-8"
      >
        {/* Header */}
        <div>
          <h1 className="text-white text-3xl mb-2">Welcome Back, {user?.name ? user.name.split(' ')[0] : 'Engineer'}! 👋</h1>
          <p className="text-white/60">Here's your onboarding overview</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="rounded-xl bg-white/5 border border-white/10 p-6 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`flex size-12 items-center justify-center rounded-lg bg-gradient-to-br ${stat.color} border border-white/20`}>
                  <stat.icon className={`size-6 ${stat.iconColor}`} />
                </div>
              </div>
              <p className="text-2xl font-mono text-white mb-1">{stat.value}</p>
              <p className="text-sm text-white/60">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Progress Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 p-6 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-white text-xl">Onboarding Progress</h2>
              <p className="text-white/60 text-sm mt-1">You're doing great! Keep it up.</p>
            </div>
            <span className="text-2xl font-mono text-cyan-300">{Math.round(progressPercentage)}%</span>
          </div>
          <div className="h-3 w-full rounded-full bg-black/30 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
            />
          </div>
        </motion.div>

        {/* Quick Links */}
        <div>
          <h2 className="text-white text-xl mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quickLinks.map((link, index) => (
              <motion.button
                key={link.path}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                onClick={() => navigate(link.path)}
                className={`group rounded-xl bg-gradient-to-br ${link.color} border ${link.borderColor} p-6 text-left hover:scale-[1.02] transition-all backdrop-blur-sm`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <link.icon className="size-6 text-white/80" />
                      <h3 className="text-white">{link.title}</h3>
                    </div>
                    <p className="text-sm text-white/60">{link.description}</p>
                  </div>
                  <ArrowRight className="size-5 text-white/40 group-hover:text-white/80 group-hover:translate-x-1 transition-all" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="rounded-xl bg-white/5 border border-white/10 p-6 backdrop-blur-sm"
        >
          <h2 className="text-white text-xl mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {messages.slice(-3).reverse().map((message, index) => (
              <div key={message.id} className="flex items-start gap-3 rounded-lg bg-black/30 p-3">
                <MessageSquare className="size-5 text-cyan-400 shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white/80 line-clamp-1">{message.content}</p>
                  <p className="text-xs text-white/40 mt-1 font-mono">
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

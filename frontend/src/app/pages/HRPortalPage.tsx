import { useState } from 'react';
import { motion } from 'motion/react';
import { useAppStore, useTasks } from '../store/appStore';
import { HRCompletionPreview } from '../components/HRCompletionPreview';
import { FileCheck, CheckCircle2, Clock, TrendingUp, Send, AlertCircle } from 'lucide-react';

export function HRPortalPage() {
  const [showHRModal, setShowHRModal] = useState(false);
  const { addMessage } = useAppStore();
  const tasks = useTasks();

  const completedTasks = tasks.filter(t => t.status === 'completed');
  const allTasksCompleted = completedTasks.length === tasks.length;

  const hrNotificationData = {
    employeeName: 'Alex Johnson',
    role: 'Backend Intern',
    team: 'Platform Engineering',
    email: 'alex.johnson@company.com',
    completedTasks: completedTasks.map(t => t.title),
    timestamp: new Date(),
  };

  const handleSendToHR = () => {
    setShowHRModal(false);
    setTimeout(() => {
      const confirmMessage = {
        id: Date.now().toString(),
        type: 'agent' as const,
        content: "✅ HR notification sent successfully! Your onboarding completion has been recorded. Welcome to the team!",
        timestamp: new Date(),
      };
      addMessage(confirmMessage);
    }, 500);
  };

  const requirements = [
    {
      id: 1,
      title: 'Complete All Onboarding Tasks',
      status: allTasksCompleted ? 'completed' : 'pending',
      description: `${completedTasks.length}/${tasks.length} tasks completed`,
    },
    {
      id: 3,
      title: 'Complete Initial Chat Session',
      status: 'completed',
      description: 'Confirmed with AI assistant',
    },
  ];

  const allRequirementsMet = requirements.every(r => r.status === 'completed');

  return (
    <div className="h-full overflow-y-auto bg-black/10">
      <div className="max-w-4xl mx-auto p-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-white text-3xl mb-2">HR Completion Portal</h1>
          <p className="text-white/60">Submit your onboarding completion to HR</p>
        </motion.div>

        {/* Status Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`rounded-xl border p-6 backdrop-blur-sm ${
            allRequirementsMet
              ? 'bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/30'
              : 'bg-gradient-to-br from-orange-500/10 to-red-500/10 border-orange-500/30'
          }`}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className={`flex size-12 items-center justify-center rounded-xl border ${
              allRequirementsMet
                ? 'bg-gradient-to-br from-green-500/30 to-emerald-500/30 border-green-500/50'
                : 'bg-gradient-to-br from-orange-500/30 to-red-500/30 border-orange-500/50'
            }`}>
              {allRequirementsMet ? (
                <CheckCircle2 className="size-6 text-green-300" />
              ) : (
                <AlertCircle className="size-6 text-orange-300" />
              )}
            </div>
            <div>
              <h2 className="text-white text-xl">
                {allRequirementsMet ? 'Ready for HR Submission' : 'Complete Requirements First'}
              </h2>
              <p className="text-sm text-white/60">
                {allRequirementsMet 
                  ? 'All requirements met! You can submit to HR now.'
                  : 'Finish the required tasks before submitting.'}
              </p>
            </div>
          </div>

          <div className="h-2 w-full rounded-full bg-black/30 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(requirements.filter(r => r.status === 'completed').length / requirements.length) * 100}%` }}
              transition={{ duration: 1, delay: 0.3 }}
              className={`h-full ${
                allRequirementsMet
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                  : 'bg-gradient-to-r from-orange-500 to-red-500'
              }`}
            />
          </div>
        </motion.div>

        {/* Requirements Checklist */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-xl bg-white/5 border border-white/10 p-6 backdrop-blur-sm"
        >
          <h2 className="text-white text-xl mb-4">Submission Requirements</h2>
          <div className="space-y-3">
            {requirements.map((req, index) => (
              <motion.div
                key={req.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className={`flex items-start gap-3 rounded-lg border p-4 ${
                  req.status === 'completed'
                    ? 'bg-green-500/10 border-green-500/30'
                    : 'bg-white/5 border-white/10'
                }`}
              >
                {req.status === 'completed' ? (
                  <CheckCircle2 className="size-5 shrink-0 text-green-400 mt-0.5" />
                ) : (
                  <Clock className="size-5 shrink-0 text-orange-400 mt-0.5" />
                )}
                <div className="flex-1">
                  <h3 className="text-white text-sm mb-1">{req.title}</h3>
                  <p className="text-xs text-white/60">{req.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-xl bg-white/5 border border-white/10 p-4 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle2 className="size-5 text-green-400" />
              <span className="text-sm text-white/60">Tasks Completed</span>
            </div>
            <p className="text-2xl font-mono text-white">{completedTasks.length}/{tasks.length}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="rounded-xl bg-white/5 border border-white/10 p-4 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3 mb-2">
              <Clock className="size-5 text-blue-400" />
              <span className="text-sm text-white/60">Time Invested</span>
            </div>
            <p className="text-2xl font-mono text-white">42 min</p>
          </motion.div>
        </div>

        {/* Submit Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <motion.button
            whileHover={allRequirementsMet ? { scale: 1.02 } : {}}
            whileTap={allRequirementsMet ? { scale: 0.98 } : {}}
            onClick={() => allRequirementsMet && setShowHRModal(true)}
            disabled={!allRequirementsMet}
            className={`w-full rounded-xl px-6 py-4 text-white transition-all ${
              allRequirementsMet
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 shadow-lg shadow-green-500/30 hover:shadow-green-500/50'
                : 'bg-white/5 border border-white/10 cursor-not-allowed opacity-50'
            }`}
          >
            <div className="flex items-center justify-center gap-3">
              {allRequirementsMet ? (
                <>
                  <Send className="size-5" />
                  <span>Preview & Submit to HR</span>
                </>
              ) : (
                <>
                  <FileCheck className="size-5" />
                  <span>Complete Requirements to Submit</span>
                </>
              )}
            </div>
          </motion.button>
        </motion.div>

        {/* Info Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="rounded-lg bg-blue-500/10 border border-blue-500/30 p-4"
        >
          <div className="flex gap-3">
            <AlertCircle className="size-5 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-white/80 mb-1">What happens after submission?</p>
              <p className="text-xs text-white/60">
                Your HR department will receive a comprehensive report of your onboarding completion, 
                including all completed tasks and time invested. They'll reach out 
                to you within 24 hours to confirm your official start date.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* HR Modal */}
      <HRCompletionPreview
        isOpen={showHRModal}
        onClose={() => setShowHRModal(false)}
        data={hrNotificationData}
        onSendToHR={handleSendToHR}
      />
    </div>
  );
}

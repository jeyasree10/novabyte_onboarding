import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, User, Briefcase, Clock, TrendingUp, Mail, FileText } from 'lucide-react';

interface HRNotificationData {
  employeeName: string;
  role: string;
  team: string;
  completedTasks: string[];
  timestamp: Date;
  email: string;
}

interface HRCompletionPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  data: HRNotificationData;
  onSendToHR: () => void;
}

export function HRCompletionPreview({ isOpen, onClose, data, onSendToHR }: HRCompletionPreviewProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl z-50"
          >
            <div className="rounded-2xl bg-gradient-to-br from-black/90 to-black/80 border border-white/20 backdrop-blur-xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="border-b border-white/10 bg-gradient-to-r from-green-500/20 to-emerald-500/20 px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-500/30 to-emerald-500/30 border border-green-500/50">
                      <CheckCircle2 className="size-6 text-green-300" />
                    </div>
                    <div>
                      <h2 className="text-white">HR Completion Notification</h2>
                      <p className="text-xs text-white/60">Ready to send to HR department</p>
                    </div>
                  </div>
                  <button
                    onClick={onClose}
                    className="flex size-8 items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                  >
                    <X className="size-4 text-white/60" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
                {/* Status Bar */}
                <div className="rounded-xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-white/80">Onboarding Status</span>
                    <span className="text-xs font-mono text-green-300">READY FOR HR</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-black/30 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                    />
                  </div>
                </div>

                {/* Preview Card */}
                <div className="rounded-xl bg-white/5 border border-white/10 p-6">
                  <div className="flex items-center gap-2 mb-6">
                    <FileText className="size-5 text-blue-400" />
                    <h3 className="text-white">Notification Preview</h3>
                    <span className="ml-auto text-xs font-mono text-white/40">Non-editable</span>
                  </div>

                  <div className="space-y-4">
                    {/* Employee Info */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-lg bg-black/30 border border-white/5 p-3">
                        <div className="flex items-center gap-2 text-white/60 text-xs mb-2">
                          <User className="size-3.5" />
                          <span>Employee Name</span>
                        </div>
                        <p className="text-sm text-white font-mono">{data.employeeName}</p>
                      </div>

                      <div className="rounded-lg bg-black/30 border border-white/5 p-3">
                        <div className="flex items-center gap-2 text-white/60 text-xs mb-2">
                          <Mail className="size-3.5" />
                          <span>Email</span>
                        </div>
                        <p className="text-sm text-white font-mono">{data.email}</p>
                      </div>

                      <div className="rounded-lg bg-black/30 border border-white/5 p-3">
                        <div className="flex items-center gap-2 text-white/60 text-xs mb-2">
                          <Briefcase className="size-3.5" />
                          <span>Role</span>
                        </div>
                        <p className="text-sm text-white">{data.role}</p>
                      </div>

                      <div className="rounded-lg bg-black/30 border border-white/5 p-3">
                        <div className="flex items-center gap-2 text-white/60 text-xs mb-2">
                          <Briefcase className="size-3.5" />
                          <span>Team</span>
                        </div>
                        <p className="text-sm text-white">{data.team}</p>
                      </div>

                      <div className="rounded-lg bg-black/30 border border-white/5 p-3">
                        <div className="flex items-center gap-2 text-white/60 text-xs mb-2">
                          <Clock className="size-3.5" />
                          <span>Completion Time</span>
                        </div>
                        <p className="text-sm text-white font-mono">
                          {data.timestamp.toLocaleDateString()} {data.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                    </div>

                    {/* Completed Tasks */}
                    <div>
                      <h4 className="text-sm text-white/80 mb-3">Completed Tasks</h4>
                      <div className="space-y-2">
                        {data.completedTasks.map((task, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center gap-3 rounded-lg bg-black/30 border border-white/5 p-3"
                          >
                            <CheckCircle2 className="size-4 shrink-0 text-green-400" />
                            <span className="text-sm text-white/80">{task}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="border-t border-white/10 bg-black/40 px-6 py-4 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <button
                    onClick={onClose}
                    className="flex-1 rounded-lg bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white hover:bg-white/10 transition-colors"
                  >
                    Cancel
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onSendToHR}
                    className="flex-1 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 px-4 py-2.5 text-sm text-white hover:from-green-400 hover:to-emerald-400 transition-all shadow-lg shadow-green-500/20"
                  >
                    Send to HR Department
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

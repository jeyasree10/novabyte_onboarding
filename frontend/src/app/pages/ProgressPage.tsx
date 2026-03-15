import { motion } from 'motion/react';
import { useAppStore, useTasks } from '../store/appStore';
import { LiveOnboardingBlueprint } from '../components/LiveOnboardingBlueprint';

export function ProgressPage() {
  const { updateTask } = useAppStore();
  const tasks = useTasks();

  const handleToggleTask = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      updateTask(id, { 
        status: task.status === 'completed' ? 'pending' : 'completed' 
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full"
    >
      <LiveOnboardingBlueprint
        tasks={tasks}
        onToggleTask={handleToggleTask}
      />
    </motion.div>
  );
}

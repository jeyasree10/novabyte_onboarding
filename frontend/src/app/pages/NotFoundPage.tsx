import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { Home, AlertTriangle } from 'lucide-react';

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex h-full items-center justify-center bg-black/10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-6 max-w-md"
      >
        <div className="flex justify-center">
          <div className="flex size-20 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500/30 to-orange-500/30 border border-red-500/50">
            <AlertTriangle className="size-10 text-red-300" />
          </div>
        </div>

        <div>
          <h1 className="text-white text-4xl mb-2">404</h1>
          <h2 className="text-white text-xl mb-3">Page Not Found</h2>
          <p className="text-white/60">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 text-white hover:from-cyan-400 hover:to-blue-400 transition-all shadow-lg shadow-cyan-500/20"
        >
          <Home className="size-4" />
          <span>Go Home</span>
        </motion.button>
      </motion.div>
    </div>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Book, Server, Database, Code, Boxes, FileText, ChevronRight } from 'lucide-react';

interface ArchitecturePoint {
  id: string;
  title: string;
  category: string;
  icon: React.ReactNode;
  summary: string;
  tags: string[];
}

interface KnowledgeLensProps {
  architecturePoints: ArchitecturePoint[];
}

export function KnowledgeLens({ architecturePoints }: KnowledgeLensProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All', count: architecturePoints.length },
    { id: 'backend', label: 'Backend', count: architecturePoints.filter(p => p.category === 'backend').length },
    { id: 'frontend', label: 'Frontend', count: architecturePoints.filter(p => p.category === 'frontend').length },
    { id: 'database', label: 'Database', count: architecturePoints.filter(p => p.category === 'database').length },
    { id: 'devops', label: 'DevOps', count: architecturePoints.filter(p => p.category === 'devops').length },
  ];

  const filteredPoints = architecturePoints.filter((point) => {
    const matchesSearch = point.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         point.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || point.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex h-full flex-col bg-black/20 backdrop-blur-sm">
      {/* Header */}
      <div className="border-b border-white/10 bg-black/20 px-6 py-4 backdrop-blur-sm">
        <h2 className="text-white flex items-center gap-2">
          <Book className="size-5 text-blue-400" />
          Knowledge Lens
        </h2>
        <p className="text-xs text-white/50 mt-1">Explore company architecture & docs</p>
      </div>

      {/* Search */}
      <div className="border-b border-white/10 p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-white/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search knowledge base..."
            className="w-full rounded-lg bg-white/5 border border-white/10 pl-10 pr-4 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50"
          />
        </div>
      </div>

      {/* Category Filters */}
      <div className="border-b border-white/10 p-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-mono transition-all ${
                selectedCategory === category.id
                  ? 'bg-blue-500/20 border border-blue-500/50 text-blue-300'
                  : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10'
              }`}
            >
              {category.label}
              <span className="ml-2 opacity-60">({category.count})</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Architecture Points */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredPoints.length > 0 ? (
            filteredPoints.map((point, index) => (
              <motion.div
                key={point.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.03 }}
                className="group rounded-lg bg-white/5 border border-white/10 p-4 hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30">
                    {point.icon}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm text-white group-hover:text-blue-300 transition-colors">
                        {point.title}
                      </h3>
                      <ChevronRight className="size-4 shrink-0 text-white/30 group-hover:text-blue-400 transition-colors" />
                    </div>
                    
                    <p className="text-xs text-white/60 mt-1 line-clamp-2">
                      {point.summary}
                    </p>
                    
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {point.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="rounded bg-black/30 px-2 py-0.5 text-xs font-mono text-white/50"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-12 text-center"
            >
              <FileText className="size-12 text-white/20 mb-3" />
              <p className="text-sm text-white/50">No results found</p>
              <p className="text-xs text-white/30 mt-1">Try adjusting your search or filters</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="border-t border-white/10 bg-black/20 p-4 backdrop-blur-sm">
        <div className="flex items-center justify-between text-xs">
          <span className="text-white/50">Total Documents</span>
          <span className="font-mono text-white">{architecturePoints.length}</span>
        </div>
      </div>
    </div>
  );
}
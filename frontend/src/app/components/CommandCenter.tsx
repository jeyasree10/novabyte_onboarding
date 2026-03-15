import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, User, ChevronDown, ChevronUp, Send, Check, ExternalLink } from 'lucide-react';

interface Message {
  id: string;
  type: 'agent' | 'user';
  content: string;
  sources?: Array<{ title: string; section: string }>;
  timestamp: Date;
}

interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface CommandCenterProps {
  messages: Message[];
  onSendMessage: (message: string) => void;
  quickActions: QuickAction[];
}

export function CommandCenter({ messages, onSendMessage, quickActions }: CommandCenterProps) {
  const [input, setInput] = useState('');
  const [expandedSources, setExpandedSources] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-full flex-col bg-black/20 backdrop-blur-sm">
      {/* Chat Header */}
      <div className="border-b border-white/10 bg-black/20 px-6 py-4 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/30 to-blue-500/30 border border-cyan-500/50 shadow-lg shadow-cyan-500/20">
            <Bot className="size-5 text-cyan-300" />
          </div>
          <div>
            <h2 className="text-white">Command Center</h2>
            <p className="text-xs text-white/50">Your AI-powered onboarding assistant</p>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        <AnimatePresence mode="popLayout">
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.type === 'agent' && (
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30">
                  <Bot className="size-4 text-cyan-400" />
                </div>
              )}

              <div className={`flex-1 max-w-2xl ${message.type === 'user' ? 'flex justify-end' : ''}`}>
                <div
                  className={`rounded-xl p-4 ${
                    message.type === 'agent'
                      ? 'bg-white/5 border border-white/10 backdrop-blur-sm'
                      : 'bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30'
                  }`}
                >
                  <p className="text-sm text-white/90 leading-relaxed">{message.content}</p>
                  
                  {message.sources && message.sources.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-white/10">
                      <button
                        onClick={() => setExpandedSources(expandedSources === message.id ? null : message.id)}
                        className="flex items-center gap-2 text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        <ExternalLink className="size-3" />
                        <span>{message.sources.length} Source{message.sources.length > 1 ? 's' : ''} Referenced</span>
                        {expandedSources === message.id ? (
                          <ChevronUp className="size-3" />
                        ) : (
                          <ChevronDown className="size-3" />
                        )}
                      </button>
                      
                      <AnimatePresence>
                        {expandedSources === message.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="mt-2 space-y-1 overflow-hidden"
                          >
                            {message.sources.map((source, idx) => (
                              <div
                                key={idx}
                                className="flex items-start gap-2 rounded-lg bg-black/30 p-2 text-xs"
                              >
                                <Check className="size-3 shrink-0 text-green-400 mt-0.5" />
                                <div>
                                  <p className="font-mono text-white/80">{source.title}</p>
                                  <p className="text-white/50">{source.section}</p>
                                </div>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                  
                  <p className="mt-2 text-xs text-white/30 font-mono">
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>

              {message.type === 'user' && (
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30">
                  <User className="size-4 text-purple-400" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      <div className="border-t border-white/10 bg-black/20 px-6 py-3 backdrop-blur-sm">
        <div className="flex flex-wrap gap-2">
          {quickActions.map((action) => (
            <motion.button
              key={action.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSendMessage(action.label)}
              className="flex items-center gap-2 rounded-lg bg-white/5 border border-white/10 px-3 py-1.5 text-xs text-white/80 hover:bg-white/10 hover:border-white/20 transition-all"
            >
              {action.icon}
              <span>{action.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-white/10 bg-black/40 p-6 backdrop-blur-xl">
        <div className="flex gap-3 items-end">
          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about your onboarding..."
              className="w-full resize-none rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 backdrop-blur-sm"
              rows={2}
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSend}
            disabled={!input.trim()}
            className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-cyan-500/20"
          >
            <Send className="size-5 text-white" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
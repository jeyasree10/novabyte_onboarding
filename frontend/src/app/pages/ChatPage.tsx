import { motion } from 'motion/react';
import { useAppStore, useMessages, Message, Task } from '../store/appStore';
import { CommandCenter } from '../components/CommandCenter';
import { CheckSquare, FileCode, Terminal } from 'lucide-react';
import axios from 'axios';

export function ChatPage() {
  const { persona, addMessage, setPersona, setShowSkillGap, setTasks } = useAppStore();
  const messages = useMessages();

  const quickActions = [
    { id: '1', label: 'Verify My Setup', icon: <CheckSquare className="size-3.5" /> },
    { id: '2', label: 'View API Docs', icon: <FileCode className="size-3.5" /> },
    { id: '3', label: 'Contact My Mentor', icon: <Terminal className="size-3.5" /> },
  ];

  const handleSendMessage = async (content: string) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user' as const,
      content,
      timestamp: new Date(),
    };
    addMessage(userMessage);

    try {
      // Build history for backend from current messages
      const history = messages.map((msg: Message) => ({
        text: msg.content,
        role: msg.type === 'user' ? 'user' : 'agent'
      }));

      // Determine backend-friendly identifiers
      let backendPersona = "";
      let backendLevel = "";
      if (persona?.role) {
        if (persona.role.toLowerCase().includes("backend")) backendPersona = "backend";
        if (persona.role.toLowerCase().includes("frontend")) backendPersona = "frontend";
        
        if (persona.level) {
          backendLevel = persona.level.toLowerCase();
        } else if (persona.role.toLowerCase().includes("intern") || persona.role.toLowerCase().includes("junior")) {
          backendLevel = "junior";
        } else {
          backendLevel = "senior";
        }
      }

      const response = await axios.post('http://localhost:8000/chat', {
        message: content,
        history: history,
        persona: backendPersona,
        experience_level: backendLevel
      });

      const { response: agentResponse, checklist, persona: detectedPersona, experience_level, verification_results } = response.data;

      // Update Persona and Health if detected
      if (detectedPersona) {
        setPersona({ 
          role: detectedPersona, 
          stack: detectedPersona.includes('Frontend') ? 'React' : 'Node.js', 
          level: experience_level || 'Junior' 
        });
        setShowSkillGap(true);
      }

      // Update Checklist/Tasks
      if (checklist && checklist.length > 0) {
        const newTasks: any[] = checklist.map((item: string, index: number) => ({
          id: `task-${index}`,
          title: item,
          status: (verification_results[item] === true) ? 'completed' : 
                  (verification_results[item] === false) ? 'in-progress' : 'pending',
          category: 'Role Setup'
        }));
        setTasks(newTasks);
      }

      const agentMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'agent' as const,
        content: agentResponse,
        timestamp: new Date(),
      };
      addMessage(agentMessage);

    } catch (error) {
      console.error('Error calling backend:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'agent' as const,
        content: "Sorry, I had trouble connecting to the backend. Please ensure the API is running.",
        timestamp: new Date(),
      };
      addMessage(errorMessage);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full"
    >
      <CommandCenter
        messages={messages}
        onSendMessage={handleSendMessage}
        quickActions={quickActions}
      />
    </motion.div>
  );
}

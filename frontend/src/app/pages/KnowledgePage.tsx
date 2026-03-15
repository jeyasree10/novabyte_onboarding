import { motion } from 'motion/react';
import { KnowledgeLens } from '../components/KnowledgeLens';
import { Server, Database, Code, Boxes, Github, Book } from 'lucide-react';

export function KnowledgePage() {
  const architecturePoints = [
    {
      id: '1',
      title: 'Backend API Architecture',
      category: 'backend',
      icon: <Server className="size-5 text-blue-400" />,
      summary: 'RESTful API built with Node.js and Express.js, following MVC pattern with middleware-based authentication.',
      tags: ['Node.js', 'Express', 'REST', 'JWT'],
    },
    {
      id: '2',
      title: 'Database Schema Design',
      category: 'database',
      icon: <Database className="size-5 text-green-400" />,
      summary: 'PostgreSQL database with normalized schemas, migration scripts, and connection pooling for optimal performance.',
      tags: ['PostgreSQL', 'Prisma', 'Migrations'],
    },
    {
      id: '3',
      title: 'Frontend Framework',
      category: 'frontend',
      icon: <Code className="size-5 text-purple-400" />,
      summary: 'React 18 with TypeScript, using modern hooks, context API, and React Query for state management.',
      tags: ['React', 'TypeScript', 'React Query'],
    },
    {
      id: '4',
      title: 'Microservices Architecture',
      category: 'backend',
      icon: <Boxes className="size-5 text-orange-400" />,
      summary: 'Event-driven microservices communicating via message queues with Docker containerization.',
      tags: ['Docker', 'RabbitMQ', 'Kubernetes'],
    },
    {
      id: '5',
      title: 'CI/CD Pipeline',
      category: 'devops',
      icon: <Github className="size-5 text-cyan-400" />,
      summary: 'Automated deployment pipeline using GitHub Actions with staging and production environments.',
      tags: ['GitHub Actions', 'Docker', 'AWS'],
    },
    {
      id: '6',
      title: 'API Documentation',
      category: 'backend',
      icon: <Book className="size-5 text-yellow-400" />,
      summary: 'Comprehensive API documentation using Swagger/OpenAPI with interactive testing capabilities.',
      tags: ['Swagger', 'OpenAPI', 'REST'],
    },
    {
      id: '7',
      title: 'Authentication System',
      category: 'backend',
      icon: <Server className="size-5 text-red-400" />,
      summary: 'JWT-based authentication with refresh tokens, OAuth2 integration, and role-based access control.',
      tags: ['JWT', 'OAuth2', 'RBAC', 'Security'],
    },
    {
      id: '8',
      title: 'Data Caching Strategy',
      category: 'database',
      icon: <Database className="size-5 text-pink-400" />,
      summary: 'Redis-based caching layer for frequently accessed data with automatic invalidation strategies.',
      tags: ['Redis', 'Cache', 'Performance'],
    },
    {
      id: '9',
      title: 'State Management',
      category: 'frontend',
      icon: <Code className="size-5 text-indigo-400" />,
      summary: 'Zustand for global state, React Query for server state, and Context API for theme/auth.',
      tags: ['Zustand', 'React Query', 'Context API'],
    },
    {
      id: '10',
      title: 'Monitoring & Logging',
      category: 'devops',
      icon: <Github className="size-5 text-teal-400" />,
      summary: 'Centralized logging with ELK stack, application monitoring with Datadog, and error tracking with Sentry.',
      tags: ['ELK', 'Datadog', 'Sentry', 'Monitoring'],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full"
    >
      <KnowledgeLens architecturePoints={architecturePoints} />
    </motion.div>
  );
}

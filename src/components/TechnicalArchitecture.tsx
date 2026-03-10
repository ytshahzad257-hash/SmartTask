import { motion } from 'framer-motion';
import {
  Monitor,
  Server,
  Database,
  ArrowRight,
  Code,
  Layers,
  Cpu,
  Globe,
  Shield
} from 'lucide-react';

const TechnicalArchitecture = () => {
  const architecture = [
    {
      icon: Monitor,
      title: "Frontend Layer",
      tech: "React.js + TypeScript",
      description: "Modern React application with TypeScript for type safety and enhanced developer experience.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Globe,
      title: "API Layer",
      tech: "REST API + JWT",
      description: "RESTful API endpoints with JWT authentication and comprehensive request/response handling.",
      color: "from-green-500 to-teal-500"
    },
    {
      icon: Server,
      title: "Backend Layer",
      tech: "Node.js + Express.js",
      description: "Scalable Node.js server with Express.js framework for robust API development and middleware.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Database,
      title: "Database Layer",
      tech: "MongoDB / MySQL",
      description: "Flexible document database with optimized schemas and efficient query performance.",
      color: "from-orange-500 to-red-500"
    }
  ];

  const techStack = [
    { name: "React.js", category: "Frontend" },
    { name: "TypeScript", category: "Language" },
    { name: "Tailwind CSS", category: "Styling" },
    { name: "Node.js", category: "Backend" },
    { name: "Express.js", category: "Framework" },
    { name: "MongoDB", category: "Database" },
    { name: "JWT", category: "Authentication" },
    { name: "REST API", category: "Architecture" },
    { name: "WebSocket", category: "Real-time" },
    { name: "Framer Motion", category: "Animation" }
  ];

  return (
    <section id="architecture" className="py-20 bg-white/5 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-white mb-6">
            Technical Architecture
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Built with modern technologies and best practices for scalability,
            security, and performance at enterprise level.
          </p>
        </motion.div>

        {/* Architecture Flow */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row lg:flex-row items-center justify-center gap-8 md:gap-6 lg:gap-4">
            {architecture.map((layer, index) => (
              <motion.div
                key={layer.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="flex flex-col items-center"
              >
                {/* Layer Card */}
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:border-white/30 transition-all duration-300 w-full max-w-xs md:max-w-sm lg:max-w-md text-center">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${layer.color} flex items-center justify-center mx-auto mb-4`}>
                    <layer.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{layer.title}</h3>
                  <p className="text-blue-400 font-semibold text-sm mb-3">{layer.tech}</p>
                  <p className="text-gray-300 text-sm">{layer.description}</p>
                </div>

                {/* Arrow (not for last item) */}
                {index < architecture.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: (index + 1) * 0.2 }}
                    viewport={{ once: true }}
                    className="hidden lg:block"
                  >
                    <ArrowRight className="w-8 h-8 text-gray-400 mt-4" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tech Stack Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-white text-center mb-8">
            Technology Stack
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {techStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 backdrop-blur-lg rounded-xl p-4 border border-white/10 hover:border-white/20 transition-all duration-300 text-center"
              >
                <Code className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                <h4 className="text-white font-semibold text-sm mb-1">{tech.name}</h4>
                <p className="text-gray-400 text-xs">{tech.category}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Architecture Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl p-6 border border-blue-500/20">
            <Layers className="w-8 h-8 text-blue-400 mb-4" />
            <h4 className="text-xl font-bold text-white mb-3">Modular Design</h4>
            <p className="text-gray-300">
              Clean separation of concerns with independent layers that can be scaled and maintained separately.
            </p>
          </div>

          <div className="bg-gradient-to-r from-green-500/20 to-teal-500/20 rounded-2xl p-6 border border-green-500/20">
            <Cpu className="w-8 h-8 text-green-400 mb-4" />
            <h4 className="text-xl font-bold text-white mb-3">High Performance</h4>
            <p className="text-gray-300">
              Optimized queries, caching strategies, and efficient algorithms ensure lightning-fast operations.
            </p>
          </div>

          <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl p-6 border border-purple-500/20 md:col-span-2 lg:col-span-1">
            <Shield className="w-8 h-8 text-purple-400 mb-4" />
            <h4 className="text-xl font-bold text-white mb-3">Enterprise Security</h4>
            <p className="text-gray-300">
              Multi-layer security with JWT authentication, encrypted communications, and access control.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechnicalArchitecture;
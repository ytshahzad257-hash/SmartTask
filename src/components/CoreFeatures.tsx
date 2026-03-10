import { motion } from 'framer-motion';
import {
  Users,
  BarChart3,
  Zap,
  Smartphone,
  Lock,
  Database,
  Globe,
  Clock,
  CheckCircle
} from 'lucide-react';

const CoreFeatures = () => {
  const features = [
    {
      icon: Lock,
      title: "Secure JWT Authentication",
      description: "Enterprise-grade authentication with JSON Web Tokens, ensuring secure access and session management across all devices.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Users,
      title: "Role-Based Access Control",
      description: "Granular permission system with Admin and User roles, providing complete control over data access and operations.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: BarChart3,
      title: "Real-Time Task Tracking",
      description: "Live dashboard updates with WebSocket integration for instant task status changes and team notifications.",
      gradient: "from-green-500 to-teal-500"
    },
    {
      icon: Zap,
      title: "Optimized Database Queries",
      description: "Advanced query optimization and indexing strategies for lightning-fast data retrieval and manipulation.",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      icon: Database,
      title: "Dashboard Analytics",
      description: "Comprehensive analytics with performance metrics, task completion rates, and productivity insights.",
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      icon: Smartphone,
      title: "Fully Responsive UI",
      description: "Mobile-first design with adaptive layouts that work seamlessly across all devices and screen sizes.",
      gradient: "from-red-500 to-pink-500"
    },
    {
      icon: Globe,
      title: "REST API Architecture",
      description: "Clean RESTful API design with comprehensive documentation and efficient data transfer protocols.",
      gradient: "from-cyan-500 to-blue-500"
    },
    {
      icon: Clock,
      title: "Performance Monitoring",
      description: "Real-time performance tracking with detailed metrics and optimization recommendations.",
      gradient: "from-emerald-500 to-green-500"
    }
  ];

  return (
    <section id="features" className="py-20 bg-gradient-to-b from-transparent to-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-white mb-6">
            Core Features
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Powerful capabilities designed for modern teams. Experience the next generation
            of task management with enterprise-grade features.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative"
            >
              <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 h-full">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-2xl p-8 border border-blue-500/20 backdrop-blur-sm">
            <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">
              All Features Working Together
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Every feature is designed to work seamlessly with the others, creating a cohesive
              and powerful task management ecosystem that scales with your business needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                Production Ready
              </span>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                Scalable Architecture
              </span>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                Enterprise Security
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CoreFeatures;
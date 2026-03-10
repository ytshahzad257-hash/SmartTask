import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, Clock, Shield, Zap, Users } from 'lucide-react';

const ProblemSolution = () => {
  const problems = [
    {
      icon: Clock,
      title: "Inefficient Time Tracking",
      description: "Traditional systems lack real-time updates, causing delays and miscommunication across teams."
    },
    {
      icon: Shield,
      title: "Security Vulnerabilities",
      description: "Outdated authentication methods and weak access controls put sensitive data at risk."
    },
    {
      icon: Users,
      title: "Poor Collaboration",
      description: "Limited role-based permissions and lack of real-time synchronization hinder team productivity."
    },
    {
      icon: AlertTriangle,
      title: "Performance Bottlenecks",
      description: "Unoptimized queries and inefficient state management slow down critical operations."
    }
  ];

  const solutions = [
    {
      icon: Zap,
      title: "Real-Time Synchronization",
      description: "Instant updates across all devices with WebSocket integration and optimized state management."
    },
    {
      icon: CheckCircle,
      title: "Enterprise-Grade Security",
      description: "JWT authentication, encrypted data transmission, and comprehensive role-based access control."
    },
    {
      icon: Users,
      title: "Seamless Collaboration",
      description: "Advanced permission system with real-time notifications and collaborative task editing."
    },
    {
      icon: Shield,
      title: "Optimized Performance",
      description: "Database query optimization, caching strategies, and modular architecture for lightning-fast operations."
    }
  ];

  return (
    <section className="py-20 bg-white/5 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-white mb-6">
            The Problem with Traditional Task Management
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Legacy systems struggle with modern demands. SmartTask revolutionizes task management
            with intelligent features that scale with your business.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Problems Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-2xl p-8 border border-red-500/20">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <AlertTriangle className="w-8 h-8 text-red-400" />
                Current Challenges
              </h3>
              <div className="space-y-6">
                {problems.map((problem, index) => (
                  <motion.div
                    key={problem.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex gap-4 p-4 bg-white/5 rounded-lg backdrop-blur-sm"
                  >
                    <div className="flex-shrink-0">
                      <problem.icon className="w-6 h-6 text-red-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-2">{problem.title}</h4>
                      <p className="text-gray-300 text-sm">{problem.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Solutions Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-2xl p-8 border border-green-500/20">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <CheckCircle className="w-8 h-8 text-green-400" />
                SmartTask Solutions
              </h3>
              <div className="space-y-6">
                {solutions.map((solution, index) => (
                  <motion.div
                    key={solution.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex gap-4 p-4 bg-white/5 rounded-lg backdrop-blur-sm"
                  >
                    <div className="flex-shrink-0">
                      <solution.icon className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-2">{solution.title}</h4>
                      <p className="text-gray-300 text-sm">{solution.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-2xl p-8 border border-blue-500/20 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Transform Your Task Management?
            </h3>
            <p className="text-gray-300 mb-6">
              Join thousands of teams who have revolutionized their workflow with SmartTask's
              intelligent task management platform.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const featuresSection = document.getElementById('features');
                featuresSection?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer"
            >
              Experience the Difference
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProblemSolution;
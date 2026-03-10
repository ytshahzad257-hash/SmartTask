import { motion } from 'framer-motion';
import {
  Zap,
  Database,
  Clock,
  TrendingUp,
  Shield,
  Cpu,
  BarChart3,
  CheckCircle
} from 'lucide-react';

const PerformanceOptimization = () => {
  const optimizations = [
    {
      icon: Database,
      title: "Query Optimization",
      description: "Advanced indexing strategies and query optimization techniques reduce database response times by up to 60%.",
      metric: "60% Faster Queries",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Shield,
      title: "Data Consistency Management",
      description: "Atomic transactions and optimistic locking ensure data integrity across concurrent operations.",
      metric: "100% Data Integrity",
      color: "from-green-500 to-teal-500"
    },
    {
      icon: Clock,
      title: "Reduced Response Time",
      description: "Efficient caching layers and optimized API endpoints deliver sub-100ms response times.",
      metric: "< 100ms Response",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Cpu,
      title: "Efficient State Management",
      description: "Optimized React state management with memoization and selective re-rendering.",
      metric: "50% Less Re-renders",
      color: "from-orange-500 to-red-500"
    }
  ];

  const stats = [
    { value: "40%", label: "Faster Response Time", icon: TrendingUp },
    { value: "99.9%", label: "Uptime Reliability", icon: CheckCircle },
    { value: "10x", label: "Query Performance", icon: Database },
    { value: "50%", label: "Reduced Load Times", icon: Clock }
  ];

  return (
    <section id="performance" className="py-20 bg-gradient-to-b from-white/5 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-white mb-6">
            Performance & Optimization
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Engineered for enterprise-scale performance with cutting-edge optimization
            techniques that deliver exceptional speed and reliability.
          </p>
        </motion.div>

        {/* Performance Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 text-center"
            >
              <stat.icon className="w-8 h-8 text-blue-400 mx-auto mb-4" />
              <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-gray-300 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Optimization Features */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {optimizations.map((opt, index) => (
            <motion.div
              key={opt.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20"
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${opt.color} flex items-center justify-center flex-shrink-0`}>
                  <opt.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-3">{opt.title}</h3>
                  <p className="text-gray-300 mb-4">{opt.description}</p>
                  <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-semibold">
                    <CheckCircle className="w-4 h-4" />
                    {opt.metric}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Technical Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-2xl p-8 border border-blue-500/20 backdrop-blur-sm"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div>
              <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-400" />
                Database Optimization
              </h4>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>• Compound indexing strategies</li>
                <li>• Query result caching</li>
                <li>• Connection pooling</li>
                <li>• Read/write optimization</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-400" />
                Frontend Performance
              </h4>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>• Code splitting & lazy loading</li>
                <li>• Image optimization</li>
                <li>• Bundle size minimization</li>
                <li>• Efficient re-rendering</li>
              </ul>
            </div>

            <div className="md:col-span-2 lg:col-span-1">
              <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-400" />
                Scalability Features
              </h4>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>• Horizontal scaling support</li>
                <li>• Load balancing ready</li>
                <li>• Microservices architecture</li>
                <li>• CDN integration</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Performance Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-2xl p-8 border border-green-500/20">
            <Zap className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">
              Enterprise-Grade Performance
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              SmartTask is built to handle thousands of concurrent users with sub-second response times,
              ensuring your team never experiences performance bottlenecks.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center gap-2 text-green-400">
                <CheckCircle className="w-4 h-4" />
                <span>99.9% Uptime SLA</span>
              </div>
              <div className="flex items-center gap-2 text-blue-400">
                <Clock className="w-4 h-4" />
                <span>&lt; 100ms API Response</span>
              </div>
              <div className="flex items-center gap-2 text-purple-400">
                <TrendingUp className="w-4 h-4" />
                <span>Auto-scaling Ready</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PerformanceOptimization;
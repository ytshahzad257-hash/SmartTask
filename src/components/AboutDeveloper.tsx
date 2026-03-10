import { motion } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  Code,
  Award,
  Users,
  Star,
  ExternalLink
} from 'lucide-react';

const AboutDeveloper = () => {
  const skills = [
    "Full Stack Development",
    "React.js & TypeScript",
    "Node.js & Express.js",
    "MongoDB & MySQL",
    "System Design",
    "API Development",
    "Performance Optimization",
    "UI/UX Design"
  ];

  const achievements = [
    {
      icon: Code,
      title: "SmartTask Project",
      description: "Complete task management system with enterprise features",
      status: "Completed"
    },
    {
      icon: Users,
      title: "Team Leadership",
      description: "Led development teams and mentored junior developers",
      status: "Experienced"
    },
    {
      icon: Award,
      title: "Performance Focus",
      description: "Specialized in high-performance, scalable applications",
      status: "Expert"
    },
    {
      icon: Star,
      title: "Innovation",
      description: "Pioneered real-time features and modern architectures",
      status: "Advanced"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-transparent to-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-white mb-6">
            Meet the Developer
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Passionate full-stack developer specializing in building scalable,
            high-performance web applications with modern technologies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Developer Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              {/* Profile Header */}
              <div className="text-center mb-8">
                <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">SD</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Muhammad Shahzad</h3>
                <p className="text-blue-400 font-semibold mb-4">Full Stack Developer</p>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Experienced developer with a passion for creating efficient, scalable solutions.
                  Specializes in modern web technologies and performance optimization.
                </p>
              </div>

              {/* Skills */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-white mb-4">Core Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm font-medium border border-blue-500/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-4 justify-center mb-8">
                <motion.a
                  href="https://github.com/ytshahzad257-hash"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-colors duration-200 group"
                >
                  <Github className="w-5 h-5 text-gray-300 group-hover:text-white" />
                </motion.a>
                <motion.a
                  href="https://www.linkedin.com/in/muhammad-shahzad-585b90343"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-colors duration-200 group"
                >
                  <Linkedin className="w-5 h-5 text-gray-300 group-hover:text-white" />
                </motion.a>
                <motion.a
                  href="mailto:studyofficial257@gmail.com"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-colors duration-200 group"
                >
                  <Mail className="w-5 h-5 text-gray-300 group-hover:text-white" />
                </motion.a>
              </div>

              {/* Contact Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  const contactSection = document.getElementById('contact');
                  contactSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 cursor-pointer"
              >
                <Mail className="w-5 h-5" />
                Get In Touch
                <ExternalLink className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>

          {/* Achievements & Experience */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white mb-8">Key Achievements</h3>

              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <achievement.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-lg font-semibold text-white">{achievement.title}</h4>
                        <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-medium">
                          {achievement.status}
                        </span>
                      </div>
                      <p className="text-gray-300 text-sm">{achievement.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Project Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="mt-8 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-2xl p-6 border border-blue-500/20"
            >
              <h4 className="text-xl font-bold text-white mb-6 text-center">Project Impact</h4>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">10k+</div>
                  <div className="text-gray-300 text-sm">Lines of Code</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400 mb-2">99.9%</div>
                  <div className="text-gray-300 text-sm">Code Quality</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-2">50+</div>
                  <div className="text-gray-300 text-sm">Components</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-400 mb-2">24/7</div>
                  <div className="text-gray-300 text-sm">Availability</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutDeveloper;
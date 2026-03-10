import { motion } from 'framer-motion';
import { Monitor, Smartphone, Tablet, Eye, X } from 'lucide-react';
import { useState } from 'react';

const ScreenshotsShowcase = () => {
  const [selectedScreenshot, setSelectedScreenshot] = useState<{
    title: string;
    description: string;
    device: string;
    features: string[];
  } | null>(null);

  const screenshots = [
    {
      title: "Secure Login Portal",
      description: "Enterprise-grade authentication with JWT tokens and role-based access control.",
      device: "desktop",
      features: ["JWT Authentication", "Role Validation", "Secure Sessions"]
    },
    {
      title: "Real-Time Dashboard",
      description: "Comprehensive analytics and live task tracking with performance metrics.",
      device: "desktop",
      features: ["Live Updates", "Analytics", "Task Overview"]
    },
    {
      title: "Task Management Panel",
      description: "Intuitive task creation, editing, and collaboration tools with real-time sync.",
      device: "tablet",
      features: ["Task CRUD", "Real-time Sync", "Collaboration"]
    },
    {
      title: "Admin Control Center",
      description: "Complete administrative oversight with user management and system monitoring.",
      device: "mobile",
      features: ["User Management", "System Monitoring", "Admin Controls"]
    }
  ];

  const getDeviceIcon = (device: string) => {
    switch (device) {
      case 'desktop': return Monitor;
      case 'tablet': return Tablet;
      case 'mobile': return Smartphone;
      default: return Monitor;
    }
  };

  return (
    <section id="screenshots" className="py-20 bg-white/5 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-white mb-6">
            Interface Showcase
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Experience the polished user interface designed for productivity and ease of use
            across all devices and screen sizes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {screenshots.map((screenshot, index) => {
            const DeviceIcon = getDeviceIcon(screenshot.device);
            return (
              <motion.div
                key={screenshot.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:border-white/30 transition-all duration-300">
                  {/* Device Mockup Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                        <DeviceIcon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{screenshot.title}</h3>
                        <p className="text-gray-400 text-sm capitalize">{screenshot.device} View</p>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedScreenshot(screenshot)}
                      className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors duration-200 cursor-pointer"
                    >
                      <Eye className="w-5 h-5 text-blue-400" />
                    </motion.button>
                  </div>

                  {/* Mock Screenshot */}
                  <div className="relative mb-6">
                    <div className={`bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-white/10 overflow-hidden ${
                      screenshot.device === 'mobile' ? 'aspect-[9/16] max-w-xs mx-auto' :
                      screenshot.device === 'tablet' ? 'aspect-[3/4] max-w-sm md:max-w-md mx-auto' :
                      'aspect-video'
                    }`}>
                      {/* Mock UI Elements */}
                      <div className="p-4 h-full flex flex-col">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-8 h-8 bg-blue-500 rounded-lg"></div>
                          <div className="flex gap-2">
                            <div className="w-6 h-6 bg-gray-600 rounded-full"></div>
                            <div className="w-6 h-6 bg-gray-600 rounded-full"></div>
                          </div>
                        </div>

                        {/* Content based on screenshot type */}
                        {screenshot.title === "Secure Login Portal" && (
                          <div className="flex-1 flex flex-col justify-center space-y-4">
                            <div className="w-full h-12 bg-white/10 rounded-lg"></div>
                            <div className="w-full h-12 bg-white/10 rounded-lg"></div>
                            <div className="w-32 h-10 bg-blue-500 rounded-lg mx-auto"></div>
                          </div>
                        )}

                        {screenshot.title === "Real-Time Dashboard" && (
                          <div className="flex-1 space-y-4">
                            <div className="grid grid-cols-3 gap-4">
                              <div className="h-16 bg-white/10 rounded-lg"></div>
                              <div className="h-16 bg-white/10 rounded-lg"></div>
                              <div className="h-16 bg-white/10 rounded-lg"></div>
                            </div>
                            <div className="h-32 bg-white/10 rounded-lg"></div>
                            <div className="space-y-2">
                              <div className="h-4 bg-white/5 rounded"></div>
                              <div className="h-4 bg-white/5 rounded w-3/4"></div>
                              <div className="h-4 bg-white/5 rounded w-1/2"></div>
                            </div>
                          </div>
                        )}

                        {screenshot.title === "Task Management Panel" && (
                          <div className="flex-1 space-y-3">
                            <div className="h-12 bg-white/10 rounded-lg"></div>
                            <div className="space-y-2">
                              {[1,2,3].map(i => (
                                <div key={i} className="h-16 bg-white/10 rounded-lg flex items-center gap-3 p-3">
                                  <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                                  <div className="flex-1">
                                    <div className="h-3 bg-white/20 rounded w-3/4 mb-1"></div>
                                    <div className="h-2 bg-white/10 rounded w-1/2"></div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {screenshot.title === "Admin Control Center" && (
                          <div className="flex-1 space-y-4">
                            <div className="h-12 bg-white/10 rounded-lg"></div>
                            <div className="grid grid-cols-2 gap-2">
                              <div className="h-16 bg-white/10 rounded-lg"></div>
                              <div className="h-16 bg-white/10 rounded-lg"></div>
                              <div className="h-16 bg-white/10 rounded-lg"></div>
                              <div className="h-16 bg-white/10 rounded-lg"></div>
                            </div>
                            <div className="h-20 bg-white/10 rounded-lg"></div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Device frame effect */}
                    <div className={`absolute inset-0 ${
                      screenshot.device === 'mobile' ? 'rounded-xl border-4 border-gray-700' :
                      screenshot.device === 'tablet' ? 'rounded-xl border-4 border-gray-700' :
                      'rounded-xl border-4 border-gray-700'
                    } pointer-events-none`}></div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 mb-4">{screenshot.description}</p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2">
                    {screenshot.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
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
            <Monitor className="w-12 h-12 text-blue-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">
              Experience the Full Interface
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Every screen is carefully crafted with attention to detail, ensuring an intuitive
              and productive user experience across all devices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const featuresSection = document.getElementById('features');
                  featuresSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer"
              >
                View Live Demo
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  // Create a simple download action or show a message
                  alert('Screenshots will be available for download soon!');
                }}
                className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 backdrop-blur-sm border border-white/20 cursor-pointer"
              >
                Download Screenshots
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Screenshot Modal */}
      {selectedScreenshot && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedScreenshot(null)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white">{selectedScreenshot.title}</h3>
                <p className="text-gray-400 text-sm capitalize">{selectedScreenshot.device} View</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedScreenshot(null)}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors duration-200 cursor-pointer"
              >
                <X className="w-6 h-6 text-white" />
              </motion.button>
            </div>

            {/* Large Screenshot */}
            <div className="mb-6">
              <div className={`bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-white/10 overflow-hidden ${
                selectedScreenshot.device === 'mobile' ? 'aspect-[9/16] max-w-sm mx-auto' :
                selectedScreenshot.device === 'tablet' ? 'aspect-[3/4] max-w-md mx-auto' :
                'aspect-video max-w-4xl mx-auto'
              }`}>
                {/* Mock UI Elements - Same as original but larger */}
                <div className="p-6 h-full flex flex-col">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 bg-blue-500 rounded-lg"></div>
                    <div className="flex gap-3">
                      <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
                      <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
                    </div>
                  </div>

                  {/* Content based on screenshot type */}
                  {selectedScreenshot.title === "Secure Login Portal" && (
                    <div className="flex-1 flex flex-col justify-center space-y-6">
                      <div className="w-full h-14 bg-white/10 rounded-lg"></div>
                      <div className="w-full h-14 bg-white/10 rounded-lg"></div>
                      <div className="w-40 h-12 bg-blue-500 rounded-lg mx-auto"></div>
                    </div>
                  )}

                  {selectedScreenshot.title === "Real-Time Dashboard" && (
                    <div className="flex-1 space-y-6">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="h-20 bg-white/10 rounded-lg"></div>
                        <div className="h-20 bg-white/10 rounded-lg"></div>
                        <div className="h-20 bg-white/10 rounded-lg"></div>
                      </div>
                      <div className="h-40 bg-white/10 rounded-lg"></div>
                      <div className="space-y-3">
                        <div className="h-4 bg-white/5 rounded"></div>
                        <div className="h-4 bg-white/5 rounded w-3/4"></div>
                        <div className="h-4 bg-white/5 rounded w-1/2"></div>
                      </div>
                    </div>
                  )}

                  {selectedScreenshot.title === "Task Management Panel" && (
                    <div className="flex-1 space-y-4">
                      <div className="h-14 bg-white/10 rounded-lg"></div>
                      <div className="space-y-3">
                        {[1,2,3,4].map(i => (
                          <div key={i} className="h-20 bg-white/10 rounded-lg flex items-center gap-4 p-4">
                            <div className="w-5 h-5 bg-blue-500 rounded-full"></div>
                            <div className="flex-1">
                              <div className="h-4 bg-white/20 rounded w-3/4 mb-2"></div>
                              <div className="h-3 bg-white/10 rounded w-1/2"></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedScreenshot.title === "Admin Control Center" && (
                    <div className="flex-1 space-y-6">
                      <div className="h-14 bg-white/10 rounded-lg"></div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="h-20 bg-white/10 rounded-lg"></div>
                        <div className="h-20 bg-white/10 rounded-lg"></div>
                        <div className="h-20 bg-white/10 rounded-lg"></div>
                        <div className="h-20 bg-white/10 rounded-lg"></div>
                      </div>
                      <div className="h-24 bg-white/10 rounded-lg"></div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Features */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Key Features</h4>
              <div className="flex flex-wrap gap-3">
                {selectedScreenshot.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-full text-sm font-medium border border-blue-500/30"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default ScreenshotsShowcase;
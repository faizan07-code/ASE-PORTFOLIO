import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      title: 'Dispatcher',
      company: 'AMPAK Dispatch Services',
      location: 'Lahore, Pakistan',
      period: 'February 2023 – February 2025',
      description: 'Coordinated dispatch operations for timely deliveries and optimized routing while developing strong problem-solving and communication skills.',
      achievements: [
        'Coordinated dispatch operations for timely deliveries and optimized routing',
        'Communicated with drivers and customers to track shipments and resolve issues',
        'Utilized dispatching software to monitor real-time logistics and optimize routing for fuel efficiency',
        'Handled urgent situations and delivery delays through quick problem-solving and clear communication'
      ],
      technologies: ['Dispatching Software', 'Logistics Management', 'Customer Service', 'Problem Solving']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Professional Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto mb-6" />
          <p className="text-gray-600 max-w-2xl mx-auto">
            My professional journey has provided me with valuable experience in operations management, 
            problem-solving, and customer service while pursuing my computer science degree.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-teal-600" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative flex items-center mb-12 md:flex-row"
            >
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full border-4 border-white shadow-lg z-10" />

              {/* Content */}
              <div className="ml-12 md:ml-0 md:w-1/2 md:pr-12">
                <motion.div
                  className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.02, y: -5 }}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{exp.title}</h3>
                      <h4 className="text-lg font-semibold text-blue-600 mb-2">{exp.company}</h4>
                    </div>
                    <div className="flex flex-col md:items-end text-gray-500 text-sm">
                      <div className="flex items-center gap-1 mb-1">
                        <Calendar size={14} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={14} />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4 leading-relaxed">{exp.description}</p>

                  <div className="mb-4">
                    <h5 className="font-semibold text-gray-900 mb-2">Key Responsibilities:</h5>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="text-gray-600 text-sm flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-semibold text-gray-900 mb-2">Skills Developed:</h5>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Academic Focus Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-8 text-white text-center"
        >
          <Briefcase className="w-12 h-12 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-4">Currently Seeking Opportunities</h3>
          <p className="text-blue-100 leading-relaxed max-w-3xl mx-auto">
            As I approach graduation in October 2025, I'm actively seeking software engineering 
            opportunities where I can apply my technical skills and continue learning. I'm particularly 
            interested in full-stack development, database management, and AI/ML applications.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
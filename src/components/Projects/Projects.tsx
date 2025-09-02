import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Eye, Users, Database, Brain } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'EvoHealth - Patient Management System',
      description: 'A comprehensive full-stack healthcare system with multi-role access and AI-powered features including EHR summarization and treatment suggestions. Collaborated with team members to create a centralized platform for healthcare management.',
      image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['Django', 'Firebase', 'FastAPI', 'Python', 'AI/ML'],
      githubUrl: 'https://github.com',
      liveUrl: '#',
      category: 'Full-Stack',
      features: [
        'Multi-role access (Doctors, Assistants, Admin)',
        'AI-powered EHR summarization',
        'Real-time data synchronization',
        'Treatment suggestion system'
      ]
    },
    {
      title: 'Online Hostel Management System',
      description: 'A comprehensive system to manage student registrations, room allocations, and fee management. Built with MySQL for secure data management and XAMPP for local development environment.',
      image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['MySQL', 'XAMPP', 'PHP', 'HTML/CSS', 'JavaScript'],
      githubUrl: 'https://github.com',
      liveUrl: '#',
      category: 'Database Management',
      features: [
        'Student registration system',
        'Room allocation management',
        'Fee management and tracking',
        'Secure data storage'
      ]
    },
    {
      title: 'Hotel Management System',
      description: 'A desktop application built with C++ for handling room booking, billing, and customer data management. Utilizes object-oriented programming principles and file-based backend for data persistence.',
      image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['C++', 'OOP', 'File I/O', 'Data Structures'],
      githubUrl: 'https://github.com',
      liveUrl: '#',
      category: 'Desktop Application',
      features: [
        'Room booking system',
        'Customer data management',
        'Billing and invoice generation',
        'File-based data storage'
      ]
    },
    {
      title: 'Facial Recognition System',
      description: 'An AI-powered system that detects and recognizes faces using webcam input and trained facial data. Built with Python and OpenCV to demonstrate computer vision capabilities.',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['Python', 'OpenCV', 'AI/ML', 'Computer Vision'],
      githubUrl: 'https://github.com',
      liveUrl: '#',
      category: 'AI/Computer Vision',
      features: [
        'Real-time face detection',
        'Face recognition with trained data',
        'Webcam integration',
        'Computer vision algorithms'
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Full-Stack':
        return <Users size={16} />;
      case 'Database Management':
        return <Database size={16} />;
      case 'AI/Computer Vision':
        return <Brain size={16} />;
      default:
        return <Eye size={16} />;
    }
  };

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Selected Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto mb-6" />
          <p className="text-gray-600 max-w-2xl mx-auto">
            Here are some of the projects I've worked on during my studies and personal learning journey. 
            Each project demonstrates different aspects of software development and problem-solving skills.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group"
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full flex items-center gap-1">
                    {getCategoryIcon(project.category)}
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                  {project.description}
                </p>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2 text-sm">Key Features:</h4>
                  <ul className="space-y-1">
                    {project.features.map((feature, i) => (
                      <li key={i} className="text-gray-600 text-xs flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-3">
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-gray-600 hover:text-gray-900 transition-colors duration-300"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github size={16} />
                      <span className="text-sm">Code</span>
                    </motion.a>
                    {project.liveUrl !== '#' && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-blue-600 hover:text-blue-700 transition-colors duration-300"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink size={16} />
                        <span className="text-sm">Demo</span>
                      </motion.a>
                    )}
                  </div>
                  <motion.button
                    className="p-2 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition-colors duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Eye size={16} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github size={20} />
            View All Projects on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
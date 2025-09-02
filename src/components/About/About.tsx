import React from 'react';
import { motion } from 'framer-motion';
import { Code, BookOpen, Users, Target } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: Code, label: 'Projects Completed', value: '4+' },
    { icon: BookOpen, label: 'Years of Study', value: '3+' },
    { icon: Users, label: 'Team Projects', value: '2+' },
    { icon: Target, label: 'Technologies & Tools', value: '10+' }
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

  return (
    <section id="about" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            About Me
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto"
          />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-gray-900">
              Associate Software Engineer & Computer Science Student
            </h3>
            <p className="text-gray-600 leading-relaxed">
              I am Faizan Akram, a motivated Computer Science student at the University of Central Punjab, Lahore, pursuing my Bachelor's degree with an expected graduation in October 2025. With a passion for technology, I aim to build impactful solutions and continuously expand my skills.
            </p>
            <p className="text-gray-600 leading-relaxed">
              I specialize in Python, C++, and SQL, with experience in developing real-world applications such as hospital management systems, hostel and hotel management software, and AI-based facial recognition. I also work with tools like Visual Studio Code, GitHub, MySQL, Firebase, and Android Studio.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Previously, I worked as a Dispatcher at AMPAK Dispatch Services (2023–2025), where I developed strong problem-solving, logistics management, and communication skills while managing real-time operations under pressure.
            </p>
            <div className="flex flex-wrap gap-3">
              {[ 
                'Problem Solving', 
                'Team Collaboration', 
                'Quick Learning', 
                'Database Management', 
                'AI & ML Enthusiast', 
                'UI/UX Design',
                'Strategic Thinking',
                'Software Development'
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map(({ icon: Icon, label, value }) => (
              <motion.div
                key={label}
                variants={itemVariants}
                className="text-center p-6 bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="text-white" size={24} />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-2">{value}</div>
                <div className="text-gray-600 text-sm">{label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

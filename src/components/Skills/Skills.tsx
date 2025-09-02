import React from 'react';
import { motion } from 'framer-motion';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Artificial Intelligence & Machine Learning',
      skills: [
        { name: 'AI/ML', level: 70, icon: '🤖' },
        { name: 'Deep Learning', level: 65, icon: '🧠' },
        { name: 'Artificial Neural Networks', level: 65, icon: '🔗' },
        { name: 'Data Science', level: 68, icon: '📊' },
        { name: 'Data Ethics', level: 75, icon: '⚖️' }
      ]
    },
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Python', level: 85, icon: '🐍' },
        { name: 'C++', level: 80, icon: '⚡' },
        { name: 'SQL', level: 78, icon: '🗃️' }
      ]
    },
    {
      title: 'Software Development & Engineering',
      skills: [
        { name: 'Software Development', level: 82, icon: '⚙️' },
        { name: 'Object-Oriented Programming (OOP)', level: 85, icon: '🏗️' },
        { name: 'Engineering Management', level: 75, icon: '🛠️' },
        { name: 'Needs Assessment', level: 72, icon: '📋' },
        { name: 'Strategic Thinking', level: 78, icon: '🎯' },
        { name: 'Problem Solving', level: 88, icon: '🧩' }
      ]
    },
    {
      title: 'Tools & Technologies',
      skills: [
        { name: 'Visual Studio Code', level: 90, icon: '💻' },
        { name: 'Android Studio', level: 70, icon: '📱' },
        { name: 'MySQL', level: 80, icon: '🐬' },
        { name: 'GitHub', level: 85, icon: '📁' },
        { name: 'Firebase', level: 75, icon: '🔥' },
        { name: 'Microsoft Office', level: 90, icon: '📊' }
      ]
    },
    {
      title: 'Business & Management',
      skills: [
        { name: 'Business Ethics', level: 80, icon: '🏛️' },
        { name: 'Market Opportunities', level: 72, icon: '📈' },
        { name: 'Team Building', level: 85, icon: '🤝' }
      ]
    },
    {
      title: 'Other Expertise',
      skills: [
        { name: 'Database Management', level: 80, icon: '💾' },
        { name: 'UI/UX Design', level: 70, icon: '🎨' }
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

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Technical & Professional Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto mb-6" />
          <p className="text-gray-600 max-w-2xl mx-auto">
            A blend of technical expertise and professional skills developed through academic projects, certifications, and industry experience.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-3 h-3 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full mr-3" />
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.6,
                      delay: categoryIndex * 0.1 + skillIndex * 0.1
                    }}
                    className="relative"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <span className="text-lg mr-2">{skill.icon}</span>
                        <span className="font-medium text-gray-800">{skill.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-600">{skill.level}%</span>
                        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">Learning</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-blue-600 to-teal-600 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ 
                          duration: 1.5,
                          delay: categoryIndex * 0.1 + skillIndex * 0.1,
                          ease: "easeOut"
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-8 text-white text-center"
        >
          <h3 className="text-2xl font-bold mb-4">Continuous Learning Journey</h3>
          <p className="text-blue-100 leading-relaxed max-w-3xl mx-auto">
            Certified in AI for Everybody, Prompt Engineering, and AWS Cloud Computing — continuously enhancing my technical and professional expertise through real-world projects and self-learning.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

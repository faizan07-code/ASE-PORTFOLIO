import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

const EducationCertifications: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const certifications = [
    {
      name: "AI for Everybody (Python)",
      issuer: "Coursera",
      status: "Completed",
      verifyUrl: "https://www.coursera.org/account/accomplishments/verify/1VJE3KCV3KNQ", // placeholder
    },
    {
      name: "Prompt Engineering",
      issuer: "Coursera",
      status: "Completed",
      verifyUrl: "https://www.coursera.org/account/accomplishments/verify/K5JPPICJN0WH", // placeholder
    },
    {
      name: "Cloud Computing",
      issuer: "AWS",
      status: "Completed",
      verifyUrl: "https://www.credly.com/badges/357b249a-a9c1-4fee-96ce-dba8fad34575/print", // placeholder
    },
  ];

  return (
    <section id="education" className="py-20 bg-gray-50 relative">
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
            Education & Certifications
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto"
          />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education Section */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <div className="flex items-center mb-6">
              <GraduationCap className="text-blue-600 w-8 h-8 mr-3" />
              <h3 className="text-2xl font-semibold text-gray-900">
                Education
              </h3>
            </div>
            <p className="text-gray-700 font-medium">
              Bachelor of Computer Science
            </p>
            <p className="text-gray-600">University of Central Punjab, Lahore</p>
            <p className="text-gray-500 text-sm">Expected Graduation: Oct 2025</p>
          </motion.div>

          {/* Certifications Section */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <div className="flex items-center mb-6">
              <Award className="text-teal-600 w-8 h-8 mr-3" />
              <h3 className="text-2xl font-semibold text-gray-900">
                Certifications
              </h3>
            </div>
            <ul className="space-y-6">
              {certifications.map((cert, idx) => (
                <li
                  key={idx}
                  className="border-l-4 border-blue-500 pl-4 hover:bg-gray-50 transition rounded-md"
                >
                  <p className="text-gray-800 font-medium">{cert.name}</p>
                  <p className="text-gray-600 text-sm">
                    {cert.issuer} – {cert.status}
                  </p>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-100 transition"
                  >
                    Verify
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EducationCertifications;

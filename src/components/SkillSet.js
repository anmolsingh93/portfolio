import React from 'react';
import { motion } from 'framer-motion';
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaGithub,
  FaJava,
} from 'react-icons/fa';
import { SiCplusplus, SiMongodb } from 'react-icons/si';

const skills = [
  { name: 'React', icon: FaReact, color: 'text-cyan-400' },
  { name: 'Node.js', icon: FaNodeJs, color: 'text-green-500' },
  { name: 'HTML5', icon: FaHtml5, color: 'text-orange-500' },
  { name: 'CSS3', icon: FaCss3Alt, color: 'text-blue-500' },
  { name: 'JavaScript', icon: FaJsSquare, color: 'text-yellow-400' },
  { name: 'GitHub', icon: FaGithub, color: 'text-gray-700' },
  { name: 'C++', icon: SiCplusplus, color: 'text-blue-700' },
  { name: 'Java', icon: FaJava, color: 'text-red-600' },
  { name: 'MongoDB', icon: SiMongodb, color: 'text-green-700' },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const SkillSet = () => {
  return (
    <section
      id="skills"
      className="px-4 sm:px-6 lg:px-12 py-12 rounded-3xl max-w-7xl mx-auto dark:bg-zinc-900 transition-colors duration-500"
    >
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12">
        Skills{" "}
        <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
          Set
        </span>
      </h2>

      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        role="list"
      >
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <motion.div
              key={index}
              className="group flex flex-col items-center justify-center bg-white dark:bg-zinc-800 p-5 rounded-2xl shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300 ease-in-out cursor-pointer"
              variants={itemVariants}
              role="listitem"
            >
              <Icon
                className={`text-4xl mb-2 ${skill.color} transition-transform duration-300 group-hover:rotate-12`}
              />
              <p className="text-sm sm:text-base font-semibold text-gray-800 dark:text-gray-200 group-hover:text-fuchsia-600 transition-colors duration-300">
                {skill.name}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default SkillSet;


// import React from 'react';
// import { motion } from 'framer-motion';
// import {
//   FaReact,
//   FaNodeJs,
//   FaHtml5,
//   FaCss3Alt,
//   FaJsSquare,
//   FaGithub,
//   FaJava,
// } from 'react-icons/fa';
// import { SiCplusplus, SiMongodb } from 'react-icons/si';

// const skills = [
//   { name: 'React', icon: FaReact, color: 'text-cyan-400' },
//   { name: 'Node.js', icon: FaNodeJs, color: 'text-green-500' },
//   { name: 'HTML5', icon: FaHtml5, color: 'text-orange-500' },
//   { name: 'CSS3', icon: FaCss3Alt, color: 'text-blue-500' },
//   { name: 'JavaScript', icon: FaJsSquare, color: 'text-yellow-400' },
//   { name: 'GitHub', icon: FaGithub, color: 'text-gray-700' },
//   { name: 'C++', icon: SiCplusplus, color: 'text-blue-700' },
//   { name: 'Java', icon: FaJava, color: 'text-red-600' },
//   { name: 'MongoDB', icon: SiMongodb, color: 'text-green-700' },
// ];

// const containerVariants = {
//   hidden: {},
//   visible: {
//     transition: {
//       staggerChildren: 0.1,
//     },
//   },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: 20 },
//   visible: { opacity: 1, y: 0 },
// };

// const SkillSet = () => {
//   return (
//     <div id='skills' className="p-6 rounded-3xl shadow-xl max-w-5xl mx-auto mt-2 dark:bg-zinc-900 transition-colors duration-500">
//       <h2 className='text-5xl font-bold text-center mb-10'>
//         Skills <span className='bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent'>Set</span>
//       </h2>
//       <motion.div
//         className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
//         variants={containerVariants}
//         initial="hidden"
//         animate="visible"
//       >
//         {skills.map((skill, index) => {
//           const Icon = skill.icon;
//           return (
//             <motion.div
//               key={index}
//               className="group flex flex-col items-center justify-center bg-white dark:bg-zinc-800 p-5 rounded-2xl shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300 ease-in-out transform cursor-pointer"
//               variants={itemVariants}
//             >
//               <Icon className={`text-4xl mb-2 ${skill.color} transition-transform duration-300 group-hover:rotate-12`} />
//               <p className="text-lg font-semibold text-gray-800 dark:text-gray-200 group-hover:text-fuchsia-600 transition-colors duration-300">
//                 {skill.name}
//               </p>
//             </motion.div>
//           );
//         })}
//       </motion.div>
//     </div>
//   );
// };

// export default SkillSet;

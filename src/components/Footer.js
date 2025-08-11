import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-16">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left Side */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold">Anmol Singh</h3>
          <p className="text-sm text-gray-300">MERN Stack Developer | India</p>
          <p className="text-xs text-gray-400 mt-2">
            &copy; {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        {/* Right Side - Social Links */}
        <div className="flex gap-5 text-xl sm:text-2xl">
          <a
            href="https://github.com/techanmol"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-purple-300 transition duration-300 transform hover:scale-110"
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition duration-300 transform hover:scale-110"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://twitter.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-400 transition duration-300 transform hover:scale-110"
          >
            <FaTwitter />
          </a>
          <a
            href="mailto:officialsinghanmol@gmail.com"
            className="hover:text-red-400 transition duration-300 transform hover:scale-110"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


// import React from 'react';
// import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

// const Footer = () => {
//   return (
//     <footer className="text-white py-10 mt-16">
//       <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        
//         {/* Left Side */}
//         <div className="mb-4 md:mb-0 text-center md:text-left">
//           <h3 className="text-xl font-bold">Anmol Singh</h3>
//           <p className="text-sm text-gray-300">MERN Stack Developer | India</p>
//           <p className="text-xs text-gray-400 mt-2">&copy; {new Date().getFullYear()} All rights reserved.</p>
//         </div>

//         {/* Right Side - Social Links */}
//         <div className="flex gap-6 text-2xl">
//           <a
//             href="https://github.com/techanmol"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="hover:text-purple-300 transition duration-300 transform hover:scale-110"
//           >
//             <FaGithub />
//           </a>
//           <a
//             href="https://linkedin.com/in/yourusername"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="hover:text-blue-400 transition duration-300 transform hover:scale-110"
//           >
//             <FaLinkedin />
//           </a>
//           <a
//             href="https://twitter.com/yourusername"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="hover:text-pink-400 transition duration-300 transform hover:scale-110"
//           >
//             <FaTwitter />
//           </a>
//           <a
//             href="mailto:officialsinghanmol@gmail.com"
//             className="hover:text-red-400 transition duration-300 transform hover:scale-110"
//           >
//             <FaEnvelope />
//           </a>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

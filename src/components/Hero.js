import React from 'react';
import { Link } from 'react-scroll';
import anmol from '../assets/anmol.jpg';

const Hero = () => {
  return (
    <div 
      id='home' 
      className='pt-20 flex flex-col items-center gap-6 text-white text-center px-4 sm:px-8 py-8'
    >
      {/* Profile Image */}
      <img 
        src={anmol} 
        alt='Anmol Kumar Singh' 
        className='w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full object-cover border-4 border-white shadow-lg' 
      />
      
      {/* Heading */}
      <h1 className='font-semibold w-full sm:w-3/4 text-3xl sm:text-5xl md:text-6xl leading-tight'>
        <span className='bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 bg-clip-text text-transparent'>
          I'm Anmol Singh,
        </span> MERN Stack Developer based in India.
      </h1>

      {/* Description */}
      <p className='text-base sm:text-lg max-w-xl sm:max-w-2xl leading-relaxed text-white/80'>
        I'm a passionate MERN stack developer from India with a strong portfolio of self-built projects. 
        These have sharpened my skills in MongoDB, Express.js, React, and Node.js, showing my drive to create dynamic web apps.
      </p>

      {/* Buttons */}
      <div className='flex flex-wrap justify-center gap-4 sm:gap-6 mt-4'>
        <Link
          to="contact"
          smooth={true}
          duration={500}
          offset={-70}
          className='bg-gradient-to-r from-orange-500 to-purple-600 text-white py-2 px-5 sm:px-6 rounded-full text-sm sm:text-lg border border-transparent hover:border-white hover:scale-105 transition-all duration-300 cursor-pointer'
        >
          Contact With Me
        </Link>

        <a
          href="/mernStack_Resume.pdf"
          download
          className='border border-white text-white py-2 px-5 sm:px-6 rounded-full text-sm sm:text-lg hover:border-purple-600 hover:scale-105 transition-all duration-300'
        >
          My Resume
        </a>
      </div>
    </div>
  );
};

export default Hero;



// import React from 'react';
// import { Link } from 'react-scroll';
// import anmol from '../assets/anmol.jpg';

// const Hero = () => {
//   return (
//     <div id='home' className='flex items-center gap-[20px] flex-col text-white text-center'>
//       <img 
//         src={anmol} 
//         alt='Anmol Kumar Singh' 
//         className='w-64 h-64 rounded-full object-cover border-4 border-white shadow-lg' 
//       />
      
//       <h1 className='font-semibold w-3/4 text-[48px] sm:text-[72px] leading-tight'>
//         <span className='bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 bg-clip-text text-transparent'>
//           I'm Anmol Singh,
//         </span> MERN Stack Developer based in India.
//       </h1>

//       <p className='text-lg max-w-2xl leading-[30px] text-white-300'>
//         I'm a passionate MERN stack developer from India with a strong portfolio of self-built projects. 
//         These have sharpened my skills in MongoDB, Express.js, React, and Node.js, showing my drive to create dynamic web apps.
//       </p>

//       <div className='flex flex-wrap justify-center gap-6 mt-4'>
//         <Link
//           to="contact"
//           smooth={true}
//           duration={500}
//           offset={-70}
//           className='bg-gradient-to-r from-orange-500 to-purple-600 text-white py-2 px-6 rounded-full text-lg border border-transparent hover:border-white hover:scale-105 transition-all duration-300 cursor-pointer'
//         >
//           Contact With Me
//         </Link>

//         <a
//           href="/mernStack_Resume.pdf"
//           download
//           className='border border-white text-white py-2 px-6 rounded-full text-lg hover:border-purple-600 hover:scale-105 transition-all duration-300'
//         >
//           My Resume
//         </a>
//       </div>
//     </div>
//   );
// };

// export default Hero;

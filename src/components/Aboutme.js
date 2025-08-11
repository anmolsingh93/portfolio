import React from 'react';
import anmol from '../assets/anmol.jpg';

const Aboutme = () => {
  return (
    <div id="about" className="text-white py-8 px-6 md:px-20">
      <h2 className="text-3xl sm:text-5xl font-bold text-center mb-10">
        About{" "}
        <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
          me
        </span>
      </h2>

      <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
        {/* Profile Image */}
        <img
          src={anmol}
          alt="Anmol"
          className="w-full max-w-[300px] h-auto object-cover rounded-xl shadow-lg"
        />

        {/* About Text */}
        <div className="flex-1 text-center md:text-left">
          <p className="text-base sm:text-lg text-gray-300 mb-4 leading-relaxed">
            Hi, I'm Anmol Singh — a passionate 3rd-year Computer Science
            engineering student and a dedicated MERN Stack Developer. Over the
            past few years, I’ve immersed myself in building full-stack web
            applications using MongoDB, Express.js, React, and Node.js. From
            creating dynamic user interfaces to developing robust backends.
          </p>
          <p className="text-base sm:text-lg text-gray-300 mb-6 leading-relaxed">
            I continuously challenge myself with new technologies, projects,
            and problem-solving experiences that fuel my growth as a developer.
            My goal is to build applications that not only work flawlessly but
            also deliver intuitive user experiences. <br />
            Let’s connect and build something amazing!
          </p>

          {/* Skills Progress Bars */}
          <div className="space-y-4">
            {[
              { skill: "HTML & CSS", width: "90%" },
              { skill: "React JS", width: "95%" },
              { skill: "JavaScript", width: "75%" },
              { skill: "C++", width: "80%" },
            ].map(({ skill, width }) => (
              <div key={skill} className="group">
                <p className="mb-1">{skill}</p>
                <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 transform transition-all duration-300 ease-in-out group-hover:scale-x-105 group-hover:brightness-110 origin-left"
                    style={{ width }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-10 text-center">
        {[
          { value: "3rd", label: "YEAR ENGINEERING STUDENT" },
          { value: "5+", label: "PROJECTS BUILT" },
          { value: "8+", label: "CERTIFICATIONS EARNED" },
        ].map(({ value, label }) => (
          <div key={label}>
            <h3 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
              {value}
            </h3>
            <p className="mt-2 text-sm text-gray-300">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Aboutme;


// import React from 'react';
// import anmol from '../assets/anmol.jpg';

// const Aboutme = () => {
//   return (
//     <div id='about' className='text-white py-8 px-6 md:px-20'>
//       <h2 className='text-5xl font-bold text-center mb-10'>
//         About <span className='bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent'>me</span>
//       </h2>

//       <div className='flex flex-col md:flex-row items-center justify-between gap-10'>
//         <img src={anmol} alt='Anmol' className='w-[300px] h-[410px] object-cover rounded-xl shadow-lg' />

//         <div className='flex-1'>
//           <p className='text-lg text-gray-300 mb-4 leading-relaxed'>
//           Hi, I'm Anmol Singh — a passionate 3rd-year Computer Science engineering student and a dedicated MERN Stack Developer. 
//           Over the past few years, I’ve immersed myself in building full-stack web applications using MongoDB, Express.js, React, 
//           and Node.js. From creating dynamic user interfaces to developing robust backends.
//           </p>
//           <p className='text-lg text-gray-300 mb-6 leading-relaxed'>
//           I continuously challenge myself with new technologies, projects, and problem-solving experiences that fuel my growth as 
//           a developer. My goal is to build applications that not only work flawlessly but also deliver intuitive user experiences.<br></br>
//           Let’s connect and build something amazing!
//           </p>

//           {/* Skills Progress Bars with hover & transition */}
//           <div className='space-y-4'>
//             {[
//               { skill: 'HTML & CSS', width: '90%' },
//               { skill: 'React JS', width: '95%' },
//               { skill: 'JavaScript', width: '75%' },
//               { skill: 'c++', width: '80%' },
//             ].map(({ skill, width }) => (
//               <div key={skill} className="group">
//                 <p className='mb-1'>{skill}</p>
//                 <div className='w-full bg-gray-800 rounded-full h-2 overflow-hidden'>
//                   <div
//                     className='h-2 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 transform transition-all duration-300 ease-in-out group-hover:scale-x-105 group-hover:brightness-110 origin-left'
//                     style={{ width }}
//                   ></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div className='mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 text-center'>
//         <div>
//           <h3 className='text-4xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent'>3rd</h3>
//           <p className='mt-2 text-sm text-gray-300'>YEAR  ENGINEERING  STUDENT</p>
//         </div>
//         <div>
//           <h3 className='text-4xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent'>5+</h3>
//           <p className='mt-2 text-sm text-gray-300'>PROJECTS  BUILT</p>
//         </div>
//         <div>
//           <h3 className='text-4xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent'>8+</h3>
//           <p className='mt-2 text-sm text-gray-300'>CERTIFICATIONS EARNED</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Aboutme;

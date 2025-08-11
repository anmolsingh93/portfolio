import React from 'react';
import mywork_data from '../assets/mywork_data';

const MyWork = () => {
  return (
    <div id='work' className="py-16 px-4 sm:px-6 lg:px-12 w-full max-w-7xl mx-auto">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12">
        My Latest Projects
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {mywork_data.map((work, index) => (
          <div
            key={index}
            className="bg-[#1a1a1a] rounded-xl overflow-hidden shadow-lg border-2 border-transparent 
            transition-all duration-300 ease-in-out hover:scale-[1.03] hover:border-pink-500 hover:shadow-2xl"
          >
            <div className="overflow-hidden">
              <img
                src={work.w_img}
                alt={`Project ${index + 1}`}
                className="w-full h-56 sm:h-64 md:h-72 object-cover 
                transition-transform duration-500 ease-in-out hover:scale-110 hover:brightness-105"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyWork;


// import React from 'react';
// import mywork_data from '../assets/mywork_data';

// const MyWork = () => {
//   return (
//     <div id='work' className="py-16 min-h-screen w-4/5 mx-auto">
//       <h2 className="text-5xl font-bold text-center mb-10 ">
//         My Latest Projects
//       </h2>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//         {mywork_data.map((work, index) => (
//           <div
//             key={index}
//             className="bg-[#1a1a1a] rounded-xl overflow-hidden shadow-lg border-4 border-transparent transition-all duration-300 ease-in-out hover:scale-105 hover:border-pink-500 hover:shadow-2xl cursor-pointer"
//           >
//             <img
//               src={work.w_img}
//               alt={`project-${index}`}
//               className="w-full h-auto object-cover rounded-xl transition-transform duration-300 ease-in-out hover:scale-105 hover:brightness-110"
//             />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default MyWork;

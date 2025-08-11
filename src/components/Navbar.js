import React, { useState } from "react";
import { Link } from "react-scroll";
import { FaBars, FaTimes } from "react-icons/fa";
import underline from "../assets/nav_underline.svg";

const Navbar = () => {
  const [menu, setMenu] = useState("home");
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About Me" },
    { id: "skills", label: "Skills" },
    { id: "work", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-black-400 backdrop-blur-md z-50 shadow-md">
      <div className="flex justify-between items-center h-16 max-w-7xl mx-auto px-4">
        {/* Logo */}
        <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-[#a18cd1] via-[#fbc2eb] to-[#fad0c4] font-extrabold text-2xl">
          Anmol
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center list-none gap-[40px] text-[18px]">
          {navItems.map((item) => (
            <li key={item.id} className="text-center">
              <Link
                to={item.id}
                smooth={true}
                duration={500}
                offset={-64}
                onClick={() => setMenu(item.id)}
                className="cursor-pointer"
              >
                <p>{item.label}</p>
                {menu === item.id && (
                  <img
                    src={underline}
                    alt="underline"
                    className="flex mx-auto mt-1"
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Contact Button */}
        <Link
          to="contact"
          smooth={true}
          duration={500}
          offset={-64}
          className="hidden md:block bg-gradient-to-r from-orange-500 to-purple-600 cursor-pointer rounded-[50px] text-[18px] py-2 px-5 transition-transform duration-300 hover:scale-105"
        >
          Contact Me
        </Link>

        {/* Mobile Menu Toggle */}
        <div
          className="md:hidden cursor-pointer text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden flex flex-col items-center gap-6 py-6 bg-black/90 backdrop-blur-lg border-t border-gray-700 text-[18px]">
          {navItems.map((item) => (
            <li key={item.id} className="text-center">
              <Link
                to={item.id}
                smooth={true}
                duration={500}
                offset={-64}
                onClick={() => {
                  setMenu(item.id);
                  closeMenu();
                }}
                className="cursor-pointer"
              >
                <p>{item.label}</p>
                {menu === item.id && (
                  <img
                    src={underline}
                    alt="underline"
                    className="flex mx-auto mt-1"
                  />
                )}
              </Link>
            </li>
          ))}
          {/* Contact Button in Mobile Menu */}
          <Link
            to="contact"
            smooth={true}
            duration={500}
            offset={-64}
            onClick={closeMenu}
            className="bg-gradient-to-r from-orange-500 to-purple-600 cursor-pointer rounded-[50px] py-2 px-5 transition-transform duration-300 hover:scale-105"
          >
            Contact Me
          </Link>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;



// import React, { useState } from 'react';
// import { Link } from 'react-scroll'; // Import Link from react-scroll
// // import logo from '../assets/logo.svg';
// import underline from '../assets/nav_underline.svg';

// const Navbar = () => {
//   const [menu, setMenu] = useState("home");

//   const navItems = [
//     { id: "home", label: "Home" },
//     { id: "about", label: "About Me" },
//     { id: "skills", label: "Skills" },
//     { id: "work", label: "Projects" },
//     { id: "contact", label: "Contact" },
//   ];

//   return (
//     <div className='flex justify-between items-center my-5 mx-[170px] '>
//       {/* <img src={logo} alt='Logo' /> */}
//       <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-[#a18cd1] via-[#fbc2eb] to-[#fad0c4] font-extrabold text-xl sm:text-5xl tracking-wide">
//         Anmol
//       </h1>


//       <ul className='flex cursor-pointer items-center list-none gap-[60px] text-[20px]'>
//         {navItems.map((item) => (
//           <li key={item.id} className="text-center">
//             <Link
//               to={item.id}
//               smooth={true}
//               duration={500}
//               offset={-70}
//               onClick={() => setMenu(item.id)}
//             >
//               <p>{item.label}</p>
//               {menu === item.id && (
//                 <img
//                   src={underline}
//                   alt='underline'
//                   className="flex mx-auto mt-1"
//                 />
//               )}
//             </Link>
//           </li>
//         ))}
//       </ul>

//       <Link
//         to="contact"
//         smooth={true}
//         duration={500}
//         offset={-70}
//         className="bg-gradient-to-r from-orange-500 to-purple-600 cursor-pointer rounded-[60px] text-[22px] py-2 px-5 transition-transform duration-500 hover:scale-105"
//       >
//         Contact With Me
//       </Link>
//     </div>
//   );
// };

// export default Navbar;

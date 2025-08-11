import React from 'react';
import { CgMail } from "react-icons/cg";
import { MdAddCall } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";

const Contact = () => {
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "99541d0a-a648-45d8-a424-b58a90e185e7");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      alert("Email sent successfully!");
      event.target.reset();
    }
  };

  return (
    <div id="contact" className="py-12 px-6 md:px-20 text-white">
      <h1 className="text-3xl sm:text-5xl font-bold text-center mb-12">
        Get in <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">Touch</span>
      </h1>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Left Side */}
        <div className="md:w-1/2 space-y-6 text-center md:text-left">
          <h2 className="text-2xl font-semibold">Let’s Talk</h2>
          <p className="text-gray-300">
            I'm currently available to take on new projects, so feel free to send me a message about anything
            that you want me to work on. You can contact me anytime.
          </p>

          <div className="space-y-4">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <CgMail className="text-xl text-purple-400" />
              <p>officialsinghanmol@gmail.com</p>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-3">
              <MdAddCall className="text-xl text-purple-400" />
              <p>+91 9060388494</p>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-3">
              <FaLocationDot className="text-xl text-purple-400" />
              <p>Chandigarh University</p>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <form
          onSubmit={onSubmit}
          className="md:w-1/2 bg-gray-900 p-6 rounded-lg shadow-lg space-y-4"
        >
          <div>
            <label className="block mb-1">Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              required
              className="w-full px-4 py-2 rounded bg-gray-800 text-white outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block mb-1">Your Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className="w-full px-4 py-2 rounded bg-gray-800 text-white outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block mb-1">Write Your Message Here</label>
            <textarea
              name="message"
              rows="6"
              placeholder="Enter your message here"
              required
              className="w-full px-4 py-2 rounded bg-gray-800 text-white outline-none focus:ring-2 focus:ring-purple-500"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold hover:opacity-90 transition"
          >
            Submit Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;


// import React from 'react';
// import './Contact.css';
// import { CgMail } from "react-icons/cg";
// import { MdAddCall } from "react-icons/md";
// import { FaLocationDot } from "react-icons/fa6";

// const Contact = () => {
//   const onSubmit = async (event) => {
//     event.preventDefault();
//     const formData = new FormData(event.target);

//     formData.append("access_key", "99541d0a-a648-45d8-a424-b58a90e185e7");

//     const object = Object.fromEntries(formData);
//     const json = JSON.stringify(object);

//     const res = await fetch("https://api.web3forms.com/submit", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Accept: "application/json"
//       },
//       body: json
//     }).then((res) => res.json());

//     if (res.success) {
//       alert("Email sent successfully!");
//       event.target.reset(); // Clear form after submission
//     }
//   };

//   return (
//     <div className='contact' id='contact'>
//       <div className='contact-tittle'>
//         <h1>Get in touch</h1>
//       </div>
//       <div className='contact-section'>
//         <div className='contact-left'>
//           <h1>Let’s talk</h1>
//           <p>
//             I'm currently available to take on new projects, so feel free to send me a message about anything that you want me to 
//             work on. You can contact me anytime.
//           </p>
//           <div className='contact-detail'>
//             <div className='contact-details'>
//               <CgMail /> <p>officialsinghanmol@gmail.com</p>
//             </div>
//             <div className='contact-details'>
//               <MdAddCall /> 
//               <p>+91 9060388494</p>
//             </div>
//             <div className='contact-details'>
//               <FaLocationDot />
//               <p>Chandigarh University</p>
//             </div>
//           </div>
//         </div>
//         <form onSubmit={onSubmit} className='contact-right'>
//           <label htmlFor='name'>Your Name</label>
//           <input type='text' placeholder='Enter your name' name='name' required />

//           <label htmlFor='email'>Your Email</label>
//           <input type='email' placeholder='Enter your email' name='email' required />

//           <label htmlFor='message'>Write Your Message Here</label>
//           <textarea rows="9" placeholder='Enter your message here' name='message' required></textarea>

//           <button type='submit' className='content-submit-btn'>
//             Submit Now
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Contact;

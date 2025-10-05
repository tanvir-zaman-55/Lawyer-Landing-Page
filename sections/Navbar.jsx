import React from "react";
import profile from "../src/assets/profile.png";
import { Search } from "lucide-react";
const Navbar = () => {
  return (
    <nav className="shadow-sm">
      <div className="navbar-container w-full max-w-[1110px] h-[100px] mx-auto px-4 py-8">
        <div className="navbar-layout flex justify-between items-center">
          <div className="lg:w-[144px] lg:h-[36px] ">
            <img src={profile} alt="" className="" />
          </div>

          <div className="flex justify-between items-center w-full lg:gap-20 md:gap-10">
            <div className="flex justify-between w-full max-w-[447px] p-3 ml-auto">
              <a
                href="#"
                className="font-poppins w-[400] text-[12px] font-light tracking-widest"
              >
                CONTACT
              </a>

              <a
                href="#"
                className="font-poppins w-[400] text-[12px] font-light tracking-widest"
              >
                TESTIMONIALS
              </a>

              <a
                href="#"
                className="font-poppins w-[400] text-[12px] font-light tracking-widest"
              >
                ABOUT
              </a>

              <a
                href="#"
                className="font-poppins w-[400] text-[12px] font-light tracking-widest"
              >
                TERMS
              </a>
            </div>
            <span className="w-[24px] h-[24px]  ">
              <Search />
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};

// export default Navbar;
// import React from "react";
// import profile from "../src/assets/profile.png";
// import { Search } from "lucide-react";
// const Navbar = () => {
//   return (
//     <nav className=" shadow-md">
//       <div className="navbar-container w-full max-w-[1110px] h-100px mx-auto px-4 py-8">
//         <div className="navbar-layout flex justify-between items-center">
//           <div className="w-[144px] h-[36px] top-[32px] left-[172px]">
//             <img src={profile} alt="" className="" />
//           </div>

//           <div className="flex justify-between w-full max-w-[447px] p-3 ml-48 gap-1 ">
//             <button className="font-poppins sm:w-[100] lg:w-[400] text-sm font-light tracking-widest">
//               CONTACT
//             </button>
//             <button className="font-poppins w-[400] text-sm font-light tracking-widest">
//               TESTIMONIALS
//             </button>
//             <button className="font-poppins w-[400] text-sm font-light tracking-widest">
//               ABOUT
//             </button>
//             <button className="font-poppins w-[400] text-sm font-light tracking-widest">
//               TERMS
//             </button>
//           </div>
//           <span>
//             <Search />
//           </span>
//         </div>
//       </div>
//     </nav>
//   );
// };
export default Navbar;

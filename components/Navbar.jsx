"use client";

import Image from "next/image";
import describe from "../public/describe.png";

import { useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <header className="      pt-[3rem] flex justify-between items-center pl-[3rem] pr-[3rem]">
        {" "}
        <div className="flex justify-between ">
          <Image src={describe} alt="wheel" className="w-[12rem] " />
        </div>
        <div>
          <ul className="flex flex-row items-center text-[1.1rem] gap-[1rem] hidden xl:flex">
            <li className="text-[red]">Home</li>

            <select className="w-[4rem]">
              <option>Tools</option>
              <option>Listing Generator</option>
              <option>Listing Optimization</option>
              <option>Monitoring</option>
              <option>Analysis</option>
            </select>

            <li className="transition-all duration-300 hover:text-[red] hover:scale-105">
              Blogs
            </li>
            <li className="transition-all duration-300 hover:text-[red] hover:scale-105">
              Our Research
            </li>
            <li className="transition-all duration-300 hover:text-[red] hover:scale-105">
              About Us
            </li>
            <li className="transition-all duration-300 hover:text-[red] hover:scale-105">
              Prices
            </li>
          </ul>

          <button
            className="block xl:hidden text-3xl"
            onClick={() => setOpen(!open)}
          >
            <RxHamburgerMenu />
          </button>

          {open && (
            <div className="mt-3 bg-white shadow-lg p-4 rounded w-[12rem] xl:hidden">
              <p className="font-semibold mb-2">Tools</p>
              <p className="py-1 hover:text-red-500 cursor-pointer">
                Listing Generator
              </p>
              <p className="py-1 hover:text-red-500 cursor-pointer">
                Listing Optimization
              </p>
              <p className="py-1 hover:text-red-500 cursor-pointer">
                Monitoring
              </p>
              <p className="py-1 hover:text-red-500 cursor-pointer">Analysis</p>
            </div>
          )}
        </div>
        <div className="flex  hidden gap-[1rem] pr-[0.5rem] items-center sm:hidden sm:items-center md:flex md:items-center xl:block 2xl:block xl:flex-row xl:items-center xl:flex  2xl:flex 2xl:flex-row 2xl:items-center">
          <div>
            <input
              type="text"
              placeholder="Search"
              className="bg-[#ededed] px-3 py-2 rounded-md outline-none sm:flex flex-col"
            />
          </div>

          <div>
            <button className="text-[white] hover:bg-[#1f5ecc] hover:scale-105 transition-all duration-300  sm:block md:block xl:block 2xl:block bg-[#ac1218] p-[0.7rem] pl-[1rem] pr-[1rem] rounded-[0.7rem]">
              Free Demo
            </button>
          </div>

          <div>
            <select className="w-[5rem] bg-[#ededed] px-2 py-1 rounded">
              <option>🇩🇰 DE</option>
            </select>
          </div>
        </div>
      </header>

      <div className=" mb-[2rem] block flex justify-center sm:w-full  flex   gap-[1rem] pr-[0.5rem]  items-center sm:flex sm: mt-[2rem]  sm:block sm:items-center md:flex md:items-center md:hidden xl:hidden xl:block 2xl:block w-full xl:flex-row xl:items-center xl:flex 2xl:hidden 2xl:flex 2xl:flex-row 2xl:items-center justify-center">
        <div>
          <input
            type="text"
            placeholder="Search"
            className="bg-[#ededed] px-3 py-2 rounded-md outline-none sm:flex flex-col"
          />
        </div>
      </div>

      <div className=" flex justify-between mx-[3rem]    md:hidden flex:wrap">
        <div>
          <button className="text-[white] hover:bg-[#1f5ecc] hover:scale-105 transition-all duration-300  sm:block md:block xl:block 2xl:block bg-[#ac1218] p-[0.7rem] pl-[1rem] pr-[1rem] rounded-[0.7rem]">
            Free Demo
          </button>
        </div>

        <div>
          <select className="w-[5rem] bg-[#ededed] px-2 py-4 rounded">
            <option>🇩🇰 DE</option>
          </select>
        </div>
      </div>
    </div>
  );
}
export default Navbar;

// "use client";

// import Image from "next/image";
// import describe from "../public/describe.png";

// function Navbar() {

//   return (
//     <header className="      pt-[3rem] flex justify-between items-center pl-[3rem] pr-[3rem]">
//       {" "}
//       <div className="flex justify-between ">
//         <Image src={describe} alt="wheel" className="w-[12rem] " />
//       </div>
//       <div>
//         <ul className="flex flex-row items-center text-[1.1rem] gap-[1rem] hidden xl:flex">
//           <li className="text-[red]">Home</li>

//           <select className="w-[4rem]">
//             <option>Tools</option>
//             <option>Listing Generator</option>
//             <option>Listing Optimization</option>
//             <option>Monitoring</option>
//             <option>Analysis</option>
//           </select>

//           <li className="transition-all duration-300 hover:text-[red] hover:scale-105">
//             Blogs
//           </li>
//           <li className="transition-all duration-300 hover:text-[red] hover:scale-105">
//             Our Research
//           </li>
//           <li className="transition-all duration-300 hover:text-[red] hover:scale-105">
//             About Us
//           </li>
//           <li className="transition-all duration-300 hover:text-[red] hover:scale-105">
//             Prices
//           </li>
//         </ul>

//       </div>
//       <div className="flex flex-col gap-[1rem] pr-[0.5rem] items-center sm:flex-row sm:items-center md:flex-row md:items-center xl:flex-row xl:items-center 2xl:flex-row 2xl:items-center">
//         <div>
//           <input
//             type="text"
//             placeholder="Search"
//             className="bg-[#ededed] px-3 py-2 rounded-md outline-none sm:flex flex-col"
//           />
//         </div>

//         <div>
//           <button className="text-[white] hover:bg-[#1f5ecc] hover:scale-105 transition-all duration-300  sm:block md:block xl:block 2xl:block bg-[#ac1218] p-[0.7rem] pl-[1rem] pr-[1rem] rounded-[0.7rem]">
//             Free Demo
//           </button>
//         </div>

//         <div>
//           <select className="w-[5rem] bg-[#ededed] px-2 py-1 rounded">
//             <option>🇩🇰 DE</option>
//           </select>
//         </div>
//       </div>
//     </header>
//   );
// }
// export default Navbar;

{
  /*       
      <div className="flex flex-col gap-[1rem] pr-[0.5rem] items-center sm:flex-row sm:items-center md:flex-row md:items-center xl:flex-row xl:items-center 2xl:flex-row 2xl:items-center">
        <div>
          <input
            type="text"
            placeholder="Search"
            className="bg-[#ededed] px-3 py-2 rounded-md outline-none sm:flex flex-col"
          />
        </div>

        <div>
          <button className="text-[white] hover:bg-[#1f5ecc] hover:scale-105 transition-all duration-300  sm:block md:block xl:block 2xl:block bg-[#ac1218] p-[0.7rem] pl-[1rem] pr-[1rem] rounded-[0.7rem]">
            Free Demo
          </button>
        </div>

        <div>
          <select className="w-[5rem] bg-[#ededed] px-2 py-1 rounded">
            <option>🇩🇰 DE</option>
          </select>
        </div>
      </div> */
}

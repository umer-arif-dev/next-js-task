// import Image from "next/image";
// import teamwork from "../public/teamwork.png";

// function pic() {
//   return (
//     <>
//       {/* <div className="lg:flex lg:flex-row  lg:gap-[2rem] lg:ml-[2rem] md:flex-col md:justify-center"> */}
//       <div
//         className="
//   md:flex md:flex-col md:justify-center md:gap-[2rem] md:ml-[2rem]
//   lg:flex lg:flex-row lg:justify-start lg:gap-[2rem] lg:ml-[2rem]
//   xl:flex xl:flex-row xl:justify-start xl:gap-[2rem] xl:ml-[2rem]
//   2xl:flex 2xl:flex-row 2xl:justify-start 2xl:gap-[2rem] 2xl:ml-[2rem]
// "
//       >
//         <div className="flex flex-col w-[50vw]  gap-[1.5rem]">
//           <h1 className="font-poppins text-[27px] font-bold capitalize leading-[46px] text-black">
//             Personal support and offers innovative solutions for digital
//             challenges
//           </h1>

//           <h6 className="font-poppins text-[16px] font-normal leading-[22px] text-[#979797]">
//             We are a passionate, owner-managed IT company that is characterized
//             by personal support and offers innovative solutions for digital
//             challenges. With over three decades of experience in supporting a
//             wide range of customers, we offer in-depth expertise and share
//             practical first-hand insider tips.
//           </h6>

//           <button className=" w-[10rem] bg-[#AC1218] text-white font-poppins text-[18px] font-medium capitalize leading-[25px] rounded-[0.4rem] px-4 py-3">
//             Free Demo
//           </button>
//         </div>

//         <div>
//           <Image
//             src={teamwork}
//             alt="wheel"
//             className="border-0 rounded-none shadow-none h-[20rem] w-[48rem] md:flex md:justify-center "
//           />
//         </div>
//       </div>
//     </>
//   );
// }

// export default pic;

// import Image from "next/image";
// import teamwork from "../public/teamwork.png";

// function Pic() {
//   return (
//     <div className="flex flex-col md:flex-row flex-wrap gap-[2rem] mx-[2rem] md:mx-[5rem]">
//       {/* Text Section */}
//       <div className="flex flex-col w-full md:w-1/2 gap-[1.5rem]">
//         <h1 className="font-poppins text-[27px] font-bold capitalize leading-[46px] text-black">
//           Personal support and offers innovative solutions for digital
//           challenges
//         </h1>

//         <h6 className="font-poppins text-[16px] font-normal leading-[22px] text-[#979797]">
//           We are a passionate, owner-managed IT company that is characterized by
//           personal support and offers innovative solutions for digital
//           challenges. With over three decades of experience in supporting a wide
//           range of customers, we offer in-depth expertise and share practical
//           first-hand insider tips.
//         </h6>

//         <button className="w-full sm:w-[10rem] bg-[#AC1218] text-white font-poppins text-[18px] font-medium capitalize leading-[25px] rounded-[0.4rem] px-4 py-3">
//           Free Demo
//         </button>
//       </div>

//       {/* Image Section */}
//       <div className="flex justify-center w-full md:w-1/2">
//         <Image
//           src={teamwork}
//           alt="wheel"
//           className="border-0 rounded-none shadow-none h-auto max-w-full"
//         />
//       </div>
//     </div>
//   );
// }

// export default Pic;

// import Image from "next/image";
// import teamwork from "../public/teamwork.png";

// function pic() {
//   return (
//     <>
//       <div className="flex flex-row flex-wrap gap-[2rem] ml-[2rem]">
//         <div className="flex flex-col w-full md:w-1/2 gap-[1.5rem]">
//           <h1 className="font-poppins text-[27px] font-bold capitalize leading-[46px] text-black">
//             Personal support and offers innovative solutions for digital
//             challenges
//           </h1>

//           <h6 className="font-poppins text-[16px] font-normal leading-[22px] text-[#979797]">
//             We are a passionate, owner-managed IT company that is characterized
//             by personal support and offers innovative solutions for digital
//             challenges. With over three decades of experience in supporting a
//             wide range of customers, we offer in-depth expertise and share
//             practical first-hand insider tips.
//           </h6>

//           <button className="w-full sm:w-[10rem] bg-[#AC1218] text-white font-poppins text-[18px] font-medium capitalize leading-[25px] rounded-[0.4rem] px-4 py-3">
//             Free Demo
//           </button>
//         </div>
//         {/* Image Section */}
//         <div>

//           <Image
//            src={teamwork}
//            alt="wheel"
//           className="border-0 rounded-none shadow-none h-[20rem] w-[48rem]"
//         />
//        </div>
//       </div>
//     </>
//   );
// }

// export default pic;

import Image from "next/image";
import teamwork from "../public/teamwork.png";

function Pic() {
  return (
    <div className=" mt-[6rem] gap-[2rem] flex flex-col md:flex-col md:items-center md:gap-[2rem] lg:flex-row lg:items-start lg:gap-[2rem] mx-[2rem] md:mx-[2rem] lg:mx-[5rem] xl:mx-[8rem] 2xl:mx-[10rem]">
      <div className="flex flex-col w-full md:w-full lg:w-1/2 gap-[1.5rem]">
        <h1 className="font-poppins text-[27px] font-bold capitalize leading-[46px] text-black">
          Personal support and offers innovative solutions for digital
          challenges
        </h1>

        <h6 className="font-poppins text-[16px] font-normal leading-[22px] text-[#979797]">
          We are a passionate, owner-managed IT company that is characterized by
          personal support and offers innovative solutions for digital
          challenges. With over three decades of experience in supporting a wide
          range of customers, we offer in-depth expertise and share practical
          first-hand insider tips.
        </h6>

        <button className="w-full sm:w-[10rem] bg-[#AC1218] text-white font-poppins text-[18px] font-medium capitalize leading-[25px] rounded-[0.4rem] px-4 py-3">
          Free Demo
        </button>
      </div>

      <div className="flex justify-center w-full md:w-full lg:w-1/2">
        <Image
          src={teamwork}
          alt="wheel"
          className="border-0 rounded-none shadow-none h-[20rem] w-[48rem]"
        />
      </div>
    </div>
  );
}

export default Pic;

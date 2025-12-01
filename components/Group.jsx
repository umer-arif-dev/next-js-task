// import Image from "next/image";
// import group1 from "../public/group2.png";

// import group2 from "../public/group2.png";
// import group3 from "../public/group3.png";
// import group4 from "../public/group4.png";
// import group5 from "../public/group5.png";
// import group6 from "../public/group6.png";

// function Group() {
//   return (
//     <>
//       <div className="flex justify-center gap-[4rem]">

//         <Image
//           src={group1}
//           alt="wheel"
//           className=" border-none rounded-none shadow-none h-auto max-w-full"
//         />

//         <Image
//           src={group2}
//           alt="wheel"
//           className=" border-none rounded-none shadow-none h-auto max-w-full"
//         />

//         <Image
//           src={group3}
//           alt="wheel"
//           className=" border-none rounded-none shadow-none h-auto max-w-full"
//         />

//         <Image
//           src={group4}
//           alt="wheel"
//           className=" border-none rounded-none shadow-none h-auto max-w-full"
//         />

//         <Image
//           src={group5}
//           alt="wheel"
//           className="border-none rounded-none shadow-none h-auto max-w-full"
//         />

//         <Image
//           src={group6}
//           alt="wheel"
//           className="border-none rounded-none shadow-none h-auto max-w-full"
//         />
//       </div>
//     </>
//   );
// }

// export default Group;

import Image from "next/image";
import group1 from "../public/group2.png";
import group2 from "../public/group2.png";
import group3 from "../public/group3.png";
import group4 from "../public/group4.png";
import group5 from "../public/group5.png";
import group6 from "../public/group6.png";

function Group() {
  return (
    <div className="overflow-hidden w-full">
      <div className="flex gap-8 animate-slide justify-center gap-[5rem] mt-[9rem]">
        <Image src={group1} alt="wheel" className="h-auto " />
        <Image src={group2} alt="wheel" className="h-auto " />
        <Image src={group3} alt="wheel" className="h-auto " />
        <Image src={group4} alt="wheel" className="h-auto " />
        <Image src={group5} alt="wheel" className="h-auto " />
        <Image src={group6} alt="wheel" className="h-auto " />

        <Image src={group1} alt="wheel" className="h-auto " />
        <Image src={group2} alt="wheel" className="h-auto " />
        <Image src={group3} alt="wheel" className="h-auto " />
        <Image src={group4} alt="wheel" className="h-auto " />
        <Image src={group5} alt="wheel" className="h-auto " />
        <Image src={group6} alt="wheel" className="h-auto " />
      </div>
    </div>
  );
}

export default Group;

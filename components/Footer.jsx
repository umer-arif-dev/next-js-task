import Image from "next/image";
import describe from "../public/describe.png";

function footer() {
  return (
    <>
      <footer className=" bg-[#f8f8f8] mt-[4rem] p-[3rem]">
      
        <div
          className="flex-wrap 
          flex flex-col justify-center items-center gap-[3rem]
          sm:flex sm:flex-col sm:justify-center sm:items-center sm:gap-[3rem]
                  md:flex md:flex-col md:justify-center md:items-center md:gap-[3rem] 
                  lg:flex lg:flex-row lg:justify-around lg:items-start 
                  xl:flex xl:justify-around xl:items-start xl:flex-row
                  2xl:flex 2xl:justify-around 2xl:items-start 2xl:flex-row"
        >
          <div className="flex flex-col w-[14rem]">
            <Image src={describe} alt="wheel" className="w-[12rem] " />

            <h1 class="font-poppins text-[1rem] font-normal leading-[1.5625rem] text-[#979797] mt-[1.2rem]">
              Softwaresupport Raab GmbH Schiessackerstraße 24 91083 Baiersdor
            </h1>
          </div>

          <div  className="flex flex-wrap gap-[1rem] font-medium text-[1.2rem] list-none justify-center ">
 
            <li>Imprint</li>
            <li>Data Protection</li>
            <li>cookie POlicy (EU)</li>
            <li></li>
          </div>

          <div className="flex flex-col w-[12rem] ">
            <h6 className="font-bold">Stay Connected</h6>
            <h6 className="font-poppins text-[1rem] font-normal leading-[1.5625rem] text-[#979797] mt-[1.2rem]">
              Mo-FR: 10:00-18:00 +49 (9133) 89 19 0-30 support@descripio.com
            </h6>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400 pb-[3rem] ">
          <p>
            © Copyright – Softwaresupport Raab GmH 2024. All rights reserved.{" "}
          </p>
        </div>
      </footer>
    </>
  );
}
export default footer;

import Image from "next/image";
import arrow from "../public/arrow.png";
import clock from "../public/clock.png";
import bag from "../public/bag.png";
function Amazon() {
  return (
    <>
      <div className="flex flex-col lg:flex-row p-[2rem] justify-around gap-[2rem] mt-[2rem]">
        <div className="w-full lg:w-[25vw]">
          <h1 className="font-poppins text-[30px] font-bold capitalize leading-[40px] text-black">
            Your Benefits with Descripio for Amazon SEO
          </h1>
          <p className="font-poppins text-[18px] font-medium leading-[30px] text-[#979797] mt-[1rem]">
            Our tool finds hidden potential and helps you create semantically
            relevant texts that Amazon’s A9 algorithm will love.
          </p>
        </div>

        <div className="w-full lg:w-[65vw] flex flex-wrap gap-[2rem] justify-center lg:justify-start">
          <div className="shadow-xl w-[23rem] p-[2rem] rounded-xl">
            <div className="flex gap-[1rem]">
              <Image src={arrow} alt="wheel" className="w-[3rem]" />
              <p className="font-poppins text-[16px] font-semibold leading-[25px] text-black">
                Sales Increase by Up to 30%
              </p>
            </div>

            <p className="font-poppins text-[14px] font-normal leading-[22px] text-[#979797] mt-[1rem]">
              Current and appealing product descriptions boost rankings and
              higher conversion rates.
            </p>
          </div>

          <div className="shadow-xl w-[23rem] p-[2rem] rounded-xl">
            <div className="flex gap-[1rem]">
              <Image src={arrow} alt="wheel" className="w-[3rem]" />
              <p className="font-poppins text-[16px] font-semibold leading-[25px] text-black">
                Sales Increase by Up to 30%
              </p>
            </div>

            <p className="font-poppins text-[14px] font-normal leading-[22px] text-[#979797] mt-[1rem]">
              Current and appealing product descriptions boost rankings and
              higher conversion rates.
            </p>
          </div>

          <div className="shadow-xl w-[23rem] p-[2rem] rounded-xl">
            <div className="flex gap-[1rem]">
              <Image src={bag} alt="wheel" className="w-[3rem]" />
              <p className="font-poppins text-[16px] font-semibold leading-[25px] text-black">
                Sales Increase by Up to 30%
              </p>
            </div>

            <p className="font-poppins text-[14px] font-normal leading-[22px] text-[#979797] mt-[1rem]">
              Current and appealing product descriptions boost rankings and
              higher conversion rates.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Amazon;

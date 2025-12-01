import Image from "next/image";
import mod from "../public/mod.png";

function Card() {
  return (
    <>
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 px-4 md:px-8 lg:px-16 py-8 mt-[6rem]">
        <div className="flex justify-center lg:justify-start">
          <Image
            src={mod}
            alt="wheel"
            className="w-full max-w-[25rem] md:max-w-[35rem] lg:max-w-[55rem] object-contain shadow-2xl"
          />
        </div>

        <div className="flex flex-col gap-4 justify-center items-center lg:items-start text-center lg:text-left">
          <h2 className="font-poppins text-[22px] md:text-[26px] lg:text-[28px] font-bold capitalize leading-[36px] md:leading-[40px] text-black">
            The problem Of Outdated And Inadequately Adapted Product
            Descriptions
          </h2>

          <h4 className="font-poppins text-[16px] md:text-[18px] lg:text-[20px] font-semibold leading-[22px] md:leading-[24px] text-[#AC1218]">
            Once created, rarely updated
          </h4>

          <p className="font-poppins text-[14px] md:text-[15px] lg:text-[16px] font-normal leading-[22px] md:leading-[24px] text-[#979797]">
            Most product descriptions are only created for the product launch
            and are not updated afterwards.
          </p>

          <h4 className="font-poppins text-[1rem] md:text-[18px] lg:text-[20px] font-semibold leading-[22px] md:leading-[24px] text-[#AC1218]">
            Customer needs change
          </h4>

          <p className="font-poppins text-[1rem] md:text-[15px] lg:text-[16px] font-normal leading-[22px] md:leading-[24px] text-[#979797]">
            While customer preferences and expectations are changing all the
            time, listings remain the same.
          </p>

          <h4 className="font-poppins text-[16px] md:text-[18px] lg:text-[20px] font-semibold leading-[22px] md:leading-[24px] text-[#AC1218]">
            Amazon SEO is evolving
          </h4>

          <p className="font-poppins text-[14px] md:text-[15px] lg:text-[16px] font-normal leading-[22px] md:leading-[24px] text-[#979797]">
            While customer preferences and expectations are changing all the
            time, listings remain the same.
          </p>
        </div>
      </div>
    </>
  );
}

export default Card;

"USE CLIENT";
import { GiFlatStar } from "react-icons/gi";
function Start() {
  return (
    <>
      <div className="flex flex-col items-center justify-center px-4 md:px-8 lg:px-16 mt-[6rem]">
        {/* Top boxes */}
        <div className="flex flex-wrap justify-center gap-4 w-full">
          <div className="w-full sm:w-[22rem] md:w-[28rem] lg:w-[30rem] bg-[#FFFFFF] border-none rounded-full shadow-2xl p-4 sm:p-5 md:p-6 flex items-center justify-center gap-4">
            <GiFlatStar className="text-black text-2xl sm:text-3xl" />
            <h2 className="font-poppins text-[16px] sm:text-[18px] md:text-[20px] font-semibold capitalize leading-[24px] sm:leading-[28px] md:leading-[30px] text-[#AC1218]">
              optimize Amazon SEO
            </h2>
          </div>

          <div className="w-full sm:w-[22rem] md:w-[28rem] lg:w-[30rem] bg-[#FFFFFF] border-none rounded-full shadow-2xl p-4 sm:p-5 md:p-6 flex items-center justify-center gap-4">
            <GiFlatStar className="text-black text-2xl sm:text-3xl" />
            <h2 className="font-poppins text-[16px] sm:text-[18px] md:text-[20px] font-semibold capitalize leading-[24px] sm:leading-[28px] md:leading-[30px] text-[#AC1218]">
              Optimize Conversion Rate​
            </h2>
          </div>
        </div>

        <h1 className="w-full max-w-[65rem] text-center font-poppins text-[28px] sm:text-[36px] md:text-[48px] lg:text-[52px] font-bold capitalize leading-[36px] sm:leading-[48px] md:leading-[65px] lg:leading-[75px] text-[#111827] mt-8 px-2">
          Amazon SEO Optimization – Boost Sales & Rank Higher on Amazon Seller
          Central with Descripio
        </h1>

        <h2 className="text-center text-[20px] sm:text-[22px] md:text-[25px] font-poppins font-semibold leading-[28px] sm:leading-[32px] md:leading-[35px] text-black mt-8 mb-6">
          Find hidden keyword opportunities in your Amazon listings
        </h2>

        {/* Paragraph */}
        <p className="w-full max-w-[48rem] text-center font-poppins text-[16px] sm:text-[18px] md:text-[20px] font-medium leading-[24px] sm:leading-[28px] md:leading-[30px] text-[#979797] px-2">
          Descripio’s free AI-powered tool finds hidden potential, competitor
          gaps and helps you optimize your Amazon listing with the right
          keywords to improve Amazon SEO and search results.
        </p>
      </div>
    </>
  );
}

export default Start;

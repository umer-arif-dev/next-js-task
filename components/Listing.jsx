import Image from "next/image";
import listing from "../public/listing.png";
import com from "../public/com.png";
import mon from "../public/mon.png";
import product from "../public/product.png";
function page() {
  return (
    <>
      <div className="w-full bg-[#f8eaea] py-16 px-4 md:px-10 lg:px-20 mt-[6rem]">
        <h1 className="text-center text-[28px] md:text-[36px] font-bold mb-8">
          Descripio Top AI-Powered Features
        </h1>

        <div className="flex flex-col gap-10">
          <div className="flex flex-col lg:flex-row gap-10">
            <div className="w-full bg-white shadow-xl rounded-xl p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-[#f8dada] rounded-md flex justify-center items-center">
                  <Image src={listing} alt="wheel" className="w-[12rem] " />
                </div>
                <h2 className="text-[18px] md:text-[20px] font-semibold">
                  SEO Listing Optimization
                </h2>
              </div>

              <p className="font-semibold">
                Is your product listing not competitive?
              </p>

              <p className="text-gray-600 mt-2">
                With new SEO requirements and changing market trends, it’s
                getting harder to keep product listings up-to-date and
                customer-oriented on the marketplace.
              </p>

              <button className="mt-6 px-6 py-3 bg-[#b31317] text-white rounded-md hover:bg-[#8f0f13] transition">
                Learn More
              </button>
            </div>

            <div className="w-full bg-white shadow-xl rounded-xl p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-[#f8dada] rounded-md flex justify-center items-center">
                  <Image src={com} alt="wheel" className="w-[12rem] " />
                </div>
                <h2 className="text-[18px] md:text-[20px] font-semibold">
                  Competitor Analysis
                </h2>
              </div>

              <p className="font-semibold">
                Would you like to know your competitors' strategies?
              </p>

              <p className="text-gray-600 mt-2">
                Descripio’s competitor analysis helps you track Amazon business
                accounts and stay ahead.
              </p>

              <button className="mt-6 px-6 py-3 bg-[#b31317] text-white rounded-md hover:bg-[#8f0f13] transition">
                Learn More
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-10">
            <div className="w-full bg-white shadow-xl rounded-xl p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-[#f8dada] rounded-md flex justify-center items-center">
                  <Image src={mon} alt="wheel" className="w-[12rem] " />
                </div>
                <h2 className="text-[18px] md:text-[20px] font-semibold">
                  Listing Monitoring
                </h2>
              </div>

              <p className="font-semibold">
                Is your product listing not competitive?
              </p>

              <p className="text-gray-600 mt-2">
                Descripio makes it easier to keep listings fresh and
                SEO-optimized for Amazon.
              </p>

              <button className="mt-6 px-6 py-3 bg-[#b31317] text-white rounded-md hover:bg-[#8f0f13] transition">
                Learn More
              </button>
            </div>

            <div className="w-full bg-white shadow-xl rounded-xl p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-[#f8dada] rounded-md flex justify-center items-center">
                  <Image src={product} alt="wheel" className="w-[12rem] " />
                </div>
                <h2 className="text-[18px] md:text-[20px] font-semibold">
                  Product Research
                </h2>
              </div>

              <p className="font-semibold">
                You want to find your next product to sell on Amazon?
              </p>

              <p className="text-gray-600 mt-2">
                Manually screening hundreds of products is a lot of effort. We
                developed a solution for this.
              </p>

              <button className="mt-6 px-6 py-3 bg-[#b31317] text-white rounded-md hover:bg-[#8f0f13] transition">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default page;

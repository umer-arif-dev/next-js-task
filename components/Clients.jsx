import Image from "next/image";
import client from "../public/client.png";
function clients() {
  return (
    <>
      <div className="w-full bg-white py-16 px-4 md:px-10 lg:px-20 mt-[4rem]">
        <h1 className="text-[32px] md:text-[40px] font-bold mb-10">
          What Our Clients Are “Saying”
        </h1>

        <div className="flex flex-col lg:flex-row gap-10">
          <div className="w-full bg-white shadow-lg p-8 rounded-xl relative">
            <div className="text-4xl text-gray-500">“</div>
            <p className="text-gray-700 mt-4 leading-7">
              As a solo entrepreneur, Descripio is a real game changer for me.
              With the information Descripio provides about competitors, for
              example, I save a lot of time when setting up new products for the
              first time.
            </p>

            <div className="flex items-center gap-4 mt-6">
              <Image src={client} alt="wheel" className="w-[12rem] " />
              <div>
                <h3 className="font-semibold text-black">Toni</h3>
                <p className="text-gray-500 text-sm">The Twibbling Company</p>
              </div>
            </div>

            <div className="text-4xl text-gray-500 absolute bottom-4 right-6">
              ”
            </div>
          </div>

          <div className="w-full bg-white shadow-lg p-8 rounded-xl relative">
            <div className="text-4xl text-gray-500">“</div>

            <p className="text-gray-700 mt-4 leading-7">
              The team at Descripio has completely transformed the way we
              optimize Amazon listings. We have seen significant growth in our
              sales!
            </p>

            <div className="flex items-center gap-4 mt-6">
              <div className="w-12 h-12 bg-green-500 text-white flex items-center justify-center rounded-full text-lg font-bold">
                E
              </div>
              <div>
                <h3 className="font-semibold text-black">Emily</h3>
                <p className="text-gray-500 text-sm">Online Händler</p>
              </div>
            </div>

            <div className="text-4xl text-gray-500 absolute bottom-4 right-6">
              ”
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default clients;

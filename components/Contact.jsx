function Contact() {
  return (
    <>
      <div className="w-full py-16 px-4 md:px-10 lg:px-20 bg-white mt-[6rem]">
        <h1 className="text-[30px] md:text-[36px] font-bold mb-8">
          Contact Us
        </h1>

        <div className="flex flex-col lg:flex-row gap-10 w-full">
          <div className="w-full lg:w-1/2">
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                placeholder="Name"
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-gray-700 focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-gray-700 focus:outline-none"
              />
            </div>

            <textarea
              rows="6"
              placeholder="Message"
              className="w-full border border-gray-300 rounded-md px-4 py-3 text-gray-700 mt-4 focus:outline-none"
            ></textarea>

            <button className="w-full bg-[#b31317] text-white py-3 rounded-md mt-4 font-semibold hover:bg-[#981014] transition">
              Send
            </button>
          </div>

          <div className="w-full lg:w-1/2 bg-white shadow-xl rounded-xl p-8 md:p-10">
            <h2 className="font-semibold text-[20px] md:text-[22px] text-gray-800">
              Our Solutions Are Practical And Innovative. We Are Uncomplicated.
            </h2>

            <hr className="my-4" />

            <div className="mb-6">
              <h3 className="font-semibold text-gray-700">Phone Number</h3>
              <div className="flex items-center gap-3 mt-2 text-gray-700">
                <span className="text-red-600 text-xl">📞</span>
                <p>+49 (9133) 89 19 0–30</p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-gray-700">Email Address</h3>
              <div className="flex items-center gap-3 mt-2 text-gray-700">
                <span className="text-red-600 text-xl">✉️</span>
                <p>support@descripio.com</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-700">Address</h3>
              <div className="flex items-start gap-3 mt-2 text-gray-700">
                <span className="text-red-600 text-xl">📍</span>
                <p>
                  Softwaresupport Raab GmbH <br />
                  Schiessackerstraße 24 <br />
                  91083 Baiersdorf
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;

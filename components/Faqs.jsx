// function Faqs() {
//   return (
//     <>
//       <div>
//         <div>
//           <h1 className="text-center font-bold text-2xl mb-[2rem] ">FAQS</h1>
//         </div>

//         <div className="flex flex-col justify-center gap-[2rem] mx-auto w-full max-w-7xl ">
//           <select className="  bg-[#ffffff] p-[1rem] rounded-lg shadow-lg border border-gray-200">
//             <option>How Does Descripio’s Keyword Research Tool Work?</option>
//             <option>
//               Descripio's Keyword Research Tool works by analyzing vast amounts
//               of data from various sources to identify relevant keywords for
//               your listings. It uses advanced algorithms to suggest keywords
//               that can improve your product visibility and ranking on e-commerce
//               platforms.
//             </option>
//           </select>

//           <select className="  bg-[#ffffff] p-[1rem] rounded-lg shadow-lg border border-gray-200">
//             <option>
//               How Does Descripio Compare to Helium 10 or Jungle Scout?
//             </option>
//             <option>
//               Descripio's Keyword Research Tool works by analyzing vast amounts
//               of data from various sources to identify relevant keywords for
//               your listings. It uses advanced algorithms to suggest keywords
//               that can improve your product visibility and ranking on e-commerce
//               platforms.
//             </option>
//           </select>

//           <select className="  bg-[#ffffff] p-[1rem] rounded-lg shadow-lg border border-gray-200">
//             <option>
//               Is My Amazon Seller Account Data Secure with Descripio?
//             </option>
//             <option>
//               Descripio's Keyword Research Tool works by analyzing vast amounts
//               of data from various sources to identify relevant keywords for
//               your listings. It uses advanced algorithms to suggest keywords
//               that can improve your product visibility and ranking on e-commerce
//               platforms.
//             </option>
//           </select>

//           <select className="  bg-[#ffffff] p-[1rem] rounded-lg shadow-lg border border-gray-200">
//             <option>How Often is Your Data Updated?</option>
//             <option>
//               Descripio's Keyword Research Tool works by analyzing vast amounts
//               of data from various sources to identify relevant keywords for
//               your listings. It uses advanced algorithms to suggest keywords
//               that can improve your product visibility and ranking on e-commerce
//               platforms.
//             </option>
//           </select>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Faqs;

// function Faqs() {
//   return (
//     <>
//       <div>
//         <div>
//           <h1 className="text-center font-bold text-2xl mb-[2rem]">FAQS</h1>
//         </div>

//         <div className="flex flex-col justify-center gap-[2rem] mx-auto w-full max-w-7xl">
//           <select className="bg-[#ffffff] p-[1rem] rounded-lg shadow-lg border border-gray-200 mx-[2rem]">
//             <option>How Does Descripio’s Keyword Research Tool Work?</option>
//             <option>
//               Descripio's Keyword Research Tool works by analyzing vast amounts
//               of data from various sources to identify relevant keywords for
//               your listings. It uses advanced algorithms to suggest keywords
//               that can improve your product visibility and ranking on e-commerce
//               platforms.
//             </option>
//           </select>

//           <select className="bg-[#ffffff] p-[1rem] rounded-lg shadow-lg border border-gray-200 mx-[2rem]">
//             <option>
//               How Does Descripio Compare to Helium 10 or Jungle Scout?
//             </option>
//             <option>
//               Descripio's Keyword Research Tool works by analyzing vast amounts
//               of data from various sources to identify relevant keywords for
//               your listings. It uses advanced algorithms to suggest keywords
//               that can improve your product visibility and ranking on e-commerce
//               platforms.
//             </option>
//           </select>

//           <select className="bg-[#ffffff] p-[1rem] rounded-lg shadow-lg border border-gray-200 mx-[2rem]">
//             <option>
//               Is My Amazon Seller Account Data Secure with Descripio?
//             </option>
//             <option>
//               Descripio's Keyword Research Tool works by analyzing vast amounts
//               of data from various sources to identify relevant keywords for
//               your listings. It uses advanced algorithms to suggest keywords
//               that can improve your product visibility and ranking on e-commerce
//               platforms.
//             </option>
//           </select>

//           <select className="bg-[#ffffff] p-[1rem] rounded-lg shadow-lg border border-gray-200 mx-[2rem]">
//             <option>How Often is Your Data Updated?</option>
//             <option>
//               Descripio's Keyword Research Tool works by analyzing vast amounts
//               of data from various sources to identify relevant keywords for
//               your listings. It uses advanced algorithms to suggest keywords
//               that can improve your product visibility and ranking on e-commerce
//               platforms.
//             </option>
//           </select>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Faqs;

import { useState } from "react";

export default function Faqs() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How Does Descripio’s Keyword Research Tool Work?",
      answer: `Descripio’s tool analyzes millions of Amazon reviews, identifying high-volume, low-competition keywords to enhance your product listings on Amazon. It provides detailed metrics, including search volume, keyword difficulty and long-tail suggestions, to optimize your listings for maximum visibility on Amazon.

Also, features like visual search and analysis of product pictures and A+ content pictures help sellers to discover new products, expand their market reach. Sellers can also access real-time, product-level inventory and pricing details through the Amazon Seller App, so they stay informed and competitive.

Effective product listing pages lead to conversions, increased user engagement and reduced friction to checkout, so they are part of a successful e-commerce strategy. The app allows sellers to drill down into product-level sales data, track store traffic, sales and conversion trends over time, monitor their account health to take actions on issues, and respond to customer messages using templates.

Sellers can manage their ads and make budget adjustments directly through the app. App helps sellers to manage returns and issue refunds, simplifying post-sale process and customer experience.`,
    },
    {
      question: "How Does Descripio Compare to Helium 10 or Jungle Scout?",
      answer: `Descripio stands out with its unified platform and AI-powered insights. Unlike tools like Helium 10 or Jungle Scout, our solution uses advanced semantic optimization and real-time market adaptation to fine-tune your listings, giving you a competitive edge.`,
    },
    {
      question: "Is My Amazon Seller Account Data Secure with Descripio?",
      answer: `Yes, security is our priority. Descripio uses bank-grade encryption and complies with Amazon’s API policies, so your seller credentials and sensitive data are fully protected.`,
    },
    {
      question: "How Often is Your Data Updated?",
      answer: `Yes! We will be integrating with Shopify and other e-commerce tools soon to make it even easier to sync your data and workflow.`,
    },
  ];

  return (
    <div className="flex flex-col items-center gap-[2rem] mx-auto w-full max-w-7xl my-10">
      <h1 className="text-center font-bold text-2xl mb-[2rem]">FAQS</h1>

      {faqs.map((faq, index) => (
        <div key={index} className="w-full px-[2rem]">
          {/* Show paragraph if this is open */}
          {openIndex === index && (
            <div className="bg-gray-100 p-4 rounded-lg shadow-lg text-gray-700 mb-2 whitespace-pre-line">
              <h2 className="font-bold mb-2">{faq.question}</h2>
              <p>{faq.answer}</p>
            </div>
          )}

          <select
            className="bg-[#ffffff] p-[1rem] rounded-lg shadow-lg border border-gray-200 w-full"
            onFocus={() => setOpenIndex(index)}
            onBlur={() => setOpenIndex(null)}
            value={faq.question}
            onChange={() => {}}
          >
            <option>{faq.question}</option>
          </select>
        </div>
      ))}
    </div>
  );
}

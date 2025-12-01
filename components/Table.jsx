function Table() {
  return (
    <>
      <div className="w-full flex justify-center px-[2rem]  md:px-[8rem] lg:px-[8rem] py-[5rem] ">
        <div className="w-full sm:max-w-8xl md:max-w-8xl bg-white shadow-xl rounded-xl p-10 ">
          <h1 className="text-[26px] md:text-[30px] font-bold text-gray-900">
            Free Amazon Listing Check Started in {"<"} 30 Sec.
          </h1>
          <p className="text-gray-600 mt-2 text-[15px]">
            Discover hidden SEO opportunities before your competitors do.
          </p>

          <div className="mt-6 flex flex-col md:flex-row gap-6 w-full">
            <input
              type="text"
              placeholder="https://www.amazon.com/dp/YOUR-ASIN"
              className="border border-gray-300 rounded-lg px-4 py-3 w-full"
            />
            <button className="bg-[#ac1218] text-white px-9 py-3 rounded-lg hover:bg-red-700 transition  whitespace-nowrap">
              Analyze Listing – Free
            </button>
          </div>

          <p className="mt-3 text-sm text-gray-500">
            No account, no credit card. 100% free
          </p>

          <div className="mt-10 text-center text-gray-500">
            We’re reserving this space for your insights – in a few seconds
            you’ll see which topics your listing is missing
          </div>

          <div className="mt-8 overflow-x-auto hidden md:block">
            <div className="overflow-x-auto max-md:hidden">
              <table className="w-full border-collapse mt-6">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="p-3 border">SEO-relevant Topics</th>
                    <th className="p-3 border">Citation</th>
                    <th className="p-3 border">Product Pictures?</th>
                    <th className="p-3 border">Bullet Points?</th>
                    <th className="p-3 border">Product A+ Pictures?</th>
                    <th className="p-3 border">A+ Text?</th>
                  </tr>
                </thead>

                <tbody>
                  {[1, 2, 3, 4, 5].map((row) => (
                    <tr key={row} className="text-center">
                      <td className="p-3 border">---------</td>
                      <td className="p-3 border">
                        <div className="flex justify-center gap-2">
                          <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
                          <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
                        </div>
                      </td>
                      <td className="p-3 border">---</td>
                      <td className="p-3 border">---</td>
                      <td className="p-3 border">---</td>
                      <td className="p-3 border">---</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Table;

// "use client";

// export default function AmazonListingCheck() {
//   return (
//     <div className="w-full flex justify-center px-[2rem]  md:px-[8rem] lg:px-[8rem] py-[3rem] ">
//       <div className="w-full sm:max-w-8xl md:max-w-8xl bg-white shadow-xl rounded-xl p-10 ">
//         <h1 className="text-[26px] md:text-[30px] font-bold text-gray-900">
//           Free Amazon Listing Check Started in {"<"} 30 Sec.
//         </h1>
//         <p className="text-gray-600 mt-2 text-[15px]">
//           Discover hidden SEO opportunities before your competitors do.
//         </p>

//         <div className="mt-6 flex flex-col md:flex-row gap-6 w-full">
//           <input
//             type="text"
//             placeholder="https://www.amazon.com/dp/YOUR-ASIN"
//             className="border border-gray-300 rounded-lg px-4 py-3 w-full"
//           />
//           <button className="bg-[#ac1218] text-white px-9 py-3 rounded-lg hover:bg-red-700 transition  whitespace-nowrap">
//             Analyze Listing – Free
//           </button>
//         </div>

//         <p className="mt-3 text-sm text-gray-500">
//           No account, no credit card. 100% free
//         </p>

//         <div className="mt-10 text-center text-gray-500">
//           We’re reserving this space for your insights – in a few seconds you’ll
//           see which topics your listing is missing
//         </div>

//         <div className="mt-8 overflow-x-auto hidden md:block">
//           <div className="overflow-x-auto max-md:hidden">
//             <table className="w-full border-collapse mt-6">
//               <thead>
//                 <tr className="bg-gray-100">
//                   <th className="p-3 border">SEO-relevant Topics</th>
//                   <th className="p-3 border">Citation</th>
//                   <th className="p-3 border">Product Pictures?</th>
//                   <th className="p-3 border">Bullet Points?</th>
//                   <th className="p-3 border">Product A+ Pictures?</th>
//                   <th className="p-3 border">A+ Text?</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {[1, 2, 3, 4, 5].map((row) => (
//                   <tr key={row} className="text-center">
//                     <td className="p-3 border">---------</td>
//                     <td className="p-3 border">
//                       <div className="flex justify-center gap-2">
//                         <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
//                         <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
//                       </div>
//                     </td>
//                     <td className="p-3 border">---</td>
//                     <td className="p-3 border">---</td>
//                     <td className="p-3 border">---</td>
//                     <td className="p-3 border">---</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

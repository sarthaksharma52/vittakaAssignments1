// import React, { useState, useEffect } from "react";

// const App = () => {
//   const [countries, setCountries] = useState([]);
//   const [search, setSearch] = useState("");
//   const [selected, setSelected] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch(
//       "https://codejudge-question-artifacts-dev.s3.amazonaws.com/q-1709/data.json"
//     )
//       .then((res) => res.json())
//       .then((data) => {
//         setCountries(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Error fetching data", err);
//         setLoading(false);
//       });
//   }, []);

//   const filtered = countries.filter((c) =>
//     c.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="flex items-start justify-center min-h-screen bg-gray-100 p-6 font-sans">
//       <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg p-6 flex">
//         {/* left side */}
//         <div className="w-1/2 pr-4">
//           <input
//             type="text"
//             placeholder="Search..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="w-full p-2 mb-4 border border-gray-300 rounded"
//           />
//           {loading ? (
//             <p>Loading...</p>
//           ) : filtered.length === 0 ? (
//             <p>No country found!</p>
//           ) : (
//             <ul className="space-y-2">
//               {filtered.map((c) => (
//                 <li
//                   key={c.name}
//                   className={`flex items-center p-2 rounded cursor-pointer ${
//                     selected?.name === c.name
//                       ? "bg-blue-100 font-semibold"
//                       : "hover:bg-gray-100"
//                   }`}
//                   onClick={() => setSelected(c)}
//                 >
//                   <div className="w-8 h-8 bg-gray-300 rounded-full mr-2 flex items-center justify-center">
//                     {c.name[0]}
//                   </div>
//                   {c.name}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>

//         {/* right side */}
//         <div className="w-1/2 pl-4 border-l border-gray-200">
//           {selected ? (
//             <div>
//               <div className="flex items-center mb-4">
//                 <div className="w-16 h-16 bg-gray-300 rounded-full mr-4 flex items-center justify-center text-xl font-bold">
//                   {selected.name[0]}
//                 </div>
//                 <h2 className="text-xl font-bold">{selected.name}</h2>
//               </div>
//               <p>
//                 <strong>Capital:</strong> {selected.capital || "N/A"}
//               </p>
//               <p>
//                 <strong>Region:</strong> {selected.region || "N/A"}
//               </p>
//               <p>
//                 <strong>Population:</strong>{" "}
//                 {selected.population.toLocaleString()}
//               </p>
//             </div>
//           ) : (
//             <p className="text-gray-400">Select a country to see details</p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;



import React, { useState, useEffect } from "react";

const App = () => {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      "https://codejudge-question-artifacts-dev.s3.amazonaws.com/q-1709/data.json"
    )
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data", err);
        setLoading(false);
      });
  }, []);

  const filtered = countries.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className="flex items-start justify-center min-h-screen p-6 font-sans"
      style={{
        backgroundImage:
          "url('https://static.vecteezy.com/system/resources/previews/060/795/355/non_2x/light-blue-color-two-tone-pastel-soft-for-background-simple-blue-pastel-in-top-view-minimalism-flat-soft-color-for-banner-background-vector.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg p-6 flex backdrop-blur-sm bg-opacity-80">
        {/* left side */}
        <div className="w-1/2 pr-4">
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-2 mb-4 border border-gray-300 rounded"
          />
          {loading ? (
            <p>Loading...</p>
          ) : filtered.length === 0 ? (
            <p>No country found!</p>
          ) : (
            <ul className="space-y-2">
              {filtered.map((c) => (
                <li
                  key={c.name}
                  className={`flex items-center p-2 rounded cursor-pointer ${
                    selected?.name === c.name
                      ? "bg-blue-100 font-semibold"
                      : "hover:bg-gray-100"
                  }`}
                  onClick={() => setSelected(c)}
                >
                  <div className="w-8 h-8 bg-gray-300 rounded-full mr-2 flex items-center justify-center">
                    {c.name[0]}
                  </div>
                  {c.name}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* right side */}
        <div className="w-1/2 pl-4 border-l border-gray-200">
          {selected ? (
            <div>
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-gray-300 rounded-full mr-4 flex items-center justify-center text-xl font-bold">
                  {selected.name[0]}
                </div>
                <h2 className="text-xl font-bold">{selected.name}</h2>
              </div>
              <p>
                <strong>Capital:</strong> {selected.capital || "N/A"}
              </p>
              <p>
                <strong>Region:</strong> {selected.region || "N/A"}
              </p>
              <p>
                <strong>Population:</strong>{" "}
                {selected.population.toLocaleString()}
              </p>
            </div>
          ) : (
            <p className="text-gray-400">Select a country to see details</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;

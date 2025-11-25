// import React, { useEffect, useState } from "react";
// import "./Style.css";
// import Search from "./Search";

// const Api = () => {
//   const [allMove, setAllMove] = useState([]); // Displayed movies
//   const [allMoveSearch, setAllMoveSearch] = useState([]); // Original data
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const dataFetch = async () => {
//       try {
//         const response = await fetch(
//           "https://gist.githubusercontent.com/saniyusuf/406b843afdfb9c6a86e25753fe2761f4/raw/075b6aaba5ee43554ecd55006e5d080a8acf08fe/Film.JSON"
//         );

//         if (!response.ok) {
//           throw new Error("Network responding not ok!");
//         }
//         const data = await response.json();
//         setAllMove(data);
//         setAllMoveSearch(data);
//       } catch (error) {
//         setError(error.message);
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     dataFetch();
//   }, []);

//   // Search function
//   const receiveOnchange = (change) => {
//     const userData = change.toLowerCase();
//     if (!change) {
//       setAllMove(allMoveSearch); // Reset to full data
//       return;
//     }
//     const filteredMovies = allMoveSearch.filter((move) =>
//       move.Title.toLowerCase().startsWith(userData)
//     );
//     setAllMove(filteredMovies);
//   };
//   // Page loading/error
//   if (isLoading) return <p>Is loading...</p>;
//   if (error) return <p style={{ color: "red" }}>{error}</p>;

//   return (
//     <div>
//       <h1  style={{ textAlign: "center"}}>Movies</h1>
//       <Search sendOnchange={receiveOnchange} />

//       <div className="parentDiv">
//         {allMove.map((items, id) => {
//           const { Title, Year, Released, Language, Country, Poster } = items;
//           return (
//             <section key={id}>
//               <div className="imgDiv">
//                 <img
//                   src={
//                     Poster.startsWith("http://")
//                       ? Poster.replace("http://", "https://")
//                       : Poster
//                   }
//                   alt={Title}
//                 />
//               </div>
//               <div className="paragraphDiv">
//                 <h3>{Title}</h3>
//                 <p>Country: {Country}</p>
//                 <p>Language: {Language}</p>
//                 <p>{Released}</p>
//                 <p>{Year}</p>
//               </div>
//             </section>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default Api;

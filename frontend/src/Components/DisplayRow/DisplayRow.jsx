import React, { useEffect, useState } from "react";
import style from "./DisplayRow.module.css";

import SlideShow from "../SlideShow/SlideShow";
import Recommendations from "../Recommendations/Recommendations";

import MovieInstance  from "../../Utility/MovieInstance.js";
import  requests  from "../../Utility/requestUrl.js";

function DisplayRow() {
  const [movies, setMovies] = useState({
    trending: [],
    netflixOriginals: [],
    topRated: [],
    action: [],
    comedy: [],
    horror: [],
    romance: [],
    documentaries: [],
  });

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const [
        trendingRes,
        netflixOriginalsRes,
        topRatedRes,
        actionRes,
        comedyRes,
        horrorRes,
        romanceRes,
        documentariesRes,
      ] = await Promise.all([
        MovieInstance.get(requests.fetchTrending),
        MovieInstance.get(requests.fetchNetflixOriginals),
        MovieInstance.get(requests.fetchTopRatedMovies),
        MovieInstance.get(requests.fetchActionMovies),
        MovieInstance.get(requests.fetchComedyMovies),
        MovieInstance.get(requests.fetchHorrorMovies),
        MovieInstance.get(requests.fetchRomanceMovies),
        MovieInstance.get(requests.fetchDocumentaries),
      ]);

      setMovies({
        trending: trendingRes.data.results,
        netflixOriginals: netflixOriginalsRes.data.results,
        topRated: topRatedRes.data.results,
        action: actionRes.data.results,
        comedy: comedyRes.data.results,
        horror: horrorRes.data.results,
        romance: romanceRes.data.results,
        documentaries: documentariesRes.data.results,
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className={style.movieWrapper}>
      <Recommendations />

      <SlideShow title="Netflix Trending" movies={movies.trending} />

      <SlideShow title="Popular on Netflix" movies={movies.netflixOriginals} />

      <SlideShow title="Top Rated" movies={movies.topRated} />

      <SlideShow title="Action" movies={movies.action} />

      <SlideShow title="Comedy" movies={movies.comedy} />

      <SlideShow title="Horror" movies={movies.horror} />

      <SlideShow title="Romance" movies={movies.romance} />

      <SlideShow title="Documentaries" movies={movies.documentaries} />
    </div>
  );
}

export default DisplayRow;

// import React, { useEffect, useState } from 'react'
// import style from "./DisplayRow.module.css"
// import SlideShow from '../SlideShow/SlideShow'
// import{movies} from "../../Data/Data.js"
// import { MovieInstance } from "../../Utility/MovieInstance.js";
// import { requests } from "../../Utility/requestUrl.js";
// function DisplayRow() {

//   const [movies,setMovies]=useState({
//     trending:[],
//     netflixOriginals:[],
//     topRated:[],
//     action:[],
//     comedy:[],
//     horror:[],
//     romance:[],
//     documantaries:[]
//   })

//   useEffect(()=>{
//     fetchMovies()
//   },[])

//   const fetchMovies =async()=>{
//     try{
//       const [
//         trendingRes,
//         netflixOriginalsRes,
//         topRatedRes,
//         actionRes,
//         comedyRes,
//         horrorRes,
//         romanceRes,
//         documantariesRes,
//       ] = await Promise.all(
//         MovieInstance.get(requests.fetchTrending),
//         MovieInstance.get(requests.netflixOriginals),
//         MovieInstance.get(requests.topRated),
//         MovieInstance.get(requests.fetchAction),
//         MovieInstance.get(requests.fetchComedy),
//         MovieInstance.get(requests.fetchHorror),
//         MovieInstance.get(requests.fetchRomance),
//         MovieInstance.get(requests.fetchDocumantaries),
//       );

//       setMovies({
//         trending: trendingRes.data.results,
//         netflixOriginals: netflixRes.data.results, // Added .data.results
//         topRated: topRatedRes.data.results, // Added .data.results
//         action: actionRes.data.results, // Added .data.results
//         comedy: comedyRes.data.results, // Added .data.results
//         horror: horrorRes.data.results, // Added .data.results
//         romance: romanceRes.data.results, // Added .data.results
//         documentaries: docRes.data.results, // Added .data.results
//       });
//     }catch (error) {
//       console.log(erro);
//     }
//   }
//   return (
//     <div className={StyleSheet.movieWrapper}>
//       <SlideShow title="Netflix trending" movies={movies.trending} />
//       <SlideShow title="Popular on Netflix" movies={movies.netflixOriginals} />
//       <SlideShow title="Action" movies={movies.action} />
//       <SlideShow title="topRated" movies={movies.topRated} />
//     </div>
//   );
// }

// export default DisplayRow

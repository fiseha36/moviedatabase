







import React, { useState } from "react";
import styles from "./MovieCard.module.css";
import { FaCirclePlay } from "react-icons/fa6";
import { BsPlusCircle, BsHandThumbsUp, BsHandThumbsUpFill } from "react-icons/bs";
import { IoIosArrowDropdownCircle } from "react-icons/io";
import apiInstance from "../../Utility/apiInstance";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

function MovieCard({ movie }) {
  const genres = ["Adventure", "Action", "Thriller"];
  const [liked, setLiked] = useState(false);

  // Step 2: "like" button - tells the backend the user is interested in this movie
  const handleLike = async () => {
    if (!localStorage.getItem("token")) {
      console.log("User must be logged in to like a movie");
      return;
    }
    try {
      await apiInstance.post("/preferences/like", {
        movieId: movie?.id,
        movieTitle: movie?.title || movie?.name,
        genre: movie?.genre_ids ? movie.genre_ids.join(",") : null,
      });
      setLiked(true);
    } catch (error) {
      console.log("Failed to save like:", error);
    }
  };

  return (
    <div className={styles.cardWrapper}>
      <img
        className={styles.poster}
        src={`${IMAGE_BASE}${movie?.poster_path}`}
        alt={movie?.title}
      />

      <div className={styles.hoverCard}>
        <div className={styles.imageBox}>
          <img
            className={styles.hoverImage}
            src={`${IMAGE_BASE}${movie?.backdrop_path || movie?.poster_path}`}
            alt="backdrop"
          />
          <div className={styles.progressBarContainer}>
            <div
              className={styles.progressBarActive}
              style={{ width: "45%" }}
            />
          </div>
        </div>

        <div className={styles.infoContainer}>
          <div className={styles.badge}>Recently added</div>

          <div className={styles.buttonRow}>
            <FaCirclePlay className={styles.circleButton} size={35} />
            <BsPlusCircle
              className={styles.circleButton}
              size={30}
              title="Add to My List"
            />
            {liked ? (
              <BsHandThumbsUpFill
                className={styles.circleButton}
                size={28}
                title="Liked"
              />
            ) : (
              <BsHandThumbsUp
                className={styles.circleButton}
                size={28}
                onClick={handleLike}
                title="Like this movie"
                style={{ cursor: "pointer" }}
              />
            )}
            <div className={styles.dropdown}>
              <IoIosArrowDropdownCircle
                className={styles.circleButton}
                size={30}
              />
            </div>
          </div>

          <div className={styles.metaRow}>
            <span className={styles.tag}>U/A 16+</span>
            <span className={styles.tag}>Movie</span>
            <span className={styles.tag}>HD</span>
          </div>

          <div className={styles.genres}>
            {genres.map((g, index) => (
              <span key={index}>
                {g}
                {index !== genres.length - 1 && (
                  <span className={styles.dot}> • </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;// import React from "react";
// import styles from "./MovieCard.module.css";

// // Netflix-style Icons
// import { FaCirclePlay } from "react-icons/fa6";
// import { BsPlusCircle } from "react-icons/bs";
// import { GoCheckCircleFill } from "react-icons/go";
// import { IoIosArrowDropdownCircle } from "react-icons/io";

// const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

// // FIX: Added { movie } brackets to properly destructure the prop
// function MovieCard({ movie }) {
//   const genres = ["Adventure", "Action", "Thriller"];

//   return (
//     <div className={styles.cardWrapper}>
//       {/* 1. Main Static Poster */}
//       <img
//         className={styles.poster}
//         src={`${IMAGE_BASE}${movie?.poster_path}`}
//         alt="poster image"
//       />

//       <div className={styles.hoverCard}>
//         <div className={styles.imageBox}>
//           <img
//             className={styles.hoverImage}
//             src={`${IMAGE_BASE}${movie?.backdrop_path || movie?.poster_path}`}
//             alt="hover image"
//           />

//           {/* THE RED PROGRESS BAR (From your target image) */}
//           <div className={styles.progressBarContainer}>
//             <div
//               className={styles.progressBarActive}
//               style={{ width: "45%" }}
//             />
//           </div>
//         </div>

//         {/* Info Container with Solid Background to prevent transparency */}
//         <div className={styles.infoContainer}>
//           <div className={styles.badge}>Recently added</div>

//           <div className={styles.buttonRow}>
//             <FaCirclePlay
//               className={styles.circleButton}
//               color="white"
//               size={38}
//             />
//             <BsPlusCircle
//               className={styles.circleButton}
//               color="white"
//               size={34}
//             />
//             <GoCheckCircleFill
//               className={styles.circleButton}
//               color="white"
//               size={34}
//             />
//             <div className={styles.dropdown}>
//               <IoIosArrowDropdownCircle
//                 className={styles.circleButton}
//                 color="white"
//                 size={34}
//               />
//             </div>
//           </div>

//           <div className={styles.metaRow}>
//             <span className={styles.tag}>U/A 16+</span>
//             <span className={styles.tag}>Movie</span>
//             <span className={styles.tag}>HD</span>
//           </div>

//           <div className={styles.genres}>
//             {genres.map((g, index) => (
//               <span key={index}>
//                 {g}
//                 {index !== genres.length - 1 && (
//                   <span className={styles.dot}> • </span>
//                 )}
//               </span>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default MovieCard;

// import React from "react";
// import styles from "./MovieCard.module.css";

// import { FaCirclePlay } from "react-icons/fa6";
// import { BsPlusCircle } from "react-icons/bs";
// import { GoCheckCircleFill } from "react-icons/go";
// import { IoIosArrowDropdownCircle } from "react-icons/io";

// function MovieCard(movie) {
//   let genres = ["Adventure", "Action", "Thriller"];

//   return (
//     <div className={styles.cardWrapper}>
//       {/* poster image */}
//       <img
//         className={styles.poster}
//         src={movie?.poster_path}
//         alt="poster image"
//       />

//       {/* hover card */}
//       <div className={styles.hoverCard}>
//         {/* hover image */}
//         <img
//           className={styles.hoverImage}
//           src={movie?.poster_path}
//           alt="poster image"
//         />

//         {/* badge */}
//         <div className={styles.badge}>Recently added</div>

//         {/* button row */}
//         <div className={styles.buttonRow}>
//           <FaCirclePlay
//             className={styles.circleButton}
//             color="white"
//             size={40}
//           />

//           <BsPlusCircle
//             className={styles.circleButton}
//             color="white"
//             size={40}
//           />

//           <GoCheckCircleFill
//             className={styles.circleButton}
//             color="white"
//             size={40}
//           />

//           <IoIosArrowDropdownCircle
//             className={styles.circleButtonSmall}
//             color="white"
//             size={40}
//           />
//         </div>

//         {/* meta data row */}
//         <div className={styles.metaRow}>
//           <span className={styles.tag}>U/A 16+</span>
//           <span className={styles.tag}>Movie</span>
//           <span className={styles.tag}>HD</span>
//         </div>

//         {/* genres */}
//         <div className={styles.genres}>
//           {genres.map((g, index) => (
//             <span key={index}>
//               {g}
//               {index !== genres.length - 1 && (
//                 <span className={styles.dot}> • </span>
//               )}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default MovieCard;

// import React from "react";
// import styles from "./MovieCard.module.css";
// import { FaPlay } from "react-icons/fa";
// import { AiOutlinePlus, AiOutlineLike } from "react-icons/ai";
// import { IoChevronDown } from "react-icons/io5";

// const MovieCard = ({ movie }) => {
//   if (!movie) return null;

//   return (
//     <div className={styles.cardWrapper}>
//       {/* Main Grid Poster (The one that stays in the row) */}
//       <img
//         src={movie.poster_path}
//         alt={movie.title}
//         className={styles.poster}
//       />

//       {/* The Hover Card (The Master Card) */}
//       <div className={styles.hoverCard}>
//         <div className={styles.imageBox}>
//           <img
//             src={movie.backdrop_path || movie.poster_path}
//             alt={movie.title}
//             className={styles.hoverImage}
//           />
//           {/* Progress bar as seen in your screenshot */}
//           <div className={styles.progressBarContainer}>
//             <div
//               className={styles.progressBarActive}
//               style={{ width: "45%" }}
//             ></div>
//           </div>
//         </div>

//         <div className={styles.infoContainer}>
//           <div className={styles.badge}>Recently added</div>

//           <div className={styles.buttonRow}>
//             <div className={`${styles.icon} ${styles.playBtn}`}>
//               <FaPlay size={10} />
//             </div>
//             <div className={styles.icon}>
//               <AiOutlinePlus size={18} />
//             </div>
//             <div className={styles.icon}>
//               <AiOutlineLike size={18} />
//             </div>
//             <div className={`${styles.icon} ${styles.dropdown}`}>
//               <IoChevronDown size={18} />
//             </div>
//           </div>

//           <div className={styles.metaRow}>
//             <span className={styles.rating}>U/A 16+</span>
//             <span>{movie.category || "Movie"}</span>
//             <span className={styles.hd}>HD</span>
//           </div>

//           <div className={styles.genres}>
//             {movie.genres?.join(" • ") || "Adventure • Action • Thriller"}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MovieCard;

// import React from "react";
// import styles from "./MovieCard.module.css";

// import { FaCirclePlay } from "react-icons/fa6";
// import { BsPlusCircle } from "react-icons/bs";
// import { GoCheckCircleFill } from "react-icons/go";
// import { IoIosArrowDropdownCircle } from "react-icons/io";

// function MovieCard({ movie }) {
//   const genres = ["Adventure", "Action", "Thriller"];

//   return (
//     <div className={styles.cardWrapper}>
//       {/* Poster */}
//       <img
//         className={styles.poster}
//         src={movie.poster_path}
//         alt={movie.title}
//       />

//       {/* Hover Card */}
//       <div className={styles.hoverCard}>
//         <img
//           className={styles.hoverImage}
//           src={movie.poster_path}
//           alt={movie.title}
//         />

//         <div className={styles.badge}>Recently Added</div>

//         {/* Buttons */}
//         <div className={styles.buttonRow}>
//           <FaCirclePlay
//             className={styles.circleButton}
//             color="white"
//             size={38}
//           />

//           <BsPlusCircle
//             className={styles.circleButton}
//             color="white"
//             size={34}
//           />

//           <GoCheckCircleFill
//             className={styles.circleButton}
//             color="white"
//             size={34}
//           />

//           <IoIosArrowDropdownCircle
//             className={styles.circleButton}
//             color="white"
//             size={34}
//           />
//         </div>

//         {/* Meta */}
//         <div className={styles.metaRow}>
//           <span className={styles.tag}>U/A 16+</span>
//           <span className={styles.tag}>Movie</span>
//           <span className={styles.tag}>HD</span>
//         </div>

//         {/* Genres */}
//         <div className={styles.genres}>
//           {genres.map((g, index) => (
//             <span key={index}>
//               {g}
//               {index !== genres.length - 1 && (
//                 <span className={styles.dot}> • </span>
//               )}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default MovieCard;

// import React from "react";
// import styles from "./MovieCard.module.css";

// import { FaCirclePlay } from "react-icons/fa6";
// import { BsPlusCircle } from "react-icons/bs";
// import { GoCheckCircleFill } from "react-icons/go";
// import { IoIosArrowDropdownCircle } from "react-icons/io";

// function MovieCard(movie) {
//   let generes = ["Adventure", "Action", "Thriller"];

//   return (
//     <div className={styles.cardWrapper}>
//       {/* poster image */}
//       <img className={styles.poster} src={movie.poster_path} alt="poster image" />

//       {/* hover card */}
//       <div className={styles.hoverCard}>
//         {/* img */}
//         <img className={styles.hoverImage}  src={movie.poster_path} alt="poster image" />

//         {/* badge */}
//         <div className={styles.badge}> Recently added</div>

//         {/* button row */}
//         <div className={styles.buttonRow}>
//           <FaCirclePlay className={styles.circleButton}  color="white" size={40} />
//           <BsPlusCircle {styles.circleButton}  color="white" size={40} />
//           <GoCheckCircleFill {styles.circleButton}   color="white" size={40} />
//           <IoIosArrowDropdownCircle {styles.circleButton}   className={styles.circleButtonSmall}  color="white" size={40} />
//         </div>

//         {/* meta data row */}
//         <div className={styles.metaRow}>
//           <span className={styles.tag} >U/A 16+</span>
//           <span {styles.tag}>Movie</span>
//           <span {styles.tag}>HD</span>
//         </div>

//         {/* genres */}
//         <div className={styles.generes}>
//           {generes.map((g, index) => (
//             <span key={index}>
//               {g}
//               {index !== generes.length - 1 && <span className={styles.dot}> • </span>}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default MovieCard;

// import React from 'react'
// import styles from "./MovieCard.module.css"
// import {FaCirclePlay
// } from "react-icons/fa6"
// import {BsPlusCircle} from "react-icons/bs";
// import {GoCheckCircleFill} from "react-icons/go";
// import{IoIosArrowDropdownCircle} from "react-icons/io";
//  function MovieCard() {
//     let generes=['Adventure','Action','Thriller']
//   return (
//     <div>
//       {/* poster image */}
//       <img src="" alt="" />

//       {/* hover card */}
//       <div>
//         {/* img */}
//         <img src="" alt="" />

//         {/* budge */}
//         <div>Recently added</div>

//         {/* button row */}
//         <div>
//           <FaCirclePlay color='white'  size={40}/>
//           <BsPlusCircle  color='white'    size={40} />
//           <GoCheckCircleFill  color='white'    size={40}/>
//           <IoIosArrowDropdownCircle  color='white'    size={40}/>
//         </div>

//         {/* meta data row */}
//         <div>
//           <span>U/A 16+</span>
//           <span>Movie</span>
//           <span>HD</span>
//         </div>

//         {/* genners */}
//         <div>
//             generes.map((g,index)=>{
//                 return <span key={index}>
//                     (g)
//                     {
//                         index(generes.length-1&&() <span> • </span>)
//                     }
//                 </span>
//             })

//         </div>
//       </div>
//     </div>
//   );
// }
// export default MovieCard;

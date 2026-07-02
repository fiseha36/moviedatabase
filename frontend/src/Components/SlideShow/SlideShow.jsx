import React from "react";
import styles from "./SlideShow.module.css";

import MovieCard from "../MovieCard/MovieCard";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";

import { Navigation } from "swiper/modules";

function SlideShow({ title, movies }) {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>{title}</h2>

      <div className={styles.row}>
        <Swiper
          modules={[Navigation]}
          navigation={true}
          spaceBetween={10}
          slidesPerView={5.8}
          className={styles.swiperContainer}
        >
          {movies?.map((movie) => (
            <SwiperSlide key={movie.id}>
              <MovieCard movie={movie} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default SlideShow;

// import React from "react";
// import styles from "./SlideShow.module.css";
// import MovieCard from "../MovieCard/MovieCard";

// // Swiper imports based on your library
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import "swiper/css/navigation";
// import { Navigation } from "swiper/modules";

// function SlideShow({ title, movies }) {
//   console.log(movie);
//   return (
//     <div className={styles.wrapper}>
//       <h2 className={styles.title}>{title}</h2>
//       <div className={styles.row}>
//         <Swiper
//           modules={[Navigation]}
//           navigation={true}
//           spaceBetween={10}
//           slidesPerView={5.8} // Standard Netflix-style sizing
//           className={styles.swiperContainer}
//         >
//           {movies?.map((movie) => (
//             <SwiperSlide key={movie.id}>
//               <MovieCard movie={movie} />
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>
//     </div>
//   );
// }

// export default SlideShow;

// // import React from 'react';
// // import { Swiper, SwiperSlide } from 'swiper/react'; //
// // import { Navigation } from 'swiper/modules'; //
// // import 'swiper/css'; //
// // import 'swiper/css/navigation'; //

// // // import styles from "./SlideShow.module.css";
// // import MovieCard from "../MovieCard/MovieCard";

// // function SlideShow({ title, movies }) {
// //   return (
// //     <div className={styles.row}>
// //       <h2 className={styles.rowTitle}>{title}</h2>

// //       <Swiper
// //         modules={[Navigation]} //
// //         navigation
// //         spaceBetween={10}
// //         slidesPerView={'auto'}
// //         slidesPerGroup={1}
// //         className={styles.rowPosters}
// //       >
// //         {movies?.map((movie) => (
// //           <SwiperSlide key={movie.id} className={styles.swiperSlide}>
// //             <MovieCard movie={movie} />
// //           </SwiperSlide>
// //         ))}
// //       </Swiper>
// //     </div>
// //   );
// // }

// // export default SlideShow;

// // import React from "react";
// // // import style from "./SlideShow.module.css"
// // import styles from "./SlideShow.module.css";
// // import MovieCard from "../MovieCard/MovieCard";

// // function SlideShow({ title, movies }) {
// //   return (
// //     <div className={styles.row}>
// //       <h2 className={styles.rowTitle}>{title}</h2>
// //       <div className={styles.rowPosters}>
// //         {movies?.map((movie) => (
// //           <MovieCard key={movie.id} movie={movie} />
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// // export default SlideShow;

// // import React from 'react'
// // import styles from "./SlideShow.module.css"
// // import MovieCard from "../MovieCard/MovieCard"
// // function SlideShow(title,movies) {
// //   return (
// //     <div>
// //       <h2>{title}</h2>
// //       <div>
// //         <MovieCard/>
// //         {
// //             movies?.map((movie)=>{
// //                 <MovieCard movie={movie}/>
// //             })
// //         }
// //       </div>
// //     </div>
// //   )
// // }

// // export default SlideShow

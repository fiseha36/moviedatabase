// import axios from "axios"


// const movieInstance = axios.create({
//   baseURL: "https://api.themoviedb.org/3",
// });

// export movieInstance;

import axios from "axios";

const movieInstance = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});

export default movieInstance; // Removed parentheses and added 'default'
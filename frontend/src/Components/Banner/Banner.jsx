import React, { useEffect, useState } from "react";
import styles from "./Banner.module.css";

import { Play, Info } from "lucide-react";

import movieInstance from "../../Utility/MovieInstance";
import requests from "../../Utility/requestUrl";

import netflixLogo from "../../assets/ImagesForInitialUse/image/logo.png";

const BANNER_BASE = "https://image.tmdb.org/t/p/original/";

function Banner() {
  const [bannerImage, setBannerImage] = useState(null);

  useEffect(() => {
    async function fetchBannerImage() {
      try {
        const request = await movieInstance.get(requests.fetchNetflixOriginals);

        setBannerImage(
          request.data.results[
            Math.floor(Math.random() * request.data.results.length)
          ],
        );
      } catch (error) {
        console.log(error);
      }
    }

    fetchBannerImage();
  }, []);

  // Truncate function
  function truncate(str, n) {
    return str?.length > n ? str.substr(0, n) + "..." : str;
  }

  return (
    <div
      className={styles.banner}
      style={{
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundImage: `url(${BANNER_BASE}${bannerImage?.backdrop_path})`,
      }}
    >
      <div className={styles.contents}>
        {/* Netflix Logo */}
        <img className={styles.logoImg} src={netflixLogo} alt="Netflix Logo" />

        {/* Movie Title */}
        <h1 className={styles.title}>
          {bannerImage?.title ||
            bannerImage?.name ||
            bannerImage?.original_name}
        </h1>

        {/* Movie Description */}
        <p className={styles.description}>
          {truncate(bannerImage?.overview, 150)}
        </p>

        {/* Buttons */}
        <div className={styles.buttons}>
          <button className={styles.playBtn}>
            <Play size={18} />
            Play
          </button>

          <button className={styles.infoBtn}>
            <Info size={18} />
            Info
          </button>
        </div>
      </div>

      <div className={styles.fadeBottom}></div>
    </div>
  );
}

export default Banner;

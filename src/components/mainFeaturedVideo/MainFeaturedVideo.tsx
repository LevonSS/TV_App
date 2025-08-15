import styles from "./MainFeaturedVideo.module.scss";
import data from "../../data/data.json";
import { IoIosPlay } from "react-icons/io";
import { useEffect, useState } from "react";

export interface VideoData {
  Id: string;
  Title: string;
  CoverImage: string;
  Date: string;
  ReleaseYear: string;
  MpaRating: string;
  Category: string;
  Duration: string;
  VideoUrl: string;
  Description: string;
  TitleImage: string;
}

interface MainFeaturedVideoProps {
  video: VideoData | null;
}

const MainFeaturedVideo = ({ video }: MainFeaturedVideoProps) => {
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  useEffect(() => {
    if (video) {
      setIsPlayingVideo(false);
      const timer = setTimeout(() => {
        setIsPlayingVideo(true);
      }, 2000);

      return () => clearTimeout(timer);
    } else {
      setIsPlayingVideo(false);
    }
  }, [video]);

  if (!video) {
    const initialFeaturedVideo = data.Featured;
    return (
      <div className={styles.mainFeaturedVideo}>
        <img
          src={
            new URL(
              `../../assets/${initialFeaturedVideo.CoverImage}`,
              import.meta.url
            ).href
          }
          alt={initialFeaturedVideo.Title}
          className={styles.coverImage}
        />
        <div className={styles.details}>
          <p className={styles.category}>{initialFeaturedVideo.Category}</p>
          <img
            src={
              new URL(
                `../../assets/${initialFeaturedVideo.TitleImage}`,
                import.meta.url
              ).href
            }
            alt={initialFeaturedVideo.Title}
            className={styles.titleImage}
          />

          <div className={styles.meta}>
            <span>{initialFeaturedVideo.ReleaseYear}</span>
            <span>{initialFeaturedVideo.MpaRating}</span>
            <span>
              {Math.floor(parseInt(initialFeaturedVideo.Duration) / 3600)}h{" "}
              {Math.floor(
                (parseInt(initialFeaturedVideo.Duration) % 3600) / 60
              )}
              m
            </span>
          </div>
          <p className={styles.description}>
            {initialFeaturedVideo.Description}
          </p>
          <div className={styles.actions}>
            <button className={styles.playButton}>
              <IoIosPlay />
              Play
            </button>
            <button className={styles.moreInfoButton}>More Info</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.mainFeaturedVideo}>
      {isPlayingVideo && video ? (
        <video
          src={video.VideoUrl}
          className={styles.backgroundVideo}
          autoPlay
          loop
          muted
          playsInline
        />
      ) : (
        <img
          src={
            new URL(`../../assets/${video?.CoverImage}`, import.meta.url).href
          }
          alt={video?.Title}
          className={styles.coverImage}
        />
      )}
      <div className={styles.details}>
        <p className={styles.category}>{video?.Category}</p>
        <img
          src={
            new URL(`../../assets/${video?.TitleImage}`, import.meta.url).href
          }
          alt={video?.Title}
          className={styles.titleImage}
        />

        <div className={styles.meta}>
          <span>{video.ReleaseYear}</span>
          <span>{video.MpaRating}</span>
          <span>{Math.floor(parseInt(video.Duration) / 60)}m</span>
        </div>
        <p className={styles.description}>{video.Description}</p>
        <div className={styles.actions}>
          <button className={styles.playButton}>
            <IoIosPlay />
            Play
          </button>
          <button className={styles.moreInfoButton}>More Info</button>
        </div>
      </div>
    </div>
  );
};

export default MainFeaturedVideo;

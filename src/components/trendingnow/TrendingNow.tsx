import { useRef, useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styles from "./TrendingNow.module.scss";
import data from "../../data/data.json";
import type { VideoData } from "../mainFeaturedVideo/MainFeaturedVideo";

interface TrendingNowProps {
  setSelectedVideo: (video: VideoData | null) => void;
}

const TrendingNow = ({ setSelectedVideo }: TrendingNowProps) => {
  const sliderRef = useRef<Slider | null>(null);
  const [sortedTrendingNow, setSortedTrendingNow] = useState(data.TendingNow);

  useEffect(() => {
    const lastClickedMovieId = sessionStorage.getItem("lastClickedMovieId");
    if (lastClickedMovieId) {
      const lastClickedMovie = data.TendingNow.find(
        (item) => item.Id === lastClickedMovieId
      );
      if (lastClickedMovie) {
        const filteredTrending = data.TendingNow.filter(
          (item) => item.Id !== lastClickedMovieId
        );
        setSortedTrendingNow([lastClickedMovie, ...filteredTrending]);
      } else {
        setSortedTrendingNow(data.TendingNow);
      }
    } else {
      setSortedTrendingNow(data.TendingNow);
    }

    const sliderEl = sliderRef.current?.innerSlider?.list;

    if (!sliderEl) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();

      if (e.deltaY > 0) {
        sliderRef.current?.slickNext();
      } else {
        sliderRef.current?.slickPrev();
      }
    };

    sliderEl.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      sliderEl.removeEventListener("wheel", handleWheel);
    };
  }, []);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 8,
    slidesToScroll: 4,
    initialSlide: 0,
    arrows: false,
    responsive: [
      {
        breakpoint: 1500,
        settings: {
          slidesToShow: 6,
          slidesToScroll: 3,
          infinite: true,
        },
      },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className={styles.trendingNow}>
      <h2>Trending Now</h2>
      <Slider ref={sliderRef} {...settings}>
        {sortedTrendingNow.map((item) => (
          <div
            key={item.Id}
            className={styles.carouselItem}
            onClick={() => {
              setSelectedVideo(item);
              sessionStorage.setItem("lastClickedMovieId", item.Id);
            }}
          >
            <img
              src={
                new URL(`../../assets/${item.CoverImage}`, import.meta.url).href
              }
              alt={item.Title}
              className={styles.carouselImage}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default TrendingNow;

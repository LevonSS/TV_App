import search from "../../../src/assets/icons/search.png";
import home from "../../../src/assets/icons/home.png";
import tvshows from "../../../src/assets/icons/tvshows.png";
import movies from "../../../src/assets/icons/movies.png";
import genres from "../../../src/assets/icons/genres.png";
import watchlater from "../../../src/assets/icons/watchlater.png";
import dummyProfile from "../../../src/assets/https_specials-1.png";
import styles from "./SideBar.module.scss";
import { useState } from "react";

const sidebarItems = [
  { icon: search, label: "Search" },
  { icon: home, label: "Home" },
  { icon: tvshows, label: "TV Shows" },
  { icon: movies, label: "Movies" },
  { icon: genres, label: "Genres" },
  { icon: watchlater, label: "Watch Later" },
];

const Sidebar = () => {
  const [activeItem, setActiveItem] = useState("Home");

  const handleClick = (label: string) => {
    setActiveItem(label);
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.wrapper}>
        <div className={styles.subscriber}>
          <img
            src={dummyProfile}
            alt="Subscriber"
            className={styles.subscriberImg}
          />
          <span className={styles.subscriberName}>Daniel</span>
        </div>
        <ul className={styles.listIcon}>
          {sidebarItems.map((item) => (
            <li
              key={item.label}
              className={`${styles.icon} ${
                activeItem === item.label ? styles.active : ""
              }`}
              onClick={() => handleClick(item.label)}
            >
              <img src={item.icon} alt={item.label} className={styles.image} />
              <span className={styles.label}>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.additionaMenuItem}>
        <ul>
          <li>Language</li>
          <li>Get Help</li>
          <li>Exit</li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;

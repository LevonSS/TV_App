import { useState } from "react";
import "./App.css";

import TrendingNow from "./components/trendingnow/TrendingNow";
import MainFeaturedVideo from "./components/mainFeaturedVideo/MainFeaturedVideo";
import type { VideoData } from "./components/mainFeaturedVideo/MainFeaturedVideo";
import SideBar from "./components/sidebar/Sidebar";

function App() {
  const [selectedVideo, setSelectedVideo] = useState<VideoData | null>(null);

  return (
    <>
      <div className="App-root">
        <SideBar />
        <MainFeaturedVideo video={selectedVideo} />
        <TrendingNow setSelectedVideo={setSelectedVideo} />
      </div>
    </>
  );
}

export default App;

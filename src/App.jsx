import React, { useEffect, useState } from "react";
import "./App.css";
import VideoCard from "./VideoCard.jsx";

function App() {

  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL =
    "https://api.freeapi.app/api/v1/public/youtube/videos";

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {

    try {

      const response = await fetch(API_URL);
      const result = await response.json();

      console.log(result);

      if (result.success) {

        // 🔥 Normalize data
        const formattedVideos = result.data.data.map((video) => {

          const item = video.items;

          return {
            id: item.id,
            title: item.snippet.title,
            channel: item.snippet.channelTitle,
            thumbnail:
              item.snippet.thumbnails.high.url,
            views:
              item.statistics.viewCount,
            likes:
              item.statistics.likeCount,
            published:
              item.snippet.publishedAt,
          };
        });

        setVideos(formattedVideos);

      } else {
        setError("Failed to fetch videos");
      }

    } catch (err) {
      console.error(err);
      setError("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="container">

      <h1>📺 Video Gallery</h1>

      {loading && (
        <p className="status">
          Loading videos...
        </p>
      )}

      {error && (
        <p className="status">
          {error}
        </p>
      )}

      <div className="videos-grid">

        {videos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
          />
        ))}

      </div>

    </div>
  );
}

export default App;
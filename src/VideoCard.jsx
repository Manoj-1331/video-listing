const VideoCard = ({ video }) => {

  return (
    <div className="video-card">

      <img
        src={video.thumbnail}
        alt={video.title}
        className="thumbnail"
      />

      <div className="video-content">

        <h2>{video.title}</h2>

        <p className="channel">
          {video.channel}
        </p>

        <div className="video-meta">

          <span>
            👁 {video.views}
          </span>

          <span>
            👍 {video.likes}
          </span>

        </div>

        <p className="published">
          {new Date(video.published)
            .toLocaleDateString()}
        </p>

      </div>

    </div>
  );
};

export default VideoCard;
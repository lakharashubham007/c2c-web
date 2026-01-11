"use client";
import React, { useEffect, useState } from "react";
import { getPublicVideoNewsApi } from "@/services/apis/videoNewsApi";
import apis from "@/services/apis";

const YoutubeVideo = () => {
  const [videos, setVideos] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  /* ================= FETCH PUBLIC VIDEO NEWS ================= */
  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);
        const res = await getPublicVideoNewsApi();
        setVideos(res?.results || []);
      } catch (err) {
        console.error("Failed to load video news", err);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  /* ================= HELPERS ================= */

  // check youtube
  const isYouTube = (url = "") =>
    url.includes("youtube.com") || url.includes("youtu.be");

  // extract youtube id
  const getYoutubeId = (url = "") => {
    const match = url.match(/(?:v=|\/)([0-9A-Za-z_-]{11})/);
    return match ? match[1] : "";
  };

  // build video src
  const getVideoSrc = (item) => {
    if (!item?.video_url) return "";

    if (isYouTube(item.video_url)) {
      return `https://www.youtube.com/embed/${getYoutubeId(
        item.video_url
      )}`;
    }

    return `${apis.baseurl.Basevideourl}${item.video_url}`;
  };

  if (loading) {
    return <p>Loading videos...</p>;
  }

  if (!videos.length) {
    return <p>No video news available</p>;
  }

  const activeVideo = videos[selectedIndex];

  return (
    <div className="youtube-wrapper">
      <div className="playlist-title">
        <h4>Latest Video News</h4>
      </div>

      <div className="RYPP">

        {/* ================= LEFT PLAYLIST ================= */}
        <div className="RYPP-playlist">
          <div className="RYPP-items">
            <ol>
              {videos.map((item, index) => (
                <li
                  key={item._id}
                  className={selectedIndex === index ? "selected" : ""}
                  onClick={() => setSelectedIndex(index)}
                >
                  <p className="title">
                    {item.title}
                    <small className="author">
                      <br />
                      {item.reporterId
                        ? `${item.reporterId.firstName || ""} ${item.reporterId.lastName || ""
                        }`
                        : "Reporter"}
                    </small>
                  </p>

                  <img
                    src={item.videoType == "file" ? apis.baseurl.Baseimageurl + item.thumbnail : item.thumbnail}
                    className="thumb"
                    alt={item.title}
                  />
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* ================= RIGHT VIDEO PLAYER ================= */}
        <div className="RYPP-video">
          <div className="video-frame">
            {isYouTube(activeVideo.video_url) ? (
              <iframe
                src={getVideoSrc(activeVideo)}
                title={activeVideo.title}
                frameBorder="0"
                allowFullScreen
              />
            ) : (
              <video
                src={getVideoSrc(activeVideo)}
                controls
              />
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default YoutubeVideo;

import React, { useEffect, useRef, useState } from "react";
import "./CooperativeEvents.css";
import PreviewVideo from "../PreviewVideo";
import { getLocalPreviewSrc } from '../../mediaPaths';

const CorporateEvents = () => {
  const [fullscreenVideo, setFullscreenVideo] = useState(null);

  const videos = [
    {
      title: "Wildlife and Training Institute Conference 2025 - Day 1 Set Up",
      preview: getLocalPreviewSrc("wrti-set-up-mp4-preview.mp4"),
    },
    {
      title: "YM Stanchart Marathon with Savannah X Heineken",
      preview:
        getLocalPreviewSrc("ym-stanchart-marathon-with-savannah-x-heineken-1-mp4-preview.mp4"),
    },
    {
      title: "Gigiri Social Club - Launch",
      preview: getLocalPreviewSrc("gigirisocialclublaunchpreview.mp4"),
    },
    {
      title: "YM@ NANAI'S CAFE PARTY",
      preview:
        getLocalPreviewSrc("ym-nanai-s-cafe-party-1-mp4-preview.mp4"),
    },
    {
      title: "Wildlife Research and Training Institute - Exhibitors Day 2 2025",
      preview:
        getLocalPreviewSrc("wrti-day-2-exhibitors-interviews-mp4-preview.mp4"),
    },
  ];

  const openFullscreen = (index) => setFullscreenVideo(index);

  const closeFullscreen = (e) => {
    e.stopPropagation();
    setFullscreenVideo(null);
  };

  const VideoStage = ({ video, className, onClick }) => (
    <div className={className} onClick={onClick} role="button" tabIndex={0}>
      <div className="video-stage">
        <div className="video-stage-inner">
          <PreviewVideo
            mp4Src={video.preview}
            title={video.title}
            className="corporate-preview"
          />
        </div>
      </div>

      <div className="video-overlay">
        <p className="video-title">{video.title}</p>
      </div>
    </div>
  );

  return (
    <div className="corporate-events-page">
      {fullscreenVideo !== null && (
        <div className="fullscreen-overlay" onClick={closeFullscreen}>
          <button className="close-button" onClick={closeFullscreen} aria-label="Close">
            ✕
          </button>

          <video
            className="fullscreen-video"
            src={videos[fullscreenVideo].preview}
            controls
            autoPlay
            playsInline
            preload="metadata"
            title={videos[fullscreenVideo].title}
            style={{ objectFit: "contain", width: "95vw", height: "95vh", background: "#000" }}
          />
        </div>
      )}

      <section className="video-section top-section">
        <VideoStage
          video={videos[0]}
          className="video-container full-width clickable top-video"
          onClick={() => openFullscreen(0)}
        />
      </section>

      <section className="video-section triple-section">
        <div className="triple-container">
          {[1, 2, 3].map((i) => (
            <VideoStage
              key={i}
              video={videos[i]}
              className="video-container triple-video clickable"
              onClick={() => openFullscreen(i)}
            />
          ))}
        </div>
      </section>

      <section className="video-section bottom-section">
        <VideoStage
          video={videos[4]}
          className="video-container full-width clickable bottom-video"
          onClick={() => openFullscreen(4)}
        />
      </section>
    </div>
  );
};

export default CorporateEvents;

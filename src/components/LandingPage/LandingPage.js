// LandingPage.js
import React, { useState } from 'react';
import './LandingPage.css';
import PreviewVideo from '../PreviewVideo';
import { getLocalPreviewSrc } from '../../mediaPaths';

const LandingPage = () => {
  const [fullscreenVideo, setFullscreenVideo] = useState(null);

  const videos = [
    {
      title: "Mama`s House",
      previewSrc: getLocalPreviewSrc('mamashousee-web.mp4'),
    },
    {
      title: 'Gigiri Social Club',
      previewSrc: getLocalPreviewSrc('gigiri-social-club-v2-mp4-preview.mp4'),
    },
    {
      title: '2025 Cohort Launch - Densu',
      previewSrc: getLocalPreviewSrc('Densuu-web.mp4'),
    },
    {
      title: 'Farova by Savara',
      previewSrc: getLocalPreviewSrc('farova-forever-sj-films-website-version-mp4-preview.mp4'),
    },
  ];

  const openFullscreen = (index) => setFullscreenVideo(index);

  const closeFullscreen = (e) => {
    e.stopPropagation();
    setFullscreenVideo(null);
  };

  const VideoStage = ({ video, className, onClick }) => (
    <div className={className} onClick={onClick}>
      <div className="video-stage">
        <div
          className="video-stage-inner"
          style={{ aspectRatio: 'auto', width: '100%', height: '100%' }}
        >
          <PreviewVideo
            mp4Src={video.previewSrc}
            title={video.title}
            className="preview-video"
          />
        </div>
      </div>

      <div className="video-overlay">
        <p className="video-title">{video.title}</p>
      </div>
    </div>
  );

  return (
    <div className="landing-page">
      {fullscreenVideo !== null && (
        <div className="fullscreen-overlay" onClick={closeFullscreen}>
          <button className="close-button" onClick={closeFullscreen} aria-label="Close">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>

          <video
            className="fullscreen-video"
            src={videos[fullscreenVideo].previewSrc}
            controls
            autoPlay
            playsInline
            preload="metadata"
            title={videos[fullscreenVideo].title}
            style={{ objectFit: 'contain', width: '95vw', height: '95vh', background: '#000' }}
          />
        </div>
      )}

      {/* HERO (full screen) */}
      <section className="video-section hero-section">
        <VideoStage
          video={videos[0]}
          className="video-container full-width clickable hero-video"
          onClick={() => openFullscreen(0)}
        />
      </section>

      {/* MIDDLE (full screen section) */}
      <section className="video-section split-section">
        <div className="split-container">
          {[1, 2].map((i) => (
            <VideoStage
              key={i}
              video={videos[i]}
              className="video-container split-video clickable"
              onClick={() => openFullscreen(i)}
            />
          ))}
        </div>
      </section>

      {/* BOTTOM (full screen) */}
      <section className="video-section bottom-section">
        <VideoStage
          video={videos[3]}
          className="video-container full-width clickable bottom-video"
          onClick={() => openFullscreen(3)}
        />
      </section>
    </div>
  );
};

export default LandingPage;

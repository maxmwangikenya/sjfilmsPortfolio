import React, { useState } from "react";
import "./BrandCampaign.css";
import PreviewVideo from "../PreviewVideo";
import { getLocalPreviewSrc } from '../../mediaPaths';

const BrandCampaigns = () => {
  const [fullscreenVideo, setFullscreenVideo] = useState(null);

  const videos = [
    {
      title: "Indulgence with Baileys (Campaign) Tara Nicole",
      preview: "https://videos.sjfilmworks.com/previews/indulgence-preview.mp4",
    },
    {
      title: "Taji by Darling Kenya Campaign",
      preview:
        "https://videos.sjfilmworks.com/previews/taji-by-darling-kenya-campaign-mp4-preview.mp4",
    },
    {
      title: "Artcaffe Baileys (Campaign) Tara Nicole",
      preview: "https://videos.sjfilmworks.com/previews/artcaffe-preview.mp4",
    },
    {
      title: "Safaricom @25 with YM",
      preview:
        "https://videos.sjfilmworks.com/previews/safaricom-25-with-ym-1-mp4-preview.mp4",
    },
    {
      title: "Say YES with Carrefour (Campaign) Stephanie Ng'ang'a",
      preview:
        "https://videos.sjfilmworks.com/previews/yes-campaign-carrefour-kenya-mp4-preview.mp4",
    },
    {
      title: "Multi-currency card with KCB (Campaign) Stephanie Ng'ang'a",
      preview:
        "https://videos.sjfilmworks.com/previews/stephanie-lfw-with-kcb-mp4-preview.mp4",
    },
    {
      title: "Spotify Wrapped 2025 (Campaign) Maina Mind",
      preview:
        "https://videos.sjfilmworks.com/previews/spotify-wrapped-2025-maina-mind-mp4-preview.mp4",
    },
    {
      title: "Krackles (Campaign) Victor Karanja x Cris Njoki",
      preview: "https://videos.sjfilmworks.com/previews/Victor-x-Cris-web.mp4",
    },
  ];

  const openFullscreen = (index) => setFullscreenVideo(index);

  const closeFullscreen = (e) => {
    e.stopPropagation();
    setFullscreenVideo(null);
  };

  return (
    <div className="brand-campaigns-page">
      {fullscreenVideo !== null && (
        <div className="fullscreen-overlay" onClick={closeFullscreen}>
          <button className="close-button" onClick={closeFullscreen} aria-label="Close">
            ✕
          </button>

          <video
            className="fullscreen-video"
            src={getLocalPreviewSrc(videos[fullscreenVideo].preview)}
            controls
            autoPlay
            playsInline
            preload="metadata"
            title={videos[fullscreenVideo].title}
            style={{ objectFit: 'contain', width: '95vw', height: '95vh', background: '#000' }}
          />
        </div>
      )}

      {/* HERO */}
      <section className="video-section hero-section">
        <div className="video-container full-width hero-video hero-first">
          <PreviewVideo
            mp4Src={videos[0].preview}
            title={videos[0].title}
            className="campaign-video"
          />
          <div className="video-overlay">
            <p className="video-title">{videos[0].title}</p>
          </div>
        </div>
      </section>

      {/* TRIPLE */}
      <section className="video-section triple-section">
        <div className="triple-container">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="video-container clickable triple-video"
              onClick={() => openFullscreen(i)}
              role="button"
              tabIndex={0}
            >
              <PreviewVideo
                mp4Src={videos[i].preview}
                title={videos[i].title}
                className="campaign-video"
              />
              <div className="video-overlay">
                <p className="video-title">{videos[i].title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FULL */}
      <section className="video-section full-section">
        <div className="video-container full-width">
          <PreviewVideo
            mp4Src={videos[4].preview}
            title={videos[4].title}
            className="campaign-video"
          />
        </div>
      </section>

      {/* TRIPLE */}
      <section className="video-section triple-section">
        <div className="triple-container">
          {[5, 6, 7].map((i) => (
            <div
              key={i}
              className="video-container clickable triple-video"
              onClick={() => openFullscreen(i)}
              role="button"
              tabIndex={0}
            >
              <PreviewVideo
                mp4Src={videos[i].preview}
                title={videos[i].title}
                className="campaign-video"
              />
              <div className="video-overlay">
                <p className="video-title">{videos[i].title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default BrandCampaigns;

import { useMemo, useState } from "react";
import "./Documentaries.css";
import PreviewVideo from "../PreviewVideo";
import { getLocalPreviewSrc } from "../../mediaPaths";

function Documentaries() {
  const documentaries = useMemo(
    () => [
      {
        id: 1,
        title: "AJiry by Mastercard Foundation - Kisii, County",
        previewMp4:
          "https://videos.sjfilmworks.com/previews/ajiry-kisii-landscape-trailer-1-mp4-preview.mp4",
      },
      {
        id: 2,
        title: "The Story Of Janny Marangu - Tumaini Trust Kenya",
        previewMp4:
          "https://videos.sjfilmworks.com/previews/the-story-of-janny-marangu-mp4-preview.mp4",
      },
    ],
    []
  );

  const [fullscreenVideo, setFullscreenVideo] = useState(null);

  const closeFullscreen = (e) => {
    e.stopPropagation();
    setFullscreenVideo(null);
  };

  return (
    <div className="documentaries-container">
      <div className="docs-wrapper">
        <div className="videos-row">
          {documentaries.map((doc, index) => (
            <div key={doc.id} className="video-item">
              <div
                className={`video-container ${index === 0 ? "first-tile" : ""}`}
                onClick={() => setFullscreenVideo(doc)}
                tabIndex={0}
                role="button"
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setFullscreenVideo(doc);
                  }
                }}
                aria-label={`Open ${doc.title}`}
              >
                <PreviewVideo
                  mp4Src={doc.previewMp4}
                  title={doc.title}
                  className="video-player"
                />

                <div className="video-overlay">
                  <p className="video-title">{doc.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {fullscreenVideo && (
        <div
          className="fullscreen-overlay"
          role="dialog"
          aria-modal="true"
          onClick={closeFullscreen}
        >
          <button
            className="close-fullscreen-top-right"
            onClick={closeFullscreen}
            aria-label="Close"
          >
            ✕
          </button>

          <div
            className="fullscreen-video-container"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              width="100%"
              height="100%"
              src={getLocalPreviewSrc(fullscreenVideo.previewMp4)}
              controls
              autoPlay
              playsInline
              preload="metadata"
              title={fullscreenVideo.title}
              style={{
                objectFit: "contain",
                width: "100%",
                height: "100%",
                background: "#000",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Documentaries;

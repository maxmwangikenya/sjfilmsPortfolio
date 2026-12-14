import React, { useEffect, useRef, useState } from "react";
import { getLocalPreviewSrc } from "../mediaPaths";

const PreviewVideo = ({ mp4Src, title, className, style }) => {
  const videoRef = useRef(null);
  const localSrc = getLocalPreviewSrc(mp4Src);
  const fallbackSrc = mp4Src?.startsWith("/videos/previews/")
    ? `https://videos.sjfilmworks.com/previews/${mp4Src.split("/").pop()}`
    : mp4Src?.startsWith("https://")
      ? mp4Src
      : mp4Src;
  const [activeSrc, setActiveSrc] = useState(localSrc);

  useEffect(() => {
    setActiveSrc(localSrc);
  }, [localSrc]);

  const tryPlay = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const playPromise = video.play();
    if (playPromise?.catch) playPromise.catch(() => {});
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    tryPlay();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) tryPlay();
      },
      { threshold: 0.15 }
    );

    observer.observe(video);

    return () => observer.disconnect();
  }, [activeSrc]);

  return (
    <video
      ref={videoRef}
      className={className}
      style={style}
      src={activeSrc}
      autoPlay
      muted
      defaultMuted
      loop
      playsInline
      preload="auto"
      aria-label={title}
      disablePictureInPicture
      controlsList="nodownload noplaybackrate noremoteplayback"
      onLoadedMetadata={tryPlay}
      onLoadedData={tryPlay}
      onCanPlay={tryPlay}
      onError={() => {
        if (fallbackSrc && activeSrc !== fallbackSrc) {
          setActiveSrc(fallbackSrc);
        } else {
          console.error("Preview MP4 failed:", activeSrc);
        }
      }}
    />
  );
};

export default PreviewVideo;

import React, { useMemo, useState } from "react";
import "./Photography.css";

const Photography = () => {
  const categories = useMemo(
    () => [
      {
        title: "WRTI Conference",
        folder: "WRTI conference",
        photos: [
          "WRTI Conference-258.jpg",
          "WRTI Conference-381.jpg",
          "WRTI Conference-401.jpg",
          "WRTI Conference-414.jpg",
          "WRTI Conference-564.jpg",
          "WRTI Conference-604.jpg",
          "WRTI Conference-629.jpg",
          "WRTI Conference-84.jpg",
        ],
      },
      {
        title: "Universities Fund",
        folder: "University Fund",
        photos: [
          "The Universites funds-143.jpg",
          "The Universites funds-281.jpg",
          "The Universites funds-302.jpg",
          "The Universites funds-54.jpg",
          "The Universites funds-55.jpg",
        ],
      },
      {
        title: "Gigiri Social",
        folder: "Gigiri Social",
        photos: [
          "Padel Kenya_Wesanza photos-120.jpg",
          "Padel Kenya_Wesanza photos-156.jpg",
          "Padel Kenya_Wesanza photos-168.jpg",
          "Padel Kenya_Wesanza photos-215.jpg",
          "Padel Kenya_Wesanza photos-223.jpg",
          "Padel Kenya_Wesanza photos-235.jpg",
          "Padel Kenya_Wesanza photos-5.jpg",
          "Padel Tournament-118.jpg",
          "Padel Tournament-489.jpg",
          "Padel Tournament-522.jpg",
          "Padel Tournament-584.jpg",
          "Padel Tournament-74.jpg",
        ],
      },
    ],
    []
  );

  const [lightboxSrc, setLightboxSrc] = useState(null);
  const [lightboxAlt, setLightboxAlt] = useState("");

  const buildPublicUrl = (categoryFolder, filename) => {
    return encodeURI(`/Images/Photography/${categoryFolder}/${filename}`);
  };

  const openLightbox = (src, alt) => {
    setLightboxSrc(src);
    setLightboxAlt(alt);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxSrc(null);
    setLightboxAlt("");
    document.body.style.overflow = "";
  };

  return (
    <div className="photo-page">
      <header className="photo-header">
        <h1 className="photo-title">Photography</h1>
        <p className="photo-subtitle">
          Explore our work across events, storytelling, and documentary-style coverage.
        </p>
      </header>

      <main className="photo-content">
        {categories.map((cat) => (
          <section className="photo-section" key={cat.title}>
            <div className="photo-section-head">
              <h2 className="photo-section-title">{cat.title}</h2>
              <div className="photo-divider" />
            </div>

            <div
              className={`photo-grid ${
                cat.title === "Gigiri Social" ? "photo-grid--social" : ""
              }`}
            >
              {cat.photos.map((file) => {
                const src = buildPublicUrl(cat.folder, file);
                const alt = `${cat.title} - ${file}`;

                return (
                  <button
                    key={file}
                    className="photo-tile"
                    onClick={() => openLightbox(src, alt)}
                  >
                    <img
                      src={src}
                      alt={alt}
                      className="photo-img"
                      loading="lazy"
                    />
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </main>

      {lightboxSrc && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>
            ✕
          </button>

          <div
            className="lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxSrc}
              alt={lightboxAlt}
              className="lightbox-img"
            />
            <p className="lightbox-caption">{lightboxAlt}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Photography;

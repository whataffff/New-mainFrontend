"use client";

import React, { useCallback, useEffect } from "react";
import Image from "next/image";
import css from "./Gallery.module.css";
import { GALLERY_IMAGES } from "@/data/gallery/gallery";
import { Button } from "@/components/ui/button";


export const Gallery = () => {
  const PAGE_SIZE = 12;
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE);
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);
  const visibleImages = GALLERY_IMAGES.slice(0, visibleCount);
  const hasMore = visibleCount < GALLERY_IMAGES.length;

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, closeLightbox]);

  return (
    <section className={css.gallery} aria-labelledby="gallery-title">
      <h2 id="gallery-title" className={css.gallery__title}>
        Наши проекты
      </h2>
      <div className={css.gallery__flex}>
        {visibleImages.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={css.gallery__item}
            onClick={() => openLightbox(index)}
            aria-label={`Открыть фото: ${item.alt}`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              className={css.gallery__img}
              sizes="(max-width: 520px) 50vw, (max-width: 768px) 33vw, (max-width: 1100px) 25vw, 20vw"
              fill
              loading="lazy"
            />
          </button>
        ))}
      </div>
      {hasMore && (
        <div className={css.gallery__actions}>
          <Button
            variant="default"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
          >
            Показать больше
          </Button>
        </div>
      )}

      {lightboxIndex !== null && (
        <div
          className={css.lightbox}
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className={css.lightbox__close}
            onClick={closeLightbox}
            aria-label="Закрыть"
          >
            ×
          </button>
          <div
            className={css.lightbox__content}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={GALLERY_IMAGES[lightboxIndex].src}
              alt={GALLERY_IMAGES[lightboxIndex].alt}
              className={css.lightbox__img}
              fill
              sizes="100vw"
              priority={true}
            />
          </div>
        </div>
      )}
    </section>
  );
};



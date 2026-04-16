"use client";

import React, { useState, useCallback, useEffect, JSX } from "react";
import type { Stair } from "@/lib/stairs";
import "./PrivateCard.css";
import { ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import { AppRoutes } from "@/data/routes.data";
import { getImages } from "@/app/src/hooks/getStairImage";

interface PrivateCardProps {
  stair: Stair;
}


export const PrivateCard:React.FC<PrivateCardProps> = ({ stair }: PrivateCardProps):JSX.Element => {
  const images = getImages(stair);
  const [currentIndex, setCurrentIndex] = useState({ main: 0, overlay: 0 });
  const [isModalOpen, setIsModalOpen] = useState(false);

  const selectImage = useCallback((index: number) => {
    setCurrentIndex((prev) => ({ ...prev, main: index }));
  }, []);

  const goOverlayNext = useCallback(() => {
    setCurrentIndex((prev) => ({
      ...prev,
      overlay: images.length ? (prev.overlay + 1) % images.length : 0,
    }));
  }, [images.length]);

  const goOverlayPrev = useCallback(() => {
    setCurrentIndex((prev) => ({
      ...prev,
      overlay: prev.overlay === 0 ? Math.max(0, images.length - 1) : prev.overlay - 1,
    }));
  }, [images.length]);

  const openOverlay = useCallback(() => {
    setCurrentIndex((prev) => ({ ...prev, overlay: prev.main }));
    setIsModalOpen(true);
  }, []);

  const closeOverlay = useCallback(() => setIsModalOpen(false), []);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) closeOverlay();
  };

  const handleMainKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openOverlay();
    }
  };

  useEffect(() => {
    if (!isModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goOverlayNext();
      else if (e.key === "ArrowLeft") goOverlayPrev();
      else if (e.key === "Escape") closeOverlay();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isModalOpen, goOverlayNext, goOverlayPrev, closeOverlay]);

  if (images.length === 0) {
    return (
      <article className="private-card private-card_no-images">
        <div className="private-card__right private-card__right_only">
          <h1 className="private-card__title">{stair.name}</h1>
          {stair.price != null && stair.price !== "" && (
            <p className="private-card__price">{stair.price} ₽</p>
          )}
          <p className="private-card__empty">Изображения пока не добавлены</p>
          <Link href={AppRoutes.CONTACT} className="private-card__cta-wrap">
            <Button variant="default" size="section2">
              Связаться с нами
            </Button>
          </Link>
        </div>
      </article>
    );
  }

  return (
    <>
      <article className="private-card" aria-label={`Карточка: ${stair.name}`}>
        <div className="private-card__images-container">
          {images.length > 1 && (
            <div className="private-card__thumbnails" role="tablist" aria-label="Миниатюры">
              {images.map((img, i) => (
                <button
                  key={`${stair.id}-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={currentIndex.main === i}
                  className={`private-card__thumbnail ${currentIndex.main === i ? "private-card__thumbnail_active" : ""}`}
                  onClick={() => selectImage(i)}
                  aria-label={`Фото ${i + 1} из ${images.length}`}
                >
                  <Image
                    src={img}
                    alt=""
                    fill
                    className="private-card__thumbnail-img"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          )}

          <div
            className="private-card__main-image"
            role="button"
            tabIndex={0}
            onClick={openOverlay}
            onKeyDown={handleMainKeyDown}
            aria-label="Увеличить фото"
          >
            <Image
              src={images[currentIndex.main]}
              alt={stair.name}
              fill
              className="private-card__main-img"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            <div className="private-card__image-overlay" aria-hidden>
              <ZoomIn size={44} className="private-card__zoom-icon" />
              <span className="private-card__zoom-text">Увеличить</span>
            </div>
          </div>
        </div>

        <div className="private-card__right">
          <h1 className="private-card__title">{stair.name}</h1>
          {stair.price != null && stair.price !== "" && (
            <p className="private-card__price">{stair.price} ₽</p>
          )}
          {stair.steps != null && stair.steps !== "" && (
            <p className="private-card__info">
              <span className="private-card__label">Ступени:</span> {stair.steps}
            </p>
          )}
          {stair.fence != null && stair.fence !== "" && (
            <p className="private-card__info">
              <span className="private-card__label">Ограждение:</span> {stair.fence}
            </p>
          )}
          {stair.time != null && stair.time !== "" && (
            <p className="private-card__info">
              <span className="private-card__label">Срок изготовления:</span> {stair.time}
            </p>
          )}
          <div className="private-card__actions">
            <Link href={AppRoutes.CONTACT} className="private-card__cta-wrap">
              <Button variant="default" size="section2">
                Связаться с нами
              </Button>
            </Link>
          </div>
          <p className="private-card__badge">Бесплатный замер, под ключ</p>
        </div>
      </article>

      {isModalOpen && (
        <div
          className="img-modal-overlay"
          onClick={handleBackdropClick}
          role="dialog"
          aria-modal="true"
          aria-label="Просмотр фото"
        >
          <button
            type="button"
            className="img-modal-arrow img-modal-arrow_left"
            onClick={(e) => {
              e.stopPropagation();
              goOverlayPrev();
            }}
            aria-label="Предыдущее фото"
          >
            <ChevronLeft size={28} />
          </button>
          <div className="img-modal-content-wrap" onClick={(e) => e.stopPropagation()}>
            <div className="img-modal-image-box">
              <Image
                src={images[currentIndex.overlay]}
                alt={`${stair.name} — фото ${currentIndex.overlay + 1}`}
                fill
                sizes="90vw"
                className="img-modal-content"
                style={{ objectFit: "contain" }}
              />
            </div>
            <span className="img-modal-counter">
              {currentIndex.overlay + 1} / {images.length}
            </span>
          </div>
          <button
            type="button"
            className="img-modal-arrow img-modal-arrow_right"
            onClick={(e) => {
              e.stopPropagation();
              goOverlayNext();
            }}
            aria-label="Следующее фото"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </>
  );
};

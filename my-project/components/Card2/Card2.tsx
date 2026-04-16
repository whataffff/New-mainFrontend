import Image from "next/image";
import "./Card2.css";
import type { Stair } from "@/lib/stairs";
import Link from "next/link";
import { AppRoutes } from "@/data/routes.data";

const BADGE_OPTIONS: { label: string; className: string }[] = [
  { label: "Хит продаж", className: "badge badge--hit" },
  { label: "Акция", className: "badge badge--sale" },
  { label: "Популярное", className: "badge badge--popular" },
];

interface CardProps {
  stair: Stair;
  index?: number;
}
export function Card2({ stair, index = 0 }: CardProps) {
  const getImageSrc = () => {
    if (!stair.image) return null;
    if (Array.isArray(stair.image)) {
      return stair.image.length > 0 ? stair.image[0] : null;
    }
    return stair.image;
  };

  const imageSrc = getImageSrc();
  const badge = BADGE_OPTIONS[index % BADGE_OPTIONS.length];

  return (
    <div className="cards-container">
      <div className="product-card">
      
        <div className="product-image-wrapper">
          <div className={badge.className}>{badge.label}</div>
          {imageSrc ? (
            <Link  href={`${AppRoutes.PRIVATE}/${stair.id}`}>
            <Image
              src={imageSrc}
              className="product-image"
              alt={stair.name || "Фотография лестницы"}
              fill
              sizes="(max-width: 1280px) 290px, 370px"
            />
            </Link>
          ) : (
            <div
              className="product-image"
              style={{
                background: "#2a2a2a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#999",
                fontSize: "14px",
              }}
            >
              Нет изображения
            </div>
          
          )}
        </div>
      
        <div className="product-title">{stair.name}</div>
        <div className="product-price">{stair.price} ₽ </div>
        <div className="product-buttons">
          <Link href={AppRoutes.CONTACT} className="product-btn contact">
            Связаться с нами
          </Link>
          <Link
            href={`${AppRoutes.PRIVATE}/${stair.id}`}
            className="product-btn details"
          >
            Подробнее
          </Link>
        </div>
      </div>
    </div>
  );
}

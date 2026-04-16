"use client";

import React, { useRef, useCallback, JSX } from "react";
import type { Stair } from "@/lib/stairs";
import Image from "next/image";
import Link from "next/link";
import { AppRoutes } from "@/data/routes.data";
import { ChevronLeft, ChevronRight } from "lucide-react";
import css from "./Similar.module.css";
import { getStairImageSrc } from "@/app/src/hooks/getStairImage";

interface Props {
  similarStairs: Stair[];
}


export const Similar:React.FC<Props> = ({ similarStairs }: Props):JSX.Element | null => {
  const viewportRef = useRef<HTMLDivElement>(null);

  const getScrollStep = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return 0;
    const w = el.offsetWidth;
    const gap = w <= 480 ? 0 : w <= 900 ? 12 : 16;
    const cards = w <= 480 ? 1 : w <= 900 ? 2 : 3;
    const cardWidth = (w - gap * (cards - 1)) / cards;
    return cardWidth + (cards > 1 ? gap : 0);
  }, []);

  const goPrev = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const step = getScrollStep();
    el.scrollBy({ left: -step, behavior: "smooth" });
  }, [getScrollStep]);

  const goNext = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const step = getScrollStep();
    el.scrollBy({ left: step, behavior: "smooth" });
  }, [getScrollStep]);

  if (similarStairs.length === 0) return null;

  return (
    <section className={css.similar}>
      <h2 className={css.similar__title}>Лестницы того же типа</h2>
      <div className={css.similar__carousel}>
        <button
          type="button"
          className={css.similar__btn}
          onClick={goPrev}
          aria-label="Предыдущая"
        >
          <ChevronLeft size={28} />
        </button>

        <div ref={viewportRef} className={css.similar__viewport}>
          <div className={css.similar__track}>
            {similarStairs.map((s) => (
              <div key={s.id} className={css.similar__slide}>
                <Link
                  href={`${AppRoutes.PRIVATE}/${s.id}`}
                  className={css.similar__card}
                >
                  <div className={css.similar__imageWrap}>
                    {getStairImageSrc(s) ? (
                      <Image
                        src={getStairImageSrc(s)!}
                        alt={s.name}
                        fill
                        className={css.similar__image}
                        sizes="(max-width: 900px) 50vw, (max-width: 600px) 85vw, 280px"
                      />
                    ) : (
                      <div className={css.similar__placeholder}>
                        Нет изображения
                      </div>
                    )}
                  </div>
                  <h3 className={css.similar__name}>{s.name}</h3>
                  {s.price && (
                    <p className={css.similar__price}>{s.price} ₽</p>
                  )}
                </Link>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          className={`${css.similar__btn} ${css.similar__btn_next}`}
          onClick={goNext}
          aria-label="Следующая"
        >
          <ChevronRight size={28} />
        </button>
      </div>
    </section>
  );
};

"use client"
import React from "react";
import css from "./Slider.module.css"
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";
import dub from "./buk.webp"
import buk3 from "./kovk.webp"
import ysen from  "./krug.webp"
import metall from "./metall.webp"
import combo from "./combo.webp"
const works = [
  {
    id: 1,
    title: "Лестница из дуба с ковкой",
    desc: "Двухмаршевая лестница, дуб, ограждение с элементами ковки.",
    image:dub
  },
  {
    id: 2,
    title: "Лестница из ясеня",
    desc: "Прямая лестница на косоурах, ясень, тонировка.",
    image: buk3
  },
  {
    id: 3,
    title: "Лестница из бука с поворотом 90°",
    desc: "Угловая лестница, бук, комбинированное ограждение.",
    image: ysen
  },
  {
    id: 4,
    title: "Лестница из лиственницы",
    desc: "Марш с площадкой, лиственница, ковка.",
    image:combo
  },
  {
    id: 5,
    title: "Лестница на металлокаркасе",
    desc: "Металлокаркас, ступени из дуба, современный дизайн.",
    image:metall
  },
];

export const Slider = () => {
      const [slideIndex, setSlideIndex] = React.useState(0);
      const [autoPlay, setAutoPlay] = React.useState(true);
    
      React.useEffect(() => {
        if (!autoPlay) return;
        const t = setInterval(() => {
          setSlideIndex((i) => (i + 1) % works.length);
        }, 5000);
        return () => clearInterval(t);
      }, [autoPlay]);
    
      const goPrev = () => {
      setSlideIndex(prev => 
        prev === 0 ? works.length - 1 : prev - 1)
        setAutoPlay(false);
        setTimeout(() => setAutoPlay(true), 8000);
      };
    
      const goNext = () => {
        setSlideIndex((prev) => prev == works.length - 1 ?  prev = 0 : prev  + 1);
        setAutoPlay(false);
        setTimeout(() => setAutoPlay(true), 8000);
      };
    return (
        <section className={css["about-works"]}>
        <div className={css["about-works__inner"]}>
          <h2 className={css["about-section-title"]}>Примеры наших работ</h2>
          <div className={css["about-slider"]}>
            <button
              type="button"
              className={`${css["about-slider__btn"]} ${css["about-slider__btn_prev"]}`}
              onClick={goPrev}
              aria-label="Предыдущий слайд"
            >
              <ChevronLeft size={28} />
            </button>

            <div className={css["about-slider__track"]}>
              {works.map((work, i) => (
                <div
                  key={work.id}
                  className={`${css["about-slider__slide"]} ${
                    i === slideIndex ? css["about-slider__slide_active"] : ""
                  }`}
                  aria-hidden={i !== slideIndex}
                >
                  <div className={css["about-slider__image-wrap"]}>
                    <Image
                      src={work.image}
                      alt={work.desc}
                      className={css["about-slider__image"]}
                    />
                  </div>
                  <div className={css["about-slider__caption"]}>
                    <h3 className={css["about-slider__caption-title"]}>{work.title}</h3>
                    <p className={css["about-slider__caption-desc"]}>{work.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className={`${css["about-slider__btn"]} ${css["about-slider__btn_next"]}`}
              onClick={goNext}
              aria-label="Следующий слайд"
            >
              <ChevronRight size={28} />
            </button>

          </div>
        </div>
      </section>
    )
}
"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import css from "./new.module.css";
import about from "@/data/assets/block2/about.jpeg";
import works from "@/data/assets/block2/works.jpeg";
import { Button } from "../ui/button";
import { fetchStairs, Stair, StairsViews } from "@/lib/stairs";
import Link from "next/link";
import { AppRoutes } from "@/data/routes.data";
import { ChevronRight } from "lucide-react";

const FILTER_OPTIONS = [
  "Деревянные",
  "Металлические",
  "Комбиниованные",
  "Индивидуальные",
] as const;

const FILTER_TO_TYPE: Record<(typeof FILTER_OPTIONS)[number], string> = {
  Деревянные: StairsViews.WOOD,
  Металлические: StairsViews.STEEL,
  Комбиниованные: StairsViews.COMBO,
  Индивидуальные: StairsViews.STEEL,
};

export const New = () => {
  const [activeFilter, setActiveFilter] = useState<string>(FILTER_OPTIONS[    0]);
  const [stairs, setStairs] = useState<Stair[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setIsLoading(true);
      const data = await fetchStairs();
      if (mounted) {
        setStairs(data);
        setIsLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const filteredStairs = useMemo(() => {
    const type =
      FILTER_TO_TYPE[activeFilter as (typeof FILTER_OPTIONS)[number]];
    const filtered = stairs.filter((item) => item.type === type).slice(0, 2);
    return filtered.length > 0 ? filtered : stairs.slice(0, 2);
  }, [activeFilter, stairs]);

  const isIndividual = activeFilter === "Индивидуальные";

  return (
    <section className={css.section}>
      <div className={css.container}>
        <div className={css.left}>
          <div className={css.block}>
            <h2 className={css.heading}>О нас</h2>
            <Link href={`${AppRoutes.ABOUT}`}>
              <div className={css.imageWrapper}>
                <Image
                  src={about}
                  alt="Фотография"
                  className={css.image}
                  sizes="(max-width: 480px) 100vw, (max-width: 966px) 100vw, (max-width: 1225px) 100vw, 370px"
                  priority
                  
                  width={200}
                  height={200}
                />
              </div>
            </Link>
            <p className={css.blockAboutTagline}>
              {" "}
              Без компромиссов, с гарантией
            </p>
          </div>

          <div className={css.blockProjects}>
            <h2 className={css.heading}>Наши проекты</h2>
            <div className={css.imageWrapperProjects}>
              <Link href={`${AppRoutes.PROJECTS}`}>
                <Image
                  src={works}
                  alt="Проект"
                  className={css.image}
                  sizes="(max-width: 480px) 100vw, (max-width: 966px) 100vw, (max-width: 1225px) 100vw, 380px"
                />
              </Link>
            </div>
          </div>
        </div>

        <div className={css.right}>
          <p className={css.text}>
            Производим бесплатный замер и делаем лестницы под ключ по лучшей
            цене. Работающие у нас мастера обладают большим производственным
            опытом.
          </p>
          <Link href={AppRoutes.CONTACT}>
            <Button variant="default" size="section2" style={{ width: 180 }}>
              Заказать замер
            </Button>
          </Link>

          <div className={css.filterButtons}>
            {FILTER_OPTIONS.map((label) => (
              <button
                key={label}
                type="button"
                className={`${css.filterBtn} ${activeFilter === label ? css.filterBtnActive : ""}`}
                onClick={() => setActiveFilter(label)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className={css.productCards}>
            {isIndividual ? (
              <Link href={AppRoutes.CONTACT} className={css.individualCard}>
                <div className={css.individualCardContent}>
                  <h3 className={css.individualCardTitle}>
                    Индивидуальный проект лестницы
                  </h3>
                  <p className={css.individualCardText}>
                    Опишите задачу, мы спроектируем и изготовим лестницу под ваши
                    размеры и интерьер. Бесплатный замер и подробная консультация.
                  </p>
                  <Button variant="default" size="section2">
                    Оставить заявку
                  </Button>
                </div>
              </Link>
            ) : isLoading ? (
              <p>Загружаем лестницы...</p>
            ) : (
              filteredStairs.map((stair) => (
                <div key={stair.id} className={css.productCard}>
                  <div className={css.productImageWrapper}>
                    {(() => {
                      let imageSrc = null;
                      if (stair.image) {
                        if (Array.isArray(stair.image)) {
                          imageSrc =
                            stair.image.length > 0 ? stair.image[0] : null;
                        } else {
                          imageSrc = stair.image;
                        }
                      }

                      return imageSrc ? (
                        <Image
                          src={imageSrc}
                          alt={stair.name}
                          fill
                          className={css.productImage}
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      ) : (
                        <div
                          className={css.productImage}
                          style={{
                            background: "#2a2a2a",
                            minHeight: 220,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#999",
                            fontSize: "14px",
                          }}
                        >
                          Нет изображения
                        </div>
                      );
                    })()}
                  </div>
                  <h3 className={css.productName}>{stair.name}</h3>
                  <p className={css.productDesc}>
                    {" "}
                      Срок изготовление 1-2 месяца. Бесплатный замер
                    Качественная древесина.
                  </p>
                  <div className={css.productButtons}>
                    <Link href={`${AppRoutes.CONTACT}`} >
                    <Button variant="default" size="section2">
                      Связаться
                    </Button>
                    </Link>
                    <Link
                      href={`${AppRoutes.PRIVATE}/${stair.id}`}
                      className={css.productBtnOutline}
                    >
                      Подробнее
                    </Link>
                  </div>
                  <Link
                    href={`${AppRoutes.IndividualCATALOG}/${stair.type}`}
                    className={css.productCardLink}
                  >
                    <ChevronRight
                      className={css.productCardLinkIcon}
                      size={18}
                    />
                    <span>Показать больше</span>
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

"use server"
import Image from "next/image";
import css from "./Numbers.module.css";
import Motion from "@/components/ui/motion/Motion";
import photo from "@/public/stairsFinaly/combo4/combo41.webp"
export async function advantages () {
  return [
  {
    id: 1,
    text: "Проектируем и изготавливаем лестницы на любой вкус",
  },
  {
    id: 2,
    text: "Бесплатный замер и расчёт, прозрачные сроки и цены.",
  },
  {
    id: 3,
    text: "Изготовление четко в сроки. Собственное производство.",
  },
  {
    id: 4,
    text: "Замер, проект, изготовление, доставка и монтаж.",
  },
];
}
export async function Numbers() {
  const data = await advantages()
  return (
    <Motion duration={1.2} y={105}>
      <section className={css["container"]}>
        <section className={css["page-block"]}>
          {data.map((item, idx) => (
            <div key={idx} className={css["number-card-block"]}>
              <div className={css["number"]}>{`${0}${item.id}`}</div>
              <div className={css["text"]}>{item.text}</div>
            </div>
          ))}
        </section>

        <div className={css["photo-block"]}>
          <Image
            src={photo}
            priority
            alt="Описание фотографии"
            className={css["photo"]}
          />
        </div>
      </section>
    </Motion>
  );
};

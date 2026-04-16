import { Fragment } from "react";
import css from "./WhyChooseUs.module.css";
import rass from "@/public/whyus/rassrochka.webp";
import exp from "@/public/whyus/exp.webp";
import dogovor from "@/public/whyus/dogovor.webp";
import project from "@/public/whyus/project.webp";
import Image from "next/image";

const sections = [
  {
    id: 1,
    title: "16 + ",
    text: "лет опыта",
    Icon: exp,
  },
  {
    id: 2,
    title: "500+",
    text: "Выполненных работ",
    Icon: project,
  },
  {
    id: 3,
    title: "30-60 дней",
    text: "срок изготовления",
    Icon: rass,
  },
  {
    id: 4,
    title: "Гарантия по договору",
    text: "",
    Icon: dogovor,
  },
];

export const WhyChooseUs = () => {
  return (
    <section className={css["why-choose-us"]}>
      <h2 className={css["why-choose-us__title"]}>Почему выбирают нас</h2>
      <div className={css["why-choose-us__row"]}>
        {sections.map((item, index) => (
          <Fragment key={item.id}>
            {index > 0 && <div className={css["why-choose-us__divider"]} aria-hidden="true" />}
            <div className={css["why-choose-us__section"]}>
              <span className={css["why-choose-us__icon"]} aria-hidden="true">
               <Image src={item.Icon} alt="иконка" sizes="50" priority={false} />
              </span>
              <div className={css["why-choose-us__section-content"]}>
                <h3 className={css["why-choose-us__section-title"]}>{item.title}</h3>
                <p className={css["why-choose-us__section-text"]}>{item.text}</p>
              </div>
            </div>
              
          </Fragment>
        ))}
      </div>
    </section>
  );
};
"use server"
import Image from "next/image";
import "./Project.css";
import middle from "./middle.jpeg";

type ProjectCard = {
  id: number;
  topText: string;
  bottomText: string;
};

async function getProjectCards(): Promise<ProjectCard[]> {
  return [
  {
    id: 1,
    topText: "15 лет опыта",
    bottomText: " лет изготавливаем лестницы из дерева под заказ",
  },
  {
    id: 2,
    topText: "500+ проектов",
    bottomText: "реализованных проектов в Липецке и области",
  },
  {
    id: 3,
    topText: "30–60 дней",
    bottomText: "дней средний срок от замера до монтажа",
  },
  {
    id: 4,
    topText: "100%",
    bottomText: "натуральная древесина: дуб, ясень, бук, лиственница",
  },
  ];
}

export async function Project() {
  const cards = await getProjectCards();

  return (
    <section className="middle">
      <div className="middle__photo">
        <Image
          src={middle}
          alt="Лестница"
          className="middle__img"
        />
      </div>
      <div className="middle__cards">
        {cards.map((card) => (
          <div key={card.id} className="middle-card">
            <div className="middle-card__top">
              <span className="middle-card__number">{card.topText}</span>
            </div>
            <p className="middle-card__bottom">{card.bottomText}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
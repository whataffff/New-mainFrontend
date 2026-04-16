import css from "./catalogDescription.module.css"
interface Props {
  type: string;
}
const stair = "Лecтницы выполненые из" as const;
const TITLEDESCRIPTION: Record<string, string> = {
  WOOD: `${stair} дерева`,
  STEEL: `${stair} металла`,
  ALL: "Все лестницы",
  COMBO: `Комбинированные лестницы`
};

const DESCRIPTIONS: Record<string, string> = {
  WOOD: "Лестницы из дерева — натуральная красота и тепло уюта вашего дома. Надежность и долговечность обеспечат древесные породы высокого качества, такие как дуб и бук.",
  STEEL: "Лестницы из стали — современный и прочный выбор для вашего интерьера. Этот материал гарантирует долговечность, устойчивость к нагрузкам и стильный внешний вид.",
  ALL: "Наши лестницы — идеальное сочетание дерева и стали, объединяющее прочность и изящество. Выберите оптимальный вариант, подходящий именно для вашего дома.",
  COMBO: "Комбинированные лестницы соединяют в себе лучшие свойства дерева и металла, обеспечивая уникальный дизайн, прочность и комфорт использования."
};



export const Description = ({ type }: Props) => {
const description = DESCRIPTIONS[type] || "";
  const title = TITLEDESCRIPTION[type] || "";
  return (
    <div className={css.wrapper}>
      <h2 className={css.title}>{title}</h2>
      <h5 className={css.descriptionText}>{description}</h5>
    </div>
  );
};
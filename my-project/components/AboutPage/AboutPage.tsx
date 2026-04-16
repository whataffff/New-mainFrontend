
import "./AboutPage.css";
import { Button } from "../ui/button";
import dynamic from "next/dynamic";
import { Numbers } from "./Numbers/Numbers";
import Link from "next/link";
import { AppRoutes } from "@/data/routes.data";

const DynamicSlider = dynamic(
  () => import("./Slider/Slider").then((m) => ({ default: m.Slider })),
  { ssr: true, loading: () => <div style={{ minHeight: 200 }} aria-hidden /> }
);

export function AboutPage() {
  return (
    <>
      <h1 className="text_inner">О нас</h1>
      <Numbers />
      <DynamicSlider />

      <section className="about-cta">
        <div className="about-cta__inner">
          <h2 className="about-cta__title">Готовы обсудить ваш проект?</h2>
          <p className="about-cta__text">
            Оставьте заявку — перезвоним, сделаем замер и рассчитаем стоимость.
          </p>
          <Link href={`${AppRoutes.CONTACT}`}>
          <Button size="section2" variant="default">
            Оставить заявку
          </Button>
          </Link>
        </div>
      </section>
    </>
  );
}

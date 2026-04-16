import { AboutPage } from "@/components/AboutPage/AboutPage";
import { getSeoMetadata } from "@/lib/roboto";

export const metadata = getSeoMetadata({
  title: "О нас",
  description:
    "Лестницы 48 — производство и монтаж лестниц в Липецке. Деревянные, металлические и комбинированные лестницы под ключ. Бесплатный замер, гарантия качества.",
  path: "/about",
});

export default function About() {
  return (
    <section>
      <AboutPage />
    </section>
  );
}
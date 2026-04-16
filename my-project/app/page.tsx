import dynamic from "next/dynamic";
import { MainPage } from "@/components/main/Main";
import { getSeoMetadata } from "@/lib/roboto";

export const metadata = getSeoMetadata({
  title: "Лестницы под ключ для частных домов",
  description:
    "Изготовление лестниц в Липецке: дерево и металл. Бесплатный замер, лестницы под ключ. Деревянные, металлические, комбинированные лестницы на заказ — Лестницы 48.",
  path: "/",
});

const DynamicNew = dynamic(
  () => import("@/components/new/New").then((m) => ({ default: m.New })),
  { ssr: true, loading: () => <div style={{ minHeight: 200 }} aria-hidden /> }
);

const DynamicWhyChooseUs = dynamic(
  () => import("@/components/main/WhyChooseUs/WhyChooseUs").then((m) => ({ default: m.WhyChooseUs })),
  { ssr: true }
);

const DynamicBottom = dynamic(
  () => import("@/components/main/Bottom/Bottom").then((m) => ({ default: m.Bottom })),
  { ssr: true, loading: () => <div style={{ minHeight: 200 }} aria-hidden /> }
);



export default function Home() {
  return (
    <>
      <MainPage />
      <DynamicNew />
      <DynamicWhyChooseUs />
      <DynamicBottom />
    </>
  );
}

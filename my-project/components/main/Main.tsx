"use server"
import Image from "next/image";
import { Button } from "@/components/ui/button";
import css from "./main.module.css";
import Link from "next/link";
import { AppRoutes } from "@/data/routes.data";
import welcomeBg from "@/public/main.webp";

type MainContent = {
  title: string;
  subtitle: string;
  ctaLabel: string;
};

async function getMainContent(): Promise<MainContent> {
  return {
    title: "Лестницы под ключ для частных домов",
    subtitle: "Из дерева и из металла",
    ctaLabel: "Связаться с нами",
  };
}

export async function MainPage() {
  const content = await getMainContent();

  return (
    <main className={css["main"]}>
      <section className={css["welcome"]}>
        <Image
          src={welcomeBg}
          alt="Лестница из дерева и металла — изготовление под ключ в Липецке"
          fill
          priority
          sizes="100vw"
          className={css["welcome__bg"]}
          placeholder="blur"
        />
        <div className={css["container"]}>
          <div className={css["welcome__wrap"]}>
            <h1 className={css["welcome__title"]}>
              {content.title}
            </h1>
            <h5 className={css["welcome__desc"]}>{content.subtitle}</h5>
            <Link href={AppRoutes.CONTACT}>
              <Button variant="default" size="main">
                {content.ctaLabel}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
import dynamic from "next/dynamic";
import { Works } from "@/components/Project/Works";
import { getSeoMetadata } from "@/lib/roboto";

const Project = dynamic(
  () => import("@/components/Project/Project").then((m) => m.Project)
);
const Gallery = dynamic(
  () => import("@/components/Project/Gallery/Gallery").then((m) => m.Gallery)
);
const Bottom = dynamic(
  () => import("@/components/main/Bottom/Bottom").then((m) => m.Bottom)
);

export const metadata = getSeoMetadata({
  title: "Наши проекты",
  description:
    "Реализованные проекты лестниц от Лестницы 48: деревянные, металлические, комбинированные. Фото и описания. Липецк и область.",
  path: "/project",
});

export default function ProjectPage() {
  return (
    <>
      <Works />
      <Project />
      <Gallery />
      <Bottom />
    </>
  );
}

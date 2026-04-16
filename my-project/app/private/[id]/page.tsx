import dynamic from "next/dynamic";
import { fetchStairs } from "@/lib/stairs";
import { notFound } from "next/navigation";
import { PrivateCard } from "@/components/PrivateCard/PrivateCard";
import { Similar } from "@/components/PrivateCard/Similar/Similar";

const DynamicBottom = dynamic(
  () => import("@/components/main/Bottom/Bottom").then((m) => ({ default: m.Bottom })),
  { ssr: true, loading: () => <div style={{ minHeight: 200 }} aria-hidden /> }
);

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function IndividualPage({ params }: PageProps) {
  const { id } = await params;
  const stairs = await fetchStairs();
  const stair = stairs.find((s) => String(s.id) === id);
  const similarStairs = stairs.filter(
    (s) => s.type !== "ALL" && s.type === stair?.type && s.id !== stair?.id
  );

  if (!stair) {
    notFound();
  }

 

  return (
    <>
      <PrivateCard stair={stair} />
      <Similar similarStairs={similarStairs} />
      <DynamicBottom />
    </>
  );
}

"use client";

import "./catalog.css";
import { FC, useState, useMemo, useEffect } from "react";
import { Description } from "./catalogDescription/catalogDescription";
import { Card2 } from "../Card2/Card2";
import { AppRoutes } from "@/data/routes.data";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { fetchStairs, type Stair } from "@/lib/stairs";

const DynamicBottom = dynamic(
  () => import("@/components/main/Bottom/Bottom").then((m) => ({ default: m.Bottom })),
  { ssr: true, loading: () => <div style={{ minHeight: 200 }} aria-hidden /> }
);

interface Props {
  filterType?: string;
}

const RenderStairsByType: FC<Props> = ({ filterType }) => {
  const INITIAL_COUNT = 9;
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [stairs, setStairs] = useState<Stair[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const path = AppRoutes.CATALOG.slice(AppRoutes.CATALOG.lastIndexOf(`/`) + 1);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setIsLoading(true);
      const data = await fetchStairs();
      if (mounted) {
        setStairs(data);
        setIsLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const filteredStairs = useMemo(
    () =>
      filterType === path || !filterType
        ? stairs
        : stairs.filter((stair) => stair.type === filterType),
    [filterType, path, stairs]
  );

  const visibleStairs = filteredStairs.slice(0, visibleCount);
  const hasMore = visibleCount < filteredStairs.length;


  const handleLoadMore = () => {
    if (hasMore) {
      setVisibleCount(filteredStairs.length);
    } else {
      setVisibleCount((prev) => prev + INITIAL_COUNT);
    }
  };

  return (
    <div className="container">
      <Description type={filterType ?? ""} />
      {isLoading && <p>Загружаем лестницы...</p>}
      {!isLoading && filteredStairs.length === 0 && <p>Лестницы не найдены.</p>}
      {visibleStairs.map((stair, index) => (
        <div key={stair.id}>
          <Card2 stair={stair} index={index} />
        </div>
      ))}
      {hasMore && (
        <div className="catalog-load-more-wrap">
          <Button
            type="button"
            onClick={handleLoadMore}
            variant="default"
            size="section2"
            aria-label="Смотреть больше"
          >
            Смотреть больше
          </Button>
        </div>
      )}
      <DynamicBottom />
    </div>
  );
};

export default RenderStairsByType;
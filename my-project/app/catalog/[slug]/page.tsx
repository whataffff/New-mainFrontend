
"use client";

import React, { Suspense } from "react";
import { useParams } from "next/navigation";
import { Loader } from "@/components/ui/Loader";

const RenderStairsByType = React.lazy(
  () => import("@/components/catalog/Catalog"),
);

export default function CatalogPage() {
  const params = useParams();
  const type = Array.isArray(params.slug) ? params.slug[0] : params.slug;

  return (
    <div>
        <Suspense fallback={<div><Loader/></div>}>
          <RenderStairsByType filterType={type} />
        </Suspense>
      </div>
  );
}

"use client";

import dynamic from "next/dynamic";
import { MapFallback } from "./map-fallback";

const CityMapScene = dynamic(() => import("./city-map-scene"), {
  ssr: false,
  loading: () => <MapFallback />,
});

export function MapVisual({ className }: { className?: string }) {
  return (
    <div className={className ?? "h-full w-full"}>
      <CityMapScene />
    </div>
  );
}

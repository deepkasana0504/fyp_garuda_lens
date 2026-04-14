"use client";

import { useState } from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function SatelliteSplitView({
  beforeUrl,
  afterUrl,
}: {
  beforeUrl?: string | null;
  afterUrl?: string | null;
}) {
  const [position, setPosition] = useState(50);

  if (!beforeUrl || !afterUrl) {
    return (
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Split View</CardTitle>
            <CardDescription>Run an analysis from the map page to load before and after scene previews.</CardDescription>
          </div>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Before / After Split View</CardTitle>
          <CardDescription>Compare signed Planetary Computer previews with a draggable reveal slider.</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative h-[460px] overflow-hidden rounded-[28px] border border-border bg-[#0f1720]">
          <img src={beforeUrl} alt="Before satellite image" className="absolute inset-0 h-full w-full object-contain" />
          <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${position}%` }}>
            <img src={afterUrl} alt="After satellite image" className="h-full w-full object-contain" />
          </div>
          <div className="absolute inset-y-0 z-10 w-1 bg-white shadow" style={{ left: `${position}%` }} />
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="mt-4 w-full"
        />
        <div className="mt-3 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-muted">
          <span>Before</span>
          <span>After</span>
        </div>
      </CardContent>
    </Card>
  );
}

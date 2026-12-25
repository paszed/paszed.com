"use client";

import { useFeedbackContent } from "@/i18n/locale-provider";
import { useEffect, useRef, useState } from "react";

import { MediaErrorBoundary } from "@/ui/feedback/media-error-boundary";
import { Card } from "@/ui";
import { LoadingState } from "@/ui/feedback/loading-state";
import { LoadingSkeleton } from "@/ui/feedback/loading-skeleton";
import type { SpecHardwareItem } from "../../types";
import dynamic from "next/dynamic";

function HardwareLoading() {
  const copy = useFeedbackContent();

  return (
    <LoadingState
      label={copy.loadingModel}
      className="absolute inset-0 border-0 bg-transparent"
    />
  );
}

const HardwareScene = dynamic(
  () => import("./hardware-scene").then((module) => module.HardwareScene),
  {
    ssr: false,
    loading: () => <HardwareLoading />,
  },
);

type HardwareCardProps = SpecHardwareItem;

export function HardwareCard({
  name,
  detail,
  description,
  model,
  modelScale,
  modelPosition,
  modelRotation,
}: HardwareCardProps) {
  const copy = useFeedbackContent();
  const previewRef = useRef<HTMLDivElement>(null);
  const [shouldLoadModel, setShouldLoadModel] = useState(false);

  useEffect(() => {
    if (!model || shouldLoadModel) return;

    const element = previewRef.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setShouldLoadModel(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;

        setShouldLoadModel(true);
        observer.disconnect();
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [model, shouldLoadModel]);

  return (
    <Card className="group">
      <div
        ref={previewRef}
        className="relative aspect-[4/3] min-h-44 overflow-hidden sm:min-h-64 border-b border-border bg-background"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,rgba(128,128,128,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.12)_1px,transparent_1px)] [background-size:32px_32px]"
        />

        {model && shouldLoadModel ? (
          <MediaErrorBoundary key={model}>
            <HardwareScene
              src={model}
              scale={modelScale}
              position={modelPosition}
              rotation={modelRotation}
            />
          </MediaErrorBoundary>
        ) : (
          model ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="sr-only">{copy.deferredModel}</span>
              <LoadingSkeleton className="h-1/2 w-1/2" />
            </div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-sm text-fg-muted">
              {copy.previewUnavailable}
            </div>
          )
        )}
      </div>

      <div className="p-4 sm:p-6">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-fg-muted">
          {detail}
        </p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-fg">
          {name}
        </h3>
        <p className="mt-2 text-sm leading-6 text-fg-secondary">
          {description}
        </p>
      </div>
    </Card>
  );
}

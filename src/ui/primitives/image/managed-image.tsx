"use client";

import Image, { type ImageProps } from "next/image";
import { useFeedbackContent } from "@/i18n/locale-provider";
import { useState } from "react";
import { cn } from "@/lib/utils";

type ImageState = "loading" | "ready" | "failed";

interface ManagedImageProps extends ImageProps {
  unavailableLabel?: string;
}

function ImageContent({
  alt,
  className,
  onLoad,
  onError,
  unavailableLabel,
  ...props
}: ManagedImageProps) {
  const content = useFeedbackContent();
  const [state, setState] = useState<ImageState>("loading");

  return (
    <Image
      {...props}
      alt={alt}
      className={cn("ui-managed-image", className)}
      data-image-state={state}
      title={state === "failed" ? (unavailableLabel ?? content.imageUnavailable) : props.title}
      onLoad={(event) => {
        setState("ready");
        onLoad?.(event);
      }}
      onError={(event) => {
        setState("failed");
        onError?.(event);
      }}
    />
  );
}

export function ManagedImage(props: ManagedImageProps) {
  const source = typeof props.src === "string"
    ? props.src
    : "default" in props.src
      ? props.src.default.src
      : props.src.src;

  return <ImageContent key={source} {...props} />;
}

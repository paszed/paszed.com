"use client";

import { Component, type ReactNode } from "react";
import { useFeedbackContent } from "@/i18n/locale-provider";
import { Button } from "@/ui/primitives/button";

interface MediaErrorBoundaryProps {
  children: ReactNode;
  label?: string;
  onRetry?: () => void;
}

class MediaBoundary extends Component<
  MediaErrorBoundaryProps & { label: string; retryLabel: string },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <div role="status" className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-background p-6 text-center">
        <p className="text-sm text-fg-secondary">
          {this.props.label}
        </p>
        <Button variant="secondary" onClick={() => {
          this.props.onRetry?.();
          this.setState({ failed: false });
        }}>
          {this.props.retryLabel}
        </Button>
      </div>
    );
  }
}

export function MediaErrorBoundary(props: MediaErrorBoundaryProps) {
  const copy = useFeedbackContent();

  return (
    <MediaBoundary
      {...props}
      label={props.label ?? copy.previewUnavailable}
      retryLabel={copy.retry}
    />
  );
}

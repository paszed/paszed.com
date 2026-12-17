"use client";

import { Component, type ReactNode } from "react";

interface OptionalFeatureBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export class OptionalFeatureBoundary extends Component<
  OptionalFeatureBoundaryProps,
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed
      ? this.props.fallback ?? null
      : this.props.children;
  }
}

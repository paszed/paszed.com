"use client";

import { Suspense, useCallback, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { useFeedbackContent } from "@/i18n/locale-provider";
import { LoadingState } from "@/ui/feedback/loading-state";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { MediaErrorBoundary } from "@/ui/feedback/media-error-boundary";
import { HardwareModel } from "./hardware-model";
import { supportsWebGL } from "./webgl-support";

interface HardwareSceneProps {
  src: string;
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
}

function HardwareSceneContent({
  src,
  scale,
  position,
  rotation,
}: HardwareSceneProps) {
  const copy = useFeedbackContent();
  const reducedMotion = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [supported] = useState(supportsWebGL);
  const onReady = useCallback(() => setReady(true), []);

  if (!supported) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-background p-6 text-center text-sm text-fg-secondary">
        {copy.previewUnavailable}
      </div>
    );
  }

  return (
    <div className="absolute inset-0">
      {!ready && (
        <LoadingState
          label={copy.loadingModel}
          className="pointer-events-none absolute inset-0 border-0 bg-transparent"
        />
      )}
      <Canvas
        fallback={
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-background p-6 text-center text-sm text-fg-secondary">
            {copy.previewUnavailable}
          </div>
        }
        dpr={[1, 2]}
        camera={{ position: [3, 2, 4], fov: 35 }}
        gl={{ alpha: true, antialias: true }}
        className="!absolute inset-0 [@media(pointer:coarse)]:pointer-events-none"
      >
        <ambientLight intensity={1.6} />
        <directionalLight position={[4, 5, 3]} intensity={3.2} />
        <directionalLight position={[-4, 2, -2]} intensity={1.4} />
        <directionalLight position={[0, -2, 4]} intensity={0.8} />

        <Suspense fallback={null}>
          <HardwareModel
            src={src}
            scale={scale}
            position={position}
            rotation={rotation}
            onReady={onReady}
          />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
          autoRotate={!reducedMotion}
          autoRotateSpeed={0.55}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={(Math.PI * 2) / 3}
        />
      </Canvas>
    </div>
  );
}

export function HardwareScene(props: HardwareSceneProps) {
  return (
    <MediaErrorBoundary
      key={props.src}
      onRetry={() => useGLTF.clear(props.src)}
    >
      <HardwareSceneContent {...props} />
    </MediaErrorBoundary>
  );
}

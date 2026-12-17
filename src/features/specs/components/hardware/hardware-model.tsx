"use client";

import { useEffect } from "react";
import { Bounds, Center, useGLTF } from "@react-three/drei";

interface HardwareModelProps {
  src: string;
  onReady?: () => void;
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
}

export function HardwareModel({
  src,
  onReady,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: HardwareModelProps) {
  const { scene } = useGLTF(src);

  useEffect(() => {
    onReady?.();
  }, [scene, onReady]);

  return (
    <Bounds fit clip observe margin={1.5}>
      <Center>
        <primitive
          object={scene}
          scale={scale}
          position={position}
          rotation={rotation}
        />
      </Center>
    </Bounds>
  );
}


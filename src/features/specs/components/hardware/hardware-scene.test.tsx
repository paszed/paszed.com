import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { HardwareScene } from "./hardware-scene";

const { supportsWebGLMock } = vi.hoisted(() => ({
  supportsWebGLMock: vi.fn(() => true),
}));

vi.mock("./webgl-support", () => ({
  supportsWebGL: supportsWebGLMock,
}));

beforeEach(() => {
  supportsWebGLMock.mockReturnValue(true);
});

const modelMock = vi.fn();
const clearModelMock = vi.fn();
let modelFailed = false;
const { reducedMotionMock } = vi.hoisted(() => ({
  reducedMotionMock: vi.fn(() => false),
}));

vi.mock("@/hooks/use-reduced-motion", () => ({
  useReducedMotion: reducedMotionMock,
}));

vi.mock("@react-three/fiber", () => ({
  Canvas: ({ children, dpr, camera, gl, className }: {
    children: React.ReactNode;
    dpr: number[];
    camera: { position: number[]; fov: number };
    gl: { alpha: boolean; antialias: boolean };
    className: string;
  }) => (
    <div
      data-testid="canvas"
      data-dpr={JSON.stringify(dpr)}
      data-camera={JSON.stringify(camera)}
      data-gl={JSON.stringify(gl)}
      className={className}
    >
      {children}
    </div>
  ),
}));

vi.mock("@react-three/drei", () => ({
  useGLTF: {
    clear: (src: string) => {
      clearModelMock(src);
      modelFailed = false;
    },
  },
  Html: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  OrbitControls: (props: {
    enableZoom: boolean;
    enablePan: boolean;
    enableDamping: boolean;
    dampingFactor: number;
    autoRotate: boolean;
    autoRotateSpeed: number;
    minPolarAngle: number;
    maxPolarAngle: number;
  }) => (
    <div data-testid="orbit-controls" data-config={JSON.stringify(props)} />
  ),
}));

vi.mock("./hardware-model", () => ({
  HardwareModel: (props: {
    src: string;
    scale?: number;
    position?: [number, number, number];
    rotation?: [number, number, number];
  }) => {
    if (modelFailed) throw new Error("Model loading failed");
    modelMock(props);
    return <div data-testid="hardware-model" data-src={props.src} />;
  },
}));

describe("HardwareScene", () => {
  it("renders the fallback without mounting Canvas when WebGL is unavailable", () => {
    supportsWebGLMock.mockReturnValue(false);
    modelMock.mockClear();

    render(<HardwareScene src="/models/mac-mini.glb" />);

    expect(screen.getByText("Preview unavailable")).toBeInTheDocument();
    expect(screen.queryByTestId("canvas")).not.toBeInTheDocument();
    expect(screen.queryByText("Loading 3D model…")).not.toBeInTheDocument();
    expect(modelMock).not.toHaveBeenCalled();
  });


  it("disables automatic rotation when reduced motion is requested", () => {
    reducedMotionMock.mockReturnValueOnce(true);

    render(<HardwareScene src="/models/mac-mini.glb" />);

    const controls = JSON.parse(
      screen.getByTestId("orbit-controls").getAttribute("data-config") ?? "null",
    );

    expect(controls.autoRotate).toBe(false);
  });

  it("configures the canvas, lighting, and orbit controls", () => {
    const { container } = render(<HardwareScene src="/models/mac-mini.glb" />);

    const canvas = screen.getByTestId("canvas");
    expect(JSON.parse(canvas.getAttribute("data-dpr") ?? "null")).toEqual([1, 2]);
    expect(JSON.parse(canvas.getAttribute("data-camera") ?? "null")).toEqual({
      position: [3, 2, 4],
      fov: 35,
    });
    expect(JSON.parse(canvas.getAttribute("data-gl") ?? "null")).toEqual({
      alpha: true,
      antialias: true,
    });
    expect(canvas).toHaveClass("!absolute", "inset-0");
    expect(container.querySelectorAll("ambientlight")).toHaveLength(1);
    expect(container.querySelectorAll("directionallight")).toHaveLength(3);

    const controls = JSON.parse(
      screen.getByTestId("orbit-controls").getAttribute("data-config") ?? "null",
    );
    expect(controls).toEqual({
      enableZoom: false,
      enablePan: false,
      enableDamping: true,
      dampingFactor: 0.08,
      autoRotate: true,
      autoRotateSpeed: 0.55,
      minPolarAngle: Math.PI / 3,
      maxPolarAngle: (Math.PI * 2) / 3,
    });
  });

  it("forwards model configuration to HardwareModel", () => {
    const position: [number, number, number] = [1, 2, 3];
    const rotation: [number, number, number] = [0, 1, 0];

    render(
      <HardwareScene
        src="/models/display.glb"
        scale={1.25}
        position={position}
        rotation={rotation}
      />,
    );

    expect(screen.getByTestId("hardware-model")).toHaveAttribute(
      "data-src", "/models/display.glb",
    );
    expect(modelMock).toHaveBeenCalledWith({
      onReady: expect.any(Function),
      src: "/models/display.glb",
      scale: 1.25,
      position,
      rotation,
    });
  });

  it("removes the loading state when the model becomes ready", () => {
    render(<HardwareScene src="/models/mac-mini.glb" />);

    expect(screen.getByText("Loading 3D model…")).toBeInTheDocument();

    act(() => {
      modelMock.mock.lastCall?.[0].onReady();
    });

    expect(screen.queryByText("Loading 3D model…")).not.toBeInTheDocument();
  });

  it("clears the failed model cache before retrying", () => {
    modelFailed = true;
    clearModelMock.mockClear();

    try {
      render(<HardwareScene src="/models/mac-mini.glb" />);

      expect(screen.getByText("Preview unavailable")).toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "Try again" }));

      expect(clearModelMock).toHaveBeenCalledExactlyOnceWith("/models/mac-mini.glb");
      expect(screen.getByTestId("hardware-model")).toBeInTheDocument();
      expect(screen.queryByText("Preview unavailable")).not.toBeInTheDocument();
    } finally {
      modelFailed = false;
    }
  });

});

"use client";

import { useEffect, useState } from "react";
import { ShaderGradient, ShaderGradientCanvas } from "@shadergradient/react";

type ShaderCanvasProps = {
  preset: "water" | "aura";
  calm?: boolean;
};

export default function ShaderCanvas({ preset, calm = false }: ShaderCanvasProps) {
  const [ready, setReady] = useState(false);
  const water = preset === "water";

  useEffect(() => {
    let frames = 0;
    let id = 0;
    const tick = () => {
      frames += 1;
      if (frames >= 2) setReady(true);
      else id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      className="absolute inset-0"
      style={{
        opacity: ready ? 1 : 0,
        transition: "opacity .6s var(--ease-settle, cubic-bezier(.22, 1, .36, 1))",
      }}
      aria-hidden="true"
    >
      <ShaderGradientCanvas
        lazyLoad={false}
        pixelDensity={1}
        fov={45}
        pointerEvents="none"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <ShaderGradient
          control="props"
          type={water ? "waterPlane" : "plane"}
          color1="#0a211e"
          color2="#2a8f85"
          color3="#56d4cf"
          grain="off"
          animate="on"
          uSpeed={calm ? 0.04 : 0.08}
          uStrength={water ? 2 : 1.3}
          uDensity={water ? 1.2 : 1.1}
          uFrequency={water ? 5.5 : 2.2}
          uAmplitude={water ? 1 : 0.45}
          uTime={0}
          shader="defaults"
          lightType="3d"
          brightness={1.1}
          reflection={0.12}
          cAzimuthAngle={180}
          cPolarAngle={90}
          cDistance={water ? 4.2 : 3.6}
          cameraZoom={1}
          enableTransition={false}
        />
      </ShaderGradientCanvas>
    </div>
  );
}

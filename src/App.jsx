import { Canvas } from "@react-three/fiber";

import { Leva } from "leva";
import { useState } from "react";
import { WebGPURenderer } from "three/webgpu";
import { Experience } from "./components";

function App() {
  const [frameloop, setFrameloop] = useState("never");
  return (
    <>
      <Leva collapsed />
      <Canvas
        shadows
        camera={{ position: [0, 0, 5], fov: 75 }}
        frameloop={frameloop}
        flat
        gl={(canvas) => {
          const renderer = new WebGPURenderer({
            canvas,
            powerPreference: "high-performance",
            antialias: true,
            alpha: false,
            stencil: false,
            shadowMap: true,
          });
          renderer.init().then(() => {
            setFrameloop("always");
          });
          return renderer;
        }}
      >
        <color attach="background" args={["#333"]} />

        <Experience />
      </Canvas>
    </>
  );
}

export default App;

import { useMemo, useEffect, useState } from "react";
import { extend } from "@react-three/fiber";
import {
  mx_worley_noise_float,
  vec4,
  uv,
  normalLocal,
  uniform,
  color,
  time,
  smoothstep,
  cameraPosition,
  positionWorld,
  normalWorld,
  dot,
} from "three/tsl";
import { MeshStandardNodeMaterial } from "three/webgpu";
import { GodrayBuilder } from "./GodrayBuilder";

extend({ MeshStandardNodeMaterial });

const Godray = ({ settings = {}, debug = false, ...props }) => {
  const [
    {
      position = [0.3, 4.9, -6.7],
      rotation = [-0.68, 0, 0],
      color: godrayColor = "#c7b99c",
      timeSpeed = 0.08,
      noiseScale = 4.7,
      topRadius = 3.1,
      bottomRadius = 2,
      height = 14.5,
      smoothBottom = 0.34,
      smoothTop = 0.57,
      powerFresnel = 3.3,
    },
    setSettings,
  ] = useState(settings);

  const { nodes, uniforms } = useMemo(() => {
    const uniforms = {
      noiseScale: uniform(noiseScale),
      color: uniform(color(godrayColor)),
      timeSpeed: uniform(timeSpeed),
      smoothTop: uniform(smoothTop),
      smoothBottom: uniform(smoothBottom),
      powerFresnel: uniform(powerFresnel),
    };
    const customUV = normalLocal
      .mul(uniforms.noiseScale)
      .add(time.mul(uniforms.timeSpeed));
    const noise = mx_worley_noise_float(customUV);
    const smooth = smoothstep(0, uniforms.smoothBottom, uv().y).mul(
      smoothstep(1.001, uniforms.smoothTop, uv().y),
    );

    //inverted frenel
    const viewDir = cameraPosition.sub(positionWorld).normalize();
    const invertedFresnel = dot(normalWorld, viewDir)
      .abs()
      .pow(uniforms.powerFresnel);

    const alpha = noise.mul(invertedFresnel).mul(smooth);
    return {
      nodes: {
        colorNode: vec4(0, 0, 0, alpha),
        emissiveNode: uniforms.color,
      },
      uniforms,
    };
  }, []);

  useEffect(() => {
    uniforms.noiseScale.value = noiseScale;
    uniforms.timeSpeed.value = timeSpeed;
    uniforms.smoothTop.value = smoothTop;
    uniforms.smoothBottom.value = smoothBottom;
    uniforms.powerFresnel.value = powerFresnel;
    if (godrayColor) {
      uniforms.color.value.set(godrayColor);
    }
  }, [
    noiseScale,
    godrayColor,
    timeSpeed,
    smoothTop,
    smoothBottom,
    powerFresnel,
  ]);
  return (
    <>
      {debug && <GodrayBuilder settings={settings} onChange={setSettings} />}
      <mesh {...props} position={position} rotation={rotation}>
        <cylinderGeometry
          args={[topRadius, bottomRadius, height, 64, 1, true]}
        />
        <meshStandardMaterial {...nodes} transparent />
      </mesh>
    </>
  );
};

export default Godray;

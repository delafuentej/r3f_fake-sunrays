import { Environment, OrbitControls, Gltf } from "@react-three/drei";

import Godray from "./Godray";

const Experience = () => {
  return (
    <>
      <OrbitControls />
      <Environment preset="sunset" />
      <Gltf src="/models/godray.glb" position-y={-1} />
      <Godray debug />
    </>
  );
};

export default Experience;

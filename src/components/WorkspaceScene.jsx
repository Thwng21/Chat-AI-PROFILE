import { useEffect, useMemo } from "react";
import { MathUtils, PMREMGenerator, Vector3 } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Center, useGLTF } from "@react-three/drei";

// Bản nén (meshopt + WebP) của new.glb: 10,3 MB còn khoảng 1,2 MB
const MODEL_URL = "/workspace.glb";

// Mỗi chặng cuộn là một vị trí camera: toàn cảnh, màn hình, thùng máy, bàn phím, toàn cảnh từ trên
const SHOTS = [
  { position: [1, 2.6, 8.6], target: [0, 0, 0] },
  { position: [-0.4, 0.9, 5], target: [-1.3, 0.4, 0] },
  { position: [3.3, 0.9, 3.6], target: [1.9, 0.1, -1] },
  { position: [0.6, 1.6, 4.6], target: [0, -1, 1.4] },
  { position: [3.6, 4.4, 7.4], target: [0, -0.3, 0] },
].map(({ position, target }) => ({ position: new Vector3(...position), target: new Vector3(...target) }));

// Ánh sáng môi trường dựng sẵn để vật liệu kim loại (bàn phím, thùng máy) không bị đen
const RoomLight = () => {
  const { gl, scene } = useThree();
  useEffect(() => {
    const generator = new PMREMGenerator(gl);
    const target = generator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = target.texture;
    scene.environmentIntensity = 0.6;
    return () => {
      scene.environment = null;
      target.dispose();
      generator.dispose();
    };
  }, [gl, scene]);
  return null;
};

const Model = ({ onReady }) => {
  const { scene } = useGLTF(MODEL_URL, false);
  useEffect(() => onReady(), [onReady]);
  return (
    <Center>
      <group rotation={[0, -Math.PI * 0.75, 0]}>
        <primitive object={scene} scale={0.75} rotation={[0.15, 0, 0]} dispose={null} />
      </group>
    </Center>
  );
};

const CameraRig = ({ progress }) => {
  const look = useMemo(() => SHOTS[0].target.clone(), []);
  const goal = useMemo(() => ({ position: new Vector3(), target: new Vector3(), away: new Vector3() }), []);

  useFrame(({ camera, pointer, size }, delta) => {
    const at = MathUtils.clamp(progress.get(), 0, 1) * (SHOTS.length - 1);
    const i = Math.min(Math.floor(at), SHOTS.length - 2);
    // Dừng lại một nhịp ở mỗi chặng rồi mới bay sang chặng sau
    const t = MathUtils.smoothstep(at - i, 0.2, 0.8);
    goal.target.lerpVectors(SHOTS[i].target, SHOTS[i + 1].target, t);
    goal.position.lerpVectors(SHOTS[i].position, SHOTS[i + 1].position, t);
    // Khung hẹp (điện thoại) thì lùi camera ra để vật thể không bị cắt
    const pullBack = Math.max(0, 1.25 - size.width / size.height) * 0.45;
    goal.away.subVectors(goal.position, goal.target).multiplyScalar(pullBack);
    goal.position.add(goal.away);
    goal.position.x += pointer.x * 0.25;
    goal.position.y += pointer.y * 0.15;

    const ease = 1 - Math.exp(-delta * 7);
    camera.position.lerp(goal.position, ease);
    look.lerp(goal.target, ease);
    camera.lookAt(look);
  });
  return null;
};

const WorkspaceScene = ({ active, progress, onReady }) => (
  <Canvas camera={{ position: [1, 2.6, 8.6], fov: 45 }} dpr={[1, 1.5]} frameloop={active ? "always" : "never"}>
    <RoomLight />
    <ambientLight intensity={1.2} />
    <directionalLight position={[10, 15, 10]} intensity={1.5} />
    <pointLight position={[-10, 10, -10]} intensity={1.2} />
    <pointLight position={[10, 5, 10]} intensity={1.2} />
    <Model onReady={onReady} />
    <CameraRig progress={progress} />
  </Canvas>
);

export default WorkspaceScene;

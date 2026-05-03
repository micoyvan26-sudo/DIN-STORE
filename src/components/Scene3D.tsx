import { Canvas } from "@react-three/fiber";
import { Stage, OrbitControls, PerspectiveCamera, Float, Environment, ContactShadows } from "@react-three/drei";
import { Suspense } from "react";
import { useGLTF } from "@react-three/drei";

function Model({ url }: { url: string }) {
  // Use a fallback if url is empty or fails
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

export function ProductView3D({ modelUrl }: { modelUrl: string }) {
  return (
    <div className="w-full h-full min-h-[300px]">
      <Canvas dpr={[1, 2]} shadows camera={{ position: [0, 0, 4], fov: 45 }}>
        <Suspense fallback={null}>
          <Stage intensity={0.5} environment="city" adjustCamera={1.2}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
              <Model url={modelUrl} />
            </Float>
          </Stage>
          <ContactShadows position={[0, -0.8, 0]} opacity={0.4} scale={10} blur={2.5} far={0.8} />
        </Suspense>
        <OrbitControls makeDefault enableZoom={true} />
      </Canvas>
    </div>
  );
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5], fov: 45 }}>
        <Suspense fallback={null}>
          <Environment preset="night" />
          <Float speed={1.5} rotationIntensity={1} floatIntensity={1}>
             <mesh position={[-2, 1, 0]}>
               <sphereGeometry args={[0.5, 32, 32]} />
               <meshStandardMaterial color="#333" roughness={0.1} metalness={1} />
             </mesh>
          </Float>
          <Float speed={2} rotationIntensity={1.5} floatIntensity={1}>
             <mesh position={[2, -1, 1]}>
               <boxGeometry args={[0.7, 0.7, 0.7]} />
               <meshStandardMaterial color="#222" roughness={0} metalness={0.9} />
             </mesh>
          </Float>
          <Float speed={1} rotationIntensity={2} floatIntensity={2}>
             <mesh position={[0, 0, -2]}>
               <torusGeometry args={[0.8, 0.2, 16, 100]} />
               <meshStandardMaterial color="#444" roughness={0.2} metalness={1} />
             </mesh>
          </Float>
        </Suspense>
      </Canvas>
    </div>
  );
}

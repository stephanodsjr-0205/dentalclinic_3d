import { useRef, useEffect, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, ContactShadows, useGLTF } from "@react-three/drei";
import * as THREE from "three";

const MOLAR_GLB_PATH = "/molar_tooth.glb";

/** Material tipo esmalte para aplicar al modelo GLB */
function createToothMaterial() {
  return new THREE.MeshPhysicalMaterial({
    color: "#faf8f5",
    roughness: 0.12,
    metalness: 0,
    clearcoat: 0.95,
    clearcoatRoughness: 0.04,
    transmission: 0.08,
    thickness: 0.5,
    attenuationDistance: 2,
    attenuationColor: new THREE.Color("#e8e4dc"),
    envMapIntensity: 0,
    sheen: 0.15,
    sheenColor: "#fffef9",
    sheenRoughness: 0.4,
  });
}

/** Molar cargado desde GLB (ruta: public/molar_tooth.glb) */
function MolarModel({ scale = 0.5 }: { scale?: number }) {
  const { scene } = useGLTF(MOLAR_GLB_PATH);
  const clonedScene = useMemo(() => {
    const clone = scene.clone();
    const mat = createToothMaterial();
    clone.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.material = mat;
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
    return clone;
  }, [scene]);

  return <primitive object={clonedScene} scale={scale} />;
}

/** Contenedor del diente: rotación, parallax y anillo. Usa GLB si existe, si no fallback geométrico. */
function ToothMesh({
  mouseXRef,
  mouseYRef,
}: {
  mouseXRef: React.MutableRefObject<number>;
  mouseYRef: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();
    const mouseX = mouseXRef.current;
    const mouseY = mouseYRef.current;

    groupRef.current.rotation.y += 0.004;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      mouseY * 0.3,
      0.05
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -mouseX * 0.15,
      0.05
    );
    groupRef.current.position.y = Math.sin(time * 0.8) * 0.06;
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <MolarModel scale={0.5} />
      {/* Anillo azul decorativo */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.85, 0.018, 8, 64]} />
        <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.6} transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

function Scene({
  mouseXRef,
  mouseYRef,
}: {
  mouseXRef: React.MutableRefObject<number>;
  mouseYRef: React.MutableRefObject<number>;
}) {
  return (
    <>
      <ambientLight intensity={0.6} color="#e0f4ff" />
      <directionalLight
        position={[3, 5, 3]}
        intensity={1.8}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-3, 2, -2]} intensity={0.5} color="#a0d8f0" />
      <pointLight position={[0, 4, 2]} intensity={0.8} color="#60d4f0" />
      <pointLight position={[0, -3, -1]} intensity={0.3} color="#8ecfee" />

      <Float speed={1.2} rotationIntensity={0} floatIntensity={0.4}>
        <ToothMesh mouseXRef={mouseXRef} mouseYRef={mouseYRef} />
      </Float>

      <ContactShadows
        position={[0, -1.7, 0]}
        opacity={0.18}
        scale={4}
        blur={2.5}
        far={3}
        color="#1a6fa0"
      />
      {/* Sin Environment para no depender de HDR externo (evita ERR_CERT / Failed to fetch) */}
    </>
  );
}

function useWebGLSupported() {
  const [supported, setSupported] = useState<boolean | null>(null);
  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ?? canvas.getContext("webgl");
      setSupported(!!gl);
    } catch {
      setSupported(false);
    }
  }, []);
  return supported;
}

export function ToothScene() {
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const webglOk = useWebGLSupported();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouseX.current = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseY.current = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (webglOk === false) {
    return (
      <div className="w-full h-full min-h-[400px] flex items-center justify-center rounded-2xl bg-secondary/50 border border-border">
        <div className="text-center px-4">
          <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-4xl">🦷</span>
          </div>
          <p className="text-sm font-medium text-foreground">BrightSmile</p>
          <p className="text-xs text-muted-foreground mt-1">3D no disponible</p>
        </div>
      </div>
    );
  }

  if (webglOk === null) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0.5, 4.2], fov: 36 }}
        gl={{ antialias: true, alpha: true }}
        shadows
        dpr={[1, 1.5]}
      >
        <SceneWrapper mouseXRef={mouseX} mouseYRef={mouseY} />
      </Canvas>
    </div>
  );
}

function SceneWrapper({
  mouseXRef,
  mouseYRef,
}: {
  mouseXRef: React.MutableRefObject<number>;
  mouseYRef: React.MutableRefObject<number>;
}) {
  const smoothXRef = useRef(0);
  const smoothYRef = useRef(0);

  useFrame(() => {
    smoothXRef.current = THREE.MathUtils.lerp(
      smoothXRef.current,
      mouseXRef.current,
      0.06
    );
    smoothYRef.current = THREE.MathUtils.lerp(
      smoothYRef.current,
      mouseYRef.current,
      0.06
    );
  });

  return <Scene mouseXRef={smoothXRef} mouseYRef={smoothYRef} />;
}

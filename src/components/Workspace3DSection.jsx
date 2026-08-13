import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { LuGlobe, LuServer, LuDatabase } from "react-icons/lu";
import { OrbitControls, useGLTF, Html, useProgress, Center } from '@react-three/drei';
import { motion } from 'framer-motion';

// Loader component to display progress inside ThreeJS Canvas
function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center p-4 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 w-48 text-center">
        <div className="w-10 h-10 border-4 border-stone-600 dark:border-stone-300 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-3 text-xs font-semibold text-gray-700 dark:text-gray-300 font-mono">
          Loading 3D... {Math.round(progress)}%
        </p>
      </div>
    </Html>
  );
}

// 3D Model loader component
function Model({ url }) {
  const { scene } = useGLTF(url);
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      // Oscillate Y rotation smoothly (like a fan)
      // Base angle: -Math.PI * 0.4 (~-1.26 rad) - right-side view, monitor faces viewer
      // Amplitude: 0.26 radians (~15 degrees each side, total 30 degree sweep)
      // Speed: 0.8 rad/s for a gentle, modern idle animation
      groupRef.current.rotation.y = (-Math.PI * 0.4) + Math.sin(state.clock.getElapsedTime() * 0.8) * 0.26;
    }
  });

  return (
    <Center>
      <group ref={groupRef} rotation={[0, -Math.PI * 0.4, 0]}>
        <primitive 
          object={scene} 
          scale={0.75} 
          rotation={[0.15, 0, 0]} 
          dispose={null} 
        />
      </group>
    </Center>
  );
}

// Preload the model file
useGLTF.preload('/new.glb');

const Workspace3DSection = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-stone-50 dark:from-[#111827] dark:to-[#1f2937] overflow-hidden transition-colors duration-300 border-y border-stone-200 dark:border-stone-700">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-200 dark:bg-stone-700 border border-stone-300 dark:border-stone-600 text-stone-700 dark:text-stone-100 w-fit">
            <span className="w-2 h-2 rounded-full bg-stone-700 dark:bg-stone-200 animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider font-mono">Workspace 3D</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 h-[420px] sm:h-[520px] md:h-[560px] relative rounded-3xl overflow-hidden border border-stone-200 dark:border-stone-700 bg-gray-100 dark:bg-[#0a0d12]/50 shadow-inner group"
          >
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/25 via-transparent to-transparent" />

            <div className="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-full bg-white/80 dark:bg-black/35 backdrop-blur-sm border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-100 text-xs font-semibold tracking-wide">
              Preview Model
            </div>

            <Canvas
              camera={{ position: [1.5, 1.5, 4.5], fov: 45 }}
              dpr={[1, 2]}
              className="w-full h-full cursor-grab active:cursor-grabbing"
            >
              <ambientLight intensity={1.8} />
              <directionalLight position={[10, 15, 10]} intensity={1.5} castShadow />
              <pointLight position={[-10, 10, -10]} intensity={1.2} color="#d6d3d1" />
              <pointLight position={[10, 5, 10]} intensity={1.2} color="#e7e5e4" />
              <spotLight position={[0, 15, 0]} intensity={1.5} angle={0.3} penumbra={1} />

              <Suspense fallback={<Loader />}>
                <Model url="/new.glb" />
                <OrbitControls
                  enableZoom={true}
                  enablePan={false}
                  minDistance={2.5}
                  maxDistance={8}
                  maxPolarAngle={Math.PI / 2 - 0.05}
                  minPolarAngle={0.1}
                />
              </Suspense>
            </Canvas>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-center space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white leading-tight">
              Cử Nhân <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-stone-700 to-stone-500 dark:from-stone-200 dark:to-stone-400 bg-clip-text text-transparent">
                Công Nghệ Phần Mềm
              </span>
            </h2>

            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Tốt nghiệp ngành <span className="font-semibold text-gray-900 dark:text-white">Công Nghệ Phần Mềm</span> với GPA <span className="font-bold text-stone-700 dark:text-stone-200">3.41 / 4.0</span>. Tập trung xây dựng sản phẩm web và mobile có kiến trúc rõ ràng, hiệu năng ổn định và trải nghiệm người dùng mạch lạc.
            </p>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#161b22] p-3">
                <p className="text-xs uppercase tracking-wide text-stone-500 dark:text-stone-300">Kinh nghiệm</p>
                <p className="text-lg font-semibold text-stone-800 dark:text-stone-100 mt-1">Frontend + Backend</p>
              </div>
              <div className="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#161b22] p-3">
                <p className="text-xs uppercase tracking-wide text-stone-500 dark:text-stone-300">Định hướng</p>
                <p className="text-lg font-semibold text-stone-800 dark:text-stone-100 mt-1">Full-stack Engineer</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex gap-4 p-4 rounded-xl border border-stone-200 dark:border-stone-700 bg-white/80 dark:bg-[#161b22]/70 hover:bg-stone-100 dark:hover:bg-[#161b22] transition-colors duration-300">
                <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-xl bg-stone-200 dark:bg-stone-700 text-stone-700 dark:text-stone-100">
                  <LuGlobe className="text-lg" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-gray-900 dark:text-white">Frontend Development</h4>
                  <p className="text-sm text-gray-600 dark:text-stone-300 mt-1">
                    React.js, Next.js và Tailwind CSS cho giao diện nhanh, mượt và nhất quán.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-xl border border-stone-200 dark:border-stone-700 bg-white/80 dark:bg-[#161b22]/70 hover:bg-stone-100 dark:hover:bg-[#161b22] transition-colors duration-300">
                <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-xl bg-stone-200 dark:bg-stone-700 text-stone-700 dark:text-stone-100">
                  <LuServer className="text-lg" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-gray-900 dark:text-white">Backend &amp; API</h4>
                  <p className="text-sm text-gray-600 dark:text-stone-300 mt-1">
                    Thiết kế API theo chuẩn rõ ràng với Node.js, Express và NestJS, ưu tiên bảo trì dài hạn.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-xl border border-stone-200 dark:border-stone-700 bg-white/80 dark:bg-[#161b22]/70 hover:bg-stone-100 dark:hover:bg-[#161b22] transition-colors duration-300">
                <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-xl bg-stone-200 dark:bg-stone-700 text-stone-700 dark:text-stone-100">
                  <LuDatabase className="text-lg" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-gray-900 dark:text-white">Database &amp; Design</h4>
                  <p className="text-sm text-gray-600 dark:text-stone-300 mt-1">
                    Tối ưu cấu trúc dữ liệu với MongoDB, PostgreSQL và xây dựng luồng UX dễ dùng.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Workspace3DSection;
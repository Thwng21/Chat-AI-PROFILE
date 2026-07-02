import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { LuGlobe, LuServer, LuDatabase } from "react-icons/lu";
import { OrbitControls, useGLTF, Html, useProgress, Center } from '@react-three/drei';
import { motion } from 'framer-motion';
import { FaSync, FaSearchPlus, FaArrowsAlt } from 'react-icons/fa';

// Loader component to display progress inside ThreeJS Canvas
function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center p-4 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 w-48 text-center">
        <div className="w-10 h-10 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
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
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50 dark:from-[#0d1117] dark:to-[#161b22] overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: 3D Model Canvas */}
        <div className="lg:col-span-7 h-[400px] sm:h-[500px] md:h-[550px] relative rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-[#0a0d12]/50 shadow-inner group">
          
        
          
          <Canvas 
            camera={{ position: [1.5, 1.5, 4.5], fov: 45 }} 
            dpr={[1, 2]}
            className="w-full h-full cursor-grab active:cursor-grabbing"
          >
            {/* Lighting Setup */}
            <ambientLight intensity={1.8} />
            <directionalLight position={[10, 15, 10]} intensity={1.5} castShadow />
            <pointLight position={[-10, 10, -10]} intensity={1.2} color="#00f5d4" />
            <pointLight position={[10, 5, 10]} intensity={1.2} color="#2de2e6" />
            <spotLight position={[0, 15, 0]} intensity={1.5} angle={0.3} penumbra={1} />
            
            <Suspense fallback={<Loader />}>
              <Model url="/new.glb" />
              
              {/* Camera orbit controls - locked below table level */}
              <OrbitControls 
                enableZoom={true} 
                enablePan={false}
                minDistance={2.5}
                maxDistance={8}
                maxPolarAngle={Math.PI / 2 - 0.05} // Prevent looking under the desk
                minPolarAngle={0.1}
              />
            </Suspense>
          </Canvas>
        </div>

        {/* Right Column: About Me */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-100 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-[#00f5d4] w-fit">
            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse"></span>
            <span className="text-xs font-semibold uppercase tracking-wider font-mono">Về Tôi</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white leading-tight">
            Cử Nhân <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-sky-500 to-cyan-400 dark:from-[#00f5d4] dark:to-[#2de2e6] bg-clip-text text-transparent">
              Công Nghệ Phần Mềm
            </span>
          </h2>
          
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            Tốt nghiệp ngành <span className="font-semibold text-gray-900 dark:text-white">Công Nghệ Phần Mềm</span> với GPA <span className="font-bold text-sky-500 dark:text-[#00f5d4]">3.41 / 4.0</span>. Chuyên xây dựng ứng dụng web &amp; mobile hiện đại – từ thiết kế UI/UX đến triển khai hệ thống backend hoàn chỉnh.
          </p>
          
          <div className="space-y-4">
            <div className="flex gap-4 p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-white/50 dark:bg-[#161b22]/50 hover:bg-gray-100 dark:hover:bg-[#161b22] transition-colors duration-300">
              <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-xl bg-sky-100 dark:bg-sky-900/30 text-sky-500 dark:text-[#00f5d4]">
                <LuGlobe className="text-lg" />
              </div>
              <div>
                <h4 className="text-base font-semibold text-gray-900 dark:text-white">Frontend Development</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Xây dựng giao diện hiện đại, responsive với <span className="font-medium text-gray-800 dark:text-gray-200">React.js, Next.js</span> kết hợp thiết kế UI/UX chuyên nghiệp.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-white/50 dark:bg-[#161b22]/50 hover:bg-gray-100 dark:hover:bg-[#161b22] transition-colors duration-300">
              <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-500 dark:text-emerald-400">
                <LuServer className="text-lg" />
              </div>
              <div>
                <h4 className="text-base font-semibold text-gray-900 dark:text-white">Backend &amp; API</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Phát triển REST API &amp; hệ thống server với <span className="font-medium text-gray-800 dark:text-gray-200">Node.js, Express, NestJS</span> – hiệu năng cao, bảo mật tốt.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-white/50 dark:bg-[#161b22]/50 hover:bg-gray-100 dark:hover:bg-[#161b22] transition-colors duration-300">
              <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-900/30 text-amber-500 dark:text-amber-400">
                <LuDatabase className="text-lg" />
              </div>
              <div>
                <h4 className="text-base font-semibold text-gray-900 dark:text-white">Database &amp; UI/UX Design</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Thiết kế CSDL với <span className="font-medium text-gray-800 dark:text-gray-200">MongoDB, PostgreSQL</span> và thiết kế trải nghiệm người dùng từ wireframe đến prototype hoàn chỉnh.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Workspace3DSection;
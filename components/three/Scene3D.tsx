'use client';

import { useRef, Suspense, useMemo, useEffect, useState, memo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Environment, useGLTF, ContactShadows, Html, Preload } from '@react-three/drei';
import * as THREE from 'three';
import { theme } from '@/lib/theme';

const Model = memo(({ setError }: {
  setError: (error: string | null) => void;
}) => {
  const { scene, nodes, materials, animations } = useGLTF('/models/laptop_with_code.glb');
  const lidRef = useRef<THREE.Object3D | null>(null);
  const screenRef = useRef<THREE.Object3D | null>(null);
  const targetRotation = -Math.PI / 2.5; // Always open

  // Find and prepare the lid for animation
  useEffect(() => {
    scene.traverse((obj) => {
      // Highly optimized material processing
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (mesh.material) {
          const material = mesh.material as THREE.MeshStandardMaterial;
          material.envMapIntensity = 0.6; // Reduced for performance
          material.roughness = Math.max(material.roughness, 0.3); // Increased for performance
          material.metalness = Math.min(material.metalness || 0.5, 0.7); // Clamp for performance

          // Optimize geometry
          if (mesh.geometry) {
            mesh.geometry.computeBoundingSphere();
            mesh.geometry.computeBoundingBox();
          }
        }
      }

      // Find the lid/screen part with more comprehensive search
      const name = obj.name.toLowerCase();
      if (
        name.includes('lid') ||
        name.includes('screen') ||
        name.includes('monitor') ||
        name.includes('top') ||
        name.includes('display') ||
        name.includes('cover') ||
        name.includes('lid_screen') ||
        name.includes('screen_lid') ||
        name.includes('laptop_screen') ||
        name.includes('display_lid')
      ) {
        // Check if this is likely the lid part (usually has screen in name or is positioned higher)
        if (name.includes('screen') || obj.position.y > 0.1) {
          lidRef.current = obj;
          // Start with open position based on state
          obj.rotation.x = targetRotation;
          console.log('Found lid part:', obj.name);
        }
      }

      // Also find any separate screen part
      if (
        name.includes('screen') && !name.includes('base') && !name.includes('keyboard') ||
        name.includes('display') && !name.includes('base')
      ) {
        if (!lidRef.current || obj !== lidRef.current) {
          screenRef.current = obj;
          console.log('Found screen part:', obj.name);
        }
      }
    });

    // If no specific lid found, try to find any rotatable part
    if (!lidRef.current) {
      scene.traverse((obj) => {
        if (obj.type === 'Mesh' && obj.position.y > 0.2) {
          // This might be the lid/screen part
          lidRef.current = obj;
          obj.rotation.x = targetRotation;
          console.log('Using alternative lid part:', obj.name);
        }
      });
    }
  }, [scene]);

  // Set lid to open position (no animation needed)
  useEffect(() => {
    if (lidRef.current) {
      lidRef.current.rotation.x = targetRotation;
    }
    if (screenRef.current && screenRef.current !== lidRef.current) {
      screenRef.current.rotation.x = targetRotation;
    }
  }, [targetRotation]);

  return (
    <group>
      <primitive object={scene} />
    </group>
  );
});

const Scene3DInner = () => {
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="absolute inset-0 z-0 opacity-50">
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-red-900/50 backdrop-blur-sm z-10">
          <div className="text-white text-center">
            <div className="text-3xl mb-3">⚠️</div>
            <p className="text-xs font-medium mb-2">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-3 py-1 bg-white/20 rounded-full text-xs hover:bg-white/30 transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      )}
      <Canvas
        camera={{ position: [0, 1.2, 3.5], fov: 50 }}
        className="w-full h-full"
        shadows
        dpr={[1, 1.2]} // Reduced for better performance
        gl={{
          antialias: false, // Disabled for performance
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          precision: 'mediump', // Reduced precision for performance
          stencil: false, // Disabled for performance
          depth: true
        }}
        performance={{ min: 0.5, max: 1 }} // Performance scaling
        frameloop="demand" // Only render when needed
      >
        <Suspense fallback={null}>
          {/* Highly optimized lighting */}
          <ambientLight intensity={0.3} />
          <directionalLight
            position={[5, 5, 5]}
            intensity={0.4}
            castShadow
            shadow-mapSize={[256, 256]} // Minimal shadow map for performance
            shadow-camera-far={10}
            shadow-camera-left={-5}
            shadow-camera-right={5}
            shadow-camera-top={5}
            shadow-camera-bottom={-5}
          />
          <pointLight position={[-3, 2, 2]} intensity={0.2} color={theme.colors.primary} />
          <pointLight position={[3, 1, -2]} intensity={0.1} color={theme.colors.secondary} />

          {/* Optimized floating animation */}
          <Float
            speed={1.0}
            rotationIntensity={0.05}
            floatIntensity={0.1}
            rotation={[0, 0.1, 0]}
          >
            {/* Optimized scale and position */}
            <group scale={0.6} position={[0, -0.15, 0]} rotation={[0, -0.2, 0]}>
              <Model
                setError={setError}
              />
            </group>
          </Float>

          {/* Minimal shadows for performance */}
          <ContactShadows
            position={[0, -0.5, 0]}
            opacity={0.1}
            scale={4}
            blur={1}
            far={2}
            resolution={256} // Reduced resolution
          />

          {/* Softer environment */}
          <Environment preset="sunset" />



          {/* Optimized controls */}
          <OrbitControls
            enableZoom={true}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.2} // Slower for performance
            maxPolarAngle={Math.PI / 2.2}
            minPolarAngle={Math.PI / 3.5}
            enableDamping
            dampingFactor={0.1} // Increased damping for smoother performance
            minDistance={2.5}
            maxDistance={4.5}
          />
        </Suspense>
        <Preload all />
      </Canvas>
    </div>
  );
};

// Error boundary fallback
const ErrorFallback = ({ error, reset }: { error: Error; reset: () => void }) => (
  <div className="absolute inset-0 flex items-center justify-center bg-red-900/50 backdrop-blur-sm z-10">
    <div className="text-white text-center">
      <div className="text-3xl mb-3">⚠️</div>
      <p className="text-xs font-medium mb-2">3D Model failed to load</p>
      <button
        onClick={reset}
        className="px-3 py-1 bg-white/20 rounded-full text-xs hover:bg-white/30 transition-colors"
      >
        Retry
      </button>
    </div>
  </div>
);

// Preload the model
useGLTF.preload('/models/laptop_with_code.glb');

export default Scene3DInner;
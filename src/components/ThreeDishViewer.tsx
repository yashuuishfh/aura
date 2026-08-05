import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Dish } from '../types';
import { RotateCw, Maximize2, Sparkles, Sun, Info } from 'lucide-react';

interface ThreeDishViewerProps {
  dish: Dish;
  isDarkTheme?: boolean;
}

export const ThreeDishViewer: React.FC<ThreeDishViewerProps> = ({ dish, isDarkTheme = true }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isRotating, setIsRotating] = useState(true);
  const [selectedIngredient, setSelectedIngredient] = useState<string | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    // Three.js Scene Setup
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 3.5, 5);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    mountRef.current.innerHTML = '';
    mountRef.current.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, isDarkTheme ? 0.8 : 1.2);
    scene.add(ambientLight);

    const mainSpotLight = new THREE.SpotLight(0xfce080, 2.5);
    mainSpotLight.position.set(5, 8, 5);
    mainSpotLight.castShadow = true;
    mainSpotLight.angle = Math.PI / 4;
    mainSpotLight.penumbra = 0.5;
    scene.add(mainSpotLight);

    const rimLight = new THREE.DirectionalLight(0xd4af37, 1.5);
    rimLight.position.set(-5, 3, -5);
    scene.add(rimLight);

    // Create 3D Gourmet Dish Assembly
    const dishGroup = new THREE.Group();

    // Plate Base (Gold Rim Porcelain Plate)
    const plateGeometry = new THREE.CylinderGeometry(2.2, 1.8, 0.25, 64);
    const plateMaterial = new THREE.MeshStandardMaterial({
      color: isDarkTheme ? 0x181a24 : 0xfbf9f5,
      roughness: 0.2,
      metalness: 0.1,
    });
    const plate = new THREE.Mesh(plateGeometry, plateMaterial);
    plate.position.y = -0.12;
    plate.receiveShadow = true;
    dishGroup.add(plate);

    // Plate Gold Outer Rim
    const rimGeometry = new THREE.TorusGeometry(2.22, 0.05, 16, 64);
    const rimMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.9,
      roughness: 0.1,
    });
    const rim = new THREE.Mesh(rimGeometry, rimMaterial);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.01;
    dishGroup.add(rim);

    // Center Food Mound (Textured Disc with Plate Art texture)
    const textureLoader = new THREE.TextureLoader();
    textureLoader.load(
      dish.image,
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        const foodGeometry = new THREE.CylinderGeometry(1.9, 1.9, 0.08, 64);
        const foodMaterial = new THREE.MeshStandardMaterial({
          map: texture,
          roughness: 0.4,
          metalness: 0.05,
        });
        const foodMesh = new THREE.Mesh(foodGeometry, foodMaterial);
        foodMesh.position.y = 0.04;
        foodMesh.castShadow = true;
        dishGroup.add(foodMesh);
      },
      undefined,
      (err) => console.warn('Texture failed, using fallback color', err)
    );

    // Add 3D Floating Steam Particles above the dish
    const particleCount = 40;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 2;
      positions[i * 3 + 1] = Math.random() * 1.5 + 0.1;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
      scales[i] = Math.random() * 0.05 + 0.02;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xfce080,
      size: 0.08,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
    });
    const steamParticles = new THREE.Points(particleGeometry, particleMaterial);
    dishGroup.add(steamParticles);

    scene.add(dishGroup);

    // Mouse Drag Interaction Setup
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const domElement = renderer.domElement;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      dishGroup.rotation.y += deltaX * 0.008;
      dishGroup.rotation.x += deltaY * 0.008;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    domElement.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // Animation Loop
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (isRotating && !isDragging) {
        dishGroup.rotation.y += 0.005;
      }

      // Animate Steam upward
      const positionsArr = steamParticles.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        positionsArr[i * 3 + 1] += 0.003;
        if (positionsArr[i * 3 + 1] > 2.0) {
          positionsArr[i * 3 + 1] = 0.1;
        }
      }
      steamParticles.geometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
      if (!mountRef.current) return;
      const newW = mountRef.current.clientWidth;
      const newH = mountRef.current.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      domElement.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      renderer.dispose();
    };
  }, [dish, isDarkTheme, isRotating]);

  return (
    <div className="relative w-full h-[380px] sm:h-[480px] rounded-2xl overflow-hidden glass-panel flex flex-col justify-between p-4">
      {/* 3D WebGL Canvas Container */}
      <div
        ref={mountRef}
        className="absolute inset-0 cursor-grab active:cursor-grabbing"
        data-cursor="DRAG 3D"
      />

      {/* Top Bar Overlay */}
      <div className="relative z-20 flex items-center justify-between">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-[#d4af37]/30 text-xs text-[#d4af37]">
          <Sparkles className="w-3.5 h-3.5" />
          <span className="font-sans font-bold tracking-wider uppercase text-[10px]">
            Interactive 3D WebGL Studio
          </span>
        </div>

        <button
          onClick={() => setIsRotating(!isRotating)}
          className={`p-2 rounded-full border transition-colors ${
            isRotating ? 'bg-[#d4af37]/20 border-[#d4af37] text-[#d4af37]' : 'bg-black/50 border-slate-700 text-slate-400'
          }`}
          title="Toggle Auto Rotation"
        >
          <RotateCw className={`w-4 h-4 ${isRotating ? 'animate-spin-slow' : ''}`} />
        </button>
      </div>

      {/* Bottom Ingredient Callouts */}
      <div className="relative z-20 flex flex-wrap gap-2 pt-4 border-t border-white/10">
        <span className="text-[10px] uppercase tracking-widest text-[#d4af37] w-full font-bold">
          Key Plated Components (Click to Inspect):
        </span>
        {dish.ingredients.map((ing) => (
          <button
            key={ing.name}
            onClick={() => setSelectedIngredient(selectedIngredient === ing.name ? null : ing.name)}
            className={`text-[11px] px-3 py-1 rounded-full border transition-all ${
              selectedIngredient === ing.name
                ? 'border-[#d4af37] bg-[#d4af37] text-black font-bold'
                : 'border-white/20 bg-black/40 text-slate-300 hover:border-[#d4af37]'
            }`}
          >
            {ing.name}
          </button>
        ))}
      </div>

      {/* Selected Ingredient Info Drawer */}
      {selectedIngredient && (
        <div className="relative z-30 mt-2 p-3 rounded-xl bg-black/90 border border-[#d4af37] text-xs text-slate-200 animate-fadeIn">
          <p className="font-bold text-[#fce080] flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-[#d4af37]" />
            {selectedIngredient}
          </p>
          <p className="text-[11px] text-slate-300 mt-1">
            {dish.ingredients.find((i) => i.name === selectedIngredient)?.description}
          </p>
        </div>
      )}
    </div>
  );
};

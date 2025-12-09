
import React, { useLayoutEffect, useRef, useState, useMemo } from 'react';
import { useThree, useFrame, useLoader } from '@react-three/fiber';
import { Float, Environment, PerspectiveCamera, MeshDistortMaterial, Sparkles, AdaptiveDpr, AdaptiveEvents, Detailed, PerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SceneContent: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const lodRef = useRef<THREE.LOD>(null);
  const { gl, viewport } = useThree();
  const [dpr, setDpr] = useState(1.5);
  const [perfSucks, setPerfSucks] = useState(false);
  
  // Responsive: detect mobile
  const isMobile = viewport.width < 5; // roughly corresponds to ~768px screen width
  const blobScale = isMobile ? 0.65 : 1;
  const sparkleCount = isMobile ? 30 : 60;
  
  // Refs for multiple LOD materials
  const matRefHigh = useRef<any>(null);
  const matRefMed = useRef<any>(null);
  const matRefLow = useRef<any>(null);

  // "Real" Texture - Optimized
  const texture = useLoader(THREE.TextureLoader, 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop');
  
  useLayoutEffect(() => {
    if (texture) {
      texture.anisotropy = gl.capabilities.getMaxAnisotropy();
      texture.minFilter = THREE.LinearMipMapLinearFilter;
      texture.generateMipmaps = true;
    }
  }, [texture, gl]);

  const mouse = useRef({ x: 0, y: 0 });

  // SCENE PARAMETERS PROXY
  // We strictly animate this object, then apply values to active materials in useFrame.
  // This allows us to sync multiple LOD materials effortlessly.
  const sceneParams = useRef({
    distort: 0.4,
    color: { r: 1, g: 1, b: 1 },
    opacity: 1,
    scale: 1,
    speed: 3,
    roughness: 0.1,
    metalness: 0.9
  });

  useLayoutEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    
    // Touch support for mobile
    const handleTouchMove = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        mouse.current.x = (event.touches[0].clientX / window.innerWidth) * 2 - 1;
        mouse.current.y = -(event.touches[0].clientY / window.innerHeight) * 2 + 1;
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    // Responsive multiplier for positions
    const isMobileDevice = window.innerWidth < 768;
    const posMultiplier = isMobileDevice ? 0.5 : 1;

    const ctx = gsap.context(() => {
      if (!groupRef.current) return;

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut", duration: 1.5 }
      });

      // --- 1. HERO -> PHILOSOPHY ---
      ScrollTrigger.create({
        trigger: "#statement-section",
        start: "top bottom",
        end: "center center",
        scrub: 1,
        animation: tl
          .to(groupRef.current.position, { x: 3 * posMultiplier, y: -0.5 * posMultiplier, z: 0 })
          .to(groupRef.current.rotation, { x: Math.PI / 2, y: Math.PI / 4 }, 0)
          .to(sceneParams.current, { scale: 0.8, distort: 0.8 }, 0)
          .to(sceneParams.current.color, { r: 0.39, g: 0.4, b: 0.94 }, 0) 
      });

      // --- 2. PHILOSOPHY -> TOOLKIT ---
      ScrollTrigger.create({
        trigger: "#journey-pin-container",
        start: "top bottom",
        end: "top top",
        scrub: 1,
        animation: gsap.timeline()
          .to(groupRef.current.position, { x: 0, y: 0, z: isMobileDevice ? -3 : -2 })
          .to(groupRef.current.rotation, { x: Math.PI, y: Math.PI }, 0)
          .to(sceneParams.current, { 
            scale: isMobileDevice ? 1.8 : 2.5, 
            distort: 0.3, 
            opacity: 0.8,
            roughness: 0.2 
          }, 0)
          .to(sceneParams.current.color, { r: 0.88, g: 0.91, b: 0.94 }, 0)
      });

      // --- 3. DURING HORIZONTAL SCROLL ---
      ScrollTrigger.create({
        trigger: "#journey-pin-container",
        start: "top top",
        end: "+=250%", 
        scrub: 1,
        animation: gsap.timeline()
           .to(groupRef.current.rotation, { y: Math.PI * 5, ease: "none" }, 0)
      });

      // --- 4. TOOLKIT -> PROCESS ---
      const processTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#process-section",
          start: "top bottom",
          end: "top center",
          scrub: 1,
        }
      });

      processTl
        .to(groupRef.current.position, { x: 3.5 * posMultiplier, y: 1 * posMultiplier, z: 0 }, 0)
        .to(groupRef.current.rotation, { x: 0, y: 0, z: 0 }, 0)
        .to(sceneParams.current, { 
          scale: isMobileDevice ? 1 : 1.5, 
          distort: 0.1, 
          speed: 0.5, 
          opacity: 1,
          roughness: 0.5,
          metalness: 0.8
        }, 0)
        .to(sceneParams.current.color, { r: 0.96, g: 0.62, b: 0.04 }, 0);

      // --- 5. PROCESS -> PROJECTS ---
      const projectsTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#projects-section",
          start: "top bottom",
          end: "top center",
          scrub: 1,
        }
      });
      
      projectsTl
        .to(groupRef.current.position, { x: -3 * posMultiplier, y: 0, z: 0 }, 0)
        .to(groupRef.current.rotation, { x: 0, y: 0, z: Math.PI / 4 }, 0)
        .to(sceneParams.current, { 
          scale: isMobileDevice ? 0.8 : 1.2, 
          distort: 0.4, 
          speed: 3, 
          opacity: 1,
          roughness: 0.1,
          metalness: 1
        }, 0)
        .to(sceneParams.current.color, { r: 0.06, g: 0.72, b: 0.5 }, 0);

      // --- 6. PROJECTS -> LAB ---
      const labTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#lab-section",
          start: "top bottom",
          end: "top center",
          scrub: 1,
        }
      });

      labTl
        .to(groupRef.current.position, { x: 0, y: 0, z: 0 }, 0)
        .to(groupRef.current.rotation, { x: Math.PI, y: Math.PI * 2, z: Math.PI }, 0)
        .to(sceneParams.current, { 
          scale: isMobileDevice ? 1.2 : 1.8, 
          distort: 1.2, 
          speed: 8,
          roughness: 0.4,
          metalness: 0.2
        }, 0)
        .to(sceneParams.current.color, { r: 0.92, g: 0.28, b: 0.6 }, 0);

      // --- 7. LAB -> CONTACT ---
      const contactTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#contact-section",
          start: "top top",
          end: "+=200%",
          scrub: 1,
        }
      });

      contactTl
        .to(groupRef.current.position, { x: 0, y: 0, z: -5 }, 0)
        .to(sceneParams.current, { scale: 0, opacity: 0 }, 0)
        .to(groupRef.current.rotation, { y: 20, x: 10 }, 0)
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      ctx.revert();
    };
  }, []);

  useFrame((state, delta) => {
    // Collect all active materials
    const materials = [matRefHigh.current, matRefMed.current, matRefLow.current].filter(Boolean);
    if (materials.length === 0 || !groupRef.current) return;
    
    // 1. Idle Rotation
    if (lodRef.current) lodRef.current.rotation.y += delta * 0.05;

    // 2. Mouse Parallax
    const targetRotX = mouse.current.y * 0.2;
    const targetRotZ = mouse.current.x * 0.2;
    if (lodRef.current) {
        lodRef.current.rotation.x = THREE.MathUtils.lerp(lodRef.current.rotation.x, targetRotX, delta * 2);
        lodRef.current.rotation.z = THREE.MathUtils.lerp(lodRef.current.rotation.z, targetRotZ, delta * 2);
    }

    // 3. REACTIVE LIQUID LOGIC
    const mouseDist = Math.sqrt(mouse.current.x ** 2 + mouse.current.y ** 2);
    const targetDistort = sceneParams.current.distort + (mouseDist * 0.5); 
    const targetSpeed = sceneParams.current.speed + (mouseDist * 5.0); 

    // Color Logic
    const baseR = sceneParams.current.color.r;
    const baseG = sceneParams.current.color.g;
    const baseB = sceneParams.current.color.b;
    const rShift = mouse.current.x * 0.15; 
    const bShift = mouse.current.y * 0.15;
    const gShift = (mouse.current.x * mouse.current.y) * 0.1;

    // Apply to ALL active LOD materials
    materials.forEach(mat => {
        mat.distort = THREE.MathUtils.lerp(mat.distort, targetDistort, delta * 3);
        mat.speed = THREE.MathUtils.lerp(mat.speed, targetSpeed, delta * 2);
        
        mat.color.r = THREE.MathUtils.lerp(mat.color.r, baseR + rShift, delta * 5);
        mat.color.g = THREE.MathUtils.lerp(mat.color.g, baseG + gShift, delta * 5);
        mat.color.b = THREE.MathUtils.lerp(mat.color.b, baseB + bShift, delta * 5);
        
        mat.opacity = THREE.MathUtils.lerp(mat.opacity, sceneParams.current.opacity, delta * 10);
        
        // Sync new props
        mat.roughness = THREE.MathUtils.lerp(mat.roughness, sceneParams.current.roughness, delta * 5);
        mat.metalness = THREE.MathUtils.lerp(mat.metalness, sceneParams.current.metalness, delta * 5);
    });

    // Scale
    const targetScale = sceneParams.current.scale + (mouseDist * 0.15);
    // Scale applies to the LOD container
    if (lodRef.current) {
        lodRef.current.scale.setScalar(THREE.MathUtils.lerp(lodRef.current.scale.x, targetScale, delta * 4));
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 5]} />
      
      {/* PERFORMANCE MONITORING */}
      <PerformanceMonitor onDecline={() => setPerfSucks(true)} onIncline={() => setPerfSucks(false)} />
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />

      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
      <spotLight position={[-10, -10, -10]} intensity={2} angle={0.2} penumbra={1} color="#818cf8" />
      <directionalLight position={[0, 5, 5]} intensity={1} />

      {/* Disable Sparkles if performance is bad, reduce count on mobile */}
      {!perfSucks && (
        <Sparkles 
          count={sparkleCount} 
          scale={isMobile ? 7 : 10} 
          size={isMobile ? 2 : 3} 
          speed={0.2} 
          opacity={0.4} 
          color="#ffffff"
        />
      )}

      <group ref={groupRef} scale={blobScale}>
        <Float speed={isMobile ? 1.5 : 2} rotationIntensity={isMobile ? 0.3 : 0.5} floatIntensity={isMobile ? 0.3 : 0.5}>
          {/* LOD SYSTEM: Switches mesh resolution based on distance */}
          <Detailed ref={lodRef} distances={[0, 15, 25]}>
            
            {/* LEVEL 0: HIGH DETAIL (Close Up) - lower detail on mobile */}
            <mesh>
              <icosahedronGeometry args={[1.5, isMobile ? 20 : 32]} />
              <MeshDistortMaterial
                ref={matRefHigh}
                map={texture}
                color="#ffffff"
                envMapIntensity={1}
                clearcoat={1}
                clearcoatRoughness={0.1}
                metalness={0.9}
                roughness={0.1}
                distort={0.4} 
                speed={3}
                radius={1}
                transparent={true} 
              />
            </mesh>

            {/* LEVEL 1: MEDIUM DETAIL */}
            <mesh>
              <icosahedronGeometry args={[1.5, isMobile ? 8 : 12]} />
              <MeshDistortMaterial
                ref={matRefMed}
                map={texture}
                color="#ffffff"
                envMapIntensity={1}
                clearcoat={1}
                metalness={0.9}
                roughness={0.1}
                distort={0.4} 
                speed={3}
                radius={1}
                transparent={true} 
              />
            </mesh>

             {/* LEVEL 2: LOW DETAIL (Far Away) */}
            <mesh>
              <icosahedronGeometry args={[1.5, isMobile ? 4 : 6]} />
              <MeshDistortMaterial
                ref={matRefLow}
                map={texture}
                color="#ffffff"
                envMapIntensity={1}
                metalness={0.9}
                roughness={0.1}
                distort={0.4} 
                speed={3}
                radius={1}
                transparent={true} 
              />
            </mesh>

          </Detailed>
        </Float>
      </group>
      <Environment preset="studio" />
    </>
  );
};

export default SceneContent;

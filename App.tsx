import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import SceneContent from './components/Scene';
import UI from './components/UI';

const App: React.FC = () => {
  return (
    <main className="w-full relative bg-black min-h-screen">
      
      {/* 1. WebGL Background Layer (Fixed) */}
      <div className="fixed inset-0 z-0">
        <Canvas
          dpr={[1, 2]} // Handle pixel ratio for sharp rendering on high-DPI
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            <SceneContent />
          </Suspense>
        </Canvas>
      </div>

      {/* 2. DOM Content Layer (Scrollable) */}
      {/* The UI component contains the visual sections and sets the document height */}
      <UI />
      
      {/* 3. Global Keyframes for simple CSS animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  );
};

export default App;
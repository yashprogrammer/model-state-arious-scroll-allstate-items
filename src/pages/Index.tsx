import { Canvas } from '@react-three/fiber';
import { Environment, PerspectiveCamera } from '@react-three/drei';
import { IndexScene3D } from '@/components/IndexScene3D';

const Index = () => {
  return (
    <main className="relative w-full h-screen overflow-hidden bg-gradient-bg">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 pointer-events-none" />

      {/* Title */}
      <div className="absolute top-8 left-0 right-0 z-10 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">
          <span className="bg-gradient-primary bg-clip-text text-slate-50">ARious Logo</span>
          {" "}Model
        </h1>
        <p className="mt-2 text-muted-foreground text-sm md:text-base">
          Hover to interact with the model
        </p>
      </div>

      {/* 3D Canvas */}
      <div className="w-full h-screen">
        <Canvas shadows>
          <PerspectiveCamera makeDefault position={[0, 0, 10]} />

          {/* Lighting */}
          <ambientLight intensity={1} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1.5}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <pointLight position={[-10, -10, -5]} intensity={0.5} color="#8b5cf6" />
          <pointLight position={[10, 10, 5]} intensity={0.5} color="#6366f1" />

          {/* 3D Model */}
          <IndexScene3D />

          {/* Environment for reflections */}
          <Environment preset="city" />
        </Canvas>
      </div>

      {/* Subtle glow effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]" />
      </div>
    </main>
  );
};

export default Index;


import { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF, Html } from '@react-three/drei';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';

export const LandingScene3D = () => {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/models/Arious_3DLogo.glb');
  const clonedScene = (scene as THREE.Group).clone();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationProgress, setAnimationProgress] = useState(0);
  const { size } = useThree();
  const navigate = useNavigate();

  const initialRotationX = 0;
  const animationDuration = 2; // seconds
  
  const handlePointerMove = (event: any) => {
    if (isHovering && !isAnimating) {
      // Normalize mouse position to -1 to 1 range relative to canvas
      const x = (event.clientX / size.width) * 2 - 1;
      const y = -(event.clientY / size.height) * 2 + 1;
      setMousePosition({ x, y });
    }
  };

  const handleClick = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setAnimationProgress(0);
    }
  };

  useFrame((state, delta) => {
    if (groupRef.current) {
      if (isAnimating) {
        // Update animation progress
        const newProgress = Math.min(animationProgress + delta / animationDuration, 1);
        setAnimationProgress(newProgress);
        
        // Ease function for smooth animation (easeInOutCubic)
        const ease = (t: number) => t < 0.5 
          ? 4 * t * t * t 
          : 1 - Math.pow(-2 * t + 2, 3) / 2;
        
        const easedProgress = ease(newProgress);
        
        // Move towards camera (from z=0 to z=9)
        groupRef.current.position.z = easedProgress * 9;
        
        // Rotate 2 complete times on x-axis (4π radians = 720 degrees)
        groupRef.current.rotation.x = easedProgress * Math.PI * 4;
        
        // Keep y rotation at 0 during animation
        groupRef.current.rotation.y = 0;
        
        // End animation when complete and navigate immediately
        if (newProgress >= 1) {
          setIsAnimating(false);
          navigate('/welcome');
        }
      } else {
        // Normal hover behavior when not animating
        // Limited rotation: 15 degrees X, 10 degrees Y
        const maxRotationX = (25 * Math.PI) / 180;
        const maxRotationY = (15 * Math.PI) / 180;
        
        const targetRotationX = isHovering 
          ? initialRotationX + (mousePosition.y * maxRotationX)
          : initialRotationX;
        const targetRotationY = isHovering 
          ? mousePosition.x * maxRotationY
          : 0;
        
        // Lerp for smooth transitions
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          targetRotationX,
          0.03
        );
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          targetRotationY,
          0.03
        );
      }
    }
  });

  return (
    <group 
      ref={groupRef}
      onPointerEnter={() => !isAnimating && setIsHovering(true)}
      onPointerLeave={() => {
        setIsHovering(false);
        setMousePosition({ x: 0, y: 0 });
      }}
      onPointerMove={handlePointerMove}
      onClick={handleClick}
    >
      <primitive object={clonedScene} scale={100} />
      
      {/* Lottie animations at the positions - hidden during animation */}
      {!isAnimating && (
        <>
          {/* Left position */}
          <Html position={[-1.4, 0.5, 0]} center>
            <div className="w-16 h-16 pointer-events-none">
              <DotLottieReact
                src="/animations/atom.lottie"
                loop={true}
                autoplay
              />
            </div>
          </Html>
          
          {/* Right position */}
          <Html position={[1.6, 0, 0]} center>
            <div className="w-16 h-16 pointer-events-none">
              <DotLottieReact
                src="/animations/Flasks.lottie"
                loop={true}
                autoplay
              />
            </div>
          </Html>
          
          {/* Bottom position */}
          <Html position={[0, -1.6, 0]} center>
            <div className="w-16 h-16 pointer-events-none">
              <DotLottieReact
                src="/animations/dna.lottie"
                loop={true}
                autoplay
              />
            </div>
          </Html>
        </>
      )}
    </group>
  );
};

// Preload the model
useGLTF.preload('/models/Arious_3DLogo.glb');



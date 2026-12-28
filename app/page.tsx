'use client';

// IMPORTAÇÕES BÁSICAS
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

// CENA 3D METÁLICA (O CORAÇÃO INDUSTRIAL)
function PecasManutencao() {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Movimento inercial pesado simulando maquinário
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
      meshRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Estrutura de anéis industriais */}
      <mesh rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[1.5, 0.4, 32, 100]} />
        <meshStandardMaterial 
          color="#1e293b" 
          metalness={0.9} 
          roughness={0.15} 
          wireframe={false} 
        />
      </mesh>

      {/* Núcleo de faísca / Aço */}
      <mesh>
        <sphereGeometry args={[0.8, 64, 64]} />
        <meshStandardMaterial 
          color="#94a3b8" 
          metalness={1} 
          roughness={0.05} 
          emissive="#ff5500" 
          emissiveIntensity={0.2} 
        />
      </mesh>
    </group>
  );
}

// PÁGINA PRINCIPAL
export default function IndustrialPage() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#070708', position: 'relative' }}>
      
      {/* HUD brutalista por cima do 3D */}
      <header style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        width: '100%', 
        padding: '24px 48px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        zIndex: 10,
        color: '#E2E8F0',
        fontFamily: 'monospace'
      }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>M.A.M // IND</div>
        <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>SYS.01 // ESTRUTURAS</div>
      </header>

      {/* Viewport 3D */}
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <color attach="background" args={['#070708']} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} intensity={2} angle={0.15} penumbra={1} color="#ff5500" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#3b82f6" />

        <PecasManutencao />

        <Environment preset="city" />
        
        <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2} far={4} />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>

      {/* Call to action flutuante */}
      <div style={{ 
        position: 'absolute', 
        bottom: '48px', 
        left: '50%', 
        transform: 'translateX(-50%)', 
        zIndex: 10 
      }}>
        <a 
          href="https://wa.me/5547997130831" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{
            background: 'transparent',
            border: '1px solid #ff5500',
            color: '#fff',
            padding: '16px 32px',
            textDecoration: 'none',
            fontSize: '1rem',
            fontWeight: 'bold',
            letterSpacing: '0.1em',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = '#ff5500';
            e.currentTarget.style.color = '#000';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = '#fff';
          }}
        >
          SOLICITAR ORÇAMENTO
        </a>
      </div>

    </div>
  );
}

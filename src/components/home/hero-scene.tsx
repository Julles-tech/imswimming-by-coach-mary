"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  uniform float uTime;
  varying float vHeight;
  varying vec3 vNormal;

  float waveAt(vec2 p, float freq, float amp, float speed, vec2 dir) {
    return amp * sin(dot(p, dir) * freq + uTime * speed);
  }

  float getHeight(vec2 p) {
    float h = 0.0;
    h += waveAt(p, 1.15, 0.20, 0.55, normalize(vec2(1.0, 0.35)));
    h += waveAt(p, 2.05, 0.11, 0.85, normalize(vec2(-0.6, 1.0)));
    h += waveAt(p, 3.6, 0.055, 1.25, normalize(vec2(0.35, -1.0)));
    return h;
  }

  void main() {
    vec3 pos = position;
    float h = getHeight(pos.xy);
    pos.z += h;
    vHeight = h;

    float eps = 0.09;
    float hL = getHeight(pos.xy - vec2(eps, 0.0));
    float hR = getHeight(pos.xy + vec2(eps, 0.0));
    float hD = getHeight(pos.xy - vec2(0.0, eps));
    float hU = getHeight(pos.xy + vec2(0.0, eps));
    vNormal = normalize(vec3(hL - hR, hD - hU, 2.0 * eps));

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColorDeep;
  uniform vec3 uColorShallow;
  varying float vHeight;
  varying vec3 vNormal;

  void main() {
    vec3 lightDir = normalize(vec3(0.35, 0.55, 1.0));
    float diff = clamp(dot(vNormal, lightDir), 0.0, 1.0);
    float t = smoothstep(-0.22, 0.24, vHeight);
    vec3 base = mix(uColorDeep, uColorShallow, t);
    vec3 col = base + diff * 0.22;
    float foam = smoothstep(0.15, 0.24, vHeight) * 0.5;
    col += foam * vec3(1.0, 0.82, 0.5);
    gl_FragColor = vec4(col, 1.0);
  }
`;

function WaterSurface() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorDeep: { value: new THREE.Color("#0a2c47") },
      uColorShallow: { value: new THREE.Color("#3fa9e0") },
    }),
    []
  );

  useFrame((_, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += delta;
    }
  });

  return (
    <mesh rotation={[-0.55, 0, 0]} position={[0, -0.6, 0]}>
      <planeGeometry args={[11, 7, 110, 70]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 1.1, 3.4], fov: 50 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={["#0a2c47"]} />
      <fog attach="fog" args={["#0a2c47", 3, 7.5]} />
      <WaterSurface />
      <Sparkles count={70} scale={[6, 2, 3]} size={3} speed={0.25} opacity={0.65} color="#ffd35c" position={[0, 0.2, 0.5]} />
    </Canvas>
  );
}

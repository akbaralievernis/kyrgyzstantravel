"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useRef, useMemo, useEffect, useState } from "react";
import { PerspectiveCamera, ScrollControls, useScroll, Stars, Environment } from "@react-three/drei";
import * as THREE from "three";
import ShyrdakShader from "./ShyrdakShader";

// ── TERRAIN MESH ──
function MountainTerrain() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const terrainGeo = useMemo(() => {
    const TERRAIN_W = 120, TERRAIN_D = 120, SEGS = 120;
    const geo = new THREE.PlaneGeometry(TERRAIN_W, TERRAIN_D, SEGS, SEGS);
    geo.rotateX(-Math.PI / 2);

    function smoothNoise(x: number, y: number) {
      const ix = Math.floor(x), iy = Math.floor(y);
      const fx = x - ix, fy = y - iy;
      const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
      const h = (x: number, y: number) => {
        const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
        return n - Math.floor(n);
      };
      return h(ix, iy) * (1 - ux) * (1 - uy) + h(ix + 1, iy) * ux * (1 - uy) + h(ix, iy + 1) * (1 - ux) * uy + h(ix + 1, iy + 1) * ux * uy;
    }

    function fbm(x: number, y: number) {
      let v = 0, a = 0.5, f = 1.8;
      for (let i = 0; i < 7; i++) {
        v += a * smoothNoise(x * f, y * f);
        a *= 0.5;
        f *= 2.1;
      }
      return v;
    }

    const posArr = geo.attributes.position.array as Float32Array;
    for (let i = 0; i < posArr.length; i += 3) {
      const x = posArr[i], z = posArr[i + 2];
      const nx = x / TERRAIN_W + 0.5, nz = z / TERRAIN_D + 0.5;
      let h = fbm(nx * 4.5, nz * 4.5) * 16;
      const ridge = Math.exp(-Math.pow((nx - 0.5) * 2.5, 2)) * Math.exp(-Math.pow((nz - 0.5) * 2, 2)) * 12;
      const peak1 = Math.exp(-Math.pow((nx - 0.35) * 5, 2) - Math.pow((nz - 0.4) * 5, 2)) * 10;
      const peak2 = Math.exp(-Math.pow((nx - 0.65) * 5, 2) - Math.pow((nz - 0.55) * 5, 2)) * 14;
      const peak3 = Math.exp(-Math.pow((nx - 0.5) * 6, 2) - Math.pow((nz - 0.45) * 7, 2)) * 18;
      h += ridge + peak1 + peak2 + peak3;
      h = Math.max(h, -1.5);
      posArr[i + 1] = h;
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const shaderArgs = useMemo(() => ({
    uniforms: { uTime: { value: 0 } },
    vertexShader: `
      varying float vHeight;
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      void main(){
        vHeight=position.y;
        vNormal=normalMatrix*normal;
        vec4 wp=modelMatrix*vec4(position,1.);
        vWorldPos=wp.xyz;
        gl_Position=projectionMatrix*viewMatrix*wp;
      }
    `,
    fragmentShader: `
      varying float vHeight;
      varying vec3 vNormal;
      varying vec3 vWorldPos;

      void main(){
        vec3 deepRock=vec3(0.05, 0.08, 0.15);
        vec3 rock=vec3(0.2, 0.25, 0.35);
        vec3 grassAlpine=vec3(0.15, 0.3, 0.2);
        vec3 snowLine=vec3(0.8, 0.85, 1.0);
        vec3 snow=vec3(0.95, 0.98, 1.0);

        float h=vHeight;
        vec3 col;
        col=mix(deepRock, rock, smoothstep(0.,4.,h));
        col=mix(col, grassAlpine, smoothstep(2.,6.,h)*(1.-smoothstep(8.,12.,h)));
        col=mix(col, snowLine, smoothstep(10.,15.,h));
        col=mix(col, snow, smoothstep(15.,22.,h));

        vec3 norm=normalize(vNormal);
        vec3 sun=normalize(vec3(1., 1.5, 0.8)); // Warmer sun angle
        float diff=max(dot(norm,sun),0.)*.8+.35;
        col*=diff;

        // Warm rim light
        float rim=1.-abs(dot(norm,normalize(vec3(0.,1.,0.))));
        col+=vec3(.4, .25, .1)*rim*smoothstep(10.,22.,h)*.6;

        float fogFactor=smoothstep(30.,100.,length(vWorldPos.xz))*smoothstep(-2.,0.,h);
        col=mix(col, vec3(.1, .15, .25), fogFactor*.4);

        gl_FragColor=vec4(col,1.);
      }
    `
  }), []);

  useFrame((state) => {
    if (meshRef.current) {
      (meshRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  return (
    <mesh ref={meshRef} geometry={terrainGeo}>
      <shaderMaterial attach="material" args={[shaderArgs]} />
    </mesh>
  );
}

// ── WATER ──
function Water() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const shaderArgs = useMemo(() => ({
    uniforms: { uTime: { value: 0 } },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main(){
        vUv=uv;
        vec4 wp=modelMatrix*vec4(position,1.);
        vWorldPos=wp.xyz;
        gl_Position=projectionMatrix*viewMatrix*wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
      }

      void main(){
        vec2 uv=vUv;
        float w=noise(uv*8.+vec2(uTime*.3,uTime*.15))*.05;
        float w2=noise(uv*14.-vec2(uTime*.2,uTime*.1))*.03;
        vec2 wuv=uv+vec2(w,w2);
        vec3 deep=vec3(0.05, 0.2, 0.4); // More vibrant blue
        vec3 surf=vec3(0.1, 0.4, 0.7);
        vec3 shimmer=vec3(0.7, 0.9, 1.0);
        float nv=noise(wuv*20.+uTime*.5);
        vec3 col=mix(deep,surf,nv*.6);
        float spec=pow(nv,4.)*.5;
        col=mix(col,shimmer,spec);
        float edge=smoothstep(0.,.15,uv.x)*smoothstep(1.,.85,uv.x)*smoothstep(0.,.15,uv.y)*smoothstep(1.,.85,uv.y);
        gl_FragColor=vec4(col,edge*.9);
      }
    `
  }), []);

  useFrame((state) => {
    if (meshRef.current) {
      (meshRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  return (
    <mesh ref={meshRef} position={[-8, 1.5, 8]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[30, 20]} />
      <shaderMaterial attach="material" args={[shaderArgs]} transparent side={THREE.DoubleSide} />
    </mesh>
  );
}

// ── CAMERA RIG ──
function CameraRig() {
  const { camera } = useThree();
  const scroll = useScroll();

  const CAMERA_PATH = useMemo(() => [
    { pos: [0, 25, 50], look: [0, 8, 0] },
    { pos: [10, 18, 35], look: [0, 10, -5] },
    { pos: [15, 14, 20], look: [5, 12, -10] },
    { pos: [8, 12, 5], look: [0, 14, -15] },
    { pos: [0, 16, -5], look: [-5, 13, -20] },
    { pos: [-10, 18, -15], look: [0, 10, -25] },
    { pos: [0, 22, -30], look: [0, 8, -40] },
  ], []);

  useFrame(() => {
    const t = scroll.offset;
    const total = CAMERA_PATH.length - 1;
    const idx = Math.min(Math.floor(t * total), total - 1);
    const alpha = t * total - idx;
    const a = CAMERA_PATH[idx];
    const b = CAMERA_PATH[Math.min(idx + 1, total)];
    const smoothAlpha = alpha * alpha * (3 - 2 * alpha);

    camera.position.set(
      a.pos[0] + (b.pos[0] - a.pos[0]) * smoothAlpha,
      a.pos[1] + (b.pos[1] - a.pos[1]) * smoothAlpha,
      a.pos[2] + (b.pos[2] - a.pos[2]) * smoothAlpha
    );
    camera.lookAt(
      a.look[0] + (b.look[0] - a.look[0]) * smoothAlpha,
      a.look[1] + (b.look[1] - a.look[1]) * smoothAlpha,
      a.look[2] + (b.look[2] - a.look[2]) * smoothAlpha
    );
  });

  return null;
}

export default function Experience() {
  return (
    <div className="fixed inset-0 z-0 bg-[#080c18]">
      <Canvas shadows gl={{ antialias: true }} camera={{ fov: 60, position: [0, 12, 30] }}>
        <Suspense fallback={null}>
          <ScrollControls pages={6} damping={0.2}>
            <CameraRig />
            
            {/* Warmer, brighter lighting */}
            <ambientLight intensity={1.5} color="#2a3a5e" />
            <directionalLight position={[20, 40, 15]} intensity={2.5} color="#fff4e0" castShadow />
            <pointLight position={[-10, 20, 10]} intensity={1.5} color="#ffd49a" />

            <Stars radius={150} depth={50} count={8000} factor={4} saturation={0.5} fade speed={1.5} />
            
            <MountainTerrain />
            <Water />
            <ShyrdakShader />
            
            <Environment preset="sunset" />
          </ScrollControls>
        </Suspense>
      </Canvas>
    </div>
  );
}

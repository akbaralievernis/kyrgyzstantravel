"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function ShyrdakShader() {
  const meshRef = useRef<THREE.Mesh>(null);

  const shaderArgs = useMemo(() => ({
    uniforms: {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(1000, 1000) },
      uMouse: { value: new THREE.Vector2(500, 500) },
    },
    vertexShader: `
      varying vec2 vUv;
      void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec2 uResolution;
      uniform vec2 uMouse;
      varying vec2 vUv;

      #define PI 3.14159265

      float diamond(vec2 p,float s){
        p=mod(p,s)-s*.5;
        return abs(p.x)+abs(p.y);
      }

      float shyrdak(vec2 uv, float scale){
        uv*=scale;
        vec2 cell=floor(uv);
        vec2 f=fract(uv)-.5;
        float d1=diamond(f*2.,1.);
        float pat=smoothstep(.48,.45,d1);
        float d2=diamond(f*2.,1.);
        pat+=smoothstep(.22,.18,d2)*.5;
        float pulse=sin(uTime*.4+cell.x*.8+cell.y*1.2)*.5+.5;
        return pat*(.3+pulse*.15);
      }

      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
      }

      void main(){
        vec2 uv=vUv;
        vec2 aspect=vec2(uResolution.x/uResolution.y,1.);
        vec2 aUv=uv*aspect;

        vec3 col=vec3(0.02,0.03,0.06);

        float s1=shyrdak(aUv*1.2+uTime*.01, 8.);
        float s2=shyrdak(aUv*2.4+uTime*.008+.5, 6.);
        float s3=shyrdak(aUv*.6+uTime*.005, 4.);

        vec3 gold=vec3(.42,.32,.16);
        vec3 ice=vec3(.18,.28,.38);

        col=mix(col, gold, s1*.12);
        col=mix(col, ice, s2*.08);
        col=mix(col, gold, s3*.06);

        vec2 mUv=uMouse/uResolution;
        float mdist=length(uv-mUv);
        col=mix(col, vec3(.06,.08,.14), smoothstep(.8,.0,mdist)*.15);

        float vign=length((uv-.5)*1.6);
        col*=1.-vign*.85;

        float grain=noise(uv*800.+uTime*60.)*.03;
        col+=grain;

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
    <mesh ref={meshRef} renderOrder={-999}>
      <planeGeometry args={[100, 100]} />
      <shaderMaterial attach="material" args={[shaderArgs]} depthWrite={false} depthTest={false} />
    </mesh>
  );
}

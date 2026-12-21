"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useMemo } from "react";
import * as THREE from "three";

function Arch({position,color}:{position:[number,number,number];color:string}) {
  const shape=useMemo(()=>{
    const outer=1.35,inner=.98,base=1.45;
    const outline=new THREE.Shape();
    outline.moveTo(-outer,0);
    outline.lineTo(-outer,base);
    outline.absarc(0,base,outer,Math.PI,0,true);
    outline.lineTo(outer,0);outline.lineTo(inner,0);
    outline.lineTo(inner,base);outline.absarc(0,base,inner,0,Math.PI,false);
    outline.lineTo(-inner,0);outline.closePath();
    return outline;
  },[]);
  return <mesh position={position} castShadow receiveShadow><extrudeGeometry args={[shape,{depth:.28,bevelEnabled:true,bevelThickness:.025,bevelSize:.025,bevelSegments:2,curveSegments:24}]}/><meshStandardMaterial color={color} roughness={.84}/></mesh>;
}
export default function Pavilion({angle}:{angle:number}){
  return <Canvas shadows camera={{position:[6,4.3,7],fov:37}} dpr={[1,1.4]} frameloop="demand" gl={{antialias:true,powerPreference:"low-power"}} aria-label="Interactive architectural pavilion, drag to orbit" >
    <color attach="background" args={["#ded0bd"]}/>
    <ambientLight intensity={1.4}/><directionalLight position={[-4,7,5]} intensity={2.2} color="#fff2df" castShadow shadow-mapSize={[1024,1024]} shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5} shadow-bias={-.0005}/><directionalLight position={[5,2,-4]} intensity={.7}/>
    <group rotation={[0,angle,0]}>
    <mesh position={[0,-.14,0]} receiveShadow><boxGeometry args={[5,.28,5.6]}/><meshStandardMaterial color="#b49e83" roughness={.9}/></mesh>
    <Arch position={[0,0,1.65]} color="#f1e5d2"/>
    <Arch position={[0,0,.35]} color="#d5c1a7"/>
    <Arch position={[0,0,-.95]} color="#ae9274"/>
    <mesh position={[0,.5,-1.9]} castShadow receiveShadow><cylinderGeometry args={[.55,.55,1,32]}/><meshStandardMaterial color="#8d6b4e" roughness={.8}/></mesh>
    </group>
    <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={.45} maxPolarAngle={1.4} target={[0,1.05,0]}/>
  </Canvas>;
}

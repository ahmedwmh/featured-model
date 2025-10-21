import React from 'react'
import { OrbitControls, PerspectiveCamera, View } from '@react-three/drei'
import Model from './IPhone'
import Lights from '../components/Lights';
import * as THREE from 'three';
function ModelView({index,gsapType,groupRef,controllRef,item,size}) {
  return (
   <View 
    index={index} 
    id={gsapType} 
    className={`w-full h-full absolute ${index === 2 ? 'right-[-100%]' : ''}`}>

    {/*Lightds  */}
    <Lights />
    <ambientLight  intensity={0.3}/>


    {/* CAMERA & CONTROLS */}
    <PerspectiveCamera  makeDefault position={[0,0,4]}/>
    <OrbitControls 
    makeDefault
    target={new THREE.Vector3(0,0,0)}
    />

      <group ref={groupRef} name={`${index === 1 ? 'small' : 'large'} `} position={[0,0,0]}>
        <Model  
          scale={index === 1 ? [15,15,15] : [17,17,17]}
          item={item}
          size={size}
        />
      </group>


   </View>
  )
}

export default ModelView

import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useRef } from 'react'

// creating a rotating cube component
const RotatingCube = ()=>{

  const meshref = useRef(); // reference to the mesh object because we want to manipulate it
// using  useFrame hook to rotate the cube on each frame
//why use useFrame and useRef here ?
// useFrame is a hook provided by react-three-fiber that allows us to execute code on every frame of the render loop. This is useful for creating animations or updating the scene in real-time.
// useRef is a React hook that provides a way to create a mutable reference that persists across re-renders. In this case, we use useRef to get a reference to the mesh object so that we can manipulate its properties (like rotation) directly.
  useFrame(() => {
    if(meshref.current){
      meshref.current.rotation.x += 0.01;
      meshref.current.rotation.y += 0.01;
    }
  })

  return (

    <mesh ref={meshref}>
      <boxGeometry args={[1,1,1]}></boxGeometry>
      <meshStandardMaterial color={'#FF6347'}></meshStandardMaterial>


    </mesh>
  )
}


const App = ()=>{


  return (
   <Canvas style={{height: '100vh', width: '100vw', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>

    {/* enabling the controls for zoom, rotate and pan */}
    <OrbitControls enableZoom enableRotate enablePan></OrbitControls>
    <directionalLight position={[1,2,3]} intensity={1.5} color={0x9CDBA6}></directionalLight>

    {/* //providing color to the background */}
    <color attach="background" args={['#F0F0F0']}></color>

    {/* creating the cube object  */}
    <RotatingCube/>

   </Canvas>
  )
}

export default App;

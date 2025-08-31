import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
const canvas = document.getElementById('canvas');

//1. create scene
const scene = new THREE.Scene();
scene.background = new THREE.Color('#F0F0F0');


//2. create camera

const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
camera.position.z = 5;


//3. create and add a cube object
const geometry = new THREE.DodecahedronGeometry();
const material = new THREE.MeshBasicMaterial({ color: '#468585'});
const dodecahedron = new THREE.Mesh(geometry, material);


const boxgeometry = new THREE.BoxGeometry(2, 0.1, 2);
const boxmaterial = new THREE.MeshBasicMaterial({ color: '#B4B4B3'});
const box = new THREE.Mesh(boxgeometry, boxmaterial);
box.position.y = -1.5;


scene.add(dodecahedron);
scene.add(box);


//4. add lighting
const light = new THREE.SpotLight(0x9CDBA6, 10);
light.position.set(1, 1, 1); //{x, y, z}

scene.add(light);


//5. set up renderer
const renderer = new THREE.WebGLRenderer({canvas: canvas, antialias: true});
renderer.setSize(window.innerWidth, window.innerHeight);

renderer.setPixelRatio(window.devicePixelRatio);

//6. add orbitControl

const control = new OrbitControls(camera, renderer.domElement);
control.enableDamping = true;
control.dampingFactor = 0.05;
control.screenSpacePanning = false;
control.enableZoom = true;
control.enablePan = true;

//7. animate the scene
function animate(){
    requestAnimationFrame(animate);
    dodecahedron.rotation.x += 0.01;
    dodecahedron.rotation.y += 0.01;

    box.rotation.y += 0.005;

    control.update();

    renderer.render(scene, camera);
}

//8. hanle window resizing
window.addEventListener('resize', ()=>{
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});



animate();



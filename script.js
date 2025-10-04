import * as THREE from 'three';

const canvas = document.querySelector('canvas.webgl');

// Scene 
const scene = new THREE.Scene();

// Object
const road = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 11, 1),
    new THREE.MeshBasicMaterial({ color: '#828282' })
)
road.rotation.x = -3.8;

// Pavement group
const pavement = new THREE.Group();
const boundary1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 20, 1),
    new THREE.MeshBasicMaterial({ color: '#EDC001' })
)
boundary1.rotation.x = -3.8;
boundary1.position.set(-2, 0, -1)
pavement.add(boundary1);

const boundary2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 20, 1),
    new THREE.MeshBasicMaterial({ color: '#EDC001' })
)
boundary2.rotation.x = -3.8;
boundary2.position.set(2, 0, -1)
pavement.add(boundary2);

const black1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.51, 2, 1),
    new THREE.MeshBasicMaterial({ color: '#000000' })
)
black1.rotation.x = -3.8;
black1.position.set(-2, 0, -1)
pavement.add(black1);

const black2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.51, 2, 1),
    new THREE.MeshBasicMaterial({ color: '#000000' })
)
black2.rotation.x = -3.8;
// Adjust both Y and Z to create proper spacing along the slope
black2.position.set(-2, 3, -3.29) 
pavement.add(black2);

const black3 = new THREE.Mesh(
    new THREE.BoxGeometry(0.51, 1, 0.8),
    new THREE.MeshBasicMaterial({ color: '#000000' })
)
black3.rotation.x = -3.8;
// Adjust both Y and Z to create proper spacing along the slope
black3.position.set(-2, -2, 0.7) 
pavement.add(black3);

const black4 = new THREE.Mesh(
    new THREE.BoxGeometry(0.51, 2, 1),
    new THREE.MeshBasicMaterial({ color: '#000000' })
)
black4.rotation.x = -3.8;
// Adjust both Y and Z to create proper spacing along the slope
black4.position.set(-2, 6.7, -5.95) 
pavement.add(black4);

const black5 = new THREE.Mesh(
    new THREE.BoxGeometry(0.51, 2, 1),
    new THREE.MeshBasicMaterial({ color: '#000000' })
)
black5.rotation.x = -3.8;
black5.position.set(2, 0, -1)
pavement.add(black5);

const black6 = new THREE.Mesh(
    new THREE.BoxGeometry(0.51, 2, 1),
    new THREE.MeshBasicMaterial({ color: '#000000' })
)
black6.rotation.x = -3.8;
// Adjust both Y and Z to create proper spacing along the slope
black6.position.set(2, 3, -3.29) 
pavement.add(black6);

const black7 = new THREE.Mesh(
    new THREE.BoxGeometry(0.51, 1, 0.8),
    new THREE.MeshBasicMaterial({ color: '#000000' })
)
black7.rotation.x = -3.8;
// Adjust both Y and Z to create proper spacing along the slope
black7.position.set(2, -2, 0.7) 
pavement.add(black7);

const black8 = new THREE.Mesh(
    new THREE.BoxGeometry(0.51, 2, 1),
    new THREE.MeshBasicMaterial({ color: '#000000' })
)
black8.rotation.x = -3.8;
// Adjust both Y and Z to create proper spacing along the slope
black8.position.set(2, 6.7, -5.95) 
pavement.add(black8);

const whites = new THREE.Group();
const line1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.30, 1, 1),
    new THREE.MeshBasicMaterial({ color: '#ffffff' })
)
line1.rotation.x = -3.8;
line1.position.set(0, 0, 0)
whites.add(line1);

const line2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.30, 1, 1),
    new THREE.MeshBasicMaterial({ color: '#ffffff' })
)
line2.rotation.x = -3.8;
line2.position.set(0, -1.29, 1)
whites.add(line2);

const line3 = new THREE.Mesh(
    new THREE.BoxGeometry(0.30, 1, 1),
    new THREE.MeshBasicMaterial({ color: '#ffffff' })
)
line3.rotation.x = -3.8;
line3.position.set(0, 1.8, -1.2)
whites.add(line3);

const line4 = new THREE.Mesh(
    new THREE.BoxGeometry(0.30, 1, 1),
    new THREE.MeshBasicMaterial({ color: '#ffffff' })
)
line4.rotation.x = -3.8;
line4.position.set(0, 4.4, -3.2)
whites.add(line4);

scene.add(road, pavement, whites);

// Sizes 
const sizes = {
    width: 1350,
    height: 610
}

// Camera 
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height);
camera.position.z = 3;

// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true
});
renderer.setSize(sizes.width, sizes.height);
renderer.setClearColor('green');
renderer.render(scene, camera);
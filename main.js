import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

// Crear la escena, cámara y renderizador
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Crear las geometrías y materiales para los cubos
const geometry = new THREE.BoxGeometry(1, 1, 1);

const materialVerde = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
const materialAzul = new THREE.MeshStandardMaterial({ color: 0x0000ff });
const materialRojo = new THREE.MeshStandardMaterial({ color: 0xff0000 });

// Crear los tres cubos
const cubeVerde = new THREE.Mesh(geometry, materialVerde);
const cubeAzul = new THREE.Mesh(geometry, materialAzul);
const cubeRojo = new THREE.Mesh(geometry, materialRojo);

// Posicionar los cubos en diferentes lugares
cubeVerde.position.x = -2; // izquierda
cubeAzul.position.x = 0;   // centro
cubeRojo.position.x = 2;   // derecha

// Agregar los cubos a la escena
scene.add(cubeVerde);
scene.add(cubeAzul);
scene.add(cubeRojo);

// Agregar una luz direccional
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 5, 5).normalize();
scene.add(directionalLight);

// Posicionar la cámara
camera.position.z = 5;

// Función de animación con rotaciones y velocidades diferentes
function animate() {
  // Cubo verde: rotación lenta
  cubeVerde.rotation.x += 0.01;
  cubeVerde.rotation.y += 0.02;

  // Cubo azul: rotación media
  cubeAzul.rotation.x += 0.02;
  cubeAzul.rotation.y += 0.03;

  // Cubo rojo: rotación rápida y en sentido contrario
  cubeRojo.rotation.x -= 0.03;
  cubeRojo.rotation.y -= 0.04;

  renderer.render(scene, camera);
}

// Iniciar la animación
renderer.setAnimationLoop(animate);

import { BufferAttribute, BufferGeometry, Points, PointsMaterial } from 'three';

import { Webgl } from './js/webgl';

import './styles/index.scss';

const container = document.getElementById('scene')!;

const webgl = new Webgl(container, {
  near: 0.1,
  far: 50,
  fov: 75,
  perspective: 0.1,
});

const pointsCount = 500_000;

const positionsArray = new Float32Array(pointsCount * 3);
const colorsArray = new Float32Array(pointsCount * 3);

for (let i = 0; i < pointsCount; i++) {
  const i3 = i * 3;

  positionsArray[i3 + 0] = Math.random() * 2 - 1;
  positionsArray[i3 + 1] = Math.random() * 2 - 1;
  positionsArray[i3 + 2] = Math.random() * 2 - 1;

  colorsArray[i3 + 0] = Math.random();
  colorsArray[i3 + 1] = Math.random();
  colorsArray[i3 + 2] = Math.random();
}

const positionsAttr = new BufferAttribute(positionsArray, 3);
const colorsAttr = new BufferAttribute(colorsArray, 3);

const bufferGeo = new BufferGeometry();
bufferGeo.setAttribute('position', positionsAttr);
bufferGeo.setAttribute('color', colorsAttr);

const material = new PointsMaterial({
  size: 0.001,
  vertexColors: true,
  // sizeAttenuation: false,
});

const mesh = new Points(bufferGeo, material);

webgl.scene.add(mesh);

webgl.camera.position.set(0, 0, 0);

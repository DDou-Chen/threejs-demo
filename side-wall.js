import * as THREE from "three";

/**
 * shape + ExtrudeGeometry 拉伸出来的
 * sideWall 的 uv 坐标是大几千的
 * 这种就要把它 repeat 设置为 0.0001 之类的才可以
 * 就是乘积差不多是 1，那就是相当于正常的重复一次了
 * 比如我们设置的 0.0005，它乘以 2000 正好是 1
 */

const loader = new THREE.TextureLoader();
const texture = loader.load("./assets/zhuan.jpg");
texture.colorSpace = THREE.SRGBColorSpace;
texture.wrapS = THREE.RepeatWrapping;
texture.wrapT = THREE.RepeatWrapping;
texture.repeat.x = 0.0005;
texture.repeat.y = 0.0005;

const shape = new THREE.Shape();
shape.moveTo(0, 0);
shape.lineTo(0, 2000);
shape.lineTo(-1500, 3000);
shape.lineTo(-3000, 2000);
shape.lineTo(-3000, 0);

const windowPath = new THREE.Path();
windowPath.moveTo(-600, 400);
windowPath.lineTo(-600, 1600);
windowPath.lineTo(-2400, 1600);
windowPath.lineTo(-2400, 400);
shape.holes.push(windowPath);

const geometry = new THREE.ExtrudeGeometry(shape, {
  depth: 100,
});
const material = new THREE.MeshLambertMaterial({
  // color: new THREE.Color("lightgrey"),
  map: texture,
  aoMap: texture,
});

const sideWall = new THREE.Mesh(geometry, material);

console.log("sideWall:::", sideWall);

export default sideWall;

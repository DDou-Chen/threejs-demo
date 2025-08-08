import * as THREE from "three";

/**
 * BoxGeometry
 * 默认 uv 坐标就是从 0,0 到 1,1 的坐标
 * 通过这个来映射纹理贴图上对应位置的颜色
 * 设置 repeat.x 为 2，那就是水平重复两次
 */

const loader = new THREE.TextureLoader();
const texture = loader.load("./assets/zhuan.jpg");
texture.colorSpace = THREE.SRGBColorSpace;
// 设置 texture.repeat.x 就需要同时设置 texture.wrapS 为 RepeatWrapping
texture.wrapS = THREE.RepeatWrapping;
texture.repeat.x = 2; // 水平方向重复 2 次

// 后墙不用留窗户，直接用 BoxGeometry
const geometry = new THREE.BoxGeometry(4000, 2000, 100);
const material = new THREE.MeshLambertMaterial({
  // color: new THREE.Color("lightgrey"),
  map: texture,
  aoMap: texture,
});
const behindWall = new THREE.Mesh(geometry, material);
behindWall.translateY(1150);
behindWall.translateZ(-1450);

export default behindWall;

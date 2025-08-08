import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import house from "./house.js";
import grass from "./grass.js";
import { gui } from './roof.js';

const scene = new THREE.Scene();

// 什么颜色，从哪到哪的范围内起雾，雾是线性加深的
scene.fog = new THREE.Fog(0xcccccc, 1000, 40000);

const fogControl = gui.addFolder("雾");
fogControl.add(scene.fog, "near").step(100);
fogControl.add(scene.fog, "far").step(1000);

scene.add(house);
scene.add(grass); // 草地

const directionLight = new THREE.DirectionalLight(0xffffff); // 平行光
directionLight.position.set(3000, 3000, 3000);
scene.add(directionLight);

const ambientLight = new THREE.AmbientLight(); // 环境光
scene.add(ambientLight);

const axesHelper = new THREE.AxesHelper(20000);
// scene.add(axesHelper);

const width = window.innerWidth;
const height = window.innerHeight;

const camera = new THREE.PerspectiveCamera(60, width / height, 1, 30000);
camera.position.set(5000, 5000, 5000);
camera.lookAt(0, 0, 0);

/**
 * 深度冲突
 * 就是当两个物体重合之后，渲染器不知道哪个在上面，哪个在下面
 * 所以会闪烁
 *
 * 解决方法
 * 1、修改一下 translateY，让一个物体有一点偏移，不完全重合就好了(如foundation)
 * 2、开启深度缓冲区，专门用来解决深度冲突的问题
 *
 * 但如果你想明确xx的面在上面，那还是要设置下偏移
 */
const renderer = new THREE.WebGLRenderer({
  logarithmicDepthBuffer: true, // 开启深度缓冲区，解决深度冲突
});
renderer.setSize(width, height);
renderer.setClearColor(new THREE.Color("skyblue")); // 天空

function render() {
  renderer.render(scene, camera);
  requestAnimationFrame(render);
}

render();

document.body.append(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);

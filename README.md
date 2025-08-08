### 总结

这节我们用前面学的生成几何体的 API 画了一个房子。

主要是用 Shape 画出形状，然后用 ExtrudeGeometry 来拉伸成几何体。通过 shape.holes 来挖洞。

位置的调节、旋转角度的调节是比较麻烦的，我们可以计算，也可以用 dat.gui 来可视化调试，两者结合。

给房子贴上了纹理贴图、加上了草地、设置了天空和雾，又做了相机动画。

纹理贴图要注意的是 ExtrudeGeometry 这种生成的几何体，uv 坐标会很大，要设置 texture.repeat 为很小的值，比如 0.0005 这种，原则就是和 uv 坐标相乘等于 1

草地用的 PlaneGeometry，天空是直接用 renderer.setClearColor，雾是设置在 scene.fog 的，可以用 dat.gui 可视化调试。

相机动画这次我们做了圆周运动，确定一个半径，然后用 sin、cos 求 x、z 坐标就可以了，y 坐标固定，这样就是一个旋转的相机动画。

这个盖房子的实战，我们练习了很多东西：

曲线和生成几何体
纹理贴图
相机动画
dat.gui 可视化调试
还处理了模型闪烁也就是深度冲突问题，可以让物体有一点微小的偏移，也可以开启 renderer 的 logarithmicDepthBuffer 深度缓冲区选项。

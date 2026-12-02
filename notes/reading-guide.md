# 同一个杯子，三种三维条件

[返回论文目录](../README.zh-CN.md)

![同一杯子和同一机位分别输出着色图、深度图和物体坐标图](../assets/proxy-passes.png)

*本仓库原创示意图。左图是着色后的表面，中图编码相机深度（近亮远暗），右图的 RGB 三通道编码杯子局部空间的 XYZ。三幅图来自相同几何和机位。*

### 先平移相机，杯子保持静止

令焦距为 800 像素，相机向右平移 10 厘米，光轴方向保持不变。静止点的水平像素位移是 Δu = −fB/Z。因此 2 米处的杯子向左移 40 像素，4 米处的墙上标记只移 20 像素。右移镜头后，原先被杯子遮住的墙面开始露出。先看 GEN3C 的可见性 mask，再看最终补出的墙面，就能分清哪些像素有观测、哪些需要生成。[GEN3C 笔记](camera.md#gen)

### 再转动杯子，相机保持静止

只跟踪杯子中心时，自转前后几乎没有区别。有杯把的网格能改变轮廓和遮挡；若要知道杯身字样转到了哪里，还需要表面对应。稳定 UV、首帧赋色的 3D 跟踪点，以及物体局部坐标图，都能在这个环节传递信息。右图中的颜色随杯子表面转动；生成视频里的真实颜色来自参考图、材质或生成器。[Generative Rendering](rendering.md#gr) · [Diffusion as Shader](motion.md#das) · [GO-Renderer](editing.md#go)

### 最后把两个运动叠加

让相机右移、杯子转半圈，记下杯把首次消失和重新出现的帧。先检查代理中这两个时刻是否正确，再看成片。若代理和成片的轮廓都正确、杯身文字却改变，优先检查参考视角对背面的覆盖。若连背景也跟杯子一起移动，分别检查相机控制与物体控制的分支。[VerseCrafter](motion.md#verse) · [TrajectoryCrafter](camera.md#traj)

### 四条精读路线

- **已有 Blender 动画**　从 [Generative Rendering](rendering.md#gr) 的 UV 对应和噪声开始，再读 [VideoFrom3D](rendering.md#v3) 怎样用首末锚点约束中间帧。
- **已有实拍视频**　对读 [TrajectoryCrafter](camera.md#traj) 的逐帧点云与 [Vista4D](camera.md#vista) 的跨帧静态点。重点看训练中制造的空洞是否像真实换机位时的错位。
- **人体与接触**　从 [Champ](human.md#ch) 的体型重定向读到 [ManiVideo](human.md#mani) 的多层遮挡。可见轮廓正确仍不足以证明隐藏手指的位置正确。
- **材料与受力**　对比 [PhysMotion](physics.md#phys) 的物质点法和 [PhysCtrl](physics.md#physctrl) 的轨迹预测。固定图像和相机，只改材料；先测点的位移和穿透，再看 RGB。

**如何解读数字**　不同论文的视角、视频时长和数据划分不同。笔记里的数值来自相应原文；适合跨方法比较的是同一评测协议下的结果。数值已按引文核对，未在本仓库重新运行训练。

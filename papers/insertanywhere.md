# InsertAnywhere

InsertAnywhere: Geometrically Grounded and Optics-Aware Video Object Insertion

同行评审　·　[ECCV 2026](https://doi.org/10.1007/978-3-032-37393-9_4) · [论文](https://arxiv.org/pdf/2512.17504) · [作者项目](https://myyzzzoooo.github.io/InsertAnywhere/)

Hoiyeong Jin、Hyojin Jang、Junha Hyung、Jeongho Kim、Kinam Kim、Dongjin Kim、Huijin Choi、Hyeonji Kim、Jaegul Choo

## 代理怎样进入视频生成

**三维表示**　由参考图建立的独立刚体点云，以及源视频重建的动态场景点云

**作者实际做的改动**　在锚定帧平移、旋转、缩放参照物体；邻近场景的三维运动决定后续跟随位置。

**从几何到像素**　重投影产生含遮挡的对象掩码序列，用源视频、该掩码和参照图驱动扩散编辑，生成插入物及光照相互作用。

## 实验与证据

图 2 和式 (1) 给出可编辑的旋转、平移、尺度；作者项目逐步展示掩码传播与光学效果。

§3.2–3.3，图 2，式 (1)　[原文定位](https://arxiv.org/html/2512.17504)

[返回同类论文](../README.zh-CN.md#motion)

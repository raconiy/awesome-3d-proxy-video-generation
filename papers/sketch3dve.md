# Sketch3DVE

Sketch3DVE: Sketch-based 3D-Aware Scene Video Editing

同行评审　·　[SIGGRAPH 2025](https://doi.org/10.1145/3721238.3730623) · [论文](https://arxiv.org/pdf/2508.13797) · [作者项目](https://geometrylearning.com/Sketch3DVE/) · [代码](https://github.com/IGLICT/Sketch3DVE)

Feng-Lin Liu、Shi-Yang Li、Yan-Pei Cao、Hongbo Fu、Lin Gao

## 代理怎样进入视频生成

**三维表示**　可以替换局部几何的场景点云，以及用来传播编辑范围的三维网格。

**作者实际做的改动**　在首帧用草图、掩码和文字改变场景局部；把新内容的深度对齐到原点云再写入，保留未改部分。用户通过草图控制三维改动，随后可在原摄像机路径上从不同方向看到它。

**从几何到像素**　DUSt3R 建立源点云与机位。用未修改区域拟合新深度的尺度与偏移，渲染新点云和逐帧编辑掩码，将它们与源视频共同送入增加控制块的 CogVideoX。

## 实验与证据

图 2 可追踪首帧草图如何影响后续视角。作者比较用 ICP 的替代对齐方法；补充实验还向编辑区域的深度加噪声或统一偏移，检查视频重建质量。

§3.2 点云编辑、§3.3 三维掩码传播、§3.4 条件视频扩散，以及附录深度扰动实验。　[原文定位](https://arxiv.org/html/2508.13797v1)

[返回同类论文](../README.zh-CN.md#motion)

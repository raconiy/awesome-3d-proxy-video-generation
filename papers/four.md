# 4Director

4Director: Controlling Video World Models with Rigid 3D Geometry

预印本　·　[arXiv 2026](https://arxiv.org/abs/2610.02160) · [论文](https://arxiv.org/abs/2610.02160) · [作者项目](https://stability-ai.github.io/4director/) · [作者仓库](https://github.com/VVeiCao/4Director)

Wei Cao、Hao Zhang、Vikram Voleti、Yuqun Wu、Mallikarjun B R、Shimon Vainer、Mark Boss、Yaoyao Liu

## 代理怎样进入视频生成

**三维表示**　从首帧恢复、带规范坐标的逐对象网格

**作者实际做的改动**　为每个物体逐帧指定刚体变换，可同时改变相机轨迹。

**从几何到像素**　从新对象和相机位姿渲染深度视频，经 Motion Adapter 引导世界模型生成成片。

## 实验与证据

RealCOD-Rigid 含 20,774 段。IG-IoU 同时考察物体是否到达指定位置、出现的是否仍是指定物体。

方法与 RealCOD-Rigid、IG-IoU 实验　[原文定位](https://arxiv.org/html/2610.02160v1)

**解读范围**　网格本身只规定刚体运动，非刚性二级动态由生成器推断。

[返回同类论文](../README.zh-CN.md#motion)

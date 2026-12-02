# Shape-for-Motion

Shape-for-Motion: Precise and Consistent Video Editing with 3D Proxy

同行评审　·　[SIGGRAPH Asia 2025](https://doi.org/10.1145/3757377.3763816) · [论文](https://arxiv.org/pdf/2506.22432) · [作者项目](https://shapeformotion.github.io/) · [代码](https://github.com/yuhaoliu7456/Shape-for-Motion)

Yuhao Liu、Tengfei Wang、Fang Liu、Zhenwei Wang、Rynson W.H. Lau

## 代理怎样进入视频生成

**三维表示**　由源视频重建的对象网格，跨帧共享顶点对应

**作者实际做的改动**　编辑一帧的规范网格，再把编辑传播到整段。图 1 把一棵树放到车顶，也分别转动角色背部和头部。

**从几何到像素**　分别渲染编辑网格的几何与纹理，两路条件引导视频扩散重写原片。

## 实验与证据

图 1 并列源片、三维编辑和输出帧，可直接查看车顶插入与姿态改动。

图 1–2，§3.1–3.3　[原文定位](https://arxiv.org/html/2506.22432v1)

## 训练、推理与局限

**训练与数据**　把编辑后法线和粗纹理分别供给几何控制器、纹理增强网络。训练用真实帧作目标，对前景参考做几何增强，对目标纹理做 SLIC、模糊和降采样，构造自监督配对。

**推理与使用**　看同一处修改在被遮挡、离开画面、再次出现后是否留在同一表面。作者 V3DBench 含 22 段，覆盖姿势、旋转、缩放、平移、纹理和组合六类编辑。

**局限与诊断**　编辑传播依赖源视频的重建和对应。若坏帧先出现在逐帧网格，调最终去噪强度很难修好。应并排看法线、粗纹理和生成结果。

[返回同类论文](../README.zh-CN.md#motion)

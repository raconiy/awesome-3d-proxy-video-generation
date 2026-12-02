# Diffusion as Shader

Diffusion as Shader: 3D-aware Video Diffusion for Versatile Video Generation Control

同行评审　·　[SIGGRAPH 2025](https://doi.org/10.1145/3721238.3730607) · [论文](https://arxiv.org/pdf/2501.03847) · [作者项目](https://igl-hkust.github.io/das/) · [代码](https://github.com/IGL-HKUST/DiffusionAsShader)

Zekai Gu、Rui Yan、Jiahao Lu、Peng Li、Zhiyang Dou、Chenyang Si、Zhen Dong、Qifeng Liu、Cheng Lin、Ziwei Liu、Wenping Wang、Yuan Liu

## 代理怎样进入视频生成

**三维表示**　动画网格上的可追踪三维表面点，颜色由三维位置编码

**作者实际做的改动**　使用外部网格动画安排表面运动，以参照首帧指定目标外观。

**从几何到像素**　将同一表面点跨帧渲染成同色轨迹视频，作为图生视频扩散模型的显式条件。

## 实验与证据

图 1b 展示动画网格到视频；该分支具有明确的三维输入和投影。

图 1b，§3.3–3.4　[原文定位](https://arxiv.org/html/2501.03847v1)

## 训练、推理与局限

**训练与数据**　真实视频来自 MiraData，用 SpatialTracker 跟踪每段 4,900 个点；合成数据由 Mixamo 网格与动画直接提供对应。49 帧、720×480、AdamW、学习率 1e−4，2,000 步，有效 batch 64，论文报告 8 张 H800 约三天。

**推理与使用**　同一条件接口可接物体变换、网格动画、相机控制与运动迁移。若做一个带标记的杯子旋转，杯身表面的固定色点应随材料表面转动。

**局限与诊断**　单看深度图很难区分近似圆柱绕自身轴转了多少；固定身份的表面点能留下证据。若点太稀、跟踪跳到别的物体或长时完全遮挡，身份约束也会失效。

[返回同类论文](../README.zh-CN.md#motion)

# StreetCrafter

StreetCrafter: Street View Synthesis with Controllable Video Diffusion Models

同行评审　·　[CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/html/Yan_StreetCrafter_Street_View_Synthesis_with_Controllable_Video_Diffusion_Models_CVPR_2025_paper.html) · [论文](https://arxiv.org/pdf/2412.13188) · [作者项目](https://zju3dv.github.io/streetcrafter/) · [代码](https://github.com/zju3dv/street_crafter)

Yunzhi Yan、Zhen Xu、Haotong Lin、Haian Jin、Haoyu Guo、Yida Wang、Kun Zhan、Xianpeng Lang、Hujun Bao、Xiaowei Zhou、Sida Peng

## 代理怎样进入视频生成

**三维表示**　按物体三维框聚合的动态激光点云与静态道路点云。

**作者实际做的改动**　改变动态车辆三维框及关联点云，分别平移、替换或移除道路中的车辆。

**从几何到像素**　对编辑后的激光点云按相机投影，用渲染结果作为与像素对齐的条件驱动视频扩散。

## 实验与证据

§5.4 图 7 在 Waymo 场景逐项给出移动车辆、替换车辆和移除车辆的编辑前后对照。

§5.4、图 7(a)–(c)　[原文定位](https://openaccess.thecvf.com/content/CVPR2025/papers/Yan_StreetCrafter_Street_View_Synthesis_with_Controllable_Video_Diffusion_Models_CVPR_2025_paper.pdf)

## 训练、推理与局限

**训练与推理**　扩散生成和动态场景拟合可分开使用；后者消化视频先验后提供快速的显式渲染。

**适用边界**　点云在远处和遮挡后较稀疏，补出的车辆外观并非传感器观测。

[返回同类论文](../README.zh-CN.md#motion)

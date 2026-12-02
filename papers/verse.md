# VerseCrafter

VerseCrafter: Dynamic Realistic Video World Model with 4D Geometric Control

同行评审　·　[CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_VerseCrafter_Dynamic_Realistic_Video_World_Model_with_4D_Geometric_Control_CVPR_2026_paper.html) · [论文](https://arxiv.org/pdf/2601.05138) · [作者项目](https://sixiaozheng.github.io/VerseCrafter_page/) · [代码](https://github.com/TencentARC/VerseCrafter)

Sixiao Zheng、Minghao Yin、Wenbo Hu、Xiaoyu Li、Ying Shan、Yanwei Fu

## 代理怎样进入视频生成

**三维表示**　同一世界坐标下的背景点云和逐对象三维高斯轨迹

**作者实际做的改动**　固定镜头改单个或多个主体的轨迹，或同时改变相机与对象运动。

**从几何到像素**　从目标相机渲染背景和高斯轨迹的 RGB、深度或掩码条件，经适配器送入冻结的 Wan2.1 视频模型。

## 实验与证据

§5.1 单列相机与对象联合控制；§3.2 的推理说明分别指定仅相机、仅物体和联合条件。

§3.1–3.2，§5.1　[原文定位](https://arxiv.org/html/2601.05138v1)

## 训练、推理与局限

**训练与数据**　VerseControl4D 来自真实视频的自动标注，使用 81 帧片段及相机、分割、深度。论文两阶段分别在 480p、720p 训练 2,500 步，各用全局 batch 16；推理 50 步，CFG 5。

**推理与使用**　可分别动相机、动对象、或两者同时动。复现时依次查看背景渲染、每个椭球的足迹以及两者深度，找出错误遮挡发生的位置。

**局限与诊断**　单高斯描述占位，对杯把、手指和纹理翻转约束有限；两个特征值接近时，相应主轴的转向也难从椭球外形观察。需要表面级控制时，可对读 GO-Renderer。

[返回同类论文](../README.zh-CN.md#motion)

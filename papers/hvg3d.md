# HVG-3D

HVG-3D: Bridging Real and Simulation Domains for 3D-Conditional Hand-Object Interaction Video Synthesis

同行评审　·　[CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Chen_HVG-3D_Bridging_Real_and_Simulation_Domains_for_3D-Conditional_Hand-Object_Interaction_CVPR_2026_paper.html) · [论文](https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_HVG-3D_Bridging_Real_and_Simulation_Domains_for_3D-Conditional_Hand-Object_Interaction_CVPR_2026_paper.pdf)

Mingjin Chen、Junhao Chen、Zhaoxin Fan、Yujian Lee、Zichen Dang、Lili Wang、Yawen Cui、Lap-Pui Chau、Yi Wang

## 代理怎样进入视频生成

**三维表示**　可在 Blender 中逐帧编辑的手与物体网格序列。

**作者实际做的改动**　作者在 Blender 中编辑手物网格动作，以新轨迹驱动真实首帧，而非仅重建或复播输入视频。

**从几何到像素**　将每帧网格转换为点云或三维跟踪序列；专门的 3D ControlNet 编码空间几何和运动，条件化视频扩散主干。

## 实验与证据

图 1 最后两行直接给出 Blender 编辑手物运动后的合成结果。论文另以真实交互片段报告表 1–2 的整帧和手物区域指标。

图 1 最后两行、正文 Inference and Practical Conditioning、表 1–2　[原文定位](https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_HVG-3D_Bridging_Real_and_Simulation_Domains_for_3D-Conditional_Hand-Object_Interaction_CVPR_2026_paper.pdf)

## 训练、推理与局限

**训练与推理**　真实视频可经检测、分割和 VGGT 重建生成条件；仿真网格也转成点云或轨迹以匹配同一接口，推理共享单张 RGB 首帧。

**适用边界**　输入需要未来手物几何运动，不能据该条件实验判断模型是否能从单帧独立预测接触动力学。

[返回同类论文](../README.zh-CN.md#actors)

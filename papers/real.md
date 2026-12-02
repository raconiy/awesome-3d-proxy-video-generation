# Real2Edit2Real

Real2Edit2Real: Generating Robotic Demonstrations via a 3D Control Interface

同行评审　·　[CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Real2Edit2Real_Generating_Robotic_Demonstrations_via_a_3D_Control_Interface_CVPR_2026_paper.html) · [论文](https://arxiv.org/pdf/2512.19402) · [作者项目](https://real2edit2real.github.io/) · [代码](https://github.com/Real2Edit2Real/Real2Edit2Real)

Yujie Zhao、Hongwei Fan、Di Chen、Shengcong Chen、Liliang Chen、Xiaoqi Li、Guanghui Ren、Hao Dong

## 代理怎样进入视频生成

**三维表示**　真实示教重建出的米制场景点云、操作物体与可重定向的机器人轨迹。

**作者实际做的改动**　改变物体初始摆放或高度，重定向机械臂轨迹并几何修正机器人姿态，形成新的操作示教。

**从几何到像素**　从编辑后的场景和机器人渲染随时间变化的深度；多条件视频模型结合深度、边缘、动作与相机射线图合成多视角 RGB。

## 实验与证据

项目给出杯子入篮、倒水、抬箱、扫码四种操作的头部和左右腕画面。控制链可在方法图 1–2 中逐项对应，论文另外评估用合成示教训练的策略。

项目图 1–2、Generated Demonstrations；论文 §3.3–3.4　[原文定位](https://real2edit2real.github.io/)

## 训练、推理与局限

**训练与推理**　编辑三维点云后需重算机器人深度，使外观条件和动作一致。用生成视频训练的策略单独在真实任务中检验。

**适用边界**　依赖有尺度的重建与机器人姿态校正；论文的演示数量和收益对应其特定任务。

[返回同类论文](../README.zh-CN.md#actors)

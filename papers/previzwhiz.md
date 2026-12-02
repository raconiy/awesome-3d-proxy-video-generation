# PrevizWhiz

PrevizWhiz: Combining Rough 3D Scenes and 2D Video to Guide Generative Video Previsualization

同行评审　·　[CHI 2026](https://doi.org/10.1145/3772318.3790534) · [论文](https://erzhenh.com/pdfs/chi2026-PrevizWhiz.pdf) · [作者项目](https://www.research.autodesk.com/publications/previzwhiz-combining-rough3d-scenes-2dvideo-generative-video-previsualization/)

Erzhen Hu、Frederik Brudy、David Ledo、George Fitzmaurice、Fraser Anderson

## 代理怎样进入视频生成

**三维表示**　可搭建的粗三维布景、角色、道具与镜头时间线。

**作者实际做的改动**　在三维场地中安排角色站位和运动路径，调整光照、构图及动作发生的时间。可将真实表演片段附加到角色区域，为同一套走位增添细节。

**从几何到像素**　渲染粗场景的布局与动作，再按选用的工作流将深度、骨架等引导与风格化首帧组合，交给 Wan、Wan Fun Control 或 VACE 生成预演片段。三维布局和参考表演分别控制站位与局部动作。

## 实验与证据

10 位影视或动画从业者完成室内和室外两项任务。室外任务包含两人交谈及其中一人离开过街；比较依据是任务结果、SUS 和访谈。

图 1 给出布景、时间线和生成输出。§3.7 描述从场景到控制视频的工作流，用户研究列出参与者与具体分镜任务。　[原文定位](https://arxiv.org/html/2602.03838v1)

[返回同类论文](../README.zh-CN.md#layout)

# VideoCraft

VideoCraft: A Mixed Reality-empowered Video Generation Workflow with Spatial Layer Editing for Concept Video Creation

同行评审　·　[UIST 2025](https://doi.org/10.1145/3746059.3747606) · [论文](https://cislab.hkust-gz.edu.cn/media/documents/UIST_2025_VideoCraft.pdf) · [作者项目](https://videocraft.liboyu.space/)

Boyu Li、Lin-Ping Yuan、Zeyu Wang

## 代理怎样进入视频生成

**三维表示**　在混合现实现场放置的三维空间图层，可取球、立方体、圆柱、圆锥或自定义网格。

**作者实际做的改动**　选择基本体，或捏合手势逐点构造网格，指定现实空间内要改变的区域。用户可以在相同现场调整图层形状、属性和状态，比较局部外观或空间结构的变化。

**从几何到像素**　先拍摄包含虚拟构型的混合现实视频，使空间图层规定修改的位置与范围，再用视频到视频模型生成概念片。实现使用 Runway Gen-3 Turbo/Alpha，局部对象处理还用到 Video SAM。

## 实验与证据

12 人受控研究比较 V2V、MR、V2V+MR 与增加空间图层的完整设置；另访谈 6 位专业人士。论文评估空间编辑工作流，未发布独立训练的视频模型。

PDF 第 7–9 页的空间图层形状、组合与状态，第 11–12 页的实现与四种用户研究设置。　[原文定位](https://cislab.hkust-gz.edu.cn/media/documents/UIST_2025_VideoCraft.pdf#page=7)

[返回同类论文](../README.zh-CN.md#motion)

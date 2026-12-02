# 机器人操作与演示生成

[论文目录](https://github.com/raconiy/awesome-3d-proxy-video-generation/blob/35a619ce425223b499f0a316451eee78229c33ac/README.zh-CN.md#robotics) · [学习路线](reading-guide.md)

用深度、点图或占据连接机器人动作与视频，再验证生成演示能否用于操作。

<a name="draw"></a>

## Draw2Act

*DRAW2ACT: Turning Depth-Encoded Trajectories into Robotic Demonstration Videos*

Yang Bai 等 · [ICRA 2026](https://ieeexplore.ieee.org/abstract/document/11696395) · [PDF](https://arxiv.org/pdf/2512.14217) · [项目](https://baaiy0610.github.io/draw2act/)

**三维信号**　带深度的二维操作轨迹与 RGB-D 视频

**方法**　从带深度的轨迹提取形状、语义和运动条件，以跨模态注意力联合生成对齐的 RGB 与深度序列。下游策略再由两种预测回归机器人关节角。

**训练与推理**　同一扩散过程联合建模 RGB 和深度。把双模态视频变成关节角是单独训练的策略模块。

**实验依据**　作者在 Bridge V2、Berkeley Autolab 与仿真基准上同时检验视频质量和操作成功率。测试控制时，深度变化能区分图像轨迹相同、前后运动不同的动作。

**适用边界**　这是 2.5D 控制。轨迹点带深度，但没有给出整个物体或机械臂的三维表面。

**原文定位**　§III-B 轨迹表示、III-C 控制注入、III-D 双模态生成、III-E 策略；§IV-B 实验。 [原文](https://arxiv.org/pdf/2512.14217)

<a name="rg"></a>

## Geometry-aware 4D Video Generation

*Geometry-aware 4D Video Generation for Robot Manipulation*

Zeyi Liu 等 · [ICLR 2026](https://iclr.cc/virtual/2026/poster/10011859) · [PDF](https://arxiv.org/pdf/2507.01099) · [代码](https://github.com/lzylucy/4dgen) · [项目](https://robot4dgen.github.io/)

**三维信号**　多视角 RGB-D 首帧与跨视角点图监督

**方法**　每个视角输入一张 RGB-D 图，预测多个机位的未来序列。训练时约束跨视角点图对齐以学习共享空间，推理时无需输入相机位姿。

**训练与推理**　视角之间的点图对齐是训练信号；测试时输入各视角首帧 RGB-D，后续位姿跟踪是下游步骤。

**实验依据**　作者在仿真与真实机器人数据上比较空间对齐，并从预测视频恢复末端执行器的六自由度轨迹，检验新相机视角下的操作策略。

**适用边界**　需要每个输入视角的深度；学习到的点图约束与用户显式指定机器人未来轨迹是两种不同设置。

**原文定位**　§3.2–3.3 点图监督、§3.4 末端位姿估计、§4.2–4.3 视频与策略结果；附录 A.1–A.3。 [原文](https://arxiv.org/pdf/2507.01099)

<a name="act4d"></a>

## ORV

*ORV: 4D Occupancy-centric Robot Video Generation*

Xiuyu Yang 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Yang_ORV_4D_Occupancy-centric_Robot_Video_Generation_CVPR_2026_paper.html) · [PDF](https://arxiv.org/pdf/2506.03079) · [代码](https://github.com/OrangeSodahub/ORV)

**三维信号**　四维语义占据投影与七自由度动作

**方法**　将动作片段通过 Action-Expert AdaLN 对齐到视频潜变量，把占据序列的二维渲染作为软引导。两条条件分别负责动作要求和画面中的空间位置。

**训练与推理**　先生成或提供一段占据，将其渲染到目标机位，再与动作片段一起条件化 RGB 生成；文中区分单视角与 ORV-MV。

**实验依据**　实验涵盖 BridgeV2、DROID 和 RT-1。作者分别报告 FVD、视觉规划和策略学习成功率，可对照画面改善与操作收益。

**适用边界**　占据质量影响物体定位；遮挡区域的软引导无法提供完整表面外观。

**原文定位**　§3.1 占据数据、§3.2–3.4 主模型与多视角／仿真迁移变体；§4.4 消融和附录 E。 [原文](https://arxiv.org/pdf/2506.03079)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Yang_ORV_4D_Occupancy-centric_CVPR_2026_supplemental.pdf)

<a name="real"></a>

## Real2Edit2Real

*Real2Edit2Real: Generating Robotic Demonstrations via a 3D Control Interface*

Yujie Zhao 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Real2Edit2Real_Generating_Robotic_Demonstrations_via_a_3D_Control_Interface_CVPR_2026_paper.html) · [PDF](https://arxiv.org/pdf/2512.19402) · [代码](https://github.com/Real2Edit2Real/Real2Edit2Real) · [项目](https://real2edit2real.github.io/)

**三维信号**　点云编辑产生的深度、动作、边缘与相机射线图

**方法**　从多视角演示恢复有尺度的场景点云，改动操作轨迹并重新校正机械臂姿态和深度。视频模型以深度为主条件，结合动作、边缘、射线图生成新的多视角演示。

**训练与推理**　编辑三维点云后需重算机器人深度，使外观条件和动作一致。用生成视频训练的策略单独在真实任务中检验。

**实验依据**　四项真实机器人任务中，作者将从 1–5 条源演示扩增出的数据与 50 条实录演示比较，用训练后策略的任务成功情况衡量空间泛化。

**适用边界**　依赖有尺度的重建与机器人姿态校正；论文的演示数量和收益对应其特定任务。

**原文定位**　§3.2 尺度重建、§3.3 深度编辑、§3.4 多条件视频、§4.2 Gen2Real 策略。 [原文](https://arxiv.org/pdf/2512.19402)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Zhao_Real2Edit2Real_Generating_Robotic_CVPR_2026_supplemental.pdf)

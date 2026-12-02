# 手部与物体交互

[论文目录](https://github.com/raconiy/awesome-3d-proxy-video-generation/blob/35a619ce425223b499f0a316451eee78229c33ac/README.zh-CN.md#hand) · [学习路线](reading-guide.md)

区分手指运动、手物遮挡和三维接触的证据。

<a name="handworld"></a>

## HandWorld

*HandWorld: Hand-Centric Unified Video Action Generation*

Zhihao Sun 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Sun_HandWorld_Hand-Centric_Unified_Video_Action_Generation_CVPR_2026_paper.html) · [PDF](https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_HandWorld_Hand-Centric_Unified_Video_Action_Generation_CVPR_2026_paper.pdf) · [补充材料](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Sun_HandWorld_Hand-Centric_Unified_CVPR_2026_supplemental.pdf)

**三维信号**　MANO 双手渲染、三维动作序列

**方法**　把 MANO 手模渲染作为动作与视频之间的中间表征，双分支条件网络把动作与图像上下文编码为共享条件。独立的视频和动作扩散 Transformer 各自解码；给定第一帧与完整动作时，视频分支合成余下的第一人称 RGB 帧。

**训练与推理**　先在完整手部动作和单帧视频条件下训练视频分支，再用完整视频训练动作分支；第三阶段冻结两个扩散 Transformer，用混合任务训练共享条件网络。

**实验依据**　补充材料 B.2 除整帧视觉质量外，还裁出真值手框附近的区域，计算与生成帧的 CLIP 相似度，并以手框 IoU 评估运动跟随。

**适用边界**　动作分支也能单独预测手势；视频结果针对第一人称手部交互，物体轨迹并非由 MANO 直接给定。

**原文定位**　补充材料 A.1、B.2 [原文](https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_HandWorld_Hand-Centric_Unified_Video_Action_Generation_CVPR_2026_paper.pdf)

<a name="hvg3d"></a>

## HVG-3D

*HVG-3D: Bridging Real and Simulation Domains for 3D-Conditional Hand-Object Interaction Video Synthesis*

Mingjin Chen 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Chen_HVG-3D_Bridging_Real_and_Simulation_Domains_for_3D-Conditional_Hand-Object_Interaction_CVPR_2026_paper.html) · [PDF](https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_HVG-3D_Bridging_Real_and_Simulation_Domains_for_3D-Conditional_Hand-Object_Interaction_CVPR_2026_paper.pdf) · [补充材料](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Chen_HVG-3D_Bridging_Real_CVPR_2026_supplemental.pdf)

**三维信号**　动态手物点云或三维跟踪序列

**方法**　从真实视频重建点云，或将仿真的手物网格转换为兼容的点云与跟踪序列。3D ControlNet 把该几何及运动条件注入视频扩散主干，结合真实首帧合成对应的手部操作视频。

**训练与推理**　真实视频可经检测、分割和 VGGT 重建生成条件；仿真网格也转成点云或轨迹以匹配同一接口，推理共享单张 RGB 首帧。

**实验依据**　在 TASTE-Rob 的 49 帧交互片段上，表 1 评估整帧，表 2 单独评估手物区域；后者报告 LPIPS 0.032、FID 88.5。

**适用边界**　输入需要未来手物几何运动，不能据该条件实验判断模型是否能从单帧独立预测接触动力学。

**原文定位**　图 1、表 1–2 与正文 Practical Conditioning 段 [原文](https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_HVG-3D_Bridging_Real_and_Simulation_Domains_for_3D-Conditional_Hand-Object_Interaction_CVPR_2026_paper.pdf)

<a name="mani"></a>

## ManiVideo

*ManiVideo: Generating Hand-Object Manipulation Video with Dexterous and Generalizable Grasping*

Youxin Pang 等 · [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/papers/Pang_ManiVideo_Generating_Hand-Object_Manipulation_Video_with_Dexterous_and_Generalizable_Grasping_CVPR_2025_paper.pdf) · [PDF](https://arxiv.org/pdf/2412.16212)

**实验依据**　表 1 分别给出 DexYCB 和作者采集数据的结果；表 2 对照手物条件分支。查看手指被物体遮住再出现时的帧，比只看其他背景像素更能检验方法。 [原文](https://arxiv.org/html/2412.16212v1)

**原文定位**　§3.1–3.3、§4.1、§4.3

**输入与代理**　输入是双手的 MANO 序列和物体 3D 模型及其运动。分别渲染物体、手掌、不同手指的无遮挡法线，再配合基于深度的遮挡置信图。被遮住的食指仍有自己的条件层。

**条件注入**　MLO 分层表示通过姿态编码与注意力接入视频 U-Net；另有物体外观和几何条件提高换物体时的稳定性。与整张场景只渲染一张法线相比，多层保留了可见与隐藏部位的关系。

**训练与数据**　训练先做图像阶段，再冻结前阶段参数、单独训练时间层。用 Objaverse 的物体样本时把手层置零；手物数据包括 DexYCB，以及作者采集的 722 段、15 种物体、10 个视角的视频。

**推理与使用**　看一次手指绕过杯柄。分别检查手背中间的遮挡层、指尖与杯柄前后交换的帧，以及拿起后杯子的形状是否变化。

**局限与诊断**　条件指定动作后可以检验遮挡和视觉接触；若要证明抓取能承重，还需力与接触测量。图像相似度本身不能给出这一物理量。

# 驾驶视频：占据、点云与四维场景

[论文目录](https://github.com/raconiy/awesome-3d-proxy-video-generation/blob/35a619ce425223b499f0a316451eee78229c33ac/README.zh-CN.md#occupancy) · [学习路线](reading-guide.md)

从占据或实测 LiDAR 生成街景，或用新轨迹视频帮助优化动态场景。

<a name="gdrive"></a>

## GenieDrive

*GenieDrive: Towards Physics-Aware Driving World Model with 4D Occupancy Guided Video Generation*

Zhenya Yang 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Yang_GenieDrive_Towards_Physics-Aware_Driving_World_Model_with_4D_Occupancy_Guided_CVPR_2026_paper.html) · [PDF](https://arxiv.org/pdf/2512.12751) · [代码](https://github.com/Huster-YZY/GenieDrive) · [项目](https://huster-yzy.github.io/geniedrive_project_page/)

**三维信号**　未来四维语义占据与相机投影

**方法**　占据 VAE 将高分辨率体素压缩为三平面，控制注意力预测动作作用下的占据演化。视频模型通过归一化多视角注意力把预测占据转换成多机位 RGB。

**训练与推理**　占据压缩与预测联合训练；用于 RGB 合成的是沿时间演化的占据，而单步占据预测速度只属于前段。

**实验依据**　论文分别报告占据预测 mIoU 及视频 FVD，相对基线 FVD 降低 20.7%。41 FPS 是占据预测阶段的速度。

**适用边界**　视频质量同时受占据预测和外观合成影响；比较运行速度时应分别记录两个阶段。

**原文定位**　§3.1 轻量占据世界模型、§3.2 物理感知视频生成；§4.1–4.3 分开评估视频与占据。 [原文](https://arxiv.org/pdf/2512.12751)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Yang_GenieDrive_Towards_Physics-Aware_CVPR_2026_supplemental.zip)

<a name="dd4"></a>

## DriveDreamer4D

*DriveDreamer4D: World Models Are Effective Data Machines for 4D Driving Scene Representation*

Guosheng Zhao 等 · [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/html/Zhao_DriveDreamer4D_World_Models_Are_Effective_Data_Machines_for_4D_Driving_CVPR_2025_paper.html) · [PDF](https://arxiv.org/pdf/2410.13571) · [代码](https://github.com/GigaAI-research/DriveDreamer4D) · [项目](https://drivedreamer4d.github.io/)

**三维信号**　新行驶轨迹上的交通结构与动态高斯

**方法**　用世界模型在新行驶轨迹上合成辅助视频，再用真实观测和这些合成的相邻轨迹共同优化动态高斯场景。视频生成器提供训练视角，交付的可渲染场景是后续优化结果。

**训练与推理**　先选择新车辆轨迹并生成辅助视频，再将其纳入四维高斯优化。新轨迹视频是后续训练数据。

**实验依据**　原文在变道、加减速等新轨迹上检验生成质量，并以 NTA-IoU 检查交通参与者的新轨迹对齐；与 PVG、S3Gaussian、Deformable-GS 分别比较。

**适用边界**　合成视角含有生成器推断的纹理，新的高斯场景也可能学到这些错误。

**原文定位**　§3.2.1 新轨迹视频生成、§3.2.2 用视频先验重建四维场景。 [原文](https://arxiv.org/pdf/2410.13571)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2025/supplemental/Zhao_DriveDreamer4D_World_Models_CVPR_2025_supplemental.zip)

<a name="street"></a>

## StreetCrafter

*StreetCrafter: Street View Synthesis with Controllable Video Diffusion Models*

Yunzhi Yan 等 · [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/html/Yan_StreetCrafter_Street_View_Synthesis_with_Controllable_Video_Diffusion_Models_CVPR_2025_paper.html) · [PDF](https://arxiv.org/pdf/2412.13188) · [代码](https://github.com/zju3dv/street_crafter) · [项目](https://zju3dv.github.io/streetcrafter/)

**三维信号**　从目标机位渲染的激光雷达点云

**方法**　将实测 LiDAR 点云投到目标相机，逐像素渲染作为视频扩散条件。作者还把生成先验用于训练动态场景表示，以便沿偏离采集轨迹的机位渲染。

**训练与推理**　扩散生成和动态场景拟合可分开使用；后者消化视频先验后提供快速的显式渲染。

**实验依据**　Waymo Open Dataset 与 PandaSet 的实验检查新视角合成，且提供可控场景编辑。可对读靠近采集轨迹和远离轨迹时的结果。

**适用边界**　点云在远处和遮挡后较稀疏，补出的车辆外观并非传感器观测。

**原文定位**　§3.2 点云条件、§3.3 动态场景；附录 A.1 和 A.2 单列训练与蒸馏。 [原文](https://arxiv.org/pdf/2412.13188)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2025/supplemental/Yan_StreetCrafter_Street_View_CVPR_2025_supplemental.pdf)

<a name="uni"></a>

## UniScene

*UniScene: Unified Occupancy-centric Driving Scene Generation*

Bohan Li 等 · [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/html/Li_UniScene_Unified_Occupancy-centric_Driving_Scene_Generation_CVPR_2025_paper.html) · [PDF](https://arxiv.org/pdf/2412.05435) · [代码](https://github.com/Arlo0o/UniScene-Unified-Occupancy-centric-Driving-Scene-Generation) · [项目](https://arlo0o.github.io/uniscene/)

**三维信号**　道路布局生成的语义占据体

**方法**　先将定制布局扩展为三维语义占据。视频分支借助基于高斯的联合渲染，激光雷达分支通过稀疏建模使用同一占据先验，使两种传感器共享空间结构。

**训练与推理**　共享占据先验之后有两个不同的传感器解码过程。评估从布局端到端生成时，应把占据本身的错误单列。

**实验依据**　作者分别评估占据、视频和 LiDAR，并检查生成数据对下游驾驶任务的作用。三项分开报告，可定位错误来自中间场景还是传感器合成。

**适用边界**　一个体素的语义和占据状态未指定表面反射率或遮挡后的纹理。

**原文定位**　§3.1 占据生成、§3.2 占据到视频、§3.3 占据到 LiDAR；§4.2 消融。 [原文](https://arxiv.org/pdf/2412.05435)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2025/supplemental/Li_UniScene_Unified_Occupancy-centric_CVPR_2025_supplemental.pdf)

<a name="wo"></a>

## WoVoGen

*WoVoGen: World Volume-aware Diffusion for Controllable Multi-camera Driving Scene Generation*

Jiachen Lu 等 · [ECCV 2024](https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/10410_ECCV_2024_paper.php) · [PDF](https://arxiv.org/pdf/2312.02934) · [代码](https://github.com/fudan-zvg/WoVoGen)

**三维信号**　随车运动演化的语义世界体积

**方法**　第一阶段从车辆控制预测未来的四维世界体积，第二阶段结合这一共享表示与传感器之间的联系生成多路 RGB。改动体积中的物体可以让一次编辑传播到多个视角。

**训练与推理**　将体积生成与传感器生成拆开。若有目标体积，可以直接检验后半段对几何编辑的服从程度。

**实验依据**　论文将驾驶控制序列生成和场景编辑分别展示，便于检查编辑是否同时出现在覆盖同一位置的相机中。

**适用边界**　体素的空间分辨率会影响小物体；体积预测有误时，多路画面可能保持一致却同时出错。

**原文定位**　§3.3 世界体积、§3.5 体积到二维特征、§3.6–3.8 扩散、视频生成与训练目标。 [原文](https://arxiv.org/pdf/2312.02934)

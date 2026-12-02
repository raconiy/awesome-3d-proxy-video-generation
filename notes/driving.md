# 驾驶视频：道路布局与车辆控制

[论文目录](https://github.com/raconiy/awesome-3d-proxy-video-generation/blob/35a619ce425223b499f0a316451eee78229c33ac/README.zh-CN.md#driving) · [学习路线](reading-guide.md)

指定车道、车辆框与自车运动，考察不同摄像头看到的交通场景是否一致。

<a name="dd2"></a>

## DriveDreamer-2

*DriveDreamer-2: LLM-Enhanced World Models for Diverse Driving Video Generation*

Guosheng Zhao 等 · [AAAI 2025](https://ojs.aaai.org/index.php/AAAI/article/view/33130) · [PDF](https://arxiv.org/pdf/2403.06845) · [代码](https://github.com/f1yfisher/DriveDreamer2) · [项目](https://drivedreamer2.github.io/)

**三维信号**　交通参与者轨迹、三维交通布局和高精地图

**方法**　语言模型把场景描述转成交通参与者轨迹，再按轨迹生成道路布局。统一的多视角视频模型将这些结构投到同步街景中，可合成车辆突然切入等事件。

**训练与推理**　用户以自然语言给出交通行为，先形成可检查和修改的中间布局与轨迹，再交给多机位视频模型。

**实验依据**　作者报告 FID 11.2、FVD 55.7，并用合成数据训练三维检测和跟踪模型。前两项衡量分布，后两项检验标注与像素的关系。

**适用边界**　车辆轨迹与地图若互相矛盾，成片的真实感不足以验证交通行为合理。

**原文定位**　§3.1 交通仿真、§3.2 UniMVM；§4.4 消融。 [原文](https://arxiv.org/pdf/2403.06845)

<a name="drv"></a>

## DriveScape

*DriveScape: High-Resolution Driving Video Generation by Multi-View Feature Fusion*

Wei Wu 等 · [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/html/Wu_DriveScape_High-Resolution_Driving_Video_Generation_by_Multi-View_Feature_Fusion_CVPR_2025_paper.html) · [PDF](https://arxiv.org/pdf/2409.05463) · [项目](https://metadrivescape.github.io/papers_project/drivescapev1/index.html)

**三维信号**　三维车辆框、道路布局与邻接相机观测

**方法**　BiMoT 模块编码并融合道路、物体和相邻机位特征，再注入视频去噪器；稀疏标注可驱动更高帧率的输出。

**训练与推理**　nuScenes 的 2 Hz 布局标注可被用于更高帧率生成，报告的 1024 × 576、10 Hz 描述视频规格。

**实验依据**　CVPR 表 4 报告，在作者的 nuScenes 设置中，完整配置 FVD 为 76.39；去掉整个 BiMoT 后为 142.81。表 1 区分布局标注频率和视频输出帧率。

**适用边界**　稀疏框之间的车辆运动由模型插补，输出帧率不能替代中间帧实测标注。

**原文定位**　CVPR 正式版表 1 比较分辨率、帧率与稀疏控制；§4.3 表 4 消融 BiMoT、关键帧和邻居条件。 [原文](https://arxiv.org/pdf/2409.05463)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2025/supplemental/Wu_DriveScape_High-Resolution_Driving_CVPR_2025_supplemental.pdf)

<a name="dr"></a>

## MagicDrive-V2

*MagicDrive-V2: High-Resolution Long Video Generation for Autonomous Driving with Adaptive Control*

Ruiyuan Gao 等 · [ICCV 2025](https://openaccess.thecvf.com/content/ICCV2025/html/Gao_MagicDrive-V2_High-Resolution_Long_Video_Generation_for_Autonomous_Driving_with_Adaptive_ICCV_2025_paper.html) · [PDF](https://arxiv.org/pdf/2411.13807) · [Code](https://github.com/flymin/MagicDrive-V2) · [项目](https://gaoruiyuan.com/magicdrive-v2/)

**实验依据**　表 2 在 nuScenes 验证集上比较，评估只取前 16 帧。§6 的 241 帧高分辨率展示另属长度外推，不能把短窗分数当作长程质量。 [原文](https://arxiv.org/html/2411.13807v3)

**原文定位**　§4.2–4.5、§5.1、§6；图 4

**输入与代理**　场景条件包含道路地图、逐帧 3D 交通参与者框、自车轨迹及视角信息。模型生成同一驾驶场景的多路相机视频。

**条件注入**　地图走空间控制分支。框跨帧跨视角补齐缺失项，再用时序 Transformer 与旋转位置编码下采样；轨迹采用相似的时间编码。关键是让条件与 3D VAE 压缩后的时间步对齐。

**训练与数据**　在 nuScenes 用官方划分。训练从低分辨率图像、短高清视频推进到混合长视频；第三阶段包含 224×400 的 241 帧和 848×1600 的 33 帧样本。

**推理与使用**　论文还展示 848×1600、241 帧的组合外推。引用该设置时需区分训练见过的尺寸组合与展示时的组合。

**局限与诊断**　在转弯与相机重叠区追踪同一辆车，检查车道位置、相邻相机身份连续性和长片漂移。驾驶分布上的框与地图控制有很强的领域先验。

<a name="wm"></a>

## Drive-WM

*Driving into the Future: Multiview Visual Forecasting and Planning with World Model for Autonomous Driving*

Yuqi Wang 等 · [CVPR 2024](https://openaccess.thecvf.com/content/CVPR2024/html/Wang_Driving_into_the_Future_Multiview_Visual_Forecasting_and_Planning_with_CVPR_2024_paper.html) · [PDF](https://arxiv.org/pdf/2311.17918) · [项目](https://drive-wm.github.io/)

**三维信号**　道路图与三维框构成的场景布局

**方法**　将多相机预测分解为参考视角和依赖相邻参考视角的视图，联合建模时间与视角。不同候选自车动作可产生不同未来，用基于图像的奖励比较候选轨迹。

**训练与推理**　布局条件变体把道路图和三维框投影到透视图，编码为 token 后通过交叉注意力送入去噪网络；动作条件变体用于预测候选驾驶未来。

**实验依据**　作者分别评估六相机视频的跨视图一致性和规划结果。控制场景布局、预测未来、为动作评分对应三个不同的实验问题。

**适用边界**　对候选未来的排序还取决于图像奖励的可靠性；多帧预测的视觉逼真程度不能单独验证规划效果。

**原文定位**　§3.3 Layout condition 和模型变体；§4.1–4.2 动作展开和图像奖励。 [原文](https://arxiv.org/pdf/2311.17918)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2024/supplemental/Wang_Driving_into_the_CVPR_2024_supplemental.pdf)

<a name="dd"></a>

## DriveDreamer

*DriveDreamer: Towards Real-world-driven World Models for Autonomous Driving*

Xiaofeng Wang 等 · [ECCV 2024](https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/6416_ECCV_2024_paper.php) · [PDF](https://arxiv.org/pdf/2309.09777) · [代码](https://github.com/GigaAI-research/DriveDreamer) · [项目](https://drivedreamer.github.io/)

**三维信号**　高精地图、投影车辆框、自车动作

**方法**　先让扩散模型学习地图、物体和街景的对应，再训练未来状态预测。首帧提供外观，结构条件和驾驶动作共同约束后续序列。

**训练与推理**　第一阶段学习街景与结构条件，第二阶段学习按动作预测未来；视频生成与动作生成是分开的输出。

**实验依据**　nuScenes 上分别给出视频质量和结构控制实验。读图时可跟踪在相同车道附近改变车辆框后，目标车辆是否出现在对应位置。

**适用边界**　道路标注与三维框只描述场景的一部分，尤其缺少细小物体和新显露区域的纹理。

**原文定位**　§3.1–3.2 两阶段训练；§4.2 受控视频、§4.3 动作生成。 [原文](https://arxiv.org/pdf/2309.09777)

<a name="sd"></a>

## DrivingDiffusion

*DrivingDiffusion: Layout-Guided Multi-View Driving Scenarios Video Generation with Latent Diffusion Model*

Xiaofan Li 等 · [ECCV 2024](https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/10097_ECCV_2024_paper.php) · [PDF](https://arxiv.org/pdf/2310.07771) · [注意力模块](https://github.com/shalfun/DrivingDiffusion) · [项目](https://drivingdiffusion.github.io/)

**三维信号**　共享三维布局与实例级位置条件

**方法**　先生成多相机首帧，让相邻视角交换特征，再用共享的单视角时间模型扩展视频。实例局部提示约束目标外观，滑动窗口在后处理阶段衔接更长片段。

**训练与推理**　训练和执行均涉及不同生成阶段。测试长视频时保留多视角首帧，并通过滑窗将生成区间向后扩展。

**实验依据**　论文对多相机视频做定量与定性评测，并检查实例控制与跨视角一致性。首帧对齐、长期对象保持分别依赖不同阶段。

**适用边界**　各视角的时间生成分开进行，长序列需要额外维护重叠区域的一致性。

**原文定位**　§3.2 分阶段方法、§3.3 跨视角与跨帧一致性、§3.4 局部提示。 [原文](https://arxiv.org/pdf/2310.07771)

<a name="magicdrive"></a>

## MagicDrive

*MagicDrive: Street View Generation with Diverse 3D Geometry Control*

Ruiyuan Gao 等 · [ICLR 2024](https://proceedings.iclr.cc/paper_files/paper/2024/hash/635351dc3d18116d1a44ca31592e2f9a-Abstract-Conference.html) · [PDF](https://arxiv.org/pdf/2310.02601) · [代码](https://github.com/cure-lab/MagicDrive) · [项目](https://gaoruiyuan.com/magicdrive/)

**三维信号**　道路图、三维框和相机位姿

**方法**　将道路底图、物体三维框、相机参数分别编码。相邻相机用跨视角注意力交换信息；在多相机图像生成器上加入时间建模，可生成行驶序列。

**训练与推理**　先读多视角图像训练，再读时序扩展；若只拿一张输出做检测，指标没有覆盖跨帧漂移。

**实验依据**　在 nuScenes 上用生成图像训练 BEV 分割和三维检测器，另展示多视角视频扩展。感知收益与视频时序证据需分别解读。

**适用边界**　框能约束车辆的位置和尺度，对车身局部形状及材质的约束较弱。

**原文定位**　§4.1–4.3 几何编码、跨视图注意力与训练；§6 消融。 [原文](https://arxiv.org/pdf/2310.02601)

<a name="pan"></a>

## Panacea

*Panacea: Panoramic and Controllable Video Generation for Autonomous Driving*

Yuqing Wen 等 · [CVPR 2024](https://openaccess.thecvf.com/content/CVPR2024/html/Wen_Panacea_Panoramic_and_Controllable_Video_Generation_for_Autonomous_Driving_CVPR_2024_paper.html) · [PDF](https://arxiv.org/pdf/2311.16813) · [代码](https://github.com/wenyuqing/panacea) · [项目](https://panacea-ad.github.io/)

**三维信号**　鸟瞰布局及投到各相机的场景条件

**方法**　把共享布局转换为各路相机条件，用 ControlNet 接入生成器。两阶段生成配合跨时间、跨视角的 4D 注意力，让同一辆车跨过相邻摄像头时能够保持连续。

**训练与推理**　生成共享街景时，不同相机接收同一布局在各自视图中的条件。作者另外提供 Gen-nuScenes 生成数据说明。

**实验依据**　nuScenes 实验同时考察全景视频质量和将生成样本用于 BEV 感知训练的效果。该条对应 CVPR 的原始 Panacea。

**适用边界**　布局控制依赖标注与相机标定；鸟瞰占位能够对准物体，但很少规定物体表面细节。

**原文定位**　§3.2.1 分解式 4D 注意力、§3.2.2 两阶段流程、§3.3 可控生成；§4.4 消融。 [原文](https://arxiv.org/pdf/2311.16813)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2024/supplemental/Wen_Panacea_Panoramic_and_CVPR_2024_supplemental.pdf)

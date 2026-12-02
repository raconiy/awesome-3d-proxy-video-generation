# 相机控制与动态重拍

[论文目录](https://github.com/raconiy/awesome-3d-proxy-video-generation/blob/35a619ce425223b499f0a316451eee78229c33ac/README.zh-CN.md#camera) · [学习路线](reading-guide.md)

给定新的相机轨迹，检查重拍后原有物体运动及遮挡关系。

<a name="reconx"></a>

## ReconX

*ReconX: Reconstruct Any Scene from Sparse Views with Video Diffusion Model*

Fangfu Liu 等 · [IEEE TIP 2026](https://doi.org/10.1109/TIP.2026.3666733) · [PDF](https://arxiv.org/pdf/2408.16767) · [项目](https://liuff19.github.io/ReconX/)

**三维信号**　全局点云的三维上下文特征

**方法**　从稀疏视图估计全局点云，把点云编码为三维结构上下文，条件化视频扩散以补出中间视角。随后利用置信度区分可靠生成像素，拟合可渲染的三维高斯场景。

**训练与推理**　输入稀疏视图先组成点云，扩散生成的中间视角再成为高斯重建的监督，两个阶段使用同一段生成序列。

**实验依据**　在 RealEstate10K 上做条件与重建模块消融，并把同一训练模型迁移到 LLFF 和 DTU 比较新视角合成。

**适用边界**　下游高斯重建依赖合成视图给出的监督，低置信区域的错误处理会改变最终几何。

**原文定位**　RealEstate10K 的模块消融比较点云条件和置信度重建；跨数据集实验将同一模型用到 LLFF 与 DTU。 [原文](https://arxiv.org/pdf/2408.16767)

<a name="scaling4d"></a>

## Scaling4D

*Scaling4D: Pushing the Frontier of Video Novel View Synthesis through Large-Scale Monocular Videos*

Hongrui Cai 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Cai_Scaling4D_Pushing_the_Frontier_of_Video_Novel_View_Synthesis_through_CVPR_2026_paper.html) · [PDF](https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_Scaling4D_Pushing_the_Frontier_of_Video_Novel_View_Synthesis_through_CVPR_2026_paper.pdf) · [补充材料](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Cai_Scaling4D_Pushing_the_CVPR_2026_supplemental.zip)

**三维信号**　动态点图重投影形成的稠密像素对应

**方法**　训练时用 RAFT 从单目视频的相邻帧提取对应；推理时用 GeometryCrafter 估源视频深度，投影到目标相机后得到同一形式的像素对应。源图、对应坐标、重投影颜色与遮挡掩码组成九通道输入，编码为控制 token 送入视频扩散网络。

**训练与推理**　训练从普通视频的相邻帧构造二维对应，实际换机位时才用动态点图重投影构造同一格式的对应和遮挡掩码。

**实验依据**　训练设定为 49 帧、480×480。单目测试从 Panda-70M 抽取 400 段，多视角实验还用 iPhone 数据逐像素对比分数。

**适用边界**　几何投影对不可见区域没有像素对应，模型要从先验推断，大视差与快速运动会增加困难。

**原文定位**　§3.4 的 Correspondence Projector 把九通道控制张量变成 token；实现设置中训练用 RAFT、推理用 GeometryCrafter。 [原文](https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_Scaling4D_Pushing_the_Frontier_of_Video_Novel_View_Synthesis_through_CVPR_2026_paper.pdf)

<a name="vista"></a>

## Vista4D

*Vista4D: Video Reshooting with 4D Point Clouds*

Kuan Heng Lin 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Lin_Vista4D_Video_Reshooting_with_4D_Point_Clouds_CVPR_2026_paper.html) · [PDF](https://arxiv.org/pdf/2604.21915) · [Code](https://github.com/Eyeline-Labs/Vista4D) · [项目](https://eyeline-labs.github.io/Vista4D/)

**实验依据**　§4.3 分析时序持久点云、训练数据和条件输入；表 2 额外报告光流端点误差 EPE，可检查场景运动是否随重拍保留。 [原文](https://arxiv.org/html/2604.21915v1)

**原文定位**　§3.1–3.4、§4.3；对照逐帧点云

**输入与代理**　从源视频恢复深度、内外参和动静掩码，将各帧抬升到统一世界坐标。静态点跨时间保留，动态内容按时刻使用；某处背景曾在别帧露出，就有机会用于当前重拍。

**条件注入**　视频模型同时读取新机位点云渲染和源视频。训练用多视角动态视频，并保留实际重建的误差，让模型学习修复错位、残缺和失真。

**训练与数据**　以 Wan2.1-T2V-14B 为底座；49 帧、batch 8、AdamW、学习率 1e−5。先在 672×384 训练 30,000 步，再在 1280×720 训练 300 步。

**推理与使用**　保持事件的时间轴，只改摄影机。当目标帧与同一时刻的源帧重叠很少，累计静态点仍可能覆盖目标背景。

**局限与诊断**　静态掩码错了，会把某个时刻的人影留在静态缓存中。可分别查看静态点渲染、动态点渲染与最终成片，定位“鬼影”出现在哪一步。

<a name="worldforge"></a>

## WorldForge

*Taming Video Models for 3D and 4D Generation via Zero-Shot Camera Control*

Chenxi Song 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Song_Taming_Video_Models_for_3D_and_4D_Generation_via_Zero-Shot_CVPR_2026_paper.html) · [PDF](https://arxiv.org/pdf/2509.15130) · [代码](https://github.com/Westlake-AGI-Lab/WorldForge)

**三维信号**　目标相机轨迹下的深度重投影

**方法**　从单图或视频估计深度，沿指定轨迹重投影，得到带孔洞的引导序列。采样时在同一时间步反复修正潜变量，用光流筛选运动相关通道，再融合受引导和自由去噪两条路径。

**训练与推理**　引导只在采样时运行；输入是一张图或一段单目视频和目标相机轨迹，可沿用预训练的生成器权重。

**实验依据**　单图实验覆盖 LLFF、Tanks and Temples 与 Mip-NeRF 360。图 9 将引导策略从 Wan2.1 迁移到 SVD，图 10 更换深度估计器。

**适用边界**　原文指出严重的前背景深度混淆和扁平化物体会破坏引导，小物体的轨迹也较难精确控制。

**原文定位**　方法中的 Intra-Step Recursive Refinement、Flow-Gated Latent Fusion、Dual-Path Self-Corrective Guidance，消融比较 Wan2.1 与 SVD。 [原文](https://arxiv.org/pdf/2509.15130)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Song_Taming_Video_Models_CVPR_2026_supplemental.zip)

<a name="gen"></a>

## GEN3C

*GEN3C: 3D-Informed World-Consistent Video Generation with Precise Camera Control*

Xuanchi Ren 等 · [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/papers/Ren_GEN3C_3D-Informed_World-Consistent_Video_Generation_with_Precise_Camera_Control_CVPR_2025_paper.pdf) · [PDF](https://arxiv.org/pdf/2503.03751) · [Code](https://github.com/nv-tlabs/GEN3C) · [项目](https://research.nvidia.com/labs/toronto-ai/GEN3C/)

**实验依据**　§5.6 比较不同的多视图融合策略。观察深度有偏差的两个来源：在 3D 中直接合并点与先分别投影再融合特征，会产生不同的重影。 [原文](https://arxiv.org/html/2503.03751v1)

**原文定位**　§4.1–4.5、§5.1、§5.6；图 4

**输入与代理**　把带深度和相机姿态的 RGB 帧反投影，按时间和来源视图组织点云缓存。静态图可沿时间复用；动态场景可让每个时刻有自己的点云。

**条件注入**　每个来源单独渲染目标视角，得到 RGB 和可见性掩码。冻结 VAE 编码渲染，用掩码屏蔽无效潜变量，与噪声拼接。多来源先分别通过输入层，再在视图维逐元素 max-pool，避免深度冲突直接形成双影。

**训练与数据**　论文版基于 Stable Video Diffusion，使用 RealEstate10K、DL3DV、Waymo、Kubric4D 分担真实外观和动态多视角监督。作者项目页另列基于 Cosmos 的结果，复现时先选定版本。

**推理与使用**　长路径按片段生成，相邻段重叠一帧。对已生成帧估深，与现有缓存按重投影误差对齐，再将 RGB-D 写回。论文版报告单张 A100 生成 14 帧约 30 秒。

**局限与诊断**　缓存只记录已观察或已合成过的表面。检查三个时刻：刚出现的空洞、首次填洞、返回原视角。分别看几何估计、生成质量和写回误差。

<a name="reangle-a-video"></a>

## Reangle-A-Video

*Reangle-A-Video: 4D Video Generation as Video-to-Video Translation*

Hyeonho Jeong 等 · [ICCV 2025](https://openaccess.thecvf.com/content/ICCV2025/html/Jeong_Reangle-A-Video_4D_Video_Generation_as_Video-to-Video_Translation_ICCV_2025_paper.html) · [PDF](https://arxiv.org/pdf/2503.09151) · [动态相机代码](https://github.com/HyeonHo99/Reangle-Video)

**三维信号**　源视频深度点云、新视角首帧

**方法**　将源视频按深度重投影，构造该视频自己的训练对，微调视频到视频模型以保留原运动。先补全新视角首帧，再以它和输入视频为条件合成整段，用 DUSt3R 对首帧施加跨视角几何约束。

**训练与推理**　每次给新输入视频时先用其重投影片段微调图生视频模型，再用 DUSt3R 引导补全不同机位的首帧并生成各自视频。

**实验依据**　表 2 用 MEt3R、SED、TSED 衡量不同视角间的一致性。论文还将相机控制与保持源视频运动分别纳入用户评测。

**适用边界**　推理前需要对每条输入视频做适配，大幅转到原视频未观察的一侧时，首帧补全也会决定后续外观。

**原文定位**　Multi-View Motion Learning 与 Multi-View Consistent Image-to-Images Translation；表 2 专测首帧跨视角修补，图 7 另做整段视频用户评测。 [原文](https://arxiv.org/pdf/2503.09151)

[官方补充材料](https://openaccess.thecvf.com/content/ICCV2025/supplemental/Jeong_Reangle-A-Video_4D_Video_ICCV_2025_supplemental.pdf)

<a name="traj"></a>

## TrajectoryCrafter

*TrajectoryCrafter: Redirecting Camera Trajectory for Monocular Videos via Diffusion Models*

Mark Yu 等 · [ICCV 2025](https://openaccess.thecvf.com/content/ICCV2025/html/Yu_TrajectoryCrafter_Redirecting_Camera_Trajectory_for_Monocular_Videos_via_Diffusion_Models_ICCV_2025_paper.html) · [PDF](https://arxiv.org/pdf/2503.05638) · [Code](https://github.com/TrajectoryCrafter/TrajectoryCrafter) · [项目](https://trajectorycrafter.github.io/)

**实验依据**　表 1 在筛选后的 5 个 iPhone 场景上得到平均 PSNR 14.24 dB、SSIM 0.417、LPIPS 0.519。定量比较给定同步目标视角，新露出的区域可能有多种合理外观。 [原文](https://arxiv.org/html/2503.05638v1)

**原文定位**　§3.2–3.3、§4.1；图 3–4、表 1

**输入与代理**　给定单目源视频和新相机运动，用 DepthCrafter 估计时序深度，逐帧提升成动态点云，再在目标机位渲染粗 RGB 与掩码。原视频保留人物原本的动作和纹理。

**条件注入**　模型有两个输入通路。目标视角的粗 RGB 与 mask 经 VAE 后与噪声拼接；原视频单独编码，在 Ref-DiT 中由目标 token 作 query，用源视频 token 作 key/value 检索细节。

**训练与数据**　动态单目视频用双重投影制造带洞条件；静态多视图提供真实的源—目标对应。先学修复，第二阶段只用静态多视角三元组训练参考注入。CogVideoX-Fun-5B、49 帧、384×672、batch 8，两阶段分别 10,000 步和 5,000 步。

**推理与使用**　同一段源视频试小幅横移和大幅环绕。前者更多考验对齐，后者让模型面对源视频从未看过的区域。对比时保持目标机位和时间戳一致。

**局限与诊断**　双重投影能制造空洞，但合成的空洞与真实大角度重拍时的几何错位不同。这一差异正是下一篇 Vista4D 的实验切入点。

<a name="uni3c"></a>

## Uni3C

*Uni3C: Unifying Precisely 3D-Enhanced Camera and Human Motion Controls for Video Generation*

Chenjie Cao 等 · [SIGGRAPH Asia 2025](https://doi.org/10.1145/3757377.3763842) · [PDF](https://arxiv.org/pdf/2504.14899) · [代码](https://github.com/alibaba-damo-academy/Uni3C)

**三维信号**　场景点云与同坐标系的 SMPL-X 人体

**方法**　PCDController 在冻结视频模型上学习把单目深度反投影的点云转成相机控制信号；人体动作分支可独立训练。推理时把 SMPL-X 人物与静态场景点云统一到同一世界坐标，按目标机位提供兼容的场景与动作条件。

**训练与推理**　点云相机分支与人物动作分支可分开训练。推理时可选择单独改变相机、单独驱动人物或在同一坐标系中同时控制二者。

**实验依据**　表 1 比较点云与 Plücker 射线，并单独标出高难度 360° 旋转。分布外评测含 32 张图，每张配四种相机轨迹。

**适用边界**　单图深度与人体坐标的对齐会直接影响复合镜头，人体模板对宽松衣物或特殊体型的描述也有限。

**原文定位**　PCDController 对照 Plücker 射线条件，表 1 单独标记 360° 相机旋转；评测集内含 32 张图与 128 条图像–轨迹配对。 [原文](https://arxiv.org/pdf/2504.14899)

<a name="view"></a>

## ViewCrafter

*ViewCrafter: Taming Video Diffusion Models for High-fidelity Novel View Synthesis*

Wangbo Yu 等 · [IEEE TPAMI 2025](https://doi.org/10.1109/TPAMI.2025.3613256) · [PDF](https://arxiv.org/pdf/2409.02048) · [Code](https://github.com/Drexubery/ViewCrafter) · [项目](https://drexubery.github.io/ViewCrafter/)

**实验依据**　表 I 分别报告 Tanks and Temples、RealEstate10K 和 CO3D 的零样本结果，同时测像素误差与相机偏差。训练集与三个测试域的关系应分别核对。 [原文](https://arxiv.org/html/2409.02048v1)

**原文定位**　§III-B–D、§IV-A；算法 1

**输入与代理**　输入一张或少量图片。DUSt3R 得到点图、置信度与相机估计，构建有颜色的稀疏观测。沿新相机轨迹投影，得到带空洞、拉伸的粗帧。

**条件注入**　把点云渲染编码成 VAE 潜变量，与噪声按通道拼接送入视频 U-Net；参考图提供外观。训练时让轨迹经过真实参考视角，使模型学会同时复制可信细节和填补新可见区域。

**训练与数据**　DL3DV 与 RealEstate10K 共构造 632,152 对训练样本。论文先用 25 帧、320×512、5 万步训练 U-Net，再以 576×1024 微调空间层 5,000 步；两阶段学习率分别为 5e−5 和 1e−5。

**推理与使用**　大范围探索时分段生成，把新视图加入重建。下一视角从候选机位的缺失区域比例计算效用，权衡拓展覆盖范围和当前可见信息。

**局限与诊断**　用一次“移开再回到起点”的相机运动比较首尾细节。若新生成的错误内容反复写回点云，后续画面可能很稳定，却稳定地偏离原场景。

<a name="mvsplat360"></a>

## MVSplat360

*MVSplat360: Feed-Forward 360 Scene Synthesis from Sparse Views*

Yuedong Chen 等 · [NeurIPS 2024](https://proceedings.neurips.cc/paper_files/paper/2024/hash/c196239c5f9481e0db2755f31fe4585f-Abstract-Conference.html) · [PDF](https://arxiv.org/pdf/2411.04924) · [代码](https://github.com/donydchen/mvsplat360)

**三维信号**　可渲染的 3D Gaussian 特征

**方法**　稀疏多视图编码器预测带特征的场景高斯，将它们沿目标相机轨迹投影成二维条件特征。视频扩散模型根据这些特征联合精修整段视图，在缺少输入覆盖的角度补全外观。

**训练与推理**　训练让渲染特征适配视频扩散模型，推理时由稀疏标定视图一次预测场景高斯，沿新相机路径渲染，无逐场景优化。

**实验依据**　360 度实验在 DL3DV-10K 上用五幅稀疏输入生成场景环绕视图，同时给出 RealEstate10K 结果。

**适用边界**　输入视角之间完全不可见的表面仍由先验生成；该模型处理静态场景的新视角轨迹。

**原文定位**　MVSplat 的高斯场景编码器接 Stable Video Diffusion；DL3DV-10K 的 360 度测试与 RealEstate10K 的窄视角设置不同。 [原文](https://arxiv.org/pdf/2411.04924)

<a name="voy"></a>

[Voyager 笔记](world.md#voy)

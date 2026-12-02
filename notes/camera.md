# 相机重拍与世界记忆

[论文总表](../README.zh-CN.md#camera) · [学习路线](reading-guide.md)

沿新机位重拍，利用先前视角已看到的表面。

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

<a name="voy"></a>

## Voyager

*Voyager: Long-Range and World-Consistent Video Diffusion for Explorable 3D Scene Generation*

Tianyu Huang 等 · [ACM TOG 2025](https://doi.org/10.1145/3763330) · [PDF](https://arxiv.org/pdf/2506.04225) · [Code](https://github.com/Tencent-Hunyuan/HunyuanWorld-Voyager)

**实验依据**　§4.3 给出缓存增量和点裁剪机制。作者把连续片段的空间复用和颜色过渡分别处理，长路径实验应同时看返程视角与片段边界。 [原文](https://arxiv.org/html/2506.04225v1)

**原文定位**　§4.1–4.4；world caching 与 point culling

**输入与代理**　从单图和相机路线出发，渲染已有世界在目标机位的部分 RGB、部分深度与可见性 mask。每生成一段，都可以把新出现的表面写回世界坐标。

**条件注入**　模型同时预测完整 RGB 和深度。作者沿图像高度把两者拼接，中间加隔离行；与部分观测和掩码配合，用 DiT 的注意力交换颜色与几何信息，再用控制块增强条件。

**训练与数据**　训练数据引擎提供相机和度量深度。部分观测构成输入，完整 RGB-D 是监督；由此，模型同时学会“露出的区域长什么样”和“应该写到多远”。

**推理与使用**　自回归生成时按已有点的覆盖情况增添新点、裁去冗余点，并对相邻片段做平滑采样。展示长导航时应同时查看回放视频与累计点云。

**局限与诊断**　直接预测深度使反馈链更短，也可能让同一错误同时进入外观和几何。用闭环路线测回访偏差，并记录点数随路程的增长。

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

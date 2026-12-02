# 粗模与生成式渲染

[论文目录](https://github.com/raconiy/awesome-3d-proxy-video-generation/blob/35a619ce425223b499f0a316451eee78229c33ac/README.zh-CN.md#rendering) · [学习路线](reading-guide.md)

从动画网格或粗渲染生成成片。

<a name="i2"></a>

## I2V3D

*I2V3D: Controllable image-to-video generation with 3D guidance*

Zhiyuan Zhang 等 · [ICCV 2025](https://openaccess.thecvf.com/content/ICCV2025/html/Zhang_I2V3D_Controllable_Image-to-video_Generation_with_3D_Guidance_ICCV_2025_paper.html) · [PDF](https://arxiv.org/pdf/2503.09733) · [Code](https://github.com/bestzzhang/I2V3D_code) · [项目](https://bestzzhang.github.io/I2V3D/)

**实验依据**　表 1 分人形角色与非人形物体评价，§4.4 单独检验几何和关键帧模块。复现时要先确定测试对象属于哪一组。 [原文](https://arxiv.org/html/2503.09733v1)

**原文定位**　§3.1–3.3、§4.1；双向插帧

**输入与代理**　从单张图分割前景，对背景空洞用 SDXL 修补；背景利用 ViewCrafter 合成辅助视角，再由 DUSt3R 重建。前景与背景分开成网格，就能在 3D 引擎中分别编辑相机、物体或角色。

**条件注入**　先为输入外观定制图像模型，用深度和粗渲染的反演特征指导关键帧生成，跨关键帧共享注意力。之后在相邻关键帧间做视频插值，首帧条件正向去噪，末帧条件反向去噪，融合两条轨迹。

**训练与数据**　单图定制采用 SDXL、rank-32 LoRA、500 步、学习率 1e−4。粗渲染特征进入自注意力及卷积层。关键帧生成和视频补间各有独立的控制参数。

**推理与使用**　修改一次 3D 场景后重新渲染粗视频和深度，先检查关键帧是否还像参考图，再检查两关键帧之间的运动。

**局限与诊断**　单图补出的背面会被后续多视图流程继承。一个诊断实验是保持粗动画相同，只改变关键帧间距，观察大转身时外观在何处开始漂移。

<a name="v3"></a>

## VideoFrom3D

*VideoFrom3D: 3D Scene Video Generation via Complementary Image and Video Diffusion Models*

Geonung Kim 等 · [SIGGRAPH Asia 2025](https://doi.org/10.1145/3757377.3763871) · [PDF](https://arxiv.org/pdf/2509.17985) · [Code](https://github.com/KIMGEONUNG/VideoFrom3D) · [项目](https://kimgeonung.github.io/VideoFrom3D/)

**实验依据**　表 2 比较端点锚帧与几何引导补间的组合，表 3 改变补间结构条件。另看表 1 的注释，其中图像质量比较对视频方法仅取首帧。 [原文](https://arxiv.org/html/2509.17985v1)

**原文定位**　§3.2–3.3、§4；SAG 与 GGI 消融

**输入与代理**　输入为粗 3D 场景、相机路径和一张外观参考图。沿相机路径导出结构边缘和由几何计算的帧间光流。首末视图决定这一小段的外观边界。

**条件注入**　SAG 用 FLUX-dev 生成稀疏锚点。把首视图通过几何对应重采样到末视图，利用可见部分指导末帧采样。GGI 以 CogVideoX-5B 为底座，接收两端图像，同时用沿光流移动的噪声和结构边缘约束中间帧。

**训练与数据**　SAG 对参考图及其 HED 边缘拟合 rank-16 LoRA，前 23 个 Transformer 块训练 400 步。GGI 用 DL3DV-10K 的视频制造监督，从估计深度提取 HED 边缘以模仿粗模边缘，训练 1,300 步，batch 16。

**推理与使用**　按论文设置生成 720×480 的 46 帧。想排查误差，先看首末视图的共同可见区域，再看中间帧是否偏离渲染轮廓。

**局限与诊断**　长遮挡会让两端很少共享表面，只靠首帧扭曲不能恢复背侧。论文分别检验锚点采样、几何补帧和边缘选择，适合研究不同阶段如何分工。

<a name="gr"></a>

## Generative Rendering

*Generative Rendering: Controllable 4D-Guided Video Generation with 2D Diffusion Models*

Shengqu Cai 等 · [CVPR 2024](https://openaccess.thecvf.com/content/CVPR2024/html/Cai_Generative_Rendering_Controllable_4D-Guided_Video_Generation_with_2D_Diffusion_Models_CVPR_2024_paper.html) · [PDF](https://arxiv.org/pdf/2312.01409) · [项目](https://primecai.github.io/generative_rendering/)

**实验依据**　表 1 与 §4 的消融把文本匹配和帧间一致性分开。作者还分别去掉注意力前注入、注意力后注入和 UV 噪声来定位纹理闪烁的来源。 [原文](https://arxiv.org/html/2312.01409v1)

**原文定位**　§3.1–3.4、§4；算法 1

**输入与代理**　用户给出动画网格、相机和文字风格。每帧渲染深度及三通道对应图，后者的两个通道存 UV 纹理坐标，另一个存物体 ID。于是两帧里看似不同的像素可以指向同一物体表面。

**条件注入**　深度 ControlNet 控轮廓。去噪时随机抽取关键帧，共享自注意力上下文，把注意力输出按 UV 映射到纹理空间聚合，再投回各帧。注意力前共享上下文管整体风格，注意力后重投影管局部纹理。

**训练与数据**　按论文实验，直接使用 SD 1.5 和已有深度 ControlNet，512×512、Karras 调度器、50 步。还在规范 UV 空间采一次高斯噪声，再投到各帧，使初始噪声随表面移动。

**推理与使用**　已有 Blender 动画时，保留材质槽或物体 ID 与稳定 UV，再导出相机和深度。改变文本即可用相同几何重新生成一种外观。

**局限与诊断**　观察纹理是否黏在屏幕上。关掉 UV 噪声、关掉注意力前或注意力后注入，是原文验证三种机制的消融。接缝、重复 UV 与缺失对应也是复现时应先检查的输入条件。

<a name="photorealism"></a>

## Enhancing Photorealism Enhancement

*Enhancing Photorealism Enhancement*

Stephan R. Richter 等 · [IEEE TPAMI 2022](https://doi.org/10.1109/TPAMI.2022.3166687) · [PDF](https://arxiv.org/pdf/2105.04619) · [代码](https://github.com/isl-org/PhotorealismEnhancement)

**三维信号**　游戏引擎输出的法线、深度、反照率和光照缓冲

**方法**　从游戏引擎读出与 RGB 对齐的几何、材质和光照缓冲，作为增强网络的额外输入。用真实街景图像训练感知判别器，并匹配训练图像块的分布，逐帧细化游戏画面。

**训练与推理**　使用 GTA 渲染图训练增强器，并分别把 KITTI、Cityscapes 或 Mapillary Vistas 作为真实图像目标域。推理逐帧输入 RGB 和引擎 G-buffer。

**实验依据**　论文比较完全移除 G-buffer、仅保留 VIPER 缓冲和全部缓冲三种设置，并另做真人感知评价。

**适用边界**　这是逐帧游戏渲染细化的早期参照；输入依赖渲染器缓冲，训练目标按图像建立。期刊卷期为 2023 年，在线发表于 2022 年。

**原文定位**　§III-B Leveraging conventional rendering pipelines。§III-C Perceptual discriminator。 [原文](https://arxiv.org/pdf/2105.04619)

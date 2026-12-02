# 全身动画与人物重演

[论文目录](https://github.com/raconiy/awesome-3d-proxy-video-generation/blob/35a619ce425223b499f0a316451eee78229c33ac/README.zh-CN.md#human) · [学习路线](reading-guide.md)

用人体模板改变姿态或观察位置，涵盖视频扩散、人物重演和自由视角神经渲染。

<a name="ani3"></a>

## Ani3DHuman

*Ani3DHuman: Photorealistic 3D Human Animation with Self-guided Stochastic Sampling*

Qi Sun 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Ani3DHuman_Photorealistic_3D_Human_Animation_with_Self-guided_Stochastic_Sampling_CVPR_2026_paper.html) · [PDF](https://arxiv.org/pdf/2602.19089) · [采样代码](https://github.com/qiisun/ani3dhuman)

**三维信号**　SMPL 骨架驱动的 3D Gaussian 角色及其粗渲染

**方法**　从单图重建的 3D Gaussian 人体按 SMPL 序列绑定变形，得到目标动作的粗视频。在自引导随机采样中以视频生成先验补出衣物等非刚性运动；生成帧再作为监督，优化原角色的细层变形。

**训练与推理**　输入为从参考图重建的 3D Gaussian 人体与 SMPL 动作序列；先获得骨架动画，再用视频生成监督渐进优化角色的细层运动。

**实验依据**　表 1 取 ActorsHQ 的 10 个实例，以单幅参考与动作序列重建，并与真值比较；表 2 另做人评考察新动作。

**适用边界**　需要给定 SMPL 动作，输出依赖单图重建质量；作者代码入口主要发布采样实现。

**原文定位**　图 2、第 4.1–4.3 节、第 5.3–5.4 节 [原文](https://arxiv.org/pdf/2602.19089)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Sun_Ani3DHuman_Photorealistic_3D_CVPR_2026_supplemental.pdf)

<a name="anifeats"></a>

## AniFeats

*AniFeats: Animate 3D Feature Meshes for Character Video Generation*

Beijia Lu 等 · [IEEE TVCG 2026](https://doi.org/10.1109/TVCG.2026.3701833) · [PDF](https://beijia11.github.io/AniFeats.pdf)

**三维信号**　带有参考图像特征的可动画 SMPL-X 网格

**方法**　从人物参考图提取局部特征并反投影到 SMPL-X 表面。按驱动姿态将网格特征逐帧重渲染，把与目标身体位置对齐的特征图输入视频去噪网络。

**训练与推理**　作者采用 CogVideoX-Fun-V1.1-5B-Pose 作为基础模型。推理时随动作渲染参考人物的三维网格特征，作为视频去噪条件。

**实验依据**　在公共 TikTok 测试集及作者自采的 100 段主要为舞蹈的视频上评估，同时展示额外真实视频案例。

**适用边界**　人体模型提供的是身体表面近似；宽松衣物、头发和参考图不可见的纹理需要生成模型处理。

**原文定位**　实验节 A. Implementation Details。实验节 D 比较条件图，E 比较参数化人体模型。 [原文](https://beijia11.github.io/AniFeats.pdf)

<a name="egocontrol"></a>

## EgoControl

*EgoControl: Controllable Egocentric Video Generation via 3D Full-Body Poses*

Enrico Pallotta 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Pallotta_EgoControl_Controllable_Egocentric_Video_Generation_via_3D_Full-Body_Poses_CVPR_2026_paper.html) · [PDF](https://openaccess.thecvf.com/content/CVPR2026/papers/Pallotta_EgoControl_Controllable_Egocentric_Video_Generation_via_3D_Full-Body_Poses_CVPR_2026_paper.pdf) · [代码](https://github.com/CVG-Bonn/EgoControl)

**三维信号**　头部与根节点运动、三维全身关节姿态

**方法**　从未来的全身姿态编码佩戴相机者的头部运动和四肢变化，一条分支将整段姿态映射为扩散 Transformer 的调制与门控参数。另一条保留逐帧姿态 token，与视觉潜变量做交叉注意力，从已观察画面续写第一人称视频。

**训练与推理**　采用 Cosmos-Predict2 2B、480p、16 FPS。每例使用 13 帧历史和 32 帧未来人体姿态，测量未来两秒的相机运动与可见手臂。

**实验依据**　Nymeria 实验用 13 个上下文帧预测 32 个未来帧；除视频指标外，比较相机位姿误差与可见手臂掩膜 IoU。

**适用边界**　需要给定未来身体姿态；论文控制实验测量视野内人体与相机运动，手指和物体接触没有独立控制变量。

**原文定位**　图 2–3、第 3.2.1–3.2.2 节、第 4.2 节 [原文](https://openaccess.thecvf.com/content/CVPR2026/papers/Pallotta_EgoControl_Controllable_Egocentric_Video_Generation_via_3D_Full-Body_Poses_CVPR_2026_paper.pdf)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Pallotta_EgoControl_Controllable_Egocentric_CVPR_2026_supplemental.zip)

<a name="virtuallybeing"></a>

## Virtually Being

*Virtually Being: Customizing Camera-Controllable Video Diffusion Models with Volumetric Performance Captures*

Yuancheng Xu 等 · [SIGGRAPH Asia 2025](https://doi.org/10.1145/3757377.3763888) · [PDF](https://arxiv.org/pdf/2510.14179)

**三维信号**　用于人物定制训练的动态高斯表演捕捉、渲染相机轨迹

**方法**　用 4D Gaussian Splatting 重建表演，再沿新相机轨迹渲染同一人物以制作定制训练集。生成器先学习相机控制，后通过人物标识词和多视角视频微调，使其能从不同镜头再现演员。

**训练与推理**　先用有相机标注的通用视频预训练控制能力，再用针对该演员的 4DGS 多视角渲染训练人物定制模型。推理用人物标识词和新镜头轨迹。

**实验依据**　受控实验采集两名演员的面部与全身表演；表 2 测量相机平移与旋转误差，另用不同演员和重光照数据检验身份保持。

**适用边界**　三维代理用于构造训练数据；每位新演员需要自己的表演采集与模型定制。

**原文定位**　§3.1 Constructing customization datasets。§4.4 Identity preservation。§4.5 Camera control（表 2）。 [原文](https://arxiv.org/pdf/2510.14179)

<a name="ch"></a>

## Champ

*Champ: Controllable and Consistent Human Image Animation with 3D Parametric Guidance*

Shenhao Zhu 等 · [ECCV 2024](https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/7192_ECCV_2024_paper.php) · [PDF](https://arxiv.org/pdf/2403.14781) · [Code](https://github.com/fudan-generative-vision/champ) · [项目](https://fudan-generative-vision.github.io/champ/)

**实验依据**　表 3 中去掉 SMPL 后，SSIM 从完整模型的 0.773 降至 0.672，LPIPS 从 0.235 升至 0.296。表 1 中带星号的结果另用 TikTok 微调，两行不能混用。 [原文](https://arxiv.org/html/2403.14781v1)

**原文定位**　§3.2–3.3、§4.1、§4.3–4.4

**输入与代理**　由驱动视频恢复人体姿态，用参考人物的体型参数对齐 SMPL。渲染深度、法线和人体语义部位，另以骨架补充手脸引导。这样，同一个舞步可在不同体型上重放。

**条件注入**　各条件经独立特征提取和注意力加权后融合，作为运动引导；参考图供给人物身份与服装，时序层维护动作连续性。深度强调前后，法线强调局部朝向，部位图标记身体归属。

**训练与数据**　作者汇集约 5,000 段真人视频、约 100 万帧。先以 768×768 单帧训练 60,000 步、batch 32，再训练时间层 20,000 步，用 24 帧片段、batch 8。两阶段学习率均为 1e−5。

**推理与使用**　给参考人物换一段驱动动作，分别查看重定向后的身体轮廓和最终衣服。把驱动者体型也直接复制过去，会混淆身份与动作。

**局限与诊断**　SMPL 对细微表情、手指和衣摆能力有限。论文用 DWpose 增补手脸。验证时可分别看转身重叠的双臂、脚落点与衣摆，三者受不同信息约束。

<a name="human4"></a>

## Human4DiT

*360-degree Human Video Generation with 4D Diffusion Transformer*

Ruizhi Shao 等 · [ACM TOG 2024](https://doi.org/10.1145/3687980) · [PDF](https://arxiv.org/pdf/2405.17405) · [代码](https://github.com/DSaurus/Human4DiT)

**三维信号**　SMPL 法线图、人体朝向、相机视角

**方法**　给定参考图像与 SMPL 姿态序列，按目标相机渲染身体法线，并分别编码身体运动与视角信息。4D 扩散 Transformer 将注意力分解到空间、时间、视角三个维度，沿同一套动作生成多视角视频。

**训练与推理**　给定单张人物参考、T 帧 SMPL 序列以及 V 个相机；训练中的单目视频使用估计体模和相机，多视图数据利用跨视角二维关键点拟合体模。

**实验依据**　表 2 比较单目视频生成，表 3 分别测试多视角视频、可旋转的静态人体和 360 度动态人体，便于区分动作质量与跨视角一致性。

**适用边界**　测试时需要给定姿态与相机；单张参考图不可见的衣服背面由模型补全。

**原文定位**　图 2、第 4.2 节与表 2–3 [原文](https://arxiv.org/pdf/2405.17405)

<a name="magic"></a>

## MagicAnimate

*MagicAnimate: Temporally Consistent Human Image Animation using Diffusion Model*

Zhongcong Xu 等 · [CVPR 2024](https://openaccess.thecvf.com/content/CVPR2024/html/Xu_MagicAnimate_Temporally_Consistent_Human_Image_Animation_using_Diffusion_Model_CVPR_2024_paper.html) · [PDF](https://openaccess.thecvf.com/content/CVPR2024/papers/Xu_MagicAnimate_Temporally_Consistent_Human_Image_Animation_using_Diffusion_Model_CVPR_2024_paper.pdf) · [代码](https://github.com/magic-research/magic-animate)

**三维信号**　DensePose 人体表面对应图序列

**方法**　将驱动视频的可见人体像素映射到模板表面，所得 DensePose 序列指导姿势。外观编码器把参考图的细节送入视频扩散网络，时间注意力协调帧间变化，长视频由重叠片段融合。

**训练与推理**　将同一张参考图的外观与逐帧 DensePose 条件分开编码。表 2 单独考察外观编码、时序建模及长片段融合，便于定位身份漂移与片段边界跳变。

**实验依据**　表 1 在 TikTok 和 TED-talks 上评估，表 2 在 TikTok 消融外观编码、时序建模和长视频融合；另展示跨身份动画。

**适用边界**　代理是可见表面的投影对应；背面、裙摆和没有表面对应的配饰依赖外观先验。

**原文定位**　第 3.1–3.4 节、表 1–2 [原文](https://openaccess.thecvf.com/content/CVPR2024/papers/Xu_MagicAnimate_Temporally_Consistent_Human_Image_Animation_using_Diffusion_Model_CVPR_2024_paper.pdf)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2024/supplemental/Xu_MagicAnimate_Temporally_Consistent_CVPR_2024_supplemental.pdf)

<a name="humanlet"></a>

## HumanNeRF

*HumanNeRF: Free-Viewpoint Rendering of Moving People From Monocular Video*

Chung-Yi Weng 等 · [CVPR 2022](https://openaccess.thecvf.com/content/CVPR2022/html/Weng_HumanNeRF_Free-Viewpoint_Rendering_of_Moving_People_From_Monocular_Video_CVPR_2022_paper.html) · [PDF](https://openaccess.thecvf.com/content/CVPR2022/papers/Weng_HumanNeRF_Free-Viewpoint_Rendering_of_Moving_People_From_Monocular_Video_CVPR_2022_paper.pdf) · [代码](https://github.com/chungyiweng/humannerf)

**三维信号**　人体骨架、蒙皮权重、非刚性变形场

**方法**　从单目人物视频估计逐帧姿态，通过骨骼变换和混合权重把采样点映射到规范人体，并用非刚性网络修正局部偏移。沿新相机射线查询同一规范辐射场，渲染原动作的新视角序列。

**训练与推理**　优化起步时延后释放非刚性运动场，让骨架与规范外观先对齐；评估时用同步的留出相机帧提供新视角 RGB 真值。

**实验依据**　在 ZJU-MoCap 中仅用一个视角训练，将其余相机拍到的同一动作作为新视角真值，并消融姿态优化与非刚性运动。

**适用边界**　主要验证已观察动作的自由视角回放，不能把留出相机实验解读为未知动作生成。

**原文定位**　图 2、第 4.2 节、第 5.1–5.5 节 [原文](https://openaccess.thecvf.com/content/CVPR2022/papers/Weng_HumanNeRF_Free-Viewpoint_Rendering_of_Moving_People_From_Monocular_Video_CVPR_2022_paper.pdf)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2022/supplemental/Weng_HumanNeRF_Free-Viewpoint_Rendering_CVPR_2022_supplemental.pdf)

<a name="anr"></a>

## ANR

*ANR: Articulated Neural Rendering for Virtual Avatars*

Amit Raj 等 · [CVPR 2021](https://openaccess.thecvf.com/content/CVPR2021/html/Raj_ANR_Articulated_Neural_Rendering_for_Virtual_Avatars_CVPR_2021_paper.html) · [PDF](https://arxiv.org/pdf/2012.12890) · [补充材料](https://openaccess.thecvf.com/content/CVPR2021/supplemental/Raj_ANR_Articulated_Neural_CVPR_2021_supplemental.pdf)

**三维信号**　带蒙皮的人体网格、法线、神经纹理

**方法**　用带蒙皮的人体模型将规范 UV 空间中的可学习纹理投影到目标姿势，同时渲染法线。二维神经渲染器从投影特征合成穿衣人物，并学习修正粗体模与真实衣物轮廓的偏差。

**训练与推理**　图 6 专门测试渲染器训练时未见的身份，只为新人物优化神经纹理。该设定与表 1 中同一训练角色换姿势的实验不同。

**实验依据**　表 1 测试训练完成的角色在未见姿势下的合成，表 2 拆分损失函数与模型构件的影响。

**适用边界**　外观和纹理针对训练角色学习，人物换装与没有训练覆盖的大幅布料运动超出设定。

**原文定位**　第 3.2–3.4 节、表 1–2 与图 6 [原文](https://arxiv.org/pdf/2012.12890)

<a name="nactor"></a>

## Neural Actor

*Neural actor: neural free-view synthesis of human actors with pose control*

Lingjie Liu 等 · [ACM TOG 2021](https://doi.org/10.1145/3478513.3480528) · [PDF](https://arxiv.org/pdf/2106.02019) · [代码](https://github.com/lingjie0206/Neural_Actor_Main_Code)

**三维信号**　SMPL、姿态相关 UV 纹理、规范辐射场

**方法**　SMPL 将射线上的三维样本对应到规范人体，网络对衣物和软组织的位移学习残差。姿态相关的 UV 纹理为变形和辐射场提供局部特征，体渲染生成指定姿势和相机位置的视频。

**训练与推理**　UV 纹理是随动作变化的条件。先在训练姿态上留出相机，再在八条测试动作上比较 PSNR、FID、LPIPS，可分别检查视点和姿态泛化。

**实验依据**　表 1 测试训练动作的新相机视角，表 2 在八条未见姿势序列上分别报告 PSNR、FID 与 LPIPS。

**适用边界**　训练按演员进行并依赖多视角采集，UV 外推受训练动作及衣服覆盖范围影响。

**原文定位**　第 3.1–3.2 节、表 1–2 [原文](https://arxiv.org/pdf/2106.02019)

<a name="nhuman"></a>

## Learning Dynamic Textures for Neural Rendering of Human Actors

*Learning Dynamic Textures for Neural Rendering of Human Actors*

Lingjie Liu 等 · [IEEE TVCG 2020](https://doi.org/10.1109/TVCG.2020.2996594) · [PDF](https://arxiv.org/pdf/2001.04947)

**三维信号**　目标姿势的体表法线图、动态 UV 纹理

**方法**　第一阶段根据体表法线预测与姿态对应的纹理，在 UV 空间中学习衣服褶皱等高频细节。将动态纹理贴回跟踪人物网格并渲染到目标视角，随后由视频翻译网络将低成本渲染转换为逼真的 RGB 序列。

**训练与推理**　动态纹理预测与画面翻译分别训练；消融将动态纹理条件换成稀疏骨架或平均/静态纹理网格，检查衣服纹路和轮廓各由哪一阶段补出。

**实验依据**　第 4.4 节将同一段数据拆为 12,130 个训练帧与 4,189 个测试帧，评估动态纹理与渲染到视频翻译的贡献。

**适用边界**　训练与个体化模板绑定；在同一演员上留出帧的结果不能直接外推至新身份。

**原文定位**　第 3.1–3.3 节、第 4.1–4.4 节 [原文](https://arxiv.org/pdf/2001.04947)

<a name="liquid"></a>

## Liquid Warping GAN

*Liquid Warping GAN: A Unified Framework for Human Motion Imitation, Appearance Transfer and Novel View Synthesis*

Wen Liu 等 · [ICCV 2019](https://openaccess.thecvf.com/content_ICCV_2019/html/Liu_Liquid_Warping_GAN_A_Unified_Framework_for_Human_Motion_Imitation_ICCV_2019_paper.html) · [PDF](https://openaccess.thecvf.com/content_ICCV_2019/papers/Liu_Liquid_Warping_GAN_A_Unified_Framework_for_Human_Motion_Imitation_ICCV_2019_paper.pdf) · [代码](https://github.com/svip-lab/impersonator)

**三维信号**　SMPL 网格、可见三角形与重心对应

**方法**　先恢复来源与目标姿势的 SMPL 网格，再利用相同三角形上的重心坐标计算像素对应。Liquid Warping Block 用这些对应搬运源图编码特征，生成器补齐遮挡并合成目标 RGB 帧。

**训练与推理**　动作模仿替换人体姿态，新视角合成改变相机，外观转移则按身体区域指定来源；三种输入都通过同一网格表面对应进入生成器。

**实验依据**　表 1 在 iPER 上评估动作模仿，并对照删除或替换 Liquid Warping Block 的变体；文中另展示外观转移与新视角。

**适用边界**　SMPL 只描述身体表面，宽松衣物和遮挡区域不服从身体三角形的一一对应。

**原文定位**　第 3.1–3.3、4.1–4.3 节与表 1 [原文](https://openaccess.thecvf.com/content_ICCV_2019/papers/Liu_Liquid_Warping_GAN_A_Unified_Framework_for_Human_Motion_Imitation_ICCV_2019_paper.pdf)

[官方补充材料](https://openaccess.thecvf.com/content_ICCV_2019/supplemental/Liu_Liquid_Warping_GAN_ICCV_2019_supplemental.pdf)

<a name="reenact"></a>

## Neural Rendering and Reenactment of Human Actor Videos

*Neural Rendering and Reenactment of Human Actor Videos*

Lingjie Liu 等 · [ACM TOG 2019](https://doi.org/10.1145/3333002) · [PDF](https://arxiv.org/pdf/1809.03658)

**三维信号**　演员的骨架绑定三维模板及其渲染

**方法**　根据目标演员的视频跟踪骨架绑定的个体化三维模板，再将跟踪结果渲染成与真值视频对齐的训练对。推理时把驱动演员或美术设计的骨骼运动施加给模板，条件 GAN 把它的逐帧渲染转换为目标人物 RGB。

**训练与推理**　先按目标演员视频逐帧跟踪三维模板，构造同一帧的合成渲染与实拍配对；表 2 在此配对设置下比较注意力判别器。

**实验依据**　表 1 比较图像重建误差与 SSIM；表 2 消融注意力判别器，另展示从其他演员与手工骨架动画迁移动作。

**适用边界**　需为目标演员制作可绑定模板，并采集配对视频训练神经渲染器。

**原文定位**　第 3.1–3.2 节、第 4.3 节、表 2 [原文](https://arxiv.org/pdf/1809.03658)

<a name="mani"></a>

[ManiVideo 笔记](hand.md#mani)

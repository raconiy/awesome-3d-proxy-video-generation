# 世界探索与空间记忆

[论文目录](https://github.com/raconiy/awesome-3d-proxy-video-generation/blob/35a619ce425223b499f0a316451eee78229c33ac/README.zh-CN.md#world) · [学习路线](reading-guide.md)

沿路径积累几何、生成新显露表面，并检验返回原位时保留了哪些内容。

<a name="spatia"></a>

## Spatia

*Spatia: Video Generation with Updatable Spatial Memory*

Jinjing Zhao 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Spatia_Video_Generation_with_Updatable_Spatial_Memory_CVPR_2026_paper.html) · [PDF](https://arxiv.org/pdf/2512.15716) · [代码](https://github.com/ZhaoJingjing713/Spatia)

**三维信号**　可更新的静态场景点云与近期视频帧

**方法**　用视觉 SLAM 将静态内容注册到持久点云，沿下一段相机路径渲染记忆并作为生成条件。近期帧提供动态主体的短时信息，生成下一段后再把新增可跟踪结构写回点云。

**训练与推理**　首次由输入图生成视频，随后由上一段末尾帧、目标视角下的点云投影及空间检索到的历史帧联合续写。

**实验依据**　表 1 在 WorldScore 上分别列出静态和动态世界得分。回访同一地点的示例可用来检查之前生成的布局是否被保留。

**适用边界**　动态主体主要依靠短时视频上下文。SLAM 配准或静动态分离失误会污染后续回访使用的地图。

**原文定位**　原文表 4 消融点云投影视频与检索帧，表 5 比较参考帧数；实现以 MapAnything 更新三维记忆。 [原文](https://arxiv.org/pdf/2512.15716)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Zhao_Spatia_Video_Generation_CVPR_2026_supplemental.pdf)

<a name="worldreel"></a>

## WorldReel

*WorldReel: 4D Video Generation with Consistent Geometry and Motion Modeling*

Shaoheng Fang 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Fang_WorldReel_4D_Video_Generation_with_Consistent_Geometry_and_Motion_Modeling_CVPR_2026_paper.html) · [PDF](https://arxiv.org/pdf/2512.07821) · [项目](https://bshfang.github.io/worldreel/)

**三维信号**　联合生成的稠密点图与三维场景流

**方法**　为视频扩散 Transformer 增设几何与运动潜变量，在训练时引入深度、光流等线索；时序 DPT 解码器共同预测点图、相机、三维场景流及掩码。合成数据提供可度量的几何和运动监督，真实视频补充外观覆盖。

**训练与推理**　训练将可用精确 4D 标签的合成数据与真实视频混合。推理共用几何运动潜变量，同时输出画面和可解码的 4D 结构。

**实验依据**　表 1 分别评估普通运动与复杂运动的图生视频，列出动态幅度、运动平滑度、主体一致性和 FVD；项目提供摄像机与点图的联合可视化。

**适用边界**　这是内生几何监督与联合输出；输入端并没有要求用户提交可编辑点云，生成结构仍受到训练数据覆盖限制。

**原文定位**　时序 DPT 解码器分别输出点图、相机、动态掩码与场景流；表 1 将普通运动和复杂运动图生视频分开评测。 [原文](https://arxiv.org/pdf/2512.07821)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Fang_WorldReel_4D_Video_CVPR_2026_supplemental.pdf)

<a name="worldstereo"></a>

## WorldStereo

*WorldStereo: Bridging Camera-Guided Video Generation and Scene Reconstruction via 3D Geometric Memories*

Yisu Zhang 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_WorldStereo_Bridging_Camera-Guided_Video_Generation_and_Scene_Reconstruction_via_3D_CVPR_2026_paper.html) · [PDF](https://arxiv.org/pdf/2603.02049) · [代码](https://github.com/FuchengSu/WorldStereo)

**三维信号**　全局点云及局部跨视图三维对应

**方法**　全局记忆把逐次扩充的点云投到目标轨迹以约束大尺度结构，局部记忆再用三维对应限制注意力可读取的历史位置。两个条件分支在生成补充视角时同时提供布局与局部外观，多个轨迹可共同用于重建。

**训练与推理**　相机控制分支先训练，再引入全局点云和局部参考；推理可从首帧开始逐轨迹补充历史视图和点云。

**实验依据**　作者构造 100 场景的记忆消融集，含 DL3DV、Map-Free-Reloc、WildRGBD、TartanAir 和 UE5；相机控制测试则仅允许首帧贡献三维几何。

**适用边界**　局部细节检索依赖历史覆盖和对应精度；可见区域不足时，检索不到可复用的纹理。

**原文定位**　Global Geometric Memory 与 Spatial Stereo Memory 分别负责点云投影与细节检索；表 2 在 WorldScore 输入上比较去掉记忆的版本。 [原文](https://arxiv.org/pdf/2603.02049)

<a name="spmem"></a>

## SpMem

*Video World Models with Long-term Spatial Memory*

Tong Wu 等 · [NeurIPS 2025](https://proceedings.neurips.cc/paper_files/paper/2025/hash/467655d26fcc207bca08915dc91964c6-Abstract-Conference.html) · [PDF](https://arxiv.org/pdf/2506.05284) · [代码](https://github.com/spmem/spmem)

**三维信号**　TSDF 融合后的静态点云、近期帧与历史关键帧

**方法**　用 Mega-SaM 提取相机和动态点图，以 TSDF 融合过滤移动区域，再将静态点云沿下一相机轨迹渲染。长时几何、短时视频帧及稀疏历史关键帧分别给生成器提供布局、近期运动和回访外观。

**训练与推理**　训练时可从整段视频估计相机与点图来制作配对数据；生成目标片段的静态引导只渲染来自已观察部分的融合点云。

**实验依据**　表 1 用回到同一区域时的视图召回质量与用户排名评估记忆，表 2 单独报告 VBench 生成质量。

**适用边界**　动态物体被排除在长时静态云之外，跨越较长时间后其状态仍难通过几何记忆恢复。

**原文定位**　图 1 区分空间记忆、近期工作记忆与情节记忆；表 1 比较回访，表 2 评 VBench。 [原文](https://arxiv.org/pdf/2506.05284)

<a name="vmem"></a>

## VMem

*VMem: Consistent Interactive Video Scene Generation with Surfel-Indexed View Memory*

Runjia Li 等 · [ICCV 2025](https://openaccess.thecvf.com/content/ICCV2025/html/Li_VMem_Consistent_Interactive_Video_Scene_Generation_with_Surfel-Indexed_View_Memory_ICCV_2025_paper.html) · [PDF](https://arxiv.org/pdf/2506.18903) · [代码](https://github.com/runjiali-rl/vmem)

**三维信号**　由三维表面元素索引的历史视图

**方法**　将已生成视图与其观察到的三维表面元素绑定。下一次生成时从目标相机定位可见表面，再检索实际看过这些表面的历史帧，把有限上下文集中在空间上相关的视图。

**训练与推理**　推理时由给定相机在此刻可见的 surfel 查询历史图像，只把与目标位置相关的子集送入有限的生成上下文。

**实验依据**　表 1 在 RealEstate10K 评单图新视角；因原始测试轨迹很少回访，表 2 专门构造回环路线比较 LPIPS、PSNR 和相机误差。

**适用边界**　重访质量取决于表面索引与相机定位，首次到达区域时没有相应历史图像可供检索。

**原文定位**　表 1 的 RealEstate10K 新视角测试很少回访；表 2 改用闭合轨迹，更直接检验表面索引能否找回旧视图。 [原文](https://arxiv.org/pdf/2506.18903)

[官方补充材料](https://openaccess.thecvf.com/content/ICCV2025/supplemental/Li_VMem_Consistent_Interactive_ICCV_2025_supplemental.pdf)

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

<a name="wonderworld"></a>

## WonderWorld

*WonderWorld: Interactive 3D Scene Generation from a Single Image*

Hong-Xing Yu 等 · [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/html/Yu_WonderWorld_Interactive_3D_Scene_Generation_from_a_Single_Image_CVPR_2025_paper.html) · [PDF](https://arxiv.org/pdf/2406.09394) · [代码](https://github.com/KovenYu/WonderWorld)

**三维信号**　分层 Gaussian surfel 与局部渲染深度

**方法**　沿交互路径扩展场景时，将已有表面投影到新视角作为已知区域，用引导式深度扩散让新图像的深度与旧几何接合。把新增表面写入 FLAGS 分层高斯表示，之后可反复沿相机路径渲染。

**训练与推理**　输入可以追加下一场景的文字与相机方向。系统只在扩展新区域时生成新几何，已建区域重复访问时直接渲染。

**实验依据**　论文报告在单张 A6000 上不到十秒生成一个新场景，展示多次扩展后组成的连续可游览世界。

**适用边界**　计时针对单次场景扩展。输出是静态可渲染场景，运动主体的时间演化需要另外建模。

**原文定位**　图 2 的系统流程可定位 FLAGS 表面表示与 guided depth diffusion 的接口，后者负责把新增深度接上原场景。 [原文](https://arxiv.org/pdf/2406.09394)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2025/supplemental/Yu_WonderWorld_Interactive_3D_CVPR_2025_supplemental.pdf)

<a name="wonderjourney"></a>

## WonderJourney

*WonderJourney: Going from Anywhere to Everywhere*

Hong-Xing Yu 等 · [CVPR 2024](https://openaccess.thecvf.com/content/CVPR2024/html/Yu_WonderJourney_Going_from_Anywhere_to_Everywhere_CVPR_2024_paper.html) · [PDF](https://arxiv.org/pdf/2312.03884) · [代码](https://github.com/KovenYu/WonderJourney)

**三维信号**　沿相机路线扩展的 RGB-D 点云

**方法**　语言模型提出下一场景描述，系统把已有点云渲染到下一相机位置，对缺失区域做图像扩展。依据重叠区域对齐新深度，再反投影新增像素；视觉语言模型检查候选场景。

**训练与推理**　可从用户给定图像或文字场景开始。下一站的场景描述与旧点云渲染共同约束新区域，然后才把新表面并回地图。

**实验依据**　表 1 以人工偏好比较生成路径的多样性、视觉质量与场景复杂度；补充材料给出了模块消融。

**适用边界**　扩展到新空间时深度误差可能累积，视频中的运动主要来自相机穿行。

**原文定位**　§3.3 Visual validation 介绍生成结果的视觉验证；表 1 的四项人评分别覆盖多样性、质量、复杂度与趣味性。 [原文](https://arxiv.org/pdf/2312.03884)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2024/supplemental/Yu_WonderJourney_Going_from_CVPR_2024_supplemental.pdf)

<a name="scenescape"></a>

## SceneScape

*SceneScape: Text-Driven Consistent Scene Generation*

Rafail Fridman 等 · [NeurIPS 2023](https://proceedings.neurips.cc/paper_files/paper/2023/hash/7d62a85ebfed2f680eb5544beae93191-Abstract-Conference.html) · [PDF](https://arxiv.org/pdf/2302.01133) · [代码](https://github.com/RafailFridman/SceneScape)

**三维信号**　可增量融合的三角网格

**方法**　每次把当前网格渲染到指定的新视点，用文本条件修补缺失外观，再预测新深度并把表面并回网格。在线调整深度预测器，使重叠区域的深度与已建场景接合。

**训练与推理**　给出文本和相机路径后逐视点生成，深度网络在该场景内在线适配，重叠区域提供不同视角之间的约束。

**实验依据**　表 1 将多个消融配置的估计深度与 COLMAP 稠密重建比较，报告尺度不变 RMSE 与 COLMAP 可恢复的像素比例。

**适用边界**　之前写入网格的错误表面会影响以后的视点引导；视频呈现静态网格中的相机运动。

**原文定位**　§3.5 Online Mesh Update 描述网格更新，§4.1 的深度与轨迹消融分别用 COLMAP 稠密与稀疏重建检验。 [原文](https://arxiv.org/pdf/2302.01133)

<a name="infinitenature-zero"></a>

## InfiniteNature-Zero

*InfiniteNature-Zero: Learning Perpetual View Generation of Natural Scenes from Single Images*

Zhengqi Li 等 · [ECCV 2022](https://www.ecva.net/papers/eccv_2022/papers_ECCV/html/2911_ECCV_2022_paper.php) · [PDF](https://arxiv.org/pdf/2207.11148) · [代码](https://github.com/google-research/google-research/tree/master/infinite_nature_zero)

**三维信号**　单图深度和虚拟相机下的 RGB-D 渲染

**方法**　将单张风景照提升为 RGB-D 视图，在虚拟相机移动后执行渲染与学习式补全。训练时从静态图像构造相机移动和往返约束，学习补全新区域及迭代需要的深度。

**训练与推理**　网络以多张互不配对的自然照片学习，训练时使用虚拟视角构造回环；推理可从一张新照片沿连续相机轨迹生成。

**实验依据**　作者仅用独立自然照片训练，测试了持续数百帧的飞行轨迹，并与利用真实视频训练的持续视点生成方法比较。

**适用边界**　长期生成的地形取决于图像分布和补全先验，不能从一张照片确定实际视野之外的地貌。

**原文定位**　训练中的 cycle rendering 合成可监督的缺失区域；表 1 的 ACID 实验区分是否使用多视图训练数据。 [原文](https://arxiv.org/pdf/2207.11148)

<a name="infinite-nature"></a>

## Infinite Nature

*Infinite Nature: Perpetual View Generation of Natural Scenes from a Single Image*

Andrew Liu 等 · [ICCV 2021](https://openaccess.thecvf.com/content/ICCV2021/html/Liu_Infinite_Nature_Perpetual_View_Generation_of_Natural_Scenes_From_a_ICCV_2021_paper.html) · [PDF](https://arxiv.org/pdf/2012.09855) · [代码](https://github.com/google-research/google-research/tree/master/infinite_nature)

**三维信号**　上一视角的 RGB 与视差

**方法**　从一张图初始化颜色与视差，用已知相机变换渲染到下一帧，再由精修网络补全新显露内容并预测下一张视差图。把精修结果传回渲染器，迭代产生飞行序列。

**训练与推理**　训练相机来自真实视频的运动恢复；推理仅给起始图像和选择的路径，每一步都把新预测的视差当作下一步几何输入。

**实验依据**　作者使用沿海自然景观航拍视频训练，并展示从单图出发持续数百帧的视点推进，可对照短期保真与长期地貌漂移。

**适用边界**　迭代状态依赖上一视角的深度，相机掉头时缺少可检索的全局地图；场景域集中在自然航拍。

**原文定位**　图 2 的 Render, Refine, Repeat 描述颜色与视差的闭环，配合 ACID 沿海航拍数据读训练设置。 [原文](https://arxiv.org/pdf/2012.09855)

[官方补充材料](https://openaccess.thecvf.com/content/ICCV2021/supplemental/Liu_Infinite_Nature_Perpetual_ICCV_2021_supplemental.pdf)

<a name="pathdreamer"></a>

## Pathdreamer

*Pathdreamer: A World Model for Indoor Navigation*

Jing Yu Koh 等 · [ICCV 2021](https://openaccess.thecvf.com/content/ICCV2021/html/Koh_Pathdreamer_A_World_Model_for_Indoor_Navigation_ICCV_2021_paper.html) · [PDF](https://arxiv.org/pdf/2105.08756) · [代码](https://github.com/google-research/pathdreamer)

**三维信号**　语义、RGB 和深度组成的三维点云记忆

**方法**　把已观察的全景与深度写入点云，渲染到下一导航位置。结构网络补出该处的语义与深度，图像网络再生成 RGB 全景，使模型能够想象穿过房门后的内容。

**训练与推理**　训练可从已知相机位置的全景观测构建记忆，推理时只保留给定或已经走过的位置，再想象用户指定路径上的下一位置。

**实验依据**　作者在 Matterport3D 室内扫描上评估全景预测，并以视觉语言导航智能体比较生成的前瞻视图与真实未来视图带来的导航收益。

**适用边界**　未走过的房间只有语义上合理的猜测。该方法针对室内静态环境及离散导航视点。

**原文定位**　§3.3 Training and Inference 将 Matterport3D 的轨迹采样、训练与推理分列，可对应结构预测和 RGB 全景合成。 [原文](https://arxiv.org/pdf/2105.08756)

[官方补充材料](https://openaccess.thecvf.com/content/ICCV2021/supplemental/Koh_Pathdreamer_A_World_ICCV_2021_supplemental.pdf)

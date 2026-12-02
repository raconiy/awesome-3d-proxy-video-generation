# 表面编辑与物体外观

[论文目录](https://github.com/raconiy/awesome-3d-proxy-video-generation/blob/35a619ce425223b499f0a316451eee78229c33ac/README.zh-CN.md#editing) · [学习路线](reading-guide.md)

在规范表面上编辑，或将参考外观对应到新视角。

<a name="editbytrack"></a>

## Edit-by-Track

*Generative Video Motion Editing with 3D Point Tracks*

Yao-Chih Lee 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Generative_Video_Motion_Editing_with_3D_Point_Tracks_CVPR_2026_paper.html) · [PDF](https://arxiv.org/pdf/2512.02015) · [补充材料](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Lee_Generative_Video_Motion_CVPR_2026_supplemental.pdf)

**三维信号**　共享对应关系的源、目标三维点轨迹

**方法**　以完整原视频和成对三维轨迹作为视频扩散模型条件。先用有真实三维轨迹的合成人物视频对学习运动变化，再用真实视频适配；同一接口可编辑相机或对象。

**训练与推理**　从 Wan-2.1 文生视频模型开始，先用带真值三维轨迹的合成配对片段，再用真实视频微调。推理输入完整源视频和要改变的轨迹。

**实验依据**　作者单列真实视频的定量评估，并比较使用二维、三维点轨迹的控制效果，尤其关注编辑暴露新区域的情况。

**适用边界**　对应点描述稀疏运动；较大改动后，新露出的外观由生成先验补全。

**原文定位**　§3.1–3.3 从轨迹条件 V2V、两阶段训练讲到推理。§4.1 是 DyCheck iPhone 评估。 [原文](https://arxiv.org/pdf/2512.02015)

<a name="give"></a>

## GIVE

*Geometry-Instructed Video Editing*

Chirui Chang 等 · [SIGGRAPH Asia 2026](https://sa2026.conference-schedule.org/presentation/?id=papers_2071&sess=sess151) · [PDF](https://arxiv.org/pdf/2606.24225)

**三维信号**　编辑前后的深度框与朝向框视频

**方法**　对每个对象提供编辑前后两组投影框，用深度框表达空间范围，用朝向框表达旋转方向。作者在 Unreal Engine 中执行对象级操作，得到成对视频，学习编辑的同时合成阴影等连带变化。

**训练与推理**　用程序化引擎渲染的编辑前后视频对微调约 10 亿参数的预训练视频 Transformer。真实视频推理时提供原片及编辑前后的几何条件。

**实验依据**　GIVE-Bench 的 180 段视频覆盖旋转、移除、缩放、平移、复制和轨迹编辑，每类 30 段；测试场景和目标资产均与训练集分开。

**适用边界**　粗框不提供精确表面或材质；几何指令可以明确，但新露出的外观和次级光照仍需生成。

**原文定位**　§4.1 Geometry Instruction Streams。§4.2 Editor Video Diffusion Model。§5.1 Engine-Rendered Paired Data。 [原文](https://arxiv.org/pdf/2606.24225)

<a name="go"></a>

## GO-Renderer

*GO-Renderer: Generative Object Rendering with 3D-aware Controllable Video Diffusion Models*

Zekai Gu 等 · [ECCV 2026](https://doi.org/10.1007/978-3-032-37450-9_33) · [PDF](https://arxiv.org/pdf/2603.23246) · [Code](https://github.com/IGL-HKUST/GO-Renderer) · [项目](https://igl-hkust.github.io/GO-Renderer/)

**实验依据**　表 1 比渲染质量与光照一致性，表 2 单列多视角一致性及重建。两个指标组分别检验“单帧好看”和“绕物一周是否还是同一物体”。 [原文](https://arxiv.org/html/2603.23246v1)

**原文定位**　§3.2–3.4、§4.3–4.4

**输入与代理**　从多个参考视角恢复粗物体与相机。把同一网格投到参考相机及目标相机，前景像素用物体局部坐标系下归一化的 XYZ 表示，使不同照片中同一表面有共同地址。

**条件注入**　每张参考图与自己的坐标图按通道配对；目标坐标图、可选光照条件和待去噪视频一起进入生成器。Joint Reference Structure 把参考外观和目标轨道关联起来。

**训练与数据**　训练混合三种数据：Blender 资产渲染、OpenVidHD/CO3D 的真实片段，以及生成视频。真实片段用分割、粗重建和 FoundationPose 得到逐帧姿态。

**推理与使用**　适合为有几张商品照片的物体做环绕展示。让第二个参考视角清楚露出侧面标记，再查看转到该面时能否找回它。

**局限与诊断**　参考图未覆盖且粗网格有误的部位仍缺乏依据。把真实参考数量固定、单独改变角度覆盖，能更准确地衡量多视角参考的贡献。

<a name="fromgallerytowrist"></a>

## From Gallery to Wrist

*From Gallery to Wrist: Realistic 3D Bracelet Insertion in Videos*

Chenjian Gao 等 · [ICCV 2025](https://openaccess.thecvf.com/content/ICCV2025/html/Gao_From_Gallery_to_Wrist_Realistic_3D_Bracelet_Insertion_in_Videos_ICCV_2025_paper.html) · [PDF](https://arxiv.org/pdf/2507.20331) · [补充材料](https://openaccess.thecvf.com/content/ICCV2025/supplemental/Gao_From_Gallery_to_ICCV_2025_supplemental.zip)

**三维信号**　跟随手腕运动的手镯 3D Gaussian Splatting 模型

**方法**　先把手镯的三维高斯表示按手腕在各帧的位姿渲染。二维扩散模型修正光照，随后用时间滑窗将多帧外观约束回写进高斯模型，以保持饰品纹理连贯。

**训练与推理**　增强模型从 Stable Diffusion 初始化，同时微调 U-Net 与附加编码器。推理时让二维增强结果在时间滑窗内约束手镯的三维高斯。

**实验依据**　表 2 分别用 DeQA、时序一致性和 CLIP 相似度比较画质、跨帧稳定性及手镯身份保真。

**适用边界**　实验围绕真实手腕视频和可渲染的手镯资产；模型针对的是饰品插入。

**原文定位**　§3.1 Motion and Occlusion Aware Insertion。§3.2.3 Training Data Generation。§3.3 Temporal Smoothing。 [原文](https://arxiv.org/pdf/2507.20331)

<a name="shape"></a>

## Shape-for-Motion

*Shape-for-Motion: Precise and Consistent Video Editing with 3D Proxy*

Yuhao Liu 等 · [SIGGRAPH Asia 2025](https://doi.org/10.1145/3757377.3763816) · [PDF](https://arxiv.org/pdf/2506.22432) · [Code](https://github.com/yuhaoliu7456/Shape-for-Motion) · [项目](https://shapeformotion.github.io/)

**实验依据**　表 2 在 21 个新视角上比较重建变体，表 3 检验解耦控制器的混合训练。V3DBench 仅 22 段，六类编辑的示例比孤立总分更能解释边界。 [原文](https://arxiv.org/html/2506.22432v1)

**原文定位**　§3.1–3.3、§4.2；图 5

**输入与代理**　从已有视频重建目标的可变形高斯及规范空间网格。用户在规范网格上改形状、姿势或纹理一次，再把编辑传到原动作的每一帧。

**条件注入**　从高斯提取网格，建立顶点与高斯的最近邻映射，将编辑位移交给具有跨帧对应的高斯传播，再恢复逐帧网格。颜色另走一条对应路径，避免顶点变化后的纹理偏移。

**训练与数据**　把编辑后法线和粗纹理分别供给几何控制器、纹理增强网络。训练用真实帧作目标，对前景参考做几何增强，对目标纹理做 SLIC、模糊和降采样，构造自监督配对。

**推理与使用**　看同一处修改在被遮挡、离开画面、再次出现后是否留在同一表面。作者 V3DBench 含 22 段，覆盖姿势、旋转、缩放、平移、纹理和组合六类编辑。

**局限与诊断**　编辑传播依赖源视频的重建和对应。若坏帧先出现在逐帧网格，调最终去噪强度很难修好。应并排看法线、粗纹理和生成结果。

<a name="videohandles"></a>

## VideoHandles

*VideoHandles: Editing 3D Object Compositions in Videos Using Video Generative Priors*

Juil Koo 等 · [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/html/Koo_VideoHandles_Editing_3D_Object_Compositions_in_Videos_Using_Video_Generative_CVPR_2025_paper.html) · [PDF](https://arxiv.org/pdf/2503.01107) · [补充材料](https://openaccess.thecvf.com/content/CVPR2025/supplemental/Koo_VideoHandles_Editing_3D_CVPR_2025_supplemental.pdf)

**三维信号**　统一点云中的对象三维变换和重投影扩散特征

**方法**　从视频恢复共享点云与逐帧相机，将扩散模型中间特征关联到场景点。对选中对象施加一次三维变换并向每帧重投影，用目标特征引导视频去噪。

**训练与推理**　使用预训练 OpenSora，无需针对编辑任务训练。推理时从多个空间自注意力层取特征，重投影后引导采样。

**实验依据**　作者比较逐帧应用图像编辑器与视频联合编辑，并展示对象平移、转动后邻近阴影和反射的处理。

**适用边界**　原论文针对静态场景的移动相机视频；共享点云在遮挡面和重建错误区域缺少观测。

**原文定位**　§4.1–4.3 给出三维变换、视频特征变换与生成引导。§4.4 说明自注意力权重。 [原文](https://arxiv.org/pdf/2503.01107)

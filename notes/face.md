# 人脸重演与说话人像

[论文目录](https://github.com/raconiy/awesome-3d-proxy-video-generation/blob/35a619ce425223b499f0a316451eee78229c33ac/README.zh-CN.md#face) · [学习路线](reading-guide.md)

用三维表情、头姿和表面变形驱动人像序列。

<a name="fgp"></a>

## FG-Portrait

*FG-Portrait: 3D Flow Guided Editable Portrait Animation*

Yating Xu 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Xu_FG-Portrait_3D_Flow_Guided_Editable_Portrait_Animation_CVPR_2026_paper.html) · [PDF](https://arxiv.org/pdf/2603.23381) · [补充材料](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Xu_FG-Portrait_3D_Flow_CVPR_2026_supplemental.zip)

**三维信号**　FLAME 源/目标网格对应与深度分层三维流

**方法**　用源身份和目标表情、姿态构造对应人脸网格，在每个像素射线的深度附近取多个三维点。跨网格计算采样点位移，把各层流拼接后送入 ControlNet，扩散模型据此合成可编辑的人像动画。

**训练与推理**　每条像素射线取 20 个三维样本；训练冻结 Stable Diffusion 1.5 主干，更新外观分支与运动 ControlNet。表 4 换运动条件，表 5 换深度采样。

**实验依据**　表 1、2 在 VFHQ 上比较同身份与跨身份重演，表 5 对照深度引导与均匀采样，检验三维流的构造。

**适用边界**　头发与眼镜没有对应的参数化网格，遮挡和这些区域的外观仍需生成模型补全。

**原文定位**　第 4.2 节、表 4–5 [原文](https://arxiv.org/pdf/2603.23381)

<a name="mvpor"></a>

## MVPortrait

*MVPortrait: Text-Guided Motion and Emotion Control for Multi-view Vivid Portrait Animation*

Yukang Lin 等 · [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/html/Lin_MVPortrait_Text-Guided_Motion_and_Emotion_Control_for_Multi-view_Vivid_Portrait_CVPR_2025_paper.html) · [PDF](https://arxiv.org/pdf/2503.19383) · [补充材料](https://openaccess.thecvf.com/content/CVPR2025/supplemental/Lin_MVPortrait_Text-Guided_Motion_CVPR_2025_supplemental.zip)

**三维信号**　FLAME 的姿态、表情序列与多视角渲染

**方法**　用 DECA 从参考人像估计脸形，把文字拆成动作与情绪后，由两套扩散模型分别预测 FLAME 的姿态与表情序列。把合成网格以多个视角渲染，编码结果加入视频扩散潜变量，去噪 U-Net 中的时间和视角模块协调各帧及视角。

**训练与推理**　第一阶段固定参考 FLAME 脸形，分别采样头姿与表情；第二阶段输入参考人像及各视角的网格渲染序列，单独用视角模块交换信息。

**实验依据**　表 1、2 在 CelebV-Text 的测试集分别评估文本驱动和视频驱动，表 4 单独比较多视角人像合成。

**适用边界**　多视角一致性的定量评估在图像层完成，单张参考图看不到的区域仍由模型推断。

**原文定位**　图 2、第 3.2–3.3 节、表 1–4 [原文](https://arxiv.org/pdf/2503.19383)

<a name="diffav"></a>

## DiffusionAvatars

*DiffusionAvatars: Deferred Diffusion for High-fidelity 3D Head Avatars*

Tobias Kirschstein 等 · [CVPR 2024](https://openaccess.thecvf.com/content/CVPR2024/html/Kirschstein_DiffusionAvatars_Deferred_Diffusion_for_High-fidelity_3D_Head_Avatars_CVPR_2024_paper.html) · [PDF](https://openaccess.thecvf.com/content/CVPR2024/papers/Kirschstein_DiffusionAvatars_Deferred_Diffusion_for_High-fidelity_3D_Head_Avatars_CVPR_2024_paper.pdf) · [代码](https://github.com/tobias-kirschstein/diffusion-avatars)

**三维信号**　跟踪的 NPHM 头部几何、规范坐标、表情编码

**方法**　用跟踪得到的头部几何将规范空间的可学习三平面特征投影到目标视角。延迟扩散渲染器从这些特征和几何缓冲图生成头部 RGB，表情编码经交叉注意力注入。

**训练与推理**　将跟踪网格与多视角人像配对训练。自重演表中同时留出视角及表情；跨身份驱动则用 49 位参与者的视觉质量与动作忠实度评分。

**实验依据**　表 1 在 NeRSemble 的八位演员上评估未见表情与视角，表 2 的用户实验分别比较视觉质量与表情驱动质量。

**适用边界**　每个身份要有跟踪和训练数据，快速表情与极少观测的区域依赖几何跟踪质量。

**原文定位**　第 3.3–3.6 节、表 1–2 [原文](https://openaccess.thecvf.com/content/CVPR2024/papers/Kirschstein_DiffusionAvatars_Deferred_Diffusion_for_High-fidelity_3D_Head_Avatars_CVPR_2024_paper.pdf)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2024/supplemental/Kirschstein_DiffusionAvatars_Deferred_Diffusion_CVPR_2024_supplemental.mp4)

<a name="sadtalker"></a>

## SadTalker

*SadTalker: Learning Realistic 3D Motion Coefficients for Stylized Audio-Driven Single Image Talking Face Animation*

Wenxuan Zhang 等 · [CVPR 2023](https://openaccess.thecvf.com/content/CVPR2023/html/Zhang_SadTalker_Learning_Realistic_3D_Motion_Coefficients_for_Stylized_Audio-Driven_Single_CVPR_2023_paper.html) · [PDF](https://openaccess.thecvf.com/content/CVPR2023/papers/Zhang_SadTalker_Learning_Realistic_3D_Motion_Coefficients_for_Stylized_Audio-Driven_Single_CVPR_2023_paper.pdf) · [代码](https://github.com/OpenTalker/SadTalker)

**三维信号**　从音频预测的 3DMM 表情与刚性头姿系数

**方法**　ExpNet 从语音预测表情并显式接收眨眼控制，PoseVAE 通过条件变分模型生成具有不同风格的头部姿态。FaceRender 将两类系数映射到驱动信号，变形参考人像的特征并解码为同步说话视频。

**训练与推理**　ExpNet、PoseVAE 和 FaceRender 分开训练。表情与头姿模块使用 VoxCeleb 中 46 位人物的 1,890 段对齐音视频，最终以 HDTF 验证跨数据集生成。

**实验依据**　模型在 VoxCeleb 上训练，测试采用 HDTF 中 346 段视频的头 8 秒，每段首帧作为参考；文中分别评价唇音同步和头部运动。

**适用边界**　语音不能唯一决定头姿与眼部动作，生成轨迹属于可行的说话动作之一。

**原文定位**　第 3.3 节、图 5、实验的 Datasets 段 [原文](https://openaccess.thecvf.com/content/CVPR2023/papers/Zhang_SadTalker_Learning_Realistic_3D_Motion_Coefficients_for_Stylized_Audio-Driven_Single_CVPR_2023_paper.pdf)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2023/supplemental/Zhang_SadTalker_Learning_Realistic_CVPR_2023_supplemental.pdf)

<a name="rign"></a>

## RigNeRF

*RigNeRF: Fully Controllable Neural 3D Portraits*

ShahRukh Athar 等 · [CVPR 2022](https://openaccess.thecvf.com/content/CVPR2022/html/Athar_RigNeRF_Fully_Controllable_Neural_3D_Portraits_CVPR_2022_paper.html) · [PDF](https://openaccess.thecvf.com/content/CVPR2022/papers/Athar_RigNeRF_Fully_Controllable_Neural_3D_Portraits_CVPR_2022_paper.pdf)

**三维信号**　FLAME 网格形变先验与神经残差场

**方法**　根据 posed FLAME 与规范网格的对应构建三维变形，并按距表面远近把它延伸到周围空间。MLP 学习残差位移，经过规范化的采样点供辐射场查询，支持分开调节表情、头部姿态与观察相机。

**训练与推理**　规范空间使用中性 FLAME，将网格表面形变扩展到周围采样点，并让网络学习剩余位移；表 2 额外对照显式添加表情和头姿条件的 HyperNeRF。

**实验依据**　表 1 在四位受试者的测试帧上与 HyperNeRF、NeRFace、FOMM 比较；控制实验固定姿态换表情，再固定表情换姿态。

**适用边界**　需采集并拟合每位人物，远离脸部表面的长发和背景得不到同样精确的 FLAME 约束。

**原文定位**　图 2–3、第 3.2 节、表 1–2 [原文](https://openaccess.thecvf.com/content/CVPR2022/papers/Athar_RigNeRF_Fully_Controllable_Neural_3D_Portraits_CVPR_2022_paper.pdf)

<a name="nerface"></a>

## NeRFace

*Dynamic Neural Radiance Fields for Monocular 4D Facial Avatar Reconstruction*

Guy Gafni 等 · [CVPR 2021](https://openaccess.thecvf.com/content/CVPR2021/html/Gafni_Dynamic_Neural_Radiance_Fields_for_Monocular_4D_Facial_Avatar_Reconstruction_CVPR_2021_paper.html) · [PDF](https://openaccess.thecvf.com/content/CVPR2021/papers/Gafni_Dynamic_Neural_Radiance_Fields_for_Monocular_4D_Facial_Avatar_Reconstruction_CVPR_2021_paper.pdf) · [代码](https://github.com/gafniguy/4D-Facial-Avatars)

**三维信号**　可形变三维人脸模型的表情系数与头部姿态

**方法**　单目跟踪得到刚性头部姿态与表情系数，以它们控制动态辐射场；每帧另有可学习潜变量吸收头发、照明等未建模变化。驱动者的表情轨迹可以送入目标人物的场，逐帧体渲染重演结果。

**训练与推理**　输入包括一段目标人物单目视频与无人的背景图。表 1 的消融把动态条件与背景分开，表 2 另外改变训练数据量。

**实验依据**　表 1 测试自重演，表 2 改变训练帧数量，检查个人视频需要覆盖多少表情和视角。

**适用边界**　需要为目标身份拟合单独的场，训练视频未覆盖的表情或视角容易外推失真。

**原文定位**　图 2、第 3.1–3.3 节、表 1–2 [原文](https://openaccess.thecvf.com/content/CVPR2021/papers/Gafni_Dynamic_Neural_Radiance_Fields_for_Monocular_4D_Facial_Avatar_Reconstruction_CVPR_2021_paper.pdf)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2021/supplemental/Gafni_Dynamic_Neural_Radiance_CVPR_2021_supplemental.zip)

<a name="pirender"></a>

## PIRenderer

*PIRenderer: Controllable Portrait Image Generation via Semantic Neural Rendering*

Yurui Ren 等 · [ICCV 2021](https://openaccess.thecvf.com/content/ICCV2021/html/Ren_PIRenderer_Controllable_Portrait_Image_Generation_via_Semantic_Neural_Rendering_ICCV_2021_paper.html) · [PDF](https://openaccess.thecvf.com/content/ICCV2021/papers/Ren_PIRenderer_Controllable_Portrait_Image_Generation_via_Semantic_Neural_Rendering_ICCV_2021_paper.pdf) · [代码](https://github.com/RenYurui/PIRender)

**三维信号**　3DMM 表情、头部旋转和平移序列

**方法**　映射网络将目标运动附近一段时间的 3DMM 系数压缩成动作描述子；变形网络预测稠密图像流，将参考人像与其特征对齐到目标姿态，编辑网络修复重采样误差。论文还用条件正规化流从音频生成连续 3DMM 系数，实现音频驱动视频。

**训练与推理**　给定驱动视频时从 3DMM 系数编码动作；给定音频时，将过往动作和语音窗口送入含 LSTM 的条件正规化流，循环采样逐帧 3DMM 系数。

**实验依据**　作者在 VoxCeleb 上训练，对照同身份重建及跨身份重演；音频驱动实验还比较从同一段语音采样得到的不同动作序列。

**适用边界**　控制量来自参数化脸模，发丝与衣物只能通过形变、图像补全间接跟随。

**原文定位**　第 3 节、图 3、实验的 Implementation Details 段 [原文](https://openaccess.thecvf.com/content/ICCV2021/papers/Ren_PIRenderer_Controllable_Portrait_Image_Generation_via_Semantic_Neural_Rendering_ICCV_2021_paper.pdf)

[官方补充材料](https://openaccess.thecvf.com/content/ICCV2021/supplemental/Ren_PIRenderer_Controllable_Portrait_ICCV_2021_supplemental.zip)

<a name="deferred"></a>

## Deferred Neural Rendering

*Deferred neural rendering: image synthesis using neural textures*

Justus Thies 等 · [ACM TOG 2019](https://doi.org/10.1145/3306346.3323035) · [PDF](https://arxiv.org/pdf/1904.12356)

**三维信号**　粗人脸网格与可学习 UV 神经纹理

**方法**　在粗网格 UV 表面保存可学习的高维纹理，将网格投影后由屏幕空间卷积渲染器把取样到的特征解码为 RGB。人脸重演时以表情参数改动目标几何，固定纹理随面部投影移动，网络合成对应面部画面。

**训练与推理**　用可微纹理采样把梯度回传至 UV 纹理，同时训练屏幕空间渲染器；论文另比较单层纹理与多分辨率纹理，以及有无邻域信息的渲染器。

**实验依据**　论文分别报告人脸重演与新视角合成，并比较多尺度与单尺度纹理、逐像素与有空间邻域的渲染器。

**适用边界**　网格需要跟踪并具有可用 UV 对应，各对象的纹理与渲染器需从视频学习。

**原文定位**　第 4.1–4.5 节、第 5.2 节 [原文](https://arxiv.org/pdf/1904.12356)

<a name="deep"></a>

## Deep Video Portraits

*Deep video portraits*

Hyeongwoo Kim 等 · [ACM TOG 2018](https://doi.org/10.1145/3197517.3201283) · [PDF](https://arxiv.org/pdf/1805.11714)

**三维信号**　三维人脸、头姿、眼球视线和眨眼的条件渲染

**方法**　将源演员的三维头部姿态、表情和眼部动作移植到目标人物的参数模型上，渲染出一段合成控制视频。针对目标人物训练的条件生成网络把渲染序列转成完整人像，生成脸、头发及随头部移动的背景区域。

**训练与推理**　将目标身份模型的着色结果、表面对应图和眼部图三种条件按时间堆叠，以滑动窗口送入目标演员的渲染到视频网络。

**实验依据**　作者比较自重演与跨演员重演，演示头部平移、转动、视线和眨眼控制，并以用户实验评估视频编辑的可察觉程度。

**适用边界**　需要目标人物的训练视频；源动作超出目标训练分布时，头发和不可见背景难以恢复。

**原文定位**　图 2 与第 6 节 [原文](https://arxiv.org/pdf/1805.11714)

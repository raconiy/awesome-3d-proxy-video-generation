# Awesome 3D Proxy for Video Generation

[English](README.md) · [简体中文](README.zh-CN.md) · [BibTeX](references.bib)

用点云、网格、三维轨迹、人体模型或仿真结果控制视频生成。精选 **24 篇正式发表的论文，9 个研究方向**。

**收录依据**　每篇均有会议或期刊记录，并有直接约束图像序列的几何条件、专门的实验或消融。点击发表出处查看正式记录，点击「笔记」查看实验依据、技术拆解与局限。期刊采用首次在线发表年份。

[从三个渲染通道开始读](notes/reading-guide.md)

## 方向目录

- [粗模与生成式渲染](#rendering) (3)
- [相机重拍与世界记忆](#camera) (5)
- [物体与部件运动](#motion) (5)
- [场景布局与多镜头调度](#layout) (2)
- [表面编辑与物体外观](#editing) (2)
- [人体与手物交互](#human) (2)
- [物理驱动生成](#physics) (3)
- [光照与材质](#light) (1)
- [驾驶仿真](#driving) (1)

<a name="rendering"></a>

## 粗模与生成式渲染

> 从动画网格或粗渲染生成成片。

| # | 论文 / 代理信号 | 发表出处 | 资料 |
|---:|---|---|---|
| 1 | **[Generative Rendering: Controllable 4D-Guided Video Generation with 2D Diffusion Models](https://arxiv.org/abs/2312.01409)**<br>动画网格、深度与 UV | [CVPR 2024](https://openaccess.thecvf.com/content/CVPR2024/html/Cai_Generative_Rendering_Controllable_4D-Guided_Video_Generation_with_2D_Diffusion_Models_CVPR_2024_paper.html) | [PDF](https://arxiv.org/pdf/2312.01409) · [项目](https://primecai.github.io/generative_rendering/) · [笔记](notes/rendering.md#gr) |
| 2 | **[I2V3D: Controllable image-to-video generation with 3D guidance](https://arxiv.org/abs/2503.09733)**<br>分层网格与关键帧 | [ICCV 2025](https://openaccess.thecvf.com/content/ICCV2025/html/Zhang_I2V3D_Controllable_Image-to-video_Generation_with_3D_Guidance_ICCV_2025_paper.html) | [PDF](https://arxiv.org/pdf/2503.09733) · [Code](https://github.com/bestzzhang/I2V3D_code) · [项目](https://bestzzhang.github.io/I2V3D/) · [笔记](notes/rendering.md#i2) |
| 3 | **[VideoFrom3D: 3D Scene Video Generation via Complementary Image and Video Diffusion Models](https://arxiv.org/abs/2509.17985)**<br>粗场景、结构边缘与光流 | [SIGGRAPH Asia 2025](https://doi.org/10.1145/3757377.3763871) | [PDF](https://arxiv.org/pdf/2509.17985) · [Code](https://github.com/KIMGEONUNG/VideoFrom3D) · [项目](https://kimgeonung.github.io/VideoFrom3D/) · [笔记](notes/rendering.md#v3) |

<a name="camera"></a>

## 相机重拍与世界记忆

> 沿新机位重拍，利用先前视角已看到的表面。

| # | 论文 / 代理信号 | 发表出处 | 资料 |
|---:|---|---|---|
| 1 | **[ViewCrafter: Taming Video Diffusion Models for High-fidelity Novel View Synthesis](https://arxiv.org/abs/2409.02048)**<br>稀疏观测点云 | [IEEE TPAMI 2025](https://doi.org/10.1109/TPAMI.2025.3613256) | [PDF](https://arxiv.org/pdf/2409.02048) · [Code](https://github.com/Drexubery/ViewCrafter) · [项目](https://drexubery.github.io/ViewCrafter/) · [笔记](notes/camera.md#view) |
| 2 | **[GEN3C: 3D-Informed World-Consistent Video Generation with Precise Camera Control](https://arxiv.org/abs/2503.03751)**<br>多视图点云缓存与可见性 | [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/papers/Ren_GEN3C_3D-Informed_World-Consistent_Video_Generation_with_Precise_Camera_Control_CVPR_2025_paper.pdf) | [PDF](https://arxiv.org/pdf/2503.03751) · [Code](https://github.com/nv-tlabs/GEN3C) · [项目](https://research.nvidia.com/labs/toronto-ai/GEN3C/) · [笔记](notes/camera.md#gen) |
| 3 | **[TrajectoryCrafter: Redirecting Camera Trajectory for Monocular Videos via Diffusion Models](https://arxiv.org/abs/2503.05638)**<br>时变点云重拍 | [ICCV 2025](https://openaccess.thecvf.com/content/ICCV2025/html/Yu_TrajectoryCrafter_Redirecting_Camera_Trajectory_for_Monocular_Videos_via_Diffusion_Models_ICCV_2025_paper.html) | [PDF](https://arxiv.org/pdf/2503.05638) · [Code](https://github.com/TrajectoryCrafter/TrajectoryCrafter) · [项目](https://trajectorycrafter.github.io/) · [笔记](notes/camera.md#traj) |
| 4 | **[Voyager: Long-Range and World-Consistent Video Diffusion for Explorable 3D Scene Generation](https://arxiv.org/abs/2506.04225)**<br>世界缓存与联合 RGB-D 生成 | [ACM TOG 2025](https://doi.org/10.1145/3763330) | [PDF](https://arxiv.org/pdf/2506.04225) · [Code](https://github.com/Tencent-Hunyuan/HunyuanWorld-Voyager) · [笔记](notes/camera.md#voy) |
| 5 | **[Vista4D: Video Reshooting with 4D Point Clouds](https://arxiv.org/abs/2604.21915)**<br>跨帧静态点与动态前景 | [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Lin_Vista4D_Video_Reshooting_with_4D_Point_Clouds_CVPR_2026_paper.html) | [PDF](https://arxiv.org/pdf/2604.21915) · [Code](https://github.com/Eyeline-Labs/Vista4D) · [项目](https://eyeline-labs.github.io/Vista4D/) · [笔记](notes/camera.md#vista) |

<a name="motion"></a>

## 物体与部件运动

> 控制对象或局部的移动、旋转与遮挡。

| # | 论文 / 代理信号 | 发表出处 | 资料 |
|---:|---|---|---|
| 1 | **[3DTrajMaster: Mastering 3D Trajectory for Multi-Entity Motion in Video Generation](https://arxiv.org/abs/2412.07759)**<br>语义绑定的六自由度轨迹 | [ICLR 2025](https://proceedings.iclr.cc/paper_files/paper/2025/hash/1367d856028f65a9555b0274db09e608-Abstract-Conference.html) | [PDF](https://arxiv.org/pdf/2412.07759) · [Code](https://github.com/KlingAIResearch/3DTrajMaster) · [项目](https://fuxiao0719.github.io/projects/3dtrajmaster/) · [笔记](notes/motion.md#tr3) |
| 2 | **[Perception-as-Control: Fine-grained Controllable Image Animation with 3D-aware Motion Representation](https://arxiv.org/abs/2501.05020)**<br>部件球体与相机参考外壳 | [ICCV 2025](https://openaccess.thecvf.com/content/ICCV2025/html/Chen_Perception-as-Control_Fine-grained_Controllable_Image_Animation_with_3D-aware_Motion_Representation_ICCV_2025_paper.html) | [PDF](https://arxiv.org/pdf/2501.05020) · [Code](https://github.com/chen-yingjie/Perception-as-Control) · [项目](https://chen-yingjie.github.io/projects/Perception-as-Control/) · [笔记](notes/motion.md#pa) |
| 3 | **[Diffusion as Shader: 3D-aware Video Diffusion for Versatile Video Generation Control](https://arxiv.org/abs/2501.03847)**<br>固定颜色的表面轨迹 | [SIGGRAPH 2025](https://doi.org/10.1145/3721238.3730607) | [PDF](https://arxiv.org/pdf/2501.03847) · [Code](https://github.com/IGL-HKUST/DiffusionAsShader) · [项目](https://igl-hkust.github.io/das/) · [笔记](notes/motion.md#das) |
| 4 | **[ObjCtrl-2.5D: Training-free Object Control with Camera Poses](https://arxiv.org/abs/2412.07721)**<br>带深度的单物体轨迹 | [IJCV 2026](https://doi.org/10.1007/s11263-026-02810-6) | [PDF](https://arxiv.org/pdf/2412.07721) · [Code](https://github.com/wzhouxiff/ObjCtrl-2.5D) · [项目](https://wzhouxiff.github.io/projects/ObjCtrl-2.5D/) · [笔记](notes/motion.md#obj) |
| 5 | **[VerseCrafter: Dynamic Realistic Video World Model with 4D Geometric Control](https://arxiv.org/abs/2601.05138)**<br>背景点云与逐物体高斯 | [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_VerseCrafter_Dynamic_Realistic_Video_World_Model_with_4D_Geometric_Control_CVPR_2026_paper.html) | [PDF](https://arxiv.org/pdf/2601.05138) · [Code](https://github.com/TencentARC/VerseCrafter) · [项目](https://sixiaozheng.github.io/VerseCrafter_page/) · [笔记](notes/motion.md#verse) |

<a name="layout"></a>

## 场景布局与多镜头调度

> 用三维占位规定构图和朝向，并保持跨镜主体一致。

| # | 论文 / 代理信号 | 发表出处 | 资料 |
|---:|---|---|---|
| 1 | **[CineMaster: A 3D-Aware and Controllable Framework for Cinematic Text-to-Video Generation](https://arxiv.org/abs/2502.08639)**<br>有类别的三维框与机位 | [SIGGRAPH 2025](https://doi.org/10.1145/3721238.3730755) | [PDF](https://arxiv.org/pdf/2502.08639) · [项目](https://cinemaster-dev.github.io/) · [笔记](notes/layout.md#cine) |
| 2 | **[Mise-en-Video: Fine-Grained 3D Control for Multi-Shot Video Generation](https://arxiv.org/abs/2610.26801)**<br>跨镜头有向框 | [SIGGRAPH Asia 2026](https://doi.org/10.1145/3829340.3842208) | [PDF](https://arxiv.org/pdf/2610.26801) · [Code](https://github.com/KlingAIResearch/Mise-en-Video) · [笔记](notes/layout.md#mise) |

<a name="editing"></a>

## 表面编辑与物体外观

> 在规范表面上编辑，或将参考外观对应到新视角。

| # | 论文 / 代理信号 | 发表出处 | 资料 |
|---:|---|---|---|
| 1 | **[Shape-for-Motion: Precise and Consistent Video Editing with 3D Proxy](https://arxiv.org/abs/2506.22432)**<br>可变形高斯与可编辑网格 | [SIGGRAPH Asia 2025](https://doi.org/10.1145/3757377.3763816) | [PDF](https://arxiv.org/pdf/2506.22432) · [Code](https://github.com/yuhaoliu7456/Shape-for-Motion) · [项目](https://shapeformotion.github.io/) · [笔记](notes/editing.md#shape) |
| 2 | **[GO-Renderer: Generative Object Rendering with 3D-aware Controllable Video Diffusion Models](https://arxiv.org/abs/2603.23246)**<br>物体坐标图与多视角参考 | [ECCV 2026](https://doi.org/10.1007/978-3-032-37450-9_33) | [PDF](https://arxiv.org/pdf/2603.23246) · [Code](https://github.com/IGL-HKUST/GO-Renderer) · [项目](https://igl-hkust.github.io/GO-Renderer/) · [笔记](notes/editing.md#go) |

<a name="human"></a>

## 人体与手物交互

> 用人体或手部参数模型控制关节和接触遮挡。

| # | 论文 / 代理信号 | 发表出处 | 资料 |
|---:|---|---|---|
| 1 | **[Champ: Controllable and Consistent Human Image Animation with 3D Parametric Guidance](https://arxiv.org/abs/2403.14781)**<br>SMPL 人体表面与姿态 | [ECCV 2024](https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/7192_ECCV_2024_paper.php) | [PDF](https://arxiv.org/pdf/2403.14781) · [Code](https://github.com/fudan-generative-vision/champ) · [项目](https://fudan-generative-vision.github.io/champ/) · [笔记](notes/human.md#ch) |
| 2 | **[ManiVideo: Generating Hand-Object Manipulation Video with Dexterous and Generalizable Grasping](https://arxiv.org/abs/2412.16212)**<br>MANO 双手与分层遮挡 | [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/papers/Pang_ManiVideo_Generating_Hand-Object_Manipulation_Video_with_Dexterous_and_Generalizable_Grasping_CVPR_2025_paper.pdf) | [PDF](https://arxiv.org/pdf/2412.16212) · [笔记](notes/human.md#mani) |

<a name="physics"></a>

## 物理驱动生成

> 在成像前指定材料、外力或流体状态。

| # | 论文 / 代理信号 | 发表出处 | 资料 |
|---:|---|---|---|
| 1 | **[PhysMotion: Physics-Grounded Dynamics From a Single Image](https://arxiv.org/abs/2411.17189)**<br>物质点法驱动的 3D 高斯 | [3DV 2026](https://doi.org/10.1109/3DV69130.2026.00082) | [PDF](https://arxiv.org/pdf/2411.17189) · [项目](https://supertan0204.github.io/physmotion_website/) · [笔记](notes/physics.md#phys) |
| 2 | **[PhysCtrl: Generative Physics for Controllable and Physics-Grounded Video Generation](https://arxiv.org/abs/2509.20358)**<br>施力与物性条件下的三维点轨迹 | [NeurIPS 2025](https://papers.nips.cc/paper_files/paper/2025/hash/f53fd88a4340063ecd258c0ae9948b40-Abstract-Conference.html) | [PDF](https://arxiv.org/pdf/2509.20358) · [Code](https://github.com/cwchenwang/physctrl) · [项目](https://cwchenwang.github.io/physctrl/) · [笔记](notes/physics.md#physctrl) |
| 3 | **[Fluid Composer: Fluid Detail Composition and Rendering Using Video Diffusion Models](https://doi.org/10.1111/cgf.70300)**<br>粗流体仿真与分材料掩码 | [Computer Graphics Forum 2025](https://doi.org/10.1111/cgf.70300) | [PDF](https://cdwj.github.io/projects/fluid-composer/static/pdfs/composer.pdf) · [项目](https://cdwj.github.io/projects/fluid-composer/index.html) · [笔记](notes/physics.md#fluid) |

<a name="light"></a>

## 光照与材质

> 从可渲染或可估计的几何、材质通道出发修改照明。

| # | 论文 / 代理信号 | 发表出处 | 资料 |
|---:|---|---|---|
| 1 | **[DiffusionRenderer: Neural Inverse and Forward Rendering with Video Diffusion Models](https://arxiv.org/abs/2501.18590)**<br>几何和材质缓冲与环境光 | [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/papers/Liang_Diffusion_Renderer_Neural_Inverse_and_Forward_Rendering_with_Video_Diffusion_CVPR_2025_paper.pdf) | [PDF](https://arxiv.org/pdf/2501.18590) · [Code](https://github.com/nv-tlabs/diffusion-renderer) · [项目](https://research.nvidia.com/labs/toronto-ai/DiffusionRenderer/) · [笔记](notes/light.md#render) |

<a name="driving"></a>

## 驾驶仿真

> 从同一套地图、交通参与者和自车位姿生成多视角视频。

| # | 论文 / 代理信号 | 发表出处 | 资料 |
|---:|---|---|---|
| 1 | **[MagicDrive-V2: High-Resolution Long Video Generation for Autonomous Driving with Adaptive Control](https://arxiv.org/abs/2411.13807)**<br>道路地图、三维框与自车轨迹 | [ICCV 2025](https://openaccess.thecvf.com/content/ICCV2025/html/Gao_MagicDrive-V2_High-Resolution_Long_Video_Generation_for_Autonomous_Driving_with_Adaptive_ICCV_2025_paper.html) | [PDF](https://arxiv.org/pdf/2411.13807) · [Code](https://github.com/flymin/MagicDrive-V2) · [项目](https://gaoruiyuan.com/magicdrive-v2/) · [笔记](notes/driving.md#dr) |

## 相关论文仓库

[Feed-forward 3D/4D Reconstruction](https://github.com/2hiTee/awesome-feedforward-3D-4D-Reconstruction) · [3D Generation](https://github.com/2hiTee/awesome-3D-Generation) · [3D/4D Editing](https://github.com/2hiTee/awesome-3D-4D-Editing)

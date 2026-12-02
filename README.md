# Awesome 3D Proxy for Video Generation

[English](README.md) · [简体中文](README.zh-CN.md) · [BibTeX](references.bib)

A curated list of **24 peer-reviewed papers across 9 topics** on video generation controlled by point clouds, meshes, 3D tracks, body models, and simulation.

**Selection.** Each entry links to a conference or journal record and identifies the geometric signal that constrains the video. The notes point to an experiment, ablation, or demonstrated limitation. Journal years follow first online publication.

[Start with three render passes](notes/reading-guide.md) · Technical notes are in Chinese.

## Contents

- [Generative Rendering](#rendering) (3)
- [Camera Control & World Memory](#camera) (5)
- [Object & Part Motion](#motion) (5)
- [Scene Layout & Shot Direction](#layout) (2)
- [Surface Editing & Object Appearance](#editing) (2)
- [Human & Hand–Object Animation](#human) (2)
- [Physics-Guided Generation](#physics) (3)
- [Lighting & Materials](#light) (1)
- [Driving Simulation](#driving) (1)

<a name="rendering"></a>

## Generative Rendering

> Turn animated meshes or coarse CG into finished footage.

| # | Paper / proxy signal | Venue | Resources |
|---:|---|---|---|
| 1 | **[Generative Rendering: Controllable 4D-Guided Video Generation with 2D Diffusion Models](https://arxiv.org/abs/2312.01409)**<br>Animated mesh, depth and UV | [CVPR 2024](https://openaccess.thecvf.com/content/CVPR2024/html/Cai_Generative_Rendering_Controllable_4D-Guided_Video_Generation_with_2D_Diffusion_Models_CVPR_2024_paper.html) | [PDF](https://arxiv.org/pdf/2312.01409) · [Project](https://primecai.github.io/generative_rendering/) · [Notes](notes/rendering.md#gr) |
| 2 | **[I2V3D: Controllable image-to-video generation with 3D guidance](https://arxiv.org/abs/2503.09733)**<br>Editable scene meshes and keyframes | [ICCV 2025](https://openaccess.thecvf.com/content/ICCV2025/html/Zhang_I2V3D_Controllable_Image-to-video_Generation_with_3D_Guidance_ICCV_2025_paper.html) | [PDF](https://arxiv.org/pdf/2503.09733) · [Code](https://github.com/bestzzhang/I2V3D_code) · [Project](https://bestzzhang.github.io/I2V3D/) · [Notes](notes/rendering.md#i2) |
| 3 | **[VideoFrom3D: 3D Scene Video Generation via Complementary Image and Video Diffusion Models](https://arxiv.org/abs/2509.17985)**<br>Coarse geometry, edges and optical flow | [SIGGRAPH Asia 2025](https://doi.org/10.1145/3757377.3763871) | [PDF](https://arxiv.org/pdf/2509.17985) · [Code](https://github.com/KIMGEONUNG/VideoFrom3D) · [Project](https://kimgeonung.github.io/VideoFrom3D/) · [Notes](notes/rendering.md#v3) |

<a name="camera"></a>

## Camera Control & World Memory

> Render a scene along a new camera path and preserve what previous views revealed.

| # | Paper / proxy signal | Venue | Resources |
|---:|---|---|---|
| 1 | **[ViewCrafter: Taming Video Diffusion Models for High-fidelity Novel View Synthesis](https://arxiv.org/abs/2409.02048)**<br>Point-cloud rendering from sparse views | [IEEE TPAMI 2025](https://doi.org/10.1109/TPAMI.2025.3613256) | [PDF](https://arxiv.org/pdf/2409.02048) · [Code](https://github.com/Drexubery/ViewCrafter) · [Project](https://drexubery.github.io/ViewCrafter/) · [Notes](notes/camera.md#view) |
| 2 | **[GEN3C: 3D-Informed World-Consistent Video Generation with Precise Camera Control](https://arxiv.org/abs/2503.03751)**<br>Multi-view 3D cache and visibility masks | [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/papers/Ren_GEN3C_3D-Informed_World-Consistent_Video_Generation_with_Precise_Camera_Control_CVPR_2025_paper.pdf) | [PDF](https://arxiv.org/pdf/2503.03751) · [Code](https://github.com/nv-tlabs/GEN3C) · [Project](https://research.nvidia.com/labs/toronto-ai/GEN3C/) · [Notes](notes/camera.md#gen) |
| 3 | **[TrajectoryCrafter: Redirecting Camera Trajectory for Monocular Videos via Diffusion Models](https://arxiv.org/abs/2503.05638)**<br>Per-frame point clouds for video reshooting | [ICCV 2025](https://openaccess.thecvf.com/content/ICCV2025/html/Yu_TrajectoryCrafter_Redirecting_Camera_Trajectory_for_Monocular_Videos_via_Diffusion_Models_ICCV_2025_paper.html) | [PDF](https://arxiv.org/pdf/2503.05638) · [Code](https://github.com/TrajectoryCrafter/TrajectoryCrafter) · [Project](https://trajectorycrafter.github.io/) · [Notes](notes/camera.md#traj) |
| 4 | **[Voyager: Long-Range and World-Consistent Video Diffusion for Explorable 3D Scene Generation](https://arxiv.org/abs/2506.04225)**<br>A persistent world cache with RGB-D generation | [ACM TOG 2025](https://doi.org/10.1145/3763330) | [PDF](https://arxiv.org/pdf/2506.04225) · [Code](https://github.com/Tencent-Hunyuan/HunyuanWorld-Voyager) · [Notes](notes/camera.md#voy) |
| 5 | **[Vista4D: Video Reshooting with 4D Point Clouds](https://arxiv.org/abs/2604.21915)**<br>Persistent static points and moving foreground | [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Lin_Vista4D_Video_Reshooting_with_4D_Point_Clouds_CVPR_2026_paper.html) | [PDF](https://arxiv.org/pdf/2604.21915) · [Code](https://github.com/Eyeline-Labs/Vista4D) · [Project](https://eyeline-labs.github.io/Vista4D/) · [Notes](notes/camera.md#vista) |

<a name="motion"></a>

## Object & Part Motion

> Specify where objects or parts move, rotate, and occlude one another.

| # | Paper / proxy signal | Venue | Resources |
|---:|---|---|---|
| 1 | **[3DTrajMaster: Mastering 3D Trajectory for Multi-Entity Motion in Video Generation](https://arxiv.org/abs/2412.07759)**<br>Text-linked 6-DoF object trajectories | [ICLR 2025](https://proceedings.iclr.cc/paper_files/paper/2025/hash/1367d856028f65a9555b0274db09e608-Abstract-Conference.html) | [PDF](https://arxiv.org/pdf/2412.07759) · [Code](https://github.com/KlingAIResearch/3DTrajMaster) · [Project](https://fuxiao0719.github.io/projects/3dtrajmaster/) · [Notes](notes/motion.md#tr3) |
| 2 | **[Perception-as-Control: Fine-grained Controllable Image Animation with 3D-aware Motion Representation](https://arxiv.org/abs/2501.05020)**<br>3D part markers and a camera envelope | [ICCV 2025](https://openaccess.thecvf.com/content/ICCV2025/html/Chen_Perception-as-Control_Fine-grained_Controllable_Image_Animation_with_3D-aware_Motion_Representation_ICCV_2025_paper.html) | [PDF](https://arxiv.org/pdf/2501.05020) · [Code](https://github.com/chen-yingjie/Perception-as-Control) · [Project](https://chen-yingjie.github.io/projects/Perception-as-Control/) · [Notes](notes/motion.md#pa) |
| 3 | **[Diffusion as Shader: 3D-aware Video Diffusion for Versatile Video Generation Control](https://arxiv.org/abs/2501.03847)**<br>Color-coded surface tracks | [SIGGRAPH 2025](https://doi.org/10.1145/3721238.3730607) | [PDF](https://arxiv.org/pdf/2501.03847) · [Code](https://github.com/IGL-HKUST/DiffusionAsShader) · [Project](https://igl-hkust.github.io/das/) · [Notes](notes/motion.md#das) |
| 4 | **[ObjCtrl-2.5D: Training-free Object Control with Camera Poses](https://arxiv.org/abs/2412.07721)**<br>Depth-augmented object tracks | [IJCV 2026](https://doi.org/10.1007/s11263-026-02810-6) | [PDF](https://arxiv.org/pdf/2412.07721) · [Code](https://github.com/wzhouxiff/ObjCtrl-2.5D) · [Project](https://wzhouxiff.github.io/projects/ObjCtrl-2.5D/) · [Notes](notes/motion.md#obj) |
| 5 | **[VerseCrafter: Dynamic Realistic Video World Model with 4D Geometric Control](https://arxiv.org/abs/2601.05138)**<br>Background points and one Gaussian per object | [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_VerseCrafter_Dynamic_Realistic_Video_World_Model_with_4D_Geometric_Control_CVPR_2026_paper.html) | [PDF](https://arxiv.org/pdf/2601.05138) · [Code](https://github.com/TencentARC/VerseCrafter) · [Project](https://sixiaozheng.github.io/VerseCrafter_page/) · [Notes](notes/motion.md#verse) |

<a name="layout"></a>

## Scene Layout & Shot Direction

> Block subjects in 3D and retain their placement across shots.

| # | Paper / proxy signal | Venue | Resources |
|---:|---|---|---|
| 1 | **[CineMaster: A 3D-Aware and Controllable Framework for Cinematic Text-to-Video Generation](https://arxiv.org/abs/2502.08639)**<br>Labeled 3D boxes and camera paths | [SIGGRAPH 2025](https://doi.org/10.1145/3721238.3730755) | [PDF](https://arxiv.org/pdf/2502.08639) · [Project](https://cinemaster-dev.github.io/) · [Notes](notes/layout.md#cine) |
| 2 | **[Mise-en-Video: Fine-Grained 3D Control for Multi-Shot Video Generation](https://arxiv.org/abs/2610.26801)**<br>Oriented boxes across multiple shots | [SIGGRAPH Asia 2026](https://doi.org/10.1145/3829340.3842208) | [PDF](https://arxiv.org/pdf/2610.26801) · [Code](https://github.com/KlingAIResearch/Mise-en-Video) · [Notes](notes/layout.md#mise) |

<a name="editing"></a>

## Surface Editing & Object Appearance

> Edit a canonical surface or transfer appearance between reference and target views.

| # | Paper / proxy signal | Venue | Resources |
|---:|---|---|---|
| 1 | **[Shape-for-Motion: Precise and Consistent Video Editing with 3D Proxy](https://arxiv.org/abs/2506.22432)**<br>Deformable Gaussians and an editable mesh | [SIGGRAPH Asia 2025](https://doi.org/10.1145/3757377.3763816) | [PDF](https://arxiv.org/pdf/2506.22432) · [Code](https://github.com/yuhaoliu7456/Shape-for-Motion) · [Project](https://shapeformotion.github.io/) · [Notes](notes/editing.md#shape) |
| 2 | **[GO-Renderer: Generative Object Rendering with 3D-aware Controllable Video Diffusion Models](https://arxiv.org/abs/2603.23246)**<br>Object-space coordinates and multi-view photos | [ECCV 2026](https://doi.org/10.1007/978-3-032-37450-9_33) | [PDF](https://arxiv.org/pdf/2603.23246) · [Code](https://github.com/IGL-HKUST/GO-Renderer) · [Project](https://igl-hkust.github.io/GO-Renderer/) · [Notes](notes/editing.md#go) |

<a name="human"></a>

## Human & Hand–Object Animation

> Use a body or hand model to constrain articulation and occlusion.

| # | Paper / proxy signal | Venue | Resources |
|---:|---|---|---|
| 1 | **[Champ: Controllable and Consistent Human Image Animation with 3D Parametric Guidance](https://arxiv.org/abs/2403.14781)**<br>SMPL body surfaces and pose guidance | [ECCV 2024](https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/7192_ECCV_2024_paper.php) | [PDF](https://arxiv.org/pdf/2403.14781) · [Code](https://github.com/fudan-generative-vision/champ) · [Project](https://fudan-generative-vision.github.io/champ/) · [Notes](notes/human.md#ch) |
| 2 | **[ManiVideo: Generating Hand-Object Manipulation Video with Dexterous and Generalizable Grasping](https://arxiv.org/abs/2412.16212)**<br>MANO hands and layered object occlusion | [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/papers/Pang_ManiVideo_Generating_Hand-Object_Manipulation_Video_with_Dexterous_and_Generalizable_Grasping_CVPR_2025_paper.pdf) | [PDF](https://arxiv.org/pdf/2412.16212) · [Notes](notes/human.md#mani) |

<a name="physics"></a>

## Physics-Guided Generation

> Supply material, force, or simulation state before synthesizing appearance.

| # | Paper / proxy signal | Venue | Resources |
|---:|---|---|---|
| 1 | **[PhysMotion: Physics-Grounded Dynamics From a Single Image](https://arxiv.org/abs/2411.17189)**<br>MPM-driven 3D Gaussians | [3DV 2026](https://doi.org/10.1109/3DV69130.2026.00082) | [PDF](https://arxiv.org/pdf/2411.17189) · [Project](https://supertan0204.github.io/physmotion_website/) · [Notes](notes/physics.md#phys) |
| 2 | **[PhysCtrl: Generative Physics for Controllable and Physics-Grounded Video Generation](https://arxiv.org/abs/2509.20358)**<br>Force-conditioned 3D point trajectories | [NeurIPS 2025](https://papers.nips.cc/paper_files/paper/2025/hash/f53fd88a4340063ecd258c0ae9948b40-Abstract-Conference.html) | [PDF](https://arxiv.org/pdf/2509.20358) · [Code](https://github.com/cwchenwang/physctrl) · [Project](https://cwchenwang.github.io/physctrl/) · [Notes](notes/physics.md#physctrl) |
| 3 | **[Fluid Composer: Fluid Detail Composition and Rendering Using Video Diffusion Models](https://doi.org/10.1111/cgf.70300)**<br>Coarse fluid simulation and material masks | [Computer Graphics Forum 2025](https://doi.org/10.1111/cgf.70300) | [PDF](https://cdwj.github.io/projects/fluid-composer/static/pdfs/composer.pdf) · [Project](https://cdwj.github.io/projects/fluid-composer/index.html) · [Notes](notes/physics.md#fluid) |

<a name="light"></a>

## Lighting & Materials

> Use rendered or estimated geometry and material buffers to change illumination.

| # | Paper / proxy signal | Venue | Resources |
|---:|---|---|---|
| 1 | **[DiffusionRenderer: Neural Inverse and Forward Rendering with Video Diffusion Models](https://arxiv.org/abs/2501.18590)**<br>G-buffers and environment lighting | [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/papers/Liang_Diffusion_Renderer_Neural_Inverse_and_Forward_Rendering_with_Video_Diffusion_CVPR_2025_paper.pdf) | [PDF](https://arxiv.org/pdf/2501.18590) · [Code](https://github.com/nv-tlabs/diffusion-renderer) · [Project](https://research.nvidia.com/labs/toronto-ai/DiffusionRenderer/) · [Notes](notes/light.md#render) |

<a name="driving"></a>

## Driving Simulation

> Generate synchronized street views from a shared structured scene.

| # | Paper / proxy signal | Venue | Resources |
|---:|---|---|---|
| 1 | **[MagicDrive-V2: High-Resolution Long Video Generation for Autonomous Driving with Adaptive Control](https://arxiv.org/abs/2411.13807)**<br>HD maps, tracked 3D boxes and ego poses | [ICCV 2025](https://openaccess.thecvf.com/content/ICCV2025/html/Gao_MagicDrive-V2_High-Resolution_Long_Video_Generation_for_Autonomous_Driving_with_Adaptive_ICCV_2025_paper.html) | [PDF](https://arxiv.org/pdf/2411.13807) · [Code](https://github.com/flymin/MagicDrive-V2) · [Project](https://gaoruiyuan.com/magicdrive-v2/) · [Notes](notes/driving.md#dr) |

## Related Collections

[Feed-forward 3D/4D Reconstruction](https://github.com/2hiTee/awesome-feedforward-3D-4D-Reconstruction) · [3D Generation](https://github.com/2hiTee/awesome-3D-Generation) · [3D/4D Editing](https://github.com/2hiTee/awesome-3D-4D-Editing)

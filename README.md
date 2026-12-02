# Awesome 3D Proxy for Video Generation

[Interactive atlas](https://raconiy.github.io/awesome-3d-proxy-video-generation/) · **English** · [简体中文](README.zh-CN.md) · [BibTeX](references.bib)

Place two block characters on a street corner and move one behind the other. Their 3D positions determine when occlusion happens. A video model supplies clothing, texture and lighting. This collection traces the steps between those two representations.

**Scope.** A method must identify an explicit 3D stand-in, demonstrate an operation on that scene or object, and convey the result to a video generator. Each entry points to evidence for that connection.

**29 peer-reviewed methods · 12 method preprints · 4 datasets and benchmarks.**

[Four-paper reading path](guide/reading-path.md) · [Rotate an arm and inspect its depth and normals](https://raconiy.github.io/awesome-3d-proxy-video-generation/)

## Start with these four

- [Coarse-to-Real](papers/ctr.md)　How does a low-detail crowd render become finished footage?
- [Shape-for-Motion](papers/shape.md)　How does an edit to one object surface propagate across a shot?
- [CoCode-World](papers/cocode.md)　How do two players share geometry and character appearance?
- [ProxyGenBench](papers/pgb.md)　How can we measure following the motion and repairing a rough proxy separately?

## Contents

- [Executable worlds & shared proxies](#world) (8)
- [Rough animation & generative rendering](#render) (7)
- [3D blocking & shot design](#layout) (6)
- [Object meshes & point-cloud editing](#motion) (10)
- [Physics & simulated proxies](#simulation) (6)
- [Articulated actors & manipulation](#actors) (4)
- [Paired proxies & video datasets](#dataset) (1)
- [Proxy-adherence benchmarks](#benchmark) (3)

<a name="world"></a>

## Executable worlds & shared proxies

| Paper and publication | 3D proxy | Operation → generator input |
|---|---|---|
| **[Code World Model](https://arxiv.org/abs/2608.25927)**<br>arXiv · preprint · [Notes](papers/cwm.md) | Programmed 3D primitives with persistent entity state | Set entity pose, scale and events in an executable world → Rasterize proxy frames to condition MiniMax-H3. |
| **[CoCode-World](https://arxiv.org/abs/2611.15602)**<br>arXiv · preprint · [Notes](papers/cocode.md) | Shared 3D map and player states | Render the same moving actors from two player cameras → Jointly synthesize paired views from proxy clips and appearance references. |
| **[M2R](https://arxiv.org/abs/2611.32445)**<br>arXiv · preprint · [Notes](papers/m2r.md) | Mesh surfaces in object-local coordinates and agent boxes | Move an object or observer and revisit the same surface → Rasterize a proxy clip and retrieve generated features stored on its visible surfaces. |
| **[Mundo](https://arxiv.org/abs/2611.37932)**<br>arXiv · preprint · [Notes](papers/mundo.md) | Executable scene of 3D boxes, planes and physical properties | Edit mass, friction, forces or initial velocity and run the scene again → Render simulated states to proxy video and use context views for appearance. |
| **[MemoRenderer](https://arxiv.org/abs/2611.37359)**<br>arXiv · preprint · [Notes](papers/memor.md) | Engine meshes with world- and object-space coordinates | Revisit static surfaces and track moving instances → Condition on normals and instance maps; retrieve patches through surface coordinates. |
| **[Code World Model 2.0](https://arxiv.org/abs/2611.22925)**<br>arXiv · preprint · [Notes](papers/cwm2.md) | 3D boxes, articulated geometry and shaded surfaces | Vary the geometry detail or camera path with a fixed appearance reference → Feed structural clips, appearance and text to the four-step causal or bidirectional renderer. |
| **[DemoFoundry](https://arxiv.org/abs/2611.34671)**<br>arXiv · preprint · [Notes](papers/demof.md) | Robot and object geometry in an executable simulator | Program a new manipulation and render its successful trajectory → Translate proxy video to RGB while retaining simulator actions as labels. |
| **[FastCWM](https://arxiv.org/abs/2612.01144)**<br>arXiv · preprint · [Notes](papers/fast.md) | Chunk-editable state over explicit 3D proxies | Branch a running simulation by changing its next transition → A four-step renderer synthesizes the matching 17-frame chunk. |

<a name="render"></a>

## Rough animation & generative rendering

| Paper and publication | 3D proxy | Operation → generator input |
|---|---|---|
| **[Coarse-to-Real](https://openreview.net/forum?id=fVp15tyVKH)**<br>NeurIPS 2026 · [Notes](papers/ctr.md) | Coarse 3D urban scenes and articulated crowd proxies | Set crowd trajectories, camera motion and urban layout in a 3D simulation → The rendered control video and text condition a generative neural renderer. |
| **[Generative Rendering](https://openaccess.thecvf.com/content/CVPR2024/html/Cai_Generative_Rendering_Controllable_4D-Guided_Video_Generation_with_2D_Diffusion_Models_CVPR_2024_paper.html)**<br>CVPR 2024 · [Notes](papers/gr.md) | Untextured, rigged scene meshes | Animate a rig or move the camera through the scene → Rendered depth, projected UV-space noise and mesh correspondences guide frame synthesis. |
| **[VideoFrom3D](https://doi.org/10.1145/3757377.3763871)**<br>SIGGRAPH Asia 2025 · [Notes](papers/v3.md) | User-authored coarse scene geometry or 3D assets | Build a scene and specify a camera path and style reference → Mesh-projected edges and flow guide anchor-view synthesis and video interpolation. |
| **[I2V3D](https://openaccess.thecvf.com/content/ICCV2025/html/Zhang_I2V3D_Controllable_Image-to-video_Generation_with_3D_Guidance_ICCV_2025_paper.html)**<br>ICCV 2025 · [Notes](papers/i2.md) | Reconstructed meshes rigged or keyframed in a 3D engine | Rotate an object, animate a skeleton, or pan, orbit and zoom the camera → Coarse renders guide keyframe diffusion, then bidirectional geometry-guided interpolation. |
| **[GO-Renderer](https://doi.org/10.1007/978-3-032-37450-9_33)**<br>ECCV 2026 · [Notes](papers/go.md) | An object proxy reconstructed as a coarse mesh or point cloud | Place the referenced object into an existing video under chosen poses → Rasterized object-local coordinate maps connect reference and target views during diffusion. |
| **[LiVER](https://openaccess.thecvf.com/content/CVPR2026/html/Cai_Lighting-grounded_Video_Generation_with_Renderer-based_Agent_Reasoning_CVPR_2026_paper.html)**<br>CVPR 2026 · [Notes](papers/lit.md) | An editable scene with objects, cameras and an HDR environment | Change scene layout, camera or illumination and rerender → Encode diffuse, glossy GGX and rough GGX passes for a Wan video adapter. |
| **[SolarRenderer](https://arxiv.org/abs/2610.28630)**<br>arXiv · preprint · [Notes](papers/solar.md) | Time-aligned body meshes or scene blockouts | Animate the coarse character and keep its timing while changing appearance → Pass rendered geometry through a frame-aligned reference pathway with a control LoRA. |

<a name="layout"></a>

## 3D blocking & shot design

| Paper and publication | 3D proxy | Operation → generator input |
|---|---|---|
| **[PrevizWhiz](https://doi.org/10.1145/3772318.3790534)**<br>CHI 2026 · [Notes](papers/previzwhiz.md) | Rough 3D sets, blocked characters and props, and a shot timeline | Stage actors, set their motion paths and timing, and optionally attach a filmed performance to a character → Render the blocking, combine pose or depth with a restyled frame, and condition the video generator. |
| **[CineMaster](https://doi.org/10.1145/3721238.3730755)**<br>SIGGRAPH 2025 · [Notes](papers/cine.md) | Oriented 3D object boxes and a virtual camera | Stage objects and choreograph their motion together with the camera → Rendered box depth, camera trajectory and class labels condition text-to-video generation. |
| **[Mise-en-Video](https://doi.org/10.1145/3829340.3842208)**<br>SIGGRAPH Asia 2026 · [Notes](papers/mise.md) | Per-shot, time-varying oriented 3D boxes | Stage subject positions, orientations and trajectories across shots → Project NOCS-colored boxes into orientation maps, encode them and inject them with a Control DiT. |
| **[LooseControlVideo](https://doi.org/10.1007/978-3-032-37624-4_5)**<br>ECCV 2026 · [Notes](papers/loosecontrolvideo.md) | Time-varying oriented 3D boxes and a camera | Stage and animate boxes and a camera to specify placement and occlusion order → Render orientation hue and depth intensity as DNOCS video for WAN-VACE. |
| **[CoaG](https://arxiv.org/abs/2609.24208)**<br>arXiv · preprint · [Notes](papers/coa.md) | Ground grid and one cylinder per actor | Block actors and move the camera over 81 frames → Render the cylinders and ground grid for a video Control LoRA. |
| **[LAMP](https://openaccess.thecvf.com/content/CVPR2026/html/Kizil_LAMP_Language-Assisted_Motion_Planning_for_Controllable_Video_Generation_CVPR_2026_paper.html)**<br>CVPR 2026 · [Notes](papers/lamp.md) | Programmed 3D object boxes, a relative camera, and a fixed world-space cube | Revise the object’s motion or the camera’s response through a motion program before generating footage → Project moving 3D boxes and the world-cube edges into a control sequence for the pretrained VACE generator. |

<a name="motion"></a>

## Object meshes & point-cloud editing

| Paper and publication | 3D proxy | Operation → generator input |
|---|---|---|
| **[Shape-for-Motion](https://doi.org/10.1145/3757377.3763816)**<br>SIGGRAPH Asia 2025 · [Notes](papers/shape.md) | A temporally registered object mesh | Edit one canonical mesh, change a pose or attach a tree to a car, then propagate the edit → Separate geometry and texture renders condition video diffusion. |
| **[4Director](https://arxiv.org/abs/2610.02160)**<br>arXiv · preprint · [Notes](papers/four.md) | Canonical per-object meshes | Prescribe a rigid transform per object per frame → Feed rasterized depth video through a motion adapter. |
| **[Sketch3DVE](https://doi.org/10.1145/3721238.3730623)**<br>SIGGRAPH 2025 · [Notes](papers/sketch3dve.md) | A locally editable scene point cloud and a 3D mesh for mask propagation | Sketch a structural edit on frame one and replace the corresponding geometry in the scene cloud → Render the edited cloud and region masks along the source path and condition CogVideoX on both renders and the input video. |
| **[VideoCraft](https://doi.org/10.1145/3746059.3747606)**<br>UIST 2025 · [Notes](papers/videocraft.md) | Mixed-reality spatial layers made of 3D primitives or user-shaped meshes | Place a volume in a real scene, change its shape or state, and direct a local geometric or appearance change → Capture the augmented scene as footage and use the spatial layers to localize video-to-video generation. |
| **[VideoHandles](https://openaccess.thecvf.com/content/CVPR2025/html/Koo_VideoHandles_Editing_3D_Object_Compositions_in_Videos_Using_Video_Generative_CVPR_2025_paper.html)**<br>CVPR 2025 · [Notes](papers/videohandles.md) | A scene point cloud with an editable object subset | Transform an object once in shared scene space across the entire camera sequence → Warp diffusion features in 3D, reproject them into every frame and guide video sampling. |
| **[InsertAnywhere](https://doi.org/10.1007/978-3-032-37393-9_4)**<br>ECCV 2026 · [Notes](papers/insertanywhere.md) | A standalone rigid object point cloud and a reconstructed dynamic scene | Translate, rotate and scale the reference object in an anchor frame, then propagate it with scene motion → Reproject the placed cloud to an occlusion-aware mask sequence that conditions optics-aware video diffusion. |
| **[GIVE](https://sa2026.conference-schedule.org/presentation/?id=papers_2071&sess=sess151)**<br>SIGGRAPH Asia 2026 · [Notes](papers/give.md) | Pre- and post-edit oriented 3D object boxes | Translate, rotate, scale, remove or duplicate an object, or change its trajectory → Paired depth-box and orientation-box streams condition video-to-video diffusion. |
| **[VerseCrafter](https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_VerseCrafter_Dynamic_Realistic_Video_World_Model_with_4D_Geometric_Control_CVPR_2026_paper.html)**<br>CVPR 2026 · [Notes](papers/verse.md) | A static background point cloud and per-object 3D Gaussian trajectories | Edit object trajectories with a fixed camera, or move both objects and camera → Rendered background and trajectory maps condition a frozen Wan2.1 backbone through an adapter. |
| **[Diffusion as Shader](https://doi.org/10.1145/3721238.3730607)**<br>SIGGRAPH 2025 · [Notes](papers/das.md) | Persistent, coordinate-colored points on an animated mesh | Drive the surface with a mesh animation while specifying appearance in the first frame → Render color-consistent surface tracks into an image-to-video conditioning sequence. |
| **[StreetCrafter](https://openaccess.thecvf.com/content/CVPR2025/html/Yan_StreetCrafter_Street_View_Synthesis_with_Controllable_Video_Diffusion_Models_CVPR_2025_paper.html)**<br>CVPR 2025 · [Notes](papers/street.md) | Tracked object LiDAR point clouds and static street geometry | Translate, replace or remove traffic actors by changing the object boxes during point-cloud aggregation → Render the edited LiDAR cloud into each camera and condition video diffusion on the pixel-aligned result. |

<a name="simulation"></a>

## Physics & simulated proxies

| Paper and publication | 3D proxy | Operation → generator input |
|---|---|---|
| **[PhysChoreo](https://doi.org/10.1007/978-3-032-36984-0_9)**<br>ECCV 2026 · [Notes](papers/physchoreo.md) | Part-aware 3D material fields and simulated object particles | Alter material or applied force at selected times and run the simulation again → Projected particle motion becomes a control video for Wan2.2-Fun-5B-Control. |
| **[WonderPlay](https://openaccess.thecvf.com/content/ICCV2025/html/Li_WonderPlay_Dynamic_3D_Scene_Generation_from_a_Single_Image_and_ICCV_2025_paper.html)**<br>ICCV 2025 · [Notes](papers/wonderplay.md) | A material-aware 3D surfel scene and simulated object particles | Apply a force, gravity or wind to a reconstructed object or scene → Coarse RGB renderings and flow guide the appearance and noise of video diffusion. |
| **[PSIVG](https://openaccess.thecvf.com/content/CVPR2026/html/Foo_Physical_Simulator_In-the-Loop_Video_Generation_CVPR_2026_paper.html)**<br>CVPR 2026 · [Notes](papers/psivg.md) | Reconstructed foreground meshes placed in a physics simulator | Use simulation to replace the objects’ template trajectories and rotations → Foreground simulation flow and background flow condition generation, while surface correspondences guide texture refinement. |
| **[PhysCtrl](https://papers.nips.cc/paper_files/paper/2025/hash/f53fd88a4340063ecd258c0ae9948b40-Abstract-Conference.html)**<br>NeurIPS 2025 · [Notes](papers/physctrl.md) | Object points lifted from an image and their physical 3D trajectories | Vary force, application point or Young’s modulus to change the trajectory → Project the generated point trajectories into the input view to condition RGB video synthesis. |
| **[Fluid Composer](https://doi.org/10.1111/cgf.70300)**<br>Computer Graphics Forum 2025 · [Notes](papers/fluid.md) | Coarse fluid simulation with material regions and collision boundaries | Simulate fluid motion and combine materials to produce distinct effects → Rasterized diffuse shading, masks and depth condition video diffusion to add fine effects. |
| **[ProxyUp](https://arxiv.org/abs/2607.03732)**<br>arXiv · preprint · [Notes](papers/proxy.md) | Simulated coarse foreground geometry | Set dynamics in a simulator and vary the requested appearance → Invert proxy video, noise regions selectively and resample with stochastic flow relaxation. |

<a name="actors"></a>

## Articulated actors & manipulation

| Paper and publication | 3D proxy | Operation → generator input |
|---|---|---|
| **[Champ](https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/7192_ECCV_2024_paper.php)**<br>ECCV 2024 · [Notes](papers/ch.md) | Articulated SMPL body mesh with separate pose and shape | Retarget the driving poses to the reference person's body shape → Render depth, normals and semantic body-part maps; fuse them with skeletal guidance in a video diffusion model. |
| **[ManiVideo](https://openaccess.thecvf.com/content/CVPR2025/papers/Pang_ManiVideo_Generating_Hand-Object_Manipulation_Video_with_Dexterous_and_Generalizable_Grasping_CVPR_2025_paper.pdf)**<br>CVPR 2025 · [Notes](papers/mani.md) | Two articulated MANO meshes and a rigid object mesh with per-frame transforms | Supply hand and object motion sequences. The training augmentation also samples rotations and translations for object meshes → Render separate unoccluded normals and occlusion-confidence maps; inject the resulting layers into the diffusion U-Net. |
| **[HVG-3D](https://openaccess.thecvf.com/content/CVPR2026/html/Chen_HVG-3D_Bridging_Real_and_Simulation_Domains_for_3D-Conditional_Hand-Object_Interaction_CVPR_2026_paper.html)**<br>CVPR 2026 · [Notes](papers/hvg3d.md) | Animated hand and object meshes editable in Blender | Author new hand–object motions by editing the mesh sequence in Blender and use them to drive a real image → Convert meshes to point clouds or 3D tracks and encode them through a 3D ControlNet for video diffusion. |
| **[Real2Edit2Real](https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Real2Edit2Real_Generating_Robotic_Demonstrations_via_a_3D_Control_Interface_CVPR_2026_paper.html)**<br>CVPR 2026 · [Notes](papers/real.md) | Metric scene point clouds and retargetable robot manipulation trajectories | Change object placement or height and retarget the robot trajectory to the modified scene → Render temporal depth after editing and combine it with edge, action and ray maps to generate multi-view RGB demonstrations. |

<a name="dataset"></a>

## Paired proxies & video datasets

| Paper and publication | 3D proxy | Operation → generator input |
|---|---|---|
| **[ProxyVerse-15K](https://arxiv.org/abs/2611.36315)**<br>arXiv · preprint · [Notes](papers/data.md) | Frame-aligned typed primitives, posed templates and camera paths | Edit individual objects, motion or camera and rerender → Use paired rendered proxy and real video in either direction. |

<a name="benchmark"></a>

## Proxy-adherence benchmarks

| Paper and publication | 3D proxy | Operation → generator input |
|---|---|---|
| **[ProxyGenBench](https://arxiv.org/abs/2611.34457)**<br>arXiv · preprint · [Notes](papers/pgb.md) | Animated 3D blockouts with scene events | Vary proxy fidelity and multimodal conditions → Score preservation, completion and binding with case-specific checklists. |
| **[WorldDraft](https://arxiv.org/abs/2611.16217)**<br>arXiv · preprint · [Notes](papers/wdraft.md) | Executable 4D scenes with multiple draft granularities | Cross draft detail with appearance agreement at fixed motion → Render matched drafts and score world preservation and visual realization. |
| **[PROWBench](https://arxiv.org/abs/2610.02205)**<br>arXiv · preprint · [Notes](papers/prow.md) | Executable scenes with entity and event logs | Replay a fixed event timeline under different cameras or proxy types → Compare visible events against timestamped execution records. |

## Related collection

[Awesome Code World Models](https://github.com/kj-chen666/Awesome-Code-World-Models) covers the broader field of code-maintained world state and informed the executable-world section here.

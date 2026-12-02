# Awesome 3D Proxy for Video Generation

[交互主页](https://raconiy.github.io/awesome-3d-proxy-video-generation/) · [English](README.md) · **简体中文** · [BibTeX](references.bib)

导演把两个方块人放在街口，让一个从另一个身后走过。方块人的三维位置决定何时遮挡，视频模型负责把它们拍成两个穿着真实衣服的人。这份目录追踪中间的每一步。

**收录边界**　主表要求有具体的三维替身、作者展示过的场景操作，以及把变化传入视频生成器的接口。每篇都链接到对应实验。

**29 篇同行评审方法 · 12 篇方法预印本 · 4 篇数据与评测。**

[四篇入门导读](guide/reading-path.md)　·　[在主页转动机械臂，查看深度与法线](https://raconiy.github.io/awesome-3d-proxy-video-generation/)

## 从这四篇开始

- [Coarse-to-Real](papers/ctr.md)　同一批粗模演员怎样变成光照、材质丰富的动态人群？
- [Shape-for-Motion](papers/shape.md)　修改同一个对象表面，怎样把编辑带到视频的其他帧？
- [CoCode-World](papers/cocode.md)　两名玩家从不同位置观看，怎样保留同一个角色和遮挡？
- [ProxyGenBench](papers/pgb.md)　代理里的动作要保留，粗模的瑕疵要修掉，两者怎样分别测？

## 方向目录

- [可执行世界与共享代理](#world) (8)
- [粗模动画与生成式渲染](#render) (7)
- [三维分镜与场面调度](#layout) (6)
- [对象网格与点云编辑](#motion) (10)
- [物理仿真与动态代理](#simulation) (6)
- [关节模型与操作场景](#actors) (4)
- [代理与实拍配对数据](#dataset) (1)
- [专门评测代理遵循度](#benchmark) (3)

<a name="world"></a>

## 可执行世界与共享代理

| 论文与出处 | 三维代理 | 可改动什么 → 如何进入生成器 |
|---|---|---|
| **[Code World Model](https://arxiv.org/abs/2608.25927)**<br>arXiv · 预印本 · [技术笔记](papers/cwm.md) | 程序里有持久身份的三维基元和场景状态 | 改实体位置、尺度或运动，让程序按规则推进事件 → 从状态逐帧光栅化粗代理，与外观描述一起驱动微调的 MiniMax-H3。 |
| **[CoCode-World](https://arxiv.org/abs/2611.15602)**<br>arXiv · 预印本 · [技术笔记](papers/cocode.md) | 两名玩家共用的场景几何和角色状态 | 从两个不同玩家机位投影同一份场景与人物状态；改变人物参考外观时保留结构 → 并排组织两路代理、外观参考和对应视图，让同一个视频模型联合生成双视角，LoRA 学习代理与目标之间的对应。 |
| **[M2R](https://arxiv.org/abs/2611.32445)**<br>arXiv · 预印本 · [技术笔记](papers/m2r.md) | 能标识物体局部表面的三角网格及角色框 | 改变对象或观察者的位置，从新视角重新看到同一块表面 → 网格光栅化产生粗条件。把已生成的外观特征写入对象局部表面单元，再按可见性读回，条件化因果视频生成。 |
| **[Mundo](https://arxiv.org/abs/2611.37932)**<br>arXiv · 预印本 · [技术笔记](papers/mundo.md) | 带语义框、支撑平面和物性的可执行场景 | 改物体质量、摩擦、恢复系数、初速度或外力，在同一场景重新求解接触 → 物理引擎输出对象状态，渲染成代理序列；视频模型从上下文视图取外观，跟随新生成的运动。 |
| **[MemoRenderer](https://arxiv.org/abs/2611.37359)**<br>arXiv · 预印本 · [技术笔记](papers/memor.md) | 有实例身份的引擎场景、世界与规范坐标 | 让相机回访场景，或移动对象后再观察它；静态表面和移动物体使用不同的对应坐标 → 法线图与实例图约束画面。世界坐标图定位静态表面，实例的规范坐标图定位运动表面，从实例记忆库取回旧图块。 |
| **[Code World Model 2.0](https://arxiv.org/abs/2611.22925)**<br>arXiv · 预印本 · [技术笔记](papers/cwm2.md) | 有不同精细度的三维框、关节和着色几何 | 固定参考外观，切换粗框与更精细的运动几何，或指定不同镜头路径 → Invoker-Render 将结构视频、参考外观和语言送入同一条件接口，同时提供双向生成与四步因果渲染。 |
| **[DemoFoundry](https://arxiv.org/abs/2611.34671)**<br>arXiv · 预印本 · [技术笔记](papers/demof.md) | 机器人、操作物体与场景的仿真几何 | 为新任务编写交互程序，执行抓取或放置，取得同一条轨迹的状态、动作和渲染 → 仿真代理视频及场景参考图驱动生成式渲染器，动作标签来自执行程序；用任务检查筛出成功轨迹。 |
| **[FastCWM](https://arxiv.org/abs/2612.01144)**<br>arXiv · 预印本 · [技术笔记](papers/fast.md) | 可分块修改的三维代理与状态转移程序 | 在行进中的序列上改变后续动作，从当前状态分支，保留已渲染的前缀 → 每 17 帧产生一次程序补丁，用滑动缓存和四步渲染器合成对应视频块；训练时用渲染反馈筛选修复。 |

<a name="render"></a>

## 粗模动画与生成式渲染

| 论文与出处 | 三维代理 | 可改动什么 → 如何进入生成器 |
|---|---|---|
| **[Coarse-to-Real](https://openreview.net/forum?id=fVp15tyVKH)**<br>NeurIPS 2026 · [技术笔记](papers/ctr.md) | 粗三维城市环境和可动画的人群角色，包括简化为积木的人体 | 在三维模拟中改变人物轨迹、场景布局或镜头运动，然后渲染粗视频 → 把粗三维场景的 RGB 控制视频和文本送入生成式神经渲染器，合成带外观与细部运动的街景视频。 |
| **[Generative Rendering](https://openaccess.thecvf.com/content/CVPR2024/html/Cai_Generative_Rendering_Controllable_4D-Guided_Video_Generation_with_2D_Diffusion_Models_CVPR_2024_paper.html)**<br>CVPR 2024 · [技术笔记](papers/gr.md) | 创作者搭建的、可绑定骨骼的无纹理场景网格 | 给已有网格做骨骼动画，或为同一场景指定移动相机路径 → 把 UV 空间噪声投影到各帧，将网格真值对应注入图像扩散的自注意力，以渲染深度约束造型，生成连续 RGB 帧。 |
| **[VideoFrom3D](https://doi.org/10.1145/3757377.3763871)**<br>SIGGRAPH Asia 2025 · [技术笔记](papers/v3.md) | 设计者搭建的粗略场景几何或导入的三维资产 | 先搭建场景，再指定相机路径和风格参考图；图 1 的粗模型决定镜头中可见的结构 → 网格给出逐帧轮廓等几何边缘及视点间光流；图像扩散生成稀疏锚点视图，视频扩散沿路径插值。 |
| **[I2V3D](https://openaccess.thecvf.com/content/ICCV2025/html/Zhang_I2V3D_Controllable_Image-to-video_Generation_with_3D_Guidance_ICCV_2025_paper.html)**<br>ICCV 2025 · [技术笔记](papers/i2.md) | 从首图提取、可在三维引擎中绑定或设置关键帧的网格 | 让角色沿自定骨骼运动、旋转物体，同时设置相机平移、旋转或变焦 → 引擎先渲染粗动画，定制图像扩散将粗渲染转为关键帧，再用双向几何引导插帧。 |
| **[GO-Renderer](https://doi.org/10.1007/978-3-032-37450-9_33)**<br>ECCV 2026 · [技术笔记](papers/go.md) | 参考视图重建的粗对象网格或点云及其对象局部坐标 | 沿用户设定的物体位姿和相机路径，把同一参照物放入新环境或已有视频 → 从参考与目标位姿渲染对象局部坐标图，和参考图、可选环境条件一起输入视频扩散。 |
| **[LiVER](https://openaccess.thecvf.com/content/CVPR2026/html/Cai_Lighting-grounded_Video_Generation_with_Renderer-based_Agent_Reasoning_CVPR_2026_paper.html)**<br>CVPR 2026 · [技术笔记](papers/lit.md) | 带可编辑布局、机位、HDR 环境光的三维场景 | 改变环境光方向、对象位置或机位，并从同一场景重新渲染 → 把漫反射、光滑和粗糙 GGX 三个渲染通道编码后，经适配器送入 Wan2.2-5B。 |
| **[SolarRenderer](https://arxiv.org/abs/2610.28630)**<br>arXiv · 预印本 · [技术笔记](papers/solar.md) | 同机位渲染的灰模角色、场景白模或深度序列 | 在引擎中给角色设定逐帧姿态与位移，再用首帧或文字指定外观 → 把结构视频作为与目标帧时间对齐的参考输入，用控制 LoRA 驱动冻结的 MiniMax-H3，再用结构引导蒸馏做四步采样。 |

<a name="layout"></a>

## 三维分镜与场面调度

| 论文与出处 | 三维代理 | 可改动什么 → 如何进入生成器 |
|---|---|---|
| **[PrevizWhiz](https://doi.org/10.1145/3772318.3790534)**<br>CHI 2026 · [技术笔记](papers/previzwhiz.md) | 可搭建的粗三维布景、角色、道具与镜头时间线 | 在三维场地中安排角色站位和运动路径，调整光照、构图及动作发生的时间。可将真实表演片段附加到角色区域，为同一套走位增添细节 → 渲染粗场景的布局与动作，再按选用的工作流将深度、骨架等引导与风格化首帧组合，交给 Wan、Wan Fun Control 或 VACE 生成预演片段。三维布局和参考表演分别控制站位与局部动作。 |
| **[CineMaster](https://doi.org/10.1145/3721238.3730755)**<br>SIGGRAPH 2025 · [技术笔记](papers/cine.md) | 三维编辑器中代表各主体的包围盒与虚拟相机 | 摆放不同主体，在三维场景中设计对象移动和相机轨迹，再检查构图 → 渲染包围盒深度序列，连同相机轨迹、对象类别和文本，作为文生视频模型条件。 |
| **[Mise-en-Video](https://doi.org/10.1145/3829340.3842208)**<br>SIGGRAPH Asia 2026 · [技术笔记](papers/mise.md) | 按镜头设置的主体三维有向包围盒，每帧都有位置、尺度与朝向 | 给多镜头故事中的主体排位置、朝向和轨迹，分别设定各镜头的构图 → 给盒面赋上规范坐标颜色后投影成方向图，VAE 编码该序列，由 Control DiT 将布局特征送入生成器。 |
| **[LooseControlVideo](https://doi.org/10.1007/978-3-032-37624-4_5)**<br>ECCV 2026 · [技术笔记](papers/loosecontrolvideo.md) | 按帧可移动、可旋转的三维有向包围盒及相机 | 在三维空间摆放并编排包围盒和镜头的运动；前后物体的遮挡随盒的位置更新 → 把盒面局部朝向编码成色相，并把距离编码成亮度，得到 DNOCS 控制视频，经 WAN-VACE 送入扩散网络。 |
| **[CoaG](https://arxiv.org/abs/2609.24208)**<br>arXiv · 预印本 · [技术笔记](papers/coa.md) | 地面网格和每人一个的三维圆柱 | 摆放并移动代表演员的圆柱，为相机指定推进、环绕或升降轨迹 → 渲染圆柱与地面，将其作为 Wan2.2-Fun-Control 的几何条件；文本描述人物，参考图决定背景。 |
| **[LAMP](https://openaccess.thecvf.com/content/CVPR2026/html/Kizil_LAMP_Language-Assisted_Motion_Planning_for_Controllable_Video_Generation_CVPR_2026_paper.html)**<br>CVPR 2026 · [技术笔记](papers/lamp.md) | 按可执行运动程序逐帧放置的三维对象框、相对相机和固定世界参考立方体 | 给出对象运动及相机如何跟随的描述，通过后续指令修改运动计划。运动程序会确定性地生成对象和相机的三维轨迹，生成画面前即可检查或修改计划 → 将对象三维框投影到每帧视图，同时渲染固定立方体的边以表示相机朝向；把所得引导视频、文字及可选首帧送入预训练 VACE。这里控制对象运动与构图，框内表面细节由视频模型决定。 |

<a name="motion"></a>

## 对象网格与点云编辑

| 论文与出处 | 三维代理 | 可改动什么 → 如何进入生成器 |
|---|---|---|
| **[Shape-for-Motion](https://doi.org/10.1145/3757377.3763816)**<br>SIGGRAPH Asia 2025 · [技术笔记](papers/shape.md) | 由源视频重建的对象网格，跨帧共享顶点对应 | 编辑一帧的规范网格，再把编辑传播到整段。图 1 把一棵树放到车顶，也分别转动角色背部和头部 → 分别渲染编辑网格的几何与纹理，两路条件引导视频扩散重写原片。 |
| **[4Director](https://arxiv.org/abs/2610.02160)**<br>arXiv · 预印本 · [技术笔记](papers/four.md) | 从首帧恢复、带规范坐标的逐对象网格 | 为每个物体逐帧指定刚体变换，可同时改变相机轨迹 → 从新对象和相机位姿渲染深度视频，经 Motion Adapter 引导世界模型生成成片。 |
| **[Sketch3DVE](https://doi.org/10.1145/3721238.3730623)**<br>SIGGRAPH 2025 · [技术笔记](papers/sketch3dve.md) | 可以替换局部几何的场景点云，以及用来传播编辑范围的三维网格 | 在首帧用草图、掩码和文字改变场景局部；把新内容的深度对齐到原点云再写入，保留未改部分。用户通过草图控制三维改动，随后可在原摄像机路径上从不同方向看到它 → DUSt3R 建立源点云与机位。用未修改区域拟合新深度的尺度与偏移，渲染新点云和逐帧编辑掩码，将它们与源视频共同送入增加控制块的 CogVideoX。 |
| **[VideoCraft](https://doi.org/10.1145/3746059.3747606)**<br>UIST 2025 · [技术笔记](papers/videocraft.md) | 在混合现实现场放置的三维空间图层，可取球、立方体、圆柱、圆锥或自定义网格 | 选择基本体，或捏合手势逐点构造网格，指定现实空间内要改变的区域。用户可以在相同现场调整图层形状、属性和状态，比较局部外观或空间结构的变化 → 先拍摄包含虚拟构型的混合现实视频，使空间图层规定修改的位置与范围，再用视频到视频模型生成概念片。实现使用 Runway Gen-3 Turbo/Alpha，局部对象处理还用到 Video SAM。 |
| **[VideoHandles](https://openaccess.thecvf.com/content/CVPR2025/html/Koo_VideoHandles_Editing_3D_Object_Compositions_in_Videos_Using_Video_Generative_CVPR_2025_paper.html)**<br>CVPR 2025 · [技术笔记](papers/videohandles.md) | 从静态场景的移动相机视频重建的共享三维点云，以及选中对象的点集 | 在三维中一次变换选中对象的位置或朝向，传播到所有输入镜头 → 把中间扩散特征附到三维点，按编辑后的空间位置重新投影；这些特征在生成过程中引导 OpenSora。 |
| **[InsertAnywhere](https://doi.org/10.1007/978-3-032-37393-9_4)**<br>ECCV 2026 · [技术笔记](papers/insertanywhere.md) | 由参考图建立的独立刚体点云，以及源视频重建的动态场景点云 | 在锚定帧平移、旋转、缩放参照物体；邻近场景的三维运动决定后续跟随位置 → 重投影产生含遮挡的对象掩码序列，用源视频、该掩码和参照图驱动扩散编辑，生成插入物及光照相互作用。 |
| **[GIVE](https://sa2026.conference-schedule.org/presentation/?id=papers_2071&sess=sess151)**<br>SIGGRAPH Asia 2026 · [技术笔记](papers/give.md) | 表达编辑前后对象位置、朝向与范围的三维定向盒 | 使选定对象平移、旋转、缩放、复制、删除，或为其改动轨迹 → 编辑前后均生成深度盒图和朝向盒图，两对投影视图与源视频一起作为扩散编辑器条件。 |
| **[VerseCrafter](https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_VerseCrafter_Dynamic_Realistic_Video_World_Model_with_4D_Geometric_Control_CVPR_2026_paper.html)**<br>CVPR 2026 · [技术笔记](papers/verse.md) | 同一世界坐标下的背景点云和逐对象三维高斯轨迹 | 固定镜头改单个或多个主体的轨迹，或同时改变相机与对象运动 → 从目标相机渲染背景和高斯轨迹的 RGB、深度或掩码条件，经适配器送入冻结的 Wan2.1 视频模型。 |
| **[Diffusion as Shader](https://doi.org/10.1145/3721238.3730607)**<br>SIGGRAPH 2025 · [技术笔记](papers/das.md) | 动画网格上的可追踪三维表面点，颜色由三维位置编码 | 使用外部网格动画安排表面运动，以参照首帧指定目标外观 → 将同一表面点跨帧渲染成同色轨迹视频，作为图生视频扩散模型的显式条件。 |
| **[StreetCrafter](https://openaccess.thecvf.com/content/CVPR2025/html/Yan_StreetCrafter_Street_View_Synthesis_with_Controllable_Video_Diffusion_Models_CVPR_2025_paper.html)**<br>CVPR 2025 · [技术笔记](papers/street.md) | 按物体三维框聚合的动态激光点云与静态道路点云 | 改变动态车辆三维框及关联点云，分别平移、替换或移除道路中的车辆 → 对编辑后的激光点云按相机投影，用渲染结果作为与像素对齐的条件驱动视频扩散。 |

<a name="simulation"></a>

## 物理仿真与动态代理

| 论文与出处 | 三维代理 | 可改动什么 → 如何进入生成器 |
|---|---|---|
| **[PhysChoreo](https://doi.org/10.1007/978-3-032-36984-0_9)**<br>ECCV 2026 · [技术笔记](papers/physchoreo.md) | 具有部件级材质与力学参数的三维对象及模拟粒子 | 给特定部件赋不同材料，在指定时刻切换材料、施力或改变重力，再运行动力学 → 把粒子的三维运动投影成轨迹视频，用作 Wan2.2-Fun-5B-Control 的条件来合成 RGB。 |
| **[WonderPlay](https://openaccess.thecvf.com/content/ICCV2025/html/Li_WonderPlay_Dynamic_3D_Scene_Generation_from_a_Single_Image_and_ICCV_2025_paper.html)**<br>ICCV 2025 · [技术笔记](papers/wonderplay.md) | 按材料求解的三维场景表面元与物体粒子 | 给对象或场景施加点力、风或重力。作者演示拉动小船，以及让橡皮鸭落水 → 将粗动力学渲染为 RGB 和运动场，分别用于视频扩散的去噪初始化及噪声控制，生成最终动态画面。 |
| **[PSIVG](https://openaccess.thecvf.com/content/CVPR2026/html/Foo_Physical_Simulator_In-the-Loop_Video_Generation_CVPR_2026_paper.html)**<br>CVPR 2026 · [技术笔记](papers/psivg.md) | 放入物理模拟器的前景三维网格与重建场景 | 从模板片段取得初始场景和对象，改由模拟器生成对象轨迹与转动 → 分离模拟前景与模板背景的运动，结合为视频生成条件；模拟器给出的可见表面对应还监督测试时纹理优化。 |
| **[PhysCtrl](https://papers.nips.cc/paper_files/paper/2025/hash/f53fd88a4340063ecd258c0ae9948b40-Abstract-Conference.html)**<br>NeurIPS 2025 · [技术笔记](papers/physctrl.md) | 单图提升得到的三维对象点与可单独控制的粒子轨迹 | 改变外力及施力位置，或改变弹性体的杨氏模量，重新预测三维运动 → 把三维动力学模型生成的轨迹投影到原相机画面，作为预训练轨迹条件视频模型的运动输入。 |
| **[Fluid Composer](https://doi.org/10.1111/cgf.70300)**<br>Computer Graphics Forum 2025 · [技术笔记](papers/fluid.md) | 模拟器中的粗流体、碰撞边界和分材料区域 | 搭建和模拟流体，改变流体材料或组合不同材料，比较透明液体、多相流与湿泡沫效果 → 逐帧栅格化漫反射、掩码与深度作为 VACE 等模型的控制视频，通过分区掩码与噪声变形生成泡沫、飞溅和折射外观。 |
| **[ProxyUp](https://arxiv.org/abs/2607.03732)**<br>arXiv · 预印本 · [技术笔记](papers/proxy.md) | 物理仿真产生的粗形体与前景运动 | 在仿真中先确定前景如何运动，再用文字指定要合成的主体及交互 → 反演代理视频，按区域扰动潜变量以保留运动，引入随机流松弛，再用 ODE 采样最终视频。 |

<a name="actors"></a>

## 关节模型与操作场景

| 论文与出处 | 三维代理 | 可改动什么 → 如何进入生成器 |
|---|---|---|
| **[Champ](https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/7192_ECCV_2024_paper.php)**<br>ECCV 2024 · [技术笔记](papers/ch.md) | 逐帧 SMPL 人体网格，体形与关节姿态分别参数化 | 从参考人物取体形，将驱动序列的姿态施加给这一体形，再对齐到参考画面。作者展示同一套动作转到不同体形的人物 → 渲染重定向后网格的深度、法线、部位语义，并融合骨架引导；视频扩散网络以参考人像提供外观。 |
| **[ManiVideo](https://openaccess.thecvf.com/content/CVPR2025/papers/Pang_ManiVideo_Generating_Hand-Object_Manipulation_Video_with_Dexterous_and_Generalizable_Grasping_CVPR_2025_paper.pdf)**<br>CVPR 2025 · [技术笔记](papers/mani.md) | 左右手的 MANO 网格与带有逐帧旋转、平移的物体网格 | 指定手与物体的运动序列驱动双手操作。作者还为增强数据中的物体网格采样四元数与平移序列，使其按新的刚体运动渲染 → 分别渲染手和物体的无遮挡法线及遮挡置信图，以多层遮挡表示注入扩散 U-Net；直接相加的姿态特征与新增的注意力分支共同使用。 |
| **[HVG-3D](https://openaccess.thecvf.com/content/CVPR2026/html/Chen_HVG-3D_Bridging_Real_and_Simulation_Domains_for_3D-Conditional_Hand-Object_Interaction_CVPR_2026_paper.html)**<br>CVPR 2026 · [技术笔记](papers/hvg3d.md) | 可在 Blender 中逐帧编辑的手与物体网格序列 | 作者在 Blender 中编辑手物网格动作，以新轨迹驱动真实首帧，而非仅重建或复播输入视频 → 将每帧网格转换为点云或三维跟踪序列；专门的 3D ControlNet 编码空间几何和运动，条件化视频扩散主干。 |
| **[Real2Edit2Real](https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Real2Edit2Real_Generating_Robotic_Demonstrations_via_a_3D_Control_Interface_CVPR_2026_paper.html)**<br>CVPR 2026 · [技术笔记](papers/real.md) | 真实示教重建出的米制场景点云、操作物体与可重定向的机器人轨迹 | 改变物体初始摆放或高度，重定向机械臂轨迹并几何修正机器人姿态，形成新的操作示教 → 从编辑后的场景和机器人渲染随时间变化的深度；多条件视频模型结合深度、边缘、动作与相机射线图合成多视角 RGB。 |

<a name="dataset"></a>

## 代理与实拍配对数据

| 论文与出处 | 三维代理 | 可改动什么 → 如何进入生成器 |
|---|---|---|
| **[ProxyVerse-15K](https://arxiv.org/abs/2611.36315)**<br>arXiv · 预印本 · [技术笔记](papers/data.md) | 与真实视频逐帧对齐的基元、带位姿模板和相机 | 编辑对象、运动或相机后重新渲染；同一条真实视频还可用于反向预测三维代理 → 配对数据同时支持从代理生成视频、从视频恢复代理。论文以粗渲染条件训练跨域基线。 |

<a name="benchmark"></a>

## 专门评测代理遵循度

| 论文与出处 | 三维代理 | 可改动什么 → 如何进入生成器 |
|---|---|---|
| **[ProxyGenBench](https://arxiv.org/abs/2611.34457)**<br>arXiv · 预印本 · [技术笔记](papers/pgb.md) | 低精度动画分镜中的几何、机位与事件 | 对同一类场景改变代理细节、文字具体程度和多模态参考 → 用代理视频驱动被测生成器；按样例分别检查结构保留、缺失细节补全、条件与实体绑定。 |
| **[WorldDraft](https://arxiv.org/abs/2611.16217)**<br>arXiv · 预印本 · [技术笔记](papers/wdraft.md) | 可执行四维场景和多档粗分镜 | 固定运动和镜头，交叉改变草模精细度与外观提示的一致程度 → 将同一世界导出为多个草稿视频，送入不同渲染模型，分别评估运动轨迹保持与目标外观实现。 |
| **[PROWBench](https://arxiv.org/abs/2610.02205)**<br>arXiv · 预印本 · [技术笔记](papers/prow.md) | 带实体状态和时间戳事件的程序场景 | 在相同事件记录上更换视点，或以粗三维、语义基元、彩色有向框表示对象 → 渲染与事件日志同步的代理视频，用时间戳比对成片中可见事件的发生次序与对象交互。 |

## 相关目录

[Awesome Code World Models](https://github.com/kj-chen666/Awesome-Code-World-Models) 收录以程序维护世界状态的更广泛研究，也是本目录中可执行世界方向的参考来源。

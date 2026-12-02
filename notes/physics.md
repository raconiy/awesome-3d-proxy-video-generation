# 物理驱动生成

[论文目录](https://github.com/raconiy/awesome-3d-proxy-video-generation/blob/35a619ce425223b499f0a316451eee78229c33ac/README.zh-CN.md#physics) · [学习路线](reading-guide.md)

在成像前指定材料、外力或流体状态。

<a name="phyco"></a>

## PhyCo

*PhyCo: Learning Controllable Physical Priors for Generative Motion*

Sriram Narayanan 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Narayanan_PhyCo_Learning_Controllable_Physical_Priors_for_Generative_Motion_CVPR_2026_paper.html) · [PDF](https://arxiv.org/pdf/2604.28169) · [代码](https://github.com/nnsriram97/phyco)

**三维信号**　训练时的三维模拟，推理时的逐区域物理参数图

**方法**　用三维模拟合成带物理属性标注的视频。模型以空间对齐的参数图控制力、摩擦和弹性等属性，再用专门的视觉语言奖励调节生成结果。

**训练与推理**　监督微调阶段冻结 Cosmos-Predict2-2B 主干与 tokenizer，只训练接收物理参数图的 ControlNet。随后加入视觉语言奖励。推理无需模拟器。

**实验依据**　论文在 Physics-IQ 上测试物理合理性，并用用户研究检验改变参数后，观众能否辨别对应的运动变化。

**适用边界**　三维模拟代理只在数据生成阶段使用；推理接收参数图，生成的轨迹没有求解器约束。

**原文定位**　§3.1 Physically Grounded Simulations。§3.2 Physics Supervised Fine-tuning。§3.3 VLM Reward Optimization。 [原文](https://arxiv.org/pdf/2604.28169)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Narayanan_PhyCo_Learning_Controllable_CVPR_2026_supplemental.pdf)

<a name="physchoreo"></a>

## PhysChoreo

*PhysChoreo: Physics-Controllable Video Generation with Part-Aware Semantic Grounding*

Haoze Zhang 等 · [ECCV 2026](https://doi.org/10.1007/978-3-032-36984-0_9) · [PDF](https://arxiv.org/pdf/2511.20562) · [代码](https://github.com/KAKAKA0521/physchoreo)

**三维信号**　部件级三维材料场与可分时段编辑的模拟粒子

**方法**　重建单帧中各物体，将文本指令匹配到具体部件的物理属性，再按时间执行施力或更换材料等操作。三维粒子轨迹被投影为控制视频，驱动 Wan2.2-Fun 合成最终帧。

**训练与推理**　训练部件级物性预测器。推理时以 Taichi 模拟运动，用预训练 Wan2.2-Fun-5B-Control 将投影轨迹转成视频。

**实验依据**　作者在 100 个留出样本上测量材料参数误差与分类准确率；视频物理常识、时序指令和画质的联合评估只有 10 段。

**适用边界**　多部件材料与不可见几何依赖估计；视频评估样本小，无法外推到任意物理系统。

**原文定位**　§3.1–3.3 给出部件物性重建、物性监督和可编辑模拟。§5.3 是视频生成评估。 [原文](https://arxiv.org/pdf/2511.20562)

<a name="phys"></a>

## PhysMotion

*PhysMotion: Physics-Grounded Dynamics From a Single Image*

Xiyang Tan 等 · [3DV 2026](https://doi.org/10.1109/3DV69130.2026.00082) · [PDF](https://arxiv.org/pdf/2411.17189) · [项目](https://supertan0204.github.io/physmotion_website/)

**实验依据**　§4 分开演示弹性、塑性、颗粒与碰撞，并将视频增强和粗模拟对照。单目估计的物性有多解，外观效果不等同于实测材料参数。 [原文](https://arxiv.org/html/2411.17189v1)

**原文定位**　§3.1–3.4、§4；附录实现参数

**输入与代理**　从单图分离前景，LGM 给出粗高斯，再用 MiDaS 深度和颜色优化。这样产生的几何既可渲染，也能接收材料与外力设置。

**条件注入**　用物质点法 MPM 推进连续介质。粒子携带位置、速度、形变梯度等状态，借助网格更新动力学，再带动高斯变化。先有受力后的三维运动，再渲染粗帧。

**训练与数据**　几何优化包含颜色、结构相似度及硬深度约束。视频增强使用预训练 Stable Diffusion、ControlNet，作者报告 LoRA 训练 1,500 步、学习率 1e−6。增强关键帧共享注意力，再传播到其余帧。

**推理与使用**　对同一物体只改材料或外力，依次查看粒子、粗渲染和最终帧。运动方向已在粒子阶段出错时，优先改边界条件或坐标系。

**局限与诊断**　单图估出的体积和材料会影响形变；成片中的反光、次级细节由模型补充。对定量力学问题，保留模拟器轨迹作为检查对象。

<a name="psivg"></a>

## PSIVG

*Physical Simulator In-the-Loop Video Generation*

Lin Geng Foo 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Foo_Physical_Simulator_In-the-Loop_Video_Generation_CVPR_2026_paper.html) · [PDF](https://arxiv.org/pdf/2603.06408) · [代码](https://github.com/MarkHershey/PSIVG)

**三维信号**　重建的前景网格、模拟器渲染与像素对应

**方法**　先从模板视频重建场景并模拟前景物体。作者将模拟前景与模板背景的运动信号送入可控视频生成器，还用模拟器给出的跨帧对应在推理时优化纹理一致性。

**训练与推理**　无需训练新的生成器。Go-with-the-Flow 接收模拟运动，推理时只为当前视频优化附加在文本和中间特征上的嵌入。

**实验依据**　表 1 分别用分割掩码的平均交并比和对应像素误差检验对象是否跟随模拟；消融单独检验测试时纹理优化。

**适用边界**　前景几何估计会影响碰撞和遮挡；大幅旋转后，首帧可见纹理能提供的监督会减少。

**原文定位**　§3.2.2 Physical Simulation。§3.3.1 Test-time Texture-consistency Optimization（图 4）。 [原文](https://arxiv.org/pdf/2603.06408)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Foo_Physical_Simulator_In-the-Loop_CVPR_2026_supplemental.pdf)

<a name="fluid"></a>

## Fluid Composer

*Fluid Composer: Fluid Detail Composition and Rendering Using Video Diffusion Models*

Duowen Chen 等 · [Computer Graphics Forum 2025](https://doi.org/10.1111/cgf.70300) · [PDF](https://cdwj.github.io/projects/fluid-composer/static/pdfs/composer.pdf) · [项目](https://cdwj.github.io/projects/fluid-composer/index.html)

**实验依据**　作者展示多相流、透明介质和湿泡沫。证据主要是给定同一类粗流动后对不同视觉效果的演示；生成的小气泡无逐粒子的仿真真值。 [原文](https://doi.org/10.1111/cgf.70300)

**原文定位**　正文方法；项目页演示与作者 PDF

**输入与代理**　艺术家指定流体源、边界和布局。轻量流体求解器给出主体流动并维持不可压缩性，再用漫反射、mask 或深度等快速栅格化结果做控制视频。

**条件注入**　使用预训练视频扩散模型（如 VACE），以文字和粗渲染生成泡沫、飞溅、气泡、透明材质及颜色混合。分材料掩码和随运动扭曲的噪声帮助分别控制多种介质。

**训练与数据**　该流程免额外训练，粗模拟负责宏观路径。方法的价值在于把求解尺度与可见细节尺度分开，让渲染器为视频添加昂贵的视觉细节。

**推理与使用**　改变倒水位置，保持提示词与随机种子固定，先看粗流束是否进入容器，再看生成的液面、泡沫与飞溅如何变化。

**局限与诊断**　生成出来的小泡沫未必对应真实模拟粒子。若任务要求体积守恒，应在模拟场中量体积，将视觉增强的稳定性另外评估。

<a name="physctrl"></a>

## PhysCtrl

*PhysCtrl: Generative Physics for Controllable and Physics-Grounded Video Generation*

Chen Wang 等 · [NeurIPS 2025](https://papers.nips.cc/paper_files/paper/2025/hash/f53fd88a4340063ecd258c0ae9948b40-Abstract-Conference.html) · [PDF](https://arxiv.org/pdf/2509.20358) · [Code](https://github.com/cwchenwang/physctrl) · [项目](https://cwchenwang.github.io/physctrl/)

**实验依据**　表 1 评视频，表 2 评三维轨迹。§5.2 说明相应消融在包含 16 万个对象的弹性子集训练；不能将这项对照推广为所有材料上的同等精度。 [原文](https://arxiv.org/html/2509.20358v1)

**原文定位**　§4.1–4.2、§5.2；损失消融

**输入与代理**　输入初始 3D 点、施力位置和方向、地面高度、材料类别及适用的材料参数，例如杨氏模量、泊松比。覆盖弹性、橡皮泥、沙和刚体。

**条件注入**　先训练点轨迹扩散模型。空间注意力建模点之间的相互关系，时间注意力建模同一点的运动，输出轨迹偏移。再把预测轨迹投到相机平面，交给预训练视频模型合成 RGB。

**训练与数据**　监督来自 MPM 与刚体求解器。总损失含扩散、速度、物理一致性及地面穿透项，其中连续介质的物理项约束形变梯度更新。视频渲染器与轨迹生成器承担不同训练任务。

**推理与使用**　固定图像、施力和相机，只改材料刚度；先比较点的最大偏移、恢复趋势、接地情况，再看视频是否保住相同趋势。

**局限与诊断**　仿真训练数据限定了可泛化的材料与边界条件。同一材料的采样结果还可能有差异，论文用条件分布建模其中不确定性。

<a name="physgen3d"></a>

## PhysGen3D

*PhysGen3D: Crafting a Miniature Interactive World from a Single Image*

Boyuan Chen 等 · [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/html/Chen_PhysGen3D_Crafting_a_Miniature_Interactive_World_from_a_Single_Image_CVPR_2025_paper.html) · [PDF](https://arxiv.org/pdf/2503.20746) · [代码](https://github.com/by-luckk/PhysGen3D)

**三维信号**　单图补全的物体表面、物理材料与场景照明

**方法**　从单张图补全各对象的形状，在相机坐标系中拟合位姿和纹理。用物质点法模拟交互，再按估计的照明渲染，用户可以改变初速度或材料后重跑。

**训练与推理**　给定单张图像，对该场景的物体位姿和外观作拟合，设定物理属性后运行模拟并渲染新视频。

**实验依据**　图 8 分别移除位姿优化和纹理反求，展示物体落位和颜色误差；另有人类评价，以及倒塌和反弹的稠密三维跟踪示例。

**适用边界**　最终视频由模拟与渲染合成。隐藏表面、材质与接触条件均来自单图估计。

**原文定位**　§3.1–3.3 依次给出单图建场、动力学和物理渲染。图 8 比较位姿与纹理优化。 [原文](https://arxiv.org/pdf/2503.20746)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2025/supplemental/Chen_PhysGen3D_Crafting_a_CVPR_2025_supplemental.pdf)

<a name="wonderplay"></a>

## WonderPlay

*WonderPlay: Dynamic 3D Scene Generation from a Single Image and Actions*

Zizhang Li 等 · [ICCV 2025](https://openaccess.thecvf.com/content/ICCV2025/html/Li_WonderPlay_Dynamic_3D_Scene_Generation_from_a_Single_Image_and_ICCV_2025_paper.html) · [PDF](https://arxiv.org/pdf/2505.18151) · [代码](https://github.com/kyleleey/WonderPlay)

**三维信号**　单图三维表面元场景、材质和模拟运动

**方法**　从首帧建立三维表面元场景并估计材料，将推力、风或重力送入对应的物理求解器。渲染粗模拟的 RGB 与运动场，分别约束视频的内容和噪声演化；动态前景和静态背景使用不同去噪强度。

**训练与推理**　每次从单图建场，对用户指定的外力运行粗物理模拟。推理时把模拟 RGB 与运动场分别用于 SDEdit 去噪初始化和噪声控制。

**实验依据**　论文比较 PhysGen、PhysGaussian 和视频模型，并用鸭子落水、牵引小船等案例分析动作跟随与水面波纹、倒影的差别。

**适用边界**　物理求解从单图估计的几何和材料开始；扩散模型补入的液体细节与反射没有逐粒子的物理保证。

**原文定位**　§3.1 3D Scene Reconstruction。§3.2 Hybrid Generative Simulator。§4.2 对混合模拟器作消融。 [原文](https://arxiv.org/pdf/2505.18151)

[官方补充材料](https://openaccess.thecvf.com/content/ICCV2025/supplemental/Li_WonderPlay_Dynamic_3D_ICCV_2025_supplemental.pdf)

<a name="motioncraft"></a>

## MotionCraft

*MotionCraft: Physics-Based Zero-Shot Video Generation*

Luca Savant Aira 等 · [NeurIPS 2024](https://proceedings.neurips.cc/paper_files/paper/2024/hash/ded49449e9239a47057c33ef8d42c26e-Abstract-Conference.html) · [PDF](https://arxiv.org/pdf/2405.13557) · [代码](https://github.com/mezzelfo/MotionCraft)

**三维信号**　旋转球面上点位移的投影；运动条件最终为光流

**方法**　在论文的地球自转实验中，将球面拟合到首帧并投影旋转前后的对应点。生成器沿所得光流扭曲扩散噪声，利用跨帧注意力维持外观，并为新露出的区域补入内容。

**训练与推理**　用预训练 Stable Diffusion v1.5，直接在推理时按运动场扭曲噪声。论文设置中 DDIM 反演和反向扩散各用 200 步。

**实验依据**　第 4.2 节和图 5 展示旋转球体；第 4.3 节的流体控制实验使用速度场，体现相同生成接口也可接不同模拟信号。

**适用边界**　只有显式三维案例属于本清单；通用生成器直接消费二维运动场，形状与遮挡不受硬约束。

**原文定位**　§3.2 Physics-based zero shot video generation。§4.2 Rigid Body flows。图 5 是球体旋转实验。 [原文](https://arxiv.org/pdf/2405.13557)

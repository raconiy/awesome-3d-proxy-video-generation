# 物体与部件运动

[论文总表](../README.zh-CN.md#motion) · [学习路线](reading-guide.md)

控制对象或局部的移动、旋转与遮挡。

<a name="tr3"></a>

## 3DTrajMaster

*3DTrajMaster: Mastering 3D Trajectory for Multi-Entity Motion in Video Generation*

Xiao Fu 等 · [ICLR 2025](https://proceedings.iclr.cc/paper_files/paper/2025/hash/1367d856028f65a9555b0274db09e608-Abstract-Conference.html) · [PDF](https://arxiv.org/pdf/2412.07759) · [Code](https://github.com/KlingAIResearch/3DTrajMaster) · [项目](https://fuxiao0719.github.io/projects/3dtrajmaster/)

**实验依据**　图 6 直接比较多物体路径和身份绑定，表 3 检验控制模块的消融。物体中心走对路线后，还要检查它是否保持正确朝向。 [原文](https://arxiv.org/html/2412.07759v1)

**原文定位**　§3.2–3.4、§4.1；算法 1

**输入与代理**　输入一段场景描述，以及每个实体的短描述和逐帧 3×4 位姿 [R|t]。旋转和平移分别指定，让两种物体走不同路径时仍可绑定各自的身份。

**条件注入**　冻结文本编码器得到实体特征；位姿经线性映射和时间下采样，对齐视频 VAE 的时间尺度，再送入物体注入模块。域适配器处理合成素材的外观偏差，采样时调度控制强度。

**训练与数据**　将 3D 资产及编程生成的轨迹放入 Unreal 场景，用 12 个环绕相机录制。论文使用约 1B 的研究底座，域适配器训练 50,000 步、物体注入器 36,000 步；8 张 H800，学习率 5e−5。

**推理与使用**　论文推理为 5 秒、384×672、DDIM 50 步、CFG 12.5。构造两件外观不同的物体交换左右位置，分别看路径误差和身份是否交换。

**局限与诊断**　SE(3) 约束整个物体的变换；一只鸟在飞时翅膀如何拍动仍由生成模型推断。使用其他公开底座时，应核对仓库配置与论文实验的差异。

<a name="pa"></a>

## Perception-as-Control

*Perception-as-Control: Fine-grained Controllable Image Animation with 3D-aware Motion Representation*

Yingjie Chen 等 · [ICCV 2025](https://openaccess.thecvf.com/content/ICCV2025/html/Chen_Perception-as-Control_Fine-grained_Controllable_Image_Animation_with_3D-aware_Motion_Representation_ICCV_2025_paper.html) · [PDF](https://arxiv.org/pdf/2501.05020) · [Code](https://github.com/chen-yingjie/Perception-as-Control) · [项目](https://chen-yingjie.github.io/projects/Perception-as-Control/)

**实验依据**　§4.2 把仅相机、仅物体和二者联合运动分开测试。前景或背景单独合格时，应再检查同一镜头中同时改变两者的样例。 [原文](https://arxiv.org/html/2501.05020v1)

**原文定位**　§3.2–3.4、§4.1

**输入与代理**　把手、脚或物体部件抽象为可移动的 3D 球，包括用来标定相对位置的静止点。世界坐标系中的固定外壳提供相机运动参考。用户可按想控制的细节决定球的数量。

**条件注入**　分别渲染部件球和外壳，用两个轻量编码器提取特征，再通过卷积融合，注入 U-Net 的噪声输入。ReferenceNet 从首图保留身份与外观。

**训练与数据**　用 SD 1.5 初始化。先在 RealEstate10K 学相机，再用含对象运动的 WebVid 视频学习稠密球体，最后由密到疏微调，使少量控制点也可用。论文训练片段 16 帧、768×512。

**推理与使用**　若只想规定手腕路径，可只放手腕球；若还要规定小臂转向，可增加另一个有稳定对应的点。固定外壳或只移动相机能单独测试两个输入分支。

**局限与诊断**　球表达部位的位置，球之间的曲面形状和接触仍然欠约束。比较一球与多球的相同动作，比单看姿势是否自然更能检验控制粒度。

<a name="das"></a>

## Diffusion as Shader

*Diffusion as Shader: 3D-aware Video Diffusion for Versatile Video Generation Control*

Zekai Gu 等 · [SIGGRAPH 2025](https://doi.org/10.1145/3721238.3730607) · [PDF](https://arxiv.org/pdf/2501.03847) · [Code](https://github.com/IGL-HKUST/DiffusionAsShader) · [项目](https://igl-hkust.github.io/das/)

**实验依据**　表 3 在 DAVIS 和 MiraData 验证集比较深度与点轨迹条件，表 1 另以角度比较摄像机平移方向和旋转误差。可用来区分外观变好和轨迹控制变准。 [原文](https://arxiv.org/html/2501.03847v1)

**原文定位**　§3.2–3.4、§4.5；图 2–3

**输入与代理**　每个 3D 点在首帧用归一化坐标着色，其中深度维使用倒数；后续帧保持颜色。将移动后的点投到每帧相机，得到 RGB 轨迹视频。颜色在这里承担跨帧的点身份。

**条件注入**　参考图提供真实外观。轨迹视频经 VAE 后进入 CogVideoX 的控制分支；从 42 个去噪块复制前 18 个，以零初始化线性层把每层控制特征加回冻结主干。

**训练与数据**　真实视频来自 MiraData，用 SpatialTracker 跟踪每段 4,900 个点；合成数据由 Mixamo 网格与动画直接提供对应。49 帧、720×480、AdamW、学习率 1e−4，2,000 步，有效 batch 64，论文报告 8 张 H800 约三天。

**推理与使用**　同一条件接口可接物体变换、网格动画、相机控制与运动迁移。若做一个带标记的杯子旋转，杯身表面的固定色点应随材料表面转动。

**局限与诊断**　单看深度图很难区分近似圆柱绕自身轴转了多少；固定身份的表面点能留下证据。若点太稀、跟踪跳到别的物体或长时完全遮挡，身份约束也会失效。

<a name="obj"></a>

## ObjCtrl-2.5D

*ObjCtrl-2.5D: Training-free Object Control with Camera Poses*

Zhouxia Wang 等 · [IJCV 2026](https://doi.org/10.1007/s11263-026-02810-6) · [PDF](https://arxiv.org/pdf/2412.07721) · [Code](https://github.com/wzhouxiff/ObjCtrl-2.5D) · [项目](https://wzhouxiff.github.io/projects/ObjCtrl-2.5D/)

**实验依据**　表 1 在 DAVIS 和 ObjCtrl-Test 上比较 ObjMC。作者另展示高速位姿导致物体淡出的失败例，划出了冻结相机模型的适用边界。 [原文](https://arxiv.org/html/2412.07721v1)

**原文定位**　§3.2；LCM 与 SWL 消融

**输入与代理**　从参考图、目标 mask 和绘制的二维轨迹出发，用深度把路径提升为 2.5D 控制，再解出一条等效相机轨迹。由稀疏点推导的默认分支固定旋转、求平移；另有直接指定相机姿态的控制方式。

**条件注入**　复用冻结的 CameraCtrl。Layer Control Module 把前景和背景分层，按多尺度 mask 合并不同相机运动特征。Shared Warping Latent 沿路径扭曲并共享物体区域的低频初始噪声。

**训练与数据**　方法免额外训练，依赖已有相机控制模型、分割和深度。论文消融分别移除分层、多尺度 mask 和共享噪声，可以区分“局部跟随”与“整个画面一起动”。

**推理与使用**　适合一个物体靠近、远离或横穿画面的简单镜头。把背景设为固定，才能直观看到模型是否把物体运动误解释为摄影机运动。

**局限与诊断**　单个轨迹点无法唯一确定刚体朝向或手臂关节。作者项目页展示高速控制时物体淡出的失败样例。

<a name="verse"></a>

## VerseCrafter

*VerseCrafter: Dynamic Realistic Video World Model with 4D Geometric Control*

Sixiao Zheng 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_VerseCrafter_Dynamic_Realistic_Video_World_Model_with_4D_Geometric_Control_CVPR_2026_paper.html) · [PDF](https://arxiv.org/pdf/2601.05138) · [Code](https://github.com/TencentARC/VerseCrafter) · [项目](https://sixiaozheng.github.io/VerseCrafter_page/)

**实验依据**　表 1 在 VerseControl4D 同时测相机旋转、平移以及 ObjMC。表 2 再单测相机控制，因此联合运动的结论不依赖只动相机的画面。 [原文](https://arxiv.org/html/2601.05138v1)

**原文定位**　§3.1–3.3、实验实现；式 4–5

**输入与代理**　由首图深度与实例 mask 分出静态背景及各物体的点。为每物体拟合一个高斯，均值表示中心，协方差的特征向量和特征值表示主轴与尺度。逐帧更新均值和协方差即可定轨迹。

**条件注入**　背景与前景分别渲染 RGB 和深度，另加软 mask。GeoAdapter 接收这些条件，间隔若干层向冻结的 Wan2.1-14B 注入残差。首帧保留参考图，后续帧由统一世界坐标下的几何控制。

**训练与数据**　VerseControl4D 来自真实视频的自动标注，使用 81 帧片段及相机、分割、深度。论文两阶段分别在 480p、720p 训练 2,500 步，各用全局 batch 16；推理 50 步，CFG 5。

**推理与使用**　可分别动相机、动对象、或两者同时动。复现时依次查看背景渲染、每个椭球的足迹以及两者深度，找出错误遮挡发生的位置。

**局限与诊断**　单高斯描述占位，对杯把、手指和纹理翻转约束有限；两个特征值接近时，相应主轴的转向也难从椭球外形观察。需要表面级控制时，可对读 GO-Renderer。

# 场景布局与多镜头调度

[论文目录](https://github.com/raconiy/awesome-3d-proxy-video-generation/blob/35a619ce425223b499f0a316451eee78229c33ac/README.zh-CN.md#layout) · [学习路线](reading-guide.md)

用三维占位规定构图和朝向，并保持跨镜主体一致。

<a name="loosecontrolvideo"></a>

## LooseControlVideo

*LooseControlVideo: Directorial Video Control Using Spatial Blocking*

Shariq Farooq Bhat 等 · [ECCV 2026](https://doi.org/10.1007/978-3-032-37624-4_5) · [PDF](https://arxiv.org/pdf/2606.19495)

**三维信号**　逐帧三维有向包围盒的方向色与深度亮度

**方法**　用户给出相机和三维有向包围盒的运动。通过射线与盒面求交，把局部方位编码为颜色、相机距离编码为亮度；三通道视频条件告诉扩散 Transformer 各对象的朝向、前后关系及遮挡顺序。

**训练与推理**　采用 WAN-VACE，冻结视频主干，对 VACE 模块做 rank 64 的 LoRA 微调，在 4 张 H100 80 GB 上训练 1 万步。

**实验依据**　表 1 在 nuScenes 验证集以真值三维框比较二维和三维控制；作者另用重叠像素的运动归属评价前后遮挡。

**适用边界**　盒内细节的形变和外观由生成先验决定；包围盒没有指定肢体、衣物或精细接触的几何。

**原文定位**　§3.2 DNOCS: Rendered Oriented 3D Box Representation。§3.4 Training。表 1 比较 nuScenes 三维框控制。 [原文](https://arxiv.org/pdf/2606.19495)

<a name="mise"></a>

## Mise-en-Video

*Mise-en-Video: Fine-Grained 3D Control for Multi-Shot Video Generation*

Yingshuang Zou 等 · [SIGGRAPH Asia 2026](https://doi.org/10.1145/3829340.3842208) · [PDF](https://arxiv.org/pdf/2610.26801) · [Code](https://github.com/KlingAIResearch/Mise-en-Video)

**实验依据**　表 2 单测朝向估计，表 3 消融 3D 布局，表 4 消融分层上下文注意力。读这些表可以把“位置摆对”与“剪辑后角色仍是同一人”拆开。 [原文](https://arxiv.org/html/2610.26801v1)

**原文定位**　§3.2–3.3、§4.1

**输入与代理**　在多个镜头中给主体指定有朝向的 3D 框，同时提供分层文字描述。用物体规范坐标 NOCS 给框的表面编码，再逐帧投影，使模型能读出朝向及屏幕位置。

**条件注入**　布局潜变量进入由主干前半部分复制的 ControlDiT。另一条机制通过分层上下文注意力掩码，把描述和对应镜头、主体联系起来，减少属性串到另一人或另一镜。

**训练与数据**　在约 1B 的单镜头底座上，先学分层文本和镜间一致性，再冻结其余部分训练布局分支。论文标注了 16 万条多镜头视频，每条 2–6 镜，最多 250 帧。

**推理与使用**　设计“镜一人物面对门，镜二从背后接拍”。在每镜检查框内位置和面向，再跨剪辑核对衣服、人物与叙事顺序。

**局限与诊断**　同一人物跨镜出现时，即便每帧框都正确，也可能换脸或换衣。比较仅有布局、再加分层文本约束的结果，可以将两种失误分开。

<a name="cine"></a>

## CineMaster

*CineMaster: A 3D-Aware and Controllable Framework for Cinematic Text-to-Video Generation*

Qinghe Wang 等 · [SIGGRAPH 2025](https://doi.org/10.1145/3721238.3730755) · [PDF](https://arxiv.org/pdf/2502.08639) · [项目](https://cinemaster-dev.github.io/)

**实验依据**　表 2 对照训练阶段和联合训练；§5 点出开放类别朝向标注的限制，框中心控制成功不能据此推断转身角度也正确。 [原文](https://arxiv.org/html/2502.08639v1)

**原文定位**　§3.1–3.3、§4.1、§5

**输入与代理**　先在三维场景中布置带类别的对象框并设定摄影机，再把各帧布局渲染成深度，同时保留类标签和相机轨迹。用户的控制直接对应机位与取景范围。

**条件注入**　Semantic Layout ControlNet 用半数主干 DiT 块初始化，把类语义与投影布局关联；单独的 Camera Adapter 注入机位条件。二者使“镜头推向谁”和“哪个对象移动”可以一起指定。

**训练与数据**　三阶段依次学稠密深度、3D 框和联合相机控制。论文报告首阶段 16.7 万段视频，框阶段 15.6 万段视频与 11.8 万张图；三阶段分别训练 12,000、7,000、6,000 步。

**推理与使用**　论文推理使用 50 步 DDIM；布局和机位各有自己的注入步数。先设计两种机位共享同一套场景框，再与固定相机只动框的结果对照。

**局限与诊断**　作者明确指出开放类别的朝向标注尚不可靠。一个人待在框内与他能按要求转身，是两种需要分别评价的能力。

<a name="motioncanvas"></a>

## MotionCanvas

*MotionCanvas: Cinematic Shot Design with Controllable Image-to-Video Generation*

Jinbo Xing 等 · [SIGGRAPH 2025](https://doi.org/10.1145/3721238.3730604) · [PDF](https://arxiv.org/pdf/2502.04299) · [代码](https://github.com/Doubiiu/MotionCanvas)

**三维信号**　场景坐标中的相机运动、对象框与局部控制点

**方法**　把首帧中的对象框和局部点按估计深度提升到场景坐标，再用相机、对象整体和局部运动的层次关系，算出各帧的屏幕框与点轨迹。视频模型由这些投影条件驱动。

**训练与推理**　以预训练图生视频 DiT 为基础，用屏幕空间条件与流匹配目标训练。推理时先将用户设计的场景坐标运动转为屏幕框与点轨迹。

**实验依据**　相机控制在 RealEstate10K 测试集评估，对象控制在 VIPSeg 上评估；另有人类评价同时控制镜头与对象的效果。

**适用边界**　二维框和单图深度只近似物体的尺度与距离，尤其会影响沿视线方向运动的解释。

**原文定位**　§3.2 Motion Signal Translation Module。§3.3 Motion-conditioned Video Generation。§5.4 联合相机与对象控制实验。 [原文](https://arxiv.org/pdf/2502.04299)

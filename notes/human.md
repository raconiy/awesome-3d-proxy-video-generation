# 人体与手物交互

[论文总表](../README.zh-CN.md#human) · [学习路线](reading-guide.md)

用人体或手部参数模型控制关节和接触遮挡。

<a name="ch"></a>

## Champ

*Champ: Controllable and Consistent Human Image Animation with 3D Parametric Guidance*

Shenhao Zhu 等 · [ECCV 2024](https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/7192_ECCV_2024_paper.php) · [PDF](https://arxiv.org/pdf/2403.14781) · [Code](https://github.com/fudan-generative-vision/champ) · [项目](https://fudan-generative-vision.github.io/champ/)

**实验依据**　表 3 中去掉 SMPL 后，SSIM 从完整模型的 0.773 降至 0.672，LPIPS 从 0.235 升至 0.296。表 1 中带星号的结果另用 TikTok 微调，两行不能混用。 [原文](https://arxiv.org/html/2403.14781v1)

**原文定位**　§3.2–3.3、§4.1、§4.3–4.4

**输入与代理**　由驱动视频恢复人体姿态，用参考人物的体型参数对齐 SMPL。渲染深度、法线和人体语义部位，另以骨架补充手脸引导。这样，同一个舞步可在不同体型上重放。

**条件注入**　各条件经独立特征提取和注意力加权后融合，作为运动引导；参考图供给人物身份与服装，时序层维护动作连续性。深度强调前后，法线强调局部朝向，部位图标记身体归属。

**训练与数据**　作者汇集约 5,000 段真人视频、约 100 万帧。先以 768×768 单帧训练 60,000 步、batch 32，再训练时间层 20,000 步，用 24 帧片段、batch 8。两阶段学习率均为 1e−5。

**推理与使用**　给参考人物换一段驱动动作，分别查看重定向后的身体轮廓和最终衣服。把驱动者体型也直接复制过去，会混淆身份与动作。

**局限与诊断**　SMPL 对细微表情、手指和衣摆能力有限。论文用 DWpose 增补手脸。验证时可分别看转身重叠的双臂、脚落点与衣摆，三者受不同信息约束。

<a name="mani"></a>

## ManiVideo

*ManiVideo: Generating Hand-Object Manipulation Video with Dexterous and Generalizable Grasping*

Youxin Pang 等 · [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/papers/Pang_ManiVideo_Generating_Hand-Object_Manipulation_Video_with_Dexterous_and_Generalizable_Grasping_CVPR_2025_paper.pdf) · [PDF](https://arxiv.org/pdf/2412.16212)

**实验依据**　表 1 分别给出 DexYCB 和作者采集数据的结果；表 2 对照手物条件分支。查看手指被物体遮住再出现时的帧，比只看其他背景像素更能检验方法。 [原文](https://arxiv.org/html/2412.16212v1)

**原文定位**　§3.1–3.3、§4.1、§4.3

**输入与代理**　输入是双手的 MANO 序列和物体 3D 模型及其运动。分别渲染物体、手掌、不同手指的无遮挡法线，再配合基于深度的遮挡置信图。被遮住的食指仍有自己的条件层。

**条件注入**　MLO 分层表示通过姿态编码与注意力接入视频 U-Net；另有物体外观和几何条件提高换物体时的稳定性。与整张场景只渲染一张法线相比，多层保留了可见与隐藏部位的关系。

**训练与数据**　训练先做图像阶段，再冻结前阶段参数、单独训练时间层。用 Objaverse 的物体样本时把手层置零；手物数据包括 DexYCB，以及作者采集的 722 段、15 种物体、10 个视角的视频。

**推理与使用**　看一次手指绕过杯柄。分别检查手背中间的遮挡层、指尖与杯柄前后交换的帧，以及拿起后杯子的形状是否变化。

**局限与诊断**　条件指定动作后可以检验遮挡和视觉接触；若要证明抓取能承重，还需力与接触测量。图像相似度本身不能给出这一物理量。

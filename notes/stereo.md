# 立体视频与双目补全

[论文目录](https://github.com/raconiy/awesome-3d-proxy-video-generation/blob/35a619ce425223b499f0a316451eee78229c33ac/README.zh-CN.md#stereo) · [学习路线](reading-guide.md)

由单目序列合成另一只眼的视频，或补全双目重投影产生的空洞。

<a name="dreamstereo"></a>

## DreamStereo

*DreamStereo: Towards Real-Time Stereo Inpainting for HD Videos*

Yuan Huang 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Huang_DreamStereo_Towards_Real-Time_Stereo_Inpainting_for_HD_Videos_CVPR_2026_paper.html) · [PDF](https://arxiv.org/pdf/2604.12270) · [补充材料](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Huang_DreamStereo_Towards_Real-Time_CVPR_2026_supplemental.pdf)

**三维信号**　视差投影序列与新显露区域掩码

**方法**　用坐标映射的梯度辅助反向视差变换，得到边界连续的右眼投影和遮挡掩码；两次视差投影从单目视频构造有真值的补全样本。稀疏修补网络仅在必要区域保留密集 token，沿时间补齐缺失内容。

**训练与推理**　训练可从单目视频经两次投影构造修补监督，推理使用一次实际视差变换留下的遮挡掩码，补出另一眼视频的缺口。

**实验依据**　作者报告在单张 A100 上，768×1280 的立体修补可达 25 FPS；扩散推理部分相对全计算版本加速 10.7 倍。

**适用边界**　测速针对立体修补环节，系统仍依赖上游视差质量。大面积遮挡会减少稀疏计算可节省的工作量。

**原文定位**　Gradient-Aware Parallax Warping、Parallax-Based Dual Projection 和 Sparsity-Aware Stereo Inpainting 分别对应变换、造训练对与稀疏修补。 [原文](https://arxiv.org/pdf/2604.12270)

<a name="stereoworld-xing"></a>

## StereoWorld (Xing et al.)

*StereoWorld: Geometry-Aware Monocular-to-Stereo Video Generation*

Ke Xing 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Xing_StereoWorld_Geometry-Aware_Monocular-to-Stereo_Video_Generation_CVPR_2026_paper.html) · [PDF](https://arxiv.org/pdf/2512.09363) · [代码](https://github.com/ke-xing/StereoWorldCode)

**三维信号**　训练期双目视差与右眼深度

**方法**　以单目视频为条件，复制末端 DiT 模块并行扩散右眼 RGB 与深度。可微立体投影器从左右潜变量估计视差，与预训练立体匹配器给出的视差目标比较，以抑制跨帧漂移。

**训练与推理**　训练以 Video Depth Anything 和 Stereo Any Video 生成伪标签；推理从单目视频合成另一只眼，不需要事先准备一对真实立体视频。

**实验依据**　作者整理了逾 1,100 万帧按人眼瞳距对齐的立体视频。图 3 指出双眼非重叠区域缺乏视差监督，解释为何另设深度分支。

**适用边界**　视差伪标签取决于立体匹配器；固定的双目采集设置也限制了外推到任意大基线相机的能力。

**原文定位**　图 2 的可微立体投影器接收双眼潜变量，图 3 说明左右眼非重叠区域为何还需要深度监督。 [原文](https://arxiv.org/pdf/2512.09363)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Xing_StereoWorld_Geometry-Aware_Monocular-to-Stereo_CVPR_2026_supplemental.zip)

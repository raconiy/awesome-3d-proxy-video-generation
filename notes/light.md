# 光照与材质

[论文目录](https://github.com/raconiy/awesome-3d-proxy-video-generation/blob/35a619ce425223b499f0a316451eee78229c33ac/README.zh-CN.md#light) · [学习路线](reading-guide.md)

从可渲染或可估计的几何、材质通道出发修改照明。

<a name="lit"></a>

## LiVER

*Lighting-grounded Video Generation with Renderer-based Agent Reasoning*

Ziqi Cai 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Cai_Lighting-grounded_Video_Generation_with_Renderer-based_Agent_Reasoning_CVPR_2026_paper.html) · [PDF](https://arxiv.org/pdf/2604.07966) · [项目](https://www.ghostcai.com/research/liver/)

**三维信号**　统一三维布局与多种光照渲染通道

**方法**　从统一三维场景渲染不同光照响应作为显式条件，以轻量模块接入视频扩散模型并分阶段训练。用户可以修改光源、布局或相机，也可用场景代理把文本转成同样的控制信号。

**训练与推理**　先训练控制分支，再联合微调 LoRA，并扩展训练光照多样性；推理场景可经文本构建，也可直接编辑已经建立的场景。

**实验依据**　图 6 对比消融配置；作者还通过改变 HDR 环境贴图展示连续重打光。固定布局、只转光照时，可观察高光、阴影及轮廓的稳定性。

**适用边界**　控制效果依赖输入场景的几何和材质近似，真实视频中的镜面反射尤其易与粗代理不符。

**原文定位**　§3 LiVER-Real 与 LiVER-Syn；§4.1 场景代理、§4.2 代理编码、§4.3 分阶段训练。 [原文](https://arxiv.org/pdf/2604.07966)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Cai_Lighting-grounded_Video_Generation_CVPR_2026_supplemental.pdf)

<a name="holo"></a>

## Relightable Holoported Characters

*Relightable Holoported Characters: Capturing and Relighting Dynamic Human Performance from Sparse Views*

Kunwar Maheep Singh 等 · [CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Singh_Relightable_Holoported_Characters_Capturing_and_Relighting_Dynamic_Human_Performance_from_CVPR_2026_paper.html) · [PDF](https://arxiv.org/pdf/2512.00255) · [项目](https://vcai.mpi-inf.mpg.de/projects/RHC/)

**三维信号**　粗人体网格与附着在表面的三维高斯

**方法**　训练时在光台交替采集随机环境光和均匀跟踪光。推理时从稀疏 RGB、粗网格构造几何与着色特征，RelightNet 对目标光照做交叉注意力，输出贴附网格的高斯外观。

**训练与推理**　多光源光台数据用于训练；测试提供稀疏人物 RGB 和指定光照，由单次前向计算得到新外观。

**实验依据**　作者比较动态全身表演在新视角和新光照下的保真度及光照复现效果；由于测试时仅用稀疏 RGB，应分开看采集训练成本与推理输入。

**适用边界**　这是针对特定人物训练的系统，对新人物的适用性取决于额外采集和训练。

**原文定位**　§3 采集策略；§4.1 人物动画、§4.2 几何着色特征、§4.3 RelightNet、§5.2 消融。 [原文](https://arxiv.org/pdf/2512.00255)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Singh_Relightable_Holoported_Characters_CVPR_2026_supplemental.zip)

<a name="render"></a>

## DiffusionRenderer

*DiffusionRenderer: Neural Inverse and Forward Rendering with Video Diffusion Models*

Ruofan Liang 等 · [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/papers/Liang_Diffusion_Renderer_Neural_Inverse_and_Forward_Rendering_with_Video_Diffusion_CVPR_2025_paper.pdf) · [PDF](https://arxiv.org/pdf/2501.18590) · [Code](https://github.com/nv-tlabs/diffusion-renderer) · [项目](https://research.nvidia.com/labs/toronto-ai/DiffusionRenderer/)

**实验依据**　表 1 对比逐帧模型、去掉环境光编码器及不同照明条件；表 2 单测重打光。区分相机空间法线与环境光方向是复核光照设置的前提。 [原文](https://arxiv.org/html/2501.18590v1)

**原文定位**　§4.1–4.5、§5；环境光编码消融

**输入与代理**　逆向模型从视频估计五种逐像素属性：相机空间法线、相对深度、底色、粗糙度和金属度。用同一个模型分五次预测，域嵌入告诉它本次求哪个属性。

**条件注入**　正向模型将这些 G-buffer 与噪声在像素对齐的潜空间组合。环境光使用 HDR 全景图；其方向坐标与图像像素不同，因此以专门的照明编码器和多尺度交叉注意力注入。

**训练与数据**　先用合成监督训练逆向模型，再给 DL3DV 等实拍数据自动生成属性和照明伪标签；文中约 15 万段自动标注真实样本用于拓展真实外观。

**推理与使用**　想把金属杯改成磨砂陶瓷，可以只改粗糙度、金属度及必要的底色，保持几何、轨迹、照明不动，再正向渲染。也能固定材质只换光。

**局限与诊断**　逐帧属性可以直接来自渲染器，也可以从照片估计。后者存在底色与照明分解歧义；重点检查高光是否随相机和光源合理移动。

<a name="portrait"></a>

## Real-time 3D-aware Portrait Video Relighting

*Real-time 3D-aware Portrait Video Relighting*

Ziqi Cai 等 · [CVPR 2024](https://openaccess.thecvf.com/content/CVPR2024/html/Cai_Real-time_3D-aware_Portrait_Video_Relighting_CVPR_2024_paper.html) · [PDF](https://arxiv.org/pdf/2410.18355) · [补充材料](https://openaccess.thecvf.com/content/CVPR2024/supplemental/Cai_Real-time_3D-aware_Portrait_CVPR_2024_supplemental.pdf)

**三维信号**　逐帧底色、着色三平面与目标光照

**方法**　两个编码器分别预测底色和目标光照下的着色三平面，再用辐射场从新视角渲染说话人。时序一致性网络减少逐帧重光照导致的闪烁。

**训练与推理**　每帧估计底色并结合目标照明估计着色；时序模块用于同一段肖像视频，评测区分逐帧照明误差和随时间的照明不稳定性。

**实验依据**　原文分别测重建质量、照明误差、光照不稳定性和推理速度；作者设备上的报告值为 32.98 FPS。

**适用边界**　实验针对说话人肖像。背光、遮挡和明显偏离采集位置的视角会加大隐藏外观的不确定性。

**原文定位**　§3.2 双三平面编码器、§3.3 时序一致性、§3.4 训练目标。 [原文](https://arxiv.org/pdf/2410.18355)

<a name="relt"></a>

## Relightable and Animatable Neural Avatar

*Relightable and Animatable Neural Avatar from Sparse-View Video*

Zhen Xu 等 · [CVPR 2024](https://openaccess.thecvf.com/content/CVPR2024/html/Xu_Relightable_and_Animatable_Neural_Avatar_from_Sparse-View_Video_CVPR_2024_paper.html) · [PDF](https://arxiv.org/pdf/2308.07903) · [代码](https://github.com/zju3dv/RelightableAvatar)

**三维信号**　可形变 SDF、人体模板和光线可见性

**方法**　先用参数化人体近似表面距离，再用局部形变近似求精细距离。利用分层距离查询和球面追踪求光线交点与可见性，从稀疏视频优化可换姿态、换灯光的神经化身。

**训练与推理**　从稀疏视角或单目人物视频优化特定化身，再对该人物指定新姿态和新光源。测试时不需要重新拍摄目标照明。

**实验依据**　论文对多视角稀疏输入和单目输入展示新姿态及新光照，并对比动态人体重建与重打光方法；适合核对身体自遮挡处的亮度。

**适用边界**　弱观测区域的反照率、形状和光照可相互补偿；输出针对由源视频重建的人物。

**原文定位**　§3.1 人体辐射与材质表示、§3.2 分层距离查询、§3.3 表面交点。 [原文](https://arxiv.org/pdf/2308.07903)

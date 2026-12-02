# 基础：新视角合成与重建

[论文目录](https://github.com/raconiy/awesome-3d-proxy-video-generation/blob/35a619ce425223b499f0a316451eee78229c33ac/README.zh-CN.md#foundations) · [学习路线](reading-guide.md)

理解静态场景的点重投影、分层图像、表面变形和视角补全。

<a name="mvgenmaster"></a>

## MVGenMaster

*MVGenMaster: Scaling Multi-View Generation from Any Image via 3D Priors Enhanced Diffusion Model*

Chenjie Cao 等 · [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/html/Cao_MVGenMaster_Scaling_Multi-View_Generation_from_Any_Image_via_3D_Priors_CVPR_2025_paper.html) · [PDF](https://arxiv.org/pdf/2411.16157) · [代码](https://github.com/ewrfcas/MVGenMaster)

**三维信号**　深度变换后的 RGB 与规范坐标图

**方法**　将条件图的深度、颜色和规范坐标按各个目标相机进行重投影，以这些稠密对应作为多视角扩散的几何条件。模型在一轮联合采样中生成一组视点，可扩展输入视角数量。

**训练与推理**　单张或多张参考图均可作为条件；多源投影冲突时保留目标相机空间中深度最小的样本。

**实验依据**　论文测试单次生成最多 100 个新视角，并在表 4 逐步扩充训练数据来源，测量跨域测试的变化。

**适用边界**　该序列的变化由相机视角产生，物体的真实时间运动不在训练目标之中。

**原文定位**　表 4 检验数据规模，表 7 在 Mip-NeRF 360 上比较增大目标视角数量；输入规范坐标采用 Fourier 嵌入。 [原文](https://arxiv.org/pdf/2411.16157)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2025/supplemental/Cao_MVGenMaster_Scaling_Multi-View_CVPR_2025_supplemental.pdf)

<a name="genwarp"></a>

## GenWarp

*GenWarp: Single Image to Novel Views with Semantic-Preserving Generative Warping*

Junyoung Seo 等 · [NeurIPS 2024](https://proceedings.neurips.cc/paper_files/paper/2024/hash/92e886487a8354b03d8bf4416eae6d7d-Abstract-Conference.html) · [PDF](https://arxiv.org/pdf/2405.17251) · [代码](https://github.com/sony/genwarp)

**三维信号**　源图深度所诱导的二维坐标对应

**方法**　用单目深度建立源、目标视角间的坐标对应。把坐标嵌入注意力模块，允许扩散模型自己决定何处从源视角搬运特征、何处借助生成先验补全。

**训练与推理**　从单张源图估深度并按指定相机生成坐标对应；每个目标视角都需要扩散采样，模型没有外置的累积世界地图。

**实验依据**　作者在 RealEstate10K、ScanNet 以及分布外图像上测试，后者包括生成图像。

**适用边界**　论文的基本输出是一个目标视角，沿轨迹重复调用时缺少整段视频联合去噪提供的时序约束。

**原文定位**　RealEstate10K 与 ScanNet 的视角对比，以及 §4.4 Ablation Study；这里比较的是新视角单图的质量。 [原文](https://arxiv.org/pdf/2405.17251)

<a name="worldsheet"></a>

## Worldsheet

*Worldsheet: Wrapping the World in a 3D Sheet for View Synthesis from a Single Image*

Ronghang Hu 等 · [ICCV 2021](https://openaccess.thecvf.com/content/ICCV2021/html/Hu_Worldsheet_Wrapping_the_World_in_a_3D_Sheet_for_View_ICCV_2021_paper.html) · [PDF](https://arxiv.org/pdf/2012.09854) · [代码](https://github.com/facebookresearch/worldsheet)

**三维信号**　从规则网格变形得到的带纹理曲面

**方法**　由单图预测网格顶点的平面偏移和深度，使源图平面的网格变形为场景表面，再以可微采样取得纹理。沿给定相机变换渲染目标视图，可增设修补网络处理显露区域。

**训练与推理**　由单帧推断网格顶点的深度与平面偏移；同一变形网格可投影到不同目标相机，推理不需要目标视角 RGB。

**实验依据**　作者在真实场景的新视角合成上进行比较，并测试使用单层及多层曲面时的效果。

**适用边界**　由源视图参数化的曲面不易表达复杂的遮挡拓扑，属于静态新视角渲染的技术前身。

**原文定位**　多层 Worldsheet 扩展讨论前后景边界；Matterport 和 Replica 的新视角结果可与 RealEstate10K 示例对读。 [原文](https://arxiv.org/pdf/2012.09854)

[官方补充材料](https://openaccess.thecvf.com/content/ICCV2021/supplemental/Hu_Worldsheet_Wrapping_the_ICCV_2021_supplemental.pdf)

<a name="3d-photography"></a>

## 3D Photography

*3D Photography using Context-aware Layered Depth Inpainting*

Meng-Li Shih 等 · [CVPR 2020](https://openaccess.thecvf.com/content_CVPR_2020/html/Shih_3D_Photography_Using_Context-Aware_Layered_Depth_Inpainting_CVPR_2020_paper.html) · [PDF](https://arxiv.org/pdf/2004.04727) · [代码](https://github.com/vt-vl-lab/3d-photo-inpainting)

**三维信号**　带像素连接关系的分层深度图

**方法**　从 RGB-D 输入构建分层深度图并在深度断层处切开前后景。网络利用断层邻域分别补全被遮挡的颜色和深度，再转成带纹理网格，渲染出视差动画。

**训练与推理**　输入需对齐的 RGB 与深度；普通照片可先估计深度。遮挡后的颜色和深度在制成 3D 照片时补一次，多帧动画共用同一表示。

**实验依据**　论文展示了多种真实照片的相机动画，特别对比轮廓附近被前景遮住的区域在移动后如何显露。

**适用边界**　这是有限幅度的静态场景视差动画；视角偏离越大，预先补出的隐藏表面越不足。

**原文定位**　图 3 给出从切断深度边缘的像素连接到合并新层的过程；可对照边缘两侧的 context 和 synthesis 区域。 [原文](https://arxiv.org/pdf/2004.04727)

<a name="synsin"></a>

## SynSin

*SynSin: End-to-end View Synthesis from a Single Image*

Olivia Wiles 等 · [CVPR 2020](https://openaccess.thecvf.com/content_CVPR_2020/html/Wiles_SynSin_End-to-End_View_Synthesis_From_a_Single_Image_CVPR_2020_paper.html) · [PDF](https://arxiv.org/pdf/1912.08804) · [代码](https://github.com/facebookresearch/synsin)

**三维信号**　可微点渲染的深度特征点云

**方法**　由源图估计深度并提取每像素特征，反投影为特征点云。按目标相机变换将点可微地投到二维，由精修网络恢复颜色并填补新显露区域。

**训练与推理**　训练用相机变换与目标 RGB 做端到端监督，推理只给源图和目标相机变换，模型自行预测几何。

**实验依据**　作者在 RealEstate10K 和室内环境上评估合成视角，检验缺乏真值深度监督时的生成效果。

**适用边界**　逐目标视角合成的静态场景基线，没有显式的跨帧动态主体状态。

**原文定位**　Matterport 的模块消融与 RealEstate10K 的新视角对比可对照阅读；可微特征点渲染位于深度估计和图像精修之间。 [原文](https://arxiv.org/pdf/1912.08804)

[官方补充材料](https://openaccess.thecvf.com/content_CVPR_2020/supplemental/Wiles_SynSin_End-to-End_View_CVPR_2020_supplemental.zip)

<a name="stereo-magnification"></a>

## Stereo Magnification

*Stereo Magnification: Learning View Synthesis Using Multiplane Images*

Tinghui Zhou 等 · [ACM TOG 2018](https://doi.org/10.1145/3197517.3201323) · [PDF](https://arxiv.org/pdf/1805.09817) · [代码](https://github.com/google/stereo-magnification)

**三维信号**　分层颜色与透明度的多平面图像

**方法**　从已标定的窄基线双图预测一组平行于参考相机的颜色与透明度平面。将每个平面按目标视点的单应矩阵变换后做透明度合成，同一份表示可沿新相机路径反复渲染。

**训练与推理**　训练时用两张标定图预测 MPI、再渲染到第三个真实视图监督；推理只要输入双图和标定，可反复渲染新的目标视点。

**实验依据**　作者从互联网房产视频中恢复相机以构造训练三元组，比较不同双目基线放大倍率时的合成结果。

**适用边界**　同一 MPI 依赖参考相机方向和离散深度层，适合局部视点运动；大范围绕物或复杂动态遮挡超出其建模设定。

**原文定位**　图 2 给出 MPI 表示；网络结构表描述 32 张透明度图、32 张混合权重图和一张共享背景 RGB 图。 [原文](https://arxiv.org/pdf/1805.09817)

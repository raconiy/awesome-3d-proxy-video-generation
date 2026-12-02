# 评测：世界生成与几何一致性

[论文目录](https://github.com/raconiy/awesome-3d-proxy-video-generation/blob/35a619ce425223b499f0a316451eee78229c33ac/README.zh-CN.md#evaluation) · [学习路线](reading-guide.md)

分别度量相机跟随、跨视角一致性与世界动态。

<a name="mea"></a>

## MEt3R

*MEt3R: Measuring Multi-View Consistency in Generated Images*

Mohammad Asim 等 · [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/html/Asim_MET3R_Measuring_Multi-View_Consistency_in_Generated_Images_CVPR_2025_paper.html) · [PDF](https://arxiv.org/pdf/2501.06336) · [代码](https://github.com/mohammadasim98/MEt3R) · [项目](https://vip.mpi-inf.mpg.de/met3r/)

**三维信号**　用稠密点图对齐两视角特征以评分

**方法**　对一对图像用 DUSt3R 求稠密三维对应，将一个视角的特征投到另一个视角，在两者能共同观察的区域衡量一致性。代理只用于评分。

**评测设置**　从生成好的图像对开始评分。应记录所用特征与有效重叠区域，尤其在相机基线大、纹理贫乏时。

**实验依据**　作者用它比较多视角图像和视频生成模型，并检验对视角相关外观变化的稳健性。可逐对检查绕拍序列中同一表面是否漂移。

**适用边界**　分数依赖重建器与可见重叠；两帧的一致性不能证明物体运动正确，也不能评价未观察到的背面。

**原文定位**　§3.1 双目重建、§3.2 高分辨率特征相似度；§4 为配套多视图扩散模型。 [原文](https://arxiv.org/pdf/2501.06336)

[官方补充材料](https://openaccess.thecvf.com/content/CVPR2025/supplemental/Asim_MET3R_Measuring_Multi-View_CVPR_2025_supplemental.zip)

<a name="ws"></a>

## WorldScore

*WorldScore: A Unified Evaluation Benchmark for World Generation*

Haoyi Duan 等 · [ICCV 2025](https://openaccess.thecvf.com/content/ICCV2025/html/Duan_WorldScore_A_Unified_Evaluation_Benchmark_for_World_Generation_ICCV_2025_paper.html) · [PDF](https://arxiv.org/pdf/2504.00983) · [代码](https://github.com/haoyi-duan/WorldScore) · [项目](https://haoyi-duan.github.io/WorldScore/)

**三维信号**　具有相机轨迹与下一场景描述的测试任务

**方法**　把长程世界生成分解为沿指定相机运动生成下一场景的任务，用共同协议测可控性、画质与动态。这些轨迹构成测试条件。

**评测设置**　按统一起始场景和相机要求生成序列，分别报告可控性、质量与动态，再查看总分对应的失败样例。

**实验依据**　论文提供 3,000 个测试样例，涵盖静态与动态、室内与室外、写实与风格化世界，评测了 19 个代表模型。

**适用边界**　不同模型支持的条件和输出时长各异；总分不能定位错误来自相机路径、主体动作还是外观。

**原文定位**　§3.1 世界任务、§3.3 指标、§4 结果；附录 C.1–C.3 区分相机、三维和光度一致性。 [原文](https://arxiv.org/pdf/2504.00983)

[官方补充材料](https://openaccess.thecvf.com/content/ICCV2025/supplemental/Duan_WorldScore_A_Unified_ICCV_2025_supplemental.pdf)

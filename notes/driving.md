# 驾驶仿真

[论文总表](../README.zh-CN.md#driving) · [学习路线](reading-guide.md)

从同一套地图、交通参与者和自车位姿生成多视角视频。

<a name="dr"></a>

## MagicDrive-V2

*MagicDrive-V2: High-Resolution Long Video Generation for Autonomous Driving with Adaptive Control*

Ruiyuan Gao 等 · [ICCV 2025](https://openaccess.thecvf.com/content/ICCV2025/html/Gao_MagicDrive-V2_High-Resolution_Long_Video_Generation_for_Autonomous_Driving_with_Adaptive_ICCV_2025_paper.html) · [PDF](https://arxiv.org/pdf/2411.13807) · [Code](https://github.com/flymin/MagicDrive-V2) · [项目](https://gaoruiyuan.com/magicdrive-v2/)

**实验依据**　表 2 在 nuScenes 验证集上比较，评估只取前 16 帧。§6 的 241 帧高分辨率展示另属长度外推，不能把短窗分数当作长程质量。 [原文](https://arxiv.org/html/2411.13807v3)

**原文定位**　§4.2–4.5、§5.1、§6；图 4

**输入与代理**　场景条件包含道路地图、逐帧 3D 交通参与者框、自车轨迹及视角信息。模型生成同一驾驶场景的多路相机视频。

**条件注入**　地图走空间控制分支。框跨帧跨视角补齐缺失项，再用时序 Transformer 与旋转位置编码下采样；轨迹采用相似的时间编码。关键是让条件与 3D VAE 压缩后的时间步对齐。

**训练与数据**　在 nuScenes 用官方划分。训练从低分辨率图像、短高清视频推进到混合长视频；第三阶段包含 224×400 的 241 帧和 848×1600 的 33 帧样本。

**推理与使用**　论文还展示 848×1600、241 帧的组合外推。引用该设置时需区分训练见过的尺寸组合与展示时的组合。

**局限与诊断**　在转弯与相机重叠区追踪同一辆车，检查车道位置、相邻相机身份连续性和长片漂移。驾驶分布上的框与地图控制有很强的领域先验。

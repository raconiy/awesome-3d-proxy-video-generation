# ManiVideo

ManiVideo: Generating Hand-Object Manipulation Video with Dexterous and Generalizable Grasping

同行评审　·　[CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/papers/Pang_ManiVideo_Generating_Hand-Object_Manipulation_Video_with_Dexterous_and_Generalizable_Grasping_CVPR_2025_paper.pdf) · [论文](https://arxiv.org/pdf/2412.16212)

Youxin Pang、Ruizhi Shao、Jiajun Zhang、Hanzhang Tu、Yun Liu、Boyao Zhou、Hongwen Zhang、Yebin Liu

## 代理怎样进入视频生成

**三维表示**　左右手的 MANO 网格与带有逐帧旋转、平移的物体网格。

**作者实际做的改动**　指定手与物体的运动序列驱动双手操作。作者还为增强数据中的物体网格采样四元数与平移序列，使其按新的刚体运动渲染。

**从几何到像素**　分别渲染手和物体的无遮挡法线及遮挡置信图，以多层遮挡表示注入扩散 U-Net；直接相加的姿态特征与新增的注意力分支共同使用。

## 实验与证据

图 5 对照有无多层遮挡，查看手指与物体前后关系；图 7 使用新物体参考和手物控制序列，也展示不合理驱动条件导致失败的例子。随机刚体增广属于训练设定。

§3.1–3.2、图 2、5、7　[原文定位](https://openaccess.thecvf.com/content/CVPR2025/papers/Pang_ManiVideo_Generating_Hand-Object_Manipulation_Video_with_Dexterous_and_Generalizable_Grasping_CVPR_2025_paper.pdf)

## 训练、推理与局限

**训练与数据**　训练先做图像阶段，再冻结前阶段参数、单独训练时间层。用 Objaverse 的物体样本时把手层置零；手物数据包括 DexYCB，以及作者采集的 722 段、15 种物体、10 个视角的视频。

**推理与使用**　看一次手指绕过杯柄。分别检查手背中间的遮挡层、指尖与杯柄前后交换的帧，以及拿起后杯子的形状是否变化。

**局限与诊断**　条件指定动作后可以检验遮挡和视觉接触；若要证明抓取能承重，还需力与接触测量。图像相似度本身不能给出这一物理量。

[返回同类论文](../README.zh-CN.md#actors)

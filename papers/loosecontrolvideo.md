# LooseControlVideo

LooseControlVideo: Directorial Video Control Using Spatial Blocking

同行评审　·　[ECCV 2026](https://doi.org/10.1007/978-3-032-37624-4_5) · [论文](https://arxiv.org/pdf/2606.19495)

Shariq Farooq Bhat、Niloy J. Mitra、Kalyan Sunkavalli

## 代理怎样进入视频生成

**三维表示**　按帧可移动、可旋转的三维有向包围盒及相机

**作者实际做的改动**　在三维空间摆放并编排包围盒和镜头的运动；前后物体的遮挡随盒的位置更新。

**从几何到像素**　把盒面局部朝向编码成色相，并把距离编码成亮度，得到 DNOCS 控制视频，经 WAN-VACE 送入扩散网络。

## 实验与证据

表 1 在 nuScenes 采用真值三维框，并比较二维条件；遮挡归属指标专测重叠区域由谁挡住谁。

§3.2、§3.4，表 1　[原文定位](https://arxiv.org/html/2606.19495v1)

## 训练、推理与局限

**训练与推理**　采用 WAN-VACE，冻结视频主干，对 VACE 模块做 rank 64 的 LoRA 微调，在 4 张 H100 80 GB 上训练 1 万步。

**适用边界**　盒内细节的形变和外观由生成先验决定；包围盒没有指定肢体、衣物或精细接触的几何。

[返回同类论文](../README.zh-CN.md#layout)

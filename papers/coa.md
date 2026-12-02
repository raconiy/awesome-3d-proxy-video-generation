# CoaG

CoaG: Cylinders on a Grid for Coarse 3D Layout Control in Video Generation

预印本　·　[arXiv 2026](https://arxiv.org/abs/2609.24208) · [论文](https://arxiv.org/abs/2609.24208) · [作者项目](https://zshyang.github.io/CoaG/) · [作者仓库](https://github.com/zshyang/CoaG)

Zhangsihao Yang、Mengyi Shan

## 代理怎样进入视频生成

**三维表示**　地面网格和每人一个的三维圆柱

**作者实际做的改动**　摆放并移动代表演员的圆柱，为相机指定推进、环绕或升降轨迹。

**从几何到像素**　渲染圆柱与地面，将其作为 Wan2.2-Fun-Control 的几何条件；文本描述人物，参考图决定背景。

## 实验与证据

作者用 1,935 组配对样本微调 LoRA，考察生成的人数、排列、位置和相对身高。拉远镜头的控制较弱。

原文训练设定、布局与相机实验　[原文定位](https://arxiv.org/html/2609.24208v1)

**解读范围**　圆柱不规定手势、肢体关节和人物身份，适合验证调度与构图。

[返回同类论文](../README.zh-CN.md#layout)

# CineMaster

CineMaster: A 3D-Aware and Controllable Framework for Cinematic Text-to-Video Generation

同行评审　·　[SIGGRAPH 2025](https://doi.org/10.1145/3721238.3730755) · [论文](https://arxiv.org/pdf/2502.08639) · [作者项目](https://cinemaster-dev.github.io/)

Qinghe Wang、Yawen Luo、Xiaoyu Shi、Xu Jia、Huchuan Lu、Tianfan Xue、Xintao Wang、Pengfei Wan、Di Zhang、Kun Gai

## 代理怎样进入视频生成

**三维表示**　三维编辑器中代表各主体的包围盒与虚拟相机

**作者实际做的改动**　摆放不同主体，在三维场景中设计对象移动和相机轨迹，再检查构图。

**从几何到像素**　渲染包围盒深度序列，连同相机轨迹、对象类别和文本，作为文生视频模型条件。

## 实验与证据

图 1 把编辑器设置、渲染深度和生成的镜头逐项对应。

图 1–2，§3.1–3.2　[原文定位](https://arxiv.org/html/2502.08639v1)

## 训练、推理与局限

**训练与数据**　三阶段依次学稠密深度、3D 框和联合相机控制。论文报告首阶段 16.7 万段视频，框阶段 15.6 万段视频与 11.8 万张图；三阶段分别训练 12,000、7,000、6,000 步。

**推理与使用**　论文推理使用 50 步 DDIM；布局和机位各有自己的注入步数。先设计两种机位共享同一套场景框，再与固定相机只动框的结果对照。

**局限与诊断**　作者明确指出开放类别的朝向标注尚不可靠。一个人待在框内与他能按要求转身，是两种需要分别评价的能力。

[返回同类论文](../README.zh-CN.md#layout)

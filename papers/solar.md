# SolarRenderer

SolarRenderer: Few-Step Generative Reference Rendering

预印本　·　[arXiv 2026](https://arxiv.org/abs/2610.28630) · [论文](https://arxiv.org/abs/2610.28630) · [作者项目](https://enderfga.cn/SolarRenderer) · [作者仓库](https://github.com/Enderfga/SolarRenderer)

Guian Fang、Shengju Qian、Dongyue Lu、Junchao Huang、Lutao Jiang、Xin Wang、Yiren Song、Li Jiang、Mike Zheng Shou

## 代理怎样进入视频生成

**三维表示**　同机位渲染的灰模角色、场景白模或深度序列

**作者实际做的改动**　在引擎中给角色设定逐帧姿态与位移，再用首帧或文字指定外观。

**从几何到像素**　把结构视频作为与目标帧时间对齐的参考输入，用控制 LoRA 驱动冻结的 MiniMax-H3，再用结构引导蒸馏做四步采样。

## 实验与证据

§4 给出引擎数据如何成对导出，§5.3 检验条件对齐和蒸馏。论文还研究纯二维输入；这里对应灰模几何分支。

§3.2–3.4、§4、§5.3　[原文定位](https://arxiv.org/html/2610.28630v1)

**解读范围**　控制强度取决于代理可见的表面和轮廓。灰模缺失的环境与人物纹理由模型和外观条件决定。

[返回同类论文](../README.zh-CN.md#render)

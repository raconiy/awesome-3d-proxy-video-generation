# PROWBench

PROWBench: Do Video Models Render What the Program Specifies?

预印本 · 评测　·　[arXiv 2026](https://arxiv.org/abs/2610.02205) · [论文](https://arxiv.org/abs/2610.02205) · [作者仓库](https://github.com/alaya-lab/PROWBench)

Zheng-Hui Huang、Guixu Lin、Yu-Ju Tsai、Jian-Kai Zhu、Fengbo Lan、Yu-Lun Liu、Yung-Yu Chuang、Kaipeng Zhang、Zhixiang Wang

## 用什么代理做测试

**三维表示**　带实体状态和时间戳事件的程序场景

**作者实际做的改动**　在相同事件记录上更换视点，或以粗三维、语义基元、彩色有向框表示对象。

**从几何到像素**　渲染与事件日志同步的代理视频，用时间戳比对成片中可见事件的发生次序与对象交互。

## 实验与证据

170 个程序生成片段、600 段代理视频。逻辑与渲染对齐、交互成功率和图像真实感回答不同问题。

§3.1–3.3、§4　[原文定位](https://arxiv.org/html/2610.02205v1)

**解读范围**　离开画面的事件只有在其可见后果出现时，才可从相应机位的 RGB 直接判断。

[返回同类论文](../README.zh-CN.md#benchmark)

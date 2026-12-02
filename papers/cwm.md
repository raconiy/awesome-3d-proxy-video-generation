# Code World Model

Code World Model: Coding Agent as World Brain

预印本　·　[arXiv 2026](https://arxiv.org/abs/2608.25927) · [论文](https://arxiv.org/abs/2608.25927) · [作者仓库](https://github.com/buaacyw/code-world-model)

Yiwen Chen、Guosheng Lin、Chi Zhang

## 代理怎样进入视频生成

**三维表示**　程序里有持久身份的三维基元和场景状态

**作者实际做的改动**　改实体位置、尺度或运动，让程序按规则推进事件。

**从几何到像素**　从状态逐帧光栅化粗代理，与外观描述一起驱动微调的 MiniMax-H3。

## 实验与证据

§3.2 和图 3 区分了游戏训练时的结构标注与推理时代理能表达的内容。KITTI-360 部分验证的是如何构造配对数据。

§3.1–3.3、图 3　[原文定位](https://arxiv.org/html/2608.25927v1)

**解读范围**　基元能确定主体位置与事件时序，服装、表情和运动细节仍由生成器补全。

[返回同类论文](../README.zh-CN.md#world)

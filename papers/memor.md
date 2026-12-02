# MemoRenderer

MemoRenderer: Code-Driven Generative World Rendering with Geometry-Aligned Memory

预印本　·　[arXiv 2026](https://arxiv.org/abs/2611.37359) · [论文](https://arxiv.org/abs/2611.37359) · [作者项目](https://dantargaryen.github.io/memorenderer-project-page/) · [作者仓库](https://github.com/DanTargaryen/MemoRenderer)

Ming Lin、Li Yin、Zehuan Huang、Yuzhen Wang、Yang-Tian Sun、Haoran Feng、Jianyi Zhang、Zhenghao Song、Hongxing Fan、Yan-Pei Cao、Lu Sheng

## 代理怎样进入视频生成

**三维表示**　有实例身份的引擎场景、世界与规范坐标

**作者实际做的改动**　让相机回访场景，或移动对象后再观察它；静态表面和移动物体使用不同的对应坐标。

**从几何到像素**　法线图与实例图约束画面。世界坐标图定位静态表面，实例的规范坐标图定位运动表面，从实例记忆库取回旧图块。

## 实验与证据

CodeMemBench 分静态和动态场景；在相同几何条件下比较代码检索与学习式记忆，区分代理几何和外观记忆的作用。

§3.2–3.4、§4.2–4.3　[原文定位](https://arxiv.org/html/2611.37359v1)

**解读范围**　推理需要引擎给出实例身份和坐标图，普通 RGB 视频无法直接提供全部接口。

[返回同类论文](../README.zh-CN.md#world)

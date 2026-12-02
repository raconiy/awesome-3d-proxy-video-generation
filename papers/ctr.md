# Coarse-to-Real

Coarse-to-Real: Generative Rendering for Populated Dynamic Scenes

同行评审　·　[NeurIPS 2026](https://openreview.net/forum?id=fVp15tyVKH) · [论文](https://arxiv.org/pdf/2601.22301) · [作者项目](https://gonzalognogales.github.io/coarse2real/) · [代码](https://github.com/GonzaloGNogales/coarse2real)

Gonzalo Gomez-Nogales、Yicong Hong、Chongjian Ge、Peiye Zhuang、Marc Comino-Trinidad、Dan Casas、Yi Zhou

## 代理怎样进入视频生成

**三维表示**　粗三维城市环境和可动画的人群角色，包括简化为积木的人体

**作者实际做的改动**　在三维模拟中改变人物轨迹、场景布局或镜头运动，然后渲染粗视频。

**从几何到像素**　把粗三维场景的 RGB 控制视频和文本送入生成式神经渲染器，合成带外观与细部运动的街景视频。

## 实验与证据

作者项目把输入与输出左右对照，并分别比较积木角色和较细的人形角色的控制。

作者项目 Method、Coarse-to-Fine Control 与 Comparisons　[原文定位](https://gonzalognogales.github.io/coarse2real/)

[返回同类论文](../README.zh-CN.md#render)

# CoCode-World

CoCode-World: Shared 3D Proxy Representation for Multi-Player World Models

预印本　·　[arXiv 2026](https://arxiv.org/abs/2611.15602) · [论文](https://arxiv.org/abs/2611.15602) · [作者项目](https://iapple233.github.io/CCW/) · [作者仓库](https://github.com/IApple233/CoCode-World)

Qirui Li、Xin Zhang、Yabo Chen、Jinkun Hao、Paul L Rosin、Yu-Kun Lai、Haibin Huang、Yin Chen、Ran Yi、Chi Zhang

## 代理怎样进入视频生成

**三维表示**　两名玩家共用的场景几何和角色状态

**作者实际做的改动**　从两个不同玩家机位投影同一份场景与人物状态；改变人物参考外观时保留结构。

**从几何到像素**　并排组织两路代理、外观参考和对应视图，让同一个视频模型联合生成双视角，LoRA 学习代理与目标之间的对应。

## 实验与证据

在 GTA V 同步双人观测上检验跨视角角色身份，另有代理构造与跨视图通信消融。

§3.1–3.3、§4　[原文定位](https://arxiv.org/html/2611.15602v1)

**解读范围**　双路目标画面共用一个场景；单视角画质不足以检验两名玩家是否见到同一个角色。

[返回同类论文](../README.zh-CN.md#world)

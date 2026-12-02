# M2R

A Mesh to Remember: Persistent Appearance for Interactive Video Worlds

预印本　·　[arXiv 2026](https://arxiv.org/abs/2611.32445) · [论文](https://arxiv.org/abs/2611.32445) · [作者项目](https://research.nvidia.com/labs/sil/projects/m2r/)

Joonghyuk Shin、Alex Trevithick、KatarÃ­na TÃ³thovÃ¡、Liyuan Zhu、Shengyu Huang、Jaesik Park、Shalini De Mello、Laura Leal-TaixÃ©、Riccardo de Lutio、Haithem Turki

## 代理怎样进入视频生成

**三维表示**　能标识物体局部表面的三角网格及角色框

**作者实际做的改动**　改变对象或观察者的位置，从新视角重新看到同一块表面。

**从几何到像素**　网格光栅化产生粗条件。把已生成的外观特征写入对象局部表面单元，再按可见性读回，条件化因果视频生成。

## 实验与证据

作者分别测试静态回访、运动物体和多观察者共享外观，并比较移除表面记忆后的结果。

§4.1–4.3、静态／动态／多观察者实验　[原文定位](https://arxiv.org/html/2611.32445v1)

**解读范围**　精准取回外观依赖稳定的网格身份。首次显露的表面仍缺少历史外观。

[返回同类论文](../README.zh-CN.md#world)

# WorldDraft

WorldDraft: If Code Builds the World, Can Video Models Just Render It?

预印本 · 评测　·　[arXiv 2026](https://arxiv.org/abs/2611.16217) · [论文](https://arxiv.org/abs/2611.16217) · [作者项目](https://haroldchen19.github.io/WorldDraft-site/) · [作者仓库](https://github.com/KevinHuge/WorldDraft)

Zhiyu Hou、Wen-Jie Shu、Harold Haodong Chen、Weilin Ruan、Chenfei Liao、Liuzhou Zhang、Disen Lan、Xiaogang Xu、Qi Chen、Ser-Nam Lim

## 用什么代理做测试

**三维表示**　可执行四维场景和多档粗分镜

**作者实际做的改动**　固定运动和镜头，交叉改变草模精细度与外观提示的一致程度。

**从几何到像素**　将同一世界导出为多个草稿视频，送入不同渲染模型，分别评估运动轨迹保持与目标外观实现。

## 实验与证据

48 个场景家族、432 个配对案例，3 × 3 因子设计，评估 12 个模型。相同动力学下可观察粗渲染的外观泄漏。

§3.2–3.4、配对实验　[原文定位](https://arxiv.org/html/2611.16217v1)

**解读范围**　主表将本工作列为评测；论文还给出用于冻结渲染器的提示方法。

[返回同类论文](../README.zh-CN.md#benchmark)

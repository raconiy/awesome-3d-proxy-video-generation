# Code World Model 2.0

Code World Model 2.0: Towards Infinite Controllable Video Generation

预印本　·　[arXiv 2026](https://arxiv.org/abs/2611.22925) · [论文](https://arxiv.org/abs/2611.22925) · [作者项目](https://www.inclusion-ai.org/CodeWorldModel/) · [作者仓库](https://github.com/inclusionAI/CodeWorldModel)

Ruoyu Wang、Hao Zhong、Yanming Yang、Jiahao Tian、Lin Liu、Biao Gong、Guoshan Lu、Yiding Tian、Chunhua Shen、Zhenzhong Lan、Chi Zhang

## 代理怎样进入视频生成

**三维表示**　有不同精细度的三维框、关节和着色几何

**作者实际做的改动**　固定参考外观，切换粗框与更精细的运动几何，或指定不同镜头路径。

**从几何到像素**　Invoker-Render 将结构视频、参考外观和语言送入同一条件接口，同时提供双向生成与四步因果渲染。

## 实验与证据

图 9 对照五类代理及同类代理的精细度。长序列赛车实验则单独检验滚动生成中的漂移。

§3.2、图 9 及长序列赛车实验　[原文定位](https://arxiv.org/html/2611.22925v1)

**解读范围**　论文同时测试二维条件；本条对应带场景几何的实验。长程证据来自特定赛车序列。

[返回同类论文](../README.zh-CN.md#world)

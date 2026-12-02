# ProxyUp

ProxyUp: Training-Free Proxy-Conditioned Video Generation for Controllable Dynamics

预印本　·　[arXiv 2026](https://arxiv.org/abs/2607.03732) · [论文](https://arxiv.org/abs/2607.03732) · [作者项目](https://zanue.github.io/proxyup/) · [作者仓库](https://github.com/Zanue/ProxyUp)

Zanwei Zhou、Jiazhong Cen、Jiemin Fang、Yumeng He、Chen Yang、Sikuang Li、Fanpeng Meng、Zhikuan Bao、Wei Shen、Qi Tian

## 代理怎样进入视频生成

**三维表示**　物理仿真产生的粗形体与前景运动

**作者实际做的改动**　在仿真中先确定前景如何运动，再用文字指定要合成的主体及交互。

**从几何到像素**　反演代理视频，按区域扰动潜变量以保留运动，引入随机流松弛，再用 ODE 采样最终视频。

## 实验与证据

论文同时研究仿真和实拍代理；此处只收仿真生成三维代理片段的分支。作者分别评估动态保真与文本对齐。

§4.3–4.5、仿真代理实验　[原文定位](https://arxiv.org/html/2607.03732v1)

**解读范围**　模型实际接收的是代理渲染视频。实拍替身也能供给这种接口，但它不是本条的三维证据。

[返回同类论文](../README.zh-CN.md#simulation)

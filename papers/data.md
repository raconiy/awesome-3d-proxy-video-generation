# ProxyVerse-15K

ProxyVerse-15K: Scaling Editable 3D Proxies for Real Video through Harness Distillation

预印本 · 数据集　·　[arXiv 2026](https://arxiv.org/abs/2611.36315) · [论文](https://arxiv.org/abs/2611.36315) · [作者项目](https://garfield-kh.github.io/ProxyVerse-15K/) · [作者仓库](https://github.com/Garfield-kh/ProxyVerse-15K)

Kehong Gong、Guanli Hou、Xiaoxu Zheng、Seunghun Lee、Mingxi Xu、Zhengyu Li、Daisheng Jin、Yichen Zhou、Weijia Wu、Xiaoyu He、Mingyuan Zhang、Michael Bi Mi

## 用什么代理做测试

**三维表示**　与真实视频逐帧对齐的基元、带位姿模板和相机

**作者实际做的改动**　编辑对象、运动或相机后重新渲染；同一条真实视频还可用于反向预测三维代理。

**从几何到像素**　配对数据同时支持从代理生成视频、从视频恢复代理。论文以粗渲染条件训练跨域基线。

## 实验与证据

14,923 个片段，共 112.0 小时。在三个域移除代理条件后，论文报告 PSNR 下降 3.5–5.2 dB。

正文 proxy-to-video／video-to-proxy 实验及附录　[原文定位](https://arxiv.org/html/2611.36315v1)

**解读范围**　数据中同时有经核验的子集与自动构造的代理。两者的误差水平需分开解读。

[返回同类论文](../README.zh-CN.md#dataset)

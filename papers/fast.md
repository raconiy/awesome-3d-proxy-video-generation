# FastCWM

FastCWM: Streaming Code World Models That Learn from Their Own Renders

预印本　·　[arXiv 2026](https://arxiv.org/abs/2612.01144) · [论文](https://arxiv.org/abs/2612.01144)

Hao Wu、Fan Zhang、Yuqi Li、Yizhou Zhao、Yingli Tian、Linsey Pang、Prakhar Mehrotra、Qingsong Wen、Ming-Hsuan Yang

## 代理怎样进入视频生成

**三维表示**　可分块修改的三维代理与状态转移程序

**作者实际做的改动**　在行进中的序列上改变后续动作，从当前状态分支，保留已渲染的前缀。

**从几何到像素**　每 17 帧产生一次程序补丁，用滑动缓存和四步渲染器合成对应视频块；训练时用渲染反馈筛选修复。

## 实验与证据

§5.2 测无需重启的编辑，§5.3 单独测试渲染反馈。作者报告五张 H100 上 0.71 秒视频块耗时 1.85 秒。

§3.1–3.4、§5.1–5.3　[原文定位](https://arxiv.org/html/2612.01144v1)

**解读范围**　延迟随设备和序列而变。该预印本报告的吞吐低于实时播放。

[返回同类论文](../README.zh-CN.md#world)

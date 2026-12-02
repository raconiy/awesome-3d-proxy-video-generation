# PhysChoreo

PhysChoreo: Physics-Controllable Video Generation with Part-Aware Semantic Grounding

同行评审　·　[ECCV 2026](https://doi.org/10.1007/978-3-032-36984-0_9) · [论文](https://arxiv.org/pdf/2511.20562) · [代码](https://github.com/KAKAKA0521/physchoreo)

Haoze Zhang、Tianyu Huang、Zichen Wan、Xiaowei Jin、Hongzhi Zhang、Hui Li、Wangmeng Zuo

## 代理怎样进入视频生成

**三维表示**　具有部件级材质与力学参数的三维对象及模拟粒子

**作者实际做的改动**　给特定部件赋不同材料，在指定时刻切换材料、施力或改变重力，再运行动力学。

**从几何到像素**　把粒子的三维运动投影成轨迹视频，用作 Wan2.2-Fun-5B-Control 的条件来合成 RGB。

## 实验与证据

§5.2 测物性估计，§5.3 在 10 段样本中测试视频是否遵守分时指令。

§3.1–3.3，§5.3　[原文定位](https://arxiv.org/html/2511.20562v1)

## 训练、推理与局限

**训练与推理**　训练部件级物性预测器。推理时以 Taichi 模拟运动，用预训练 Wan2.2-Fun-5B-Control 将投影轨迹转成视频。

**适用边界**　多部件材料与不可见几何依赖估计；视频评估样本小，无法外推到任意物理系统。

[返回同类论文](../README.zh-CN.md#simulation)

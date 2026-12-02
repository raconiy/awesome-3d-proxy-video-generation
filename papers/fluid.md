# Fluid Composer

Fluid Composer: Fluid Detail Composition and Rendering Using Video Diffusion Models

同行评审　·　[Computer Graphics Forum 2025](https://doi.org/10.1111/cgf.70300) · [论文](https://cdwj.github.io/projects/fluid-composer/static/pdfs/composer.pdf) · [作者项目](https://cdwj.github.io/projects/fluid-composer/index.html)

Duowen Chen、Zhiqiang Lao、Yu Guo、Heather Yu

## 代理怎样进入视频生成

**三维表示**　模拟器中的粗流体、碰撞边界和分材料区域

**作者实际做的改动**　搭建和模拟流体，改变流体材料或组合不同材料，比较透明液体、多相流与湿泡沫效果。

**从几何到像素**　逐帧栅格化漫反射、掩码与深度作为 VACE 等模型的控制视频，通过分区掩码与噪声变形生成泡沫、飞溅和折射外观。

## 实验与证据

作者项目把模拟、控制视频和生成步骤分开说明，并提供多相流、透明介质与湿泡沫示例。

作者项目 Abstract、Overview 与示例视频　[原文定位](https://cdwj.github.io/projects/fluid-composer/index.html)

## 训练、推理与局限

**训练与数据**　该流程免额外训练，粗模拟负责宏观路径。方法的价值在于把求解尺度与可见细节尺度分开，让渲染器为视频添加昂贵的视觉细节。

**推理与使用**　改变倒水位置，保持提示词与随机种子固定，先看粗流束是否进入容器，再看生成的液面、泡沫与飞溅如何变化。

**局限与诊断**　生成出来的小泡沫未必对应真实模拟粒子。若任务要求体积守恒，应在模拟场中量体积，将视觉增强的稳定性另外评估。

[返回同类论文](../README.zh-CN.md#simulation)

# WonderPlay

WonderPlay: Dynamic 3D Scene Generation from a Single Image and Actions

同行评审　·　[ICCV 2025](https://openaccess.thecvf.com/content/ICCV2025/html/Li_WonderPlay_Dynamic_3D_Scene_Generation_from_a_Single_Image_and_ICCV_2025_paper.html) · [论文](https://arxiv.org/pdf/2505.18151) · [代码](https://github.com/kyleleey/WonderPlay)

Zizhang Li、Hong-Xing Yu、Wei Liu、Yin Yang、Charles Herrmann、Gordon Wetzstein、Jiajun Wu

## 代理怎样进入视频生成

**三维表示**　按材料求解的三维场景表面元与物体粒子

**作者实际做的改动**　给对象或场景施加点力、风或重力。作者演示拉动小船，以及让橡皮鸭落水。

**从几何到像素**　将粗动力学渲染为 RGB 和运动场，分别用于视频扩散的去噪初始化及噪声控制，生成最终动态画面。

## 实验与证据

图 4 对比相同动作下的粗动力学、视频基线和成片；§4.2 消融粗模拟和生成器的结合。

图 4，§3.2，§4.2　[原文定位](https://arxiv.org/html/2505.18151v1)

## 训练、推理与局限

**训练与推理**　每次从单图建场，对用户指定的外力运行粗物理模拟。推理时把模拟 RGB 与运动场分别用于 SDEdit 去噪初始化和噪声控制。

**适用边界**　物理求解从单图估计的几何和材料开始；扩散模型补入的液体细节与反射没有逐粒子的物理保证。

[返回同类论文](../README.zh-CN.md#simulation)

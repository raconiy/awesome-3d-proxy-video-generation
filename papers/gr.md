# Generative Rendering

Generative Rendering: Controllable 4D-Guided Video Generation with 2D Diffusion Models

同行评审　·　[CVPR 2024](https://openaccess.thecvf.com/content/CVPR2024/html/Cai_Generative_Rendering_Controllable_4D-Guided_Video_Generation_with_2D_Diffusion_Models_CVPR_2024_paper.html) · [论文](https://arxiv.org/pdf/2312.01409) · [作者项目](https://primecai.github.io/generative_rendering/)

Shengqu Cai、Duygu Ceylan、Matheus Gadelha、Chun-Hao Paul Huang、Tuanfeng Yang Wang、Gordon Wetzstein

## 代理怎样进入视频生成

**三维表示**　创作者搭建的、可绑定骨骼的无纹理场景网格

**作者实际做的改动**　给已有网格做骨骼动画，或为同一场景指定移动相机路径。

**从几何到像素**　把 UV 空间噪声投影到各帧，将网格真值对应注入图像扩散的自注意力，以渲染深度约束造型，生成连续 RGB 帧。

## 实验与证据

图 1 对照低保真动画网格与受文字控制的风格化视频；项目展示绑骨运动和相机路径。

图 1，§3.1–3.2　[原文定位](https://arxiv.org/html/2312.01409v1)

## 训练、推理与局限

**训练与数据**　按论文实验，直接使用 SD 1.5 和已有深度 ControlNet，512×512、Karras 调度器、50 步。还在规范 UV 空间采一次高斯噪声，再投到各帧，使初始噪声随表面移动。

**推理与使用**　已有 Blender 动画时，保留材质槽或物体 ID 与稳定 UV，再导出相机和深度。改变文本即可用相同几何重新生成一种外观。

**局限与诊断**　观察纹理是否黏在屏幕上。关掉 UV 噪声、关掉注意力前或注意力后注入，是原文验证三种机制的消融。接缝、重复 UV 与缺失对应也是复现时应先检查的输入条件。

[返回同类论文](../README.zh-CN.md#render)

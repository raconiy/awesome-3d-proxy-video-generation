# GO-Renderer

GO-Renderer: Generative Object Rendering with 3D-aware Controllable Video Diffusion Models

同行评审　·　[ECCV 2026](https://doi.org/10.1007/978-3-032-37450-9_33) · [论文](https://arxiv.org/pdf/2603.23246) · [作者项目](https://igl-hkust.github.io/GO-Renderer/) · [代码](https://github.com/IGL-HKUST/GO-Renderer)

Zekai Gu、Shuoxuan Feng、Yansong Wang、Hanzhuo Huang、Zhongshuo Du、Chengfeng Zhao、Chengwei Ren、Peng Wang、Yuan Liu

## 代理怎样进入视频生成

**三维表示**　参考视图重建的粗对象网格或点云及其对象局部坐标

**作者实际做的改动**　沿用户设定的物体位姿和相机路径，把同一参照物放入新环境或已有视频。

**从几何到像素**　从参考与目标位姿渲染对象局部坐标图，和参考图、可选环境条件一起输入视频扩散。

## 实验与证据

作者项目的对象插入实验展示已有视频中的合成；正文另单列新视角与照明实验。

图 1，§3.2 Pose Representation via 3D Proxy，§3.3　[原文定位](https://arxiv.org/html/2603.23246v1)

## 训练、推理与局限

**训练与数据**　训练混合三种数据：Blender 资产渲染、OpenVidHD/CO3D 的真实片段，以及生成视频。真实片段用分割、粗重建和 FoundationPose 得到逐帧姿态。

**推理与使用**　适合为有几张商品照片的物体做环绕展示。让第二个参考视角清楚露出侧面标记，再查看转到该面时能否找回它。

**局限与诊断**　参考图未覆盖且粗网格有误的部位仍缺乏依据。把真实参考数量固定、单独改变角度覆盖，能更准确地衡量多视角参考的贡献。

[返回同类论文](../README.zh-CN.md#render)

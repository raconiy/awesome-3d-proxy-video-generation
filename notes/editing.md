# 表面编辑与物体外观

[论文总表](../README.zh-CN.md#editing) · [学习路线](reading-guide.md)

在规范表面上编辑，或将参考外观对应到新视角。

<a name="shape"></a>

## Shape-for-Motion

*Shape-for-Motion: Precise and Consistent Video Editing with 3D Proxy*

Yuhao Liu 等 · [SIGGRAPH Asia 2025](https://doi.org/10.1145/3757377.3763816) · [PDF](https://arxiv.org/pdf/2506.22432) · [Code](https://github.com/yuhaoliu7456/Shape-for-Motion) · [项目](https://shapeformotion.github.io/)

**实验依据**　表 2 在 21 个新视角上比较重建变体，表 3 检验解耦控制器的混合训练。V3DBench 仅 22 段，六类编辑的示例比孤立总分更能解释边界。 [原文](https://arxiv.org/html/2506.22432v1)

**原文定位**　§3.1–3.3、§4.2；图 5

**输入与代理**　从已有视频重建目标的可变形高斯及规范空间网格。用户在规范网格上改形状、姿势或纹理一次，再把编辑传到原动作的每一帧。

**条件注入**　从高斯提取网格，建立顶点与高斯的最近邻映射，将编辑位移交给具有跨帧对应的高斯传播，再恢复逐帧网格。颜色另走一条对应路径，避免顶点变化后的纹理偏移。

**训练与数据**　把编辑后法线和粗纹理分别供给几何控制器、纹理增强网络。训练用真实帧作目标，对前景参考做几何增强，对目标纹理做 SLIC、模糊和降采样，构造自监督配对。

**推理与使用**　看同一处修改在被遮挡、离开画面、再次出现后是否留在同一表面。作者 V3DBench 含 22 段，覆盖姿势、旋转、缩放、平移、纹理和组合六类编辑。

**局限与诊断**　编辑传播依赖源视频的重建和对应。若坏帧先出现在逐帧网格，调最终去噪强度很难修好。应并排看法线、粗纹理和生成结果。

<a name="go"></a>

## GO-Renderer

*GO-Renderer: Generative Object Rendering with 3D-aware Controllable Video Diffusion Models*

Zekai Gu 等 · [ECCV 2026](https://doi.org/10.1007/978-3-032-37450-9_33) · [PDF](https://arxiv.org/pdf/2603.23246) · [Code](https://github.com/IGL-HKUST/GO-Renderer) · [项目](https://igl-hkust.github.io/GO-Renderer/)

**实验依据**　表 1 比渲染质量与光照一致性，表 2 单列多视角一致性及重建。两个指标组分别检验“单帧好看”和“绕物一周是否还是同一物体”。 [原文](https://arxiv.org/html/2603.23246v1)

**原文定位**　§3.2–3.4、§4.3–4.4

**输入与代理**　从多个参考视角恢复粗物体与相机。把同一网格投到参考相机及目标相机，前景像素用物体局部坐标系下归一化的 XYZ 表示，使不同照片中同一表面有共同地址。

**条件注入**　每张参考图与自己的坐标图按通道配对；目标坐标图、可选光照条件和待去噪视频一起进入生成器。Joint Reference Structure 把参考外观和目标轨道关联起来。

**训练与数据**　训练混合三种数据：Blender 资产渲染、OpenVidHD/CO3D 的真实片段，以及生成视频。真实片段用分割、粗重建和 FoundationPose 得到逐帧姿态。

**推理与使用**　适合为有几张商品照片的物体做环绕展示。让第二个参考视角清楚露出侧面标记，再查看转到该面时能否找回它。

**局限与诊断**　参考图未覆盖且粗网格有误的部位仍缺乏依据。把真实参考数量固定、单独改变角度覆盖，能更准确地衡量多视角参考的贡献。

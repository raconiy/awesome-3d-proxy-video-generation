# 光照与材质

[论文总表](../README.zh-CN.md#light) · [学习路线](reading-guide.md)

从可渲染或可估计的几何、材质通道出发修改照明。

<a name="render"></a>

## DiffusionRenderer

*DiffusionRenderer: Neural Inverse and Forward Rendering with Video Diffusion Models*

Ruofan Liang 等 · [CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/papers/Liang_Diffusion_Renderer_Neural_Inverse_and_Forward_Rendering_with_Video_Diffusion_CVPR_2025_paper.pdf) · [PDF](https://arxiv.org/pdf/2501.18590) · [Code](https://github.com/nv-tlabs/diffusion-renderer) · [项目](https://research.nvidia.com/labs/toronto-ai/DiffusionRenderer/)

**实验依据**　表 1 对比逐帧模型、去掉环境光编码器及不同照明条件；表 2 单测重打光。区分相机空间法线与环境光方向是复核光照设置的前提。 [原文](https://arxiv.org/html/2501.18590v1)

**原文定位**　§4.1–4.5、§5；环境光编码消融

**输入与代理**　逆向模型从视频估计五种逐像素属性：相机空间法线、相对深度、底色、粗糙度和金属度。用同一个模型分五次预测，域嵌入告诉它本次求哪个属性。

**条件注入**　正向模型将这些 G-buffer 与噪声在像素对齐的潜空间组合。环境光使用 HDR 全景图；其方向坐标与图像像素不同，因此以专门的照明编码器和多尺度交叉注意力注入。

**训练与数据**　先用合成监督训练逆向模型，再给 DL3DV 等实拍数据自动生成属性和照明伪标签；文中约 15 万段自动标注真实样本用于拓展真实外观。

**推理与使用**　想把金属杯改成磨砂陶瓷，可以只改粗糙度、金属度及必要的底色，保持几何、轨迹、照明不动，再正向渲染。也能固定材质只换光。

**局限与诊断**　逐帧属性可以直接来自渲染器，也可以从照片估计。后者存在底色与照明分解歧义；重点检查高光是否随相机和光源合理移动。

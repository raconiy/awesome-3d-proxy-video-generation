# VideoHandles

VideoHandles: Editing 3D Object Compositions in Videos Using Video Generative Priors

同行评审　·　[CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/html/Koo_VideoHandles_Editing_3D_Object_Compositions_in_Videos_Using_Video_Generative_CVPR_2025_paper.html) · [论文](https://arxiv.org/pdf/2503.01107)

Juil Koo、Paul Guerrero、Chun-Hao P. Huang、Duygu Ceylan、Minhyuk Sung

## 代理怎样进入视频生成

**三维表示**　从静态场景的移动相机视频重建的共享三维点云，以及选中对象的点集

**作者实际做的改动**　在三维中一次变换选中对象的位置或朝向，传播到所有输入镜头。

**从几何到像素**　把中间扩散特征附到三维点，按编辑后的空间位置重新投影；这些特征在生成过程中引导 OpenSora。

## 实验与证据

§4.1–4.3 定义共享变换与特征引导，实验比较跨帧对象编辑和逐帧图像编辑。

§4.1–4.3，图 2　[原文定位](https://arxiv.org/html/2503.01107v1)

## 训练、推理与局限

**训练与推理**　使用预训练 OpenSora，无需针对编辑任务训练。推理时从多个空间自注意力层取特征，重投影后引导采样。

**适用边界**　原论文针对静态场景的移动相机视频；共享点云在遮挡面和重建错误区域缺少观测。

[返回同类论文](../README.zh-CN.md#motion)

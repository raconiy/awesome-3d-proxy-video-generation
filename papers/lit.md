# LiVER

Lighting-grounded Video Generation with Renderer-based Agent Reasoning

同行评审　·　[CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Cai_Lighting-grounded_Video_Generation_with_Renderer-based_Agent_Reasoning_CVPR_2026_paper.html) · [论文](https://arxiv.org/pdf/2604.07966) · [作者项目](https://www.ghostcai.com/research/liver/)

Ziqi Cai、Taoyu Yang、Zheng Chang、Si Li、Han Jiang、Shuchen Weng、Boxin Shi

## 代理怎样进入视频生成

**三维表示**　带可编辑布局、机位、HDR 环境光的三维场景。

**作者实际做的改动**　改变环境光方向、对象位置或机位，并从同一场景重新渲染。

**从几何到像素**　把漫反射、光滑和粗糙 GGX 三个渲染通道编码后，经适配器送入 Wan2.2-5B。

## 实验与证据

作者旋转 HDR 环境图检验光照响应，图 6 给出消融。可对照同一布局的高光和阴影是否随光源移动。

§3、§4.1–4.3、图 6　[原文定位](https://arxiv.org/html/2604.07966v1)

## 训练、推理与局限

**训练与推理**　先训练控制分支，再联合微调 LoRA，并扩展训练光照多样性；推理场景可经文本构建，也可直接编辑已经建立的场景。

**适用边界**　控制效果依赖输入场景的几何和材质近似，真实视频中的镜面反射尤其易与粗代理不符。

[返回同类论文](../README.zh-CN.md#render)

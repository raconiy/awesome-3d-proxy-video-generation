# LAMP

LAMP: Language-Assisted Motion Planning for Controllable Video Generation

同行评审　·　[CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Kizil_LAMP_Language-Assisted_Motion_Planning_for_Controllable_Video_Generation_CVPR_2026_paper.html) · [论文](https://openaccess.thecvf.com/content/CVPR2026/papers/Kizil_LAMP_Language-Assisted_Motion_Planning_for_Controllable_Video_Generation_CVPR_2026_paper.pdf) · [作者项目](https://cyberiada.github.io/LAMP/) · [代码](https://github.com/mbkizil/LAMP)

Muhammed Burak Kizil、Enes Sanli、Niloy J. Mitra、Erkut Erdem、Aykut Erdem、Duygu Ceylan

## 代理怎样进入视频生成

**三维表示**　按可执行运动程序逐帧放置的三维对象框、相对相机和固定世界参考立方体。

**作者实际做的改动**　给出对象运动及相机如何跟随的描述，通过后续指令修改运动计划。运动程序会确定性地生成对象和相机的三维轨迹，生成画面前即可检查或修改计划。

**从几何到像素**　将对象三维框投影到每帧视图，同时渲染固定立方体的边以表示相机朝向；把所得引导视频、文字及可选首帧送入预训练 VACE。这里控制对象运动与构图，框内表面细节由视频模型决定。

## 实验与证据

论文分别测轨迹生成与最终画面。表 1 用 DataDoP 评相机轨迹；定性评测取 14 条涉及对象、相机或两者运动的描述，不能把相机数值视作对象形状保真度。

§3.6 Trajectory-Conditioned Video Generation 解释三维框与世界参考如何渲染，§4 分开规划和视频评估。　[原文定位](https://openaccess.thecvf.com/content/CVPR2026/papers/Kizil_LAMP_Language-Assisted_Motion_Planning_for_Controllable_Video_Generation_CVPR_2026_paper.pdf#page=5)

[返回同类论文](../README.zh-CN.md#layout)

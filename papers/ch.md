# Champ

Champ: Controllable and Consistent Human Image Animation with 3D Parametric Guidance

同行评审　·　[ECCV 2024](https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/7192_ECCV_2024_paper.php) · [论文](https://arxiv.org/pdf/2403.14781) · [作者项目](https://fudan-generative-vision.github.io/champ/) · [代码](https://github.com/fudan-generative-vision/champ)

Shenhao Zhu、Junming Leo Chen、Zuozhuo Dai、Qingkun Su、Yinghui Xu、Xun Cao、Yao Yao、Hao Zhu、Siyu Zhu

## 代理怎样进入视频生成

**三维表示**　逐帧 SMPL 人体网格，体形与关节姿态分别参数化。

**作者实际做的改动**　从参考人物取体形，将驱动序列的姿态施加给这一体形，再对齐到参考画面。作者展示同一套动作转到不同体形的人物。

**从几何到像素**　渲染重定向后网格的深度、法线、部位语义，并融合骨架引导；视频扩散网络以参考人像提供外观。

## 实验与证据

第 3.2 节式 (3) 定义了重定向网格，表 3 删除 SMPL 引导后，SSIM 从 0.773 降到 0.672。该消融测量整套人体几何条件的作用。

§3.2 式 (3)、§3.3、表 3　[原文定位](https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/07192.pdf)

## 训练、推理与局限

**训练与数据**　作者汇集约 5,000 段真人视频、约 100 万帧。先以 768×768 单帧训练 60,000 步、batch 32，再训练时间层 20,000 步，用 24 帧片段、batch 8。两阶段学习率均为 1e−5。

**推理与使用**　给参考人物换一段驱动动作，分别查看重定向后的身体轮廓和最终衣服。把驱动者体型也直接复制过去，会混淆身份与动作。

**局限与诊断**　SMPL 对细微表情、手指和衣摆能力有限。论文用 DWpose 增补手脸。验证时可分别看转身重叠的双臂、脚落点与衣摆，三者受不同信息约束。

[返回同类论文](../README.zh-CN.md#actors)

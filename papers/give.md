# GIVE

Geometry-Instructed Video Editing

同行评审　·　[SIGGRAPH Asia 2026](https://sa2026.conference-schedule.org/presentation/?id=papers_2071&sess=sess151) · [论文](https://arxiv.org/pdf/2606.24225)

Chirui Chang、Xiaoyang Lyu、Yi-Hua Huang、Haoru Tan、Shizhen Zhao、Yikang Ding、Jianmin Bao、Xin Tao、Pengfei Wan、Xiaojuan Qi

## 代理怎样进入视频生成

**三维表示**　表达编辑前后对象位置、朝向与范围的三维定向盒

**作者实际做的改动**　使选定对象平移、旋转、缩放、复制、删除，或为其改动轨迹。

**从几何到像素**　编辑前后均生成深度盒图和朝向盒图，两对投影视图与源视频一起作为扩散编辑器条件。

## 实验与证据

GIVE-Bench 的 180 段覆盖六种操作，每类 30 段，测试场景和目标资产与训练集分开。

§4.1–4.3，§6.1 GIVE-Bench　[原文定位](https://arxiv.org/html/2606.24225v1)

## 训练、推理与局限

**训练与推理**　用程序化引擎渲染的编辑前后视频对微调约 10 亿参数的预训练视频 Transformer。真实视频推理时提供原片及编辑前后的几何条件。

**适用边界**　粗框不提供精确表面或材质；几何指令可以明确，但新露出的外观和次级光照仍需生成。

[返回同类论文](../README.zh-CN.md#motion)

# Mise-en-Video

Mise-en-Video: Fine-Grained 3D Control for Multi-Shot Video Generation

同行评审　·　[SIGGRAPH Asia 2026](https://doi.org/10.1145/3829340.3842208) · [论文](https://arxiv.org/pdf/2610.26801) · [代码](https://github.com/KlingAIResearch/Mise-en-Video)

Yingshuang Zou、Xiaoyu Shi、Yawen Luo、Ziang Li、Qinghe Wang、Mengfei Li、Chengfeng Zhao、Xintao Wang、Pengfei Wan、Kun Gai、Yuan Liu

## 代理怎样进入视频生成

**三维表示**　按镜头设置的主体三维有向包围盒，每帧都有位置、尺度与朝向

**作者实际做的改动**　给多镜头故事中的主体排位置、朝向和轨迹，分别设定各镜头的构图。

**从几何到像素**　给盒面赋上规范坐标颜色后投影成方向图，VAE 编码该序列，由 Control DiT 将布局特征送入生成器。

## 实验与证据

图 1 展示各镜头的三维排布及成片；表 1 比较多镜头一致性与叙事。

图 1–3，§3 的 3D layout control　[原文定位](https://arxiv.org/html/2610.26801v1)

## 训练、推理与局限

**训练与数据**　在约 1B 的单镜头底座上，先学分层文本和镜间一致性，再冻结其余部分训练布局分支。论文标注了 16 万条多镜头视频，每条 2–6 镜，最多 250 帧。

**推理与使用**　设计“镜一人物面对门，镜二从背后接拍”。在每镜检查框内位置和面向，再跨剪辑核对衣服、人物与叙事顺序。

**局限与诊断**　同一人物跨镜出现时，即便每帧框都正确，也可能换脸或换衣。比较仅有布局、再加分层文本约束的结果，可以将两种失误分开。

[返回同类论文](../README.zh-CN.md#layout)

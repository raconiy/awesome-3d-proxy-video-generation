# PSIVG

Physical Simulator In-the-Loop Video Generation

同行评审　·　[CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Foo_Physical_Simulator_In-the-Loop_Video_Generation_CVPR_2026_paper.html) · [论文](https://arxiv.org/pdf/2603.06408) · [代码](https://github.com/MarkHershey/PSIVG)

Lin Geng Foo、Mark He Huang、Alexandros Lattas、Stylianos Moschoglou、Thabo Beeler、Christian Theobalt

## 代理怎样进入视频生成

**三维表示**　放入物理模拟器的前景三维网格与重建场景

**作者实际做的改动**　从模板片段取得初始场景和对象，改由模拟器生成对象轨迹与转动。

**从几何到像素**　分离模拟前景与模板背景的运动，结合为视频生成条件；模拟器给出的可见表面对应还监督测试时纹理优化。

## 实验与证据

表 1 用对象掩码的平均交并比和对应像素误差评价生成是否跟随模拟，§5.3 单列消融。

§3.2–3.3，图 4，表 1　[原文定位](https://arxiv.org/html/2603.06408v1)

## 训练、推理与局限

**训练与推理**　无需训练新的生成器。Go-with-the-Flow 接收模拟运动，推理时只为当前视频优化附加在文本和中间特征上的嵌入。

**适用边界**　前景几何估计会影响碰撞和遮挡；大幅旋转后，首帧可见纹理能提供的监督会减少。

[返回同类论文](../README.zh-CN.md#simulation)
